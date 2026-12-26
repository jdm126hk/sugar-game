var ei=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var d0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function f0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=Ra("canvas");return i.style.display="block",i}function Ca(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=pp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=pp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function di(...i){let t=i.join(" ");t in Vd||(Vd[t]=!0,de(...i))}function mp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function g0(i,t){return(i%t+t)%t}function gh(i,t,e){return(1-e)*i+e*t}function Hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function x0(){let i={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===We&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===We&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ta]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Xd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Lh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$s.fromArray(i,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ms()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function N0(i,t,e,n,s,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Us,o),l===null)return null;rl.copy(o),rl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(rl);return c<e.near||c>e.far?null:{distance:c,point:rl.clone(),object:i}}function al(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,jo),i.getVertexAttribute("position",l,Qo),i.getVertexAttribute("position",c,tl);let h=N0(i,t,e,n,jo,Qo,tl,lf);if(h){let u=new q;La.getBarycoord(lf,jo,Qo,tl,u),s&&(i.getVertexAttribute("uv",o,el),i.getVertexAttribute("uv",l,nl),i.getVertexAttribute("uv",c,il),h.uv=new Lt().addScaledVector(el,u.x).addScaledVector(nl,u.y).addScaledVector(il,u.z)),r&&(i.getVertexAttribute("uv1",o,el),i.getVertexAttribute("uv1",l,nl),i.getVertexAttribute("uv1",c,il),h.uv1=new Lt().addScaledVector(el,u.x).addScaledVector(nl,u.y).addScaledVector(il,u.z)),a&&(i.getVertexAttribute("normal",o,rf),i.getVertexAttribute("normal",l,af),i.getVertexAttribute("normal",c,of),h.normal=new q().addScaledVector(rf,u.x).addScaledVector(af,u.y).addScaledVector(of,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new q,materialIndex:0};La.getNormal(jo,Qo,tl,d.normal),h.face=d,h.barycoord=u}return h}function _f(i,t,e,n,s,r,a){let o=$h.distanceSqToPoint(i);if(o<e){let l=new q;$h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Pu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Mf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function B0(i,t){let e=1-i;return e*e*t}function z0(i,t){return 2*(1-i)*i*t}function H0(i,t){return i*i*t}function ba(i,t,e,n){return B0(i,t)+z0(i,e)+H0(i,n)}function k0(i,t){let e=1-i;return e*e*e*t}function G0(i,t){let e=1-i;return 3*e*e*i*t}function V0(i,t){return 3*(1-i)*i*i*t}function W0(i,t){return i*i*i*t}function Ea(i,t,e,n,s){return k0(i,t)+G0(i,e)+V0(i,n)+W0(i,s)}function X0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=J0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qa(r,a,e,o,l,c,0),a}function vp(i,t,e,n,s){let r;if(s===og(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Sf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Sf(a/n|0,i[a],i[a+1],r);return r&&Wr(r,r.next)&&(Za(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||rn(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&eg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Y0(i,n,s,r):q0(i)){t.push(l.i,i.i,c.i),Za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Z0(er(i),t),qa(i,t,e,n,s,r,2)):a===2&&$0(i,t,e,n,s,r):qa(er(i),t,e,n,s,r,1);break}}}function q0(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Sa(s,o,r,l,a,c,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Y0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(rn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),m=Jh(f,x,t,e,n),v=Jh(y,p,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=m&&M&&M.z<=v;){if(A.x>=f&&A.x<=y&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&Sa(o,h,l,u,c,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=y&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&Sa(o,h,l,u,c,d,A.x,A.y)&&rn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&rn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&Sp(n,e,e.next,s)&&Ya(n,s)&&Ya(s,n)&&(t.push(n.i,e.i,s.i),Za(e),Za(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function $0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sg(a,o)){let l=bp(a,o);a=er(a,a.next),l=er(l,l.next),qa(a,t,e,n,s,r,0),qa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function J0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=vp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ig(c))}s.sort(K0);for(let r=0;r<s.length;r++)e=j0(s[r],e);return e}function K0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function j0(i,t){let e=Q0(i,t);if(!e)return t;let n=bp(e,i);return er(n,n.next),er(e,e.next)}function Q0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Mp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ya(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&tg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function tg(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function eg(i,t,e,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ng(s)}function ng(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ig(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Mp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Mp(i,t,e,n,s,r,a,o)}function sg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rg(i,t)&&(Ya(i,t)&&Ya(t,i)&&ag(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||Wr(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Sp(i,t,e,n){let s=fl(rn(i,t,e)),r=fl(rn(i,t,n)),a=fl(rn(e,n,i)),o=fl(rn(e,n,t));return!!(s!==r&&a!==o||s===0&&dl(i,e,t)||r===0&&dl(i,n,t)||a===0&&dl(e,i,n)||o===0&&dl(e,t,n))}function dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fl(i){return i>0?1:i<0?-1:0}function rg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ya(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function ag(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bp(i,t){let e=Kh(i.i,i.x,i.y),n=Kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sf(i,t,e,n){let s=Kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ef(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function cg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function hg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(wf(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(wf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ug(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ep(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ep(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Df(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nu(r[a],t,e,!0)}}function Nu(i,t,e,n){let s=Eg(n);switch(e){case Su:return i*t;case ac:return i*t/s.components*s.byteLength;case oc:return i*t/s.components*s.byteLength;case Os:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case hc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case pc:case mc:case xc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gc:case po:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Oc:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Eg(i){switch(i){case Kn:case _u:return{byteLength:1,components:1};case $r:case yu:case ai:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case Oi:case ic:case jn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Nf,su,Uf,rr,Ff,Yr,Us,yn,Pe,ar,Zr,ru,au,ou,Of,or,Bf,zf,Hf,kf,Gf,Vf,Wf,Xf,lu,cu,qf,Yf,Zf,$f,Jf,Kf,jf,Qf,tp,vl,Ml,Sl,Nr,bl,El,wl,Tl,ec,ep,np,Ki,hu,uu,du,ao,fu,pu,mu,Wh,ip,gu,ps,Fs,oo,lo,fi,hi,Al,an,nc,xu,Xn,sp,lr,Kn,_u,yu,$r,ic,Oi,jn,ai,sc,rc,cr,vu,Mu,Su,bu,gi,Yi,ji,ac,oc,Os,lc,cc,co,ho,uo,fo,hc,uc,dc,fc,pc,mc,gc,xc,_c,po,yc,vc,Mc,Sc,bc,Ec,wc,Tc,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Nc,Uc,Fc,Oc,Bc,mo,zc,wa,Rl,_l,Xh,qh,Yh,Zh,rp,go,ap,oi,dn,Ta,Aa,We,yl,op,lp,cp,hp,Eu,up,dp,wu,Tu,Au,Ru,Cu,ui,Ur,p0,Vd,Fr,gp,Zi,Bn,mh,Cl,Uu,Lt,Dn,Fu,q,xh,Wd,Ou,_e,_h,Xd,qd,Ie,yr,Pl,_0,Or,y0,vh,qn,Bu,Ne,Il,Yn,Pa,Ll,tc,xe,vr,wi,v0,M0,Es,ko,ni,Yd,Zd,Hn,Br,S0,$d,Mr,os,Go,pa,b0,E0,Jd,Kd,jd,Qd,w0,Sr,Mh,Sh,bh,ln,we,T0,zr,yp,Ti,Ys,ie,zn,Ia,js,Ai,ls,wh,cs,br,Er,tf,Th,Ah,Rh,Ch,Ph,Ih,La,Pi,hs,Ri,Vo,wr,Tr,Ar,ws,Ts,Zs,ma,Wo,Xo,$s,A0,pn,qo,R0,De,Qs,Da,fe,C0,ga,Dh,Ii,P0,ci,Nh,Rr,ii,xa,Wi,Yo,Zo,Ue,Dl,Wn,Li,Uh,I0,L0,Ci,D0,$i,us,Fh,$o,Jo,tr,Zn,nf,Js,Ko,sf,jo,Qo,tl,rf,af,of,el,nl,il,Oh,sl,lf,rl,Yt,_a,cf,hf,uf,ya,ol,Bh,df,zh,Na,Hr,kr,ff,U0,Ua,Rs,Cr,pf,ll,mf,F0,va,Ma,Jn,Ks,O0,cl,Cs,gf,Nl,Gr,xf,$h,hl,ul,Fa,Oa,pi,fs,Ba,za,Cn,Di,Ni,He,Ps,si,Vr,Ul,yf,vf,Hh,kh,Gh,Ui,Ha,Fl,ka,Ol,Ga,Va,Wa,Bl,zl,Xa,Fi,jh,qi,$a,lg,nr,ke,ir,Je,Is,Ji,Gc,dg,fg,mi,Hl,on,_n,Ja,kl,Gl,Ls,Vl,Wl,Xl,ql,ri,Ds,Yl,Zl,$l,Ka,Ns,Jl,Kl,wp,jl,Xr,ja,Vh,Rf,Cf,Qa,ml,gl,Xi,to,As,Pf,If,Ln,Qh,eo,no,tu,io,so,sr,Ir,Lr,qr,Ql,Lu,gg,Du,xg,_g,yg,vg,Mg,Sg,bg,xl,eu,en,iM,Lf,ro,zu,iu,Hu=ei(()=>{Nf=0,su=1,Uf=2,rr=1,Ff=2,Yr=3,Us=0,yn=1,Pe=2,ar=0,Zr=1,ru=2,au=3,ou=4,Of=5,or=100,Bf=101,zf=102,Hf=103,kf=104,Gf=200,Vf=201,Wf=202,Xf=203,lu=204,cu=205,qf=206,Yf=207,Zf=208,$f=209,Jf=210,Kf=211,jf=212,Qf=213,tp=214,vl=0,Ml=1,Sl=2,Nr=3,bl=4,El=5,wl=6,Tl=7,ec=0,ep=1,np=2,Ki=0,hu=1,uu=2,du=3,ao=4,fu=5,pu=6,mu=7,Wh="attached",ip="detached",gu=300,ps=301,Fs=302,oo=303,lo=304,fi=1e3,hi=1001,Al=1002,an=1003,nc=1004,xu=1005,Xn=1006,sp=1007,lr=1008,Kn=1009,_u=1010,yu=1011,$r=1012,ic=1013,Oi=1014,jn=1015,ai=1016,sc=1017,rc=1018,cr=1020,vu=35902,Mu=35899,Su=1021,bu=1022,gi=1023,Yi=1026,ji=1027,ac=1028,oc=1029,Os=1030,lc=1031,cc=1033,co=33776,ho=33777,uo=33778,fo=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,po=37490,yc=37491,vc=37808,Mc=37809,Sc=37810,bc=37811,Ec=37812,wc=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Pc=37818,Ic=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Oc=36283,Bc=36284,mo=36285,zc=36286,wa=2300,Rl=2301,_l=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402,rp=3200,go=0,ap=1,oi="",dn="srgb",Ta="srgb-linear",Aa="linear",We="srgb",yl=7680,op=519,lp=512,cp=513,hp=514,Eu=515,up=516,dp=517,wu=518,Tu=519,Au=35044,Ru=35048,Cu="300 es",ui=2e3,Ur=2001;p0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(p0.Float16Array=Float16Array);Vd={},Fr=null;gp={[vl]:vl,[Sl]:wl,[bl]:bl,[Nr]:El,[Ml]:Ml,[wl]:Sl,[Tl]:Tl,[El]:Nr},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=Math.PI/180,Cl=180/Math.PI;Uu=class Uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uu.prototype.isVector2=!0;Lt=Uu,Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+u*y;p<0&&(d=-d,f=-f,x=-x,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fu=class Fu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fu.prototype.isVector3=!0;q=Fu,xh=new q,Wd=new Dn,Ou=class Ou{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],y=s[0],p=s[3],m=s[6],v=s[1],A=s[4],M=s[7],C=s[2],E=s[5],g=s[8];return r[0]=a*y+o*v+l*C,r[3]=a*p+o*A+l*E,r[6]=a*m+o*M+l*g,r[1]=c*y+h*v+u*C,r[4]=c*p+h*A+u*E,r[7]=c*m+h*M+u*g,r[2]=d*y+f*v+x*C,r[5]=d*p+f*A+x*E,r[8]=d*m+f*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;_e=Ou,_h=new _e,Xd=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ie=x0();Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=Ra("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_0=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yh(s[a].image)):r.push(yh(s[a]))}else r=yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};y0=0,vh=new q,qn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=Xn,a=lr,o=gi,l=Kn,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ms(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=gu;qn.DEFAULT_ANISOTROPY=1;Bu=class Bu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,C=(m+1)/2,E=(h+d)/4,g=(u+y)/4,_=(x+p)/4;return A>M&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=g/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;Ne=Bu,Il=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ll=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},tc=class tc{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,y=c*u;e[0]=d+y*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v0,t,M0)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Es.crossVectors(n,ni),Es.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Es.crossVectors(n,ni)),Es.normalize(),ko.crossVectors(ni,Es),s[0]=Es.x,s[4]=ko.x,s[8]=ni.x,s[1]=Es.y,s[5]=ko.y,s[9]=ni.y,s[2]=Es.z,s[6]=ko.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],y=n[6],p=n[10],m=n[14],v=n[3],A=n[7],M=n[11],C=n[15],E=s[0],g=s[4],_=s[8],I=s[12],S=s[1],U=s[5],X=s[9],H=s[13],Z=s[2],$=s[6],et=s[10],J=s[14],rt=s[3],ot=s[7],ut=s[11],Et=s[15];return r[0]=a*E+o*S+l*Z+c*rt,r[4]=a*g+o*U+l*$+c*ot,r[8]=a*_+o*X+l*et+c*ut,r[12]=a*I+o*H+l*J+c*Et,r[1]=h*E+u*S+d*Z+f*rt,r[5]=h*g+u*U+d*$+f*ot,r[9]=h*_+u*X+d*et+f*ut,r[13]=h*I+u*H+d*J+f*Et,r[2]=x*E+y*S+p*Z+m*rt,r[6]=x*g+y*U+p*$+m*ot,r[10]=x*_+y*X+p*et+m*ut,r[14]=x*I+y*H+p*J+m*Et,r[3]=v*E+A*S+M*Z+C*rt,r[7]=v*g+A*U+M*$+C*ot,r[11]=v*_+A*X+M*et+C*ut,r[15]=v*I+A*H+M*J+C*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],y=t[7],p=t[11],m=t[15],v=l*f-c*d,A=o*f-c*u,M=o*d-l*u,C=a*f-c*h,E=a*d-l*h,g=a*u-o*h;return e*(y*v-p*A+m*M)-n*(x*v-p*C+m*E)+s*(x*A-y*C+m*g)-r*(x*M-y*E+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],y=t[13],p=t[14],m=t[15],v=e*o-n*a,A=e*l-s*a,M=e*c-r*a,C=n*l-s*o,E=n*c-r*o,g=s*c-r*l,_=h*y-u*x,I=h*p-d*x,S=h*m-f*x,U=u*p-d*y,X=u*m-f*y,H=d*m-f*p,Z=v*H-A*X+M*U+C*S-E*I+g*_;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/Z;return t[0]=(o*H-l*X+c*U)*$,t[1]=(s*X-n*H-r*U)*$,t[2]=(y*g-p*E+m*C)*$,t[3]=(d*E-u*g-f*C)*$,t[4]=(l*S-a*H-c*I)*$,t[5]=(e*H-s*S+r*I)*$,t[6]=(p*M-x*g-m*A)*$,t[7]=(h*g-d*M+f*A)*$,t[8]=(a*X-o*S+c*_)*$,t[9]=(n*S-e*X-r*_)*$,t[10]=(x*E-y*M+m*v)*$,t[11]=(u*M-h*E-f*v)*$,t[12]=(o*I-a*U-l*_)*$,t[13]=(e*U-n*I+s*_)*$,t[14]=(y*A-x*C-p*v)*$,t[15]=(h*C-u*A+d*v)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,y=a*h,p=a*u,m=o*u,v=l*c,A=l*h,M=l*u,C=n.x,E=n.y,g=n.z;return s[0]=(1-(y+m))*C,s[1]=(f+M)*C,s[2]=(x-A)*C,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(x+A)*g,s[9]=(p-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===ui)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ur)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===ui)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ur)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};tc.prototype.isMatrix4=!0;xe=tc,vr=new q,wi=new xe,v0=new q(0,0,0),M0=new q(1,1,1),Es=new q,ko=new q,ni=new q,Yd=new xe,Zd=new Dn,Hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S0=0,$d=new q,Mr=new Dn,os=new xe,Go=new q,pa=new q,b0=new q,E0=new Dn,Jd=new q(1,0,0),Kd=new q(0,1,0),jd=new q(0,0,1),Qd={type:"added"},w0={type:"removed"},Sr={type:"childadded",child:null},Mh={type:"childremoved",child:null},Sh=!0,bh=!0,ln=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Hn,n=new Dn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new _e}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Jd,t)}rotateY(t){return this.rotateOnAxis(Kd,t)}rotateZ(t){return this.rotateOnAxis(jd,t)}translateOnAxis(t,e){return $d.copy(t).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jd,t)}translateY(t){return this.translateOnAxis(Kd,t)}translateZ(t){return this.translateOnAxis(jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Go.copy(t):Go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(pa,Go,this.up):os.lookAt(Go,pa,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(os),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w0),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,b0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,E0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=t}};ln.DEFAULT_UP=new q(0,1,0);we=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Ys={h:0,s:0,l:0};ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=g0(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eh(a,r,t+1/3),this.g=Eh(a,r,t),this.b=Eh(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Ie.workingToColorSpace(zn.copy(this),t),Math.round(Ae(zn.r*255,0,255))*65536+Math.round(Ae(zn.g*255,0,255))*256+Math.round(Ae(zn.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=dn){Ie.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Ys),Ti.s===0&&(Ti.h=Ys.h),Ys.s===0&&(Ys.h=Ti.h);let n=gh(Ti.h,Ys.h,e),s=gh(Ti.s,Ys.s,e),r=gh(Ti.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ie;ie.NAMES=yp;Ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},js=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new q,ls=new q,wh=new q,cs=new q,br=new q,Er=new q,tf=new q,Th=new q,Ah=new q,Rh=new q,Ch=new Ne,Ph=new Ne,Ih=new Ne,La=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),ls.subVectors(n,e),wh.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(ls),l=Ai.dot(wh),c=ls.dot(ls),h=ls.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),ls.subVectors(t,e),Ai.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ai.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Er.subVectors(r,n),Th.subVectors(t,n);let l=br.dot(Th),c=Er.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,s);let h=br.dot(Ah),u=Er.dot(Ah);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(br,a);Rh.subVectors(t,r);let f=br.dot(Rh),x=Er.dot(Rh);if(x>=0&&f<=x)return e.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Er,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return tf.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(tf,o);let m=1/(p+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(br,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ma),Wo.subVectors(this.max,ma),wr.subVectors(t.a,ma),Tr.subVectors(t.b,ma),Ar.subVectors(t.c,ma),!Lh(A0,wr,Tr,Ar,Wo)))return!1;ws.subVectors(Tr,wr),Ts.subVectors(Ar,Tr),Zs.subVectors(wr,Ar);let e=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-Zs.z,Zs.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,Zs.z,0,-Zs.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-Zs.y,Zs.x,0];return Lh(e,wr,Tr,Ar,Wo)?(Xo.crossVectors(ws,Ts),e=[Xo.x,Xo.y,Xo.z],Lh(e,wr,Tr,Ar,Wo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new q,new q,new q,new q,new q,new q,new q,new q],Ri=new q,Vo=new Pi,wr=new q,Tr=new q,Ar=new q,ws=new q,Ts=new q,Zs=new q,ma=new q,Wo=new q,Xo=new q,$s=new q,A0=[1,0,0,0,1,0,0,0,1];pn=new q,qo=new Lt,R0=0,De=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=t!==void 0?kc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_p(t,this.array)}},Qs=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Da=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}},fe=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},C0=new Pi,ga=new q,Dh=new q,Ii=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):C0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Dh)),this.expandByPoint(ga.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},P0=0,ci=new xe,Nh=new ln,Rr=new q,ii=new Pi,xa=new Pi,Wi=new q,Yo=new q,Zo=new q,Ue=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(f0(t)?Da:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,ii.min),Zo.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Yo.addVectors(ii.min,xa.min),Zo.addVectors(ii.max,xa.max),ii.expandByPoint(Yo),ii.expandByPoint(Zo)):(ii.expandByPoint(xa.min),ii.expandByPoint(xa.max))}ii.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wi.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Wi.add(Rr)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new q,l[I]=new q;let h=new q,u=new q,d=new q,f=new Lt,x=new Lt,y=new Lt,p=new q,m=new q;function v(I,S,U){c[I]=c[S]=c[U]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),x.fromBufferAttribute(r,S),y.fromBufferAttribute(r,U),u.sub(h),d.sub(h),x.sub(f),y.sub(f);let X=1/(x.x*y.y-y.x*x.y);isFinite(X)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(X),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(X),o[I].add(p),o[S].add(p),o[U].add(p),l[I].add(m),l[S].add(m),l[U].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,S=A.length;I<S;++I){let U=A[I],X=U.start,H=U.count;for(let Z=X,$=Math.min(t.count,X+H);Z<$;Z+=3)v(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let M=new q,C=new q,E=new q,g=new q;function _(I){E.fromBufferAttribute(s,I),g.copy(E);let S=o[I];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),C.crossVectors(g,S);let X=C.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,X)}for(let I=0,S=n.count;I<S;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new De(d,h,u)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=ms()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ef(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ef(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Wn=new q,Li=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyMatrix4(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.applyNormalMatrix(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Wn.fromBufferAttribute(this,e),Wn.transformDirection(t),this.setXYZ(e,Wn.x,Wn.y,Wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_p(t,this.data.array)}},Uh=new q,I0=new q,L0=new _e,Ci=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(I0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||L0.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},D0=0,$i=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=Zr,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=new q,Fh=new q,$o=new q,Jo=new q,tr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fh.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot($o),o=Jo.dot(this.direction),l=-Jo.dot($o),c=Jo.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector($o,d),f}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),C=Math.abs(c),E=Math.abs(h),g,_,I,S,U,X,H,Z,$,et,J,rt;if(M>=C&&M>=E?(I=l,X=u,$=x,rt=m,l>=0?(g=c,_=h,S=d,U=f,H=y,Z=p,et=v,J=A):(g=h,_=c,S=f,U=d,H=p,Z=y,et=A,J=v)):C>=E?(I=c,X=d,$=y,rt=v,c>=0?(g=h,_=l,S=f,U=u,H=p,Z=x,et=A,J=m):(g=l,_=h,S=u,U=f,H=x,Z=p,et=m,J=A)):(I=h,X=f,$=p,rt=A,h>=0?(g=l,_=c,S=u,U=d,H=x,Z=y,et=m,J=v):(g=c,_=l,S=d,U=u,H=y,Z=x,et=v,J=m)),I===0)return null;let ot=g/I,ut=_/I,Et=1/I,_t=S-ot*X,Pt=U-ut*X,T=H-ot*$,W=Z-ut*$,P=et-ot*rt,F=J-ut*rt,R=P*W-F*T,N=_t*F-Pt*P,ct=T*Pt-W*_t;if(s){if(R<0||N<0||ct<0)return null}else if((R<0||N<0||ct<0)&&(R>0||N>0||ct>0))return null;let ht=R+N+ct;if(ht===0)return null;let wt=Et*(R*X+N*$+ct*rt);return(ht>0?wt<0:wt>0)?null:this.at(wt/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new xe,Js=new tr,Ko=new Ii,sf=new q,jo=new q,Qo=new q,tl=new q,rf=new q,af=new q,of=new q,el=new Lt,nl=new Lt,il=new Lt,Oh=new Ne,sl=new Ne,lf=new q,rl=new q,Yt=class extends ln{constructor(t=new Ue,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){sl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Oh.fromBufferAttribute(a[c],e),o?sl.addScaledVector(Oh,u):sl.addScaledVector(Oh.sub(n),u))}n.add(sl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Ko.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Ko,sf)===null||Js.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),Js.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,C=A;M<C;M+=3){let E=o.getX(M),g=o.getX(M+1),_=o.getX(M+2);s=al(this,m,t,n,c,h,u,E,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){let v=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=al(this,a,t,n,c,h,u,v,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,C=A;M<C;M+=3){let E=M,g=M+1,_=M+2;s=al(this,m,t,n,c,h,u,E,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){let v=p,A=p+1,M=p+2;s=al(this,a,t,n,c,h,u,v,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};_a=new Ne,cf=new Ne,hf=new Ne,uf=new Ne,ya=new Ne,ol=new q,Bh=new Ii,df=new xe,zh=new tr,Na=class extends Yt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),t.ray.intersectsSphere(Bh)!==!1&&(df.copy(s).invert(),zh.copy(t.ray).applyMatrix4(df),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ya.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ya),n.x=ya.x,n.y=ya.y,n.z=ya.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():de("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;cf.fromBufferAttribute(s.attributes.skinIndex,t),hf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(_a.copy(e),e.set(0,0,0,0)):(_a.set(e.x,e.y,e.z,1),e.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=hf.getComponent(r);if(a!==0){let o=cf.getComponent(r);uf.copy(_a).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(uf,a)}}return e.isVector4&&(e.w=_a.w),e.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},kr=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,h=an,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=new xe,U0=new xe,Ua=class i{constructor(t=[],e=[]){this.uuid=ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){de("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new xe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:U0;ff.multiplyMatrices(o,e[r]),ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new kr(e,t,t,gi,jn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(de("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new xe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Rs=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new xe,pf=new xe,ll=[],mf=new Pi,F0=new xe,va=new Yt,Ma=new Ii,Jn=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),mf.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Ma.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),pf.multiplyMatrices(n,Cr),va.matrixWorld=pf,va.raycast(t,ll);for(let a=0,o=ll.length;a<o;a++){let l=ll[a];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,ac,jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new Ii,O0=new Lt(.5,.5),cl=new q,Cs=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],y=r[9],p=r[10],m=r[11],v=r[12],A=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,m-x,C-v).normalize(),s[1].setComponents(c+a,f+h,m+x,C+v).normalize(),s[2].setComponents(c+o,f+u,m+y,C+A).normalize(),s[3].setComponents(c-o,f-u,m-y,C-A).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,C-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,C-M).normalize(),e===ui)s[5].setComponents(c+l,f+d,m+p,C+M).normalize();else if(e===Ur)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=O0.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new xe,Nl=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Gr=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xf=new xe,$h=new tr,hl=new Ii,ul=new q,Fa=class extends ln{constructor(t=new Ue,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(s),hl.radius+=r,t.ray.intersectsSphere(hl)===!1)return;xf.copy(s).invert(),$h.copy(t.ray).applyMatrix4(xf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,y=f;x<y;x++){let p=c.getX(x);ul.fromBufferAttribute(u,p),_f(ul,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,y=f;x<y;x++)ul.fromBufferAttribute(u,x),_f(ul,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Oa=class extends qn{constructor(t=[],e=ps,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends qn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fs=class extends qn{constructor(t,e,n=Oi,s,r,a,o=an,l=an,c,h=Yi,u=1){if(h!==Yi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends fs{constructor(t,e=Oi,n=ps,s,r,a=an,o=an,l,c=Yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function x(y,p,m,v,A,M,C,E,g,_,I){let S=M/g,U=C/_,X=M/2,H=C/2,Z=E/2,$=g+1,et=_+1,J=0,rt=0,ot=new q;for(let ut=0;ut<et;ut++){let Et=ut*U-H;for(let _t=0;_t<$;_t++){let Pt=_t*S-X;ot[y]=Pt*v,ot[p]=Et*A,ot[m]=Z,c.push(ot.x,ot.y,ot.z),ot[y]=0,ot[p]=0,ot[m]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(_t/g),u.push(1-ut/_),J+=1}}for(let ut=0;ut<_;ut++)for(let Et=0;Et<g;Et++){let _t=d+Et+$*ut,Pt=d+Et+$*(ut+1),T=d+(Et+1)+$*(ut+1),W=d+(Et+1)+$*ut;l.push(_t,Pt,W),l.push(Pt,T,W),rt+=6}o.addGroup(f,rt,I),f+=rt,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Di=class i extends Ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,y=s+1,p=new q,m=new q;for(let v=0;v<=x;v++){let A=0,M=0,C=0,E=0;if(v<=n){let I=v/n,S=I*Math.PI/2;M=-h-t*Math.cos(S),C=t*Math.sin(S),E=-t*Math.cos(S),A=I*u}else if(v<=n+r){let I=(v-n)/r;M=-h+I*e,C=t,E=0,A=u+I*d}else{let I=(v-n-r)/n,S=I*Math.PI/2;M=h+t*Math.sin(S),C=t*Math.cos(S),E=t*Math.sin(S),A=u+d+I*u}let g=Math.max(0,Math.min(1,A/f)),_=0;v===0?_=-.5/s:v===x&&(_=.5/s);for(let I=0;I<=s;I++){let S=I/s,U=S*Math.PI*2,X=Math.sin(U),H=Math.cos(U);m.x=-C*H,m.y=M,m.z=C*X,o.push(m.x,m.y,m.z),p.set(-C*H,E,C*X),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+_,g)}if(v>0){let I=(v-1)*y;for(let S=0;S<s;S++){let U=I+S,X=I+S+1,H=v*y+S,Z=v*y+S+1;a.push(U,X,H),a.push(X,Z,H)}}}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ni=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,h=new Lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,y=[],p=n/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function v(){let M=new q,C=new q,E=0,g=(e-t)/n;for(let _=0;_<=r;_++){let I=[],S=_/r,U=S*(e-t)+t;for(let X=0;X<=s;X++){let H=X/s,Z=H*l+o,$=Math.sin(Z),et=Math.cos(Z);C.x=U*$,C.y=-S*n+p,C.z=U*et,u.push(C.x,C.y,C.z),M.set($,g,et).normalize(),d.push(M.x,M.y,M.z),f.push(H,1-S),I.push(x++)}y.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let S=y[I][_],U=y[I+1][_],X=y[I+1][_+1],H=y[I][_+1];(t>0||I!==0)&&(h.push(S,U,H),E+=3),(e>0||I!==r-1)&&(h.push(U,X,H),E+=3)}c.addGroup(m,E,0),m+=E}function A(M){let C=x,E=new Lt,g=new q,_=0,I=M===!0?t:e,S=M===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),x++;let U=x;for(let X=0;X<=s;X++){let Z=X/s*l+o,$=Math.cos(Z),et=Math.sin(Z);g.x=I*et,g.y=p*S,g.z=I*$,u.push(g.x,g.y,g.z),d.push(0,S,0),E.x=$*.5+.5,E.y=et*.5*S+.5,f.push(E.x,E.y),x++}for(let X=0;X<s;X++){let H=C+X,Z=U+X;M===!0?h.push(Z,Z+1,H):h.push(Z+1,Z,H),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ps=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new xe;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends si{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Vr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};yf=new q,vf=new q,Hh=new Pu,kh=new Pu,Gh=new Pu,Ui=class extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vf.subVectors(s[0],s[1]).add(s[0]),c=vf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),Hh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,y,p),kh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,y,p),Gh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,y,p)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hh.calc(l),kh.calc(l),Gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ha=class extends si{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ea(t,s.x,r.x,a.x,o.x),Ea(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends si{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ea(t,s.x,r.x,a.x,o.x),Ea(t,s.y,r.y,a.y,o.y),Ea(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends si{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends si{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends si{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends si{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y),ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Mf(o,l.x,c.x,h.x,u.x),Mf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Bl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Ui,CubicBezierCurve:Ha,CubicBezierCurve3:Fl,EllipseCurve:Vr,LineCurve:ka,LineCurve3:Ol,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Va,SplineCurve:Wa}),zl=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xa=class extends zl{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ka(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ga(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Vr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends Xa{constructor(t){super(t),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xa().fromJSON(s))}return this}};jh=class{static triangulate(t,e,n=2){return X0(t,e,n)}},qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bf(t),Ef(n,t);let a=t.length;e.forEach(bf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ef(n,e[l]);let o=jh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};$a=class i extends Ue{constructor(t=new Fi([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:lg,A,M=!1,C,E,g,_;if(m){A=m.getSpacedPoints(h),M=!0,d=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,gt),E=new q,g=new q,_=new q}d||(p=0,f=0,x=0,y=0);let I=o.extractPoints(c),S=I.shape,U=I.holes;!qi.isClockWise(S)&&(S=S.reverse());for(let gt=0,Tt=U.length;gt<Tt;gt++){let D=U[gt];qi.isClockWise(D)&&(U[gt]=D.reverse())}function H(gt){let D=10000000000000001e-36,Q=gt[0];for(let V=1;V<=gt.length;V++){let tt=V%gt.length,it=gt[tt],pt=it.x-Q.x,mt=it.y-Q.y,Rt=pt*pt+mt*mt,z=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Q.x),Math.abs(Q.y)),It=D*z*z;if(Rt<=It){gt.splice(tt,1),V--;continue}Q=it}}H(S),U.forEach(H);let Z=U.length,$=S;for(let gt=0;gt<Z;gt++){let Tt=U[gt];S=S.concat(Tt)}function et(gt,Tt,D){return Tt||ge("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Tt,D)}let J=S.length;function rt(gt,Tt,D){let Q,V,tt,it=gt.x-Tt.x,pt=gt.y-Tt.y,mt=D.x-gt.x,Rt=D.y-gt.y,z=it*it+pt*pt,It=it*Rt-pt*mt;if(Math.abs(It)>Number.EPSILON){let Gt=Math.sqrt(z),ee=Math.sqrt(mt*mt+Rt*Rt),ft=Tt.x-pt/Gt,Kt=Tt.y+it/Gt,Nt=D.x-Rt/ee,Qt=D.y+mt/ee,L=((Nt-ft)*Rt-(Qt-Kt)*mt)/(it*Rt-pt*mt);Q=ft+it*L-gt.x,V=Kt+pt*L-gt.y;let b=Q*Q+V*V;if(b<=2)return new Lt(Q,V);tt=Math.sqrt(b/2)}else{let Gt=!1;it>Number.EPSILON?mt>Number.EPSILON&&(Gt=!0):it<-Number.EPSILON?mt<-Number.EPSILON&&(Gt=!0):Math.sign(pt)===Math.sign(Rt)&&(Gt=!0),Gt?(Q=-pt,V=it,tt=Math.sqrt(z)):(Q=it,V=pt,tt=Math.sqrt(z/2))}return new Lt(Q/tt,V/tt)}let ot=[];for(let gt=0,Tt=$.length,D=Tt-1,Q=gt+1;gt<Tt;gt++,D++,Q++)D===Tt&&(D=0),Q===Tt&&(Q=0),ot[gt]=rt($[gt],$[D],$[Q]);let ut=[],Et,_t=ot.concat();for(let gt=0,Tt=Z;gt<Tt;gt++){let D=U[gt];Et=[];for(let Q=0,V=D.length,tt=V-1,it=Q+1;Q<V;Q++,tt++,it++)tt===V&&(tt=0),it===V&&(it=0),Et[Q]=rt(D[Q],D[tt],D[it]);ut.push(Et),_t=_t.concat(Et)}let Pt;if(p===0)Pt=qi.triangulateShape($,U);else{let gt=[],Tt=[];for(let D=0;D<p;D++){let Q=D/p,V=f*Math.cos(Q*Math.PI/2),tt=x*Math.sin(Q*Math.PI/2)+y;for(let it=0,pt=$.length;it<pt;it++){let mt=et($[it],ot[it],tt);N(mt.x,mt.y,-V),Q===0&&gt.push(mt)}for(let it=0,pt=Z;it<pt;it++){let mt=U[it];Et=ut[it];let Rt=[];for(let z=0,It=mt.length;z<It;z++){let Gt=et(mt[z],Et[z],tt);N(Gt.x,Gt.y,-V),Q===0&&Rt.push(Gt)}Q===0&&Tt.push(Rt)}}Pt=qi.triangulateShape(gt,Tt)}let T=Pt.length,W=x+y;for(let gt=0;gt<J;gt++){let Tt=d?et(S[gt],_t[gt],W):S[gt];M?(g.copy(C.normals[0]).multiplyScalar(Tt.x),E.copy(C.binormals[0]).multiplyScalar(Tt.y),_.copy(A[0]).add(g).add(E),N(_.x,_.y,_.z)):N(Tt.x,Tt.y,0)}for(let gt=1;gt<=h;gt++)for(let Tt=0;Tt<J;Tt++){let D=d?et(S[Tt],_t[Tt],W):S[Tt];M?(g.copy(C.normals[gt]).multiplyScalar(D.x),E.copy(C.binormals[gt]).multiplyScalar(D.y),_.copy(A[gt]).add(g).add(E),N(_.x,_.y,_.z)):N(D.x,D.y,u/h*gt)}for(let gt=p-1;gt>=0;gt--){let Tt=gt/p,D=f*Math.cos(Tt*Math.PI/2),Q=x*Math.sin(Tt*Math.PI/2)+y;for(let V=0,tt=$.length;V<tt;V++){let it=et($[V],ot[V],Q);N(it.x,it.y,u+D)}for(let V=0,tt=U.length;V<tt;V++){let it=U[V];Et=ut[V];for(let pt=0,mt=it.length;pt<mt;pt++){let Rt=et(it[pt],Et[pt],Q);M?N(Rt.x,Rt.y+A[h-1].y,A[h-1].x+D):N(Rt.x,Rt.y,u+D)}}}P(),F();function P(){let gt=s.length/3;if(d){let Tt=0,D=J*Tt;for(let Q=0;Q<T;Q++){let V=Pt[Q];ct(V[2]+D,V[1]+D,V[0]+D)}Tt=h+p*2,D=J*Tt;for(let Q=0;Q<T;Q++){let V=Pt[Q];ct(V[0]+D,V[1]+D,V[2]+D)}}else{for(let Tt=0;Tt<T;Tt++){let D=Pt[Tt];ct(D[2],D[1],D[0])}for(let Tt=0;Tt<T;Tt++){let D=Pt[Tt];ct(D[0]+J*h,D[1]+J*h,D[2]+J*h)}}n.addGroup(gt,s.length/3-gt,0)}function F(){let gt=s.length/3,Tt=0;R($,Tt),Tt+=$.length;for(let D=0,Q=U.length;D<Q;D++){let V=U[D];R(V,Tt),Tt+=V.length}n.addGroup(gt,s.length/3-gt,1)}function R(gt,Tt){let D=gt.length;for(;--D>=0;){let Q=D,V=D-1;V<0&&(V=gt.length-1);for(let tt=0,it=h+p*2;tt<it;tt++){let pt=J*tt,mt=J*(tt+1),Rt=Tt+Q+pt,z=Tt+V+pt,It=Tt+V+mt,Gt=Tt+Q+mt;ht(Rt,z,It,Gt)}}}function N(gt,Tt,D){l.push(gt),l.push(Tt),l.push(D)}function ct(gt,Tt,D){wt(gt),wt(Tt),wt(D);let Q=s.length/3,V=v.generateTopUV(n,s,Q-3,Q-2,Q-1);Xt(V[0]),Xt(V[1]),Xt(V[2])}function ht(gt,Tt,D,Q){wt(gt),wt(Tt),wt(Q),wt(Tt),wt(D),wt(Q);let V=s.length/3,tt=v.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);Xt(tt[0]),Xt(tt[1]),Xt(tt[3]),Xt(tt[1]),Xt(tt[2]),Xt(tt[3])}function wt(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function Xt(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bl[s.type]().fromJSON(s)),new i(n,t.options)}},lg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,a),new Lt(o,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Lt(a,1-l),new Lt(c,1-u),new Lt(d,1-x),new Lt(y,1-m)]:[new Lt(o,1-l),new Lt(h,1-u),new Lt(f,1-x),new Lt(p,1-m)]}};nr=class i extends Ue{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new q,d=new Lt,f=new q,x=new q,y=new q,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(x)}for(let v=0;v<=e;v++){let A=n+v*h*s,M=Math.sin(A),C=Math.cos(A);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*C,a.push(u.x,u.y,u.z),d.x=v/e,d.y=E/(t.length-1),o.push(d.x,d.y);let g=l[3*E+0]*M,_=l[3*E+1],I=l[3*E+0]*C;c.push(g,_,I)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let M=A+v*t.length,C=M,E=M+t.length,g=M+t.length+1,_=M+1;r.push(C,E,_),r.push(g,_,E)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ke=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let A=0;A<c;A++){let M=A*u-r;x.push(M,-v,0),y.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,M=v+c*(m+1),C=v+1+c*(m+1),E=v+1+c*m;f.push(A,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ir=class i extends Ue{constructor(t=new Fi([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;qi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let v=x[p];qi.isClockWise(v)===!0&&(x[p]=v.reverse())}let y=qi.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let v=x[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=y.length;p<m;p++){let v=y[p],A=v[0]+u,M=v[1]+u,C=v[2]+u;n.push(A,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};Je=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new q,d=new q,f=[],x=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],A=m/n,M=a+A*o,C=t*Math.cos(M),E=Math.sqrt(t*t-C*C),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let _=0;_<=e;_++){let I=_/e,S=s+I*r;u.x=-E*Math.cos(S),u.y=C,u.z=E*Math.sin(S),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(I+g,1-A),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let A=h[m][v+1],M=h[m][v],C=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&f.push(A,M,E),(m!==n-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Is=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new q,f=new q,x=new q;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ji=class i extends Ue{constructor(t=new Va(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,l=new q,c=new Lt,h=new q,u=[],d=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function y(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),v(),m()}function p(A){h=t.getPointAt(A/e,h);let M=a.normals[A],C=a.binormals[A];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,_=Math.sin(g),I=-Math.cos(g);l.x=I*M.x+_*C.x,l.y=I*M.y+_*C.y,l.z=I*M.z+_*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let M=1;M<=s;M++){let C=(s+1)*(A-1)+(M-1),E=(s+1)*A+(M-1),g=(s+1)*A+M,_=(s+1)*(A-1)+M;x.push(C,E,_),x.push(E,g,_)}}function v(){for(let A=0;A<=e;A++)for(let M=0;M<=s;M++)c.x=A/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Gc={clone:hr,merge:kn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hl=class extends mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_n=class extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ja=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kl=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gl=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*n-e;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,m=-d*p+2*d*y-d*x,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*x+1,A=(-1-f)*p+(1.5+f)*y+.5*x,M=f*p-f*y;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+v*a[c+C]+A*a[l+C]+M*a[u+C];return r}},Wl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Xl=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ql=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),y=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let y=a[c+x],p=a[l+x],m=f*d+x*2,v=u[m],A=u[m+1],M=t*d+x*2,C=h[M],E=h[M+1],g=mg(n,e,v,C,s);r[x]=Ep(g,y,A,E,p)}return r}};ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pl(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ql(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return _l;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pl(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pl(this.settings)&&(Af(this.settings.inTangents,t),Af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ge("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&m0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let y=e[u+x];if(y!==e[d+x]||y!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Rl;Ds=class extends ri{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=wa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;Yl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="color";Zl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="number";$l=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;Ns=class extends ri{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=wa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;Jl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};Jl.prototype.ValueTypeName="vector";Kl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Kl,jl=class{constructor(t){this.manager=t!==void 0?t:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";Xr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ja=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new xe,Rf=new q,Cf=new q,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rf),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ml=new q,gl=new Dn,Xi=new q,to=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ml,gl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ml,gl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new q,Pf=new Lt,If=new Lt,Ln=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,Pf,If),e.subVectors(If,Pf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends Qa{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends Xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},no=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Qa{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},so=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},sr=class extends Dl{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Ir=-90,Lr=1,qr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new Ln(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ql=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Lu="\\[\\]\\.:\\/",gg=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",xg="[^"+Lu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",Du),yg=/(WCOD+)?/.source.replace("WCOD",xg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Sg=new RegExp("^"+_g+yg+vg+Mg+"$"),bg=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],eu=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(t){let e=Sg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(e.objectIndex)||xl.includes(s)||xl.includes(r)){ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=eu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];iM=new Float32Array(1),Lf=new xe,ro=class{constructor(t,e,n=0,s=1/0){this.ray=new tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lf),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(Df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(Df),n}};zu=class zu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zu.prototype.isMatrix2=!0;iu=zu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Yp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Tg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let y=d[f],p=d[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,y=d.length;x<y;x++){let p=d[x];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function qc(i,t,e){return new yo(i,{minFilter:lr,generateMipmaps:t,type:ai,colorSpace:Ta,depthBuffer:e})}function jr(i,t,e){return new mi({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:yn,blending:ar,depthTest:!1,depthWrite:!1})}function Tp(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ap(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function ly(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function hy(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function y(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let g=E.mapping;(g===ps||g===Fs||g===oo||g===lo)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(C):E=t.get(E)}return E}function p(C){let E=C.background,g=f.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(C,g));let _=C.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==_){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Vu(i)),g.renderTarget=x.fromTexture(E,_,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function m(C){let E=!1,g=y(C);g===null?A(a,o):g&&g.isColor&&(A(g,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,E){let g=y(E);g&&g.isCubeTexture?(c===void 0&&(c=new Yt(new Cn(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:hr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,I,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zp),c.material.toneMapped=Ie.getTransfer(g.colorSpace)!==We,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Yt(new ke(2,2),new mi({name:"BackgroundMaterial",uniforms:hr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(g.colorSpace)!==We,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,E){C.getRGB(Vc,Iu(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:m,addToRenderList:v,dispose:M}}function uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,X,H,Z,$){let et=!1,J=u(U,Z,H,X);r!==J&&(r=J,c(r.object)),et=f(U,Z,H,$),et&&x(U,Z,H,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,M(U,X,H,Z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,X,H,Z){let $=Z.wireframe===!0,et=n[X.id];et===void 0&&(et={},n[X.id]=et);let J=U.isInstancedMesh===!0?U.id:0,rt=et[J];rt===void 0&&(rt={},et[J]=rt);let ot=rt[H.id];ot===void 0&&(ot={},rt[H.id]=ot);let ut=ot[$];return ut===void 0&&(ut=d(l()),ot[$]=ut),ut}function d(U){let X=[],H=[],Z=[];for(let $=0;$<e;$++)X[$]=0,H[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:H,attributeDivisors:Z,object:U,attributes:{},index:null}}function f(U,X,H,Z){let $=r.attributes,et=X.attributes,J=0,rt=H.getAttributes();for(let ot in rt)if(rt[ot].location>=0){let Et=$[ot],_t=et[ot];if(_t===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),Et===void 0||Et.attribute!==_t||_t&&Et.data!==_t.data)return!0;J++}return r.attributesNum!==J||r.index!==Z}function x(U,X,H,Z){let $={},et=X.attributes,J=0,rt=H.getAttributes();for(let ot in rt)if(rt[ot].location>=0){let Et=et[ot];Et===void 0&&(ot==="instanceMatrix"&&U.instanceMatrix&&(Et=U.instanceMatrix),ot==="instanceColor"&&U.instanceColor&&(Et=U.instanceColor));let _t={};_t.attribute=Et,Et&&Et.data&&(_t.data=Et.data),$[ot]=_t,J++}r.attributes=$,r.attributesNum=J,r.index=Z}function y(){let U=r.newAttributes;for(let X=0,H=U.length;X<H;X++)U[X]=0}function p(U){m(U,0)}function m(U,X){let H=r.newAttributes,Z=r.enabledAttributes,$=r.attributeDivisors;H[U]=1,Z[U]===0&&(i.enableVertexAttribArray(U),Z[U]=1),$[U]!==X&&(i.vertexAttribDivisor(U,X),$[U]=X)}function v(){let U=r.newAttributes,X=r.enabledAttributes;for(let H=0,Z=X.length;H<Z;H++)X[H]!==U[H]&&(i.disableVertexAttribArray(H),X[H]=0)}function A(U,X,H,Z,$,et,J){J===!0?i.vertexAttribIPointer(U,X,H,$,et):i.vertexAttribPointer(U,X,H,Z,$,et)}function M(U,X,H,Z){y();let $=Z.attributes,et=H.getAttributes(),J=X.defaultAttributeValues;for(let rt in et){let ot=et[rt];if(ot.location>=0){let ut=$[rt];if(ut===void 0&&(rt==="instanceMatrix"&&U.instanceMatrix&&(ut=U.instanceMatrix),rt==="instanceColor"&&U.instanceColor&&(ut=U.instanceColor)),ut!==void 0){let Et=ut.normalized,_t=ut.itemSize,Pt=t.get(ut);if(Pt===void 0)continue;let T=Pt.buffer,W=Pt.type,P=Pt.bytesPerElement,F=W===i.INT||W===i.UNSIGNED_INT||ut.gpuType===ic;if(ut.isInterleavedBufferAttribute){let R=ut.data,N=R.isInterleavedBuffer===!0?R.stride:R.itemSize,ct=ut.offset;if(R.isInstancedInterleavedBuffer||R.isInstancedBufferAttribute){for(let ht=0;ht<ot.locationSize;ht++)m(ot.location+ht,R.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ht=0;ht<ot.locationSize;ht++)p(ot.location+ht);i.bindBuffer(i.ARRAY_BUFFER,T);for(let ht=0;ht<ot.locationSize;ht++)A(ot.location+ht,_t/ot.locationSize,W,Et,N*P,(ct+_t/ot.locationSize*ht)*P,F)}else{if(ut.isInstancedBufferAttribute){for(let R=0;R<ot.locationSize;R++)m(ot.location+R,ut.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let R=0;R<ot.locationSize;R++)p(ot.location+R);i.bindBuffer(i.ARRAY_BUFFER,T);for(let R=0;R<ot.locationSize;R++)A(ot.location+R,_t/ot.locationSize,W,Et,_t*P,_t/ot.locationSize*R*P,F)}}else if(J!==void 0){let Et=J[rt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(ot.location,Et);break;case 3:i.vertexAttrib3fv(ot.location,Et);break;case 4:i.vertexAttrib4fv(ot.location,Et);break;default:i.vertexAttrib1fv(ot.location,Et)}}}}v()}function C(){I();for(let U in n){let X=n[U];for(let H in X){let Z=X[H];for(let $ in Z){let et=Z[$];for(let J in et)h(et[J].object),delete et[J];delete Z[$]}}delete n[U]}}function E(U){if(n[U.id]===void 0)return;let X=n[U.id];for(let H in X){let Z=X[H];for(let $ in Z){let et=Z[$];for(let J in et)h(et[J].object),delete et[J];delete Z[$]}}delete n[U.id]}function g(U){for(let X in n){let H=n[X];for(let Z in H){let $=H[Z];if($[U.id]===void 0)continue;let et=$[U.id];for(let J in et)h(et[J].object),delete et[J];delete $[U.id]}}}function _(U){for(let X in n){let H=n[X],Z=U.isInstancedMesh===!0?U.id:0,$=H[Z];if($!==void 0){for(let et in $){let J=$[et];for(let rt in J)h(J[rt].object),delete J[rt];delete $[et]}delete H[Z],Object.keys(H).length===0&&delete n[X]}}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function dy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==gi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Kn&&g!==jn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:C,samples:E}}function py(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ci,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,A=v*4,M=m.clippingState||null;l.value=M,M=h(x,d,A,f);for(let C=0;C!==A;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==y;++A,M+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function vy(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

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
	`)}function My(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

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
	`)}function Sy(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gy}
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
	`)}function by(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oo||f===lo)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new yo(x.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===oo||f===lo,y=f===ps||f===Fs;if(x||y){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Kr(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return x&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Kr(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=ps:f===lo&&(d.mapping=Fs),d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ey(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&di("WebGLRenderer: "+n+" extension not supported."),s}}}function wy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(x){let y=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,A=p.count>=65535?Da:Qs,M=new A(Math.ceil(v/3)*6,1),C=M.array;if(y!==null){let g=y.array;m=y.version;for(let _=0,I=0;_<v;_+=3){let S=g[_+0],U=g[_+1],X=g[_+2];C[I++]=S,C[I++]=U,C[I++]=U,C[I++]=X,C[I++]=X,C[I++]=S}}else{m=p.version;for(let g=0,_=0;g<v;g+=3){let I=g+0,S=g+1,U=g+2;C[_++]=I,C[_++]=S,C[_++]=S,C[_++]=U,C[_++]=U,C[_++]=I}}M.version=m;let E=r.get(x);E&&t.remove(E),r.set(x,M)}function d(x){let y=r.get(x);if(y){let p=x.index;p!==null&&y.version<p.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Ty(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ay(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ry(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*C*4*u),g=new Pa(E,M,C,u);g.type=jn,g.needsUpdate=!0;let _=A*4;for(let S=0;S<u;S++){let U=p[S],X=m[S],H=v[S],Z=M*C*4*S;for(let $=0;$<U.count;$++){let et=$*_;f===!0&&(s.fromBufferAttribute(U,$),E[Z+et+0]=s.x,E[Z+et+1]=s.y,E[Z+et+2]=s.z,E[Z+et+3]=0),x===!0&&(s.fromBufferAttribute(X,$),E[Z+et+4]=s.x,E[Z+et+5]=s.y,E[Z+et+6]=s.z,E[Z+et+7]=0),y===!0&&(s.fromBufferAttribute(H,$),E[Z+et+8]=s.x,E[Z+et+9]=s.y,E[Z+et+10]=s.z,E[Z+et+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Lt(M,C)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cy(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Iy(i,t,e,n,s,r){let a=new Yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let u=new Hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(h,u),f=new no(-1,1,1,-1,0,1),x=null,y=null,p=!1,m,v=null,A=[],M=!1,C=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let _=0;_<A.length;_++){let I=A[_];I.setSize&&I.setSize(E,g)}},this.setEffects=function(E){A=E,M=A.length>0&&A[0].isRenderPass===!0;let g=a.width,_=a.height;A.length>0&&o===null&&(o=new Yn(g,_,{type:ai,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(g,_,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(S=>S.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new fs(g,_),r===!0&&(c.format=ji,c.type=cr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let S=0;S<A.length;S++){let U=A[S];U.setSize&&U.setSize(g,_),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(E,g){if(p||E.toneMapping===Ki&&A.length===0)return!1;if(v=g,g!==null){let _=g.width,I=g.height;(a.width!==_||a.height!==I)&&this.setSize(_,I)}return M===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Ki,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,p=!0;let g=performance.now(),_=(g-C)/1e3;C=g;let I=a,S=o;for(let U=0;U<A.length;U++){let X=A[U];X.enabled!==!1&&(X.render(E,S,I,_),X.needsSwap!==!1&&(I=S,S=S===o?l:o))}if(x!==E.outputColorSpace||y!==E.toneMapping){x=E.outputColorSpace,y=E.toneMapping,u.defines={},Ie.getTransfer(x)===We&&(u.defines.SRGB_TRANSFER="");let U=Py[y];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(v),E.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zc(i,t){let e=Ip[t];e===void 0&&(e=new Int32Array(t),Ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;Np.set(n),i.uniformMatrix2fv(this.addr,!1,Np),Mn(e,n)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;Dp.set(n),i.uniformMatrix3fv(this.addr,!1,Dp),Mn(e,n)}}function By(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;Lp.set(n),i.uniformMatrix4fv(this.addr,!1,Lp),Mn(e,n)}}function zy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function Vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function $c(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$c(jp):r=Kp,e.setTexture2D(t||r,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||em,s)}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$c(Qp):r=nm,e.setTextureCube(t||r,s)}function Jy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tm,s)}function Ky(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return ky;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return $y;case 36289:case 36303:case 36311:case 36292:return Jy}}function jy(i,t){i.uniform1fv(this.addr,t)}function Qy(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rv(i,t){i.uniform1iv(this.addr,t)}function av(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function lv(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function hv(i,t){i.uniform2uiv(this.addr,t)}function uv(i,t){i.uniform3uiv(this.addr,t)}function dv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$c(jp):a=Kp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function pv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||em,r[a])}function mv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$c(Qp):a=nm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gv(i,t,e){let n=this.cache,s=t.length,r=Zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tm,r[a])}function xv(i){switch(i){case 5126:return jy;case 35664:return Qy;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return rv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return lv;case 5125:return cv;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}function Up(i,t){i.seq.push(t),i.map[t.id]=t}function _v(i,t,e){let n=i.name,s=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),a=ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Up(e,c===void 0?new Wu(o,i,t):new Xu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qu(o),Up(e,u)),e=u}}}function Fp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Sv(i){Ie._getMatrix(Op,Ie.workingColorSpace,i);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mv(i.getShaderSource(t),o)}else return r}function bv(i,t){let e=Sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function wv(i,t){let e=Ev[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Tv(){Ie.getLuminanceCoefficients(Wc);let i=Wc.x.toFixed(4),t=Wc.y.toFixed(4),e=Wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _o(i){return i!==""}function zp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Yu(i){return i.replace(Pv,Iv)}function Iv(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}function kp(i){return i.replace(Lv,Dv)}function Dv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Uv(i){return Nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function zv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bv[i.combine]||"ENVMAP_BLENDING_NONE"}function Hv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Uv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ov(e),u=zv(e),d=Av(e),f=Rv(r),x=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(y=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[Gp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?Re.tonemapping_pars_fragment:"",e.toneMapping!==Ki?wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,bv("linearToOutputTexel",e.outputColorSpace),Tv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),a=Yu(a),a=zp(a,e),a=Hp(a,e),o=Yu(o),o=zp(o,e),o=Hp(o,e),a=kp(a),o=kp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,A=m+p+o,M=Fp(s,s.VERTEX_SHADER,v),C=Fp(s,s.FRAGMENT_SHADER,A);s.attachShader(x,M),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(S){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(C)||"",Z=U.trim(),$=X.trim(),et=H.trim(),J=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,C);else{let ot=Bp(s,M,"vertex"),ut=Bp(s,C,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Z+`
`+ot+`
`+ut)}else Z!==""?de("WebGLProgram: Program Info Log:",Z):($===""||et==="")&&(rt=!1);rt&&(S.diagnostics={runnable:J,programLog:Z,vertexShader:{log:$,prefix:y},fragmentShader:{log:et,prefix:p}})}s.deleteShader(M),s.deleteShader(C),g=new Jr(s,x),_=Cv(s,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,yv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=C,this}function Gv(i){return i===Os||i===po||i===mo}function Vv(i,t,e,n,s,r){let a=new Br,o=new Zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,_,I,S,U,X){let H=S.fog,Z=U.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,J=t.get(g.envMap||$,et),rt=d[g.type],ot=n.precision;g.precision!==null&&(ot=n.getMaxPrecision(g.precision),ot!==g.precision&&de("WebGLProgram.getParameters:",g.precision,"not supported, using",ot,"instead."));let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Et=ut!==void 0?ut.length:0,_t=0;Z.morphAttributes.position!==void 0&&(_t=1),Z.morphAttributes.normal!==void 0&&(_t=2),Z.morphAttributes.color!==void 0&&(_t=3);let Pt,T,W,P;if(rt){let St=ts[rt];Pt=St.vertexShader,T=St.fragmentShader}else{Pt=g.vertexShader,T=g.fragmentShader;let St=o.getVertexShaderStage(g),Ut=o.getFragmentShaderStage(g);o.update(g,St,Ut),W=St.id,P=Ut.id}let F=i.getRenderTarget(),R=i.state.buffers.depth.getReversed(),N=U.isInstancedMesh===!0,ct=U.isBatchedMesh===!0,ht=!!g.map,wt=!!g.matcap,Xt=!!J,gt=Xt&&J.isPMREMTexture===!0,Tt=!!g.aoMap,D=!!g.lightMap,Q=!!g.bumpMap&&g.wireframe===!1,V=!!g.normalMap,tt=!!g.displacementMap,it=!!g.emissiveMap,pt=!!g.metalnessMap,mt=!!g.roughnessMap,Rt=g.anisotropy>0,z=g.clearcoat>0,It=g.diffuseRoughness>0,Gt=g.dispersion>0,ee=g.retroreflectivity>0,ft=g.iridescence>0,Kt=g.sheen>0,Nt=g.transmission>0,Qt=Rt&&!!g.anisotropyMap,L=z&&!!g.clearcoatMap,b=z&&!!g.clearcoatNormalMap,nt=z&&!!g.clearcoatRoughnessMap,At=It&&!!g.diffuseRoughnessMap,bt=ft&&!!g.iridescenceMap,Bt=ft&&!!g.iridescenceThicknessMap,Vt=Kt&&!!g.sheenColorMap,vt=Kt&&!!g.sheenRoughnessMap,Mt=!!g.specularMap,kt=!!g.specularColorMap,se=!!g.specularIntensityMap,G=Nt&&!!g.transmissionMap,yt=Nt&&!!g.thicknessMap,O=!!g.gradientMap,k=!!g.alphaMap,j=g.alphaTest>0,K=!!g.alphaHash,xt=!!g.extensions,at=Ki;g.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(at=i.toneMapping);let qt=gt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,zt={shaderID:rt,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:T,defines:g.defines,customVertexShaderID:W,customFragmentShaderID:P,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:ot,batching:ct,batchingColor:ct&&U._colorsTexture!==null,instancing:N,instancingColor:N&&U.instanceColor!==null,instancingMorph:N&&U.morphTexture!==null,outputColorSpace:F===null?i.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ht,matcap:wt,envMap:Xt,envMapMode:Xt&&J.mapping,envMapPMREM:gt,envMapMaxLod:gt?qt.length-1:null,envMapSize:gt?qt[0].width:null,aoMap:Tt,lightMap:D,bumpMap:Q,normalMap:V,displacementMap:tt,emissiveMap:it,normalMapObjectSpace:V&&g.normalMapType===ap,normalMapTangentSpace:V&&g.normalMapType===go,packedNormalMap:V&&g.normalMapType===go&&Gv(g.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:Rt,anisotropyMap:Qt,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:nt,diffuseRoughness:It,diffuseRoughnessMap:At,dispersion:Gt,retroreflection:ee,iridescence:ft,iridescenceMap:bt,iridescenceThicknessMap:Bt,sheen:Kt,sheenColorMap:Vt,sheenRoughnessMap:vt,specularMap:Mt,specularColorMap:kt,specularIntensityMap:se,transmission:Nt,transmissionMap:G,thicknessMap:yt,gradientMap:O,opaque:g.transparent===!1&&g.blending===Zr&&g.alphaToCoverage===!1,alphaMap:k,alphaTest:j,alphaHash:K,combine:g.combine,mapUv:ht&&f(g.map.channel),aoMapUv:Tt&&f(g.aoMap.channel),lightMapUv:D&&f(g.lightMap.channel),bumpMapUv:Q&&f(g.bumpMap.channel),normalMapUv:V&&f(g.normalMap.channel),displacementMapUv:tt&&f(g.displacementMap.channel),emissiveMapUv:it&&f(g.emissiveMap.channel),metalnessMapUv:pt&&f(g.metalnessMap.channel),roughnessMapUv:mt&&f(g.roughnessMap.channel),anisotropyMapUv:Qt&&f(g.anisotropyMap.channel),clearcoatMapUv:L&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:vt&&f(g.sheenRoughnessMap.channel),specularMapUv:Mt&&f(g.specularMap.channel),specularColorMapUv:kt&&f(g.specularColorMap.channel),specularIntensityMapUv:se&&f(g.specularIntensityMap.channel),transmissionMapUv:G&&f(g.transmissionMap.channel),thicknessMapUv:yt&&f(g.thicknessMap.channel),alphaMapUv:k&&f(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(V||Rt),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&(ht||k),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&V===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:R,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:_t,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:ht&&g.map.isVideoTexture===!0&&Ie.getTransfer(g.map.colorSpace)===We,decodeVideoTextureEmissive:it&&g.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(g.emissiveMap.colorSpace)===We,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pe,flipSided:g.side===yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&g.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function y(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)_.push(I),_.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(_,g),m(_,g)),_.push(g.customProgramCacheKey),_.join()}function p(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function m(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let _=d[g.type],I;if(_){let S=ts[_];I=Gc.clone(S.uniforms)}else I=g.uniforms;return I}function A(g,_){let I=h.get(_);return I!==void 0?++I.usedTimes:(I=new Hv(i,_,g,s),c.push(I),h.set(_,I)),I}function M(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:E}}function Wv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Vp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,y,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,x,y,p,m,v){v.reversedDepth===!0&&(p=-p);let A=o(d,f,x,y,p,m);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(d,f,x,y,p,m){let v=o(d,f,x,y,p,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Xv),n.length>1&&n.sort(f||Vp),s.length>1&&s.sort(f||Vp)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function qv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wp,i.set(n,[a])):s>=r.length?(a=new Wp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ie};break;case"SpotLight":e={position:new q,direction:new q,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Zv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Jv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kv(i){let t=new Yv,e=Zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new xe,a=new xe;function o(c){let h=0,u=0,d=0,f=0,x=0,y=0,p=0,m=0,v=0,A=0,M=0,C=0,E=0,g=0,_=0,I=0;c.sort(Jv);for(let U=0,X=c.length;U<X;U++){let H=c[U],Z=H.color,$=H.intensity,et=H.distance,J=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Os?J=H.shadow.map.texture:J=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=Z.r*$,u+=Z.g*$,d+=Z.b*$;else if(H.isSunLight){let rt=t.get(H);if(rt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ot=H.shadow,ut=e.get(H);ut.shadowIntensity=ot.intensity,ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[x]=ut,n.sunShadowMap[x]=J;let Et=ot.getViewportCount();for(let _t=0;_t<Et;_t++)n.sunShadowMatrix[y+_t]=ot.getMatrix(_t),n.sunShadowCascade[y+_t]=ot._cascadeData[_t];y+=Et,x++}n.sun[f]=rt,f++}else if(H.isDirectionalLight){let rt=t.get(H);if(rt.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let ot=H.shadow,ut=e.get(H);ut.shadowIntensity=ot.intensity,ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize=ot.mapSize,n.directionalShadow[p]=ut,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=H.shadow.matrix,C++}n.directional[p]=rt,p++}else if(H.isSpotLight){let rt=t.get(H);rt.position.setFromMatrixPosition(H.matrixWorld),rt.color.copy(Z).multiplyScalar($),rt.distance=et,rt.coneCos=Math.cos(H.angle),rt.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),rt.decay=H.decay,n.spot[v]=rt;let ot=H.shadow;if(H.map&&(n.spotLightMap[_]=H.map,_++,ot.updateMatrices(H),H.castShadow&&I++),n.spotLightMatrix[v]=ot.matrix,H.castShadow){let ut=e.get(H);ut.shadowIntensity=ot.intensity,ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize=ot.mapSize,n.spotShadow[v]=ut,n.spotShadowMap[v]=J,g++}v++}else if(H.isRectAreaLight){let rt=t.get(H);rt.color.copy(Z).multiplyScalar($),rt.halfWidth.set(H.width*.5,0,0),rt.halfHeight.set(0,H.height*.5,0),n.rectArea[A]=rt,A++}else if(H.isPointLight){let rt=t.get(H);if(rt.color.copy(H.color).multiplyScalar(H.intensity),rt.distance=H.distance,rt.decay=H.decay,H.castShadow){let ot=H.shadow,ut=e.get(H);ut.shadowIntensity=ot.intensity,ut.shadowBias=ot.bias,ut.shadowNormalBias=ot.normalBias,ut.shadowRadius=ot.radius,ut.shadowMapSize=ot.mapSize,ut.shadowCameraNear=ot.camera.near,ut.shadowCameraFar=ot.camera.far,n.pointShadow[m]=ut,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=H.shadow.matrix,E++}n.point[m]=rt,m++}else if(H.isHemisphereLight){let rt=t.get(H);rt.skyColor.copy(H.color).multiplyScalar($),rt.groundColor.copy(H.groundColor).multiplyScalar($),n.hemi[M]=rt,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==p||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==A||S.hemiLength!==M||S.numSunShadows!==x||S.numDirectionalShadows!==C||S.numPointShadows!==E||S.numSpotShadows!==g||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,S.sunLength=f,S.directionalLength=p,S.pointLength=m,S.spotLength=v,S.rectAreaLength=A,S.hemiLength=M,S.numSunShadows=x,S.numDirectionalShadows=C,S.numPointShadows=E,S.numSpotShadows=g,S.numSpotMaps=_,n.version=$v++)}function l(c,h){let u=0,d=0,f=0,x=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(M.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Xp(i){let t=new Kv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function jv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xp(i),t.set(s,[o])):r>=a.length?(o=new Xp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function i1(i,t,e){let n=new Cs,s=new Lt,r=new Lt,a=new Ne,o=new kl,l=new Gl,c={},h=e.maxTextureSize,u={[Us]:yn,[yn]:Us,[Pe]:Pe},d=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Qv,fragmentShader:t1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ue;x.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Yt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(E,g,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Ff&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let I=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ar),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let H=m!==this.type;H&&g.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach($=>$.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,$=E.length;Z<$;Z++){let et=E[Z],J=et.shadow;if(J===void 0){de("WebGLShadowMap:",et,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=ot,J.map===null||H===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Yr){if(et.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Yn(s.x,s.y,{format:Os,type:ai,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),J.map.texture.name=et.name+".shadowMap",J.map.depthTexture=new fs(s.x,s.y,jn),J.map.depthTexture.name=et.name+".shadowMapDepth",J.map.depthTexture.format=Yi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=an,J.map.depthTexture.magFilter=an}else et.isPointLight?(J.map=new yo(s.x),J.map.depthTexture=new Ba(s.x,Oi)):(J.map=new Yn(s.x,s.y),J.map.depthTexture=new fs(s.x,s.y,Oi)),J.map.depthTexture.name=et.name+".shadowMap",J.map.depthTexture.format=Yi,this.type===rr?(J.map.depthTexture.compareFunction=ot?wu:Eu,J.map.depthTexture.minFilter=Xn,J.map.depthTexture.magFilter=Xn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=an,J.map.depthTexture.magFilter=an);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ut=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();et.isPointLight!==!0&&J.updateMatrices(et,_);let Et=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:_.layers;for(let _t=0;_t<ut;_t++){let Pt=J.getCamera(_t);if(et.isPointLight){let T=J.camera,W=J.matrix,P=et.distance||T.far;P!==T.far&&(T.far=P,T.updateProjectionMatrix()),xo.setFromMatrixPosition(et.matrixWorld),T.position.copy(xo),Gu.copy(T.position),Gu.add(e1[_t]),T.up.copy(n1[_t]),T.lookAt(Gu),T.updateMatrixWorld(),W.makeTranslation(-xo.x,-xo.y,-xo.z),qp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),J._frustum.setFromProjectionMatrix(qp,T.coordinateSystem,T.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(J.map),i.clear());let T=J.getViewport(_t);a.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),X.viewport(a)}n=J.getFrustum(_t),M(g,_,Pt,et,Et,this.type)}J.isPointLightShadow!==!0&&this.type===Yr&&v(J,_),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,S,U)};function v(E,g){let _=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Yn(s.x,s.y,{format:Os,type:ai}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,_,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,_,f,y,null)}function A(E,g,_,I){let S=null,U=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)S=U;else if(S=_.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=S.uuid,H=g.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let $=Z[H];$===void 0&&($=S.clone(),Z[H]=$,g.addEventListener("dispose",C)),S=$}if(S.visible=g.visible,S.wireframe=g.wireframe,I===Yr?S.side=g.shadowSide!==null?g.shadowSide:g.side:S.side=g.shadowSide!==null?g.shadowSide:u[g.side],S.alphaMap=g.alphaMap,S.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,S.map=g.map,S.clipShadows=g.clipShadows,S.clippingPlanes=g.clippingPlanes,S.clipIntersection=g.clipIntersection,S.displacementMap=g.displacementMap,S.displacementScale=g.displacementScale,S.displacementBias=g.displacementBias,S.wireframeLinewidth=g.wireframeLinewidth,S.linewidth=g.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=i.properties.get(S);X.light=_}return S}function M(E,g,_,I,S,U){if(E.visible===!1)return;if(E.layers.test(S)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===Yr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),$=E.material;if(Array.isArray($)){let et=Z.groups;for(let J=0,rt=et.length;J<rt;J++){let ot=et[J],ut=$[ot.materialIndex];if(ut&&ut.visible){let Et=A(E,ut,I,U);E.onBeforeShadow(i,E,g,_,Z,Et,ot),i.renderBufferDirect(_,null,Z,Et,E,ot),E.onAfterShadow(i,E,g,_,Z,Et,ot)}}}else if($.visible){let et=A(E,$,I,U);E.onBeforeShadow(i,E,g,_,Z,et,null),i.renderBufferDirect(_,null,Z,et,E,null),E.onAfterShadow(i,E,g,_,Z,et,null)}}let H=E.children;for(let Z=0,$=H.length;Z<$;Z++)M(H[Z],g,_,I,S,U)}function C(E){E.target.removeEventListener("dispose",C);for(let _ in c){let I=c[_],S=E.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}}function s1(i,t){function e(){let G=!1,yt=new Ne,O=null,k=new Ne(0,0,0,0);return{setMask:function(j){O!==j&&!G&&(i.colorMask(j,j,j,j),O=j)},setLocked:function(j){G=j},setClear:function(j,K,xt,at,qt){qt===!0&&(j*=at,K*=at,xt*=at),yt.set(j,K,xt,at),k.equals(yt)===!1&&(i.clearColor(j,K,xt,at),k.copy(yt))},reset:function(){G=!1,O=null,k.set(-1,0,0,0)}}}function n(){let G=!1,yt=!1,O=null,k=null,j=null;return{setReversed:function(K){if(yt!==K){let xt=t.get("EXT_clip_control");K?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),yt=K;let at=j;j=null,this.setClear(at)}},getReversed:function(){return yt},setTest:function(K){K?R(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(K){O!==K&&!G&&(i.depthMask(K),O=K)},setFunc:function(K){if(yt&&(K=gp[K]),k!==K){switch(K){case vl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}k=K}},setLocked:function(K){G=K},setClear:function(K){j!==K&&(j=K,yt&&(K=1-K),i.clearDepth(K))},reset:function(){G=!1,O=null,k=null,j=null,yt=!1}}}function s(){let G=!1,yt=null,O=null,k=null,j=null,K=null,xt=null,at=null,qt=null;return{setTest:function(zt){G||(zt?R(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(zt){yt!==zt&&!G&&(i.stencilMask(zt),yt=zt)},setFunc:function(zt,St,Ut){(O!==zt||k!==St||j!==Ut)&&(i.stencilFunc(zt,St,Ut),O=zt,k=St,j=Ut)},setOp:function(zt,St,Ut){(K!==zt||xt!==St||at!==Ut)&&(i.stencilOp(zt,St,Ut),K=zt,xt=St,at=Ut)},setLocked:function(zt){G=zt},setClear:function(zt){qt!==zt&&(i.clearStencil(zt),qt=zt)},reset:function(){G=!1,yt=null,O=null,k=null,j=null,K=null,xt=null,at=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],y=null,p=!1,m=null,v=null,A=null,M=null,C=null,E=null,g=null,_=new ie(0,0,0),I=0,S=!1,U=null,X=null,H=null,Z=null,$=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),J=rt>=1):ot.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),J=rt>=2);let ut=null,Et={},_t=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),T=new Ne().fromArray(_t),W=new Ne().fromArray(Pt);function P(G,yt,O,k){let j=new Uint8Array(4),K=i.createTexture();i.bindTexture(G,K),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<O;xt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,k,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(yt+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return K}let F={};F[i.TEXTURE_2D]=P(i.TEXTURE_2D,i.TEXTURE_2D,1),F[i.TEXTURE_CUBE_MAP]=P(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[i.TEXTURE_2D_ARRAY]=P(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),F[i.TEXTURE_3D]=P(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),R(i.DEPTH_TEST),a.setFunc(Nr),V(!1),tt(su),R(i.CULL_FACE),D(ar);function R(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function N(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ct(G,yt){return G===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===yt&&d[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),d[i.DRAW_FRAMEBUFFER]=yt,d[i.READ_FRAMEBUFFER]=yt,!0):d[G]===yt?!1:(i.bindFramebuffer(G,yt),d[G]=yt,!0)}function ht(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),d[G]||null}function wt(G,yt){let O=x,k=!1;if(G){O=f.get(yt),O===void 0&&(O=[],f.set(yt,O));let j=G.textures;if(O.length!==j.length||O[0]!==i.COLOR_ATTACHMENT0){for(let K=0,xt=j.length;K<xt;K++)O[K]=i.COLOR_ATTACHMENT0+K;O.length=j.length,k=!0}}else O[0]!==i.BACK&&(O[0]=i.BACK,k=!0);k&&i.drawBuffers(O)}function Xt(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let gt={[or]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[zf]:i.FUNC_REVERSE_SUBTRACT};gt[Hf]=i.MIN,gt[kf]=i.MAX;let Tt={[Gf]:i.ZERO,[Vf]:i.ONE,[Wf]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[Jf]:i.SRC_ALPHA_SATURATE,[Zf]:i.DST_COLOR,[qf]:i.DST_ALPHA,[Xf]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Yf]:i.ONE_MINUS_DST_ALPHA,[Kf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[Qf]:i.CONSTANT_ALPHA,[tp]:i.ONE_MINUS_CONSTANT_ALPHA};function D(G,yt,O,k,j,K,xt,at,qt,zt){if(G===ar){p===!0&&(N(i.BLEND),p=!1);return}if(p===!1&&(R(i.BLEND),p=!0),G!==Of){if(G!==m||zt!==S){if((v!==or||C!==or)&&(i.blendEquation(i.FUNC_ADD),v=or,C=or),zt)switch(G){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",G);break}else switch(G){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",G);break}A=null,M=null,E=null,g=null,_.set(0,0,0),I=0,m=G,S=zt}return}j=j||yt,K=K||O,xt=xt||k,(yt!==v||j!==C)&&(i.blendEquationSeparate(gt[yt],gt[j]),v=yt,C=j),(O!==A||k!==M||K!==E||xt!==g)&&(i.blendFuncSeparate(Tt[O],Tt[k],Tt[K],Tt[xt]),A=O,M=k,E=K,g=xt),(at.equals(_)===!1||qt!==I)&&(i.blendColor(at.r,at.g,at.b,qt),_.copy(at),I=qt),m=G,S=!1}function Q(G,yt){G.side===Pe?N(i.CULL_FACE):R(i.CULL_FACE);let O=G.side===yn;yt&&(O=!O),V(O),G.blending===Zr&&G.transparent===!1?D(ar):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let k=G.stencilWrite;o.setTest(k),k&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(G){U!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),U=G)}function tt(G){G!==Nf?(R(i.CULL_FACE),G!==X&&(G===su?i.cullFace(i.BACK):G===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),X=G}function it(G){G!==H&&(J&&i.lineWidth(G),H=G)}function pt(G,yt,O){G?(R(i.POLYGON_OFFSET_FILL),(Z!==yt||$!==O)&&(Z=yt,$=O,a.getReversed()&&(yt=-yt,O=-O),i.polygonOffset(yt,O))):N(i.POLYGON_OFFSET_FILL)}function mt(G){G?R(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function Rt(G){G===void 0&&(G=i.TEXTURE0+et-1),ut!==G&&(i.activeTexture(G),ut=G)}function z(G,yt,O){O===void 0&&(ut===null?O=i.TEXTURE0+et-1:O=ut);let k=Et[O];k===void 0&&(k={type:void 0,texture:void 0},Et[O]=k),(k.type!==G||k.texture!==yt)&&(ut!==O&&(i.activeTexture(O),ut=O),i.bindTexture(G,yt||F[G]),k.type=G,k.texture=yt)}function It(){let G=Et[ut];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(G){ge("WebGLState:",G)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(G){ge("WebGLState:",G)}}function ft(){try{i.texSubImage2D(...arguments)}catch(G){ge("WebGLState:",G)}}function Kt(){try{i.texSubImage3D(...arguments)}catch(G){ge("WebGLState:",G)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ge("WebGLState:",G)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ge("WebGLState:",G)}}function L(){try{i.texStorage2D(...arguments)}catch(G){ge("WebGLState:",G)}}function b(){try{i.texStorage3D(...arguments)}catch(G){ge("WebGLState:",G)}}function nt(){try{i.texImage2D(...arguments)}catch(G){ge("WebGLState:",G)}}function At(){try{i.texImage3D(...arguments)}catch(G){ge("WebGLState:",G)}}function bt(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function Bt(G,yt){u[G]!==yt&&(i.pixelStorei(G,yt),u[G]=yt)}function Vt(G){T.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),T.copy(G))}function vt(G){W.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),W.copy(G))}function Mt(G,yt){let O=c.get(yt);O===void 0&&(O=new WeakMap,c.set(yt,O));let k=O.get(G);k===void 0&&(k=i.getUniformBlockIndex(yt,G.name),i.uniformBlockBinding(yt,k,k),O.set(G,k))}function kt(G,yt,O){let j=c.get(yt).get(G);l[j]!==O&&(i.bindBufferBase(i.UNIFORM_BUFFER,j,O),l[j]=O)}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ut=null,Et={},d={},l={},f=new WeakMap,x=[],y=null,p=!1,m=null,v=null,A=null,M=null,C=null,E=null,g=null,_=new ie(0,0,0),I=0,S=!1,U=null,X=null,H=null,Z=null,$=null,T.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:R,disable:N,bindFramebuffer:ct,getBoundFramebuffer:ht,drawBuffers:wt,useProgram:Xt,setBlending:D,setMaterial:Q,setFlipSided:V,setCullFace:tt,setLineWidth:it,setPolygonOffset:pt,setScissorTest:mt,activeTexture:Rt,bindTexture:z,unbindTexture:It,compressedTexImage2D:Gt,compressedTexImage3D:ee,texImage2D:nt,texImage3D:At,pixelStorei:Bt,getParameter:bt,updateUBOMapping:Mt,uniformBlockBinding:kt,texStorage2D:L,texStorage3D:b,texSubImage2D:ft,texSubImage3D:Kt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Qt,scissor:Vt,viewport:vt,reset:se}}function r1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry(L=>x.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return p?new OffscreenCanvas(L,b):Ra("canvas")}function v(L,b,nt){let At=1,bt=Qt(L);if((bt.width>nt||bt.height>nt)&&(At=nt/Math.max(bt.width,bt.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Bt=Math.floor(At*bt.width),Vt=Math.floor(At*bt.height);d===void 0&&(d=m(Bt,Vt));let vt=b?m(Bt,Vt):d;return vt.width=Bt,vt.height=Vt,vt.getContext("2d").drawImage(L,0,0,Bt,Vt),de("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Bt+"x"+Vt+")."),vt}else return"data"in L&&de("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),L;return L}function A(L){return L.type===jn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,b,nt,At,bt,Bt=!1){if(L!==null){if(i[L]!==void 0)return i[L];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Vt;At&&(Vt=t.get("EXT_texture_norm16"),Vt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=b;if(b===i.RED&&(nt===i.FLOAT&&(vt=i.R32F),nt===i.HALF_FLOAT&&(vt=i.R16F),nt===i.UNSIGNED_BYTE&&(vt=i.R8),nt===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.R16_EXT),nt===i.SHORT&&Vt&&(vt=Vt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.R8UI),nt===i.UNSIGNED_SHORT&&(vt=i.R16UI),nt===i.UNSIGNED_INT&&(vt=i.R32UI),nt===i.BYTE&&(vt=i.R8I),nt===i.SHORT&&(vt=i.R16I),nt===i.INT&&(vt=i.R32I)),b===i.RG&&(nt===i.FLOAT&&(vt=i.RG32F),nt===i.HALF_FLOAT&&(vt=i.RG16F),nt===i.UNSIGNED_BYTE&&(vt=i.RG8),nt===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.RG16_EXT),nt===i.SHORT&&Vt&&(vt=Vt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(vt=i.RG16UI),nt===i.UNSIGNED_INT&&(vt=i.RG32UI),nt===i.BYTE&&(vt=i.RG8I),nt===i.SHORT&&(vt=i.RG16I),nt===i.INT&&(vt=i.RG32I)),b===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),nt===i.UNSIGNED_INT&&(vt=i.RGB32UI),nt===i.BYTE&&(vt=i.RGB8I),nt===i.SHORT&&(vt=i.RGB16I),nt===i.INT&&(vt=i.RGB32I)),b===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(vt=i.RGBA32UI),nt===i.BYTE&&(vt=i.RGBA8I),nt===i.SHORT&&(vt=i.RGBA16I),nt===i.INT&&(vt=i.RGBA32I)),b===i.RGB&&(nt===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.RGB16_EXT),nt===i.SHORT&&Vt&&(vt=Vt.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),b===i.RGBA){let Mt=Bt?Aa:Ie.getTransfer(bt);nt===i.FLOAT&&(vt=i.RGBA32F),nt===i.HALF_FLOAT&&(vt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(vt=Mt===We?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Vt&&(vt=Vt.RGBA16_EXT),nt===i.SHORT&&Vt&&(vt=Vt.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function g(L,b){let nt;return L?b===null||b===Oi||b===cr?nt=i.DEPTH24_STENCIL8:b===jn?nt=i.DEPTH32F_STENCIL8:b===$r&&(nt=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===cr?nt=i.DEPTH_COMPONENT24:b===jn?nt=i.DEPTH_COMPONENT32F:b===$r&&(nt=i.DEPTH_COMPONENT16),nt}function _(L,b){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==an&&L.minFilter!==Xn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function I(L){let b=new WeakRef(L);n.get(L).__ref=b,x.add(b),y.register(L,b,b)}function S(L){let b=n.get(L).__ref;b!==void 0&&(x.delete(b),y.unregister(b))}function U(L){H(L.target)}function X(L){Z(L.target)}function H(L){L.removeEventListener("dispose",U),S(L),et(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function Z(L){L.removeEventListener("dispose",X),S(L),rt(L)}function $(){for(let L of x){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?Z(b):H(b))}x.clear(),u.clear()}function et(L){let b=n.get(L);if(b.__webglInit===void 0)return;let nt=L.source,At=f.get(nt);if(At){let bt=At[b.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&J(L),Object.keys(At).length===0&&f.delete(nt)}n.remove(L)}function J(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let nt=L.source,At=f.get(nt);delete At[b.__cacheKey],a.memory.textures--}function rt(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let nt=L.depthTexture;if(nt&&nt.renderTarget===L&&H(nt),L.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(b.__webglFramebuffer[bt]))for(let Bt=0;Bt<b.__webglFramebuffer[bt].length;Bt++)i.deleteFramebuffer(b.__webglFramebuffer[bt][Bt]);else i.deleteFramebuffer(b.__webglFramebuffer[bt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[bt])}else{if(Array.isArray(b.__webglFramebuffer))for(let bt=0;bt<b.__webglFramebuffer.length;bt++)i.deleteFramebuffer(b.__webglFramebuffer[bt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let bt=0;bt<b.__webglColorRenderbuffer.length;bt++)b.__webglColorRenderbuffer[bt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[bt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let At=L.textures;for(let bt=0,Bt=At.length;bt<Bt;bt++){let Vt=n.get(At[bt]);Vt.__webglTexture&&(i.deleteTexture(Vt.__webglTexture),a.memory.textures--),n.remove(At[bt])}n.remove(L)}let ot=0;function ut(){ot=0}function Et(){return ot}function _t(L){ot=L}function Pt(){let L=ot;return L>=s.maxTextures&&de("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),ot+=1,L}function T(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function W(L,b){let nt=n.get(L);if(L.isVideoTexture&&Kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){let At=L.image;if(At===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{D(nt,L,b);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+b)}function P(L,b){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){D(nt,L,b);return}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+b)}function F(L,b){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){D(nt,L,b);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+b)}function R(L,b){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){Q(nt,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+b)}let N={[fi]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},ct={[an]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[xu]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[sp]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},ht={[lp]:i.NEVER,[Tu]:i.ALWAYS,[cp]:i.LESS,[Eu]:i.LEQUAL,[hp]:i.EQUAL,[wu]:i.GEQUAL,[up]:i.GREATER,[dp]:i.NOTEQUAL};function wt(L,b){let nt=b.magFilter,At=b.minFilter;if(b.type===jn&&b.format!==Yi&&b.format!==ji&&t.has("OES_texture_float_linear")===!1&&((nt!==an||At!==an&&At!==nc)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=an,At=At!==an&&At!==Xn&&b.mipmaps.length>0?nc:an),i.texParameteri(L,i.TEXTURE_WRAP_S,N[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,N[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,N[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ct[nt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ct[At]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==xu&&b.minFilter!==lr||b.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let bt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,bt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xt(L,b){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",U),I(b));let At=b.source,bt=f.get(At);bt===void 0&&(bt={},f.set(At,bt));let Bt=T(b);if(Bt!==L.__cacheKey){bt[Bt]===void 0&&(bt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),bt[Bt].usedTimes++;let Vt=bt[L.__cacheKey];Vt!==void 0&&(bt[L.__cacheKey].usedTimes--,Vt.usedTimes===0&&J(b)),L.__cacheKey=Bt,L.__webglTexture=bt[Bt].texture}return nt}function gt(L,b,nt){return Math.floor(Math.floor(L/nt)/b)}function Tt(L,b,nt,At){let Bt=L.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,nt,At,b.data);else{Bt.sort((se,G)=>se.start-G.start);let Vt=0;for(let se=1;se<Bt.length;se++){let G=Bt[Vt],yt=Bt[se],O=G.start+G.count,k=gt(yt.start,b.width,4),j=gt(G.start,b.width,4);yt.start<=O+1&&k===j&&gt(yt.start+yt.count-1,b.width,4)===k?G.count=Math.max(G.count,yt.start+yt.count-G.start):(++Vt,Bt[Vt]=yt)}Bt.length=Vt+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),Mt=e.getParameter(i.UNPACK_SKIP_PIXELS),kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let se=0,G=Bt.length;se<G;se++){let yt=Bt[se],O=Math.floor(yt.start/4),k=Math.ceil(yt.count/4),j=O%b.width,K=Math.floor(O/b.width),xt=k,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,K),e.texSubImage2D(i.TEXTURE_2D,0,j,K,xt,at,nt,At,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function D(L,b,nt){let At=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(At=i.TEXTURE_3D);let bt=Xt(L,b),Bt=b.source;e.bindTexture(At,L.__webglTexture,i.TEXTURE0+nt);let Vt=n.get(Bt);if(Bt.version!==Vt.__version||bt===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=Ie.getPrimaries(Ie.workingColorSpace),qt=b.colorSpace===oi?null:Ie.getPrimaries(b.colorSpace),zt=b.colorSpace===oi||at===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Mt=v(b.image,!1,s.maxTextureSize);Mt=Nt(b,Mt);let kt=r.convert(b.format,b.colorSpace),se=r.convert(b.type),G=E(b.internalFormat,kt,se,b.normalized,b.colorSpace,b.isVideoTexture);wt(At,b);let yt,O=b.mipmaps,k=b.isVideoTexture!==!0,j=Vt.__version===void 0||bt===!0,K=Bt.dataReady,xt=_(b,Mt);if(b.isDepthTexture)G=g(b.format===ji,b.type),j&&(k?e.texStorage2D(i.TEXTURE_2D,1,G,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,G,Mt.width,Mt.height,0,kt,se,null));else if(b.isDataTexture)if(O.length>0){k&&j&&e.texStorage2D(i.TEXTURE_2D,xt,G,O[0].width,O[0].height);for(let at=0,qt=O.length;at<qt;at++)yt=O[at],k?K&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,yt.width,yt.height,kt,se,yt.data):e.texImage2D(i.TEXTURE_2D,at,G,yt.width,yt.height,0,kt,se,yt.data);b.generateMipmaps=!1}else k?(j&&e.texStorage2D(i.TEXTURE_2D,xt,G,Mt.width,Mt.height),K&&Tt(b,Mt,kt,se)):e.texImage2D(i.TEXTURE_2D,0,G,Mt.width,Mt.height,0,kt,se,Mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&j&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,G,O[0].width,O[0].height,Mt.depth);for(let at=0,qt=O.length;at<qt;at++)if(yt=O[at],b.format!==gi)if(kt!==null)if(k){if(K)if(b.layerUpdates.size>0){let zt=Nu(yt.width,yt.height,b.format,b.type);for(let St of b.layerUpdates){let Ut=yt.data.subarray(St*zt/yt.data.BYTES_PER_ELEMENT,(St+1)*zt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,St,yt.width,yt.height,1,kt,Ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,Mt.depth,kt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,G,yt.width,yt.height,Mt.depth,0,yt.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?K&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,yt.width,yt.height,Mt.depth,kt,se,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,G,yt.width,yt.height,Mt.depth,0,kt,se,yt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{k&&j&&e.texStorage2D(i.TEXTURE_2D,xt,G,O[0].width,O[0].height);for(let at=0,qt=O.length;at<qt;at++)yt=O[at],b.format!==gi?kt!==null?k?K&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,G,yt.width,yt.height,0,yt.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?K&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,yt.width,yt.height,kt,se,yt.data):e.texImage2D(i.TEXTURE_2D,at,G,yt.width,yt.height,0,kt,se,yt.data)}else if(b.isDataArrayTexture)if(k){if(j&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,G,Mt.width,Mt.height,Mt.depth),K)if(b.layerUpdates.size>0){let at=Nu(Mt.width,Mt.height,b.format,b.type);for(let qt of b.layerUpdates){let zt=Mt.data.subarray(qt*at/Mt.data.BYTES_PER_ELEMENT,(qt+1)*at/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,Mt.width,Mt.height,1,kt,se,zt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,kt,se,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,Mt.width,Mt.height,Mt.depth,0,kt,se,Mt.data);else if(b.isData3DTexture)k?(j&&e.texStorage3D(i.TEXTURE_3D,xt,G,Mt.width,Mt.height,Mt.depth),K&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,kt,se,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,G,Mt.width,Mt.height,Mt.depth,0,kt,se,Mt.data);else if(b.isFramebufferTexture){if(j)if(k)e.texStorage2D(i.TEXTURE_2D,xt,G,Mt.width,Mt.height);else{let at=Mt.width,qt=Mt.height;for(let zt=0;zt<xt;zt++)e.texImage2D(i.TEXTURE_2D,zt,G,at,qt,0,kt,se,null),at>>=1,qt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Mt.hasAttribute("drawable")||Mt.setAttribute("drawable",""),Mt.parentNode!==at){at.appendChild(Mt),u.add(b),at.onpaint=Ut=>{let ce=Ut.changedElements;for(let Ee of u)ce.includes(Ee.image)&&(Ee.needsUpdate=!0)},at.requestPaint();return}let qt;try{qt=at.getElementImageDefaultSize(Mt)}catch(Ut){if(Ut.name!=="InvalidStateError")throw Ut;at.requestPaint();return}let zt=Math.ceil(qt.width),St=Math.ceil(qt.height);if(zt===0||St===0)return;(j||L.__width!==zt||L.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=zt,L.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Mt,{width:zt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(O.length>0){if(k&&j){let at=Qt(O[0]);e.texStorage2D(i.TEXTURE_2D,xt,G,at.width,at.height)}for(let at=0,qt=O.length;at<qt;at++)yt=O[at],k?K&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,kt,se,yt):e.texImage2D(i.TEXTURE_2D,at,G,kt,se,yt);b.generateMipmaps=!1}else if(k){if(j){let at=Qt(Mt);e.texStorage2D(i.TEXTURE_2D,xt,G,at.width,at.height)}K&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,kt,se,Mt)}else e.texImage2D(i.TEXTURE_2D,0,G,kt,se,Mt);A(b)&&b.mipmapsAutoUpdate===!0&&M(At),Vt.__version=Bt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Q(L,b,nt){if(b.image.length!==6)return;let At=Xt(L,b),bt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let Bt=n.get(bt);if(bt.version!==Bt.__version||At===!0){e.activeTexture(i.TEXTURE0+nt);let Vt=Ie.getPrimaries(Ie.workingColorSpace),vt=b.colorSpace===oi?null:Ie.getPrimaries(b.colorSpace),Mt=b.colorSpace===oi||Vt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let kt=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,G=[];for(let St=0;St<6;St++)!kt&&!se?G[St]=v(b.image[St],!0,s.maxCubemapSize):G[St]=se?b.image[St].image:b.image[St],G[St]=Nt(b,G[St]);let yt=G[0],O=r.convert(b.format,b.colorSpace),k=r.convert(b.type),j=E(b.internalFormat,O,k,b.normalized,b.colorSpace),K=b.isVideoTexture!==!0,xt=Bt.__version===void 0||At===!0,at=bt.dataReady,qt=_(b,yt);wt(i.TEXTURE_CUBE_MAP,b);let zt;if(b.isDepthTexture){if(j=g(b.format===ji,b.type),xt)if(K)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,yt.width,yt.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,j,yt.width,yt.height,0,O,k,null)}else if(kt){K&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,j,yt.width,yt.height);for(let St=0;St<6;St++){zt=G[St].mipmaps;for(let Ut=0;Ut<zt.length;Ut++){let ce=zt[Ut];b.format!==gi?O!==null?K?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut,0,0,ce.width,ce.height,O,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut,j,ce.width,ce.height,0,ce.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut,0,0,ce.width,ce.height,O,k,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut,j,ce.width,ce.height,0,O,k,ce.data)}}}else{if(zt=b.mipmaps,K&&xt){zt.length>0&&qt++;let St=Qt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,j,St.width,St.height)}for(let St=0;St<6;St++)if(se){K?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,G[St].width,G[St].height,O,k,G[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,j,G[St].width,G[St].height,0,O,k,G[St].data);for(let Ut=0;Ut<zt.length;Ut++){let Ee=zt[Ut].image[St].image;K?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut+1,0,0,Ee.width,Ee.height,O,k,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut+1,j,Ee.width,Ee.height,0,O,k,Ee.data)}}else{K?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,O,k,G[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,j,O,k,G[St]);for(let Ut=0;Ut<zt.length;Ut++){let ce=zt[Ut];K?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut+1,0,0,O,k,ce.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ut+1,j,O,k,ce.image[St])}}}A(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Bt.__version=bt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function V(L,b,nt,At,bt,Bt){let Vt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),Mt=E(nt.internalFormat,Vt,vt,nt.normalized,nt.colorSpace),kt=n.get(b),se=n.get(nt);if(se.__renderTarget=b,!kt.__hasExternalTextures){let G=Math.max(1,b.width>>Bt),yt=Math.max(1,b.height>>Bt);bt===i.TEXTURE_3D||bt===i.TEXTURE_2D_ARRAY?e.texImage3D(bt,Bt,Mt,G,yt,b.depth,0,Vt,vt,null):e.texImage2D(bt,Bt,Mt,G,yt,0,Vt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,bt,se.__webglTexture,0,ee(b)):(bt===i.TEXTURE_2D||bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,bt,se.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(L,b,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let At=b.depthTexture,bt=At&&At.isDepthTexture?At.type:null,Bt=g(b.stencilBuffer,bt),Vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(b),Bt,b.width,b.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(b),Bt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Vt,i.RENDERBUFFER,L)}else{let At=b.textures;for(let bt=0;bt<At.length;bt++){let Bt=At[bt],Vt=r.convert(Bt.format,Bt.colorSpace),vt=r.convert(Bt.type),Mt=E(Bt.internalFormat,Vt,vt,Bt.normalized,Bt.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(b),Mt,b.width,b.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(b),Mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(L,b,nt){let At=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=n.get(b.depthTexture);bt.__renderTarget=b;let Bt=At?b.depthTexture.image[0]:b.depthTexture.image;(!bt.__webglTexture||Bt.width!==b.width||Bt.height!==b.height)&&(Bt.width=b.width,Bt.height=b.height,b.depthTexture.needsUpdate=!0),At?R(b.depthTexture,0):W(b.depthTexture,0);let Vt=bt.__webglTexture,vt=ee(b),Mt=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,kt=b.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Yi)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Mt,Vt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Mt,Vt,0);else if(b.depthTexture.format===ji)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,kt,Mt,Vt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,kt,Mt,Vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(L){let b=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let At=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),At){let bt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,At.removeEventListener("dispose",bt)};At.addEventListener("dispose",bt),b.__depthDisposeCallback=bt}b.__boundDepthTexture=At}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(nt)for(let At=0;At<6;At++)it(b.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?it(b.__webglFramebuffer[0],L,0):it(b.__webglFramebuffer,L,0);else if(nt){b.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[At]),b.__webglDepthbuffer[At]===void 0)b.__webglDepthbuffer[At]=i.createRenderbuffer(),tt(b.__webglDepthbuffer[At],L,!1);else{let bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=b.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,Bt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),tt(b.__webglDepthbuffer,L,!1);else{let bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(L,b,nt){let At=n.get(L);b!==void 0&&V(At.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&pt(L)}function Rt(L){let b=L.texture,nt=n.get(L),At=n.get(b);L.addEventListener("dispose",X),I(L);let bt=L.textures,Bt=L.isWebGLCubeRenderTarget===!0,Vt=bt.length>1;if(Vt||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=b.version,a.memory.textures++),Bt){nt.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps.length>0){nt.__webglFramebuffer[vt]=[];for(let Mt=0;Mt<b.mipmaps.length;Mt++)nt.__webglFramebuffer[vt][Mt]=i.createFramebuffer()}else nt.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){nt.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)nt.__webglFramebuffer[vt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Vt)for(let vt=0,Mt=bt.length;vt<Mt;vt++){let kt=n.get(bt[vt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ft(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let vt=0;vt<bt.length;vt++){let Mt=bt[vt];nt.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[vt]);let kt=r.convert(Mt.format,Mt.colorSpace),se=r.convert(Mt.type),G=E(Mt.internalFormat,kt,se,Mt.normalized,Mt.colorSpace,L.isXRRenderTarget===!0),yt=ee(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,G,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),wt(i.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)V(nt.__webglFramebuffer[vt][Mt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt);else V(nt.__webglFramebuffer[vt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);A(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Vt){for(let vt=0,Mt=bt.length;vt<Mt;vt++){let kt=bt[vt],se=n.get(kt),G=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(G=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,se.__webglTexture),wt(G,kt),V(nt.__webglFramebuffer,L,kt,i.COLOR_ATTACHMENT0+vt,G,0),A(kt)&&M(G)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,At.__webglTexture),wt(vt,b),b.mipmaps.length>0)for(let Mt=0;Mt<b.mipmaps.length;Mt++)V(nt.__webglFramebuffer[Mt],L,b,i.COLOR_ATTACHMENT0,vt,Mt);else V(nt.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,vt,0);A(b)?M(vt):b.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&pt(L)}function z(L){let b=L.textures;for(let nt=0,At=b.length;nt<At;nt++){let bt=b[nt];if(A(bt)&&bt.mipmapsAutoUpdate===!0){let Bt=C(L),Vt=n.get(bt).__webglTexture;e.bindTexture(Bt,Vt),M(Bt),e.unbindTexture()}}}let It=[];function Gt(L){if(L.samples>0){if(ft(L)===!1){let b=L.textures,nt=L.width,At=L.height,bt=i.COLOR_BUFFER_BIT,Bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Vt=n.get(L),vt=b.length>1;if(vt)for(let kt=0;kt<b.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let kt=0;kt<b.length;kt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(bt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(bt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[kt]);let se=n.get(b[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,nt,At,0,0,nt,At,bt,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+kt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&It.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let kt=0;kt<b.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Vt.__webglColorRenderbuffer[kt]);let se=n.get(b[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ee(L){return Math.min(s.maxSamples,L.samples)}function ft(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Nt(L,b){let nt=L.colorSpace,At=L.format,bt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Ta&&nt!==oi&&(Ie.getTransfer(nt)===We?(At!==gi||bt!==Kn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",nt)),b}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=ut,this.getTextureUnits=Et,this.setTextureUnits=_t,this.setTexture2D=W,this.setTexture2DArray=P,this.setTexture3D=F,this.setTextureCube=R,this.rebindTextures=mt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ft,this.dispose=$}function a1(i,t){function e(n,s=oi){let r,a=Ie.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===gi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===oc)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===po||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return a===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return a===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Bc||n===mo||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function h1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Iu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===yn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===yn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,M=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(im),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function u1(i,t,e,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let C=A.program;n.updateUBOMapping(v,C);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let A=i.createBuffer(),M=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,g=M.length;E<g;E++){let _=M[E];if(Array.isArray(_))for(let I=0,S=_.length;I<S;I++)h(_[I],E,I,C);else h(_,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,M,C){if(d(v,A,M,C)===!0){let E=v.__offset,g=v.value;if(Array.isArray(g)){let _=0;for(let I=0;I<g.length;I++){let S=g[I],U=y(S,!0);u(S,v.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function d(v,A,M,C){let E=v.value,g=A+"_"+M;if(Array.isArray(E)){C[g]===void 0&&(C[g]=[]);let _=C[g],I=!1;for(let S=0;S<E.length;S++)f(E[S],_,S)===!0&&(I=!0);return I}return f(E,C,g)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let C=A[M];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function x(v){let A=v.uniforms,M=0,C=16;for(let g=0,_=A.length;g<_;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let S=0,U=I.length;S<U;S++){let X=I[S],H=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(A[g])||Array.isArray(X.value),$=M;for(let J=0,rt=H.length;J<rt;J++){let ot=H[J],ut=y(ot,Z),Et=M%C,_t=Et%ut.boundary,Pt=Et+_t;M+=_t,Pt!==0&&C-Pt<ut.storage&&(M+=C-Pt),J===0&&($=M),M+=ut.storage}let et=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new et((M-$)/Float32Array.BYTES_PER_ELEMENT),X.__offset=$}}let E=M%C;return E>0&&(M+=C-E),v.__size=M,v.__cache={},this}function y(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):de("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let A=v.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function f1(){return Qi===null&&(Qi=new kr(d1,16,16,Os,ai),Qi.name="DFG_LUT",Qi.minFilter=Xn,Qi.magFilter=Xn,Qi.wrapS=hi,Qi.wrapT=hi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,Hg,kg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,yx,vx,Mx,Sx,bx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Zx,$x,Jx,Kx,jx,Qx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,y_,v_,M_,S_,b_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,z_,H_,k_,G_,V_,W_,X_,q_,Y_,Z_,$_,J_,K_,j_,Q_,ty,ey,ny,iy,sy,ry,Re,yo,Xc,ay,Rp,oy,Vu,Zt,ts,Vc,cy,Zp,Cp,my,gy,$p,Jp,xy,_y,yy,Kr,Py,Kp,jp,Qp,tm,em,nm,Pp,Ip,Lp,Dp,Np,Wu,Xu,qu,ku,Jr,yv,vv,Op,Ev,Wc,Pv,Lv,Nv,Fv,Bv,kv,Zu,$u,$v,Qv,t1,e1,n1,qp,xo,Gu,o1,l1,Ju,Ku,c1,im,d1,Qi,Yc,gs=ei(()=>{Hu();Hu();Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_x=`#ifdef USE_ANISOTROPY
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
#endif`,yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,Ex=`uniform sampler2D dfgLUT;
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
}`,wx=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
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
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u_=`float getShadowMask() {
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
}`,d_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,p_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m_=`#ifdef USE_SKINNING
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
#endif`,g_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform float backgroundBlurriness;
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,N_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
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
}`,z_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,k_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define MATCAP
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
}`,X_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,$_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,Q_=`#define TOON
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
}`,ty=`uniform float size;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ny=`#include <common>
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
}`,iy=`uniform vec3 color;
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
}`,sy=`uniform float rotation;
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
}`,ry=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Fg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:zg,iridescence_fragment:Hg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Vg,clipping_planes_pars_vertex:Wg,clipping_planes_vertex:Xg,color_fragment:qg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:$g,common:Jg,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:tx,emissivemap_pars_fragment:ex,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:ox,envmap_physical_pars_fragment:_x,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:yx,lights_toon_pars_fragment:vx,lights_phong_fragment:Mx,lights_phong_pars_fragment:Sx,lights_physical_fragment:bx,lights_physical_pars_fragment:Ex,lights_fragment_begin:wx,lights_fragment_maps:Tx,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Ux,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:Bx,morphinstance_vertex:zx,morphcolor_vertex:Hx,morphnormal_vertex:kx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Vx,normal_fragment_begin:Wx,normal_fragment_maps:Xx,normal_pars_fragment:qx,normal_pars_vertex:Yx,normal_vertex:Zx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:t_,packing:e_,premultiplied_alpha_fragment:n_,project_vertex:i_,dithering_fragment:s_,dithering_pars_fragment:r_,roughnessmap_fragment:a_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:l_,shadowmap_pars_vertex:c_,shadowmap_vertex:h_,shadowmask_pars_fragment:u_,skinbase_vertex:d_,skinning_pars_vertex:f_,skinning_vertex:p_,skinnormal_vertex:m_,specularmap_fragment:g_,specularmap_pars_fragment:x_,tonemapping_fragment:__,tonemapping_pars_fragment:y_,transmission_fragment:v_,transmission_pars_fragment:M_,uv_pars_fragment:S_,uv_pars_vertex:b_,uv_vertex:E_,worldpos_vertex:w_,background_vert:T_,background_frag:A_,backgroundCube_vert:R_,backgroundCube_frag:C_,cube_vert:P_,cube_frag:I_,depth_vert:L_,depth_frag:D_,distance_vert:N_,distance_frag:U_,equirect_vert:F_,equirect_frag:O_,linedashed_vert:B_,linedashed_frag:z_,meshbasic_vert:H_,meshbasic_frag:k_,meshlambert_vert:G_,meshlambert_frag:V_,meshmatcap_vert:W_,meshmatcap_frag:X_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:Z_,meshphong_frag:$_,meshphysical_vert:J_,meshphysical_frag:K_,meshtoon_vert:j_,meshtoon_frag:Q_,points_vert:ty,points_frag:ey,shadow_vert:ny,shadow_frag:iy,sprite_vert:sy,sprite_frag:ry},yo=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:ar});r.uniforms.tEquirect.value=e;let a=new Yt(s,r),o=e.minFilter;return e.minFilter===lr&&(e.minFilter=Xn),new qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Yt(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ps||t.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ay=256,Rp=256,oy=512,Vu=class{constructor(t){this._cubeMapGenerator=new Xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hc(6/r),16),ay),o=Math.min(2*a,Rp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qc(a,!1,!1),n.texture.minFilter=Xn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ly());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hc(s),Rp),oy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Zt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ts={basic:{uniforms:kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:kn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:kn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:kn([Zt.points,Zt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:kn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:kn([Zt.common,Zt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:kn([Zt.sprite,Zt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:kn([Zt.common,Zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:kn([Zt.lights,Zt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};ts.physical={uniforms:kn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};Vc={r:0,b:0,g:0},cy=new xe,Zp=new _e;Zp.set(-1,0,0,0,1,0,0,0,1);Cp=256,my=3,gy=20,$p=256,Jp=16,xy=3,_y=new q,yy=new ie,Kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=_y}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(yy));let p=new qr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cp,Hc(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Fs?this._setSize(t.image.length===0?Cp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qc(t,!1,!1),n=Math.log2(t)-my;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vy(),this._integrationMaterial=My());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/($p*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Sy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Py={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};Kp=new qn,jp=new fs(1,1),Qp=new Ba(1),tm=new Pa,em=new Ll,nm=new Oa,Pp=[],Ip=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ky(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xv(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_v(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};yv=37297,vv=0;Op=new _e;Ev={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[ao]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};Wc=new q;Pv=/^[ \t]*#include +<([\w\d./]+)>/gm;Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Nv={[rr]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};Fv={[Fs]:"ENVMAP_MODE_REFRACTION"};Bv={[ec]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};kv=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=kv++,this.code=t,this.usedTimes=0}};$v=0;Qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,e1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],n1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],qp=new xe,xo=new q,Gu=new q;o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mi({vertexShader:o1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,y=typeof XRWebGLBinding<"u",p=new Ju,m={},v=e.getContextAttributes(),A=null,M=null,C=[],E=[],g=new Lt,_=null,I=null,S=new Ln;S.viewport=new Ne;let U=new Ln;U.viewport=new Ne;let X=[S,U],H=new Ql,Z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let W=C[T];return W===void 0&&(W=new zr,C[T]=W),W.getTargetRaySpace()},this.getControllerGrip=function(T){let W=C[T];return W===void 0&&(W=new zr,C[T]=W),W.getGripSpace()},this.getHand=function(T){let W=C[T];return W===void 0&&(W=new zr,C[T]=W),W.getHandSpace()};function et(T){let W=E.indexOf(T.inputSource);if(W===-1)return;let P=C[W];P!==void 0&&(P.update(T.inputSource,T.frame,c||a),P.dispatchEvent({type:T.type,data:T.inputSource}))}function J(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let T=0;T<C.length;T++){let W=E[T];W!==null&&(E[T]=null,C[T].disconnect(W))}Z=null,$=null,p.reset();for(let T in m)delete m[T];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,M=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),I!==null){let T=I.camera;T.fov=I.fov,T.zoom=I.zoom,T.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){o=T,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,F=null,R=null;v.depth&&(R=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=v.stencil?ji:Yi,F=v.stencil?cr:Oi);let N={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(N),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Yn(d.textureWidth,d.textureHeight,{format:gi,type:Kn,depthTexture:new fs(d.textureWidth,d.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let P={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,P),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Yn(f.framebufferWidth,f.framebufferHeight,{format:gi,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(T){for(let W=0;W<T.removed.length;W++){let P=T.removed[W],F=E.indexOf(P);F>=0&&(E[F]=null,C[F].disconnect(P))}for(let W=0;W<T.added.length;W++){let P=T.added[W],F=E.indexOf(P);if(F===-1){for(let N=0;N<C.length;N++)if(N>=E.length){E.push(P),F=N;break}else if(E[N]===null){E[N]=P,F=N;break}if(F===-1)break}let R=C[F];R&&R.connect(P)}}function ot(T,W){W===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(W.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let W=T.near,P=T.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(P=p.depthFar)),H.near=U.near=S.near=W,H.far=U.far=S.far=P,(Z!==H.near||$!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),Z=H.near,$=H.far),H.layers.mask=T.layers.mask|6,S.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;let F=T.parent,R=H.cameras;ot(H,F);for(let N=0;N<R.length;N++)ot(R[N],F);H.projectionMatrix.copy(S.projectionMatrix),H.projectionMatrixInverse.copy(S.projectionMatrixInverse),I===null&&T.isPerspectiveCamera&&(I={camera:T,fov:T.fov,zoom:T.zoom}),ut(T,H,F)};function ut(T,W,P){P===null?T.matrix.copy(W.matrixWorld):(T.matrix.copy(P.matrixWorld),T.matrix.invert(),T.matrix.multiply(W.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(W.projectionMatrix),T.projectionMatrixInverse.copy(W.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Cl*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(T){l=T,d!==null&&(d.fixedFoveation=T),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=T)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(T){return m[T]};let Et=null;function _t(T,W){if(h=W.getViewerPose(c||a),x=W,h!==null){let P=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let F=!1;P.length!==H.cameras.length&&(H.cameras.length=0,F=!0);for(let ht=0;ht<P.length;ht++){let wt=P[ht],Xt=null;if(f!==null)Xt=f.getViewport(wt);else{let Tt=u.getViewSubImage(d,wt);Xt=Tt.viewport,ht===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let gt=X[ht];gt===void 0&&(gt=new Ln,gt.layers.enable(ht),gt.viewport=new Ne,X[ht]=gt),gt.matrix.fromArray(wt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(wt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),ht===0&&(H.matrix.copy(gt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),F===!0&&H.cameras.push(gt)}let R=s.enabledFeatures;if(R&&R.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ht=u.getDepthInformation(P[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,s.renderState)}if(R&&R.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ht=0;ht<P.length;ht++){let wt=P[ht].camera;if(wt){let Xt=m[wt];Xt||(Xt=new za,m[wt]=Xt);let gt=u.getCameraImage(wt);Xt.sourceTexture=gt}}}}for(let P=0;P<C.length;P++){let F=E[P],R=C[P];F!==null&&R!==void 0&&R.update(F,W,c||a)}Et&&Et(T,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let Pt=new Yp;Pt.setAnimationLoop(_t),this.setAnimationLoop=function(T){Et=T},this.dispose=function(){}}},c1=new xe,im=new _e;im.set(-1,0,0,0,1,0,0,0,1);d1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;Yc=class{constructor(t={}){let{canvas:e=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Kn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,p=new Set([cc,lc,oc]),m=new Set([Kn,Oi,$r,cr,sc,rc]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,g=[],_=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,U=!1,X=null,H=null,Z=null,$=null;this._outputColorSpace=dn;let et=0,J=0,rt=null,ot=-1,ut=null,Et=new Ne,_t=new Ne,Pt=null,T=new ie(0),W=0,P=e.width,F=e.height,R=1,N=null,ct=null,ht=new Ne(0,0,P,F),wt=new Ne(0,0,P,F),Xt=!1,gt=new Cs,Tt=new Nl,D=!1,Q=!1,V=new xe,tt=new q,it=new Ne,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Rt(){return rt===null?R:1}let z=n;function It(w,Y){return e.getContext(w,Y)}let Gt,ee,ft,Kt,Nt,Qt,L,b,nt,At,bt,Bt,Vt,vt,Mt,kt,se,G,yt,O,k,j,K;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let Y="webgl2";if(z=It(Y,w),z===null)throw It(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(w){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),ge("WebGLRenderer: "+w.message),w}function xt(){Gt=new Ey(z),Gt.init(),k=new a1(z,Gt),ee=new fy(z,Gt,t,k),ft=new s1(z,Gt),ee.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),H=z.createFramebuffer(),Z=z.createFramebuffer(),$=z.createFramebuffer(),Kt=new Ay(z),Nt=new Wv,Qt=new r1(z,Gt,ft,Nt,ee,k,Kt),L=new by(S),b=new Tg(z),j=new uy(z,b),nt=new wy(z,b,Kt,j),At=new Cy(z,nt,b,j,Kt),G=new Ry(z,ee,Qt),Mt=new py(Nt),bt=new Vv(S,L,Gt,ee,j,Mt),Bt=new h1(S,Nt),Vt=new qv,vt=new jv(Gt),se=new hy(S,L,ft,At,x,l),kt=new i1(S,At,ee),K=new u1(z,Kt,ee,ft),yt=new dy(z,Gt,Kt),O=new Ty(z,Gt,Kt),Kt.programs=bt.programs,S.capabilities=ee,S.extensions=Gt,S.properties=Nt,S.renderLists=Vt,S.shadowMap=kt,S.state=ft,S.info=Kt}y!==Kn&&(I=new Iy(y,e.width,e.height,o,s,r));let at=new Ku(S,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(w){w===void 0||w===R||(R=w,this.setSize(P,F,!1))},this.getSize=function(w){return w.set(P,F)},this.setSize=function(w,Y,dt=!0){if(at.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}P=w,F=Y,e.width=Math.floor(w*R),e.height=Math.floor(Y*R),dt===!0&&(e.style.width=w+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(P*R,F*R).floor()},this.setDrawingBufferSize=function(w,Y,dt){P=w,F=Y,R=dt,e.width=Math.floor(w*dt),e.height=Math.floor(Y*dt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(y===Kn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Et)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,Y,dt,st){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,Y,dt,st),ft.viewport(Et.copy(ht).multiplyScalar(Rt()).round())},this.getScissor=function(w){return w.copy(wt)},this.setScissor=function(w,Y,dt,st){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,Y,dt,st),ft.scissor(_t.copy(wt).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(w){ft.setScissorTest(Xt=w)},this.setOpaqueSort=function(w){N=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,dt=!0){let st=0;if(w){let lt=!1;if(rt!==null){let Ot=rt.texture.format;lt=p.has(Ot)}if(lt){let Ot=rt.texture.type,ne=m.has(Ot),Ht=se.getClearColor(),$t=se.getClearAlpha(),he=Ht.r,me=Ht.g,Te=Ht.b;ne?(v[0]=he,v[1]=me,v[2]=Te,v[3]=$t,z.clearBufferuiv(z.COLOR,0,v)):(A[0]=he,A[1]=me,A[2]=Te,A[3]=$t,z.clearBufferiv(z.COLOR,0,A))}else st|=z.COLOR_BUFFER_BIT}Y&&(st|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(st|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&z.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),se.dispose(),Vt.dispose(),vt.dispose(),Qt.dispose(),Nt.dispose(),L.dispose(),At.dispose(),nt.dispose(),j.dispose(),K.dispose(),bt.dispose(),at.dispose(),at.removeEventListener("sessionstart",be),at.removeEventListener("sessionend",Ce),Ge.stop()};function qt(w){w.preventDefault(),Ca("WebGLRenderer: Context Lost."),U=!0}function zt(){Ca("WebGLRenderer: Context Restored."),U=!1;let w=Kt.autoReset,Y=kt.enabled,dt=kt.autoUpdate,st=kt.needsUpdate,lt=kt.type;xt(),Kt.autoReset=w,kt.enabled=Y,kt.autoUpdate=dt,kt.needsUpdate=st,kt.type=lt}function St(w){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ut(w){let Y=w.target;Y.removeEventListener("dispose",Ut),ce(Y)}function ce(w){Ee(w),Nt.remove(w)}function Ee(w){let Y=Nt.get(w).programs;Y!==void 0&&(Y.forEach(function(dt){bt.releaseProgram(dt)}),(w.isShaderMaterial||w.isNodeMaterial)&&bt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,dt,st,lt,Ot){Y===null&&(Y=pt);let ne=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Ht=ki(w,Y,dt,st,lt);ft.setMaterial(st,ne);let $t=dt.index,he=1;if(st.wireframe===!0){if($t=nt.getWireframeAttribute(dt),$t===void 0)return;he=2}let me=dt.drawRange,Te=dt.attributes.position,re=me.start*he,Se=(me.start+me.count)*he;Ot!==null&&(re=Math.max(re,Ot.start*he),Se=Math.min(Se,(Ot.start+Ot.count)*he)),$t!==null?(re=Math.max(re,0),Se=Math.min(Se,$t.count)):Te!=null&&(re=Math.max(re,0),Se=Math.min(Se,Te.count));let Qe=Se-re;if(Qe<0||Qe===1/0)return;j.setup(lt,st,Ht,dt,$t);let qe,Ve=yt;if($t!==null&&(qe=b.get($t),Ve=O,Ve.setIndex(qe)),lt.isMesh)st.wireframe===!0?(ft.setLineWidth(st.wireframeLinewidth*Rt()),Ve.setMode(z.LINES)):Ve.setMode(z.TRIANGLES);else if(lt.isLine){let gn=st.linewidth;gn===void 0&&(gn=1),ft.setLineWidth(gn*Rt()),lt.isLineSegments?Ve.setMode(z.LINES):lt.isLineLoop?Ve.setMode(z.LINE_LOOP):Ve.setMode(z.LINE_STRIP)}else lt.isPoints?Ve.setMode(z.POINTS):lt.isSprite&&Ve.setMode(z.TRIANGLES);if(lt.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))Ve.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let gn=lt._multiDrawStarts,ae=lt._multiDrawCounts,Vn=lt._multiDrawCount,ze=$t?b.get($t).bytesPerElement:1,Xs=Nt.get(st).currentProgram.getUniforms();for(let On=0;On<Vn;On++)Xs.setValue(z,"_gl_DrawID",On),Ve.render(gn[On]/ze,ae[On])}else if(lt.isInstancedMesh)Ve.renderInstances(re,Qe,lt.count);else if(dt.isInstancedBufferGeometry){let gn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,ae=Math.min(dt.instanceCount,gn);Ve.renderInstances(re,Qe,ae)}else Ve.render(re,Qe)};function Ke(w,Y,dt,st){X!==null&&w.isNodeMaterial&&X.setObject(st,w),D===!0&&Mt.setState(w,dt,!1),w.transparent===!0&&w.side===Pe&&w.forceSinglePass===!1?(w.side=yn,w.needsUpdate=!0,In(w,Y,st),w.side=Us,w.needsUpdate=!0,In(w,Y,st),w.side=Pe):In(w,Y,st)}this.compile=function(w,Y,dt=null){dt===null&&(dt=w),X!==null&&X.renderStart(w,Y,dt),E=vt.get(dt),E.init(Y),_.push(E),dt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Y.layers)&&(E.pushLight(lt),lt.castShadow&&E.pushShadow(lt))}),w!==dt&&w.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Y.layers)&&(E.pushLight(lt),lt.castShadow&&E.pushShadow(lt))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Q=this.localClippingEnabled,D=Mt.init(this.clippingPlanes,Q),D===!0&&Mt.setGlobalState(this.clippingPlanes,Y),X!==null&&kt.render(E.state.shadowsArray,dt,Y);let st=new Set;return w.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Ot=lt.material;if(Ot)if(Array.isArray(Ot))for(let ne=0;ne<Ot.length;ne++){let Ht=Ot[ne];Ke(Ht,dt,Y,lt),st.add(Ht)}else Ke(Ot,dt,Y,lt),st.add(Ot)}),E=_.pop(),X!==null&&X.renderEnd(),st},this.compileAsync=function(w,Y,dt=null){let st=this.compile(w,Y,dt);return new Promise(lt=>{function Ot(){if(st.forEach(function(ne){let $t=Nt.get(ne).currentProgram;($t===void 0||$t.isReady())&&st.delete(ne)}),st.size===0){lt(w);return}setTimeout(Ot,10)}Gt.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Xe=null;function Me(w){Xe&&Xe(w)}function be(){Ge.stop()}function Ce(){Ge.start()}let Ge=new Yp;Ge.setAnimationLoop(Me),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(w){Xe=w,at.setAnimationLoop(w),w===null?Ge.stop():Ge.start()},at.addEventListener("sessionstart",be),at.addEventListener("sessionend",Ce),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;X!==null&&X.renderStart(w,Y);let dt=at.enabled===!0&&at.isPresenting===!0,st=I!==null&&(rt===null||dt)&&I.begin(S,rt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(Y),Y=at.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,Y,rt),E=vt.get(w,_.length),E.init(Y),E.state.textureUnits=Qt.getTextureUnits(),_.push(E),V.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Tt.setFromArrayCamera(Y):gt.setFromProjectionMatrix(V,ui,Y.reversedDepth),Q=this.localClippingEnabled,D=Mt.init(this.clippingPlanes,Q),C=Vt.get(w,g.length),C.init(),g.push(C),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let ne=S.xr.getDepthSensingMesh();ne!==null&&Ye(ne,Y,-1/0,S.sortObjects)}Ye(w,Y,0,S.sortObjects),C.finish(),X!==null&&X.updateLights(E.state.lightsArray),S.sortObjects===!0&&C.sort(N,ct),mt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,mt&&se.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),D===!0&&Mt.beginShadows();let lt=E.state.shadowsArray;if(kt.render(lt,w,Y),D===!0&&Mt.endShadows(),(st&&I.hasRenderPass())===!1){let ne=C.opaque,Ht=C.transmissive;if(E.setupLights(),Y.isArrayCamera){let $t=Y.cameras;if(Ht.length>0)for(let he=0,me=$t.length;he<me;he++){let Te=$t[he];Be(ne,Ht,w,Te)}mt&&se.render(w);for(let he=0,me=$t.length;he<me;he++){let Te=$t[he];mn(C,w,Te,Te.viewport)}}else Ht.length>0&&Be(ne,Ht,w,Y),mt&&se.render(w),mn(C,w,Y)}rt!==null&&J===0&&(Qt.updateMultisampleRenderTarget(rt),Qt.updateRenderTargetMipmap(rt)),st&&I.end(S),w.isScene===!0&&w.onAfterRender(S,w,Y),j.resetDefaultState(),ot=-1,ut=null,_.pop(),_.length>0?(E=_[_.length-1],Qt.setTextureUnits(E.state.textureUnits),D===!0&&Mt.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,X!==null&&X.renderEnd()};function Ye(w,Y,dt,st){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)dt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let ne=Y.isArrayCamera?Tt:gt;if(!w.frustumCulled||w.intersectsFrustum(ne)){st&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(V);let Ht=At.update(w),$t=w.material;$t.visible&&C.push(w,Ht,$t,dt,it.z,null,Y)}}else if(w.isMesh||w.isLine||w.isPoints){let ne=Y.isArrayCamera?Tt:gt;if(!w.frustumCulled||w.intersectsFrustum(ne)){let Ht=At.update(w),$t=w.material;if(st&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),it.copy(Ht.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(V)),Array.isArray($t)){let he=Ht.groups;for(let me=0,Te=he.length;me<Te;me++){let re=he[me],Se=$t[re.materialIndex];Se&&Se.visible&&C.push(w,Ht,Se,dt,it.z,re,Y)}}else $t.visible&&C.push(w,Ht,$t,dt,it.z,null,Y)}}}let Ot=w.children;for(let ne=0,Ht=Ot.length;ne<Ht;ne++)Ye(Ot[ne],Y,dt,st)}function mn(w,Y,dt,st){let{opaque:lt,transmissive:Ot,transparent:ne}=w;E.setupLightsView(dt),D===!0&&Mt.setGlobalState(S.clippingPlanes,dt),st&&ft.viewport(Et.copy(st)),lt.length>0&&un(lt,Y,dt),Ot.length>0&&un(Ot,Y,dt),ne.length>0&&un(ne,Y,dt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Be(w,Y,dt,st){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[st.id]===void 0){let re=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[st.id]=new Yn(1,1,{generateMipmaps:!0,type:re?ai:Kn,minFilter:lr,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Ot=E.state.transmissionRenderTarget[st.id],ne=st.viewport||Et;Ot.setSize(ne.z*S.transmissionResolutionScale,ne.w*S.transmissionResolutionScale);let Ht=S.getRenderTarget(),$t=S.getActiveCubeFace(),he=S.getActiveMipmapLevel();S.setRenderTarget(Ot),S.getClearColor(T),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),mt&&se.render(dt);let me=S.toneMapping;S.toneMapping=Ki;let Te=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),E.setupLightsView(st),D===!0&&Mt.setGlobalState(S.clippingPlanes,st),un(w,dt,st),Qt.updateMultisampleRenderTarget(Ot),Qt.updateRenderTargetMipmap(Ot),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Se=0,Qe=Y.length;Se<Qe;Se++){let qe=Y[Se],{object:Ve,geometry:gn,material:ae,group:Vn}=qe;if(ae.side===Pe&&Ve.layers.test(st.layers)){let ze=ae.side;ae.side=yn,ae.needsUpdate=!0,Fn(Ve,dt,st,gn,ae,Vn),ae.side=ze,ae.needsUpdate=!0,re=!0}}re===!0&&(Qt.updateMultisampleRenderTarget(Ot),Qt.updateRenderTargetMipmap(Ot))}S.setRenderTarget(Ht,$t,he),S.setClearColor(T,W),Te!==void 0&&(st.viewport=Te),S.toneMapping=me}function un(w,Y,dt){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let lt=0,Ot=w.length;lt<Ot;lt++){let ne=w[lt],{object:Ht,geometry:$t,group:he}=ne,me=ne.material;me.allowOverride===!0&&st!==null&&(me=st),Ht.layers.test(dt.layers)&&Fn(Ht,Y,dt,$t,me,he)}}function Fn(w,Y,dt,st,lt,Ot){X!==null&&lt.isNodeMaterial&&X.setObject(w,lt),w.onBeforeRender(S,Y,dt,st,lt,Ot),w.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),lt.onBeforeRender(S,Y,dt,st,w,Ot),lt.transparent===!0&&lt.side===Pe&&lt.forceSinglePass===!1?(lt.side=yn,lt.needsUpdate=!0,S.renderBufferDirect(dt,Y,st,lt,w,Ot),lt.side=Us,lt.needsUpdate=!0,S.renderBufferDirect(dt,Y,st,lt,w,Ot),lt.side=Pe):S.renderBufferDirect(dt,Y,st,lt,w,Ot),w.onAfterRender(S,Y,dt,st,lt,Ot)}function sn(w){let Y=0;for(let dt of w)dt.texture!==null&&Y++;return Y}function In(w,Y,dt){Y.isScene!==!0&&(Y=pt);let st=Nt.get(w),lt=E.state.lights,Ot=E.state.shadowsArray,ne=lt.state.version,Ht=bt.getParameters(w,lt.state,Ot,Y,dt,E.state.lightProbeGridArray),$t=bt.getProgramCacheKey(Ht),he=st.programs;st.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,st.fog=Y.fog;let me=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;st.envMap=L.get(w.envMap||st.environment,me),st.envMapRotation=st.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,he===void 0&&(w.addEventListener("dispose",Ut),he=new Map,st.programs=he,st.programVariants=new Map);let Te=he.get($t);if(Te!==void 0){if(st.currentProgram===Te&&st.lightsStateVersion===ne)return as(w,Ht),Te}else Ht.uniforms=bt.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,dt,Ht),w.onBeforeCompile(Ht,S),Te=bt.acquireProgram(Ht,$t),he.set($t,Te),st.uniforms=Ht.uniforms;let re=st.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(re.clippingPlanes=Mt.uniform),as(w,Ht),st.needsLights=Ms(w),st.lightsStateVersion=ne,st.needsLights&&(re.ambientLightColor.value=lt.state.ambient,re.sunLights.value=lt.state.sun,re.sunLightShadows.value=lt.state.sunShadow,re.directionalLights.value=lt.state.directional,re.directionalLightShadows.value=lt.state.directionalShadow,re.spotLights.value=lt.state.spot,re.spotLightShadows.value=lt.state.spotShadow,re.rectAreaLights.value=lt.state.rectArea,re.ltc_1.value=lt.state.rectAreaLTC1,re.ltc_2.value=lt.state.rectAreaLTC2,re.pointLights.value=lt.state.point,re.pointLightShadows.value=lt.state.pointShadow,re.hemisphereLights.value=lt.state.hemi,re.sunShadowMatrix.value=lt.state.sunShadowMatrix,re.sunShadowCascade.value=lt.state.sunShadowCascade,re.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,re.spotLightMatrix.value=lt.state.spotLightMatrix,re.spotLightMap.value=lt.state.spotLightMap,re.pointShadowMatrix.value=lt.state.pointShadowMatrix),st.numLightProbeGrids=sn(E.state.lightProbeGridArray),st.currentProgram=Te,st.uniformsList=null,Te}function $n(w,Y,dt,st,lt){let Ot=Nt.get(w),ne=Ot.currentProgram.id+","+st+","+lt,Ht=Ot.programVariants.get(ne);return Ht===void 0?(Ht=In(w,Y,dt),Ot.programVariants.set(ne,Ht)):(Ot.currentProgram=Ht,Ot.uniformsList=null,Ot.outputColorSpace=st,Ot.toneMapping=lt),Ht}function Hi(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function as(w,Y){let dt=Nt.get(w);dt.outputColorSpace=Y.outputColorSpace,dt.batching=Y.batching,dt.batchingColor=Y.batchingColor,dt.instancing=Y.instancing,dt.instancingColor=Y.instancingColor,dt.instancingMorph=Y.instancingMorph,dt.skinning=Y.skinning,dt.morphTargets=Y.morphTargets,dt.morphNormals=Y.morphNormals,dt.morphColors=Y.morphColors,dt.morphTargetsCount=Y.morphTargetsCount,dt.numClippingPlanes=Y.numClippingPlanes,dt.numIntersection=Y.numClipIntersection,dt.vertexAlphas=Y.vertexAlphas,dt.vertexTangents=Y.vertexTangents,dt.toneMapping=Y.toneMapping}function ki(w,Y,dt,st,lt){Y.isScene!==!0&&(Y=pt),Qt.resetTextureUnits();let Ot=Y.fog,ne=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Y.environment:null,Ht=rt===null?S.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Ie.workingColorSpace,$t=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,he=L.get(st.envMap||ne,$t),me=st.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Te=!!dt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),re=!!dt.morphAttributes.position,Se=!!dt.morphAttributes.normal,Qe=!!dt.morphAttributes.color,qe=Ki;st.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(qe=S.toneMapping);let Ve=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,gn=Ve!==void 0?Ve.length:0,ae=Nt.get(st),Vn=E.state.lights;if(D===!0&&(Q===!0||w!==ut)){let tn=w===ut&&st.id===ot;Mt.setState(st,w,tn)}let ze=!1,Xs=!1;st.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==Vn.state.version||lt.isBatchedMesh&&ae.batching===!1||!lt.isBatchedMesh&&ae.batching===!0||lt.isBatchedMesh&&ae.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&ae.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&ae.instancing===!1||!lt.isInstancedMesh&&ae.instancing===!0||lt.isSkinnedMesh&&ae.skinning===!1||!lt.isSkinnedMesh&&ae.skinning===!0||lt.isInstancedMesh&&ae.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&ae.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&ae.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&ae.instancingMorph===!1&&lt.morphTexture!==null||ae.envMap!==he||st.fog===!0&&ae.fog!==Ot||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==Mt.numPlanes||ae.numIntersection!==Mt.numIntersection)||ae.vertexAlphas!==me||ae.vertexTangents!==Te||ae.morphTargets!==re||ae.morphNormals!==Se||ae.morphColors!==Qe||ae.morphTargetsCount!==gn||ae.numLightProbeGrids!==sn(E.state.lightProbeGridArray)?ze=!0:(ae.outputColorSpace!==Ht||ae.toneMapping!==qe)&&(Xs=!0):(ze=!0,ae.__version=st.version);let On=ae.currentProgram;(ze===!0||Xs===!0)&&(On=Xs===!0?$n(st,Y,lt,Ht,qe):In(st,Y,lt),X&&st.isNodeMaterial&&X.onUpdateProgram(st,On,ae));let Ho=!1,bs=!1,qs=!1,Oe=On.getUniforms(),Rn=ae.uniforms;if(ft.useProgram(On.program)&&(Ho=!0,bs=!0,qs=!0),st.id!==ot&&(ot=st.id,bs=!0),Ho||ut!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Oe.setValue(z,"projectionMatrix",w.projectionMatrix),Oe.setValue(z,"viewMatrix",w.matrixWorldInverse);let xn=Oe.map.cameraPosition;xn!==void 0&&xn.setValue(z,tt.setFromMatrixPosition(w.matrixWorld)),ee.logarithmicDepthBuffer&&Oe.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Oe.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),ut!==w&&(ut=w,bs=!0,qs=!0)}if(ae.needsLights&&(Vn.state.sunShadowMap.length>0&&Oe.setValue(z,"sunShadowMap",Vn.state.sunShadowMap,Qt),Vn.state.directionalShadowMap.length>0&&Oe.setValue(z,"directionalShadowMap",Vn.state.directionalShadowMap,Qt),Vn.state.spotShadowMap.length>0&&Oe.setValue(z,"spotShadowMap",Vn.state.spotShadowMap,Qt),Vn.state.pointShadowMap.length>0&&Oe.setValue(z,"pointShadowMap",Vn.state.pointShadowMap,Qt)),lt.isSkinnedMesh){Oe.setOptional(z,lt,"bindMatrix"),Oe.setOptional(z,lt,"bindMatrixInverse");let tn=lt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Oe.setValue(z,"boneTexture",tn.boneTexture,Qt))}lt.isBatchedMesh&&(Oe.setOptional(z,lt,"batchingTexture"),Oe.setValue(z,"batchingTexture",lt._matricesTexture,Qt),Oe.setOptional(z,lt,"batchingIdTexture"),Oe.setValue(z,"batchingIdTexture",lt._indirectTexture,Qt),Oe.setOptional(z,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Oe.setValue(z,"batchingColorTexture",lt._colorsTexture,Qt));let Ei=dt.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&G.update(lt,dt,On),(bs||ae.receiveShadow!==lt.receiveShadow)&&(ae.receiveShadow=lt.receiveShadow,Oe.setValue(z,"receiveShadow",lt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=f1()),bs){if(Oe.setValue(z,"toneMappingExposure",S.toneMappingExposure),ae.needsLights&&Gi(Rn,qs),Ot&&st.fog===!0&&Bt.refreshFogUniforms(Rn,Ot),Bt.refreshMaterialUniforms(Rn,st,R,F,E.state.transmissionRenderTarget[w.id]),ae.needsLights&&ae.numLightProbeGrids>0){let tn=M,xn=0;for(let Vi of E.state.lightProbeGridArray)Vi.texture!==null&&(tn.textures[xn]=Vi.texture,tn.min[xn]=Vi.boundingBox.min,tn.max[xn]=Vi.boundingBox.max,tn.resolution[xn]=Vi.resolution,tn.intensity[xn]=Vi.intensity,xn++);for(let Vi in tn)tn[Vi].length=xn;Rn.probesSH.value=tn.textures,Rn.probesMin.value=tn.min,Rn.probesMax.value=tn.max,Rn.probesResolution.value=tn.resolution,Rn.probesIntensity.value=tn.intensity}Jr.upload(z,Hi(ae),Rn,Qt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Jr.upload(z,Hi(ae),Rn,Qt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Oe.setValue(z,"center",lt.center),Oe.setValue(z,"modelViewMatrix",lt.modelViewMatrix),Oe.setValue(z,"normalMatrix",lt.normalMatrix),Oe.setValue(z,"modelMatrix",lt.matrixWorld),st.uniformsGroups!==void 0){let tn=st.uniformsGroups;for(let xn=0,Vi=tn.length;xn<Vi;xn++){let Gd=tn[xn];K.update(Gd,On),K.bind(Gd,On)}}return On}function Gi(w,Y){w.ambientLightColor.needsUpdate=Y,w.sunLights.needsUpdate=Y,w.sunLightShadows.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function Ms(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(w,Y,dt){let st=Nt.get(w);st.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Nt.get(w.texture).__webglTexture=Y,Nt.get(w.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:dt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){let dt=Nt.get(w);dt.__webglFramebuffer=Y,dt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,dt=0){rt=w,et=Y,J=dt;let st=null,lt=!1,Ot=!1;if(w){let Ht=Nt.get(w);if(Ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,Ht.__webglFramebuffer),Et.copy(w.viewport),_t.copy(w.scissor),Pt=w.scissorTest,ft.viewport(Et),ft.scissor(_t),ft.setScissorTest(Pt),ot=-1;return}else if(Ht.__webglFramebuffer===void 0)Qt.setupRenderTarget(w);else if(Ht.__hasExternalTextures)Qt.rebindTextures(w,Nt.get(w.texture).__webglTexture,Nt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let me=w.depthTexture;if(Ht.__boundDepthTexture!==me){if(me!==null&&Nt.has(me)&&(w.width!==me.image.width||w.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(w)}}let $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Ot=!0);let he=Nt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(he[Y])?st=he[Y][dt]:st=he[Y],lt=!0):w.samples>0&&Qt.useMultisampledRTT(w)===!1?st=Nt.get(w).__webglMultisampledFramebuffer:Array.isArray(he)?st=he[dt]:st=he,Et.copy(w.viewport),_t.copy(w.scissor),Pt=w.scissorTest}else Et.copy(ht).multiplyScalar(R).round(),_t.copy(wt).multiplyScalar(R).round(),Pt=Xt;if(dt!==0&&(st=H),ft.bindFramebuffer(z.FRAMEBUFFER,st)&&ft.drawBuffers(w,st),ft.viewport(Et),ft.scissor(_t),ft.setScissorTest(Pt),lt){let Ht=Nt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ht.__webglTexture,dt)}else if(Ot){let Ht=Y;for(let $t=0;$t<w.textures.length;$t++){let he=Nt.get(w.textures[$t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+$t,he.__webglTexture,dt,Ht)}}else if(w!==null&&dt!==0){let Ht=Nt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ht.__webglTexture,dt)}ot=-1};function Ss(w){let Y=Nt.get(w);return(Y.__readFormat!==w.format||Y.__readType!==w.type)&&(Y.__readFormat=w.format,Y.__readType=w.type,Y.__formatReadable=ee.textureFormatReadable(w.format),Y.__typeReadable=ee.textureTypeReadable(w.type)),Y}this.readRenderTargetPixels=function(w,Y,dt,st,lt,Ot,ne,Ht=0){if(!(w&&w.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ne!==void 0&&($t=$t[ne]),Array.isArray($t)&&($t=$t[0]),$t){let he=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,$t);try{let me=w.textures[Ht],Te=me.format,re=me.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ht);let Se=Ss(me);if(Se.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-st&&dt>=0&&dt<=w.height-lt&&z.readPixels(Y,dt,st,lt,k.convert(Te),k.convert(re),Ot)}finally{ft.bindFramebuffer(z.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(w,Y,dt,st,lt,Ot,ne,Ht=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Nt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ne!==void 0&&($t=$t[ne]),Array.isArray($t)&&($t=$t[0]),$t)if(Y>=0&&Y<=w.width-st&&dt>=0&&dt<=w.height-lt){let he=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,$t);let me=w.textures[Ht],Te=me.format,re=me.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ht);let Se=Ss(me);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.bufferData(z.PIXEL_PACK_BUFFER,Ot.byteLength,z.STREAM_READ),z.readPixels(Y,dt,st,lt,k.convert(Te),k.convert(re),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(z.READ_FRAMEBUFFER,he);let qe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await mp(z,qe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ot),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Qe),z.deleteSync(qe),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,dt=0){let st=Math.pow(2,-dt),lt=Math.floor(w.image.width*st),Ot=Math.floor(w.image.height*st),ne=Y!==null?Y.x:0,Ht=Y!==null?Y.y:0;Qt.setTexture2D(w,0),ft.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,dt,0,0,ne,Ht,lt,Ot),ft.unbindTexture()},this.copyTextureToTexture=function(w,Y,dt=null,st=null,lt=0,Ot=0){let ne,Ht,$t,he,me,Te,re,Se,Qe,qe=w.isCompressedTexture?w.mipmaps[Ot]:w.image;if(dt!==null)ne=dt.max.x-dt.min.x,Ht=dt.max.y-dt.min.y,$t=dt.isBox3?dt.max.z-dt.min.z:1,he=dt.min.x,me=dt.min.y,Te=dt.isBox3?dt.min.z:0;else{let Oe=Math.pow(2,-lt);ne=Math.floor(w.width*Oe),Ht=Math.floor(w.height*Oe),w.isDataArrayTexture?$t=qe.depth:w.isData3DTexture?$t=Math.floor(qe.depth*Oe):$t=1,he=0,me=0,Te=0}st!==null?(re=st.x,Se=st.y,Qe=st.z):(re=0,Se=0,Qe=0);let Ve=k.convert(Y.format),gn=k.convert(Y.type),ae;Y.isData3DTexture?(Qt.setTexture3D(Y,0),ae=z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Qt.setTexture2DArray(Y,0),ae=z.TEXTURE_2D_ARRAY):(Qt.setTexture2D(Y,0),ae=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Vn=ft.getParameter(z.UNPACK_ROW_LENGTH),ze=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),Xs=ft.getParameter(z.UNPACK_SKIP_PIXELS),On=ft.getParameter(z.UNPACK_SKIP_ROWS),Ho=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,qe.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,qe.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,he),ft.pixelStorei(z.UNPACK_SKIP_ROWS,me),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,Te);let bs=w.isDataArrayTexture||w.isData3DTexture,qs=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){let Oe=Nt.get(w),Rn=Nt.get(Y),Ei=Nt.get(Oe.__renderTarget),tn=Nt.get(Rn.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Ei.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let xn=0;xn<$t;xn++)bs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(w).__webglTexture,lt,Te+xn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(Y).__webglTexture,Ot,Qe+xn)),z.blitFramebuffer(he,me,he+ne,me+Ht,re,Se,re+ne,Se+Ht,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(lt!==0||w.isRenderTargetTexture||Nt.has(w)){let Oe=Nt.get(w),Rn=Nt.get(Y);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Z),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,$);for(let Ei=0;Ei<$t;Ei++)bs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Oe.__webglTexture,lt,Te+Ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Oe.__webglTexture,lt),qs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Rn.__webglTexture,Ot,Qe+Ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Rn.__webglTexture,Ot),lt!==0?z.blitFramebuffer(he,me,he+ne,me+Ht,re,Se,re+ne,Se+Ht,z.COLOR_BUFFER_BIT,z.NEAREST):qs?z.copyTexSubImage3D(ae,Ot,re,Se,Qe+Ei,he,me,ne,Ht):z.copyTexSubImage2D(ae,Ot,re,Se,he,me,ne,Ht);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qs?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(ae,Ot,re,Se,Qe,ne,Ht,$t,Ve,gn,qe.data):Y.isCompressedArrayTexture?z.compressedTexSubImage3D(ae,Ot,re,Se,Qe,qe.width,qe.height,$t,Ve,qe.data):z.texSubImage3D(ae,Ot,re,Se,Qe,ne,Ht,$t,Ve,gn,qe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ot,re,Se,ne,Ht,Ve,gn,qe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ot,re,Se,qe.width,qe.height,Ve,qe.data):z.texSubImage2D(z.TEXTURE_2D,Ot,re,Se,ne,Ht,Ve,gn,qe);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Vn),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ze),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,Xs),ft.pixelStorei(z.UNPACK_SKIP_ROWS,On),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,Ho),Ot===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&z.generateMipmap(ae),ft.unbindTexture()},this.initRenderTarget=function(w){Nt.get(w).__webglFramebuffer===void 0&&Qt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qt.setTextureCube(w,0):w.isData3DTexture?Qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qt.setTexture2DArray(w,0):Qt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){et=0,J=0,rt=null,ft.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}});function ea(i){return new Ja({color:0,emissive:16777215,emissiveIntensity:i})}var Jc,sm=ei(()=>{gs();Jc=class extends js{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Cn;t.deleteAttribute("uv");let e=new on({side:yn}),n=new on,s=new eo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Yt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Jn(t,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Yt(t,ea(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Yt(t,ea(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Yt(t,ea(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Yt(t,ea(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Yt(t,ea(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Yt(t,ea(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Qn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function na(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),((n^n>>>13)>>>0)/4294967296}function es(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,d)=>na(n+h,s+u,r+d);return Ft(Ft(Ft(c(0,0,0),c(1,0,0),a),Ft(c(0,1,0),c(1,1,0),a),o),Ft(Ft(c(0,0,1),c(1,0,1),a),Ft(c(0,1,1),c(1,1,1),a),o),l)}function Sn(i){return[16,8,0].map(t=>{let e=(i>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function ia(i,t,e,n){let s=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let p=0;p<o;p++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=i(t[0]+v*n,t[1]+m*n,t[2]+p*n);let h=(p,m,v)=>p+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),d=[],f=[],x=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<o-1;p++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let A=[],M=0;for(let I=0;I<8;I++){let S=l[h(v+(I&1),m+(I>>1&1),p+(I>>2))];A.push(S),S<0&&(M|=1<<I)}if(M===0||M===255)continue;let C=0,E=0,g=0,_=0;for(let[I,S]of x){if(A[I]<0==A[S]<0)continue;let U=A[I]/(A[I]-A[S]);C+=Ft(I&1,S&1,U),E+=Ft(I>>1&1,S>>1&1,U),g+=Ft(I>>2,S>>2,U),_++}u[h(v,m,p)]=d.length/3,d.push(t[0]+(v+C/_)*n,t[1]+(m+E/_)*n,t[2]+(p+g/_)*n)}let y=(p,m,v,A,M)=>{p<0||m<0||v<0||A<0||(M?f.push(p,m,v,p,v,A):f.push(p,v,m,p,A,v))};for(let p=1;p<o-1;p++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let A=l[h(v,m,p)]<0;A!==l[h(v+1,m,p)]<0&&y(u[h(v,m-1,p-1)],u[h(v,m,p-1)],u[h(v,m,p)],u[h(v,m-1,p)],A),A!==l[h(v,m+1,p)]<0&&y(u[h(v-1,m,p-1)],u[h(v-1,m,p)],u[h(v,m,p)],u[h(v,m,p-1)],A),A!==l[h(v,m,p+1)]<0&&y(u[h(v-1,m-1,p)],u[h(v,m-1,p)],u[h(v,m,p)],u[h(v-1,m,p)],A)}return{P:new Float32Array(d),I:new Uint32Array(f)}}var oe,Ft,Dt,fn,ye,Bs=ei(()=>{oe=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Dt=(i,t,e)=>{let n=oe((e-i)/(t-i));return n*n*(3-2*n)},fn=(i,t,e,n)=>Ft(i,t,1-Math.exp(-e*n));ye=(i,t,e)=>[Ft(i[0],t[0],e),Ft(i[1],t[1],e),Ft(i[2],t[2],e)]});function rm(i,t,e,n){let s=t/i.sx,r=i.a,a=i.b,o=r[0]/i.sx,l=a[0]/i.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],d=s-o,f=e-r[1],x=n-r[2],y=oe((d*c+f*h+x*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(d-c*y,f-h*y,x-u*y)-Ft(i.ra,i.rb,y)}function Qu(i){return(t,e,n)=>{let s=9;for(let r of i){let a=rm(r,t,e,n),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function dr(i,t,e,n,s=.02){let r=i(t+s,e,n)-i(t-s,e,n),a=i(t,e+s,n)-i(t,e-s,n),o=i(t,e,n+s)-i(t,e,n-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function So(i,t,e,n,s=.07){let r=new Map,a=9,o=i.map(h=>{let u=rm(h,t,e,n);return a=Math.min(a,u),u});i.forEach((h,u)=>{let d=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,d))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function om(i,t,e){let n=Kc(ju,i),s=Kc(ju,Math.min(1,i+.02)),r=Kc(ju,Math.max(0,i-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,x)=>f-a[x]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=Kc(p1,i)*t,d=-.1*t*t*(1-i*.4);return{p:[(n[0]+h[0]*u+l[0]*d)*e,n[1]+h[1]*u+l[1]*d,n[2]+h[2]*u+l[2]*d],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var jc,xi,_i,Bi,ur,cn,vo,Mo,Qc,td,am,th,ju,p1,Kc,eh=ei(()=>{Bs();jc=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],xi=Object.fromEntries(jc.map((i,t)=>[i[0],t])),_i=Object.fromEntries(jc.map(i=>[i[0],[i[2],i[3],i[4]]])),Bi=[.272,4.05,2.045],ur=[0,3.73,2.6],cn=(i,t,e,n,s,r={})=>({bone:xi[i],a:t,b:e,ra:n,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),vo=[cn("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),cn("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),cn("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),cn("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),cn("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),cn("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),cn("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),cn("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),cn("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),cn("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),cn("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),cn("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[i,t]of[[1,"L"],[-1,"R"]]){let e=n=>[n[0]*i,n[1],n[2]];vo.push(cn("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),cn("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),cn("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),cn("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),cn("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),cn("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),cn("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),cn("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),cn("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}Mo=[cn("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];Qc=vo.filter(i=>i.g==="t"),td=Qu(vo),am=Qu(Mo),th=Qu([...Qc]);ju=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],p1=[.17,.24,.27,.25,.17,.05],Kc=(i,t)=>{let e=i.length-1,n=oe(t)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=d=>i[oe(d,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(d,f,x,y)=>.5*(2*f+(x-d)*r+(2*d-5*f+4*x-y)*r*r+(3*f-d-3*x+y)*r*r*r);return Array.isArray(o)?o.map((d,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function id(i,t,e){let n=Math.abs(i),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*Dt(.24,.46,n)*(1-.25*Dt(.7,1.1,e)),a=Math.min(s,e+1-.42*oe(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*oe(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*oe(2.7-t),r(.6));return[a,o,l]}function nd(i,t,e,n,s,r){let a=Math.abs(i),o=i<0?-1:1,l=es(i*3+9,t*3,e*3),c=es(i*7,t*7+5,e*7),h;if(s==="ear"){let{u:_t,v:Pt,inner:T,t:W,w:P}=r,F=Math.abs(Pt),R=Dt(.62,1,_t),N=Dt(.62,1,F);return h={dark:ve.char,light:ve.silver,mix:oe(.16+.25*l+.35*N+.25*R),len:.17+.07*N+.045*R,dir:[W[0]+P[0]*Pt*.7,W[1]+P[1]*Pt*.7-.25,W[2]+P[2]*Pt*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:ye(ve.silver,ve.cream,.35*R+.4*N),tipm:.25+.35*Math.max(R,N)},T&&(h.light=ve.cream,h.mix=.55,h.len*=.8,h.dens=1.7),_t<.14&&(h.len*=.6+2.5*_t),h}if(s==="jaw"){let _t=Dt(1.9,2.35,e);h={dark:ve.tan,light:ve.white,mix:.55+.35*l,len:.155+.045*_t,dir:[o*.28*a*4,-1,.1+.25*_t],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:ve.cream,tipm:.4};let Pt=Dt(3.38,3.52,t)*Dt(2,2.35,e);h.dark=ye(h.dark,ve.rust,.55*Pt),h.light=ye(h.light,ve.peach,.45*Pt),n[1]>.45&&(h.dens=0);let T=Dt(2.28,2.42,e)*Dt(.24,.12,a)*Dt(3.28,3.4,t);return h.len*=1-.66*T,h.lift*=1-.6*T,h.dir=ye(h.dir,[o*a*3,-1,0],T),h}let u=Dt(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),d=Dt(2.15,1.35,t),f=Dt(.5,.15,t),x=Dt(-.35,-.8,n[1])*Dt(1.35,1.75,t)*Dt(.7,.2,a),y=e>-.4,p={dark:ye(ve.ink,ve.umber,.45),light:ye(ve.grey,ve.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[i*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:ve.silver,tipm:.22},m=Dt(.55,1,e)*Dt(3.5,2.3,t);e>.55&&(p.dir=[i*.5,-1,-.35*(1-m)],p.len=.25,p.mix+=.1*m);{let _t=Dt(2.8,1.9,t);p.mix+=.18*_t,p.dark=ye(p.dark,ve.brown,.6*_t)}let v={dark:ye(ve.tan,ve.peach,f*.6+.25*l),light:ye(ve.cream,ve.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(y?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:ve.cream,tipm:.35},A=oe(d*1+(l-.5)*.35*Dt(0,.5,d)*Dt(1,.5,d)),M=(_t,Pt,T)=>({...Pt,dark:ye(_t.dark,Pt.dark,T),light:ye(_t.light,Pt.light,T),mix:Ft(_t.mix,Pt.mix,T),len:Ft(_t.len,Pt.len,T),dir:yi(ye(yi(_t.dir),yi(Pt.dir),T)),lift:Ft(_t.lift,Pt.lift,T),amp:Ft(_t.amp,Pt.amp,T),freq:Ft(_t.freq,Pt.freq,T),dens:Ft(_t.dens,Pt.dens,T),clump:T<.5?_t.clump:Pt.clump,cl:Ft(_t.cl,Pt.cl,T),wid:Ft(_t.wid,Pt.wid,T),tipc:ye(_t.tipc,Pt.tipc,T),tipm:Ft(_t.tipm,Pt.tipm,T)});if(h=A<=0?p:M(p,v,A),x>0&&(h={...h,dark:ye(h.dark,ye(ve.umber,ve.pink,.35),x*.6),len:h.len*(1-.35*x),dens:h.dens*(1-.4*x)}),t<.12&&n[1]<-.5&&(h.dens=0),u<=0)return h;let C=a-Bi[0],E=t-Bi[1],g=e-Bi[2],_=Math.hypot(C,E,g),I=Dt(1.55,1.95,e),S={dark:ve.char,light:ve.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:ve.silver,tipm:.35},U=Dt(.3,.5,a)*Dt(4.35,4.05,t);S.dir=yi(ye(S.dir,[o*.35,-1,-.12],U)),S.len=Ft(S.len,.25,U);let X=oe(Math.max(Dt(.36,.17,Math.hypot(C*.85,(E+.03)*1.15,g*.7)),Dt(.26,.12,a)*Dt(4.34,4.2,t)*I*Dt(3.7,3.8,t),.8*Dt(3.86,3.96,t)*Dt(4.2,4.08,t)*Dt(.75,.45,a)*I));S.dark=ye(S.dark,ve.ink,X),S.light=ye(S.light,ye(ve.char,ve.grey,.25),X),S.mix=Ft(S.mix,.3+.3*c,X),S.tipm*=1-.75*X,X>.3&&(S.dir=yi(ye(S.dir,[o*Ft(.1,.95,Dt(.2,.42,a)),Ft(.3,-.45,Dt(.2,.42,a)),-.35],X)),S.len=Ft(S.len,.18,X),S.lift=Ft(S.lift,.42,X));let H=Dt(2.12,2.36,e)*Dt(.24,.1,a)*Dt(3.78,3.88,t);H>0&&(S.dir=yi(ye(S.dir,[o*.85,.32,-.25],H)),S.dark=ye(S.dark,ve.umber,H),S.light=ye(S.light,ye(ve.char,ve.brown,.5),H),S.len=Ft(S.len,.15,H));let Z=t-(4.265+.07*Dt(.1,.45,a)),$=oe(1.25*ed(Z,.02,.08)*Dt(.055,.13,a)*Dt(.6,.42,a)*Dt(1.68,1.86,e));S.dark=ye(S.dark,ye(ve.grey,ve.tan,.6),$),S.light=ye(S.light,ye(ve.silver,ve.cream,.7),$),S.mix=Ft(S.mix,.36+.4*c,$),S.tipc=ye(S.tipc,ve.cream,$),$>.15&&(S.dir=yi(ye(S.dir,[o*(.55+.9*a),.75-.6*Dt(.25,.55,a),.25],$)),S.len=Ft(S.len,.25,$),S.lift=Ft(S.lift,.5,$),S.dens*=1+.5*$);let et=.55*ed(a,.2,.13)*Dt(4.28,4.4,t)*Dt(1.45,1.8,e);S.dark=ye(S.dark,ve.grey,et),S.light=ye(S.light,ve.cream,et);let J=3.8-.08*Dt(.32,.12,a)-.02*Dt(.28,.6,a)-.02*Dt(2.2,2.45,e),rt=Dt(J+.045,J-.05,t+(c-.5)*.1)*Dt(1.38,1.72,e);if(S.dark=ye(S.dark,ye(ve.tan,ve.cream,.35),rt),S.light=ye(S.light,ve.white,rt),S.mix=Ft(S.mix,.36+.4*l,rt),S.tipc=ye(S.tipc,ve.cream,rt),rt>0){let _t=Dt(2.02,2.3,e);S.dir=yi(ye(S.dir,[o*(.18+.42*_t),-1,.02+.18*_t],rt)),S.len=Ft(S.len,.215,rt),S.lift=Ft(S.lift,.4,rt),S.amp=Ft(S.amp,.03,rt)}let ot=oe(1*ed(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*.9),0,.2))*(.6+.6*c);S.dark=ye(S.dark,ve.rust,oe(ot)),S.light=ye(S.light,ye(ve.rust,ve.peach,.6),oe(ot*.9)),S.tipm*=1-.7*oe(ot);let ut=Dt(2.12,2.32,e)*Dt(.26,.12,a)*Dt(3.74,3.6,t);S.dir=yi(ye(S.dir,[o*(1.15+1.2*a),-1,.08],ut)),S.len*=1-.5*ut*Dt(.17,.05,a),S.lift=Ft(S.lift,.3,ut),S.dens*=1+.9*ut,S.wid=Ft(S.wid,.4,ut),ut>.4&&(S.clump=.06,S.cl=.35);let Et=Math.hypot(i/1.25,t-ur[1],e-ur[2]);if(S.len*=Ft(.22,1,Dt(.12,.26,_))*(1-.55*Dt(.02,.1,E)*Dt(.3,.2,E)*Dt(.22,.1,Math.abs(C))*Dt(1.8,1.95,e))*Ft(Ft(.35,.62,ut),1,Dt(.17,.34,Et)),(_<.115||Et<.118)&&(S.dens=0),_<.34){let _t=Dt(.34,.18,_);S.dir=yi(ye(S.dir,[o*C/_,E/_,-.2],_t))}return e>1.9&&n[1]<-.72&&a<.15&&e<2.5&&(S.dens=0),u>=1?S:M(h,S,u)}function lm(){let i=[],t=(e,n,s,r,a,o)=>{let l=ia(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),d=new Float32Array(c*4);for(let f=0;f<c;f++){let x=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(dr(e,...x),f*3);let y=So(n,...x);u.set(y.i,f*4),d.set(y.w,f*4)}i.push({...l,N:h,SI:u,SW:d,kind:o})};t(td,vo,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(am,Mo,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=xi[e>0?"earL":"earR"],d=xi[e>0?"earL2":"earR2"];for(let y of[1,-1])for(let p=0;p<=16;p++)for(let m=0;m<=10;m++){let v=p/16,A=m/10*2-1,M=om(v,A,e),C=y*.022*(1-A*A*.8);r.push(...M.p.map((I,S)=>I+M.n[S]*C)),a.push(...M.n.map(I=>I*y)),o.push({u:v,v:A,inner:y<0,t:M.t,w:M.w});let E=xi.head,g=Dt(0,.16,v),_=Dt(.32,.62,v);l.push(E,u,d,0),c.push(1-g,g*(1-_),g*_,0)}let f=11,x=17*f;for(let y=0;y<2;y++)for(let p=0;p<16;p++)for(let m=0;m<10;m++){let v=y*x+p*f+m;y===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}i.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return i}function cm(i,t,e=7){let n=Qn(e),s=[],r=0;for(let d of i){let{P:f,I:x,N:y}=d;d.dens=new Float32Array(f.length/3),d.ao=new Float32Array(f.length/3);for(let p=0;p<d.dens.length;p++){let m=[f[p*3],f[p*3+1],f[p*3+2]],v=[y[p*3],y[p*3+1],y[p*3+2]];d.dens[p]=nd(...m,v,d.kind,d.X&&d.X[p]).dens,d.ao[p]=d.kind==="ear"?d.X[p].inner?.9:1:g1(m,v)}for(let p=0;p<x.length;p+=3){let m=x[p]*3,v=x[p+1]*3,A=x[p+2]*3,M=[f[v]-f[m],f[v+1]-f[m+1],f[v+2]-f[m+2]],C=[f[A]-f[m],f[A+1]-f[m+1],f[A+2]-f[m+2]],E=.5*Math.hypot(M[1]*C[2]-M[2]*C[1],M[2]*C[0]-M[0]*C[2],M[0]*C[1]-M[1]*C[0]),g=(d.dens[x[p]]+d.dens[x[p+1]]+d.dens[x[p+2]])/3;r+=E*g,s.push([r,d,p])}}let a=new Float32Array(t*12),o=new Uint8Array(t*8),l=new Int8Array(t*4),c=new Uint8Array(t*8),h=0,u=0;for(;h<t&&u++<t*2;){let d=n()*r,f=0,x=s.length-1;for(;f<x;){let ft=f+x>>1;s[ft][0]<d?f=ft+1:x=ft}let[,y,p]=s[f],m=y.I[p],v=y.I[p+1],A=y.I[p+2],M=n(),C=n();M+C>1&&(M=1-M,C=1-C);let E=1-M-C,g=(ft,Kt,Nt)=>ft[m*Kt+Nt]*E+ft[v*Kt+Nt]*M+ft[A*Kt+Nt]*C,_=[g(y.P,3,0),g(y.P,3,1),g(y.P,3,2)],I=yi([g(y.N,3,0),g(y.N,3,1),g(y.N,3,2)]),S=y.X&&{u:y.X[m].u*E+y.X[v].u*M+y.X[A].u*C,v:y.X[m].v*E+y.X[v].v*M+y.X[A].v*C,inner:y.X[m].inner,t:y.X[m].t,w:y.X[m].w},U=nd(..._,I,y.kind,S);if(U.dens<=0)continue;let X=U.clump,H=Math.floor(_[0]/X),Z=Math.floor(_[1]/X),$=Math.floor(_[2]/X),et=9,J=_,rt=.5;for(let ft=-1;ft<2;ft++)for(let Kt=-1;Kt<2;Kt++)for(let Nt=-1;Nt<2;Nt++){let Qt=H+ft,L=Z+Kt,b=$+Nt,nt=[(Qt+na(Qt,L,b))*X,(L+na(Qt+71,L,b))*X,(b+na(Qt,L+37,b))*X],At=(nt[0]-_[0])**2+(nt[1]-_[1])**2+(nt[2]-_[2])**2;At<et&&(et=At,J=nt,rt=na(Qt+5,L+11,b+3))}let ot=rt*7.13%1,ut=rt*13.7%1,Et=rt*29.3%1,_t=U.dir,Pt=_t[0]*I[0]+_t[1]*I[1]+_t[2]*I[2];{let ft=Math.hypot(..._t);_t=_t.map((Nt,Qt)=>(Nt-I[Qt]*Math.min(Pt,0))/ft);let Kt=Math.hypot(..._t);Kt<.35&&(_t=_t.map(Nt=>Nt/(Kt+1e-6)*.35))}let T=[I[1]*_t[2]-I[2]*_t[1],I[2]*_t[0]-I[0]*_t[2],I[0]*_t[1]-I[1]*_t[0]],W=(ot-.5)*(y.kind==="body"&&_[1]<3.4?.72:.9)+(n()-.5)*.38,P=Math.cos(W),F=Math.sin(W);_t=[0,1,2].map(ft=>_t[ft]*P+T[ft]*F);let R=n()<.05,N=oe(U.lift+(ut-.5)*.3+(n()-.5)*.22+(R?.25:0),.08,1),ct=U.len*(.72+.35*Et+.3*n())*(R?1.2:1),ht=Math.sqrt(1-N*N*.8),wt=R?.15:U.cl*(.75+.4*n()),Xt=[0,1,2].map(ft=>J[ft]-_[ft]),gt=Xt[0]*I[0]+Xt[1]*I[1]+Xt[2]*I[2];Xt=Xt.map((ft,Kt)=>ft-I[Kt]*gt);let Tt=[0,1,2].map(ft=>(I[ft]*(N*.75+.18)+_t[ft]*.3)*ct),D=[0,1,2].map(ft=>(_t[ft]*ht+I[ft]*N*.62)*ct+Xt[ft]*wt),Q=oe(U.mix+(rt-.5)*(y.kind==="body"&&_[1]<3.4?.26:.42)+(n()-.5)*.66),V=.86+.28*n(),tt=ye(U.dark,U.light,Dt(.15,.85,Q)).map(ft=>ft*V),it=ye(tt,U.tipc,U.tipm*(.3+.9*n())*(Q>.25?1:.45));a.set([_[0],_[1],_[2],n()],h*12),a.set([...Tt,.0062*U.wid*(.75+.5*n())],h*12+4),a.set([...D,U.amp*(.6+.7*ut)],h*12+8);let pt=ft=>Math.round(255*Math.sqrt(oe(ft)));o.set([...tt.map(pt),Math.round(255*oe(g(y.ao,1,0)*(1.05-.55*Math.sqrt(et)/X))),...it.map(pt),Math.round(255*((rt*5.3+n()*.1)%1))],h*8);let mt=y.kind==="body"?th(..._):9,Rt=0;mt<.1&&id(..._).forEach((ft,Kt)=>{ft>0&&(Rt|=1<<Kt)}),y.kind==="body"&&m1(..._)>0&&_[2]>-2.05&&(Rt|=4);let z=S&&S.inner?yi([I[0]+Math.sign(_[0])*.9,I[1]+.9,I[2]*.4]):I;l.set([...z.map(ft=>Math.round(ft*127)),Rt],h*4);let It=new Map;for(let[ft,Kt]of[[m,E],[v,M],[A,C]])for(let Nt=0;Nt<4;Nt++){let Qt=y.SW[ft*4+Nt]*Kt;Qt>0&&It.set(y.SI[ft*4+Nt],(It.get(y.SI[ft*4+Nt])||0)+Qt)}let Gt=[...It].sort((ft,Kt)=>Kt[1]-ft[1]).slice(0,4),ee=Gt.reduce((ft,Kt)=>ft+Kt[1],0);Gt.forEach(([ft,Kt],Nt)=>{c[h*8+Nt]=ft,c[h*8+4+Nt]=Math.round(255*Kt/ee)}),a[h*12+3]=a[h*12+3]*.999+Math.round(U.freq*4),h++}return{F:a,K:o,NN:l,BB:c,count:h,cut:new Uint8Array(t).fill(255)}}function hm(i){let t=i.P.length/3,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=[i.P[n*3],i.P[n*3+1],i.P[n*3+2]],r=[i.N[n*3],i.N[n*3+1],i.N[n*3+2]],a=nd(...s,r,i.kind,i.X&&i.X[n]),o=ye(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*i.ao[n]));i.kind==="jaw"&&r[1]>.35&&(o=Sn(r[1]>.8?3808286:1051660)),i.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=Sn(s[1]<3.52?1182989:3810330)),i.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=Sn(2757911)),s[1]<.12&&r[1]<-.5&&(o=Sn(1709588)),Math.hypot(Math.abs(s[0])-Bi[0],s[1]-Bi[1],s[2]-Bi[2])<.17&&(o=Sn(854538)),Math.hypot(s[0]/1.3,s[1]-ur[1]+.03,s[2]-ur[2])<.2&&(o=Sn(1839888)),e.set(o,n*3)}return e}var ve,yi,ed,m1,g1,sd=ei(()=>{Bs();eh();ve={ink:Sn(2762277),char:Sn(4538430),grey:Sn(8025458),silver:Sn(10722195),cream:Sn(14470071),white:Sn(15458257),tan:Sn(12755082),peach:Sn(12421740),rust:Sn(10706991),brown:Sn(5521455),umber:Sn(3812644),pink:Sn(12159616)},yi=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},ed=(i,t,e)=>Math.exp(-(((i-t)/e)**2));m1=(i,t,e)=>e<-.8&&t>2?1:-1;g1=(i,t)=>{let e=1;for(let[n,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=td(i[0]+t[0]*n,i[1]+t[1]*n,i[2]+t[2]*n);e*=1-s*oe((n-r)/n*1)}return e}});function um(i,t){let e=new so,n=[],s=[];for(let c=0;c<=t;c++)if(n.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new fe(n,3)),e.setIndex(s);let r=new sr(i.F,12),a=new sr(i.K,8),o=new sr(i.BB,8);e.setAttribute("aRoot",new Li(r,4,0)),e.setAttribute("aCtrl",new Li(r,4,4)),e.setAttribute("aTip",new Li(r,4,8)),e.setAttribute("aC0",new Li(a,4,0,!0)),e.setAttribute("aC1",new Li(a,4,4,!0)),e.setAttribute("aN",new Rs(i.NN,4,!1)),e.setAttribute("aBi",new Li(o,4,0)),e.setAttribute("aBw",new Li(o,4,4,!0));let l=new Rs(i.cut,1,!0);return l.setUsage(Ru),e.setAttribute("aCut",l),e.instanceCount=i.count,e}function dm(i){return new mi({lights:!0,side:Pe,uniforms:Gc.merge([Zt.lights,{uB:{value:Array.from({length:i},()=>new xe)},uOutfit:{value:0},uSway:{value:new q},uKeep:{value:0},uSleek:{value:0},uShort:{value:1.4},uWide:{value:1},uPx:{value:.001},uSun:{value:new q(.5,.8,.4)},uSunC:{value:new ie(3,2.8,2.5)},uSky:{value:new ie(.8,.85,.9)},uGnd:{value:new ie(.45,.36,.28)},uFill:{value:new ie(.3,.35,.4)},uWet:{value:0},uPet:{value:new Ne(0,0,0,0)}}]),vertexShader:`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec4 aRoot,aCtrl,aTip,aC0,aC1,aN,aBi,aBw;attribute float aCut;
uniform mat4 uB[${i}];uniform int uOutfit;uniform vec3 uSway,uSun;uniform float uSleek,uKeep,uShort,uWide,uPx;uniform vec4 uPet;
varying vec3 vCol,vN,vT,vW;varying float vS,vAo,vt;
vec3 curve(float t,float freq,vec3 a,vec3 b){vec3 o=2.*t*(1.-t)*aCtrl.xyz+t*t*aTip.xyz;float ph=aC1.w*6.2832,w=freq*6.2832*t+ph,e=aTip.w*smoothstep(0.,.35,t);return o+(a*(cos(w)-cos(ph))+b*(sin(w)-sin(ph)))*e;}
void main(){float cutK=aCut+(1.-aCut)*uKeep,sleek=uSleek*(1.-smoothstep(.22,.55,cutK));
 float t=position.x,freq=floor(aRoot.w)*.25,rnd=fract(aRoot.w);int bits=int(aN.w+.5);
 if(uOutfit>0&&((bits>>(uOutfit-1))&1)==1){gl_Position=vec4(2.,2.,2.,1.);return;}
 ivec4 bi=ivec4(aBi+.5);mat4 M=uB[bi.x]*aBw.x+uB[bi.y]*aBw.y+uB[bi.z]*aBw.z+uB[bi.w]*aBw.w;mat3 R=mat3(M);
 vec3 ax=normalize(aTip.xyz),a=normalize(cross(ax,normalize(vec3(.31,.87,.23)))),b=cross(ax,a);
 vec3 o=curve(t*cutK,freq,a,b),o2=curve((t+.04)*cutK,freq,a,b);float L=length(aTip.xyz)*cutK;
 vec3 bent=(uSway*(.6+.8*rnd)+vec3(0.,-.22,0.))*L;
 vec3 root=(M*vec4(aRoot.xyz,1.)).xyz,N=normalize(R*(aN.xyz/127.));
 vec3 w0=R*o+bent*t*t,w1=R*o2+bent*(t+.04)*(t+.04);
 w0-=N*max(dot(w0,N),0.)*.62*sleek;w1-=N*max(dot(w1,N),0.)*.62*sleek;vec3 w0q=w0;
 float into=dot(w0,N);if(into<.012*t)w0+=N*(.012*t-into);
 float pd=distance(root,uPet.xyz);w0-=N*max(dot(w0,N),0.)*uPet.w*.75*smoothstep(.75,.0,pd);
 vec3 P=root+w0;P.y=max(P.y,.012);vec3 T=normalize(w1-w0q+1e-5);
 vec3 V=normalize(cameraPosition-P);float dist=distance(cameraPosition,P);vec3 S=normalize(cross(V,T));
 float w=max(aCtrl.w*uWide,uPx*dist*.62)*mix(mix(uShort,1.75,uSleek),1.,smoothstep(.1,.8,cutK))*(1.-.82*t*t*t);
 P+=S*w*position.y;
 vN=N;vT=T;vS=position.y;vW=P;vt=t;vAo=aC0.w;
 vec3 c0=aC0.rgb*aC0.rgb,c1=aC1.rgb*aC1.rgb;float tc=t*mix(cutK,1.,mix(.55,.34,sleek));vCol=mix(c0*mix(.42,1.,smoothstep(0.,.55,tc)),c1,smoothstep(.35,1.,tc));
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
}`})}var fm=ei(()=>{gs()});function nh(i,t,e=6,n=3){let s=new we,r=(o,l,c=22)=>{let h=[],u=[],d=[];for(let y=0;y<=c;y++){let p=y/c,m=o(p),v=o(Math.min(1,p+.01)),A=o(Math.max(0,p-.01)),M=new q().subVectors(v.p,A.p).normalize(),C=v.w||new q(0,0,1),E=l*(m.k??1);for(let g=0;g<5;g++){let _=g/4*2-1,I=m.p.clone().addScaledVector(m.w,_*E*.5);if(I.addScaledVector(new q().crossVectors(M,m.w),(1-_*_)*l*.07),h.push(I.x,I.y,I.z),u.push(p,g/4),y<c&&g<4){let S=y*5+g;d.push(S,S+5,S+1,S+1,S+5,S+6)}}}let f=new Ue;f.setAttribute("position",new fe(h,3)),f.setAttribute("uv",new fe(u,2)),f.setIndex(d),f.computeVertexNormals();let x=new Yt(f,t);x.castShadow=x.receiveShadow=!0,s.add(x)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=i*(.85+.12*Math.sin(o*2.4)),h=i*(.34+.1*Math.sin(o*1.7+1)),u=new q(Math.cos(l),0,Math.sin(l)),d=new q(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let x=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(x,.75)).add(new q(0,h*x*(Math.sin(f*Math.PI*2)*.9+.95)*.62+i*.04,0)),w:d,k:.36+.64*Math.min(1,x*1.6)}},i*.6,30)}for(let o=0;o<n;o++){let l=o/n*Math.PI*2+1.1,c=new q(Math.cos(l),0,Math.sin(l)),h=new q(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(i*1.25*u).add(new q(0,i*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),i*.5)}let a=new Yt(new Je(i*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=i*.13,s.add(a),s}function gm(i,t){let n=(g,_,I)=>th(g,_,I)-.135,s=ia(n,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),r=s.P.length/3,a=new Float32Array(r*3),o=new Uint16Array(r*4),l=new Float32Array(r*4),c=[0,1,2].map(()=>new Float32Array(r));for(let g=0;g<r;g++){let _=[s.P[g*3],s.P[g*3+1],s.P[g*3+2]];a.set(dr(n,..._,.04),g*3);let I=So(Qc,..._,.14);o.set(I.i,g*4),l.set(I.w,g*4),id(..._).forEach((S,U)=>c[U][g]=S-.01)}let h=(g,_,I,S)=>{let U=new Ue;U.setAttribute("position",new De(s.P,3)),U.setAttribute("normal",new De(a,3)),U.setAttribute("skinIndex",new De(o,4)),U.setAttribute("skinWeight",new De(l,4)),U.setAttribute("aD",new De(c[g],1));let X=[];for(let et=0;et<s.I.length;et+=3)Math.max(c[g][s.I[et]],c[g][s.I[et+1]],c[g][s.I[et+2]])>-.02&&X.push(s.I[et],s.I[et+1],s.I[et+2]);U.setIndex(X);let H=new on({roughness:S,side:Pe,envMapIntensity:.7}),Z=g===0?v1():null;H.onBeforeCompile=et=>{et.uniforms.tP={value:_},Z&&(et.uniforms.tL={value:Z}),et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(Z?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${g===0?"1.5":g===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${g===0?"1.5":g===1?".62":".70"}${g===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${I}
    ${Z?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},H.customProgramCacheKey=()=>"cloth"+g;let $=i(U,H);return $.castShadow=$.receiveShadow=!0,$},u=[0,1,2].map(()=>new we);u[0].add(h(0,x1(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),u[1].add(h(1,_1(),"pc=vD<.03?vec3(.02):pc;",.9)),u[2].add(h(2,pm(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let d=new on({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:Pe,depthWrite:!0,envMapIntensity:.9}),f=y1(),x=new on({map:f,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:Pe}),y=(g,_,I,S,U,X=.14)=>{let H=[],Z=[],$=[],et=[],J=[];for(let ut=0;ut<=g;ut++)for(let Et=0;Et<=_;Et++){let _t=I(ut/g,Et/_);H.push(..._t.p),Z.push(...S(ut/g,Et/_));let Pt=So(Qc,..._t.b,X);if(et.push(...Pt.i),J.push(...Pt.w),ut<g&&Et<_){let T=ut*(_+1)+Et;$.push(T,T+_+1,T+1,T+1,T+_+1,T+_+2)}}let rt=new Ue;rt.setAttribute("position",new fe(H,3)),rt.setAttribute("uv",new fe(Z,2)),rt.setAttribute("skinIndex",new Qs(et,4)),rt.setAttribute("skinWeight",new fe(J,4)),rt.setIndex($),rt.computeVertexNormals();let ot=i(rt,U);return ot.castShadow=ot.receiveShadow=!0,ot},p=(g,_,I)=>{let S=1.5;for(let U=0;U<40;U++){let X=n(S,g,_)-.01;if(X<.004)break;S-=Math.max(.01,X*.8)}return[Math.max(S,.05)*I,g,_]};for(let g of[1,-1])for(let _ of[0,1]){let I=_?.3:.4;u[2].add(y(150,5,(S,U)=>{let X=Ft(-.75,3.75,S),H=.63,Z=p(2.02+1.18*H*Math.sin(X),.56+H*Math.cos(X),g),$=dr(n,...Z,.04),et=[0,Math.sin(X),Math.cos(X)],J=Math.sin(Math.PI*S)**.5,rt=Math.sin(S*62+_*1.7)*.075*U+Math.sin(S*27+_)*.05*U,ot=I*J*U;return{b:Z,p:Z.map((ut,Et)=>ut+$[Et]*(ot*.85+rt*.35+.005)-et[Et]*ot*(.1+_*.22)+(Et===0?0:(Et===1?Math.cos(X):-Math.sin(X))*rt)-(Et===1?ot*U*.25:0))}},(S,U)=>[S*9,1-U],d))}let m=(g,_)=>{let I=.4,S=[Math.sin(_),Math.cos(_)];for(let U=0;U<30;U++){let X=n(S[0]*I,2.6+S[1]*I,g);if(X>-.004)break;I-=X*.8}return I};u[2].add(y(96,4,(g,_)=>{let I=g*Math.PI*2,S=[0,.72,.69],U=[1,0,0],X=[0,.69,-.72],H=[0,3.02,.98],Z=.3,$=[0,1,2].map(J=>U[J]*Math.sin(I)+X[J]*Math.cos(I));for(let J=0;J<30;J++){let rt=n(H[0]+$[0]*Z,H[1]+$[1]*Z,H[2]+$[2]*Z);if(rt>-.004)break;Z-=rt*.8}let et=H.map((J,rt)=>J+$[rt]*Z);return{b:et,p:et.map((J,rt)=>J+$[rt]*(.045+.13*_+.018*_*Math.sin(g*70))-S[rt]*(.34*_-.1))}},(g,_)=>[g*3.4,1-_],x));let v=(g,_,I,S,U,X)=>y(170,12,(H,Z)=>{let $=Ft(-2.2,2.2,H),et=U-_*Z,J=Math.max(et,-1.55),rt=Math.max(m(J,$),.8)+g*Z*(1.1-.35*Math.cos($))+.03,ot=Math.sin($*17+X)*.055*Z+Math.sin($*29+X*2)*.03*Z,ut=.34*Z*Z*(.6+.4*Math.cos($));return{b:[Math.sin($)*.7,2.6+Math.cos($)*.7,J],p:[Math.sin($)*(rt+ot),2.6+Math.cos($)*(rt+ot)-ut,et-ot*.3]}},(H,Z)=>[H*S[0],Z*S[1]],I,.2),A=new on({map:pm(),roughness:.8,side:Pe});u[2].add(v(.2,1.22,A,[2.6,.7],-.74,0),v(.3,1.42,d,[1,1],-.72,1.3),v(.1,.17,x,[5,-1],-.66,.6));let M=new _n({color:15044518,roughness:.34,sheen:.6,sheenColor:new ie(1,.8,.85),side:Pe}),C=nh(.5,M,4,2),E=m(-.72,0);return C.rotation.x=-.45,C.position.set(0,2.6+E+.1-2.68,-.72+.62),C.userData.bone="spine",u[2].userData.bow=C,u}var bo,mm,x1,_1,pm,y1,v1,rd=ei(()=>{gs();Bs();eh();sd();bo=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new pi(n);return s.colorSpace=dn,s.wrapS=s.wrapT=fi,s.anisotropy=4,s},mm=(i,t,e,n,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])n+o>-r&&n+o<t+r&&s+l>-r&&s+l<e+r&&(i.save(),i.translate(n+o,s+l),a(i),i.restore())},x1=()=>bo(256,256,(i,t,e)=>{i.fillStyle="#dfa3aa",i.fillRect(0,0,t,e);let n=Qn(3);for(let s=0;s<900;s++)i.fillStyle=`rgba(${n()<.5?255:150},${n()<.5?205:90},${n()<.5?210:100},.07)`,i.fillRect(n()*t,n()*e,14*n(),2);i.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.beginPath(),i.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),i.fill()}),_1=()=>bo(1024,1024,(i,t,e)=>{i.fillStyle="#17161a",i.fillRect(0,0,t,e);let n=Qn(11);i.globalAlpha=.08;for(let a=0;a<4e3;a++)i.fillStyle=n()<.5?"#fff":"#000",i.fillRect(n()*t,n()*e,3,1);i.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[n()*t,n()*e,46+34*n()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=n()*7;mm(i,t,e,a,o,l,h=>{h.rotate(c);for(let d=0;d<11;d++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),pm=()=>bo(1024,1024,(i,t,e)=>{i.fillStyle="#ebe4e0",i.fillRect(0,0,t,e),i.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)i.beginPath(),i.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),i.fill();let n=(s,r,a,o,l,c,h)=>mm(i,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let d=0;d<=240;d++){let f=d/240*Math.PI*2,x=1+.055*Math.sin(f*18);u.lineTo(100*x*Math.sin(f),132*x*Math.cos(f))}u.stroke();for(let d of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(d*50,-180,d*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let d=-3;d<4;d++)u.beginPath(),u.moveTo(d*12,16),u.lineTo(d*9.5,70),u.stroke();u.fillStyle=l;for(let[d,f,x]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(d,f,x,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});n(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),n(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),n(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),n(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),y1=()=>bo(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.fillStyle="rgba(250,250,248,.38)",i.fillRect(0,0,t,e-14),i.strokeStyle="rgba(255,255,255,.95)",i.fillStyle="rgba(255,255,255,.95)",i.lineWidth=4;for(let n=0;n<8;n++){let s=n*64+32;i.beginPath(),i.arc(s,e-16,30,0,Math.PI),i.stroke();for(let r=0;r<6;r++)i.beginPath(),i.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),i.fill();i.beginPath(),i.arc(s,52,4,0,7),i.fill(),i.beginPath(),i.moveTo(s-32,20),i.quadraticCurveTo(s,34,s+32,20),i.stroke()}i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=1;for(let n=-20;n<80;n++)i.beginPath(),i.moveTo(n*8,0),i.lineTo(n*8+e,e),i.moveTo(n*8+e,0),i.lineTo(n*8,e),i.stroke()}),v1=()=>{let i=bo(512,256,(t,e,n)=>{t.clearRect(0,0,e,n),t.font='900 132px "Arial Black",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="#fff",t.strokeText("SUGAR",e/2,n/2,490),t.fillStyle="#17151a",t.fillText("SUGAR",e/2,n/2,490)});return i.wrapS=i.wrapT=hi,i}});async function ym({count:i=9e4,seg:t=6,progress:e=async()=>{}}={}){let n=new we,s=[],r={};jc.forEach(([O,k],j)=>{let K=new Hr;K.name=O,s.push(K),r[O]=K;let xt=_i[O];if(k){let at=_i[k];K.position.set(xt[0]-at[0],xt[1]-at[1],xt[2]-at[2]),r[k].add(K)}else n.add(K)});let a=Object.fromEntries(Object.entries(r).map(([O,k])=>[O,k.position.clone()]));n.updateMatrixWorld(!0);let o=new Ua(s);await e(.08);let l=lm();await e(.3);let c=new we;c.add(n);let h=(O,k)=>{let j=new Na(O,k);return j.bind(o,new xe),j.frustumCulled=!1,c.add(j),j},u=new on({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34);let d=cm(l,i);await e(.8);let f=l.map(O=>{let k=new Ue;k.setAttribute("position",new De(O.P,3)),k.setAttribute("normal",new De(O.N,3)),k.setAttribute("color",new De(hm(O),3)),k.setAttribute("skinIndex",new De(O.SI,4)),k.setAttribute("skinWeight",new De(O.SW,4)),k.setIndex(new De(O.I,1));let j=h(k,u);return j.castShadow=!0,j.receiveShadow=!0,j}),x=dm(s.length),y=new Yt(um(d,t),x);y.frustumCulled=!1,y.receiveShadow=!0,c.add(y);let p=(O,k,j,K,xt)=>(Math.hypot((O-K[0])/xt[0],(k-K[1])/xt[1],(j-K[2])/xt[2])-1)*Math.min(...xt),m=(O,k,j)=>{let K=Math.max(j-Math.abs(O-k),0);return Math.min(O,k)-K*K/(4*j)},v=(O,k,j)=>{let K=Math.abs(O),xt=p(O,k,j,[0,.015,0],[.15,.105,.13]);return xt=m(xt,p(K,k,j,[.078,-.012,.045],[.078,.078,.085]),.03),xt=m(xt,p(O,k,j,[0,-.065,.045],[.055,.06,.065]),.05),xt=Math.max(xt,-p(K,k,j,[.082,-.012,.125],[.034,.03,.06])),xt=Math.max(xt,-p(K,k,j,[.128,-.035,.09],[.05,.014,.05])),xt=Math.max(xt,-p(O,k,j,[0,-.05,.135],[.007,.08,.035])),xt+.0016*(es(O*90,k*90,j*90)-.5)},A=ia(v,[-.19,-.19,-.17],[.19,.16,.19],.0085),M=new Float32Array(A.P.length),C=new Float32Array(A.P.length);for(let O=0;O<A.P.length;O+=3){let k=A.P[O],j=A.P[O+1],K=A.P[O+2];M.set(dr(v,k,j,K,.004),O);let at=1-.9*Math.max(Dt(.045,.02,Math.hypot(Math.abs(k)-.082,j+.012))*Dt(.13,.09,K),Dt(.02,0,Math.abs(j+.035))*Dt(.1,.13,Math.abs(k)));C.set([.007*at,.0062*at,.0062*at],O)}let E=new Ue;E.setAttribute("position",new De(A.P,3)),E.setAttribute("normal",new De(M,3)),E.setAttribute("color",new De(C,3)),E.setIndex(new De(A.I,1));let g=new Yt(E,new _n({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));g.position.copy(fr(ur,_i.head)).add(bn(0,-.005,.02)),g.rotation.x=-.12,r.head.add(g);let _=document.createElement("canvas");_.width=_.height=256;{let O=_.getContext("2d");O.fillStyle="#0a0605",O.fillRect(0,0,256,256);let k=O.createRadialGradient(128,128,10,128,128,58);k.addColorStop(0,"#020101"),k.addColorStop(.42,"#030202"),k.addColorStop(.5,"#241107"),k.addColorStop(.82,"#331808"),k.addColorStop(1,"#0b0604"),O.fillStyle=k,O.beginPath(),O.arc(128,128,58,0,7),O.fill()}let I=new pi(_);I.colorSpace=dn;let S=new _n({map:I,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),U=new Je(.104,28,20);{let O=U.attributes.position,k=U.attributes.uv;for(let j=0;j<O.count;j++)k.setXY(j,O.getZ(j)>0?.5+O.getX(j)/.208*.98:.02,O.getZ(j)>0?.5+O.getY(j)/.208*.98:.02)}let X=[],H=[];for(let O of[1,-1]){let k=new Yt(U,S);k.position.copy(fr([Bi[0]*O,Bi[1],Bi[2]],_i.head)),r.head.add(k),X.push(k);let j=new on({color:328708,roughness:1,envMapIntensity:.1,side:Pe}),K=new Yt(new Je(.113,20,10,0,Math.PI*2,0,Math.PI*.5),j),xt=new Yt(new Je(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),j);for(let at of[K,xt])at.position.copy(k.position),at.rotation.order="YXZ",at.rotation.y=.32*O,r.head.add(at);H.push([K,xt])}let Z=new Zn({color:new ie(2.2,2.3,2.4),toneMapped:!0});X.forEach((O,k)=>{let j=k?-1:1,K=new Yt(new Ni(.019,12),Z),xt=bn(-.1+.08*j,.27,.95).normalize();K.position.copy(O.position).addScaledVector(xt,.1052),K.quaternion.setFromUnitVectors(M1,xt),r.head.add(K),O.userData.glint=K});let $=new on({color:1837579,roughness:.6}),et=new _n({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),J=new on({color:13616032,roughness:.4}),rt=new Yt(new Je(1,18,12),$);rt.scale.set(.17,.1,.34),rt.position.copy(fr([0,3.545,2.1],_i.head)),r.head.add(rt);let ot=(O,k,j,K,xt,at,qt,zt,St)=>{let Ut=[],ce=Math.cos(at),Ee=Math.sin(at),Ke=(Me,be)=>{let Ce=Ft(j,K,Me);Ut.push(fr([Ce*xt*ce*Math.cos(be),Ft(O[1],k[1],Me)+Ce*Ee,Ft(O[2],k[2],Me)+Ce*ce*Math.sin(be)],_i[St]))};for(let Me=0;Me<5;Me++)Ke(Ft(qt,1,Me/5),0);for(let Me=0;Me<=8;Me++)Ke(1,Math.PI*Me/8);for(let Me=4;Me>=0;Me--)Ke(Ft(qt,1,Me/5),Math.PI);let Xe=new Yt(new Ji(new Ui(Ut),64,zt,8),et);return Xe.castShadow=!0,r[St].add(Xe),Xe},ut=Mo[0];ot(ut.a,ut.b,ut.ra,ut.rb,ut.sx,.62,.12,.026,"jaw"),ot([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let O=0;O<6;O++){let k=(O-2.5)/2.5,j=Math.abs(k)===1,K=new Yt(new Je(1,8,6),J);K.scale.set(j?.015:.012,j?.03:.016,.011),K.position.copy(fr([k*(j?.108:.085),j?3.572:3.574,2.425-.05*k*k],_i.jaw)),r.jaw.add(K)}for(let O of[1,-1]){let k=new Yt(new Ps(.017,.07,8),J);k.rotation.x=Math.PI,k.position.copy(fr([O*.115,3.485,2.44],_i.head)),r.head.add(k)}let Et=40,_t=14,Pt=(_t+1)*2,T=new Ue;{let O=(Et+1)*Pt,k=new Float32Array(O*3),j=new Float32Array(O*2),K=[];for(let xt=0;xt<=Et;xt++)for(let at=0;at<Pt;at++){let qt=xt/Et,zt=at<=_t,St=(zt?at:Pt-1-at)/_t*2-1,Ut=xt*Pt+at,ce=1-.42*Math.exp(-St*St*110)*(1-Dt(.86,1,qt)),Ee=Ft(.5,1,Dt(.12,.55,qt)),Ke=1+.07*Math.sin(qt*31+St*7)*Math.sin(St*19-qt*11),Xe=1+.1*Dt(.6,1,Math.abs(St)),Me=ce*Ee*Ke*Xe*(zt?1:.8);if(k.set([.5*Me,.15*Me*Ft(.85,1.05,qt),.19*Me],Ut*3),j.set([St*.5+.5,qt*3],Ut*2),xt<Et){let be=xt*Pt+(at+1)%Pt;K.push(Ut,Ut+Pt,be,be,Ut+Pt,be+Pt)}}T.setAttribute("position",new De(new Float32Array(O*3),3)),T.setAttribute("color",new De(k,3)),T.setAttribute("uv",new De(j,2)),T.setIndex(K)}let W=document.createElement("canvas");W.width=W.height=128;{let O=W.getContext("2d");O.fillStyle="#777",O.fillRect(0,0,128,128);for(let k=0;k<1500;k++){let j=90+Math.random()*110|0;O.fillStyle=`rgba(${j},${j},${j},.5)`,O.beginPath(),O.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),O.fill()}}let P=new pi(W);P.wrapS=P.wrapT=fi;let F=new Yt(T,new _n({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:P,bumpScale:.6,side:Pe}));r.jaw.add(F),F.castShadow=F.receiveShadow=!0,F.frustumCulled=!1;function R(O,k,j){let K=T.attributes.position,xt=Ft(.36+.72*O,1.3,k),at=3.6-_i.jaw[1],qt=2.02-_i.jaw[2],zt=0,St=Ut=>1-Math.pow(1-Ut/Et,1.7);for(let Ut=0;Ut<=Et;Ut++){let ce=St(Ut),Ee=ce*xt,Ke=Ft(-.02,-1.4,Dt(.38,.6,Ee)*Dt(.05,.45,O))+.16*Dt(.72,1,ce)*O,Xe=.02+1.75*Dt(.62,.9,Ee)+.75*Dt(1,1.3,Ee);zt=Ft(Ke,Xe,k);let Me=Math.cos(zt),be=Math.sin(zt),Ce=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(ce-.76)/.24),2.1))),Ge=Ft(.112,.158,Dt(.25,.72,ce))*Ce+.002,Ye=Ft(.034,.024,ce)*(.25+.75*Ce),mn=k*.13*Dt(.55,1,ce);for(let un=0;un<Pt;un++){let Fn=un<=_t,sn=(Fn?un:Pt-1-un)/_t*2-1,In=Math.sqrt(Math.max(0,1-sn*sn*sn*sn)),$n=Fn?Ye*In*(1-.75*Math.exp(-sn*sn*55))+.022*sn*sn*(1-k)*ce:-Ye*In+.022*sn*sn*(1-k)*ce,Hi=Math.sin(j*9+ce*4)*.006*O*ce;K.setXYZ(Ut*Pt+un,sn*Ge+mn,at+$n*Me,qt-$n*be+Hi)}let Be=xt*(St(Ut+1<Et?Ut+1:Et)-ce);at+=be*Be,qt+=Me*Be}K.needsUpdate=!0,T.computeVertexNormals()}await e(.86);let N=gm(h);N.forEach(O=>c.add(O));let ct=N[2].userData.bow;r.spine.add(ct),await e(.96);let ht={...zs},wt={},Xt=xm(),gt=xm(),Tt=bn(),D=bn(),Q=bn(),V=new xe,tt=2,it=0,pt=(O,k=0,j=0,K=0)=>O.quaternion.setFromEuler(mt.set(k,j,K,"YXZ")),mt=new Hn;function Rt(O){let k=ih[O],j=O[1]==="L"?1:-1,K=r[k.u],xt=r[k.l],at=r[k.p],qt=r[k.par],zt=ht[O+"a"]+(wt[O+"a"]||0),St=j*ht[O+"x"]+(wt[O+"x"]||0),Ut=ht[O+"y"]+(wt[O+"y"]||0),ce=ht[O+"z"]+(wt[O+"z"]||0),Ee=Tt.copy(fr(_i[k.p],k.sole)).applyAxisAngle(_m,zt).add(D.set(St,Math.max(Ut,0),ce));V.copy(n.matrixWorld).invert().multiply(qt.matrixWorld);let Ke=Xt.setFromRotationMatrix(V),Xe=V.clone().invert(),Me=Ee.clone().applyMatrix4(Xe),be=a[k.u],Ce=Me.clone().sub(be),Ge=a[k.l].length(),Ye=a[k.p].length(),mn=oe(Ce.length(),Math.abs(Ge-Ye)+.05,(Ge+Ye)*.995);Ce.normalize();let Be=bn(0,0,k.kn).applyQuaternion(Ke.clone().invert());O[0]==="H"?Be.add(bn(j*.25,0,0)):Be.add(bn(j*.1,0,0));let un=Be.sub(Ce.clone().multiplyScalar(Be.dot(Ce))).normalize(),Fn=oe((Ge*Ge+mn*mn-Ye*Ye)/(2*Ge*mn),-1,1),sn=Math.sqrt(1-Fn*Fn),In=Ce.clone().multiplyScalar(Fn).addScaledVector(un,sn),$n=Ce.clone().multiplyScalar(mn).addScaledVector(In,-Ge).normalize(),Hi=a[k.l].clone().normalize(),as=bn(0,0,1),ki=(w,Y)=>{let dt=w.clone().normalize(),st=dt.clone().cross(Y).normalize(),lt=st.clone().cross(dt);return new Dn().setFromRotationMatrix(V.makeBasis(st,dt,lt))},Gi=un.clone().multiplyScalar(k.kn);Math.abs(In.dot(Gi))>.98&&Gi.add(bn(0,.2,0));let Ms=ki(In,Gi).multiply(ki(Hi,as).invert());K.quaternion.copy(Ms);let Ss=ki($n,Gi).multiply(ki(a[k.p].clone().normalize(),as).invert());xt.quaternion.copy(Ms).invert().multiply(Ss),at.quaternion.copy(Ke).multiply(Ss).invert().multiply(gt.setFromAxisAngle(_m,zt))}function z(O,k,j){let K=St=>ht[St]+(wt[St]||0);r.hips.position.set(K("x"),K("y"),K("z")),pt(r.hips,K("pitch"),K("yaw"),K("roll"));let xt=Math.sin(O*2.1)*.012*K("breath");pt(r.spine,K("spine")+xt*.4,K("spineYaw")*.5,0),pt(r.chest,K("chest")-xt*.4,K("spineYaw")*.5,0),r.chest.scale.setScalar(1+xt*.7),pt(r.neck,K("neck")*.62,K("neckYaw")*.5+j.x*.45,0),pt(r.head,K("neck")*.38+K("head")+j.y,K("neckYaw")*.5+K("headYaw")+j.x*.55,K("headRoll")),pt(r.jaw,oe(K("jaw"),0,.85)*.95);for(let[St,Ut]of[[1,"L"],[-1,"R"]])pt(r["ear"+Ut],0,0,St*K("ear")*.5+(Ut==="R"?K("earR"):0)),pt(r["ear"+Ut+"2"],K("ear")*-.12,0,St*K("ear")*.8);pt(r.tail,-K("tail")*.7,K("tailYaw"),0),pt(r.tail2,-K("tail")*.3,K("tailYaw")*.8,0),n.updateMatrixWorld(!0);for(let St in ih)Rt(St);n.updateMatrixWorld(!0),o.update(),tt-=k,tt<0&&(tt=2+Math.random()*4,it=1),it=Math.max(0,it-k*6.5);let at=Math.max(oe(K("lid")),Math.sin(oe(it)*Math.PI));H.forEach(([St,Ut])=>{St.rotation.x=Ft(-1.28,.62,at)-0,Ut.rotation.x=Ft(.8,.45,at)}),X.forEach(St=>St.userData.glint.visible=at<.55),R(oe(K("tongue")),oe(K("lick")),O);let qt=x.uniforms.uB.value,zt=o.boneMatrices;for(let St=0;St<qt.length;St++)qt[St].fromArray(zt,St*16)}let It=d,Gt=It.count,ee=.22,ft=new Map,Kt=(O,k,j)=>(O+64)*16384+(k+64)*128+(j+64),Nt=new Uint8Array(Gt),Qt=new Set([xi.earL,xi.earL2,xi.earR,xi.earR2]);for(let O=0;O<Gt;O++){let k=It.F[O*12],j=It.F[O*12+1],K=It.F[O*12+2],xt=Kt(Math.floor(k/ee),Math.floor(j/ee),Math.floor(K/ee)),at=ft.get(xt);at||ft.set(xt,at=[]),at.push(O);let qt=It.BB[O*8];Nt[O]=Qt.has(qt)?3:qt===xi.head||qt===xi.jaw?2:j<1.62?1:0}let L=y.geometry.attributes.aCut,b=l.map(O=>new Float32Array(O.P.length)),nt=()=>{L.needsUpdate=!0};function At(){let O=o.boneMatrices;l.forEach((k,j)=>{let K=b[j],xt=k.P;for(let at=0,qt=xt.length/3;at<qt;at++){let zt=xt[at*3],St=xt[at*3+1],Ut=xt[at*3+2],ce=0,Ee=0,Ke=0;for(let Xe=0;Xe<4;Xe++){let Me=k.SW[at*4+Xe];if(!Me)continue;let be=k.SI[at*4+Xe]*16;ce+=Me*(O[be]*zt+O[be+4]*St+O[be+8]*Ut+O[be+12]),Ee+=Me*(O[be+1]*zt+O[be+5]*St+O[be+9]*Ut+O[be+13]),Ke+=Me*(O[be+2]*zt+O[be+6]*St+O[be+10]*Ut+O[be+14])}K[at*3]=ce,K[at*3+1]=Ee,K[at*3+2]=Ke}})}function bt(O,k,j=0){let K=1e9,xt=null,at=1e9,qt=null;if(l.forEach((Me,be)=>{let Ce=b[be],Ge=Me.I;for(let Ye=0;Ye<Ge.length;Ye+=3){let mn=Ge[Ye]*3,Be=Ge[Ye+1]*3,un=Ge[Ye+2]*3,Fn=Ce[mn],sn=Ce[mn+1],In=Ce[mn+2],$n=Ce[Be]-Fn,Hi=Ce[Be+1]-sn,as=Ce[Be+2]-In,ki=Ce[un]-Fn,Gi=Ce[un+1]-sn,Ms=Ce[un+2]-In,Ss=k.y*Ms-k.z*Gi,w=k.z*ki-k.x*Ms,Y=k.x*Gi-k.y*ki,dt=$n*Ss+Hi*w+as*Y,st=O.x-Fn,lt=O.y-sn,Ot=O.z-In;if(j){let Se=-(st*k.x+lt*k.y+Ot*k.z),Qe=st+k.x*Se,qe=lt+k.y*Se,Ve=Ot+k.z*Se,gn=Qe*Qe+qe*qe+Ve*Ve;gn<at&&(at=gn,qt={q:be,t:Ye,u:0,v:0,s:Se})}if(Math.abs(dt)<1e-9)continue;let ne=1/dt,Ht=(st*Ss+lt*w+Ot*Y)*ne;if(Ht<0||Ht>1)continue;let $t=lt*as-Ot*Hi,he=Ot*$n-st*as,me=st*Hi-lt*$n,Te=(k.x*$t+k.y*he+k.z*me)*ne;if(Te<0||Ht+Te>1)continue;let re=(ki*$t+Gi*he+Ms*me)*ne;re>0&&re<K&&(K=re,xt={q:be,t:Ye,u:Ht,v:Te,s:re})}}),!xt&&j&&at<j*j&&(xt=qt),!xt)return null;let zt=l[xt.q],St=b[xt.q],Ut=[0,1,2].map(Me=>zt.I[xt.t+Me]*3),ce=[1-xt.u-xt.v,xt.u,xt.v],Ee=Me=>bn(...[0,1,2].map(be=>Ut.reduce((Ce,Ge,Ye)=>Ce+Me[Ge+be]*ce[Ye],0))),Ke=bn(St[Ut[0]],St[Ut[0]+1],St[Ut[0]+2]),Xe=bn(St[Ut[1]],St[Ut[1]+1],St[Ut[1]+2]).sub(Ke).cross(bn(St[Ut[2]],St[Ut[2]+1],St[Ut[2]+2]).sub(Ke)).normalize();return Xe.dot(k)>0&&Xe.negate(),{p:Ee(St),n:Xe,b:Ee(zt.P),bn:Ee(zt.N).normalize(),ear:zt.kind==="ear"}}function Bt(O,k,j,K=0){let{b:xt,bn:at}=O,qt=Math.ceil(k/ee),zt=Math.floor(xt.x/ee),St=Math.floor(xt.y/ee),Ut=Math.floor(xt.z/ee),ce=It.cut,Ee=0,Ke=0,Xe=0,Me=0,be=0;for(let Ce=-qt;Ce<=qt;Ce++)for(let Ge=-qt;Ge<=qt;Ge++)for(let Ye=-qt;Ye<=qt;Ye++){let mn=ft.get(Kt(zt+Ce,St+Ge,Ut+Ye));if(mn)for(let Be of mn){let un=It.F[Be*12]-xt.x,Fn=It.F[Be*12+1]-xt.y,sn=It.F[Be*12+2]-xt.z;if(!(Math.sqrt(un*un+Fn*Fn+sn*sn)>k*(.82+.18*(Be*7919%97)/97))&&!(!O.ear&&It.NN[Be*4]*at.x+It.NN[Be*4+1]*at.y+It.NN[Be*4+2]*at.z<-20))if(K)ce[Be]<255&&(ce[Be]=Math.min(255,ce[Be]+K*255),Ee++);else{let $n=255*j*(.93+.14*(Be*104729%101)/101);ce[Be]>$n+1&&(Ke+=(ce[Be]-$n)/255,ce[Be]=$n,Ee++,Xe+=It.K[Be*8],Me+=It.K[Be*8+1],be+=It.K[Be*8+2])}}}return Ee&&nt(),{n:Ee,am:Ke,c:Ee?[Xe/Ee/255,Me/Ee/255,be/Ee/255].map(Ce=>Ce*Ce):null}}function Vt(O){let k=Math.abs(It.F[O*12]),j=It.F[O*12+1],K=It.F[O*12+2],xt=Nt[O];return xt===3?.24:xt===2?j>4.18&&j<4.4&&K>1.68&&k>.1&&k<.56?.34:K>1.95&&j<3.85?.2+.16*Dt(1.95,2.25,K):.22:xt===1?Ft(.42,.27,Dt(.35,1.62,j)):.22}function vt(O){let k=Math.abs(It.F[O*12]),j=It.F[O*12+1],K=It.F[O*12+2],xt=Nt[O];return xt===3?.26:xt===2?j>4.12&&j<4.4&&K>1.72&&k>.08&&k<.6?.42:K>1.95&&j<3.85?.34:.2:xt===1?Ft(.5,.26,Dt(.8,1.7,j)):.17}function Mt(O,k){let j=k?Vt:vt,K=0,xt=It.cut;for(let at=0;at<Gt;at++)if(It.F[at*12+2]<O){let qt=255*j(at)*(.93+.14*(at*104729%101)/101);xt[at]>qt+1&&(xt[at]=qt,K++)}return K&&nt(),K}function kt(O){let k=0,j=It.cut;for(let K=0;K<Gt;K++)j[K]<255&&(j[K]=Math.min(255,j[K]+O*255),k++);return k&&nt(),k}function se(){let O=[0,0,0,0],k=[0,0,0,0];for(let j=0;j<Gt;j+=5)k[Nt[j]]++,It.cut[j]<190&&O[Nt[j]]++;return O.map((j,K)=>j/Math.max(1,k[K]))}function G(O){for(let k=O;k<Gt;k++){let j=It.F[k*12],K=It.F[k*12+1],xt=It.F[k*12+2],at=Math.floor(j/ee),qt=Math.floor(K/ee),zt=Math.floor(xt/ee),St=1e9,Ut=-1;for(let ce=0;ce<2&&Ut<0;ce++)for(let Ee=-ce;Ee<=ce;Ee++)for(let Ke=-ce;Ke<=ce;Ke++)for(let Xe=-ce;Xe<=ce;Xe++){let Me=ft.get(Kt(at+Ee,qt+Ke,zt+Xe));if(Me)for(let be of Me){if(be>=O)break;let Ce=It.F[be*12]-j,Ge=It.F[be*12+1]-K,Ye=It.F[be*12+2]-xt,mn=Ce*Ce+Ge*Ge+Ye*Ye;mn<St&&(St=mn,Ut=be)}}Ut>=0&&(It.cut[k]=It.cut[Ut])}nt()}let yt={spreadCut:G,pose:At,pick:bt,trim:Bt,styleTo:Mt,growAll:kt,trimmed:se,cut:It.cut,cutDirty:nt,group:c,root:n,B:r,cur:ht,off:wt,skel:o,fur:y,furMat:x,skins:f,clothes:N,eyes:X,solve:z,strands:d,to(O,k,j){for(let K in zs){let xt=O[K]??zs[K];ht[K]=fn(ht[K],xt,k,j)}},snap(O){Object.assign(ht,zs,O)},outfit(O){x.uniforms.uOutfit.value=O,N.forEach((k,j)=>k.visible=j+1===O),ct.visible=O===3},world(O,k=bn()){return k.setFromMatrixPosition(r[O].matrixWorld)}};return yt.outfit(0),yt.solve(0,.016,{x:0,y:0}),yt}var bn,xm,_m,yE,M1,fr,zs,ns,ti,ih,vm=ei(()=>{gs();Bs();eh();sd();fm();rd();bn=(i=0,t=0,e=0)=>new q(i,t,e),xm=()=>new Dn,_m=bn(1,0,0),yE=bn(0,1,0),M1=bn(0,0,1),fr=(i,t)=>bn(i[0]-t[0],i[1]-t[1],i[2]-t[2]),zs={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},ns=i=>({...zs,...i}),ti={stand:zs,sit:ns({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:ns({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:ns({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:ns({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:ns({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:ns({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:ns({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:ns({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:ns({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:ns({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},ih={};for(let i of["L","R"])ih["F"+i]={u:"f"+i+"u",l:"f"+i+"l",p:"f"+i+"p",par:"chest",sole:[i==="L"?.52:-.52,0,.66],kn:-1},ih["H"+i]={u:"h"+i+"u",l:"h"+i+"l",p:"h"+i+"p",par:"hips",sole:[i==="L"?.52:-.52,0,-1.52],kn:1}});function vi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Eo.copy(t),Eo[n]=0,Eo.normalize();let c=.5*a/(a+o),h=1-Eo.angleTo(i)/l;return Math.sign(Eo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Eo,xs,ad=ei(()=>{gs();Eo=new q;xs=class i extends Cn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new q,c=new q,h=new q(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,y=new q,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/x)){case 0:y.set(1,0,0),f[v+0]=vi(y,c,"z","y",r,n),f[v+1]=1-vi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-vi(y,c,"z","y",r,n),f[v+1]=1-vi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-vi(y,c,"x","z",r,t),f[v+1]=vi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-vi(y,c,"x","z",r,t),f[v+1]=1-vi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-vi(y,c,"x","y",r,t),f[v+1]=1-vi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=vi(y,c,"x","y",r,t),f[v+1]=1-vi(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Mm(i){let t=[],e={col:t,gifts:[],items:[]},n=(D,Q,V,tt,it,pt={})=>{let mt=new Yt(D,Q);return mt.position.set(V,tt,it),mt.castShadow=pt.cast!==!1,mt.receiveShadow=!0,pt.ry&&(mt.rotation.y=pt.ry),(pt.p||i).add(mt),mt},s=(D,Q,V,tt,it,pt,mt,Rt={})=>n(Rt.r?new xs(D,Q,V,4,Rt.r):new Cn(D,Q,V),tt,it,pt,mt,Rt),r=li(128,128,D=>{let Q=D.createRadialGradient(64,64,6,64,64,64);Q.addColorStop(0,"rgba(0,0,0,.62)"),Q.addColorStop(.55,"rgba(0,0,0,.32)"),Q.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=Q,D.fillRect(0,0,128,128)}),a=(D,Q,V,tt,it=.7,pt=.02)=>{let mt=new Yt(new ke(V,tt),new Zn({map:r,transparent:!0,opacity:it,depthWrite:!1,color:1707270}));return mt.rotation.x=-Math.PI/2,mt.position.set(D,pt,Q),mt.renderOrder=1,i.add(mt),mt};e.blob=a;let o=(D,Q,V,tt,it)=>{let mt=Q/4,Rt=5;for(let z=0;z<4;z++)for(let It=0;It<4;It++)for(let Gt=0;Gt<Rt;Gt++){D.save(),D.translate(z*mt+mt/2,It*mt+mt/2),z+It&1&&D.rotate(Math.PI/2);let ee=-mt/2+Gt*mt/Rt,ft=tt(),Kt=it?70+tt()*25:0;D.fillStyle=it?`rgb(${Kt+70},${Kt+70},${Kt+70})`:`hsl(${26+ft*6},${56+tt()*12}%,${40+tt()*13}%)`,D.fillRect(-mt/2,ee,mt,mt/Rt),D.globalAlpha=it?.25:.16;for(let Nt=0;Nt<26;Nt++){D.strokeStyle=tt()<.6?"#4a2408":"#ffd79a",D.lineWidth=.6+tt()*1.6,D.beginPath();let Qt=ee+tt()*mt/Rt,L=(tt()-.5)*7;D.moveTo(-mt/2,Qt),D.bezierCurveTo(-mt/6,Qt+L,mt/6,Qt-L,mt/2,Qt+(tt()-.5)*4),D.save(),D.stroke(),D.restore()}D.globalAlpha=1,D.fillStyle=it?"#ddd":"rgba(50,22,6,.75)",D.fillRect(-mt/2,ee,mt,1.6),D.fillRect(-mt/2,-mt/2,1.6,mt),D.restore()}},l=li(1024,1024,(D,Q,V,tt)=>o(D,Q,V,tt,!1),[5.2,4]),c=od(li(512,512,(D,Q,V,tt)=>o(D,Q,V,tt,!0),[5.2,4])),h=n(new ke(Hs.x*2,Hs.z*2),Ze({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=li(512,512,(D,Q,V,tt)=>{D.fillStyle="#e6dbc9",D.fillRect(0,0,Q,V);for(let it=0;it<9e3;it++)D.fillStyle=`rgba(${tt()<.5?"255,250,240":"150,130,105"},.05)`,D.fillRect(tt()*Q,tt()*V,3,3)},[6,3]),d=Ze({map:u,roughness:.95}),f=Ze({color:16052198,roughness:.55}),x=26,y=(D,Q,V,tt)=>{let it=n(new ke(D,x),d,Q,x/2,V,{cast:!1});it.rotation.y=tt;let pt=new we;pt.position.set(Q,0,V),pt.rotation.y=tt,i.add(pt),s(D,1.5,.35,f,0,.75,.17,{p:pt,cast:!1}),s(D,.35,.25,f,0,8.6,.12,{p:pt,cast:!1});for(let mt=0;mt<D/5-1;mt++){let Rt=-D/2+5*(mt+.5)+D%5/2;s(3.9,.12,.12,f,Rt,7.6,.06,{p:pt,cast:!1}),s(3.9,.12,.12,f,Rt,2.4,.06,{p:pt,cast:!1}),s(.12,5.2,.12,f,Rt-1.95,5,.06,{p:pt,cast:!1}),s(.12,5.2,.12,f,Rt+1.95,5,.06,{p:pt,cast:!1})}return pt},p=[y(52,0,-20,0)],m=[y(40,26,0,-Math.PI/2)],v=[y(40,-26,0,Math.PI/2)],A=[y(52,0,20,Math.PI)];e.cut=D=>{let Q=(V,tt)=>V.forEach(it=>it.visible=tt);Q(p,D.z>-19.9),Q(A,D.z<19.9),Q(m,D.x<25.8),Q(v,D.x>-25.8)};let M=n(new ke(52,40),Ze({color:16183784,roughness:1}),0,x,0,{cast:!1});M.rotation.x=Math.PI/2;let C=li(512,512,(D,Q,V,tt)=>{let it=D.createLinearGradient(0,0,0,V);it.addColorStop(0,"#bfe3f7"),it.addColorStop(.5,"#f3f8f2"),it.addColorStop(.62,"#b9d3a0"),it.addColorStop(1,"#6f9a5a"),D.fillStyle=it,D.fillRect(0,0,Q,V);for(let Rt=0;Rt<130;Rt++)D.fillStyle=`hsla(${80+tt()*40},${22+tt()*20}%,${45+tt()*35}%,.55)`,D.beginPath(),D.arc(tt()*Q,V*(.52+.5*tt()),12+tt()*34,0,7),D.fill();for(let Rt=0;Rt<26;Rt++)D.fillStyle="rgba(255,255,230,.35)",D.beginPath(),D.arc(tt()*Q,V*(.35+.5*tt()),5+tt()*14,0,7),D.fill();let pt=document.createElement("canvas");pt.width=pt.height=22;let mt=pt.getContext("2d");mt.imageSmoothingQuality="high",mt.drawImage(D.canvas,0,0,22,22),D.imageSmoothingEnabled=!0,D.imageSmoothingQuality="high",D.drawImage(pt,0,0,Q,V)}),E=new we;E.position.set(25.9,14,2),E.rotation.y=-Math.PI/2,i.add(E),m.push(E),n(new ke(17,14),new Zn({map:C,color:new ie(1.7,1.65,1.55)}),0,0,.02,{p:E,cast:!1});for(let[D,Q,V,tt]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(V,tt,.6,f,D,Q,.2,{p:E,cast:!1});let g=Ze({color:15326411,roughness:1,side:Pe});for(let D of[-1,1]){let Q=new ke(5.6,21,60,1),V=Q.attributes.position;for(let tt=0;tt<V.count;tt++)V.setZ(tt,.9+.38*Math.sin(V.getX(tt)*6.2)+.15*Math.sin(V.getX(tt)*13));Q.computeVertexNormals(),n(Q,g,D*10.6,-2.8,.1,{p:E,cast:!1})}let _=n(new He(.16,.16,29,10),Ze({color:9071173,roughness:.5}),0,8.1,1,{p:E});_.rotation.z=Math.PI/2;let I=li(512,512,(D,Q,V,tt)=>{let it=D.createRadialGradient(Q*.45,V*.35,20,Q/2,V/2,Q*.75);it.addColorStop(0,"#7fcfc8"),it.addColorStop(1,"#43aaa3"),D.fillStyle=it,D.fillRect(0,0,Q,V)});{let D=[],Q=[],V=[];for(let Rt=0;Rt<=40;Rt++){let z=Rt/40,It=Math.min(1,Math.max(0,(z-.3)/.3))*Math.PI/2,Gt=4,ee,ft;z<.3?(ee=.03,ft=Ft(4.4,-3,z/.3)):z<.6?(ee=.03+Gt*(1-Math.cos(It)),ft=-3-Gt*Math.sin(It)):(ee=.03+Gt+(z-.6)/.4*13,ft=-7);for(let Kt of[-1,1])D.push(Kt*8.6,ee,ft),Q.push(Kt*.5+.5,z);if(Rt<40){let Kt=Rt*2;V.push(Kt,Kt+1,Kt+2,Kt+2,Kt+1,Kt+3)}}let pt=new Ue;pt.setAttribute("position",new fe(D,3)),pt.setAttribute("uv",new fe(Q,2)),pt.setIndex(V),pt.computeVertexNormals();let mt=n(pt,Ze({map:I,roughness:.95,side:Pe}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},p.push(mt)}let S=(D,Q)=>[li(512,512,(V,tt,it,pt)=>{V.fillStyle=D,V.fillRect(0,0,tt,it);for(let mt=0;mt<32;mt++)for(let Rt=0;Rt<32;Rt++){let z=Rt*16+(mt&1?8:0),It=mt*16+8,Gt=V.createRadialGradient(z,It,1,z,It,10);Gt.addColorStop(0,Q),Gt.addColorStop(1,"rgba(0,0,0,.10)"),V.fillStyle=Gt,V.beginPath(),V.arc(z,It,10,0,7),V.fill()}for(let mt=0;mt<16e3;mt++){V.strokeStyle=pt()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",V.beginPath();let Rt=pt()*tt,z=pt()*it;V.moveTo(Rt,z),V.lineTo(Rt+pt()*6-3,z+pt()*6-3),V.stroke()}},[3,2]),od(li(256,256,(V,tt,it)=>{V.fillStyle="#000",V.fillRect(0,0,tt,it);for(let pt=0;pt<16;pt++)for(let mt=0;mt<17;mt++){let Rt=mt*16+(pt&1?8:0),z=pt*16+8,It=V.createRadialGradient(Rt,z,1,Rt,z,9);It.addColorStop(0,"#fff"),It.addColorStop(1,"#000"),V.fillStyle=It,V.beginPath(),V.arc(Rt,z,9,0,7),V.fill()}},[6,4]))],U=(D,Q)=>{let V=tt=>(it,pt,mt,Rt)=>{it.fillStyle=tt?"#333":D,it.fillRect(0,0,pt,mt),it.lineCap="round";for(let z=0;z<15e3;z++){let It=Rt()*pt,Gt=Rt()*mt,ee=Math.sin(It*.02)*1.2+Math.cos(Gt*.023)*1.4+(Rt()-.5)*1.6,ft=7+Rt()*12,Kt=Rt();it.globalAlpha=.55,it.strokeStyle=tt?`rgb(${60+Kt*195|0},${60+Kt*195|0},${60+Kt*195|0})`:Kt<.45?"rgba(70,20,32,.55)":Kt<.8?D:Q,it.lineWidth=1.4+Rt()*1.6;for(let Nt of[-pt,0,pt])for(let Qt of[-mt,0,mt])It+Nt<-20||It+Nt>pt+20||Gt+Qt<-20||Gt+Qt>mt+20||(it.beginPath(),it.moveTo(It+Nt,Gt+Qt),it.quadraticCurveTo(It+Nt+Math.cos(ee)*ft*.6,Gt+Qt+Math.sin(ee)*ft*.6,It+Nt+Math.cos(ee+.5)*ft,Gt+Qt+Math.sin(ee+.5)*ft),it.stroke())}it.globalAlpha=1};return[li(512,512,V(!1),[3,2]),od(li(512,512,V(!0),[3,2]))]},X=(D,Q,V,tt,it,pt=0,mt=!1)=>{let[Rt,z]=(mt?U:S)(...it),It=s(D,.16,Q,Ze({map:Rt,bumpMap:z,bumpScale:mt?1.2:2,roughness:1,envMapIntensity:.4}),V,.08,tt,{r:.07,ry:pt});return a(V,tt,D*1.12,Q*1.14,.5,.015),It};X(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,X(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let H=Ze({color:3127728,roughness:.45,envMapIntensity:.7}),Z=new _n({color:14277858,roughness:.36,sheen:.25,sheenColor:new ie(1,1,1),side:Pe,envMapIntensity:1});e.satin=Z;let $=(D,Q,V,tt,it,pt=0,mt=!0)=>{let Rt=new we;Rt.position.set(D,pt,Q),Rt.rotation.y=it,i.add(Rt);let z={p:Rt};s(V,tt,V,H,0,tt/2,0,{...z,r:.04});let It=V*.17;s(V+.02,tt+.005,It,Z,0,tt/2,0,z),s(It,tt+.005,V+.02,Z,0,tt/2,0,z);let Gt=new we;Gt.position.y=tt,Rt.add(Gt);let ee=Math.min(.5,tt*.26);s(V+.1,ee,V+.1,H,0,-ee/2+.03,0,{p:Gt,r:.04}),s(V+.125,ee+.01,It,Z,0,-ee/2+.032,0,{p:Gt}),s(It,ee+.01,V+.125,Z,0,-ee/2+.032,0,{p:Gt});let ft=nh(V*.4,Z,6,3);ft.position.y=.05,Gt.add(ft);let Kt=nh(V*.34,Z,6,3);Kt.rotation.x=Math.PI/2,Kt.position.set(0,tt*.45,V/2+.03),Rt.add(Kt),pt<.3&&a(D,Q,V*1.7,V*1.7,.75,e.matY+.01);let Nt={g:Rt,lid:Gt,x:D,z:Q,s:V,h:tt,r:V*.68,open:!1,t:0,base:pt};return pt<.3&&t.push({x:D,z:Q,r:V*.66,h:tt+pt+.6}),mt&&e.gifts.push(Nt),Nt};$(-10.4,-13.2,3.3,3,-.28,.16),$(-10.6,-13.4,2,2,.2,3.16,!1),$(-17.6,-11.4,2.1,1.9,.32,.16),$(-18,-15,2.8,3.4,.5,.16),$(8.6,-15.6,2.2,1.8,.6,0);let et=li(1024,512,(D,Q,V,tt)=>{D.fillStyle="#d9ae78",D.fillRect(0,0,Q,V);for(let mt=0;mt<500;mt++)D.fillStyle="rgba(245,222,180,.13)",D.beginPath(),D.arc(tt()*Q,tt()*V,30*tt(),0,7),D.fill();let it=[],pt=0;for(;pt++<9e3&&it.length<430;){let mt=[tt()*Q,tt()*V,11+tt()*7];it.every(Rt=>Math.hypot(mt[0]-Rt[0],mt[1]-Rt[1])>mt[2]+Rt[2]+5)&&it.push(mt)}for(let[mt,Rt,z]of it){D.fillStyle="#a8692f",D.beginPath(),D.ellipse(mt,Rt,z*.75,z*.62,tt()*3,0,7),D.fill(),D.strokeStyle="#22140c",D.lineWidth=5.5,D.lineCap="round";let It=tt()*7;for(let Gt=0;Gt<3;Gt++){let ee=1+tt()*.7;D.beginPath(),D.arc(mt+tt()*2,Rt+tt()*2,z*.88,It,It+ee),D.stroke(),It+=ee+.5+tt()*.4}}},[3,1]),J=16,rt=-11.5,ot=new we;ot.position.set(J,0,rt),i.add(ot);let ut=Ze({map:et,roughness:.85}),Et=new Is(3.3,1.05,22,64);{let D=Et.attributes.position;for(let Q=0;Q<D.count;Q++){let V=D.getX(Q),tt=D.getY(Q),it=Math.atan2(tt,V),pt=1-.42*Math.exp(-((((it+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),mt=1+.03*Math.sin(it*9);D.setZ(Q,D.getZ(Q)*.95*mt*(D.getZ(Q)>0?pt:1))}Et.computeVertexNormals()}let _t=n(Et,ut,0,.82,0,{p:ot});_t.rotation.x=-Math.PI/2;let Pt=n(new Je(3.1,40,16),Ze({color:13482136,roughness:1}),0,.32,0,{p:ot});Pt.scale.y=.16,a(J,rt,12,12,.85),e.bed={x:J,z:rt,r:4.2,in:2.2};let T=li(256,256,(D,Q,V,tt)=>{D.fillStyle="#8f9aa3",D.fillRect(0,0,Q,V);for(let it=0;it<Q;it+=3)for(let pt=0;pt<V;pt+=3)D.fillStyle=`rgba(${tt()<.5?"255,255,255":"30,35,45"},${tt()*.16})`,D.fillRect(it,pt,3,2)},[4,2]),W=Ze({map:T,roughness:1,envMapIntensity:.4}),P=new we;P.position.set(1,0,-16.4),i.add(P),p.push(P),s(15,2.2,6,W,0,1.9,0,{p:P,r:.4}),s(15,5,1.9,W,0,4.6,-2.2,{p:P,r:.7});for(let D of[-1,1])s(1.9,3.9,6.2,W,D*7.4,2.7,0,{p:P,r:.7}),s(6.3,1.5,4.9,W,D*3.2,3.5,.5,{p:P,r:.55});s(3,3,1.1,Ze({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:P,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,ut,4.4,5.2,-.6,{p:P,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let N=Ze({color:11104575,roughness:.6}),ct=new we;ct.position.set(-24.3,0,6),ct.rotation.y=Math.PI/2,i.add(ct),v.push(ct);for(let D of[.3,4,7.7,11.4])s(11,.35,3,N,0,D,0,{p:ct});for(let D of[-5.4,5.4])s(.35,11.4,3,N,D,5.7,0,{p:ct});{let D=Qn(4),Q=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let V of[.5,4.2,7.9]){let tt=-5;for(;tt<3.3;)if(D()<.7){let it=.35+D()*.45,pt=2+D()*1;s(it,pt,2,Ze({color:Q[D()*7|0],roughness:.8}),tt+it/2,V+pt/2,.1,{p:ct}),tt+=it+.04}else s(1.6,1.5,1.6,Ze({color:Q[D()*7|0],roughness:.7}),tt+1.6/2+.2,V+.75,0,{p:ct,r:.12}),tt+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let D=new we;D.position.set(-22,0,16.2),i.add(D),n(new He(1.7,1.3,2.8,28),Ze({color:15789026,roughness:.5}),0,1.4,0,{p:D}),n(new He(1.55,1.55,.1,24),Ze({color:3811870,roughness:1}),0,2.72,0,{p:D});let Q=Ze({color:4158272,roughness:.5,side:Pe}),V=Qn(9);for(let tt=0;tt<26;tt++){let it=new ke(1.5,7+V()*4,4,12),pt=it.attributes.position,mt=it.parameters.height,Rt=.5+V()*1.1;for(let It=0;It<pt.count;It++){let Gt=pt.getY(It)/mt+.5,ee=pt.getX(It);pt.setXYZ(It,ee*Math.sin(Math.PI*Math.min(1,Gt*.93+.05))**.7,Gt*mt*Math.cos(Rt*Gt*.8),Gt*Gt*mt*.5*Rt+Math.abs(ee)*.25)}it.computeVertexNormals();let z=n(it,Q,0,2.6,0,{p:D});z.rotation.y=tt*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let ht=(D,Q,V,tt)=>{let it=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(mt=>new Lt(...mt)),pt=n(new nr(it,48),new _n({color:V,roughness:.25,clearcoat:.8,side:Pe}),D,.05,Q);return a(D,Q,4.6,4.6,.9),t.push({x:D,z:Q,r:1.05,h:1}),pt};ht(20.6,7.2,15311022),ht(20.6,11.4,6277055);let wt=n(new Ni(1.24,40),new _n({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});wt.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:wt,level:1},e.food={x:20.6,z:7.2,level:.55},X(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let Xt=new Jn(new Je(.13,7,5),Ze({color:10116910,roughness:.9}),260);Xt.castShadow=Xt.receiveShadow=!0,Xt.frustumCulled=!1,i.add(Xt),e.kib=Xt,e.frames=[-5.5,1,7.5].map((D,Q)=>{p.push(s(5,6,.3,Q===1?Ze({color:5753795,roughness:.5}):f,D,14.5,-19.8,{cast:!1}));let V=n(new ke(4.2,5.2),new Zn({color:16777215}),D,14.5,-19.62,{cast:!1});return p.push(V),V});let gt=(D,Q,V,tt,it,pt={})=>{Q.traverse(Rt=>{Rt.isMesh&&(Rt.castShadow=Rt.receiveShadow=!0)}),Q.position.set(V,pt.y0??it,tt),i.add(Q);let mt={name:D,o:Q,x:V,z:tt,y:pt.y0??it,r:it,vx:0,vz:0,vy:0,held:!1,sh:a(V,tt,it*3.2,it*3.2,.75,.17),...pt};return e.items.push(mt),mt},Tt=li(256,128,(D,Q,V)=>{D.fillStyle="#d9e24a",D.fillRect(0,0,Q,V);let tt=Qn(2);for(let it=0;it<9e3;it++){D.strokeStyle=`rgba(${tt()<.5?"255,255,190":"120,130,20"},.3)`,D.beginPath();let pt=tt()*Q,mt=tt()*V;D.moveTo(pt,mt),D.lineTo(pt+tt()*4-2,mt+tt()*4-2),D.stroke()}D.strokeStyle="#fbfbf2",D.lineWidth=5,D.beginPath();for(let it=0;it<=Q;it++)D.lineTo(it,V/2+Math.sin(it/Q*Math.PI*4)*30);D.stroke()});gt("\u6CE2\u6CE2",new Yt(new Je(.55,32,22),Ze({map:Tt,roughness:1})),4,6,.55,{roll:!0});{let D=new we,Q=Ze({color:15040402,roughness:.75}),V=new Fi;V.moveTo(0,-1.25),V.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),V.bezierCurveTo(.66,.7,.5,1.3,0,1.3),V.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),V.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let tt=new Yt(new $a(V,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),Q);tt.rotation.x=-Math.PI/2,D.add(tt);let it=new Yt(new Is(.52,.11,10,26,Math.PI),Ze({color:16117486,roughness:.7}));it.scale.set(1,.9,2.6),it.position.set(0,.12,-.35),D.add(it),D.rotation.y=.7,gt("\u62D6\u978B",D,-8,11,.5,{y0:.08})}{let D=new we,Q=Ze({color:15787212,roughness:.7}),V=new Yt(new Di(.17,1.1,8,16),Q);V.rotation.z=Math.PI/2,D.add(V);for(let tt of[-.65,.65])for(let it of[-.15,.15]){let pt=new Yt(new Je(.23,16,12),Q);pt.position.set(tt,0,it),D.add(pt)}gt("\u9AA8\u982D",D,10,13,.24)}{let D=new we,Q=[5753795,15986662,15044518];for(let V=0;V<3;V++){let tt=[];for(let it=0;it<=40;it++){let pt=it/40,mt=pt*22+V*2.09;tt.push(new q((pt-.5)*2.4,.12*Math.cos(mt),.12*Math.sin(mt)))}D.add(new Yt(new Ji(new Ui(tt),90,.105,7),Ze({color:Q[V],roughness:1})))}for(let V of[-.9,.9]){let tt=new Yt(new Je(.3,14,12),Ze({color:15986662,roughness:1}));tt.position.x=V,D.add(tt)}D.rotation.y=-.5,gt("\u7E69\u7D50",D,-3,1,.28,{y0:.42})}{let D=new we,Q=new Yt(new He(.85,.72,1.5,26,1,!0),Ze({color:16118508,roughness:.3,side:Pe}));D.add(Q);let V=new Yt(new Ni(.72,26),Q.material);V.rotation.x=Math.PI/2,V.position.y=-.75,D.add(V);let tt=new Yt(new Di(.17,2,6,12),Q.material);tt.rotation.z=Math.PI/2,tt.position.set(1.9,.4,0),D.add(tt),D.traverse(it=>{it.isMesh&&(it.castShadow=!0)}),D.visible=!1,i.add(D),e.scoop=D}return e}var li,Ze,od,Hs,Sm=ei(()=>{gs();ad();rd();Bs();li=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t,Qn(i+t+5));let r=new pi(s);return r.colorSpace=dn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=fi,r.repeat.set(n[0],n[1])),r},Ze=i=>new on(i),od=i=>(i.colorSpace=oi,i),Hs={x:26,z:20}});function bm(i){let t={x:999,z:999},e=new Jn(new Ue,pe({}),1);e.count=0,e.visible=!1;let n={root:i,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new we,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,d,f={})=>{let x=new Yt(l,c);return x.position.set(h,u,d),x.castShadow=f.cast!==!1,x.receiveShadow=!0,f.ry&&(x.rotation.y=f.ry),(f.p||i).add(x),x},r=(l,c,h,u,d,f,x,y={})=>s(y.r?new xs(l,c,h,4,y.r):new Cn(l,c,h),u,d,f,x,y),a=Nn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:n,add:s,box:r,blob:(l,c,h,u,d=.6,f=.02)=>{let x=new Yt(new ke(h,u),new Zn({map:a,transparent:!0,opacity:d,depthWrite:!1,color:1182728}));return x.rotation.x=-Math.PI/2,x.position.set(l,f,c),x.renderOrder=1,i.add(x),x}}}function Em(i){let{W:t,add:e,box:n,blob:s}=bm(i),r=-8.5,a=Qn(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=()=>0,t.floor=r,t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=Nn(512,512,(P,F,R,N)=>{for(let ct=0;ct<4;ct++)for(let ht=0;ht<4;ht++){let wt=ct+ht&1;P.fillStyle=wt?"#d9ded9":"#8fb7b1",P.fillRect(ct*128,ht*128,128,128);for(let Xt=0;Xt<160;Xt++)P.fillStyle=`rgba(${N()<.5?"255,255,255":"60,80,80"},.05)`,P.fillRect(ct*128+N()*124,ht*128+N()*124,4,3)}P.fillStyle="rgba(60,75,72,.5)";for(let ct=0;ct<4;ct++)P.fillRect(ct*128,0,2,R),P.fillRect(0,ct*128,F,2)},[4,3.2]),l=e(new ke(38,30),pe({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=Nn(512,512,(P,F,R,N)=>{P.fillStyle="#c4cdca",P.fillRect(0,0,F,R);for(let ct=0;ct<8;ct++)for(let ht=-1;ht<5;ht++){let wt=92+N()*3;P.fillStyle=`hsl(165,${9+N()*4}%,${wt}%)`,P.fillRect(ht*128+(ct&1?64:0)+2,ct*64+2,124,60),P.fillStyle="rgba(255,255,255,.5)",P.fillRect(ht*128+(ct&1?64:0)+5,ct*64+5,118,3)}},[5,3]),h=pe({map:c,roughness:.22,envMapIntensity:.6}),u=pe({color:15983580,roughness:.95}),d=pe({color:16184300,roughness:.5}),f=24,x=[[],[],[],[]],y=(P,F,R,N,ct)=>{let ht=new we;ht.position.set(F,r,R),ht.rotation.y=N,i.add(ht),x[ct].push(ht);let wt=e(new ke(P,13),h,0,6.5,0,{p:ht,cast:!1}),Xt=e(new ke(P,f-13),u,0,13+(f-13)/2,0,{p:ht,cast:!1});return n(P,.35,.4,d,0,13,.15,{p:ht,cast:!1}),n(P,1,.3,d,0,.5,.12,{p:ht,cast:!1}),ht},p=y(38,0,-15,0,0),m=y(30,19,0,-Math.PI/2,1),v=y(38,0,15,Math.PI,2),A=y(30,-19,0,Math.PI/2,3),M=e(new ke(38,30),pe({color:16316144,roughness:1}),0,r+f,0,{cast:!1});M.rotation.x=Math.PI/2,t.cut=P=>{let F=(R,N)=>x[R].forEach(ct=>ct.visible=N);F(0,P.z>-14.8),F(1,P.x<18.8),F(2,P.z<14.8),F(3,P.x>-18.8),M.visible=P.y<r+f-.2};let C=Nn(256,256,(P,F,R)=>{let N=P.createLinearGradient(0,0,0,R);N.addColorStop(0,"#cfe9f6"),N.addColorStop(.7,"#f6faf6"),N.addColorStop(1,"#cfe0c4"),P.fillStyle=N,P.fillRect(0,0,F,R)});e(new ke(13,11),new Zn({map:C,color:new ie(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[P,F,R,N]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])n(R,N,.5,d,P,F,.2,{p:m,cast:!1});let E=Nn(256,256,(P,F,R)=>{let N=P.createLinearGradient(0,0,F,R);N.addColorStop(0,"#dfeceb"),N.addColorStop(.45,"#b9cfcd"),N.addColorStop(.5,"#eef6f5"),N.addColorStop(1,"#a9c2c0"),P.fillStyle=N,P.fillRect(0,0,F,R)});n(10.6,9.6,.4,pe({color:15047334,roughness:.5}),-9,14.2,.2,{p,r:.15,cast:!1}),e(new ke(9.8,8.8),pe({map:E,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p,cast:!1});let g=pe({color:13146726,roughness:.6}),_=[15047334,7588033,15784360,16118250,10469274,13215695],I=[16118250,9424327,15775680];for(let P of[11.2,15.4]){n(15,.4,2.6,g,8.6,P,1.4,{p});let F=1.8;for(;F<15.2;)if(a()<.36&&F<13){let R=pe({color:I[a()*3|0],roughness:1});for(let N=0;N<3;N++){let ct=e(new He(.62,.62,2,20),R,F+.7+(N===2?.65:N*1.3),P+.82+(N===2?1.1:0),1.4,{p});ct.rotation.x=Math.PI/2}F+=2.9}else{let R=1.5+a()*1.1,N=.38+a()*.14,ct=_[a()*6|0];e(new He(N,N,R,18),pe({color:ct,roughness:.35}),F+N,P+.2+R/2,1.4,{p}),e(new He(N*.4,N*.5,.42,12),d,F+N,P+.4+R,1.4,{p}),e(new He(N*1.01,N*1.01,R*.45,18),d,F+N,P+.2+R*.48,1.4,{p}),F+=N*2+.35}}n(16,6.4,4.4,pe({color:9356735,roughness:.6}),8.4,3.2,2.4,{p,r:.12}),n(16.5,.45,4.8,d,8.4,6.6,2.5,{p,r:.1});for(let P=0;P<4;P++)n(3.6,5.2,.12,pe({color:10671053,roughness:.55}),2.4+P*4,3.1,4.65,{p,r:.05}),n(1,.14,.2,g,2.4+P*4,5.1,4.8,{p});let S=Nn(256,256,P=>{P.fillStyle="#fbf6ee",P.fillRect(0,0,256,256),P.fillStyle="#d8808f",P.beginPath(),P.ellipse(128,158,46,38,0,0,7),P.fill();for(let[F,R]of[[66,108],[104,74],[152,74],[190,108]])P.beginPath(),P.ellipse(F,R,19,26,(F-128)*.006,0,7),P.fill()});for(let[P,F]of[[-6,A],[6,A],[0,v]])n(5,5,.3,g,P,15.5,.15,{p:F,cast:!1}),e(new ke(4.3,4.3),pe({map:S,roughness:.9}),P,15.5,.32,{p:F,cast:!1});let U=pe({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),X=Nn(256,256,(P,F,R)=>{P.fillStyle="#34383a",P.fillRect(0,0,F,R);for(let N=0;N<16;N++)for(let ct=0;ct<16;ct++)P.fillStyle=N+ct&1?"#3f4446":"#2c3032",P.beginPath(),P.arc(N*16+8,ct*16+8,5,0,7),P.fill()},[7,5]);n(9.7,.5,6.9,U,0,-.36,0,{r:.18}),n(9.4,.16,6.6,pe({map:X,bumpMap:X,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new He(.7,.85,7,24),U,0,-4.2,0),e(new He(3.2,3.5,.5,40),pe({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new He(.13,.13,8.4,14),U,-4.35,4,-2.9);{let P=e(new He(.11,.11,3,14),U,-2.95,8.15,-2.9);P.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let H=new we;H.position.set(9.5,r,-3.5),H.rotation.y=-.35,i.add(H);for(let P of[2.2,5,7.6])n(4.6,.2,3.2,d,0,P,0,{p:H,r:.08});for(let P of[-2.1,2.1])for(let F of[-1.4,1.4])e(new He(.09,.09,7.4,10),U,P,3.9,F,{p:H});for(let P=0;P<5;P++)e(new He(.32,.32,1.4,16),pe({color:_[P],roughness:.35}),-1.7+P*.85,8.4,-.7,{p:H});n(1.8,.12,.5,pe({color:15047334,roughness:.5}),-.6,7.8,.8,{p:H,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let Z=Nn(64,64,(P,F,R,N)=>{P.lineCap="round";for(let ct=0;ct<34;ct++){let ht=170+N()*85|0;P.strokeStyle=`rgb(${ht},${ht},${ht})`,P.lineWidth=1.5+N();let wt=16+N()*32,Xt=(N()-.5)*26;P.beginPath(),P.moveTo(6+N()*10,wt),P.quadraticCurveTo(32,wt+Xt,48+N()*12,wt+Xt*.3),P.stroke()}}),$=700,et=new Jn(new ke(.27,.27),pe({map:Z,alphaTest:.4,side:Pe,roughness:1}),$);et.frustumCulled=!1,et.receiveShadow=!0,et.count=$;let J=Array.from({length:$},()=>null),rt=new xe,ot=new Dn,ut=new Hn,Et=new xe().makeScale(0,0,0),_t=new ie;for(let P=0;P<$;P++)et.setMatrixAt(P,Et),et.setColorAt(P,_t);i.add(et);let Pt=0;t.shed=(P,F,R)=>{let N=Pt++%$;J[N]={p:P.clone(),v:_s(F.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,F.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},et.setColorAt(N,_t.setRGB(R[0]*.62,R[1]*.6,R[2]*.57)),et.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let P=0;P<$;P++)J[P]=null,et.setMatrixAt(P,Et);et.instanceMatrix.needsUpdate=!0},t.litter=()=>J.reduce((P,F)=>P+(F?1:0),0),t.update=P=>{let F=!1;for(let R=0;R<$;R++){let N=J[R];if(!N||!N.on)continue;F=!0,N.v.y-=16*P,N.v.multiplyScalar(Math.exp(-2.6*P)),N.p.addScaledVector(N.v,P),N.a+=P*4,N.b+=P*3;let ct=Math.abs(N.p.x)<t.table.x&&Math.abs(N.p.z)<t.table.z&&N.p.y>-.4?.035:r+.04;N.p.y<ct&&(N.p.y=ct+R%9*.004,N.a=-Math.PI/2,N.on=!1),rt.compose(N.p,ot.setFromEuler(ut.set(N.a,N.on?N.b:0,N.b)),_s(N.s,N.s,N.s)),et.setMatrixAt(R,rt)}F&&(et.instanceMatrix.needsUpdate=!0)};let T={},W=()=>{let P=new we;return P.visible=!1,i.add(P),P};{let P=W();for(let F of[1,-1]){let R=new we,N=new Yt(new Ps(.075,1.5,4),U);N.scale.z=.4,N.position.y=-.1,N.rotation.x=Math.PI,R.add(N);let ct=new Yt(new He(.05,.05,.9,8),U);ct.position.set(F*.12,1,0),ct.rotation.z=-F*.25,R.add(ct);let ht=new Yt(new Is(.24,.06,10,24),pe({color:15044512,roughness:.4}));ht.position.set(F*.34,1.62,0),R.add(ht),P.add(R),P["h"+F]=R}T.cut=P}for(let[P,F]of[["clip",5750197],["shave",15044512]]){let R=W(),N=new Yt(new xs(.62,2.1,.5,5,.2),pe({color:F,roughness:.35}));N.position.y=1.35,R.add(N);let ct=new Yt(new xs(.7,.34,.34,3,.06),U);ct.position.y=.24,R.add(ct);for(let wt=0;wt<9;wt++){let Xt=new Yt(new Cn(.035,.2,.1),U);Xt.position.set(-.28+wt*.07,.05,0),R.add(Xt)}let ht=new Yt(new Cn(.16,.4,.06),d);ht.position.set(0,1.6,.25),R.add(ht),T[P]=R}{let P=W(),F=pe({color:13146726,roughness:.5}),R=new Yt(new xs(1.1,.18,.6,4,.08),F);R.position.y=.32,P.add(R);let N=new Yt(new Di(.12,1.3,6,12),F);N.position.set(1.2,.36,0),N.rotation.z=Math.PI/2,P.add(N);let ct=new He(.012,.012,.26,5);for(let ht=0;ht<9;ht++)for(let wt=0;wt<4;wt++){let Xt=new Yt(ct,U);Xt.position.set(-.44+ht*.11,.12,-.2+wt*.13),P.add(Xt)}T.grow=P}for(let P in T)T[P].traverse(F=>{F.isMesh&&(F.castShadow=!0)});return t.tools=T,t}function wm(i){let{W:t,add:e,box:n,blob:s}=bm(i),r=Qn(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=T=>.26*oe((T-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=Nn(1024,512,(T,W,P,F)=>{let R=T.createLinearGradient(0,0,0,P);R.addColorStop(0,"#5f9fd0"),R.addColorStop(.32,"#9cc8e4"),R.addColorStop(.49,"#dcebf0"),R.addColorStop(1,"#dcebf0"),T.fillStyle=R,T.fillRect(0,0,W,P);for(let N=0;N<26;N++){let ct=F()*W,ht=P*(.14+F()*.28),wt=30+F()*70;for(let Xt=0;Xt<26;Xt++){let gt=ct+(F()-.5)*wt*3,Tt=ht+(F()-.6)*wt*.5,D=wt*(.15+F()*.4),Q=T.createRadialGradient(gt,Tt,0,gt,Tt,D);Q.addColorStop(0,"rgba(255,255,255,.16)"),Q.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=Q;for(let V of[-W,0,W])T.save(),T.translate(V,0),T.fillRect(gt-D,Tt-D,D*2,D*2),T.restore()}}}),o=new Yt(new Je(420,40,24),new Zn({map:a,side:yn,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,i.add(o),t.sky=o;let l=Nn(512,512,(T,W,P,F)=>{T.fillStyle="#808080",T.fillRect(0,0,W,P);for(let R=0;R<1500;R++){let N=F()*W,ct=F()*P,ht=12+F()*40,wt=F()<.5?255:0;T.strokeStyle=`rgba(${wt},${wt},${wt},.10)`,T.lineWidth=1+F()*3;for(let Xt of[-W,0,W])T.beginPath(),T.moveTo(N+Xt,ct),T.quadraticCurveTo(N+Xt+ht/2,ct-3-F()*4,N+Xt+ht,ct),T.stroke()}},[46,46],!0),c=e(new ke(700,900),pe({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[T,W,P,F,R]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let N=new Je(1,40,18,0,wo,0,Math.PI/2),ct=N.attributes.position;for(let wt=0;wt<ct.count;wt++){let Xt=ct.getX(wt),gt=ct.getZ(wt),Tt=ct.getY(wt);ct.setY(wt,Tt*(.55+.75*es(Xt*2.6+T,3,gt*2.6)))}N.computeVertexNormals(),e(N,pe({color:R,roughness:1,envMapIntensity:.3}),T,-17,W,{cast:!1}).scale.set(P*.55,F,P)}let h=T=>(W,P,F,R)=>{W.fillStyle=T?"#777":"#77797c",W.fillRect(0,0,P,F);for(let N=0;N<60;N++){let ct=R()*P,ht=R()*F,wt=40+R()*120,Xt=W.createRadialGradient(ct,ht,0,ct,ht,wt);Xt.addColorStop(0,R()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),Xt.addColorStop(1,"rgba(0,0,0,0)"),W.fillStyle=Xt;for(let gt of[-P,0,P])for(let Tt of[-F,0,F])W.save(),W.translate(gt,Tt),W.fillRect(ct-wt,ht-wt,wt*2,wt*2),W.restore()}for(let N=0;N<52e3;N++){let ct=T?R()*255|0:40+R()*150|0;W.fillStyle=`rgba(${ct},${ct},${ct+3},${T?.5:.42})`;let ht=1+R()*2.2;W.fillRect(R()*P,R()*F,ht,ht)}},u=e(new ke(16,280),pe({map:Nn(1024,1024,h(!1),[1.6,28]),bumpMap:Nn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let d=pe({color:13214268,roughness:.9});for(let T of[-6.9,-6.5,6.9,6.5]){let W=e(new ke(.16,280),d,T,.012,0,{cast:!1});W.rotation.x=-Math.PI/2}let f=new Zn({color:2763565,transparent:!0,opacity:.5});for(let T=0;T<9;T++){let W=[],P=-6+r()*12,F=-55+T*13;for(let N=0;N<9;N++)W.push(_s(P,.013,F)),P+=(r()-.5)*1.5,F+=r()*1.3;let R=new Yt(new Ji(new Ui(W),40,.022,3),f);R.scale.y=.1,R.position.y=.012,i.add(R)}let x=Nn(256,256,(T,W,P,F)=>{T.fillStyle="#b5b3ab",T.fillRect(0,0,W,P);for(let R=0;R<9e3;R++){let N=90+F()*150|0;T.fillStyle=`rgba(${N},${N},${N-6},.16)`,T.fillRect(F()*W,F()*P,2,2)}for(let R=0;R<14;R++)T.fillStyle="rgba(60,66,52,.07)",T.fillRect(F()*W,0,6+F()*20,P)},[40,1]),y=pe({map:x,roughness:.95});n(.5,.3,280,y,7.95,.13,0),n(2,.3,280,y,-9.6,.13,0);let p=Nn(512,512,(T,W,P,F)=>{T.fillStyle="#5f7a3c",T.fillRect(0,0,W,P);for(let R=0;R<14e3;R++){let N=F()*W,ct=F()*P,ht=5+F()*12,wt=F()*7;T.strokeStyle=`hsla(${70+F()*34},${28+F()*28}%,${20+F()*32}%,.55)`,T.lineWidth=1+F(),T.beginPath(),T.moveTo(N,ct),T.lineTo(N+Math.cos(wt)*ht,ct+Math.sin(wt)*ht),T.stroke()}},[2,56]),m=pe({map:p,roughness:1,envMapIntensity:.3}),v=e(new ke(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let A=Nn(512,256,(T,W,P,F)=>{T.fillStyle="#6d6a62",T.fillRect(0,0,W,P);for(let R=0;R<5;R++){let N=-F()*50;for(;N<W;){let ct=44+F()*56,ht=52+F()*20;T.fillStyle=`hsl(${36+F()*18},${6+F()*7}%,${ht}%)`,T.beginPath(),T.roundRect(N+2,R*51+2,ct-4,47,9),T.fill(),T.fillStyle="rgba(255,255,255,.10)",T.fillRect(N+6,R*51+5,ct-12,4),N+=ct}}for(let R=0;R<5e3;R++)T.fillStyle=`rgba(${F()<.5?"40,44,34":"230,228,215"},.10)`,T.fillRect(F()*W,F()*P,3,3)},[28,1]);n(.9,2.7,280,pe({map:A,bumpMap:A,bumpScale:3,roughness:1}),14.4,1.5,0);{let T=new ke(80,280,40,90),W=T.attributes.position;for(let R=0;R<W.count;R++){let N=W.getX(R)+40,ct=W.getY(R);W.setZ(R,Math.pow(N,.92)*.62+(es(N*.09,1,ct*.06)-.5)*9*oe(N/10)+(es(N*.4,5,ct*.4)-.5)*1.4)}T.computeVertexNormals();let P=p.clone();P.repeat.set(12,42);let F=e(T,pe({map:P,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});F.rotation.x=-Math.PI/2}{let T=e(new ke(26,280),m,-21,-7.6,0,{cast:!1});T.rotation.set(-Math.PI/2,-.68,0,"YXZ"),T.rotation.order="ZYX",T.rotation.set(-Math.PI/2,-.68,0)}{let W=new Jn(new Cn(.26,2.5,.42),pe({roughness:.7}),290),P=new xe,F=new ie;for(let N=0;N<290;N++)P.makeTranslation(-10,1.5,-138+N*.95),W.setMatrixAt(N,P),W.setColorAt(N,F.setHex(N&1?2500650:15855592));W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,i.add(W);let R=pe({color:15329247,roughness:.75});n(.42,.34,280,R,-10,2.85,0),n(.34,.22,280,R,-10,.55,0)}let M=Nn(256,256,(T,W,P,F)=>{for(let R=0;R<105;R++){let N=F()*7,ct=Math.sqrt(F())*96,ht=128+Math.cos(N)*ct,wt=128+Math.sin(N)*ct;T.save(),T.translate(ht,wt),T.rotate(F()*7),T.fillStyle=`hsl(${78+F()*34},${30+F()*26}%,${20+F()*32}%)`,T.beginPath(),T.moveTo(-17,0),T.quadraticCurveTo(0,-10,17,0),T.quadraticCurveTo(0,10,-17,0),T.fill(),T.strokeStyle="rgba(225,235,180,.35)",T.lineWidth=1,T.beginPath(),T.moveTo(-15,0),T.lineTo(15,0),T.stroke(),T.restore()}}),C=[],E=[],g=(T,W,P,F)=>{let R=T>14?3+(T-14.8)*.55:.26,N=e(new He(.22*F,.42*F,P,10),pe({color:6968386,roughness:1}),T,R+P/2,W);N.rotation.z=(r()-.5)*.1;for(let ct=0;ct<4;ct++)C.push([T+(r()-.5)*3.4*F,R+P+(r()-.2)*2*F,W+(r()-.5)*3.4*F,2.7*F,2.1*F,2.7*F,64]);T<14&&(t.col.push({x:T,z:W,r:.5*F,h:R+P}),t.sniff.push({x:T,z:W,r:.5*F,n:"\u5927\u6A39"}),s(T,W,5*F,5*F,.5,.29))};g(11.6,-30,7,1.1),g(11.4,2.5,6.5,1),g(11.8,44,7.4,1.15);for(let T=0;T<20;T++)g(20+r()*26,-120+T*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let T=-134;T<136;T+=5.2)C.push([15.8+r()*2,3.4+r()*.8,T+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let T=-130;T<130;T+=7.5)C.push([-13.6-r()*2,-1.7,T+r()*3,2.2,1.5+r()*.6,3,30]);for(let T of[1,-1])for(let W=0;W<7;W++)C.push([-7+W*3.1,1.3,T*(66+r()*2),2.4,2.2+r(),2,40]);{let T=C.reduce((N,ct)=>N+ct[6],0),W=new Jn(new ke(2,2),pe({map:M,alphaTest:.45,side:Pe,roughness:.9,envMapIntensity:.35}),T),P=new ln,F=new ie,R=0;for(let[N,ct,ht,wt,Xt,gt,Tt]of C)for(let D=0;D<Tt;D++){let Q=r()*2-1,V=r()*wo,tt=Math.sqrt(1-Q*Q),it=_s(tt*Math.cos(V),Q,tt*Math.sin(V)),pt=.72+.3*r();P.position.set(N+it.x*wt*pt,ct+it.y*Xt*pt,ht+it.z*gt*pt),P.lookAt(P.position.x+it.x+(r()-.5)*.9,P.position.y+it.y+.35+(r()-.5)*.9,P.position.z+it.z+(r()-.5)*.9),P.rotateZ(r()*7),P.scale.setScalar(.75+r()*.55),P.updateMatrix(),W.setMatrixAt(R,P.matrix);let mt=.62+.38*(Q*.5+.5)+r()*.16;W.setColorAt(R++,F.setRGB(mt*(.94+r()*.14),mt,mt*.9))}W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,i.add(W)}{let T=new Ue;T.setAttribute("position",new fe([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),T.setAttribute("normal",new fe([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),T.setIndex([0,1,2,1,3,2,2,3,4]);let W=7e3,P=new Jn(T,pe({side:Pe,roughness:.9,envMapIntensity:.3}),W),F=new ln,R=new ie;for(let N=0;N<W;N++){let ct=N%7===0;F.position.set(ct?-10.75-r()*.9:8.35+r()*5.5,ct?-.15:.24,-62+r()*124),F.rotation.set(0,r()*7,(r()-.5)*.4),F.scale.set(1,.28+r()*r()*.75,1),F.updateMatrix(),P.setMatrixAt(N,F.matrix),R.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),P.setColorAt(N,R)}P.receiveShadow=!0,P.frustumCulled=!1,i.add(P)}{let T=new Ni(.16,6);T.scale(1,.55,1);let W=new Jn(T,pe({side:Pe,roughness:1}),240),P=new ln,F=new ie;for(let R=0;R<240;R++)P.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),P.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),P.scale.setScalar(.6+r()*.9),P.updateMatrix(),W.setMatrixAt(R,P.matrix),W.setColorAt(R,F.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,i.add(W)}let _=pe({color:10134438,roughness:.45,metalness:.6});for(let T of[-46,-22,16,34,52]){e(new He(.16,.24,17,14),_,8.9,8.6,T);let W=e(new He(.1,.12,3.6,10),_,7.3,17,T);W.rotation.z=Math.PI/2-.12,n(1.3,.22,.5,pe({color:15263970,roughness:.4}),5.4,17.2,T,{r:.08}),e(new He(.42,.46,1.5,14),_,8.9,1,T),t.col.push({x:8.9,z:T,r:.5,h:17}),t.sniff.push({x:8.9,z:T,r:.5,n:"\u71C8\u67F1"}),s(8.9,T,2.4,2.4,.6,.29)}{let T=pe({color:12069162,roughness:.45}),W=new we;W.position.set(9,.26,-10),i.add(W),e(new He(.55,.62,1.9,20),T,0,.95,0,{p:W}),e(new Je(.56,20,12,0,wo,0,Math.PI/2),T,0,1.9,0,{p:W}),e(new He(.75,.75,.2,20),T,0,.1,0,{p:W});for(let P of[-1,1]){let F=e(new He(.24,.24,.4,14),T,P*.65,1.35,0,{p:W});F.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let T=pe({color:9396024,roughness:.7}),W=pe({color:3488059,roughness:.5,metalness:.4}),P=new we;P.position.set(11.4,.26,-19),P.rotation.y=-Math.PI/2,i.add(P);for(let F=0;F<4;F++)n(6.4,.16,.46,T,0,1.75,-.75+F*.54,{p:P,r:.04});for(let F=0;F<3;F++){let R=n(6.4,.46,.14,T,0,2.35+F*.58,-1.05-F*.12,{p:P,r:.04});R.rotation.x=-.2}for(let F of[-2.7,2.7])n(.2,1.7,.2,W,F,.85,.8,{p:P}),n(.2,3.6,.2,W,F,1.8,-1.05,{p:P}).rotation.x=-.1,n(.2,.16,2,W,F,1.62,-.1,{p:P});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let T of[1,-1])for(let W=0;W<5;W++){let P=pe({color:W&1?15789798:14246188,roughness:.6});n(3,2.4,1,P,-6.4+W*3.2,1.2,T*58.5,{r:.25})}{let T=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(P=>new Lt(...P));e(new nr(T,40),new _n({color:15044512,roughness:.3,clearcoat:.6,side:Pe}),4.8,.02,10);let W=e(new Ni(1.24,36),new _n({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});W.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[T,W,P]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let F=new Fi,R=r()*9;for(let ct=0;ct<=40;ct++){let ht=ct/40*wo,wt=P*(1+.16*Math.sin(ht*3+R)+.1*Math.sin(ht*5+R*2));ct?F.lineTo(Math.cos(ht)*wt*1.25,Math.sin(ht)*wt):F.moveTo(Math.cos(ht)*wt*1.25,Math.sin(ht)*wt)}let N=e(new ir(F,24),new _n({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),T,.016,W,{cast:!1});N.rotation.x=-Math.PI/2,t.puddles.push({x:T,z:W,r:P*1.05})}let I=pe({color:6112048,roughness:1});for(let[T,W]of[[10.9,-39],[10.6,25],[11,10]]){let P=new Je(1,26,12,0,wo,0,Math.PI/2),F=P.attributes.position;for(let N=0;N<F.count;N++){let ct=.8+.4*es(F.getX(N)*4+T,F.getY(N)*4,F.getZ(N)*4+W);F.setXYZ(N,F.getX(N)*ct,F.getY(N)*ct,F.getZ(N)*ct)}P.computeVertexNormals();let R=e(P,I,T,.24,W);R.scale.set(1.15,.34,1.15),t.mounds.push({x:T,z:W,o:R,done:!1})}let S=(T,W,P,F,R,N={})=>{W.traverse(ct=>{ct.isMesh&&(ct.castShadow=ct.receiveShadow=!0)}),i.add(W),t.items.push({name:T,o:W,x:P,z:F,y:N.y0??R,r:R,vx:0,vz:0,vy:0,held:!1,sh:s(P,F,R*3.2,R*3.2,.7,.03),...N})},U=Nn(256,128,(T,W,P,F)=>{T.fillStyle="#d9e24a",T.fillRect(0,0,W,P);for(let R=0;R<9e3;R++){T.strokeStyle=`rgba(${F()<.5?"255,255,190":"120,130,20"},.3)`,T.beginPath();let N=F()*W,ct=F()*P;T.moveTo(N,ct),T.lineTo(N+F()*4-2,ct+F()*4-2),T.stroke()}T.strokeStyle="#fbfbf2",T.lineWidth=5,T.beginPath();for(let R=0;R<=W;R++)T.lineTo(R,P/2+Math.sin(R/W*Math.PI*4)*30);T.stroke()});S("\u6CE2\u6CE2",new Yt(new Je(.55,30,20),pe({map:U,roughness:1})),2.5,-3,.55,{roll:!0});{let T=new we,W=pe({color:8018750,roughness:1}),P=new Yt(new Ji(new Ui([_s(-1.5,0,0),_s(-.5,.08,.1),_s(.5,-.02,-.05),_s(1.5,.1,.12)]),24,.11,7),W);T.add(P);let F=new Yt(new He(.04,.07,.7,6),W);F.position.set(.6,.22,.2),F.rotation.set(.7,0,-.5),T.add(F),S("\u6A39\u679D",T,-5.2,-24,.3,{y0:.12})}let X=pe({color:8226708,roughness:.75}),H=new _n({color:4942438,roughness:.4,sheen:1,sheenColor:new ie(.4,.2,.5)}),Z=pe({color:10134704,roughness:.8,side:Pe}),$=pe({color:3883080,roughness:.8,side:Pe}),et=pe({color:13068378,roughness:.7}),J=pe({color:14186794,roughness:.3}),rt=new Fi;rt.moveTo(0,.3),rt.quadraticCurveTo(.6,.42,1.25,.05),rt.quadraticCurveTo(.9,-.2,.5,-.34),rt.quadraticCurveTo(.2,-.4,0,-.36);let ot=new ir(rt,10);ot.rotateX(-Math.PI/2);let ut=[],Et=(T,W,P)=>{let F=new we,R=new Yt(new Je(.42,20,14),X);R.scale.set(.78,.82,1.35),R.position.y=.62,R.rotation.x=-.18,F.add(R);let N=new we;N.position.set(0,.86,.42);let ct=new Yt(new Di(.17,.26,6,12),H);ct.position.y=.1,ct.rotation.x=.25,N.add(ct);let ht=new Yt(new Je(.17,16,12),X);ht.position.set(0,.38,.08),N.add(ht);let wt=new Yt(new Ps(.045,.2,8),$);wt.rotation.x=Math.PI/2,wt.position.set(0,.36,.31),N.add(wt);for(let Tt of[1,-1]){let D=new Yt(new Je(.03,8,6),J);D.position.set(Tt*.14,.41,.15),N.add(D)}F.add(N);let Xt=new Yt(new Cn(.4,.05,.62),$);Xt.position.set(0,.55,-.72),Xt.rotation.x=.12,F.add(Xt);let gt=[];for(let Tt of[1,-1]){let D=new we;D.position.set(Tt*.26,.78,.05);let Q=new Yt(ot,Z);Q.scale.x=Tt,D.add(Q),F.add(D),gt.push(D);let V=new Yt(new Je(.36,14,10),Z);V.scale.set(.28,.62,1.25),V.position.set(Tt*.29,.66,-.08),F.add(V),(gt.fold||(gt.fold=[])).push(V);let tt=new Yt(new He(.03,.03,.34,6),et);tt.position.set(Tt*.12,.17,.05),F.add(tt)}F.traverse(Tt=>{Tt.isMesh&&(Tt.castShadow=!0)}),F.scale.setScalar(.92),i.add(F),ut.push({g:F,h:N,ws:gt,f:P,x:T,z:W,y:0,a:r()*7,t:r()*3,m:0,v:_s()})};[[1,-8],[-4,14],[2,-44]].forEach(([T,W],P)=>{for(let F=0;F<6;F++)Et(T+(r()-.5)*5,W+(r()-.5)*5,P)}),t.scare=(T,W,P,F)=>{let R=new Set;for(let N of ut)N.m===0&&Math.hypot(N.x-T,N.z-W)<P&&R.add(N.f);if(R.size){for(let N of ut)if(R.has(N.f)&&N.m===0){N.m=1,N.t=-Math.random()*.25;let ct=Math.atan2(N.x-T,N.z-W)+(Math.random()-.5)*.9;N.v.set(Math.sin(ct)*8,8+Math.random()*3,Math.cos(ct)*8)}F&&F()}};let _t=[];for(let T=0;T<4;T++){let W=new we,P=new Fi;P.moveTo(0,0),P.bezierCurveTo(.1,.35,.42,.38,.4,.12),P.bezierCurveTo(.38,0,.2,-.02,.24,-.12),P.bezierCurveTo(.22,-.3,.04,-.22,0,0);let F=pe({color:[15913034,16777215,15766090,9422054][T],side:Pe,roughness:.8}),R=new ir(P,8);R.rotateX(-Math.PI/2);let N=[1,-1].map(ct=>{let ht=new Yt(R,F);return ht.scale.x=ct,W.add(ht),ht});i.add(W),_t.push({g:W,w:N,x:10+r()*2,z:-40+T*26,p:r()*9})}let Pt=0;return t.update=(T,W,P,F)=>{Pt+=T,l.offset.set(Pt*.004,Pt*.006),o.position.set(W*.6,0,P),t.scare(W,P,F>9?6.5:F>1?3.4:2.2,t.onScare);for(let R of ut){R.t+=T;let N=R.g;if(R.m===0)R.t>1.4&&(R.t=-Math.random()*1.6,R.act=Math.random()<.55?"p":"w",R.a+=(Math.random()-.5)*2.2),R.t>0&&R.act==="w"?(R.x+=Math.sin(R.a)*T*1.1,R.z+=Math.cos(R.a)*T*1.1,R.x=oe(R.x,-7.5,6.5),R.h.position.z=.42+.07*Math.sin(R.t*18),R.h.rotation.x=0):R.h.rotation.x=R.act==="p"&&R.t>0?Math.max(0,Math.sin(R.t*9))*1.5:0,R.y=0,N.rotation.set(0,R.a,0);else if(R.m===1&&R.t>0){if(R.x+=R.v.x*T,R.z+=R.v.z*T,R.y+=R.v.y*T,R.v.y=Math.max(R.v.y-3*T,1.5),R.a=Math.atan2(R.v.x,R.v.z),N.rotation.set(-.35,R.a,0),R.t>5){if(R.m=2,R.t=0,ut.find(wt=>wt.f===R.f)===R){let wt;do wt=-48+Math.random()*96;while(Math.abs(wt-P)<22);R.lead=[(Math.random()-.5)*8,wt]}let ht=ut.find(wt=>wt.f===R.f).lead||[0,P>0?-30:30];R.tx=oe(ht[0]+(Math.random()-.5)*5,-7,6),R.tz=ht[1]+(Math.random()-.5)*5,R.x=R.tx-14,R.z=R.tz-10,R.y=16}}else if(R.m===2){let ht=oe(R.t/2.6);R.x=Ft(R.tx-14,R.tx,ht),R.z=Ft(R.tz-10,R.tz,ht),R.y=16*(1-ht)*(1-ht),N.rotation.set(.1-.3*ht,Math.atan2(14,10),0),ht>=1&&(R.m=0,R.t=0,R.a=Math.atan2(14,10))}let ct=R.m>0&&(R.m!==1||R.t>0);R.ws.forEach((ht,wt)=>{ht.visible=ct,ht.rotation.z=(wt?-1:1)*Math.sin(Pt*(R.m===1?34:24)+R.x)*1.05}),R.ws.fold.forEach(ht=>ht.visible=!ct),N.position.set(R.x,R.y+(R.y<.3?t.groundAt(R.x):0),R.z)}for(let R of _t){let N=Pt*.5+R.p;R.g.position.set(R.x+Math.sin(N*1.3)*3,1.9+Math.sin(N*2.7)*.7+Math.sin(Pt*9+R.p)*.12,R.z+Math.sin(N*.8)*7),R.g.rotation.y=N*1.3,R.w.forEach((ct,ht)=>ct.rotation.z=(ht?-1:1)*(.25+Math.abs(Math.sin(Pt*11+R.p))*1.1))}},t}var _s,wo,Nn,pe,Tm=ei(()=>{gs();ad();Bs();_s=(i=0,t=0,e=0)=>new q(i,t,e),wo=Math.PI*2,Nn=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t,Qn(i*3+t+7));let a=new pi(r);return a.colorSpace=s?oi:dn,a.anisotropy=8,n&&(a.wrapS=a.wrapT=fi,a.repeat.set(n[0],n[1])),a},pe=i=>new on(i)});function ks(){try{if(!Jt){Jt=new(window.AudioContext||window.webkitAudioContext),is=Jt.createGain(),is.gain.value=.7;let i=Jt.createDynamicsCompressor();is.connect(i),i.connect(Jt.destination),To=Jt.createBuffer(1,Jt.sampleRate*2,Jt.sampleRate);let t=To.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}Jt.state!=="running"&&Jt.resume()}catch{}}function Am(i){hn=i,is&&(is.gain.value=i?0:.7)}function En(i,t,e,n,s,r="bandpass",a=.004){let o=Jt.createBufferSource();o.buffer=To,o.loop=!0;let l=Jt.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=n;let c=Jt.createGain();return ld(c,i,a,s,t),o.connect(l),l.connect(c),c.connect(is),o.start(i,Math.random()),o.stop(i+t+.1),l}function cd(i=1){if(!(!Jt||hn))for(let t=0;t<i;t++){let e=Jt.currentTime+.02+t*.27,n=.94+Math.random()*.12,s=Jt.createGain();ld(s,e,.012,.85,.17),s.connect(is);let r=Jt.createBiquadFilter(),a=Jt.createBiquadFilter();r.type=a.type="bandpass",r.frequency.setValueAtTime(700*n,e),r.frequency.linearRampToValueAtTime(1150*n,e+.05),r.frequency.linearRampToValueAtTime(620*n,e+.17),r.Q.value=2.2,a.frequency.value=2300*n,a.Q.value=3,r.connect(s);let o=Jt.createGain();o.gain.value=.5,a.connect(o),o.connect(s);for(let[l,c]of[[1,1],[1.505,.35]]){let h=Jt.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(330*n*l,e),h.frequency.linearRampToValueAtTime(610*n*l,e+.045),h.frequency.exponentialRampToValueAtTime(270*n*l,e+.2);let u=Jt.createGain();u.gain.value=c*1.4,h.connect(u),u.connect(r),u.connect(a),h.start(e),h.stop(e+.25)}En(e,.13,1500*n,.8,.28)}}function Rm(i=1){if(Jt&&!hn){let t=Jt.currentTime;En(t,.025,3600+Math.random()*1400,3,.05*i),En(t,.05,260,1,.1*i)}}function Cm(){if(Jt&&!hn){let i=Jt.currentTime;for(let t=0;t<3;t++)En(i+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function Pm(){if(Jt&&!hn){let i=Jt.currentTime;En(i,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,i+.07)}}function Im(i){Jt&&!hn&&En(Jt.currentTime,.13,i?1700:1150,1.1,.05,"bandpass",.05)}function Lm(){if(Jt&&!hn){let i=Jt.currentTime;for(let t=0;t<13;t++)En(i+t*.085,.07,520+(t&1)*240,1.2,.22*(1-t/18),"bandpass",.02)}}function hd(){Jt&&!hn&&En(Jt.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function Dm(){if(Jt&&!hn){let i=Jt.currentTime;for(let t=0;t<42;t++)En(i+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function Ao(){if(Jt&&!hn){let i=Jt.currentTime;[784,1047,1319].forEach((t,e)=>{let n=Jt.createOscillator(),s=Jt.createGain();n.type="sine",n.frequency.value=t,ld(s,i+e*.09,.01,.14,.5),n.connect(s),s.connect(is),n.start(i+e*.09),n.stop(i+1)})}}function ud(){Jt&&!hn&&En(Jt.currentTime,.12,300,1,.35)}function Nm(i){Jt&&!hn&&En(Jt.currentTime,.9,i?210:330,1.6,.09,"bandpass",.45)}function Um(){Jt&&!hn&&(En(Jt.currentTime,.03,3e3,1,.3),En(Jt.currentTime+.07,.04,2200,1,.25))}function ra(){if(Jt&&!hn)for(let i=0;i<6;i++)En(Jt.currentTime+i*.06,.08,4200,1,.13,"bandpass",.02)}function pr(i,t=0){if(!Jt||!sa&&!i)return;let e=Jt.currentTime;if(!sa){let n=Jt.createGain();n.gain.value=0,n.connect(is);let s=Jt.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(n);let r=Jt.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=Jt.createOscillator();a.type="square",a.frequency.value=237;let o=Jt.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=Jt.createBufferSource();l.buffer=To,l.loop=!0;let c=Jt.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=Jt.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(n),r.start(),a.start(),l.start(),sa={g:n,o:r,f:s}}sa.g.gain.setTargetAtTime(i?.1:0,e,.04),sa.o.frequency.setTargetAtTime(118-t*22,e,.05),sa.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function Fm(){if(Jt&&!hn){let i=Jt.currentTime;En(i,.03,5200,5,.3),En(i+.055,.035,3700,6,.34)}}function Om(){if(Jt&&!hn){let i=Jt.currentTime;for(let t=0;t<4;t++)En(i+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function Bm(){if(Jt&&!hn){let i=Jt.currentTime;for(let t=0;t<5;t++)En(i+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,i+t*.03+.14)}}function zm(){if(Jt&&!hn){let i=Jt.currentTime;for(let t=0;t<16;t++)En(i+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function dd(i){if(!Jt||!sh&&!i)return;let t=Jt.currentTime;if(!sh){let e=Jt.createGain();e.gain.value=0,e.connect(is);let n=Jt.createBufferSource();n.buffer=To,n.loop=!0,n.playbackRate.value=.5;let s=Jt.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=Jt.createGain();r.gain.value=.6;let a=Jt.createOscillator(),o=Jt.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(e),n.start(),a.start(),sh={g:e}}sh.g.gain.setTargetAtTime(i?.13:0,t,.6)}var Jt,is,To,hn,ld,sa,sh,Hm=ei(()=>{hn=!1;ld=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};sa=null;sh=null});var eM=d0(()=>{gs();sm();vm();Sm();Tm();Hm();Bs();var ue=i=>document.querySelector(i),oh=Math.PI*2,Fe=(i=0,t=0,e=0)=>new q(i,t,e),ha=i=>Math.atan2(Math.sin(i),Math.cos(i)),fd=new URLSearchParams(location.search),_r=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,rs={get(i,t){try{return JSON.parse(localStorage.getItem("sugar."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sugar."+i,JSON.stringify(t))}catch{}}},ys=ue("#c"),Tn;try{Tn=new Yc({canvas:ys,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ue("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",i}var Ld={lite:{n:[5e4,7e4],seg:[4,5],dpr:1.5,sh:1024,min:.45,keep:.2},std:{n:[105e3,165e3],seg:[6,8],dpr:2,sh:2048,min:.4,keep:.06},ultra:{n:[19e4,28e4],seg:[8,9],dpr:2.5,sh:2048,min:.6,keep:.02}},Sd=(()=>{let i=new URLSearchParams(location.search).get("dog");if(!i)try{i=JSON.parse(localStorage.getItem("sugar.model"))}catch{}return Ld[i]?i:"std"})(),vs=Ld[Sd],Km=Math.min(devicePixelRatio||1,vs.dpr),ua=1,xr=Km;Tn.setPixelRatio(xr);Tn.toneMapping=ao;Tn.toneMappingExposure=1.02;Tn.shadowMap.enabled=!0;Tn.shadowMap.type=rr;var Un=new js;Un.background=new ie(15327442);var b1=new Kr(Tn);Un.environment=b1.fromScene(new Jc,.04).texture;Un.environmentIntensity=.46;var $e=new Ln(38,1,.15,140),Dd=Fe(.62,.8,.46).normalize(),Gn=new io(16772306,2.15);Gn.castShadow=!0;Gn.shadow.mapSize.set(vs.sh,vs.sh);Object.assign(Gn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});Gn.shadow.bias=-.0012;Gn.shadow.normalBias=.035;Gn.shadow.radius=3;Un.add(Gn,Gn.target);var bd=new ja(15397631,13212266,.32);Un.add(bd);var E1={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},Io={},Le=null,Ct=null,le;function w1(i){if(Io[i])return Io[i];let t=new we;Un.add(t);let e;return i==="groom"?e=Em(t):i==="walk"?e=wm(t):(e=Mm(t),Object.assign(e,{root:t,treats:[],room:Hs,light:E1,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),Io[i]=e}function Uo(){let i=innerWidth,t=innerHeight;Tn.setPixelRatio(xr),Tn.setSize(i,t,!1),$e.aspect=i/t,$e.fov=i<t?46:36,$e.updateProjectionMatrix()}addEventListener("resize",Uo);addEventListener("orientationchange",()=>setTimeout(Uo,250));Uo();var jm={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u6E05\u723D\u88DD\u6216\u8005\u5277\u6652"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u5C0D\u4F4F\u500B\u6D77\u5420"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},Lo=jm.home,ss={},lh={},uh=i=>Le==="home"?i:i+"."+Le;function Nd(){let i=Lo.filter(t=>(ss[t[0]]||0)>=(t[2]||1)).length;ue("#tn").textContent=i+"/"+Lo.length,ue("#tl").innerHTML=Lo.map(([t,e,n=1])=>{let s=Math.min(n,Math.floor(ss[t]||0));return`<li class="${s>=n?"ok":""}"><span>${e}</span><b>${s>=n?"\u5B8C\u6210":n>1?s+"/"+n:""}</b></li>`}).join("")}function je(i,t){let e=Lo.find(r=>r[0]===i);if(!e)return;let n=e[2]||1;if(t!=null){let r=lh[i]||(lh[i]=[]);if(r.includes(t))return;r.push(t),rs.set(uh("sets"),lh)}let s=ss[i]||0;s>=n||(ss[i]=s+1,rs.set(uh("prog"),ss),ss[i]>=n&&(bi("\u5B8C\u6210\uFF1A"+e[1]),Ao()),(i!=="walk"||ss[i]%10===0||ss[i]>=n)&&Nd())}var km;function bi(i){let t=ue("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(km),km=setTimeout(()=>t.classList.remove("on"),2300)}var jt=Fe(-13.4,.16,-11.4),B={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},te={yaw:.05,pitch:.1,dist:13,tgt:Fe(),drag:0,ty:2.5,boost:0},An={x:0,y:0,run:!1,keys:{}},Ed=200,Qm=[],oa=[];{let i=1,t=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<Ed;e++){let n=t()*oh,s=e/Ed,r=1.12*Math.sqrt(t())*(1-.35*s*s);Qm.push([Math.cos(n)*r,.22+.62*s+.12*(1-r),Math.sin(n)*r,t()*6])}}var Ro=new xe,wd=new Dn,Gm=new Hn;function dh(){if(Le!=="home")return;let i=Math.floor(Ct.food.level*Ed),t=0;for(let e=0;e<i;e++){let n=Qm[e];Ro.compose(Fe(Ct.food.x+n[0],n[1]+.05,Ct.food.z+n[2]),wd.setFromEuler(Gm.set(n[3],n[3]*2,0)),Fe(1,.72,1)),Ct.kib.setMatrixAt(t++,Ro)}for(let e of oa)Ro.compose(e.p,wd.setFromEuler(Gm.set(e.a,e.a*1.3,0)),Fe(1,.72,1)),t<260&&Ct.kib.setMatrixAt(t++,Ro);Ct.kib.count=t,Ct.kib.instanceMatrix.needsUpdate=!0}var da=-1;function T1(){if(!(da>=0)){if(Ct.food.level>.8){bi("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}da=0,bi("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),Dm(),je("call")}}function A1(i){if(Le==="home"){if(da>=0){da+=i;let t=Ct.scoop,e=da,n=Dt(0,.45,e)*(1-Dt(2,2.6,e));if(t.visible=!0,t.position.set(Ct.food.x+Ft(9,1.5,n),Ft(13,4.4,n),Ct.food.z),t.rotation.z=1.95*Dt(.35,.75,e)*(1-Dt(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)oa.push({p:Fe(Ct.food.x+.25+(Math.random()-.5)*.6,3.9,Ct.food.z+(Math.random()-.5)*.6),v:Fe((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});Ct.food.level=Math.min(1,Ct.food.level+i*.85)}e>2.7&&(da=-1,t.visible=!1),dh()}if(oa.length){for(let t=oa.length-1;t>=0;t--){let e=oa[t];e.v.y-=60*i,e.p.addScaledVector(e.v,i),e.a+=i*9,e.p.y<.25+.6*Ct.food.level&&oa.splice(t,1)}dh()}}}var t0=new Di(.13,.9,6,12),e0=new on({color:11821615,roughness:.7});function R1(i,t){i.open=!0,i.t=0,ra(),je("gift",t);let e=new Yt(t0,e0);e.castShadow=!0;let n=Math.atan2(jt.x-i.x,jt.z-i.z)+.5;e.position.set(i.x,i.base+i.h,i.z),Ct.root.add(e),Ct.treats.push({m:e,v:Fe(Math.sin(n)*4.6,11,Math.cos(n)*4.6),g:Ct.studio&&i.z<-8&&i.x<0?.16:0})}function C1(i,t,e){let n=new Yt(t0,e0);n.castShadow=!0,n.position.set(i,t,e),Ct.root.add(n);let s=B.yaw+(Math.random()-.5);Ct.treats.push({m:n,v:Fe(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:Ct.groundAt?Ct.groundAt(i,e):0})}var zo=70,Ud=new Ue,Do=new Float32Array(zo*3).fill(-50),Td=Array.from({length:zo},()=>Fe()),Co=new Float32Array(zo);Ud.setAttribute("position",new De(Do,3));var Fd=new Fa(Ud,new Gr({color:14129830,size:.13,transparent:!0,opacity:.75}));Fd.frustumCulled=!1;Un.add(Fd);var P1=0;function Vm(i,t,e=14129830){Fd.material.color.setHex(e);let n=P1++%zo;Do.set([i.x,i.y,i.z],n*3),Td[n].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),Co[n]=.8}function I1(i){let t=0;for(let e=0;e<zo;e++)if(Co[e]>0){t=1,Co[e]-=i,Td[e].y-=16*i;for(let n=0;n<3;n++)Do[e*3+n]+=Td[e].getComponent(n)*i;(Co[e]<=0||Do[e*3+1]<0)&&(Do[e*3+1]=-50,Co[e]=0)}t&&(Ud.attributes.position.needsUpdate=!0)}var L1={sit:1,lie:1,sleep:1,beg:1,belly:1};function nn(i,t={}){if(!le||!B.playing)return;ks();let e=B.act;if(!(e&&e.n==="jump")){if(B.idle=0,B.auto=null,L1[i]&&i!=="belly"&&B.rest===i&&!e){B.rest=null;return}if(i==="sit"||i==="lie"||i==="sleep"||i==="beg"){B.act=null,B.rest=i,B.restT=0,i==="beg"&&je("beg");return}i==="bark"&&(cd(2),Le==="walk"&&(Ct.scare(jt.x,jt.z,13,Ct.onScare),jt.x<-5&&je("bark")),Le==="home"&&(Ct.food.level<.8&&Math.hypot(jt.x-Ct.food.x,jt.z-Ct.food.z)<14||Ct.food.level<.12)&&T1()),i==="shake"&&Lm(),i==="jump"&&(B.rest=null),["roll","dig","eat","drink","treat","open"].includes(i)&&(B.rest=null),B.act={n:i,t:0,k:0,...t}}}var D1={bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function ph(){let i=Fe(Math.sin(B.yaw),0,Math.cos(B.yaw)),t=jt.x+i.x*2.2,e=jt.z+i.z*2.2,n=(a,o)=>Math.hypot(a-t,o-e);if(B.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+B.held.name,f:n0};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};return Ct.treats.forEach(a=>r(n(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>aa(a.m.position.x,a.m.position.z,2.35,()=>nn("treat",{t0:a}))})),Ct.food.level>.03&&r(n(Ct.food.x,Ct.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>aa(Ct.food.x,Ct.food.z,3.02,()=>nn("eat"))}),r(n(Ct.water.x,Ct.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>aa(Ct.water.x,Ct.water.z,3.02,()=>nn("drink"))}),Ct.items.forEach(a=>r(n(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>aa(a.x,a.z,2.3,()=>nn("grab",{it:a}))})),Ct.gifts.forEach((a,o)=>{a.open||r(n(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>nn("open",{g:a,i:o})})}),Ct.mounds.forEach(a=>{a.done||r(n(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>aa(a.x,a.z,2.2,()=>nn("dig",{md:a}))})}),Ct.sniff.forEach((a,o)=>r(n(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>aa(a.x,a.z,a.r+2.5,()=>nn("sniff",{sn:a,i:o}))})),s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>nn("lick")}}function aa(i,t,e,n){B.rest=null,B.act=null;let s=Math.atan2(i-jt.x,t-jt.z);B.auto={x:i-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:i,fz:t,cb:n,t:0}}function n0(){let i=B.held;if(!i)return;B.held=null,i.held=!1,Ct.root.attach(i.o);let t=i.o.getWorldPosition(Fe());i.x=t.x,i.z=t.z,i.cy=t.y,i.vy=0,i.vx=Math.sin(B.yaw)*2,i.vz=Math.cos(B.yaw)*2;let e=Ct.bed;Math.hypot(i.x-e.x,i.z-e.z)<e.r+.6&&(i.x=e.x+(i.x-e.x)*.4,i.z=e.z+(i.z-e.z)*.4,i.vx=i.vz=0,je("bed",i.name),bi(i.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var i0=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],Ad=i=>{B.outfit=i,le.outfit(i),ue("#wn").textContent=i0[i]};function Od(i){B.want=i,B.outfit=i,le.outfit(i),ue("#wn").textContent=i0[i],rs.set("outfit",i),i&&B.playing&&je("wear",i),i===1&&B.playing&&je("vest")}var N1=()=>{let i=le.off;for(let t in i)i[t]=0},Wt=(i,t)=>{le.off[i]=(le.off[i]||0)+t},Wm={HL:0,FL:.25,HR:.5,FR:.75},U1={HL:0,FL:.5,HR:.5,FR:1},Pn=0,Xm=0,pd=Fe(),Po=Fe(),la=0,Rd=Fe();function F1(i){if(Ct.fixed){B.speed=0,B.vyaw=0;return}let t=An.x,e=An.y,n=An.keys;(n.KeyA||n.ArrowLeft)&&(t-=1),(n.KeyD||n.ArrowRight)&&(t+=1),(n.KeyW||n.ArrowUp)&&(e+=1),(n.KeyS||n.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(An.run||n.ShiftLeft||n.ShiftRight),a=null,o=0;if(s>.12&&B.playing)B.idle=0,B.auto=null,B.act&&B.act.n!=="jump"&&B.act.n!=="bark"&&B.act.n!=="lick"&&(B.act=null),B.rest&&B.rest!=="beg"&&(B.rest=null),B.rest==="beg"&&(B.rest=null),a=te.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Ft(2.6,7.6,s);else if(B.auto){let l=B.auto,c=Math.hypot(l.x-jt.x,l.z-jt.z);l.t+=i;let h=Math.atan2(l.fx-jt.x,l.fz-jt.z);if(c<.22||l.t>2.2){B.speed=fn(B.speed,0,14,i);let d=ha(h-B.yaw);B.yaw+=d*Math.min(1,i*9),Math.abs(d)<.08&&(B.auto=null,l.cb());return}if(a=Math.atan2(l.x-jt.x,l.z-jt.z),Math.abs(ha(a-h))>1.9&&c<2.2){B.yaw+=ha(h-B.yaw)*Math.min(1,i*7);let d=3*i;jt.x+=Math.sin(a)*d,jt.z+=Math.cos(a)*d,B.speed=fn(B.speed,-3,8,i);return}o=Math.min(6,2+c*3)}if(a!=null){let l=ha(a-B.yaw),c=r?5.5:7.5;B.vyaw=fn(B.vyaw,oe(l*8,-c,c),14,i),B.yaw+=B.vyaw*i,o*=Ft(.25,1,Dt(-.2,.75,Math.cos(l)))}else B.vyaw=fn(B.vyaw,0,12,i);B.speed=fn(B.speed,o,o>B.speed?5:9,i),Math.abs(B.speed)<.03&&(B.speed=0),jt.x+=Math.sin(B.yaw)*B.speed*i,jt.z+=Math.cos(B.yaw)*B.speed*i}function O1(){if(!Ct.fixed)for(let i of[1,-1]){let t=jt.x+Math.sin(B.yaw)*i,e=jt.z+Math.cos(B.yaw)*i,n=.95,s=0,r=0;for(let l of Ct.col)if(l.r){let c=t-l.x,h=e-l.z,u=Math.hypot(c,h),d=n+l.r;u<d&&u>1e-4&&(s+=c/u*(d-u),r+=h/u*(d-u))}else{let c=oe(t,l.x0,l.x1),h=oe(e,l.z0,l.z1),u=t-c,d=e-h,f=Math.hypot(u,d);f<n&&(f>1e-4?(s+=u/f*(n-f),r+=d/f*(n-f)):r+=l.z1-e+n)}if(Ct.lim){let l=Ct.lim;s+=oe(t+s,l.x0,l.x1)-(t+s),r+=oe(e+r,l.z0,l.z1)-(e+r),jt.x+=s,jt.z+=r;continue}let a=Hs.x-1.7,o=Hs.z-1.7;s+=oe(t+s,-a,a)-(t+s),r+=oe(e+r,-o,o)-(e+r),t+s<-5.6&&t+s>-22.4&&e+r<-17.2&&(r+=-17.2-(e+r)),jt.x+=s,jt.z+=r}}function s0(){if(Ct.groundAt)return Ct.groundAt(jt.x,jt.z);let i=Math.hypot(jt.x-Ct.bed.x,jt.z-Ct.bed.z),t=0;Math.abs(jt.x+14)<5.6&&Math.abs(jt.z+12)<3.6&&(t=.16);let e=Ct.rug;return Math.abs(jt.x-e.x)<e.w/2&&Math.abs(jt.z-e.z)<e.d/2&&(t=.16),Math.abs(jt.x-21)<3&&Math.abs(jt.z-9.3)<5.2&&(t=.16),i<4.6&&(t=Ft(.78,0,Dt(2.3,4.6,i))+.95*Math.exp(-(((i-3.3)/.75)**2))),t}var B1=i=>Math.hypot(jt.x-Ct[i].x,jt.z-Ct[i].z);function z1(i){N1();let t=B.act,e=B.rest?ti[B.rest]:zs,n=B.rest?6:9,s=B.speed,r=oe(Math.abs(s)/2.2),a=Dt(8,15,s),o=Ft(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Ft(.62,.42,a);if(B.gait=(B.gait+o*i*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let M=Math.min(2.25,Math.abs(s)*l/o);for(let g in Wm){let _=(B.gait+Ft(Wm[g],U1[g],Dt(4,9,s)))%1,I,S=0,U=0;if(_<l)I=.5-_/l,U=Ft(-.05,.35*(g[0]==="H"?1.2:1),Dt(.55,1,_/l));else{let X=(_-l)/(1-l);I=-.5+X*X*(3-2*X),S=Math.sin(Math.PI*Math.pow(X,.8))*Ft(.42,.85,a),U=Ft(.9,-.15,X)}Wt(g+"z",I*M*r+(g[0]==="F"?.12*a:0)),Wt(g+"y",S*r),Wt(g+"a",U*r)}let C=B.gait*oh*2;Wt("y",(Math.sin(C)*Ft(.045,.12,a)-.1*a)*r),Wt("pitch",Math.sin(C*(a>.5?.5:1)+1)*Ft(.015,.055,a)*r),Wt("roll",Math.sin(B.gait*oh)*.035*r*(1-a)),Wt("spineYaw",Math.sin(B.gait*oh)*.05*r+oe(B.vyaw*.06,-.3,.3)),Wt("neck",Ft(.1,.28,a)*r+Math.sin(C+1)*.03*r),Wt("head",-.16*a*r),Wt("ear",(Math.sin(C+2)*.22+.12)*a),Wt("jaw",.32*a),Wt("tongue",.55*a);let E=Math.floor(B.gait*4);if(E!==Xm&&(Xm=E,Rm(Ft(.6,1,a)),B.playing)){je("walk");for(let[g,_]of Ct.puddles.entries())if(Math.hypot(jt.x-_.x,jt.z-_.z)<_.r+.6){Bm(),je("puddle",g);let I=Math.min(1.6,.5+Math.abs(B.speed)*.08);for(let S=0;S<7;S++)Vm(Fe(jt.x+(Math.random()-.5)*1.4,.1,jt.z+(Math.random()-.5)*1.6),Fe((Math.random()-.5)*I,0,(Math.random()-.5)*I),13624042);break}}}B.happy=fn(B.happy,.35,.12,i);let c=B.happy+a*.4,h=Ft(8,17,oe(B.happy));B.rest==="sleep"&&(c=0),Wt("tail",.25*B.happy),Wt("tailYaw",Math.sin(Pn*h)*c*.75),B.happy>.7&&Wt("spineYaw",Math.sin(Pn*h)*.035*B.happy);let u=!t&&!B.held&&B.rest!=="sleep";if(B.pant=fn(B.pant,u&&(B.rest==="sit"||B.happy>.75||B.warm>0)?1:0,3,i),B.warm=Math.max(0,(B.warm||0)+(a>.5?i*2:-i*.5)),B.warm=Math.min(B.warm,8),B.pant>.05){let M=Math.sin(Pn*15);Wt("jaw",(.6+.06*M)*B.pant),Wt("tongue",(.62+.05*M)*B.pant),Wt("chest",.008*M*B.pant),B.playing&&Math.floor(Pn*4.77)!==B.pi&&(B.pi=Math.floor(Pn*4.77),B.pant>.6&&Im(B.pi&1))}B.held&&(Wt("jaw",.42),Wt("head",-.1));let d=0,f=0;if(pd.multiplyScalar(Math.exp(-7*i)),t){t.t+=i;let M=t.t,C=D1[t.n],E=Dt(0,.18,M)*(1-Dt(C-.2,C,M)),g=(_,I)=>{let S=Math.floor(M*_);S!==t.k&&(t.k=S,I(S))};if(t.n==="bark"){let _=Math.max(0,Math.sin(oe(M%.27/.2)*Math.PI))*(M<.54?1:0);Wt("jaw",_*.75),Wt("neck",-.16*_-.1*E),Wt("head",-.12*E),Wt("ear",.5*_),Wt("pitch",-.03*_),Wt("y",.05*_),B.happy=Math.max(B.happy,.7)}else if(t.n==="shake"){let _=Math.sin(M*46),I=Math.sin(M*46-1.1),S=E*(1-M/C*.4);Wt("roll",I*.2*S),Wt("headRoll",_*.62*S),Wt("neckYaw",Math.sin(M*46-.4)*.16*S),Wt("ear",Math.abs(_)*1.1*S),Wt("spineYaw",I*.1*S),Wt("tailYaw",I*.8*S),Wt("lid",.8*E);let U=Math.cos(B.yaw),X=-Math.sin(B.yaw);pd.set(U*_,.18,X*_).multiplyScalar(.75*S)}else if(t.n==="lick"){let _=M%1.2/1.2;Wt("jaw",.28*Math.sin(_*Math.PI)*E),Wt("lick",Math.sin(_*Math.PI)**1.5*E),Wt("tongue",.5*Math.sin(_*Math.PI)*E),Wt("head",-.06*E)}else if(t.n==="wash"){e=ti.wash;let _=Math.sin(M*11);Wt("FRy",_*.2),Wt("FRz",Math.cos(M*11)*.1),Wt("head",.16*_),Wt("headRoll",.08*_),Wt("lid",.75*E),Wt("lick",Math.max(0,Math.sin(M*5.5))*.5),Wt("jaw",.1),n=7}else if(t.n==="roll"){if(e=M<.45?ti.lie:M<C-.5?ti.belly:ti.lie,n=M<.45?9:7,e===ti.belly){let _=Math.sin((M-.9)*7);Wt("roll",_*.42),Wt("spineYaw",Math.cos((M-.9)*7)*.24);for(let[I,S]of[["FL",0],["FR",2],["HL",1],["HR",3]])Wt(I+"y",Math.sin(M*8+S)*.22),Wt(I+"z",Math.cos(M*7+S)*.2);Wt("ear",-.4)}B.happy=1}else if(t.n==="dig"){e=ti.dig;let _=M*17;Wt("FLz",.75+.55*Math.sin(_)),Wt("FLy",Math.max(0,Math.cos(_))*.5),Wt("FRz",.75-.55*Math.sin(_)),Wt("FRy",Math.max(0,-Math.cos(_))*.5),Wt("chest",.03*Math.sin(_)),Wt("roll",.03*Math.cos(_)),g(5.4,()=>{hd();let S=Fe(jt.x+Math.sin(B.yaw)*1.6,jt.y+.1,jt.z+Math.cos(B.yaw)*1.6);if(qm()||t.md||Le==="walk"&&jt.x>8)for(let U=0;U<4;U++)Vm(S,Fe(-Math.sin(B.yaw),0,-Math.cos(B.yaw)),Le==="walk"?7031860:void 0)});let I=t.md;I&&M>1.9&&!I.done&&(I.done=!0,I.o.scale.y=.1,C1(I.x,.5,I.z),je("mound",Ct.mounds.indexOf(I)),Ao(),B.happy=1)}else if(t.n==="sniff")e=ti.eat,n=6,Wt("neck",-.42+.05*Math.sin(M*13)),Wt("head",-.05+.05*Math.sin(M*17)),Wt("headYaw",.16*Math.sin(M*2.6)),g(1.3,()=>Om()),M>1.2&&t.sn&&(je("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,B.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=ti.eat,n=8,M>.45){if(t.n==="drink"){let _=Math.max(0,Math.sin(M*20));Wt("jaw",.16+.1*_),Wt("tongue",.1+.32*_),Wt("head",.05*_),g(3.2,()=>Pm())}else{let _=Math.sin(M*21);Wt("jaw",.16+.16*_),Wt("head",.045*Math.sin(M*10.5)),Wt("neck",.05*Math.sin(M*5)),g(3.3,()=>Cm())}if(t.n==="eat"){let _=Ct.food.level;Ct.food.level=_-i*.24<.07?0:_-i*.24,dh(),Ct.food.level<=.02&&_>.02&&(je("food"),bi("\u98DF\u6652\u5587\uFF0C\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"))}t.n==="treat"&&t.t0&&M>.9&&(Ct.root.remove(t.t0.m),Ct.treats.splice(Ct.treats.indexOf(t.t0),1),t.t0=null,je("treat"),B.happy=1)}M>C&&(t.n==="drink"&&je("water"),t.n!=="treat"&&(B.next="lick"))}else if(t.n==="open")Wt("neck",.5*E),Wt("head",.15*Math.sin(M*14)*E),Wt("FRy",.8*E),Wt("FRz",.7*E),M>.4&&!t.g.open&&R1(t.g,t.i),B.happy=1;else if(t.n==="grab"){if(e=ti.eat,n=11,Wt("jaw",.5*Dt(.1,.3,M)),M>.42&&!B.held){let _=t.it;_.held=!0,B.held=_,le.B.jaw.attach(_.o),_.o.position.set(0,.14,.62),_.o.quaternion.identity(),_.name==="\u62D6\u978B"&&_.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(M<.16?Wt("y",-.55*Dt(0,.14,M)):(t.go||(t.go=1,B.jumpV=15.5),e=ti.jump,n=16,B.jumpV-=46*i,B.jumpY+=B.jumpV*i,Wt("ear",-B.jumpV*.05),B.jumpY<=0&&(B.jumpY=0,B.act=null,ud(),Wt("y",-.4),B.land=.22)));if(B.act&&M>C){let _=B.next;if(B.next=null,B.act=null,_&&nn(_),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let I={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||qm()?je(I):Le==="home"&&bi("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&Le==="groom"&&Z1()}}}if(B.land>0&&(B.land-=i,Wt("y",-.35*Math.sin(oe(B.land/.22)*Math.PI))),B.rest==="sleep"&&(B.restT=(B.restT||0)+i,Wt("y",Math.sin(Pn*1.7)*.02),Wt("chest",Math.sin(Pn*1.7)*.03),Math.floor(Pn*1.7/Math.PI)!==B.sn&&(B.sn=Math.floor(Pn*1.7/Math.PI),Nm(B.sn&1)),B.restT>4&&B1("bed")<3&&je("nap")),B.rest==="beg"&&(B.restT=(B.restT||0)+i,Wt("FLy",Math.sin(Pn*7)*.12),Wt("FRy",-Math.sin(Pn*7)*.12),Wt("roll",Math.sin(Pn*2.3)*.03),B.restT>5&&(B.rest="sit")),la>0){la-=i;let M=Dt(0,.3,la);Wt("lid",.75*M),Wt("headRoll",.13*Math.sin(Pn*3)*M),Wt("head",-.08*M),B.happy=1}let x=B.look;x.t-=i;let y=!t&&B.rest!=="sleep"&&la<=0&&!wn&&fh<=0;if(x.t<0){x.t=1.6+Math.random()*2.8;let M=Math.random();x.mode=B.playing?M<.55?"cam":"rand":"cam",x.rx=(Math.random()-.5)*1.3,x.ry=(Math.random()-.5)*.3,x.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let p=0,m=0;if(y){if(x.mode==="cam"&&r<.5){let M=le.world("head"),C=Fe().copy($e.position).sub(M),E=ha(Math.atan2(C.x,C.z)-B.yaw);Math.abs(E)<1.9&&(p=oe(E,-1.05,1.05),m=-oe(Math.atan2(C.y,Math.hypot(C.x,C.z)),-.5,.55)*.8)}else r<.5&&(p=x.rx,m=x.ry);Wt("headRoll",x.roll*(1-r)*(B.rest!=="beg"?1:0))}x.r=fn(x.r||0,le.off.headRoll||0,t?40:6,i),le.off.headRoll=x.r,x.x=fn(x.x,p,5,i),x.y=fn(x.y,m,5,i),Le==="walk"&&B.rest==="sit"&&B.playing&&jt.x<-5.5?(B.seaT=(B.seaT||0)+i,B.seaT>2.5&&je("sea")):B.seaT=0,!t&&!B.rest&&B.speed===0&&!B.auto&&B.playing&&Le!=="groom"&&(B.idle+=i,B.idle>7&&(B.rest="sit")),B.ground=fn(B.ground,s0(),14,i),jt.y=B.ground,le.root.position.set(jt.x,jt.y+B.jumpY,jt.z),le.root.rotation.y=B.yaw,le.to(e,n,i),le.solve(Pn,i,x);let v=Fe().subVectors(le.root.position,Rd).divideScalar(Math.max(i,.004));Rd.copy(le.root.position);let A=le.furMat.uniforms;Po.lerp(v,1-Math.exp(-9*i)),A.uSway.value.set(-Po.x*.022+Math.sin(Pn*1.3)*.012,-Po.y*.02,-Po.z*.022).add(pd),A.uPet.value.w=fn(A.uPet.value.w,la>.3?1:0,10,i)}var qm=()=>{let i=Ct.rug;return Math.abs(jt.x-i.x)<i.w/2&&Math.abs(jt.z-i.z)<i.d/2},md=0;function H1(i){md-=i;for(let t of Ct.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*i,t.cy+=t.vy*i;let o=Ym(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=jt.x+Math.sin(B.yaw)*o,c=jt.z+Math.cos(B.yaw)*o,h=t.x-l,u=t.z-c,d=Math.hypot(h,u),f=1.35;if(d<f&&B.jumpY<1){t.x=l+h/d*f,t.z=c+u/d*f;let x=Math.max(5,Math.abs(B.speed)*1.55);md<0&&Math.abs(B.speed)>1&&(t.vx=h/d*x+Math.sin(B.yaw)*x*.5,t.vz=u/d*x+Math.cos(B.yaw)*x*.5,md=.5,ud(),je("ball"),B.happy=1,x>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of Ct.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=oe(t.x,o.x0,o.x1),c=oe(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,d=t.z-c,f=Math.hypot(u,d);if(f<h&&f>1e-4){let x=u/f,y=d/f;t.x=l+x*h,t.z=c+y*h;let p=t.vx*x+t.vz*y;p<0&&(t.vx-=1.6*p*x,t.vz-=1.6*p*y)}}}if(Ct.lim){let o=Ct.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let d=oe(t[l],h,u);d!==t[l]&&(t[l]=d,t[c]*=-.6)}}let e=(Ct.lim?300:Hs.x)-.5-t.r,n=Ct.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:Hs.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>n&&(t.z=Math.sign(t.z)*n,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*i);t.x+=t.vx*i,t.z+=t.vz*i,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(wd.setFromAxisAngle(Fe(t.vz/s,0,-t.vx/s),s*i/t.r));let a=Ym(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of Ct.treats)t.v&&(t.v.y-=42*i,t.m.position.addScaledVector(t.v,i),t.m.rotation.x+=i*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of Ct.gifts)if(t.open&&t.t<1.2){t.t+=i;let e=t.t;t.lid.position.set(t.s*1.05*Dt(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*Dt(.05,.6,e)}}var Ym=(i,t)=>{if(Ct.groundAt)return Ct.groundAt(i,t);if(Math.hypot(i-Ct.bed.x,t-Ct.bed.z)<2.4)return .8;let n=Ct.rug;return Math.abs(i-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2||Math.abs(i+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function k1(i){let t=B.speed>2&&te.drag<=0;if(te.drag-=i,t&&(An.x||An.y)){let c=ha(B.yaw+Math.PI-te.yaw);Math.abs(c)<2.5&&(te.yaw+=c*Math.min(1,i*.75))}let e=B.rest==="lie"||B.rest==="sleep"||B.act&&B.act.n==="roll"?1.35:B.rest==="sit"||!B.playing?2.45:2.6;if(te.ty=fn(te.ty,e,4,i),te.turn>.001){let c=te.turn*Math.min(1,i*6);te.yaw+=c,te.turn-=c}te.tgt.set(fn(te.tgt.x,jt.x+Math.sin(B.yaw)*.4,11,i),fn(te.tgt.y,jt.y+te.ty+B.jumpY*.75,9,i),fn(te.tgt.z,jt.z+Math.cos(B.yaw)*.4,11,i));let n=te.dist,s=0,r=c=>{let h=Math.cos(c),u=Math.sin(te.yaw)*h,d=Math.sin(c),f=Math.cos(te.yaw)*h;for(let x=2;x<=14;x++){let y=n*x/14,p=te.tgt.x+u*y,m=te.tgt.y+d*y,v=te.tgt.z+f*y;if(Math.abs(p)>Ct.room.x||Math.abs(v)>Ct.room.z)break;for(let A of Ct.col)if(!(m>A.h||A.r<1&&A.h>5)&&(A.r?Math.hypot(p-A.x,v-A.z)<A.r+.35:p>A.x0-.4&&p<A.x1+.4&&v>A.z0-.4&&v<A.z1+.4))return!0}return!1};for(;B.playing&&s<1.1&&te.pitch+s<1.35&&r(te.pitch+s);)s+=.1;te.ex=fn(te.ex||0,s,5,i);let a=Math.min(1.4,te.pitch+te.ex),o=Math.cos(a),l=Fe(Math.sin(te.yaw)*o,Math.sin(a),Math.cos(te.yaw)*o);if(l.y<0&&(n=Math.min(n,(te.tgt.y-.35)/-l.y)),te.r=fn(te.r??n,n,n<(te.r??n)?18:5,i),$e.position.copy(te.tgt).addScaledVector(l,te.r),B.playing)$e.lookAt(te.tgt.x,te.tgt.y+.15-(Le==="groom"?te.r*($e.aspect<1?.085:.05):0),te.tgt.z);else{let c=$e.aspect<1?0:te.r*.2,h=Fe(Math.cos(te.yaw),0,-Math.sin(te.yaw)),u=te.tgt.clone().addScaledVector(h,-c);u.y+=$e.aspect<1?-te.r*.13:0,$e.position.addScaledVector(h,-c),$e.lookAt(u)}Ct.cut($e.position)}var r0=1;function G1(){let i=le.furMat.uniforms,t=Tn.domElement.height,e=2*Math.tan($e.fov*Math.PI/360)/t;i.uPx.value=e;let n=4.5/(te.r*e)/1500,s=oe(ua*oe(n*1.25,.35,1),.22,1);le.fur.geometry.instanceCount=Math.floor(le.strands.count*s),i.uWide.value=Math.min(1.9,Math.pow(s,-.62))*r0,i.uKeep.value=vs.keep}var gd=0,rh=0,xd=[],_d=!1,ch=2;function V1(i){if(document.hidden||i>.4)return;if(ch>0){ch-=i;return}if(gd++,rh+=i,rh<1.4)return;let t=rh/gd*1e3;if(gd=rh=0,window.__ms=t,!(_d||t<22)){if(xd.push(t),xd.length>=3&&t>xd[0]*.88){ua=1,xr=Km,_d=!0,Uo();return}ua>vs.min+.05?ua=Math.max(vs.min,ua-.2):xr>1.25?(xr=Math.max(1.25,xr-.35),Uo()):_d=!0,ch=.6}}var hh=null;function W1(){if(!B.playing||Le==="groom")return;let i=ph();(!hh||hh.d!==i.d)&&(ue("#main b").textContent=i.l,ue("#main").setAttribute("aria-label",i.d)),hh=i}function X1(){let i=26/vs.sh,t=Math.round(jt.x/i)*i,e=Math.round(jt.z/i)*i;Gn.target.position.set(t,1,e),Gn.position.set(t,1,e).addScaledVector(Dd,34),Gn.target.updateMatrixWorld()}var yd=0,vd=0;function No(i){Pn+=i,F1(i),O1(),A1(i),z1(i),H1(i),I1(i),Ct.update(i,jt.x,jt.z,Math.abs(B.speed)),Y1(i),k1(i),vd-=i,vd<0&&(vd=.12,W1()),X1(),G1()}var Cd=!1;function a0(i){if(requestAnimationFrame(a0),Cd||document.hidden)return;let t=Math.min(.05,(i-yd)/1e3||.016),e=(i-yd)/1e3;yd=i,No(t),Tn.render(Un,$e),V1(e)}var q1={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},Mi="clip",wn=null,fh=0,mr=0,gr=0,zi=-1,Pd=!1,Gs=null,ah=0,Md=0;function Y1(i){if(fh-=i,Le!=="groom")return;let t=Ct.tools[Mi];if(zi>=0){zi+=i;let e=Ft(-2.8,3.1,oe(zi/2.8)),n=le.styleTo(e,Pd);if(gr=1,pr(!0,.6),n)for(let s=0;s<5;s++)Ct.shed(Fe((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Fe(0,1,0),B.yaw),Fe(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);zi>3&&(zi=-1,pr(!1),je("style"),Ao(),bi(Pd?"\u5277\u6652\u5587":"\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),B.happy=1)}if(wn){le.pose();let e=wn.x/innerWidth*2-1,n=1-(wn.y-wn.lift)/innerHeight*2;Ws.setFromCamera(new Lt(e,n),$e);let s=le.pick(Ws.ray.origin,Ws.ray.direction,.22);if(Gs=s,fh=1.2,s){ah=.35;let r=q1[Mi],a;if(Mi==="grow"?(a=le.trim(s,r.r,1,i*1.6),a.n&&(je("grow"),mr-=i,mr<0&&(mr=.28,ra()))):Mi==="cut"?(mr-=i,mr<0&&(mr=.17,a=le.trim(s,r.r,r.len),Fm())):(a=le.trim(s,r.r,r.len),pr(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&Mi!=="grow"){gr=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)Ct.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(gr=1)}else(Mi==="clip"||Mi==="shave")&&pr(!0,0)}else zi<0&&pr(!1);ah-=i;for(let e in Ct.tools)Ct.tools[e].visible=e===Mi&&ah>0&&!!Gs;if(Gs&&ah>0){let e=Fe(0,1,0),n=Gs.n;t.position.copy(Gs.p).addScaledVector(n,Mi==="grow"?.16:.1);let s=Fe().copy($e.position).sub(Gs.p).normalize(),r=n.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Fe().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(Ro.makeBasis(o,r,a)),Mi==="cut"){let l=.3*Math.abs(Math.sin(Pn*18))*(wn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else wn&&Mi!=="grow"&&(t.position.x+=Math.sin(Pn*190)*.006)}if(Md-=i,Md<0&&gr){Md=.5;let e=le.trimmed();e.forEach((s,r)=>{s>.7&&je("t"+r)});let n=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;ue("#pct").textContent=Math.round(n*100)+"%",n>.5&&je("half"),!wn&&zi<0&&(gr=0,$1())}}function Z1(){for(let i=0;i<24;i++)Ct.shed(Fe((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Fe(0,1,0),B.yaw),Fe((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function $1(){let i="",t=le.cut,e=!1;for(let n=0;n<t.length;n++)t[n]<255&&(e=!0);if(!e){rs.set("cut",null);return}for(let n=0;n<t.length;n+=8192)i+=String.fromCharCode.apply(null,t.subarray(n,n+8192));rs.set("cut",{n:t.length,d:btoa(i),s:le.furMat.uniforms.uSleek.value})}function J1(){let i=rs.get("cut",null);if(i)try{let t=atob(i.d),e=Math.min(t.length,le.cut.length);for(let n=0;n<e;n++)le.cut[n]=t.charCodeAt(n);le.spreadCut(e),le.furMat.uniforms.uSleek.value=i.s?1:0,le.cutDirty()}catch{}}function Bd(i){Mi=i,Gs=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===i))}document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{ks(),Bd(i.dataset.t),i.blur()}));var Fo={turn(){te.turn=(te.turn||0)+Math.PI/3},pose(){B.act=null,B.rest=B.rest==="sit"?null:"sit",fh=0},shake(){nn("shake")},style(i=!1){zi<0&&((le.furMat.uniforms.uSleek.value||i)&&le.growAll(1),Pd=i,le.furMat.uniforms.uSleek.value=i?1:0,B.act=null,B.rest=null,zi=0)},bare(){Fo.style(!0)},sweep(){Ct.litter()?(hd(),ra(),Ct.sweep(),je("sweep"),bi("\u6383\u4E7E\u6DE8\u5587")):bi("\u672A\u6709\u788E\u6BDB")},regrow(){le.growAll(1),le.furMat.uniforms.uSleek.value=0,gr=1,Ao(),bi("\u5572\u6BDB\u751F\u8FD4\u6652"),ue("#pct").textContent="0%"}};document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{ks(),Fo[i.dataset.g](),i.blur()}));var Vs=ue("#joy"),o0=ue("#knob"),Oo=null;function l0(i){let t=Vs.getBoundingClientRect(),e=t.width/2,n=(i.clientX-t.left-e)/e,s=(i.clientY-t.top-e)/e,r=Math.hypot(n,s),a=Math.min(1,r/.82),o=r?n/r*a:0,l=r?s/r*a:0;An.x=o,An.y=-l,An.run=a>.94,o0.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,Vs.classList.toggle("run",An.run)}Vs.addEventListener("pointerdown",i=>{ks(),Oo=i.pointerId,Vs.setPointerCapture(Oo),Vs.classList.add("on"),l0(i),i.preventDefault()});Vs.addEventListener("pointermove",i=>{i.pointerId===Oo&&l0(i)});var K1=i=>{i.pointerId===Oo&&(Oo=null,An.x=An.y=0,An.run=!1,o0.style.transform="",Vs.classList.remove("on","run"))};for(let i of["pointerup","pointercancel","lostpointercapture"])Vs.addEventListener(i,K1);var Si=new Map,Bo=0,fa=0;ys.addEventListener("pointerdown",i=>{if(ks(),ys.setPointerCapture(i.pointerId),Si.set(i.pointerId,[i.clientX,i.clientY]),Si.size===1&&(Bo=0),Le==="groom"&&B.playing&&Si.size===1&&zi<0){let t=i.pointerType==="touch"?34:0;le.pose(),Ws.setFromCamera(new Lt(i.clientX/innerWidth*2-1,1-(i.clientY-t)/innerHeight*2),$e),le.pick(Ws.ray.origin,Ws.ray.direction,.22)&&(wn={id:i.pointerId,x:i.clientX,y:i.clientY,lift:t},mr=0)}if(Si.size>1&&(wn=null),Si.size===2){let[t,e]=[...Si.values()];fa=Math.hypot(t[0]-e[0],t[1]-e[1]),Bo=99}});ys.addEventListener("pointermove",i=>{let t=Si.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,wn){wn.id===i.pointerId&&(wn.x=i.clientX,wn.y=i.clientY);return}if(Le==="groom"&&Si.size===2&&(te.yaw-=e*.0031,te.pitch=oe(te.pitch+n*.0022,-.12,1.25)),Si.size===1)Bo+=Math.abs(e)+Math.abs(n),Bo>7&&(te.yaw-=e*.0062,te.pitch=oe(te.pitch+n*.0045,-.12,1.25),te.drag=2.5);else if(Si.size===2){let[s,r]=[...Si.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);fa&&c0(fa/a),fa=a}});var c0=i=>{te.dist=oe(te.dist*i,5.4,24)},h0=i=>{if(Si.delete(i.pointerId)){if(wn&&wn.id===i.pointerId){wn=null,fa=0;return}fa=0,i.type==="pointerup"&&Bo<=7&&B.playing&&Le!=="groom"&&j1(i.clientX,i.clientY)}};ys.addEventListener("pointerup",h0);ys.addEventListener("pointercancel",h0);ys.addEventListener("wheel",i=>{c0(Math.exp(oe(i.deltaY,-120,120)*.0012)),i.preventDefault()},{passive:!1});var Ws=new ro;function j1(i,t){Ws.setFromCamera(new Lt(i/innerWidth*2-1,1-t/innerHeight*2),$e),le.skins.forEach(n=>{n.computeBoundingSphere()});let e=Ws.intersectObjects(le.skins,!1)[0];e&&(le.furMat.uniforms.uPet.value.set(e.point.x,e.point.y,e.point.z,le.furMat.uniforms.uPet.value.w),la=1.3,B.idle=0,B.rest==="sleep"&&(B.rest="lie"),je("pet"),Math.random()<.3&&!B.act&&!B.held&&nn("lick"),ra())}var Zm={KeyE:()=>ph().f(),Space:()=>nn("jump"),KeyG:()=>nn("bark"),KeyL:()=>nn("lick"),KeyR:()=>nn("sit"),KeyP:()=>nn("lie"),KeyX:()=>nn("sleep"),KeyC:()=>nn("wash"),KeyT:()=>nn("shake"),KeyZ:()=>nn("roll"),KeyF:()=>nn("dig"),KeyV:()=>nn("beg"),KeyB:()=>Od((B.outfit+1)%4),KeyK:()=>Hd(),KeyM:()=>zd()};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(B.playing&&Le==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[i.code];t?Bd(t):i.code==="KeyR"?Fo.pose():i.code==="KeyT"?Fo.shake():i.code==="KeyK"?Hd():i.code==="KeyM"&&zd();return}if(!B.playing){i.code==="Enter"&&le&&document.activeElement===document.body&&kd();return}An.keys[i.code]=1,!i.repeat&&Zm[i.code]&&!(i.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&Zm[i.code](),/Space|Arrow/.test(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{delete An.keys[i.code]});addEventListener("blur",()=>{An.keys={}});for(let i of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.target.closest("#tasks,#shot")||i.preventDefault()},{passive:!1});var $m=0;document.addEventListener("touchend",i=>{let t=Date.now();t-$m<320&&!i.target.closest("button,a")&&i.preventDefault(),$m=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("click",()=>{nn(i.dataset.a),i.blur()}));ue("#main").addEventListener("click",()=>{ph().f(),ue("#main").blur()});ue("#wear").addEventListener("click",()=>{ra(),Od((B.outfit+1)%4),ue("#wear").blur()});ue("#more").addEventListener("click",()=>{let i=document.body.classList.toggle("acts");ue("#more").setAttribute("aria-expanded",i),i&&(_r||innerHeight<600)&&ue("#tasks").classList.remove("open"),ue("#more").blur()});ue("#th").addEventListener("click",()=>{let i=ue("#tasks").classList.toggle("open");ue("#th").setAttribute("aria-expanded",i),i&&(_r||innerHeight<600)&&document.body.classList.remove("acts"),ue("#th").blur()});function zd(){Am(!hn),ue("#mute").setAttribute("aria-pressed",hn),ue("#mute").textContent=hn?"\u958B\u8072":"\u975C\u97F3"}ue("#mute").addEventListener("click",()=>{ks(),zd(),ue("#mute").blur()});var u0=null;function Hd(){No(1e-4),Tn.render(Un,$e),ys.toBlob(i=>{if(!i)return;u0=i;let t=ue("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(i),ue("#save").href=t.src,ue("#shot").classList.add("on")},"image/jpeg",.93),Um(),(Le==="home"?Math.hypot(jt.x+14,jt.z+12)<6:Le==="walk"||le.trimmed()[0]>.1)&&je("photo")}ue("#photo").addEventListener("click",()=>{Hd(),ue("#photo").blur()});ue("#shut").addEventListener("click",()=>ue("#shot").classList.remove("on"));ue("#share").addEventListener("click",async()=>{try{let i=new File([u0],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[i]})?await navigator.share({files:[i]}):ue("#save").click()}catch{}});ys.addEventListener("webglcontextlost",i=>{i.preventDefault(),ue("#lost").classList.add("on")});function kd(){ks(),cd(1),B.playing=!0,B.happy=1,document.body.classList.add("play"),te.dist=Le==="groom"?$e.aspect<1?13:11.5:$e.aspect<1?15:13.5,te.pitch=Le==="groom"?.16:.24,B.rest=Le==="groom"?null:"sit",dd(Le==="walk"),Le==="groom"?(te.yaw=B.yaw+.9,Ad(0),gr=1,bi("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB")):(Ad(B.want),Le==="walk"&&bi(_r?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857")),!_r&&Le!=="groom"&&document.body.classList.add("acts"),Nd(),document.activeElement?.blur()}ue("#go").addEventListener("click",()=>{le&&kd()});var ca={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]};function Q1(i){Un.background=new ie(i.bg),Un.fog=i.fog?new Ia(...i.fog):null,Un.environmentIntensity=i.env,Gn.intensity=i.sunI,bd.intensity=i.fog?.55:.32,bd.groundColor.setHex(i.fog?8358506:13212266),$e.far=i.far,$e.updateProjectionMatrix();let t=le.furMat.uniforms;t.uSunC.value.setRGB(...i.sun),t.uSky.value.setRGB(...i.sky),t.uGnd.value.setRGB(...i.gnd),t.uFill.value.setRGB(...i.fill)}function Id(i){if(ca[i]||(i="home"),i!==Le){B.held&&n0(),Le=i,Ct=w1(i);for(let t in Io)Io[t].root.visible=t===i;document.body.dataset.mode=i,Q1(Ct.light),i==="home"&&!Ct.hung&&(Ct.hung=!0,dh(),tM()),Ct.onScare=()=>{zm(),B.happy=1,je("bird")},jt.set(Ct.start.x,0,Ct.start.z),B.yaw=Ct.start.yaw,B.ground=jt.y=s0(),B.speed=0,B.act=B.auto=null,B.jumpY=0,B.rest=i==="groom"?null:"sit",B.happy=.8,le.snap(ti[B.rest||"stand"]),Rd.copy(jt),Po.set(0,0,0),te.tgt.set(jt.x,jt.y+2.6,jt.z),te.yaw=B.yaw+(i==="groom"?.55:.12),te.pitch=.1,te.dist=$e.aspect<1?14.5:12.5,te.ex=0,te.r=null,wn=null,Gs=null,zi=-1,hh=null,B.want!=null&&Ad(i==="groom"?0:B.want),Lo=jm[i],ss=rs.get(uh("prog"),{}),lh=rs.get(uh("sets"),{}),Nd(),ue("#title h1").textContent=ca[i][0],ue("#title p").textContent=ca[i][1],ue("#go").textContent=ca[i][2],document.title=ca[i][0],document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===i)),ch=2}}document.querySelectorAll("[data-m]").forEach(i=>i.addEventListener("click",async()=>{if(!(!le||i.dataset.m===Le)){ue("#go").disabled=!0,ue("#go").textContent="\u53BB\u7DCA\u2026",await new Promise(t=>setTimeout(t,40)),Id(i.dataset.m);try{history.replaceState(null,"",Le==="home"?location.pathname+location.search:"#"+Le)}catch{}ue("#go").disabled=!1,i.blur()}}));document.querySelectorAll("[data-d]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.d===Sd),i.addEventListener("click",()=>{if(i.dataset.d===Sd)return;rs.set("model",i.dataset.d),ue("#go").disabled=!0,ue("#go").textContent="\u63DB\u7DCA\u72D7\u4ED4\u2026";let t=new URL(location.href);t.searchParams.delete("dog"),history.replaceState(null,"",t),setTimeout(()=>location.reload(),60)})});ue("#back").addEventListener("click",()=>{B.playing=!1,An.x=An.y=0,wn=null,pr(!1),dd(!1),document.body.classList.remove("play","acts"),ue("#tasks").classList.remove("open"),te.pitch=.1,te.dist=$e.aspect<1?14.5:12.5,B.act=null,B.auto=null,B.rest=Le==="groom"?null:"sit",te.yaw=B.yaw+.3,ue("#back").blur()});function tM(){let i=new Ln(17,.8076923076923077,.1,100),t=le.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([e,n,s,r],a)=>{le.outfit(e),le.snap({...ti[n],jaw:.62,tongue:.62,headRoll:r*.6}),le.root.position.set(-14,.16,-12),le.root.rotation.y=s,le.solve(1,.016,{x:0,y:0}),Gn.target.position.set(-14,1,-12),Gn.position.copy(Gn.target.position).addScaledVector(Dd,34),Gn.target.updateMatrixWorld(),i.position.set(-13.2,4.3,5.5),i.lookAt(-14,n==="lie"?1.6:2.6,-12);let o=new Yn(420,520,{samples:4,type:ai});t.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,Tn.setRenderTarget(o),Tn.render(Un,i),Tn.setRenderTarget(null),Ct.frames[a].material.map=o.texture,Ct.frames[a].material.needsUpdate=!0})}var Jm=()=>new Promise(i=>setTimeout(i,0));(async()=>{await Jm();let i=+(fd.get("n")||vs.n[_r?0:1]);r0=Math.pow(i/Ld.std.n[_r?0:1],-.55),le=await ym({count:i,seg:vs.seg[_r?0:1],progress:async t=>{ue("#bar i").style.width=t*100+"%",await Jm()}}),Un.add(le.group),le.furMat.uniforms.uSun.value.copy(Dd),J1(),B.want=fd.has("outfit")?+fd.get("outfit"):rs.get("outfit",3),Id(location.hash.slice(1)||"home"),No(.016),Tn.render(Un,$e),ue("#bar").hidden=!0,ue("#go").disabled=!1,ue("#go").textContent=ca[Le][2],window.__g={get W(){return Ct},get mode(){return Le},setMode:Id,setTool:Bd,GA:Fo,st:B,view:te,pos:jt,D:le,act:nn,near:ph,wear:Od,input:An,R:Tn,step:No,start:kd,get prog(){return ss},cam:$e,scene:Un,get q(){return ua},get dpr(){return xr},sim(t){Cd=!0;for(let e=0;e<t*60;e++)No(1/60);Tn.render(Un,$e),Tn.getContext().finish()},live(){Cd=!1}},window.ready=1,requestAnimationFrame(a0)})().catch(i=>{ue("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(i)})});export default eM();
