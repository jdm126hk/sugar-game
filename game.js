var ti=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var u0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function d0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function p0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){let i=Ra("canvas");return i.style.display="block",i}function Ca(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function fp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=fp(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=fp(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in Gd||(Gd[t]=!0,de(...i))}function pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Te(i,t,e){return Math.max(t,Math.min(e,i))}function m0(i,t){return(i%t+t)%t}function gh(i,t,e){return(1-e)*i+e*t}function zc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function g0(){let i={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===We&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===We&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ta]:{primaries:t,whitePoint:n,transfer:Aa,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:We,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Lh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$s.fromArray(i,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function D0(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ds,o),l===null)return null;sl.copy(o),sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sl);return c<e.near||c>e.far?null:{distance:c,point:sl.clone(),object:i}}function rl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ko),i.getVertexAttribute("position",l,jo),i.getVertexAttribute("position",c,Qo);let h=D0(i,t,e,n,Ko,jo,Qo,of);if(h){let u=new q;La.getBarycoord(of,Ko,jo,Qo,u),s&&(i.getVertexAttribute("uv",o,tl),i.getVertexAttribute("uv",l,el),i.getVertexAttribute("uv",c,nl),h.uv=new Lt().addScaledVector(tl,u.x).addScaledVector(el,u.y).addScaledVector(nl,u.z)),r&&(i.getVertexAttribute("uv1",o,tl),i.getVertexAttribute("uv1",l,el),i.getVertexAttribute("uv1",c,nl),h.uv1=new Lt().addScaledVector(tl,u.x).addScaledVector(el,u.y).addScaledVector(nl,u.z)),a&&(i.getVertexAttribute("normal",o,sf),i.getVertexAttribute("normal",l,rf),i.getVertexAttribute("normal",c,af),h.normal=new q().addScaledVector(sf,u.x).addScaledVector(rf,u.y).addScaledVector(af,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new q,materialIndex:0};La.getNormal(Ko,jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}function xf(i,t,e,n,s,r,a){let o=$h.distanceSqToPoint(i);if(o<e){let l=new q;$h.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Pu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function vf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function O0(i,t){let e=1-i;return e*e*t}function B0(i,t){return 2*(1-i)*i*t}function z0(i,t){return i*i*t}function ba(i,t,e,n){return O0(i,t)+B0(i,e)+z0(i,n)}function H0(i,t){let e=1-i;return e*e*e*t}function k0(i,t){let e=1-i;return 3*e*e*i*t}function G0(i,t){return 3*(1-i)*i*i*t}function V0(i,t){return i*i*i*t}function Ea(i,t,e,n,s){return H0(i,t)+k0(i,e)+G0(i,n)+V0(i,s)}function W0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return qa(r,a,e,o,l,c,0),a}function yp(i,t,e,n,s){let r;if(s===ag(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mf(a/n|0,i[a],i[a+1],r);return r&&Wr(r,r.next)&&(Za(r),r=r.next),r}function er(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wr(e,e.next)||sn(e.prev,e,e.next)===0)){if(Za(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?q0(i,n,s,r):X0(i)){t.push(l.i,i.i,c.i),Za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Y0(er(i),t),qa(i,t,e,n,s,r,2)):a===2&&Z0(i,t,e,n,s,r):qa(er(i),t,e,n,s,r,1);break}}}function X0(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Sa(s,o,r,l,a,c,x.x,x.y)&&sn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function q0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),x=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),m=Jh(f,x,t,e,n),v=Jh(y,p,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=m&&M&&M.z<=v;){if(A.x>=f&&A.x<=y&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&Sa(o,h,l,u,c,d,A.x,A.y)&&sn(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=y&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&Sa(o,h,l,u,c,d,A.x,A.y)&&sn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Sa(o,h,l,u,c,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Y0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wr(n,s)&&Mp(n,e,e.next,s)&&Ya(n,s)&&Ya(s,n)&&(t.push(n.i,e.i,s.i),Za(e),Za(e.next),e=i=s),e=e.next}while(e!==i);return er(e)}function Z0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ig(a,o)){let l=Sp(a,o);a=er(a,a.next),l=er(l,l.next),qa(a,t,e,n,s,r,0),qa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ng(c))}s.sort(J0);for(let r=0;r<s.length;r++)e=K0(s[r],e);return e}function J0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function K0(i,t){let e=j0(i,t);if(!e)return t;let n=Sp(e,i);return er(n,n.next),er(e,e.next)}function j0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Wr(i,e))return e;do{if(Wr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Ya(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Q0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Q0(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function tg(i,t,e,n){let s=i;do s.z===0&&(s.z=Jh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,eg(s)}function eg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Jh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ng(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sa(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&vp(i,t,e,n,s,r,a,o)}function ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sg(i,t)&&(Ya(i,t)&&Ya(t,i)&&rg(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||Wr(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wr(i,t){return i.x===t.x&&i.y===t.y}function Mp(i,t,e,n){let s=dl(sn(i,t,e)),r=dl(sn(i,t,n)),a=dl(sn(e,n,i)),o=dl(sn(e,n,t));return!!(s!==r&&a!==o||s===0&&ul(i,e,t)||r===0&&ul(i,n,t)||a===0&&ul(e,i,n)||o===0&&ul(e,t,n))}function ul(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dl(i){return i>0?1:i<0?-1:0}function sg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ya(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sp(i,t){let e=Kh(i.i,i.x,i.y),n=Kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mf(i,t,e,n){let s=Kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ag(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Sf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function lg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function cg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ef(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function fg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function pg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=bp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=fg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function wf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Lf(i,t){return i.distance-t.distance}function nu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nu(r[a],t,e,!0)}}function Nu(i,t,e,n){let s=bg(n);switch(e){case Su:return i*t;case rc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case dc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case pc:case gc:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:case po:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Bc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bg(i){switch(i){case Jn:case _u:return{byteLength:1,components:1};case $r:case yu:case ri:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Oi:case nc:case Kn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Df,su,Nf,rr,Uf,Yr,Ds,xn,Ce,ar,Zr,ru,au,ou,Ff,or,Of,Bf,zf,Hf,kf,Gf,Vf,Wf,lu,cu,Xf,qf,Yf,Zf,$f,Jf,Kf,jf,Qf,yl,vl,Ml,Nr,Sl,bl,El,wl,tc,tp,ep,$i,hu,uu,du,ao,fu,pu,mu,Wh,np,gu,fs,Ns,oo,lo,di,ci,Tl,rn,ec,xu,Wn,ip,lr,Jn,_u,yu,$r,nc,Oi,Kn,ri,ic,sc,cr,vu,Mu,Su,bu,mi,Xi,Ji,rc,ac,Us,oc,lc,co,ho,uo,fo,cc,hc,uc,dc,fc,pc,mc,gc,xc,po,_c,yc,vc,Mc,Sc,bc,Ec,wc,Tc,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Nc,Uc,Fc,Oc,mo,Bc,wa,Al,xl,Xh,qh,Yh,Zh,sp,go,rp,ai,hn,Ta,Aa,We,_l,ap,op,lp,cp,Eu,hp,up,wu,Tu,Au,Ru,Cu,hi,Ur,f0,Gd,Fr,mp,qi,On,mh,Rl,Uu,Lt,Ln,Fu,q,xh,Vd,Ou,_e,_h,Wd,Xd,Pe,yr,Cl,x0,Or,_0,vh,Xn,Bu,Ne,Pl,qn,Pa,Il,Ql,xe,vr,wi,y0,v0,Ss,Ho,ei,qd,Yd,zn,Br,M0,Zd,Mr,as,ko,pa,S0,b0,$d,Jd,Kd,jd,E0,Sr,Mh,Sh,bh,on,we,w0,zr,_p,Ti,Ys,ie,Bn,Ia,js,Ai,os,wh,ls,br,Er,Qd,Th,Ah,Rh,Ch,Ph,Ih,La,Pi,cs,Ri,Go,wr,Tr,Ar,bs,Es,Zs,ma,Vo,Wo,$s,T0,fn,Xo,A0,De,Qs,Da,fe,R0,ga,Dh,Ii,C0,li,Nh,Rr,ni,xa,Gi,qo,Yo,Ue,Ll,Vn,Li,Uh,P0,I0,Ci,L0,Yi,hs,Fh,Zo,$o,tr,Yn,ef,Js,Jo,nf,Ko,jo,Qo,sf,rf,af,tl,el,nl,Oh,il,of,sl,qt,_a,lf,cf,hf,ya,al,Bh,uf,zh,Na,Hr,kr,df,N0,Ua,Ts,Cr,ff,ol,pf,U0,va,Ma,$n,Ks,F0,ll,As,mf,Dl,Gr,gf,$h,cl,hl,Fa,Oa,fi,ds,Ba,za,Cn,Di,Ni,ke,Rs,ii,Vr,Nl,_f,yf,Hh,kh,Gh,Ui,Ha,Ul,ka,Fl,Ga,Va,Wa,Ol,Bl,Xa,Fi,jh,Wi,$a,og,nr,Ge,ir,$e,Cs,Zi,kc,ug,dg,pi,zl,an,gn,Ja,Hl,kl,Ps,Gl,Vl,Wl,Xl,si,Is,ql,Yl,Zl,Ka,Ls,$l,Jl,Ep,Kl,Xr,ja,Vh,Af,Rf,Qa,pl,ml,Vi,to,ws,Cf,Pf,In,Qh,eo,no,tu,io,so,sr,Ir,Lr,qr,jl,Lu,mg,Du,gg,xg,_g,yg,vg,Mg,Sg,gl,eu,tn,nM,If,ro,zu,iu,Hu=ti(()=>{Df=0,su=1,Nf=2,rr=1,Uf=2,Yr=3,Ds=0,xn=1,Ce=2,ar=0,Zr=1,ru=2,au=3,ou=4,Ff=5,or=100,Of=101,Bf=102,zf=103,Hf=104,kf=200,Gf=201,Vf=202,Wf=203,lu=204,cu=205,Xf=206,qf=207,Yf=208,Zf=209,$f=210,Jf=211,Kf=212,jf=213,Qf=214,yl=0,vl=1,Ml=2,Nr=3,Sl=4,bl=5,El=6,wl=7,tc=0,tp=1,ep=2,$i=0,hu=1,uu=2,du=3,ao=4,fu=5,pu=6,mu=7,Wh="attached",np="detached",gu=300,fs=301,Ns=302,oo=303,lo=304,di=1e3,ci=1001,Tl=1002,rn=1003,ec=1004,xu=1005,Wn=1006,ip=1007,lr=1008,Jn=1009,_u=1010,yu=1011,$r=1012,nc=1013,Oi=1014,Kn=1015,ri=1016,ic=1017,sc=1018,cr=1020,vu=35902,Mu=35899,Su=1021,bu=1022,mi=1023,Xi=1026,Ji=1027,rc=1028,ac=1029,Us=1030,oc=1031,lc=1033,co=33776,ho=33777,uo=33778,fo=33779,cc=35840,hc=35841,uc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37488,xc=37489,po=37490,_c=37491,yc=37808,vc=37809,Mc=37810,Sc=37811,bc=37812,Ec=37813,wc=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Lc=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,mo=36285,Bc=36286,wa=2300,Al=2301,xl=2302,Xh=2303,qh=2400,Yh=2401,Zh=2402,sp=3200,go=0,rp=1,ai="",hn="srgb",Ta="srgb-linear",Aa="linear",We="srgb",_l=7680,ap=519,op=512,lp=513,cp=514,Eu=515,hp=516,up=517,wu=518,Tu=519,Au=35044,Ru=35048,Cu="300 es",hi=2e3,Ur=2001;f0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(f0.Float16Array=Float16Array);Gd={},Fr=null;mp={[yl]:yl,[Ml]:El,[Sl]:Sl,[Nr]:bl,[vl]:vl,[El]:Ml,[wl]:wl,[bl]:Nr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=Math.PI/180,Rl=180/Math.PI;Uu=class Uu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uu.prototype.isVector2=!0;Lt=Uu,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],x=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==x){let p=l*d+c*f+h*x+u*y;p<0&&(d=-d,f=-f,x=-x,y=-y,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+x*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*d,t[e+1]=l*x+h*d+c*u-o*f,t[e+2]=c*x+h*f+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fu=class Fu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fu.prototype.isVector3=!0;q=Fu,xh=new q,Vd=new Ln,Ou=class Ou{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],y=s[0],p=s[3],m=s[6],v=s[1],A=s[4],M=s[7],C=s[2],E=s[5],g=s[8];return r[0]=a*y+o*v+l*C,r[3]=a*p+o*A+l*E,r[6]=a*m+o*M+l*g,r[1]=c*y+h*v+u*C,r[4]=c*p+h*A+u*E,r[7]=c*m+h*M+u*g,r[2]=d*y+f*v+x*C,r[5]=d*p+f*A+x*E,r[8]=d*m+f*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_h.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ou.prototype.isMatrix3=!0;_e=Ou,_h=new _e,Wd=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe=g0();Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=Ra("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},x0=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yh(s[a].image)):r.push(yh(s[a]))}else r=yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};_0=0,vh=new q,Xn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=Wn,a=lr,o=mi,l=Jn,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=ps(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=gu;Xn.DEFAULT_ANISOTROPY=1;Bu=class Bu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,C=(m+1)/2,E=(h+d)/4,g=(u+y)/4,_=(x+p)/4;return A>M&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=g/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=_/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=g/r,s=_/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;Ne=Bu,Pl=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Il=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Ql=class Ql{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,x,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,x=c*h,y=c*u;e[0]=d+y*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,x=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,x=o*h,y=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,x=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(y0,t,v0)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ss.crossVectors(n,ei),Ss.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ss.crossVectors(n,ei)),Ss.normalize(),Ho.crossVectors(ei,Ss),s[0]=Ss.x,s[4]=Ho.x,s[8]=ei.x,s[1]=Ss.y,s[5]=Ho.y,s[9]=ei.y,s[2]=Ss.z,s[6]=Ho.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],y=n[6],p=n[10],m=n[14],v=n[3],A=n[7],M=n[11],C=n[15],E=s[0],g=s[4],_=s[8],I=s[12],S=s[1],F=s[5],X=s[9],k=s[13],Z=s[2],$=s[6],et=s[10],j=s[14],rt=s[3],at=s[7],dt=s[11],bt=s[15];return r[0]=a*E+o*S+l*Z+c*rt,r[4]=a*g+o*F+l*$+c*at,r[8]=a*_+o*X+l*et+c*dt,r[12]=a*I+o*k+l*j+c*bt,r[1]=h*E+u*S+d*Z+f*rt,r[5]=h*g+u*F+d*$+f*at,r[9]=h*_+u*X+d*et+f*dt,r[13]=h*I+u*k+d*j+f*bt,r[2]=x*E+y*S+p*Z+m*rt,r[6]=x*g+y*F+p*$+m*at,r[10]=x*_+y*X+p*et+m*dt,r[14]=x*I+y*k+p*j+m*bt,r[3]=v*E+A*S+M*Z+C*rt,r[7]=v*g+A*F+M*$+C*at,r[11]=v*_+A*X+M*et+C*dt,r[15]=v*I+A*k+M*j+C*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],y=t[7],p=t[11],m=t[15],v=l*f-c*d,A=o*f-c*u,M=o*d-l*u,C=a*f-c*h,E=a*d-l*h,g=a*u-o*h;return e*(y*v-p*A+m*M)-n*(x*v-p*C+m*E)+s*(x*A-y*C+m*g)-r*(x*M-y*E+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],y=t[13],p=t[14],m=t[15],v=e*o-n*a,A=e*l-s*a,M=e*c-r*a,C=n*l-s*o,E=n*c-r*o,g=s*c-r*l,_=h*y-u*x,I=h*p-d*x,S=h*m-f*x,F=u*p-d*y,X=u*m-f*y,k=d*m-f*p,Z=v*k-A*X+M*F+C*S-E*I+g*_;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/Z;return t[0]=(o*k-l*X+c*F)*$,t[1]=(s*X-n*k-r*F)*$,t[2]=(y*g-p*E+m*C)*$,t[3]=(d*E-u*g-f*C)*$,t[4]=(l*S-a*k-c*I)*$,t[5]=(e*k-s*S+r*I)*$,t[6]=(p*M-x*g-m*A)*$,t[7]=(h*g-d*M+f*A)*$,t[8]=(a*X-o*S+c*_)*$,t[9]=(n*S-e*X-r*_)*$,t[10]=(x*E-y*M+m*v)*$,t[11]=(u*M-h*E-f*v)*$,t[12]=(o*I-a*F-l*_)*$,t[13]=(e*F-n*I+s*_)*$,t[14]=(y*A-x*C-p*v)*$,t[15]=(h*C-u*A+d*v)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,y=a*h,p=a*u,m=o*u,v=l*c,A=l*h,M=l*u,C=n.x,E=n.y,g=n.z;return s[0]=(1-(y+m))*C,s[1]=(f+M)*C,s[2]=(x-A)*C,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(x+A)*g,s[9]=(p-v)*g,s[10]=(1-(d+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,y;if(l)x=r/(a-r),y=a*r/(a-r);else if(o===hi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ur)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,y;if(l)x=1/(a-r),y=a/(a-r);else if(o===hi)x=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ur)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ql.prototype.isMatrix4=!0;xe=Ql,vr=new q,wi=new xe,y0=new q(0,0,0),v0=new q(1,1,1),Ss=new q,Ho=new q,ei=new q,qd=new xe,Yd=new Ln,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},M0=0,Zd=new q,Mr=new Ln,as=new xe,ko=new q,pa=new q,S0=new q,b0=new Ln,$d=new q(1,0,0),Jd=new q(0,1,0),Kd=new q(0,0,1),jd={type:"added"},E0={type:"removed"},Sr={type:"childadded",child:null},Mh={type:"childremoved",child:null},Sh=!0,bh=!0,on=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new zn,n=new Ln,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new _e}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(pa,ko,this.up):as.lookAt(ko,pa,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(as),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E0),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,S0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=t}};on.DEFAULT_UP=new q(0,1,0);we=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new we;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Ys={h:0,s:0,l:0};ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Pe.workingColorSpace){if(t=m0(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eh(a,r,t+1/3),this.g=Eh(a,r,t),this.b=Eh(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=_p[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Pe.workingToColorSpace(Bn.copy(this),t),Math.round(Te(Bn.r*255,0,255))*65536+Math.round(Te(Bn.g*255,0,255))*256+Math.round(Te(Bn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=hn){Pe.workingToColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Ys),Ti.s===0&&(Ti.h=Ys.h),Ys.s===0&&(Ys.h=Ti.h);let n=gh(Ti.h,Ys.h,e),s=gh(Ti.s,Ys.s,e),r=gh(Ti.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new ie;ie.NAMES=_p;Ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},js=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new q,os=new q,wh=new q,ls=new q,br=new q,Er=new q,Qd=new q,Th=new q,Ah=new q,Rh=new q,Ch=new Ne,Ph=new Ne,Ih=new Ne,La=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ai.subVectors(s,e),os.subVectors(n,e),wh.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(os),l=Ai.dot(wh),c=os.dot(os),h=os.dot(wh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(a,ls.y),l.addScaledVector(o,ls.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,n,s){return Ai.subVectors(n,e),os.subVectors(t,e),Ai.cross(os).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),os.subVectors(this.a,this.b),Ai.cross(os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Er.subVectors(r,n),Th.subVectors(t,n);let l=br.dot(Th),c=Er.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,s);let h=br.dot(Ah),u=Er.dot(Ah);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(br,a);Rh.subVectors(t,r);let f=br.dot(Rh),x=Er.dot(Rh);if(x>=0&&f<=x)return e.copy(r);let y=f*c-l*x;if(y<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Er,o);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return Qd.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Qd,o);let m=1/(p+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(br,a).addScaledVector(Er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ma),Vo.subVectors(this.max,ma),wr.subVectors(t.a,ma),Tr.subVectors(t.b,ma),Ar.subVectors(t.c,ma),!Lh(T0,wr,Tr,Ar,Vo)))return!1;bs.subVectors(Tr,wr),Es.subVectors(Ar,Tr),Zs.subVectors(wr,Ar);let e=[0,-bs.z,bs.y,0,-Es.z,Es.y,0,-Zs.z,Zs.y,bs.z,0,-bs.x,Es.z,0,-Es.x,Zs.z,0,-Zs.x,-bs.y,bs.x,0,-Es.y,Es.x,0,-Zs.y,Zs.x,0];return Lh(e,wr,Tr,Ar,Vo)?(Wo.crossVectors(bs,Es),e=[Wo.x,Wo.y,Wo.z],Lh(e,wr,Tr,Ar,Vo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},cs=[new q,new q,new q,new q,new q,new q,new q,new q],Ri=new q,Go=new Pi,wr=new q,Tr=new q,Ar=new q,bs=new q,Es=new q,Zs=new q,ma=new q,Vo=new q,Wo=new q,$s=new q,T0=[1,0,0,0,1,0,0,0,1];fn=new q,Xo=new Lt,A0=0,De=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?Hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xp(t,this.array)}},Qs=class extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Da=class extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}},fe=class extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}},R0=new Pi,ga=new q,Dh=new q,Ii=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):R0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Dh)),this.expandByPoint(ga.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},C0=0,li=new xe,Nh=new on,Rr=new q,ni=new Pi,xa=new Pi,Gi=new q,qo=new q,Yo=new q,Ue=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d0(t)?Da:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,ni.min),Yo.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(qo.addVectors(ni.min,xa.min),Yo.addVectors(ni.max,xa.max),ni.expandByPoint(qo),ni.expandByPoint(Yo)):(ni.expandByPoint(xa.min),ni.expandByPoint(xa.max))}ni.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gi.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Gi.add(Rr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new De(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new q,l[I]=new q;let h=new q,u=new q,d=new q,f=new Lt,x=new Lt,y=new Lt,p=new q,m=new q;function v(I,S,F){c[I]=c[S]=c[F]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,I),x.fromBufferAttribute(r,S),y.fromBufferAttribute(r,F),u.sub(h),d.sub(h),x.sub(f),y.sub(f);let X=1/(x.x*y.y-y.x*x.y);isFinite(X)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(X),m.copy(d).multiplyScalar(x.x).addScaledVector(u,-y.x).multiplyScalar(X),o[I].add(p),o[S].add(p),o[F].add(p),l[I].add(m),l[S].add(m),l[F].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,S=A.length;I<S;++I){let F=A[I],X=F.start,k=F.count;for(let Z=X,$=Math.min(t.count,X+k);Z<$;Z+=3)v(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let M=new q,C=new q,E=new q,g=new q;function _(I){E.fromBufferAttribute(s,I),g.copy(E);let S=o[I];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),C.crossVectors(g,S);let X=C.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,X)}for(let I=0,S=n.count;I<S;++I)c[I]&&_(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,h=new q,u=new q;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),y=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new De(d,h,u)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ll=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Au,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=tf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Vn=new q,Li=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xp(t,this.data.array)}},Uh=new q,P0=new q,I0=new _e,Ci=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(P0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||I0.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},L0=0,Yi=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Zr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ci().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hs=new q,Fh=new q,Zo=new q,$o=new q,tr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fh.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(Fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zo),o=$o.dot(this.direction),l=-$o.dot(Zo),c=$o.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector(Zo,d),f}intersectSphere(t,e){if(t.radius<0)return null;hs.subVectors(t.center,this.origin);let n=hs.dot(this.direction),s=hs.dot(hs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,x=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,A=n.z-a.z,M=Math.abs(l),C=Math.abs(c),E=Math.abs(h),g,_,I,S,F,X,k,Z,$,et,j,rt;if(M>=C&&M>=E?(I=l,X=u,$=x,rt=m,l>=0?(g=c,_=h,S=d,F=f,k=y,Z=p,et=v,j=A):(g=h,_=c,S=f,F=d,k=p,Z=y,et=A,j=v)):C>=E?(I=c,X=d,$=y,rt=v,c>=0?(g=h,_=l,S=f,F=u,k=p,Z=x,et=A,j=m):(g=l,_=h,S=u,F=f,k=x,Z=p,et=m,j=A)):(I=h,X=f,$=p,rt=A,h>=0?(g=l,_=c,S=u,F=d,k=x,Z=y,et=m,j=v):(g=c,_=l,S=d,F=u,k=y,Z=x,et=v,j=m)),I===0)return null;let at=g/I,dt=_/I,bt=1/I,_t=S-at*X,It=F-dt*X,T=k-at*$,W=Z-dt*$,P=et-at*rt,O=j-dt*rt,R=P*W-O*T,U=_t*O-It*P,ct=T*It-W*_t;if(s){if(R<0||U<0||ct<0)return null}else if((R<0||U<0||ct<0)&&(R>0||U>0||ct>0))return null;let ht=R+U+ct;if(ht===0)return null;let Et=bt*(R*X+U*$+ct*rt);return(ht>0?Et<0:Et>0)?null:this.at(Et/ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ef=new xe,Js=new tr,Jo=new Ii,nf=new q,Ko=new q,jo=new q,Qo=new q,sf=new q,rf=new q,af=new q,tl=new Lt,el=new Lt,nl=new Lt,Oh=new Ne,il=new Ne,of=new q,sl=new q,qt=class extends on{constructor(t=new Ue,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){il.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Oh.fromBufferAttribute(a[c],e),o?il.addScaledVector(Oh,u):il.addScaledVector(Oh.sub(n),u))}n.add(il)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Jo.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Jo,nf)===null||Js.origin.distanceToSquared(nf)>(t.far-t.near)**2))&&(ef.copy(r).invert(),Js.copy(t.ray).applyMatrix4(ef),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,C=A;M<C;M+=3){let E=o.getX(M),g=o.getX(M+1),_=o.getX(M+2);s=rl(this,m,t,n,c,h,u,E,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){let v=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=rl(this,a,t,n,c,h,u,v,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,y=d.length;x<y;x++){let p=d[x],m=a[p.materialIndex],v=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,C=A;M<C;M+=3){let E=M,g=M+1,_=M+2;s=rl(this,m,t,n,c,h,u,E,g,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=x,m=y;p<m;p+=3){let v=p,A=p+1,M=p+2;s=rl(this,a,t,n,c,h,u,v,A,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};_a=new Ne,lf=new Ne,cf=new Ne,hf=new Ne,ya=new Ne,al=new q,Bh=new Ii,uf=new xe,zh=new tr,Na=class extends qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ii),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,al),this.boundingSphere.expandByPoint(al)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),t.ray.intersectsSphere(Bh)!==!1&&(uf.copy(s).invert(),zh.copy(t.ray).applyMatrix4(uf),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ya.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ya),n.x=ya.x,n.y=ya.y,n.z=ya.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ne,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===np?this.bindMatrixInverse.copy(this.bindMatrix).invert():de("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;lf.fromBufferAttribute(s.attributes.skinIndex,t),cf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(_a.copy(e),e.set(0,0,0,0)):(_a.set(e.x,e.y,e.z,1),e.set(0,0,0)),_a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cf.getComponent(r);if(a!==0){let o=lf.getComponent(r);hf.copy(_a).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(hf,a)}}return e.isVector4&&(e.w=_a.w),e.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends on{constructor(){super(),this.isBone=!0,this.type="Bone"}},kr=class extends Xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=rn,h=rn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},df=new xe,N0=new xe,Ua=class i{constructor(t=[],e=[]){this.uuid=ps(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){de("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new xe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:N0;df.multiplyMatrices(o,e[r]),df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new kr(e,t,t,mi,Kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(de("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new xe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ts=class extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new xe,ff=new xe,ol=[],pf=new Pi,U0=new xe,va=new qt,Ma=new Ii,$n=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),pf.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Cr),Ma.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),ff.multiplyMatrices(n,Cr),va.matrixWorld=ff,va.raycast(t,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=r,l.object=this,e.push(l)}ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,rc,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new Ii,F0=new Lt(.5,.5),ll=new q,As=class{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],y=r[9],p=r[10],m=r[11],v=r[12],A=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,m-x,C-v).normalize(),s[1].setComponents(c+a,f+h,m+x,C+v).normalize(),s[2].setComponents(c+o,f+u,m+y,C+A).normalize(),s[3].setComponents(c-o,f-u,m-y,C-A).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,f-d,m-p,C-M).normalize();else if(s[4].setComponents(c-l,f-d,m-p,C-M).normalize(),e===hi)s[5].setComponents(c+l,f+d,m+p,C+M).normalize();else if(e===Ur)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=F0.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ll.x=s.normal.x>0?t.max.x:t.min.x,ll.y=s.normal.y>0?t.max.y:t.min.y,ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new xe,Dl=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Gr=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gf=new xe,$h=new tr,cl=new Ii,hl=new q,Fa=class extends on{constructor(t=new Ue,e=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(s),cl.radius+=r,t.ray.intersectsSphere(cl)===!1)return;gf.copy(s).invert(),$h.copy(t.ray).applyMatrix4(gf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,y=f;x<y;x++){let p=c.getX(x);hl.fromBufferAttribute(u,p),xf(hl,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=d,y=f;x<y;x++)hl.fromBufferAttribute(u,x),xf(hl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Oa=class extends Xn{constructor(t=[],e=fs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends Xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Xn{constructor(t,e,n=Oi,s,r,a,o=rn,l=rn,c,h=Xi,u=1){if(h!==Xi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends ds{constructor(t,e=Oi,n=fs,s,r,a=rn,o=rn,l,c=Xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function x(y,p,m,v,A,M,C,E,g,_,I){let S=M/g,F=C/_,X=M/2,k=C/2,Z=E/2,$=g+1,et=_+1,j=0,rt=0,at=new q;for(let dt=0;dt<et;dt++){let bt=dt*F-k;for(let _t=0;_t<$;_t++){let It=_t*S-X;at[y]=It*v,at[p]=bt*A,at[m]=Z,c.push(at.x,at.y,at.z),at[y]=0,at[p]=0,at[m]=E>0?1:-1,h.push(at.x,at.y,at.z),u.push(_t/g),u.push(1-dt/_),j+=1}}for(let dt=0;dt<_;dt++)for(let bt=0;bt<g;bt++){let _t=d+bt+$*dt,It=d+bt+$*(dt+1),T=d+(bt+1)+$*(dt+1),W=d+(bt+1)+$*dt;l.push(_t,It,W),l.push(It,T,W),rt+=6}o.addGroup(f,rt,I),f+=rt,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Di=class i extends Ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,x=n*2+r,y=s+1,p=new q,m=new q;for(let v=0;v<=x;v++){let A=0,M=0,C=0,E=0;if(v<=n){let I=v/n,S=I*Math.PI/2;M=-h-t*Math.cos(S),C=t*Math.sin(S),E=-t*Math.cos(S),A=I*u}else if(v<=n+r){let I=(v-n)/r;M=-h+I*e,C=t,E=0,A=u+I*d}else{let I=(v-n-r)/n,S=I*Math.PI/2;M=h+t*Math.sin(S),C=t*Math.cos(S),E=t*Math.sin(S),A=u+d+I*u}let g=Math.max(0,Math.min(1,A/f)),_=0;v===0?_=-.5/s:v===x&&(_=.5/s);for(let I=0;I<=s;I++){let S=I/s,F=S*Math.PI*2,X=Math.sin(F),k=Math.cos(F);m.x=-C*k,m.y=M,m.z=C*X,o.push(m.x,m.y,m.z),p.set(-C*k,E,C*X),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+_,g)}if(v>0){let I=(v-1)*y;for(let S=0;S<s;S++){let F=I+S,X=I+S+1,k=v*y+S,Z=v*y+S+1;a.push(F,X,k),a.push(X,Z,k)}}}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ni=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,h=new Lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(o,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ke=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,y=[],p=n/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function v(){let M=new q,C=new q,E=0,g=(e-t)/n;for(let _=0;_<=r;_++){let I=[],S=_/r,F=S*(e-t)+t;for(let X=0;X<=s;X++){let k=X/s,Z=k*l+o,$=Math.sin(Z),et=Math.cos(Z);C.x=F*$,C.y=-S*n+p,C.z=F*et,u.push(C.x,C.y,C.z),M.set($,g,et).normalize(),d.push(M.x,M.y,M.z),f.push(k,1-S),I.push(x++)}y.push(I)}for(let _=0;_<s;_++)for(let I=0;I<r;I++){let S=y[I][_],F=y[I+1][_],X=y[I+1][_+1],k=y[I][_+1];(t>0||I!==0)&&(h.push(S,F,k),E+=3),(e>0||I!==r-1)&&(h.push(F,X,k),E+=3)}c.addGroup(m,E,0),m+=E}function A(M){let C=x,E=new Lt,g=new q,_=0,I=M===!0?t:e,S=M===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),x++;let F=x;for(let X=0;X<=s;X++){let Z=X/s*l+o,$=Math.cos(Z),et=Math.sin(Z);g.x=I*et,g.y=p*S,g.z=I*$,u.push(g.x,g.y,g.z),d.push(0,S,0),E.x=$*.5+.5,E.y=et*.5*S+.5,f.push(E.x,E.y),x++}for(let X=0;X<s;X++){let k=C+X,Z=F+X;M===!0?h.push(Z,Z+1,k):h.push(Z+1,Z,k),_+=3}c.addGroup(m,_,M===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rs=class i extends ke{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new xe;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Vr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};_f=new q,yf=new q,Hh=new Pu,kh=new Pu,Gh=new Pu,Ui=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yf.subVectors(s[0],s[1]).add(s[0]),c=yf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_f.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_f),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),p<1e-4&&(p=y),Hh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,y,p),kh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,y,p),Gh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,y,p)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hh.calc(l),kh.calc(l),Gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ha=class extends ii{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ea(t,s.x,r.x,a.x,o.x),Ea(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends ii{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ea(t,s.x,r.x,a.x,o.x),Ea(t,s.y,r.y,a.y,o.y),Ea(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ka=class extends ii{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends ii{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends ii{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends ii{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ba(t,s.x,r.x,a.x),ba(t,s.y,r.y,a.y),ba(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(vf(o,l.x,c.x,h.x,u.x),vf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Ol=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Ui,CubicBezierCurve:Ha,CubicBezierCurve3:Ul,EllipseCurve:Vr,LineCurve:ka,LineCurve3:Fl,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Va,SplineCurve:Wa}),Bl=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ol[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ol[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xa=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ka(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ga(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ha(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Vr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends Xa{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xa().fromJSON(s))}return this}};jh=class{static triangulate(t,e,n=2){return W0(t,e,n)}},Wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sf(t),bf(n,t);let a=t.length;e.forEach(Sf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bf(n,e[l]);let o=jh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};$a=class i extends Ue{constructor(t=new Fi([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:og,A,M=!1,C,E,g,_;if(m){A=m.getSpacedPoints(h),M=!0,d=!1;let gt=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,gt),E=new q,g=new q,_=new q}d||(p=0,f=0,x=0,y=0);let I=o.extractPoints(c),S=I.shape,F=I.holes;!Wi.isClockWise(S)&&(S=S.reverse());for(let gt=0,Tt=F.length;gt<Tt;gt++){let D=F[gt];Wi.isClockWise(D)&&(F[gt]=D.reverse())}function k(gt){let D=10000000000000001e-36,Q=gt[0];for(let V=1;V<=gt.length;V++){let tt=V%gt.length,it=gt[tt],pt=it.x-Q.x,mt=it.y-Q.y,Ct=pt*pt+mt*mt,H=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Q.x),Math.abs(Q.y)),Nt=D*H*H;if(Ct<=Nt){gt.splice(tt,1),V--;continue}Q=it}}k(S),F.forEach(k);let Z=F.length,$=S;for(let gt=0;gt<Z;gt++){let Tt=F[gt];S=S.concat(Tt)}function et(gt,Tt,D){return Tt||me("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Tt,D)}let j=S.length;function rt(gt,Tt,D){let Q,V,tt,it=gt.x-Tt.x,pt=gt.y-Tt.y,mt=D.x-gt.x,Ct=D.y-gt.y,H=it*it+pt*pt,Nt=it*Ct-pt*mt;if(Math.abs(Nt)>Number.EPSILON){let Ht=Math.sqrt(H),ne=Math.sqrt(mt*mt+Ct*Ct),ft=Tt.x-pt/Ht,Jt=Tt.y+it/Ht,Ut=D.x-Ct/ne,jt=D.y+mt/ne,L=((Ut-ft)*Ct-(jt-Jt)*mt)/(it*Ct-pt*mt);Q=ft+it*L-gt.x,V=Jt+pt*L-gt.y;let b=Q*Q+V*V;if(b<=2)return new Lt(Q,V);tt=Math.sqrt(b/2)}else{let Ht=!1;it>Number.EPSILON?mt>Number.EPSILON&&(Ht=!0):it<-Number.EPSILON?mt<-Number.EPSILON&&(Ht=!0):Math.sign(pt)===Math.sign(Ct)&&(Ht=!0),Ht?(Q=-pt,V=it,tt=Math.sqrt(H)):(Q=it,V=pt,tt=Math.sqrt(H/2))}return new Lt(Q/tt,V/tt)}let at=[];for(let gt=0,Tt=$.length,D=Tt-1,Q=gt+1;gt<Tt;gt++,D++,Q++)D===Tt&&(D=0),Q===Tt&&(Q=0),at[gt]=rt($[gt],$[D],$[Q]);let dt=[],bt,_t=at.concat();for(let gt=0,Tt=Z;gt<Tt;gt++){let D=F[gt];bt=[];for(let Q=0,V=D.length,tt=V-1,it=Q+1;Q<V;Q++,tt++,it++)tt===V&&(tt=0),it===V&&(it=0),bt[Q]=rt(D[Q],D[tt],D[it]);dt.push(bt),_t=_t.concat(bt)}let It;if(p===0)It=Wi.triangulateShape($,F);else{let gt=[],Tt=[];for(let D=0;D<p;D++){let Q=D/p,V=f*Math.cos(Q*Math.PI/2),tt=x*Math.sin(Q*Math.PI/2)+y;for(let it=0,pt=$.length;it<pt;it++){let mt=et($[it],at[it],tt);U(mt.x,mt.y,-V),Q===0&&gt.push(mt)}for(let it=0,pt=Z;it<pt;it++){let mt=F[it];bt=dt[it];let Ct=[];for(let H=0,Nt=mt.length;H<Nt;H++){let Ht=et(mt[H],bt[H],tt);U(Ht.x,Ht.y,-V),Q===0&&Ct.push(Ht)}Q===0&&Tt.push(Ct)}}It=Wi.triangulateShape(gt,Tt)}let T=It.length,W=x+y;for(let gt=0;gt<j;gt++){let Tt=d?et(S[gt],_t[gt],W):S[gt];M?(g.copy(C.normals[0]).multiplyScalar(Tt.x),E.copy(C.binormals[0]).multiplyScalar(Tt.y),_.copy(A[0]).add(g).add(E),U(_.x,_.y,_.z)):U(Tt.x,Tt.y,0)}for(let gt=1;gt<=h;gt++)for(let Tt=0;Tt<j;Tt++){let D=d?et(S[Tt],_t[Tt],W):S[Tt];M?(g.copy(C.normals[gt]).multiplyScalar(D.x),E.copy(C.binormals[gt]).multiplyScalar(D.y),_.copy(A[gt]).add(g).add(E),U(_.x,_.y,_.z)):U(D.x,D.y,u/h*gt)}for(let gt=p-1;gt>=0;gt--){let Tt=gt/p,D=f*Math.cos(Tt*Math.PI/2),Q=x*Math.sin(Tt*Math.PI/2)+y;for(let V=0,tt=$.length;V<tt;V++){let it=et($[V],at[V],Q);U(it.x,it.y,u+D)}for(let V=0,tt=F.length;V<tt;V++){let it=F[V];bt=dt[V];for(let pt=0,mt=it.length;pt<mt;pt++){let Ct=et(it[pt],bt[pt],Q);M?U(Ct.x,Ct.y+A[h-1].y,A[h-1].x+D):U(Ct.x,Ct.y,u+D)}}}P(),O();function P(){let gt=s.length/3;if(d){let Tt=0,D=j*Tt;for(let Q=0;Q<T;Q++){let V=It[Q];ct(V[2]+D,V[1]+D,V[0]+D)}Tt=h+p*2,D=j*Tt;for(let Q=0;Q<T;Q++){let V=It[Q];ct(V[0]+D,V[1]+D,V[2]+D)}}else{for(let Tt=0;Tt<T;Tt++){let D=It[Tt];ct(D[2],D[1],D[0])}for(let Tt=0;Tt<T;Tt++){let D=It[Tt];ct(D[0]+j*h,D[1]+j*h,D[2]+j*h)}}n.addGroup(gt,s.length/3-gt,0)}function O(){let gt=s.length/3,Tt=0;R($,Tt),Tt+=$.length;for(let D=0,Q=F.length;D<Q;D++){let V=F[D];R(V,Tt),Tt+=V.length}n.addGroup(gt,s.length/3-gt,1)}function R(gt,Tt){let D=gt.length;for(;--D>=0;){let Q=D,V=D-1;V<0&&(V=gt.length-1);for(let tt=0,it=h+p*2;tt<it;tt++){let pt=j*tt,mt=j*(tt+1),Ct=Tt+Q+pt,H=Tt+V+pt,Nt=Tt+V+mt,Ht=Tt+Q+mt;ht(Ct,H,Nt,Ht)}}}function U(gt,Tt,D){l.push(gt),l.push(Tt),l.push(D)}function ct(gt,Tt,D){Et(gt),Et(Tt),Et(D);let Q=s.length/3,V=v.generateTopUV(n,s,Q-3,Q-2,Q-1);Wt(V[0]),Wt(V[1]),Wt(V[2])}function ht(gt,Tt,D,Q){Et(gt),Et(Tt),Et(Q),Et(Tt),Et(D),Et(Q);let V=s.length/3,tt=v.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);Wt(tt[0]),Wt(tt[1]),Wt(tt[3]),Wt(tt[1]),Wt(tt[2]),Wt(tt[3])}function Et(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function Wt(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ol[s.type]().fromJSON(s)),new i(n,t.options)}},og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,a),new Lt(o,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],y=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Lt(a,1-l),new Lt(c,1-u),new Lt(d,1-x),new Lt(y,1-m)]:[new Lt(o,1-l),new Lt(h,1-u),new Lt(f,1-x),new Lt(p,1-m)]}};nr=class i extends Ue{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new q,d=new Lt,f=new q,x=new q,y=new q,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(x)}for(let v=0;v<=e;v++){let A=n+v*h*s,M=Math.sin(A),C=Math.cos(A);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*M,u.y=t[E].y,u.z=t[E].x*C,a.push(u.x,u.y,u.z),d.x=v/e,d.y=E/(t.length-1),o.push(d.x,d.y);let g=l[3*E+0]*M,_=l[3*E+1],I=l[3*E+0]*C;c.push(g,_,I)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let M=A+v*t.length,C=M,E=M+t.length,g=M+t.length+1,_=M+1;r.push(C,E,_),r.push(g,_,E)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ge=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],x=[],y=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let A=0;A<c;A++){let M=A*u-r;x.push(M,-v,0),y.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,M=v+c*(m+1),C=v+1+c*(m+1),E=v+1+c*m;f.push(A,M,E),f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ir=class i extends Ue{constructor(t=new Fi([new Lt(0,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;Wi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let v=x[p];Wi.isClockWise(v)===!0&&(x[p]=v.reverse())}let y=Wi.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let v=x[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=y.length;p<m;p++){let v=y[p],A=v[0]+u,M=v[1]+u,C=v[2]+u;n.push(A,M,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return cg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};$e=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new q,d=new q,f=[],x=[],y=[],p=[];for(let m=0;m<=n;m++){let v=[],A=m/n,M=a+A*o,C=t*Math.cos(M),E=Math.sqrt(t*t-C*C),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let _=0;_<=e;_++){let I=_/e,S=s+I*r;u.x=-E*Math.cos(S),u.y=C,u.z=E*Math.sin(S),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(I+g,1-A),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let A=h[m][v+1],M=h[m][v],C=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&f.push(A,M,E),(m!==n-1||l<Math.PI)&&f.push(M,C,E)}this.setIndex(f),this.setAttribute("position",new fe(x,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cs=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new q,f=new q,x=new q;for(let y=0;y<=n;y++){let p=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let p=1;p<=s;p++){let m=(s+1)*y+p-1,v=(s+1)*(y-1)+p-1,A=(s+1)*(y-1)+p,M=(s+1)*y+p;l.push(m,v,M),l.push(v,A,M)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Zi=class i extends Ue{constructor(t=new Va(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,l=new q,c=new Lt,h=new q,u=[],d=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(f,2));function y(){for(let A=0;A<e;A++)p(A);p(r===!1?e:0),v(),m()}function p(A){h=t.getPointAt(A/e,h);let M=a.normals[A],C=a.binormals[A];for(let E=0;E<=s;E++){let g=E/s*Math.PI*2,_=Math.sin(g),I=-Math.cos(g);l.x=I*M.x+_*C.x,l.y=I*M.y+_*C.y,l.z=I*M.z+_*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let M=1;M<=s;M++){let C=(s+1)*(A-1)+(M-1),E=(s+1)*A+(M-1),g=(s+1)*A+M,_=(s+1)*(A-1)+M;x.push(C,E,_),x.push(E,g,_)}}function v(){for(let A=0;A<=e;A++)for(let M=0;M<=s;M++)c.x=A/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ol[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};kc={clone:hr,merge:Hn},ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=dg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[n].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zl=class extends pi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gn=class extends an{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ui('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ja=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hl=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:r=t,o=2*e-n;break;case Zh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:a=t,l=2*n-e;break;case Zh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,p=y*x,m=-d*p+2*d*y-d*x,v=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*x+1,A=(-1-f)*p+(1.5+f)*y+.5*x,M=f*p-f*y;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+v*a[c+C]+A*a[l+C]+M*a[u+C];return r}},Vl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends Ps{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),y=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*x;return r}let d=o*2,f=t-1;for(let x=0;x!==o;++x){let y=a[c+x],p=a[l+x],m=f*d+x*2,v=u[m],A=u[m+1],M=t*d+x*2,C=h[M],E=h[M+1],g=pg(n,e,v,C,s);r[x]=bp(g,y,A,E,p)}return r}};si=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fl(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break;case Xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fl(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fl(this.settings)&&(Tf(this.settings.inTangents,t),Tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&p0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let y=e[u+x];if(y!==e[d+x]||y!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Al;Is=class extends si{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=wa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;ql=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";Yl=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";Zl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ka=class extends si{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;Ls=class extends si{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=wa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;$l=class extends si{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="vector";Jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new Jl,Kl=class{constructor(t){this.manager=t!==void 0?t:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";Xr=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ja=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new xe,Af=new q,Rf=new q,Qa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pl=new q,ml=new Ln,Vi=new q,to=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pl,ml,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(pl,ml,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new q,Cf=new Lt,Pf=new Lt,In=class extends to{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Cf,Pf),e.subVectors(Pf,Cf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends Qa{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},eo=class extends Xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},no=class extends to{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Qa{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},so=class extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},sr=class extends Ll{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Ir=-90,Lr=1,qr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Ir,Lr,t,e);s.layers=this.layers,this.add(s);let r=new In(Ir,Lr,t,e);r.layers=this.layers,this.add(r);let a=new In(Ir,Lr,t,e);a.layers=this.layers,this.add(a);let o=new In(Ir,Lr,t,e);o.layers=this.layers,this.add(o);let l=new In(Ir,Lr,t,e);l.layers=this.layers,this.add(l);let c=new In(Ir,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},jl=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Lu="\\[\\]\\.:\\/",mg=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",gg="[^"+Lu.replace("\\.","")+"]",xg=/((?:WC+[\/:])*)/.source.replace("WC",Du),_g=/(WCOD+)?/.source.replace("WCOD",gg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),Mg=new RegExp("^"+xg+_g+yg+vg+"$"),Sg=["material","materials","bones","map"],gl=["__proto__","constructor","prototype"],eu=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mg,"")}static parseTrackName(t){let e=Mg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(gl.includes(n)||gl.includes(e.objectIndex)||gl.includes(s)||gl.includes(r)){me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=eu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];nM=new Float32Array(1),If=new xe,ro=class{constructor(t,e,n=0,s=1/0){this.ray=new tr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return If.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(If),this}intersectObject(t,e=!0,n=[]){return nu(t,this,n,e),n.sort(Lf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nu(t[s],this,n,e);return n.sort(Lf),n}};zu=class zu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};zu.prototype.isMatrix2=!0;iu=zu;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function qp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let y=d[f],p=d[x];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,y=d.length;x<y;x++){let p=d[x];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Xc(i,t,e){return new yo(i,{minFilter:lr,generateMipmaps:t,type:ri,colorSpace:Ta,depthBuffer:e})}function jr(i,t,e){return new pi({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:xn,blending:ar,depthTest:!1,depthWrite:!1})}function wp(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tp(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function oy(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function cy(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function y(C){let E=C.isScene===!0?C.background:null;if(E&&E.isTexture){let g=E.mapping;(g===fs||g===Ns||g===oo||g===lo)&&C.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=p(C):E=t.get(E)}return E}function p(C){let E=C.background,g=f.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(C,g));let _=C.backgroundBlurriness;if(g.texture!==E||g.version!==E.pmremVersion||g.blurriness!==_){let I=E.image;if(!(I&&(E.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Vu(i)),g.renderTarget=x.fromTexture(E,_,g.renderTarget),g.texture!==E&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),E.addEventListener("dispose",g.onTextureDispose),g.texture=E),g.version=E.pmremVersion,g.blurriness=_}return g.renderTarget.texture}function m(C){let E=!1,g=y(C);g===null?A(a,o):g&&g.isColor&&(A(g,1),E=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(C,E){let g=y(E);g&&g.isCubeTexture?(c===void 0&&(c=new qt(new Cn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:hr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,I,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(E.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=Pe.getTransfer(g.colorSpace)!==We,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new qt(new Ge(2,2),new pi({name:"BackgroundMaterial",uniforms:hr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(g.colorSpace)!==We,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,E){C.getRGB(Gc,Iu(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,E=1){a.set(C),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:m,addToRenderList:v,dispose:M}}function hy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,X,k,Z,$){let et=!1,j=u(F,Z,k,X);r!==j&&(r=j,c(r.object)),et=f(F,Z,k,$),et&&x(F,Z,k,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,M(F,X,k,Z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function u(F,X,k,Z){let $=Z.wireframe===!0,et=n[X.id];et===void 0&&(et={},n[X.id]=et);let j=F.isInstancedMesh===!0?F.id:0,rt=et[j];rt===void 0&&(rt={},et[j]=rt);let at=rt[k.id];at===void 0&&(at={},rt[k.id]=at);let dt=at[$];return dt===void 0&&(dt=d(l()),at[$]=dt),dt}function d(F){let X=[],k=[],Z=[];for(let $=0;$<e;$++)X[$]=0,k[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:k,attributeDivisors:Z,object:F,attributes:{},index:null}}function f(F,X,k,Z){let $=r.attributes,et=X.attributes,j=0,rt=k.getAttributes();for(let at in rt)if(rt[at].location>=0){let bt=$[at],_t=et[at];if(_t===void 0&&(at==="instanceMatrix"&&F.instanceMatrix&&(_t=F.instanceMatrix),at==="instanceColor"&&F.instanceColor&&(_t=F.instanceColor)),bt===void 0||bt.attribute!==_t||_t&&bt.data!==_t.data)return!0;j++}return r.attributesNum!==j||r.index!==Z}function x(F,X,k,Z){let $={},et=X.attributes,j=0,rt=k.getAttributes();for(let at in rt)if(rt[at].location>=0){let bt=et[at];bt===void 0&&(at==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),at==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor));let _t={};_t.attribute=bt,bt&&bt.data&&(_t.data=bt.data),$[at]=_t,j++}r.attributes=$,r.attributesNum=j,r.index=Z}function y(){let F=r.newAttributes;for(let X=0,k=F.length;X<k;X++)F[X]=0}function p(F){m(F,0)}function m(F,X){let k=r.newAttributes,Z=r.enabledAttributes,$=r.attributeDivisors;k[F]=1,Z[F]===0&&(i.enableVertexAttribArray(F),Z[F]=1),$[F]!==X&&(i.vertexAttribDivisor(F,X),$[F]=X)}function v(){let F=r.newAttributes,X=r.enabledAttributes;for(let k=0,Z=X.length;k<Z;k++)X[k]!==F[k]&&(i.disableVertexAttribArray(k),X[k]=0)}function A(F,X,k,Z,$,et,j){j===!0?i.vertexAttribIPointer(F,X,k,$,et):i.vertexAttribPointer(F,X,k,Z,$,et)}function M(F,X,k,Z){y();let $=Z.attributes,et=k.getAttributes(),j=X.defaultAttributeValues;for(let rt in et){let at=et[rt];if(at.location>=0){let dt=$[rt];if(dt===void 0&&(rt==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),rt==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor)),dt!==void 0){let bt=dt.normalized,_t=dt.itemSize,It=t.get(dt);if(It===void 0)continue;let T=It.buffer,W=It.type,P=It.bytesPerElement,O=W===i.INT||W===i.UNSIGNED_INT||dt.gpuType===nc;if(dt.isInterleavedBufferAttribute){let R=dt.data,U=R.isInterleavedBuffer===!0?R.stride:R.itemSize,ct=dt.offset;if(R.isInstancedInterleavedBuffer||R.isInstancedBufferAttribute){for(let ht=0;ht<at.locationSize;ht++)m(at.location+ht,R.meshPerAttribute);F.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ht=0;ht<at.locationSize;ht++)p(at.location+ht);i.bindBuffer(i.ARRAY_BUFFER,T);for(let ht=0;ht<at.locationSize;ht++)A(at.location+ht,_t/at.locationSize,W,bt,U*P,(ct+_t/at.locationSize*ht)*P,O)}else{if(dt.isInstancedBufferAttribute){for(let R=0;R<at.locationSize;R++)m(at.location+R,dt.meshPerAttribute);F.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let R=0;R<at.locationSize;R++)p(at.location+R);i.bindBuffer(i.ARRAY_BUFFER,T);for(let R=0;R<at.locationSize;R++)A(at.location+R,_t/at.locationSize,W,bt,_t*P,_t/at.locationSize*R*P,O)}}else if(j!==void 0){let bt=j[rt];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(at.location,bt);break;case 3:i.vertexAttrib3fv(at.location,bt);break;case 4:i.vertexAttrib4fv(at.location,bt);break;default:i.vertexAttrib1fv(at.location,bt)}}}}v()}function C(){I();for(let F in n){let X=n[F];for(let k in X){let Z=X[k];for(let $ in Z){let et=Z[$];for(let j in et)h(et[j].object),delete et[j];delete Z[$]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let X=n[F.id];for(let k in X){let Z=X[k];for(let $ in Z){let et=Z[$];for(let j in et)h(et[j].object),delete et[j];delete Z[$]}}delete n[F.id]}function g(F){for(let X in n){let k=n[X];for(let Z in k){let $=k[Z];if($[F.id]===void 0)continue;let et=$[F.id];for(let j in et)h(et[j].object),delete et[j];delete $[F.id]}}}function _(F){for(let X in n){let k=n[X],Z=F.isInstancedMesh===!0?F.id:0,$=k[Z];if($!==void 0){for(let et in $){let j=$[et];for(let rt in j)h(j[rt].object),delete j[rt];delete $[et]}delete k[Z],Object.keys(k).length===0&&delete n[X]}}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function uy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==mi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let _=g===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Jn&&g!==Kn&&!_&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:M,maxSamples:C,samples:E}}function fy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ci,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,A=v*4,M=m.clippingState||null;l.value=M,M=h(x,d,A,f);for(let C=0;C!==A;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==y;++A,M+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}function yy(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function vy(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function My(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${my}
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
	`)}function Sy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oo||f===lo)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new yo(x.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===oo||f===lo,y=f===fs||f===Ns;if(x||y){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Kr(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return x&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Kr(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===oo?d.mapping=fs:f===lo&&(d.mapping=Ns),d}function l(d){let f=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function by(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function Ey(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(x){let y=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let v=y!==null?y.count:p.count-1,A=p.count>=65535?Da:Qs,M=new A(Math.ceil(v/3)*6,1),C=M.array;if(y!==null){let g=y.array;m=y.version;for(let _=0,I=0;_<v;_+=3){let S=g[_+0],F=g[_+1],X=g[_+2];C[I++]=S,C[I++]=F,C[I++]=F,C[I++]=X,C[I++]=X,C[I++]=S}}else{m=p.version;for(let g=0,_=0;g<v;g+=3){let I=g+0,S=g+1,F=g+2;C[_++]=I,C[_++]=S,C[_++]=S,C[_++]=F,C[_++]=F,C[_++]=I}}M.version=m;let E=r.get(x);E&&t.remove(E),r.set(x,M)}function d(x){let y=r.get(x);if(y){let p=x.index;p!==null&&y.version<p.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function wy(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let p=0;p<f;p++)y+=d[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ty(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ay(i,t,e){let n=new WeakMap,s=new Ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let M=o.attributes.position.count*A,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*C*4*u),g=new Pa(E,M,C,u);g.type=Kn,g.needsUpdate=!0;let _=A*4;for(let S=0;S<u;S++){let F=p[S],X=m[S],k=v[S],Z=M*C*4*S;for(let $=0;$<F.count;$++){let et=$*_;f===!0&&(s.fromBufferAttribute(F,$),E[Z+et+0]=s.x,E[Z+et+1]=s.y,E[Z+et+2]=s.z,E[Z+et+3]=0),x===!0&&(s.fromBufferAttribute(X,$),E[Z+et+4]=s.x,E[Z+et+5]=s.y,E[Z+et+6]=s.z,E[Z+et+7]=0),y===!0&&(s.fromBufferAttribute(k,$),E[Z+et+8]=s.x,E[Z+et+9]=s.y,E[Z+et+10]=s.z,E[Z+et+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new Lt(M,C)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ry(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Py(i,t,e,n,s,r){let a=new qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ue;h.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new fe([0,2,0,0,2,0],2));let u=new zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qt(h,u),f=new no(-1,1,1,-1,0,1),x=null,y=null,p=!1,m,v=null,A=[],M=!1,C=performance.now();this.setSize=function(E,g){a.setSize(E,g),o!==null&&o.setSize(E,g),l!==null&&l.setSize(E,g);for(let _=0;_<A.length;_++){let I=A[_];I.setSize&&I.setSize(E,g)}},this.setEffects=function(E){A=E,M=A.length>0&&A[0].isRenderPass===!0;let g=a.width,_=a.height;A.length>0&&o===null&&(o=new qn(g,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new qn(g,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(S=>S.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ds(g,_),r===!0&&(c.format=Ji,c.type=cr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let S=0;S<A.length;S++){let F=A[S];F.setSize&&F.setSize(g,_),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(E,g){if(p||E.toneMapping===$i&&A.length===0)return!1;if(v=g,g!==null){let _=g.width,I=g.height;(a.width!==_||a.height!==I)&&this.setSize(_,I)}return M===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=$i,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,p=!0;let g=performance.now(),_=(g-C)/1e3;C=g;let I=a,S=o;for(let F=0;F<A.length;F++){let X=A[F];X.enabled!==!1&&(X.render(E,S,I,_),X.needsSwap!==!1&&(I=S,S=S===o?l:o))}if(x!==E.outputColorSpace||y!==E.toneMapping){x=E.outputColorSpace,y=E.toneMapping,u.defines={},Pe.getTransfer(x)===We&&(u.defines.SRGB_TRANSFER="");let F=Cy[y];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,E.setRenderTarget(v),E.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function yn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yc(i,t){let e=Pp[t];e===void 0&&(e=new Int32Array(t),Pp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Iy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),yn(e,t)}}function Dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),yn(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),yn(e,t)}}function Uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Dp.set(n),i.uniformMatrix2fv(this.addr,!1,Dp),yn(e,n)}}function Fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),yn(e,n)}}function Oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;Ip.set(n),i.uniformMatrix4fv(this.addr,!1,Ip),yn(e,n)}}function By(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),yn(e,t)}}function Hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),yn(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),yn(e,t)}}function Gy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),yn(e,t)}}function Wy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),yn(e,t)}}function Xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),yn(e,t)}}function Zc(i){return i.version===0&&(i.compareFunction=Tu,i.needsUpdate=!0),i}function qy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zc(Kp):r=Jp,e.setTexture2D(t||r,s)}function Yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tm,s)}function Zy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zc(jp):r=em,e.setTextureCube(t||r,s)}function $y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qp,s)}function Jy(i){switch(i){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return Hy;case 35669:case 35673:return ky;case 5125:return Gy;case 36294:return Vy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return $y}}function Ky(i,t){i.uniform1fv(this.addr,t)}function jy(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qy(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function tv(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function ev(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nv(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iv(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function ov(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function cv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zc(Kp):a=Jp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||tm,r[a])}function pv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zc(jp):a=em;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function mv(i,t,e){let n=this.cache,s=t.length,r=Yc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),yn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qp,r[a])}function gv(i){switch(i){case 5126:return Ky;case 35664:return jy;case 35665:return Qy;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return ov;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function Np(i,t){i.seq.push(t),i.map[t.id]=t}function xv(i,t,e){let n=i.name,s=n.length;for(ku.lastIndex=0;;){let r=ku.exec(n),a=ku.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Np(e,c===void 0?new Wu(o,i,t):new Xu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qu(o),Np(e,u)),e=u}}}function Up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function vv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Mv(i){Pe._getMatrix(Fp,Pe.workingColorSpace,i);let t=`mat3( ${Fp.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Op(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vv(i.getShaderSource(t),o)}else return r}function Sv(i,t){let e=Mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Ev(i,t){let e=bv[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function wv(){Pe.getLuminanceCoefficients(Vc);let i=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Av(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _o(i){return i!==""}function Bp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Yu(i){return i.replace(Cv,Pv)}function Pv(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}function Hp(i){return i.replace(Iv,Lv)}function Lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Nv(i){return Dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Fv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Bv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[i.combine]||"ENVMAP_BLENDING_NONE"}function zv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Nv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fv(e),u=Bv(e),d=Tv(e),f=Av(r),x=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),p.length>0&&(p+=`
`)):(y=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),p=[kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?Ae.tonemapping_pars_fragment:"",e.toneMapping!==$i?Ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),a=Yu(a),a=Bp(a,e),a=zp(a,e),o=Yu(o),o=Bp(o,e),o=zp(o,e),a=Hp(a),o=Hp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+y+a,A=m+p+o,M=Up(s,s.VERTEX_SHADER,v),C=Up(s,s.FRAGMENT_SHADER,A);s.attachShader(x,M),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(S){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(C)||"",Z=F.trim(),$=X.trim(),et=k.trim(),j=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,C);else{let at=Op(s,M,"vertex"),dt=Op(s,C,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Z+`
`+at+`
`+dt)}else Z!==""?de("WebGLProgram: Program Info Log:",Z):($===""||et==="")&&(rt=!1);rt&&(S.diagnostics={runnable:j,programLog:Z,vertexShader:{log:$,prefix:y},fragmentShader:{log:et,prefix:p}})}s.deleteShader(M),s.deleteShader(C),g=new Jr(s,x),_=Rv(s,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,_v)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=C,this}function kv(i){return i===Us||i===po||i===mo}function Gv(i,t,e,n,s,r){let a=new Br,o=new Zu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,_,I,S,F,X){let k=S.fog,Z=F.geometry,$=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?S.environment:null,et=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||$,et),rt=d[g.type],at=n.precision;g.precision!==null&&(at=n.getMaxPrecision(g.precision),at!==g.precision&&de("WebGLProgram.getParameters:",g.precision,"not supported, using",at,"instead."));let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bt=dt!==void 0?dt.length:0,_t=0;Z.morphAttributes.position!==void 0&&(_t=1),Z.morphAttributes.normal!==void 0&&(_t=2),Z.morphAttributes.color!==void 0&&(_t=3);let It,T,W,P;if(rt){let Mt=ji[rt];It=Mt.vertexShader,T=Mt.fragmentShader}else{It=g.vertexShader,T=g.fragmentShader;let Mt=o.getVertexShaderStage(g),Xt=o.getFragmentShaderStage(g);o.update(g,Mt,Xt),W=Mt.id,P=Xt.id}let O=i.getRenderTarget(),R=i.state.buffers.depth.getReversed(),U=F.isInstancedMesh===!0,ct=F.isBatchedMesh===!0,ht=!!g.map,Et=!!g.matcap,Wt=!!j,gt=Wt&&j.isPMREMTexture===!0,Tt=!!g.aoMap,D=!!g.lightMap,Q=!!g.bumpMap&&g.wireframe===!1,V=!!g.normalMap,tt=!!g.displacementMap,it=!!g.emissiveMap,pt=!!g.metalnessMap,mt=!!g.roughnessMap,Ct=g.anisotropy>0,H=g.clearcoat>0,Nt=g.diffuseRoughness>0,Ht=g.dispersion>0,ne=g.retroreflectivity>0,ft=g.iridescence>0,Jt=g.sheen>0,Ut=g.transmission>0,jt=Ct&&!!g.anisotropyMap,L=H&&!!g.clearcoatMap,b=H&&!!g.clearcoatNormalMap,nt=H&&!!g.clearcoatRoughnessMap,Rt=Nt&&!!g.diffuseRoughnessMap,St=ft&&!!g.iridescenceMap,Ot=ft&&!!g.iridescenceThicknessMap,Gt=Jt&&!!g.sheenColorMap,yt=Jt&&!!g.sheenRoughnessMap,vt=!!g.specularMap,Bt=!!g.specularColorMap,se=!!g.specularIntensityMap,G=Ut&&!!g.transmissionMap,N=Ut&&!!g.thicknessMap,z=!!g.gradientMap,J=!!g.alphaMap,K=g.alphaTest>0,lt=!!g.alphaHash,At=!!g.extensions,xt=$i;g.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(xt=i.toneMapping);let te=gt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,wt={shaderID:rt,shaderType:g.type,shaderName:g.name,vertexShader:It,fragmentShader:T,defines:g.defines,customVertexShaderID:W,customFragmentShaderID:P,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:at,batching:ct,batchingColor:ct&&F._colorsTexture!==null,instancing:U,instancingColor:U&&F.instanceColor!==null,instancingMorph:U&&F.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ht,matcap:Et,envMap:Wt,envMapMode:Wt&&j.mapping,envMapPMREM:gt,envMapMaxLod:gt?te.length-1:null,envMapSize:gt?te[0].width:null,aoMap:Tt,lightMap:D,bumpMap:Q,normalMap:V,displacementMap:tt,emissiveMap:it,normalMapObjectSpace:V&&g.normalMapType===rp,normalMapTangentSpace:V&&g.normalMapType===go,packedNormalMap:V&&g.normalMapType===go&&kv(g.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:Ct,anisotropyMap:jt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:nt,diffuseRoughness:Nt,diffuseRoughnessMap:Rt,dispersion:Ht,retroreflection:ne,iridescence:ft,iridescenceMap:St,iridescenceThicknessMap:Ot,sheen:Jt,sheenColorMap:Gt,sheenRoughnessMap:yt,specularMap:vt,specularColorMap:Bt,specularIntensityMap:se,transmission:Ut,transmissionMap:G,thicknessMap:N,gradientMap:z,opaque:g.transparent===!1&&g.blending===Zr&&g.alphaToCoverage===!1,alphaMap:J,alphaTest:K,alphaHash:lt,combine:g.combine,mapUv:ht&&f(g.map.channel),aoMapUv:Tt&&f(g.aoMap.channel),lightMapUv:D&&f(g.lightMap.channel),bumpMapUv:Q&&f(g.bumpMap.channel),normalMapUv:V&&f(g.normalMap.channel),displacementMapUv:tt&&f(g.displacementMap.channel),emissiveMapUv:it&&f(g.emissiveMap.channel),metalnessMapUv:pt&&f(g.metalnessMap.channel),roughnessMapUv:mt&&f(g.roughnessMap.channel),anisotropyMapUv:jt&&f(g.anisotropyMap.channel),clearcoatMapUv:L&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:St&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:yt&&f(g.sheenRoughnessMap.channel),specularMapUv:vt&&f(g.specularMap.channel),specularColorMapUv:Bt&&f(g.specularColorMap.channel),specularIntensityMapUv:se&&f(g.specularIntensityMap.channel),transmissionMapUv:G&&f(g.transmissionMap.channel),thicknessMapUv:N&&f(g.thicknessMap.channel),alphaMapUv:J&&f(g.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(V||Ct),vertexNormals:!!Z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(ht||J),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||Z.attributes.normal===void 0&&V===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:R,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:_t,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:ht&&g.map.isVideoTexture===!0&&Pe.getTransfer(g.map.colorSpace)===We,decodeVideoTextureEmissive:it&&g.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(g.emissiveMap.colorSpace)===We,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ce,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:At&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&g.extensions.multiDraw===!0||ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function y(g){let _=[];if(g.shaderID?_.push(g.shaderID):(_.push(g.customVertexShaderID),_.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)_.push(I),_.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(_,g),m(_,g)),_.push(g.customProgramCacheKey),_.join()}function p(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapPMREM),g.push(_.envMapMaxLod),g.push(_.envMapSize),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.diffuseRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.numSunLights),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numSunLightShadows),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbeGrids),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)}function m(g,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let _=d[g.type],I;if(_){let S=ji[_];I=kc.clone(S.uniforms)}else I=g.uniforms;return I}function A(g,_){let I=h.get(_);return I!==void 0?++I.usedTimes:(I=new zv(i,_,g,s),c.push(I),h.set(_,I)),I}function M(g){if(--g.usedTimes===0){let _=c.indexOf(g);c[_]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:E}}function Vv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Wv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,x,y,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,x,y,p,m,v){v.reversedDepth===!0&&(p=-p);let A=o(d,f,x,y,p,m);x.transmission>0?n.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(d,f,x,y,p,m){let v=o(d,f,x,y,p,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||Wv),n.length>1&&n.sort(f||Gp),s.length>1&&s.sort(f||Gp)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Xv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vp,i.set(n,[a])):s>=r.length?(a=new Vp,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new ie};break;case"SpotLight":e={position:new q,direction:new q,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function Yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function $v(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Jv(i){let t=new qv,e=Yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new xe,a=new xe;function o(c){let h=0,u=0,d=0,f=0,x=0,y=0,p=0,m=0,v=0,A=0,M=0,C=0,E=0,g=0,_=0,I=0;c.sort($v);for(let F=0,X=c.length;F<X;F++){let k=c[F],Z=k.color,$=k.intensity,et=k.distance,j=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Us?j=k.shadow.map.texture:j=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Z.r*$,u+=Z.g*$,d+=Z.b*$;else if(k.isSunLight){let rt=t.get(k);if(rt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let at=k.shadow,dt=e.get(k);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[x]=dt,n.sunShadowMap[x]=j;let bt=at.getViewportCount();for(let _t=0;_t<bt;_t++)n.sunShadowMatrix[y+_t]=at.getMatrix(_t),n.sunShadowCascade[y+_t]=at._cascadeData[_t];y+=bt,x++}n.sun[f]=rt,f++}else if(k.isDirectionalLight){let rt=t.get(k);if(rt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let at=k.shadow,dt=e.get(k);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,n.directionalShadow[p]=dt,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=k.shadow.matrix,C++}n.directional[p]=rt,p++}else if(k.isSpotLight){let rt=t.get(k);rt.position.setFromMatrixPosition(k.matrixWorld),rt.color.copy(Z).multiplyScalar($),rt.distance=et,rt.coneCos=Math.cos(k.angle),rt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),rt.decay=k.decay,n.spot[v]=rt;let at=k.shadow;if(k.map&&(n.spotLightMap[_]=k.map,_++,at.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[v]=at.matrix,k.castShadow){let dt=e.get(k);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,n.spotShadow[v]=dt,n.spotShadowMap[v]=j,g++}v++}else if(k.isRectAreaLight){let rt=t.get(k);rt.color.copy(Z).multiplyScalar($),rt.halfWidth.set(k.width*.5,0,0),rt.halfHeight.set(0,k.height*.5,0),n.rectArea[A]=rt,A++}else if(k.isPointLight){let rt=t.get(k);if(rt.color.copy(k.color).multiplyScalar(k.intensity),rt.distance=k.distance,rt.decay=k.decay,k.castShadow){let at=k.shadow,dt=e.get(k);dt.shadowIntensity=at.intensity,dt.shadowBias=at.bias,dt.shadowNormalBias=at.normalBias,dt.shadowRadius=at.radius,dt.shadowMapSize=at.mapSize,dt.shadowCameraNear=at.camera.near,dt.shadowCameraFar=at.camera.far,n.pointShadow[m]=dt,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=k.shadow.matrix,E++}n.point[m]=rt,m++}else if(k.isHemisphereLight){let rt=t.get(k);rt.skyColor.copy(k.color).multiplyScalar($),rt.groundColor.copy(k.groundColor).multiplyScalar($),n.hemi[M]=rt,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.sunLength!==f||S.directionalLength!==p||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==A||S.hemiLength!==M||S.numSunShadows!==x||S.numDirectionalShadows!==C||S.numPointShadows!==E||S.numSpotShadows!==g||S.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+_-I,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=I,S.sunLength=f,S.directionalLength=p,S.pointLength=m,S.spotLength=v,S.rectAreaLength=A,S.hemiLength=M,S.numSunShadows=x,S.numDirectionalShadows=C,S.numPointShadows=E,S.numSpotShadows=g,S.numSpotMaps=_,n.version=Zv++)}function l(c,h){let u=0,d=0,f=0,x=0,y=0,p=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let M=c[v];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),d++}else if(M.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Wp(i){let t=new Jv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wp(i),t.set(s,[o])):r>=a.length?(o=new Wp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function n1(i,t,e){let n=new As,s=new Lt,r=new Lt,a=new Ne,o=new Hl,l=new kl,c={},h=e.maxTextureSize,u={[Ds]:xn,[xn]:Ds,[Ce]:Ce},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ue;x.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(E,g,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Uf&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let I=i.getRenderTarget(),S=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(ar),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let k=m!==this.type;k&&g.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach($=>$.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,$=E.length;Z<$;Z++){let et=E[Z],j=et.shadow;if(j===void 0){de("WebGLShadowMap:",et,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let rt=j.getFrameExtents();s.multiply(rt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,j.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=at,j.map===null||k===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Yr){if(et.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new qn(s.x,s.y,{format:Us,type:ri,minFilter:Wn,magFilter:Wn,generateMipmaps:!1}),j.map.texture.name=et.name+".shadowMap",j.map.depthTexture=new ds(s.x,s.y,Kn),j.map.depthTexture.name=et.name+".shadowMapDepth",j.map.depthTexture.format=Xi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=rn,j.map.depthTexture.magFilter=rn}else et.isPointLight?(j.map=new yo(s.x),j.map.depthTexture=new Ba(s.x,Oi)):(j.map=new qn(s.x,s.y),j.map.depthTexture=new ds(s.x,s.y,Oi)),j.map.depthTexture.name=et.name+".shadowMap",j.map.depthTexture.format=Xi,this.type===rr?(j.map.depthTexture.compareFunction=at?wu:Eu,j.map.depthTexture.minFilter=Wn,j.map.depthTexture.magFilter=Wn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=rn,j.map.depthTexture.magFilter=rn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let dt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();et.isPointLight!==!0&&j.updateMatrices(et,_);let bt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:_.layers;for(let _t=0;_t<dt;_t++){let It=j.getCamera(_t);if(et.isPointLight){let T=j.camera,W=j.matrix,P=et.distance||T.far;P!==T.far&&(T.far=P,T.updateProjectionMatrix()),xo.setFromMatrixPosition(et.matrixWorld),T.position.copy(xo),Gu.copy(T.position),Gu.add(t1[_t]),T.up.copy(e1[_t]),T.lookAt(Gu),T.updateMatrixWorld(),W.makeTranslation(-xo.x,-xo.y,-xo.z),Xp.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Xp,T.coordinateSystem,T.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(j.map),i.clear());let T=j.getViewport(_t);a.set(r.x*T.x,r.y*T.y,r.x*T.z,r.y*T.w),X.viewport(a)}n=j.getFrustum(_t),M(g,_,It,et,bt,this.type)}j.isPointLightShadow!==!0&&this.type===Yr&&v(j,_),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,S,F)};function v(E,g){let _=t.update(y);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new qn(s.x,s.y,{format:Us,type:ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,_,d,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,_,f,y,null)}function A(E,g,_,I){let S=null,F=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)S=F;else if(S=_.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let X=S.uuid,k=g.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let $=Z[k];$===void 0&&($=S.clone(),Z[k]=$,g.addEventListener("dispose",C)),S=$}if(S.visible=g.visible,S.wireframe=g.wireframe,I===Yr?S.side=g.shadowSide!==null?g.shadowSide:g.side:S.side=g.shadowSide!==null?g.shadowSide:u[g.side],S.alphaMap=g.alphaMap,S.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,S.map=g.map,S.clipShadows=g.clipShadows,S.clippingPlanes=g.clippingPlanes,S.clipIntersection=g.clipIntersection,S.displacementMap=g.displacementMap,S.displacementScale=g.displacementScale,S.displacementBias=g.displacementBias,S.wireframeLinewidth=g.wireframeLinewidth,S.linewidth=g.linewidth,_.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=i.properties.get(S);X.light=_}return S}function M(E,g,_,I,S,F){if(E.visible===!1)return;if(E.layers.test(S)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===Yr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),$=E.material;if(Array.isArray($)){let et=Z.groups;for(let j=0,rt=et.length;j<rt;j++){let at=et[j],dt=$[at.materialIndex];if(dt&&dt.visible){let bt=A(E,dt,I,F);E.onBeforeShadow(i,E,g,_,Z,bt,at),i.renderBufferDirect(_,null,Z,bt,E,at),E.onAfterShadow(i,E,g,_,Z,bt,at)}}}else if($.visible){let et=A(E,$,I,F);E.onBeforeShadow(i,E,g,_,Z,et,null),i.renderBufferDirect(_,null,Z,et,E,null),E.onAfterShadow(i,E,g,_,Z,et,null)}}let k=E.children;for(let Z=0,$=k.length;Z<$;Z++)M(k[Z],g,_,I,S,F)}function C(E){E.target.removeEventListener("dispose",C);for(let _ in c){let I=c[_],S=E.target.uuid;S in I&&(I[S].dispose(),delete I[S])}}}function i1(i,t){function e(){let G=!1,N=new Ne,z=null,J=new Ne(0,0,0,0);return{setMask:function(K){z!==K&&!G&&(i.colorMask(K,K,K,K),z=K)},setLocked:function(K){G=K},setClear:function(K,lt,At,xt,te){te===!0&&(K*=xt,lt*=xt,At*=xt),N.set(K,lt,At,xt),J.equals(N)===!1&&(i.clearColor(K,lt,At,xt),J.copy(N))},reset:function(){G=!1,z=null,J.set(-1,0,0,0)}}}function n(){let G=!1,N=!1,z=null,J=null,K=null;return{setReversed:function(lt){if(N!==lt){let At=t.get("EXT_clip_control");lt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),N=lt;let xt=K;K=null,this.setClear(xt)}},getReversed:function(){return N},setTest:function(lt){lt?R(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(lt){z!==lt&&!G&&(i.depthMask(lt),z=lt)},setFunc:function(lt){if(N&&(lt=mp[lt]),J!==lt){switch(lt){case yl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=lt}},setLocked:function(lt){G=lt},setClear:function(lt){K!==lt&&(K=lt,N&&(lt=1-lt),i.clearDepth(lt))},reset:function(){G=!1,z=null,J=null,K=null,N=!1}}}function s(){let G=!1,N=null,z=null,J=null,K=null,lt=null,At=null,xt=null,te=null;return{setTest:function(wt){G||(wt?R(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(wt){N!==wt&&!G&&(i.stencilMask(wt),N=wt)},setFunc:function(wt,Mt,Xt){(z!==wt||J!==Mt||K!==Xt)&&(i.stencilFunc(wt,Mt,Xt),z=wt,J=Mt,K=Xt)},setOp:function(wt,Mt,Xt){(lt!==wt||At!==Mt||xt!==Xt)&&(i.stencilOp(wt,Mt,Xt),lt=wt,At=Mt,xt=Xt)},setLocked:function(wt){G=wt},setClear:function(wt){te!==wt&&(i.clearStencil(wt),te=wt)},reset:function(){G=!1,N=null,z=null,J=null,K=null,lt=null,At=null,xt=null,te=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],y=null,p=!1,m=null,v=null,A=null,M=null,C=null,E=null,g=null,_=new ie(0,0,0),I=0,S=!1,F=null,X=null,k=null,Z=null,$=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,rt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(at)[1]),j=rt>=1):at.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),j=rt>=2);let dt=null,bt={},_t=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),T=new Ne().fromArray(_t),W=new Ne().fromArray(It);function P(G,N,z,J){let K=new Uint8Array(4),lt=i.createTexture();i.bindTexture(G,lt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<z;At++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(N+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return lt}let O={};O[i.TEXTURE_2D]=P(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=P(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=P(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=P(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),R(i.DEPTH_TEST),a.setFunc(Nr),V(!1),tt(su),R(i.CULL_FACE),D(ar);function R(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function U(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ct(G,N){return G===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===N&&d[i.READ_FRAMEBUFFER]===N?!1:(i.bindFramebuffer(i.FRAMEBUFFER,N),d[i.DRAW_FRAMEBUFFER]=N,d[i.READ_FRAMEBUFFER]=N,!0):d[G]===N?!1:(i.bindFramebuffer(G,N),d[G]=N,!0)}function ht(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),d[G]||null}function Et(G,N){let z=x,J=!1;if(G){z=f.get(N),z===void 0&&(z=[],f.set(N,z));let K=G.textures;if(z.length!==K.length||z[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,At=K.length;lt<At;lt++)z[lt]=i.COLOR_ATTACHMENT0+lt;z.length=K.length,J=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,J=!0);J&&i.drawBuffers(z)}function Wt(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let gt={[or]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Bf]:i.FUNC_REVERSE_SUBTRACT};gt[zf]=i.MIN,gt[Hf]=i.MAX;let Tt={[kf]:i.ZERO,[Gf]:i.ONE,[Vf]:i.SRC_COLOR,[lu]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function D(G,N,z,J,K,lt,At,xt,te,wt){if(G===ar){p===!0&&(U(i.BLEND),p=!1);return}if(p===!1&&(R(i.BLEND),p=!0),G!==Ff){if(G!==m||wt!==S){if((v!==or||C!==or)&&(i.blendEquation(i.FUNC_ADD),v=or,C=or),wt)switch(G){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFunc(i.ONE,i.ONE);break;case au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",G);break}else switch(G){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case au:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",G);break}A=null,M=null,E=null,g=null,_.set(0,0,0),I=0,m=G,S=wt}return}K=K||N,lt=lt||z,At=At||J,(N!==v||K!==C)&&(i.blendEquationSeparate(gt[N],gt[K]),v=N,C=K),(z!==A||J!==M||lt!==E||At!==g)&&(i.blendFuncSeparate(Tt[z],Tt[J],Tt[lt],Tt[At]),A=z,M=J,E=lt,g=At),(xt.equals(_)===!1||te!==I)&&(i.blendColor(xt.r,xt.g,xt.b,te),_.copy(xt),I=te),m=G,S=!1}function Q(G,N){G.side===Ce?U(i.CULL_FACE):R(i.CULL_FACE);let z=G.side===xn;N&&(z=!z),V(z),G.blending===Zr&&G.transparent===!1?D(ar):D(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let J=G.stencilWrite;o.setTest(J),J&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(G){F!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),F=G)}function tt(G){G!==Df?(R(i.CULL_FACE),G!==X&&(G===su?i.cullFace(i.BACK):G===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),X=G}function it(G){G!==k&&(j&&i.lineWidth(G),k=G)}function pt(G,N,z){G?(R(i.POLYGON_OFFSET_FILL),(Z!==N||$!==z)&&(Z=N,$=z,a.getReversed()&&(N=-N,z=-z),i.polygonOffset(N,z))):U(i.POLYGON_OFFSET_FILL)}function mt(G){G?R(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Ct(G){G===void 0&&(G=i.TEXTURE0+et-1),dt!==G&&(i.activeTexture(G),dt=G)}function H(G,N,z){z===void 0&&(dt===null?z=i.TEXTURE0+et-1:z=dt);let J=bt[z];J===void 0&&(J={type:void 0,texture:void 0},bt[z]=J),(J.type!==G||J.texture!==N)&&(dt!==z&&(i.activeTexture(z),dt=z),i.bindTexture(G,N||O[G]),J.type=G,J.texture=N)}function Nt(){let G=bt[dt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(G){me("WebGLState:",G)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(G){me("WebGLState:",G)}}function ft(){try{i.texSubImage2D(...arguments)}catch(G){me("WebGLState:",G)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(G){me("WebGLState:",G)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(G){me("WebGLState:",G)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){me("WebGLState:",G)}}function L(){try{i.texStorage2D(...arguments)}catch(G){me("WebGLState:",G)}}function b(){try{i.texStorage3D(...arguments)}catch(G){me("WebGLState:",G)}}function nt(){try{i.texImage2D(...arguments)}catch(G){me("WebGLState:",G)}}function Rt(){try{i.texImage3D(...arguments)}catch(G){me("WebGLState:",G)}}function St(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function Ot(G,N){u[G]!==N&&(i.pixelStorei(G,N),u[G]=N)}function Gt(G){T.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),T.copy(G))}function yt(G){W.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),W.copy(G))}function vt(G,N){let z=c.get(N);z===void 0&&(z=new WeakMap,c.set(N,z));let J=z.get(G);J===void 0&&(J=i.getUniformBlockIndex(N,G.name),i.uniformBlockBinding(N,J,J),z.set(G,J))}function Bt(G,N,z){let K=c.get(N).get(G);l[K]!==z&&(i.bindBufferBase(i.UNIFORM_BUFFER,K,z),l[K]=z)}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},dt=null,bt={},d={},l={},f=new WeakMap,x=[],y=null,p=!1,m=null,v=null,A=null,M=null,C=null,E=null,g=null,_=new ie(0,0,0),I=0,S=!1,F=null,X=null,k=null,Z=null,$=null,T.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:R,disable:U,bindFramebuffer:ct,getBoundFramebuffer:ht,drawBuffers:Et,useProgram:Wt,setBlending:D,setMaterial:Q,setFlipSided:V,setCullFace:tt,setLineWidth:it,setPolygonOffset:pt,setScissorTest:mt,activeTexture:Ct,bindTexture:H,unbindTexture:Nt,compressedTexImage2D:Ht,compressedTexImage3D:ne,texImage2D:nt,texImage3D:Rt,pixelStorei:Ot,getParameter:St,updateUBOMapping:vt,uniformBlockBinding:Bt,texStorage2D:L,texStorage3D:b,texSubImage2D:ft,texSubImage3D:Jt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:jt,scissor:Gt,viewport:yt,reset:se}}function s1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,y=new FinalizationRegistry(L=>x.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,b){return p?new OffscreenCanvas(L,b):Ra("canvas")}function v(L,b,nt){let Rt=1,St=jt(L);if((St.width>nt||St.height>nt)&&(Rt=nt/Math.max(St.width,St.height)),Rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Ot=Math.floor(Rt*St.width),Gt=Math.floor(Rt*St.height);d===void 0&&(d=m(Ot,Gt));let yt=b?m(Ot,Gt):d;return yt.width=Ot,yt.height=Gt,yt.getContext("2d").drawImage(L,0,0,Ot,Gt),de("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Ot+"x"+Gt+")."),yt}else return"data"in L&&de("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function A(L){return L.type===Kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,b,nt,Rt,St,Ot=!1){if(L!==null){if(i[L]!==void 0)return i[L];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Gt;Rt&&(Gt=t.get("EXT_texture_norm16"),Gt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=b;if(b===i.RED&&(nt===i.FLOAT&&(yt=i.R32F),nt===i.HALF_FLOAT&&(yt=i.R16F),nt===i.UNSIGNED_BYTE&&(yt=i.R8),nt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.R16_EXT),nt===i.SHORT&&Gt&&(yt=Gt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(yt=i.R8UI),nt===i.UNSIGNED_SHORT&&(yt=i.R16UI),nt===i.UNSIGNED_INT&&(yt=i.R32UI),nt===i.BYTE&&(yt=i.R8I),nt===i.SHORT&&(yt=i.R16I),nt===i.INT&&(yt=i.R32I)),b===i.RG&&(nt===i.FLOAT&&(yt=i.RG32F),nt===i.HALF_FLOAT&&(yt=i.RG16F),nt===i.UNSIGNED_BYTE&&(yt=i.RG8),nt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.RG16_EXT),nt===i.SHORT&&Gt&&(yt=Gt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(yt=i.RG8UI),nt===i.UNSIGNED_SHORT&&(yt=i.RG16UI),nt===i.UNSIGNED_INT&&(yt=i.RG32UI),nt===i.BYTE&&(yt=i.RG8I),nt===i.SHORT&&(yt=i.RG16I),nt===i.INT&&(yt=i.RG32I)),b===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),nt===i.UNSIGNED_INT&&(yt=i.RGB32UI),nt===i.BYTE&&(yt=i.RGB8I),nt===i.SHORT&&(yt=i.RGB16I),nt===i.INT&&(yt=i.RGB32I)),b===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),nt===i.UNSIGNED_INT&&(yt=i.RGBA32UI),nt===i.BYTE&&(yt=i.RGBA8I),nt===i.SHORT&&(yt=i.RGBA16I),nt===i.INT&&(yt=i.RGBA32I)),b===i.RGB&&(nt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.RGB16_EXT),nt===i.SHORT&&Gt&&(yt=Gt.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(yt=i.R11F_G11F_B10F)),b===i.RGBA){let vt=Ot?Aa:Pe.getTransfer(St);nt===i.FLOAT&&(yt=i.RGBA32F),nt===i.HALF_FLOAT&&(yt=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(yt=vt===We?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&Gt&&(yt=Gt.RGBA16_EXT),nt===i.SHORT&&Gt&&(yt=Gt.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function g(L,b){let nt;return L?b===null||b===Oi||b===cr?nt=i.DEPTH24_STENCIL8:b===Kn?nt=i.DEPTH32F_STENCIL8:b===$r&&(nt=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Oi||b===cr?nt=i.DEPTH_COMPONENT24:b===Kn?nt=i.DEPTH_COMPONENT32F:b===$r&&(nt=i.DEPTH_COMPONENT16),nt}function _(L,b){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==rn&&L.minFilter!==Wn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function I(L){let b=new WeakRef(L);n.get(L).__ref=b,x.add(b),y.register(L,b,b)}function S(L){let b=n.get(L).__ref;b!==void 0&&(x.delete(b),y.unregister(b))}function F(L){k(L.target)}function X(L){Z(L.target)}function k(L){L.removeEventListener("dispose",F),S(L),et(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function Z(L){L.removeEventListener("dispose",X),S(L),rt(L)}function $(){for(let L of x){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?Z(b):k(b))}x.clear(),u.clear()}function et(L){let b=n.get(L);if(b.__webglInit===void 0)return;let nt=L.source,Rt=f.get(nt);if(Rt){let St=Rt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&j(L),Object.keys(Rt).length===0&&f.delete(nt)}n.remove(L)}function j(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let nt=L.source,Rt=f.get(nt);delete Rt[b.__cacheKey],a.memory.textures--}function rt(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let nt=L.depthTexture;if(nt&&nt.renderTarget===L&&k(nt),L.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(b.__webglFramebuffer[St]))for(let Ot=0;Ot<b.__webglFramebuffer[St].length;Ot++)i.deleteFramebuffer(b.__webglFramebuffer[St][Ot]);else i.deleteFramebuffer(b.__webglFramebuffer[St]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[St])}else{if(Array.isArray(b.__webglFramebuffer))for(let St=0;St<b.__webglFramebuffer.length;St++)i.deleteFramebuffer(b.__webglFramebuffer[St]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let St=0;St<b.__webglColorRenderbuffer.length;St++)b.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[St]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Rt=L.textures;for(let St=0,Ot=Rt.length;St<Ot;St++){let Gt=n.get(Rt[St]);Gt.__webglTexture&&(i.deleteTexture(Gt.__webglTexture),a.memory.textures--),n.remove(Rt[St])}n.remove(L)}let at=0;function dt(){at=0}function bt(){return at}function _t(L){at=L}function It(){let L=at;return L>=s.maxTextures&&de("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,L}function T(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function W(L,b){let nt=n.get(L);if(L.isVideoTexture&&Jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){let Rt=L.image;if(Rt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{D(nt,L,b);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+b)}function P(L,b){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){D(nt,L,b);return}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+b)}function O(L,b){let nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){D(nt,L,b);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+b)}function R(L,b){let nt=n.get(L);if(L.version>0&&nt.__version!==L.version){Q(nt,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+b)}let U={[di]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},ct={[rn]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[xu]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[ip]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},ht={[op]:i.NEVER,[Tu]:i.ALWAYS,[lp]:i.LESS,[Eu]:i.LEQUAL,[cp]:i.EQUAL,[wu]:i.GEQUAL,[hp]:i.GREATER,[up]:i.NOTEQUAL};function Et(L,b){let nt=b.magFilter,Rt=b.minFilter;if(b.type===Kn&&b.format!==Xi&&b.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((nt!==rn||Rt!==rn&&Rt!==ec)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=rn,Rt=Rt!==rn&&Rt!==Wn&&b.mipmaps.length>0?ec:rn),i.texParameteri(L,i.TEXTURE_WRAP_S,U[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,U[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,U[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ct[nt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ct[Rt]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ht[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==xu&&b.minFilter!==lr||b.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(L,b){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",F),I(b));let Rt=b.source,St=f.get(Rt);St===void 0&&(St={},f.set(Rt,St));let Ot=T(b);if(Ot!==L.__cacheKey){St[Ot]===void 0&&(St[Ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,nt=!0),St[Ot].usedTimes++;let Gt=St[L.__cacheKey];Gt!==void 0&&(St[L.__cacheKey].usedTimes--,Gt.usedTimes===0&&j(b)),L.__cacheKey=Ot,L.__webglTexture=St[Ot].texture}return nt}function gt(L,b,nt){return Math.floor(Math.floor(L/nt)/b)}function Tt(L,b,nt,Rt){let Ot=L.updateRanges;if(Ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,nt,Rt,b.data);else{Ot.sort((se,G)=>se.start-G.start);let Gt=0;for(let se=1;se<Ot.length;se++){let G=Ot[Gt],N=Ot[se],z=G.start+G.count,J=gt(N.start,b.width,4),K=gt(G.start,b.width,4);N.start<=z+1&&J===K&&gt(N.start+N.count-1,b.width,4)===J?G.count=Math.max(G.count,N.start+N.count-G.start):(++Gt,Ot[Gt]=N)}Ot.length=Gt+1;let yt=e.getParameter(i.UNPACK_ROW_LENGTH),vt=e.getParameter(i.UNPACK_SKIP_PIXELS),Bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let se=0,G=Ot.length;se<G;se++){let N=Ot[se],z=Math.floor(N.start/4),J=Math.ceil(N.count/4),K=z%b.width,lt=Math.floor(z/b.width),At=J,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt),e.texSubImage2D(i.TEXTURE_2D,0,K,lt,At,xt,nt,Rt,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,yt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function D(L,b,nt){let Rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Rt=i.TEXTURE_3D);let St=Wt(L,b),Ot=b.source;e.bindTexture(Rt,L.__webglTexture,i.TEXTURE0+nt);let Gt=n.get(Ot);if(Ot.version!==Gt.__version||St===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let xt=Pe.getPrimaries(Pe.workingColorSpace),te=b.colorSpace===ai?null:Pe.getPrimaries(b.colorSpace),wt=b.colorSpace===ai||xt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let vt=v(b.image,!1,s.maxTextureSize);vt=Ut(b,vt);let Bt=r.convert(b.format,b.colorSpace),se=r.convert(b.type),G=E(b.internalFormat,Bt,se,b.normalized,b.colorSpace,b.isVideoTexture);Et(Rt,b);let N,z=b.mipmaps,J=b.isVideoTexture!==!0,K=Gt.__version===void 0||St===!0,lt=Ot.dataReady,At=_(b,vt);if(b.isDepthTexture)G=g(b.format===Ji,b.type),K&&(J?e.texStorage2D(i.TEXTURE_2D,1,G,vt.width,vt.height):e.texImage2D(i.TEXTURE_2D,0,G,vt.width,vt.height,0,Bt,se,null));else if(b.isDataTexture)if(z.length>0){J&&K&&e.texStorage2D(i.TEXTURE_2D,At,G,z[0].width,z[0].height);for(let xt=0,te=z.length;xt<te;xt++)N=z[xt],J?lt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,N.width,N.height,Bt,se,N.data):e.texImage2D(i.TEXTURE_2D,xt,G,N.width,N.height,0,Bt,se,N.data);b.generateMipmaps=!1}else J?(K&&e.texStorage2D(i.TEXTURE_2D,At,G,vt.width,vt.height),lt&&Tt(b,vt,Bt,se)):e.texImage2D(i.TEXTURE_2D,0,G,vt.width,vt.height,0,Bt,se,vt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){J&&K&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,G,z[0].width,z[0].height,vt.depth);for(let xt=0,te=z.length;xt<te;xt++)if(N=z[xt],b.format!==mi)if(Bt!==null)if(J){if(lt)if(b.layerUpdates.size>0){let wt=Nu(N.width,N.height,b.format,b.type);for(let Mt of b.layerUpdates){let Xt=N.data.subarray(Mt*wt/N.data.BYTES_PER_ELEMENT,(Mt+1)*wt/N.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Mt,N.width,N.height,1,Bt,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,N.width,N.height,vt.depth,Bt,N.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,G,N.width,N.height,vt.depth,0,N.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,N.width,N.height,vt.depth,Bt,se,N.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,G,N.width,N.height,vt.depth,0,Bt,se,N.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{J&&K&&e.texStorage2D(i.TEXTURE_2D,At,G,z[0].width,z[0].height);for(let xt=0,te=z.length;xt<te;xt++)N=z[xt],b.format!==mi?Bt!==null?J?lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,N.width,N.height,Bt,N.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,G,N.width,N.height,0,N.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?lt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,N.width,N.height,Bt,se,N.data):e.texImage2D(i.TEXTURE_2D,xt,G,N.width,N.height,0,Bt,se,N.data)}else if(b.isDataArrayTexture)if(J){if(K&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,G,vt.width,vt.height,vt.depth),lt)if(b.layerUpdates.size>0){let xt=Nu(vt.width,vt.height,b.format,b.type);for(let te of b.layerUpdates){let wt=vt.data.subarray(te*xt/vt.data.BYTES_PER_ELEMENT,(te+1)*xt/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,vt.width,vt.height,1,Bt,se,wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,Bt,se,vt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,vt.width,vt.height,vt.depth,0,Bt,se,vt.data);else if(b.isData3DTexture)J?(K&&e.texStorage3D(i.TEXTURE_3D,At,G,vt.width,vt.height,vt.depth),lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,Bt,se,vt.data)):e.texImage3D(i.TEXTURE_3D,0,G,vt.width,vt.height,vt.depth,0,Bt,se,vt.data);else if(b.isFramebufferTexture){if(K)if(J)e.texStorage2D(i.TEXTURE_2D,At,G,vt.width,vt.height);else{let xt=vt.width,te=vt.height;for(let wt=0;wt<At;wt++)e.texImage2D(i.TEXTURE_2D,wt,G,xt,te,0,Bt,se,null),xt>>=1,te>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),vt.hasAttribute("drawable")||vt.setAttribute("drawable",""),vt.parentNode!==xt){xt.appendChild(vt),u.add(b),xt.onpaint=Xt=>{let ge=Xt.changedElements;for(let Le of u)ge.includes(Le.image)&&(Le.needsUpdate=!0)},xt.requestPaint();return}let te;try{te=xt.getElementImageDefaultSize(vt)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;xt.requestPaint();return}let wt=Math.ceil(te.width),Mt=Math.ceil(te.height);if(wt===0||Mt===0)return;(K||L.__width!==wt||L.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=wt,L.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,vt,{width:wt,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(z.length>0){if(J&&K){let xt=jt(z[0]);e.texStorage2D(i.TEXTURE_2D,At,G,xt.width,xt.height)}for(let xt=0,te=z.length;xt<te;xt++)N=z[xt],J?lt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Bt,se,N):e.texImage2D(i.TEXTURE_2D,xt,G,Bt,se,N);b.generateMipmaps=!1}else if(J){if(K){let xt=jt(vt);e.texStorage2D(i.TEXTURE_2D,At,G,xt.width,xt.height)}lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,se,vt)}else e.texImage2D(i.TEXTURE_2D,0,G,Bt,se,vt);A(b)&&b.mipmapsAutoUpdate===!0&&M(Rt),Gt.__version=Ot.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Q(L,b,nt){if(b.image.length!==6)return;let Rt=Wt(L,b),St=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);let Ot=n.get(St);if(St.version!==Ot.__version||Rt===!0){e.activeTexture(i.TEXTURE0+nt);let Gt=Pe.getPrimaries(Pe.workingColorSpace),yt=b.colorSpace===ai?null:Pe.getPrimaries(b.colorSpace),vt=b.colorSpace===ai||Gt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Bt=b.isCompressedTexture||b.image[0].isCompressedTexture,se=b.image[0]&&b.image[0].isDataTexture,G=[];for(let Mt=0;Mt<6;Mt++)!Bt&&!se?G[Mt]=v(b.image[Mt],!0,s.maxCubemapSize):G[Mt]=se?b.image[Mt].image:b.image[Mt],G[Mt]=Ut(b,G[Mt]);let N=G[0],z=r.convert(b.format,b.colorSpace),J=r.convert(b.type),K=E(b.internalFormat,z,J,b.normalized,b.colorSpace),lt=b.isVideoTexture!==!0,At=Ot.__version===void 0||Rt===!0,xt=St.dataReady,te=_(b,N);Et(i.TEXTURE_CUBE_MAP,b);let wt;if(b.isDepthTexture){if(K=g(b.format===Ji,b.type),At)if(lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,K,N.width,N.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,K,N.width,N.height,0,z,J,null)}else if(Bt){lt&&At&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,K,N.width,N.height);for(let Mt=0;Mt<6;Mt++){wt=G[Mt].mipmaps;for(let Xt=0;Xt<wt.length;Xt++){let ge=wt[Xt];b.format!==mi?z!==null?lt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,ge.width,ge.height,z,ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,K,ge.width,ge.height,0,ge.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,0,0,ge.width,ge.height,z,J,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt,K,ge.width,ge.height,0,z,J,ge.data)}}}else{if(wt=b.mipmaps,lt&&At){wt.length>0&&te++;let Mt=jt(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,K,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(se){lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,G[Mt].width,G[Mt].height,z,J,G[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,K,G[Mt].width,G[Mt].height,0,z,J,G[Mt].data);for(let Xt=0;Xt<wt.length;Xt++){let Le=wt[Xt].image[Mt].image;lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,Le.width,Le.height,z,J,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,K,Le.width,Le.height,0,z,J,Le.data)}}else{lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,z,J,G[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,K,z,J,G[Mt]);for(let Xt=0;Xt<wt.length;Xt++){let ge=wt[Xt];lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,0,0,z,J,ge.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Xt+1,K,z,J,ge.image[Mt])}}}A(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ot.__version=St.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function V(L,b,nt,Rt,St,Ot){let Gt=r.convert(nt.format,nt.colorSpace),yt=r.convert(nt.type),vt=E(nt.internalFormat,Gt,yt,nt.normalized,nt.colorSpace),Bt=n.get(b),se=n.get(nt);if(se.__renderTarget=b,!Bt.__hasExternalTextures){let G=Math.max(1,b.width>>Ot),N=Math.max(1,b.height>>Ot);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Ot,vt,G,N,b.depth,0,Gt,yt,null):e.texImage2D(St,Ot,vt,G,N,0,Gt,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,St,se.__webglTexture,0,ne(b)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Rt,St,se.__webglTexture,Ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(L,b,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let Rt=b.depthTexture,St=Rt&&Rt.isDepthTexture?Rt.type:null,Ot=g(b.stencilBuffer,St),Gt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(b),Ot,b.width,b.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(b),Ot,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,L)}else{let Rt=b.textures;for(let St=0;St<Rt.length;St++){let Ot=Rt[St],Gt=r.convert(Ot.format,Ot.colorSpace),yt=r.convert(Ot.type),vt=E(Ot.internalFormat,Gt,yt,Ot.normalized,Ot.colorSpace);ft(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(b),vt,b.width,b.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(b),vt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,vt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(L,b,nt){let Rt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=n.get(b.depthTexture);St.__renderTarget=b;let Ot=Rt?b.depthTexture.image[0]:b.depthTexture.image;(!St.__webglTexture||Ot.width!==b.width||Ot.height!==b.height)&&(Ot.width=b.width,Ot.height=b.height,b.depthTexture.needsUpdate=!0),Rt?R(b.depthTexture,0):W(b.depthTexture,0);let Gt=St.__webglTexture,yt=ne(b),vt=Rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,Bt=b.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xi)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Bt,vt,Gt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Bt,vt,Gt,0);else if(b.depthTexture.format===Ji)ft(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Bt,vt,Gt,0,yt):i.framebufferTexture2D(i.FRAMEBUFFER,Bt,vt,Gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(L){let b=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let Rt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Rt){let St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Rt.removeEventListener("dispose",St)};Rt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=Rt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(nt)for(let Rt=0;Rt<6;Rt++)it(b.__webglFramebuffer[Rt],L,Rt);else L.texture.mipmaps.length>0?it(b.__webglFramebuffer[0],L,0):it(b.__webglFramebuffer,L,0);else if(nt){b.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Rt]),b.__webglDepthbuffer[Rt]===void 0)b.__webglDepthbuffer[Rt]=i.createRenderbuffer(),tt(b.__webglDepthbuffer[Rt],L,!1);else{let St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=b.__webglDepthbuffer[Rt];i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Ot)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),tt(b.__webglDepthbuffer,L,!1);else{let St=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(L,b,nt){let Rt=n.get(L);b!==void 0&&V(Rt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&pt(L)}function Ct(L){let b=L.texture,nt=n.get(L),Rt=n.get(b);L.addEventListener("dispose",X),I(L);let St=L.textures,Ot=L.isWebGLCubeRenderTarget===!0,Gt=St.length>1;if(Gt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture()),Rt.__version=b.version,a.memory.textures++),Ot){nt.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(b.mipmaps.length>0){nt.__webglFramebuffer[yt]=[];for(let vt=0;vt<b.mipmaps.length;vt++)nt.__webglFramebuffer[yt][vt]=i.createFramebuffer()}else nt.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){nt.__webglFramebuffer=[];for(let yt=0;yt<b.mipmaps.length;yt++)nt.__webglFramebuffer[yt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let yt=0,vt=St.length;yt<vt;yt++){let Bt=n.get(St[yt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ft(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let yt=0;yt<St.length;yt++){let vt=St[yt];nt.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[yt]);let Bt=r.convert(vt.format,vt.colorSpace),se=r.convert(vt.type),G=E(vt.internalFormat,Bt,se,vt.normalized,vt.colorSpace,L.isXRRenderTarget===!0),N=ne(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,N,G,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ot){e.bindTexture(i.TEXTURE_CUBE_MAP,Rt.__webglTexture),Et(i.TEXTURE_CUBE_MAP,b);for(let yt=0;yt<6;yt++)if(b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)V(nt.__webglFramebuffer[yt][vt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,vt);else V(nt.__webglFramebuffer[yt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);A(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Gt){for(let yt=0,vt=St.length;yt<vt;yt++){let Bt=St[yt],se=n.get(Bt),G=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(G=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,se.__webglTexture),Et(G,Bt),V(nt.__webglFramebuffer,L,Bt,i.COLOR_ATTACHMENT0+yt,G,0),A(Bt)&&M(G)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(yt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,Rt.__webglTexture),Et(yt,b),b.mipmaps.length>0)for(let vt=0;vt<b.mipmaps.length;vt++)V(nt.__webglFramebuffer[vt],L,b,i.COLOR_ATTACHMENT0,yt,vt);else V(nt.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,yt,0);A(b)?M(yt):b.mipmaps.length>0&&i.texParameteri(yt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&pt(L)}function H(L){let b=L.textures;for(let nt=0,Rt=b.length;nt<Rt;nt++){let St=b[nt];if(A(St)&&St.mipmapsAutoUpdate===!0){let Ot=C(L),Gt=n.get(St).__webglTexture;e.bindTexture(Ot,Gt),M(Ot),e.unbindTexture()}}}let Nt=[];function Ht(L){if(L.samples>0){if(ft(L)===!1){let b=L.textures,nt=L.width,Rt=L.height,St=i.COLOR_BUFFER_BIT,Ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(L),yt=b.length>1;if(yt)for(let Bt=0;Bt<b.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Bt=0;Bt<b.length;Bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Bt]);let se=n.get(b[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,nt,Rt,0,0,nt,Rt,St,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+Bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Nt.push(Ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Bt=0;Bt<b.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Bt]);let se=n.get(b[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ne(L){return Math.min(s.maxSamples,L.samples)}function ft(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Jt(L){let b=a.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Ut(L,b){let nt=L.colorSpace,Rt=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Ta&&nt!==ai&&(Pe.getTransfer(nt)===We?(Rt!==mi||St!==Jn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",nt)),b}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=dt,this.getTextureUnits=bt,this.setTextureUnits=_t,this.setTexture2D=W,this.setTexture2DArray=P,this.setTexture3D=O,this.setTextureCube=R,this.rebindTextures=mt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ft,this.dispose=$}function r1(i,t){function e(n,s=ai){let r,a=Pe.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===mi)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===po||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return a===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return r.COMPRESSED_R11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yc||n===vc||n===Mc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return a===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===mo||n===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function c1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Iu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,M=v.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(l1.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(nm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h1(i,t,e,n){let s={},r={};function a(v,A){let M=A.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,A){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let C=A.program;n.updateUBOMapping(v,C);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let A=i.createBuffer(),M=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],M=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,g=M.length;E<g;E++){let _=M[E];if(Array.isArray(_))for(let I=0,S=_.length;I<S;I++)h(_[I],E,I,C);else h(_,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,M,C){if(d(v,A,M,C)===!0){let E=v.__offset,g=v.value;if(Array.isArray(g)){let _=0;for(let I=0;I<g.length;I++){let S=g[I],F=y(S,!0);u(S,v.__data,_),_+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function u(v,A,M){typeof v=="number"||typeof v=="boolean"?A[M]=v:v.isMatrix3?(A[M]=v.elements[0],A[M+1]=v.elements[1],A[M+2]=v.elements[2],A[M+3]=0,A[M+4]=v.elements[3],A[M+5]=v.elements[4],A[M+6]=v.elements[5],A[M+7]=0,A[M+8]=v.elements[6],A[M+9]=v.elements[7],A[M+10]=v.elements[8],A[M+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-M),M):v.toArray(A,M)}function d(v,A,M,C){let E=v.value,g=A+"_"+M;if(Array.isArray(E)){C[g]===void 0&&(C[g]=[]);let _=C[g],I=!1;for(let S=0;S<E.length;S++)f(E[S],_,S)===!0&&(I=!0);return I}return f(E,C,g)}function f(v,A,M){if(A[M]===void 0)return typeof v=="number"||typeof v=="boolean"?A[M]=v:ArrayBuffer.isView(v)?A[M]=v.slice():A[M]=v.clone(),!0;{let C=A[M];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return A[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function x(v){let A=v.uniforms,M=0,C=16;for(let g=0,_=A.length;g<_;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let S=0,F=I.length;S<F;S++){let X=I[S],k=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(A[g])||Array.isArray(X.value),$=M;for(let j=0,rt=k.length;j<rt;j++){let at=k[j],dt=y(at,Z),bt=M%C,_t=bt%dt.boundary,It=bt+_t;M+=_t,It!==0&&C-It<dt.storage&&(M+=C-It),j===0&&($=M),M+=dt.storage}let et=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new et((M-$)/Float32Array.BYTES_PER_ELEMENT),X.__offset=$}}let E=M%C;return E>0&&(M+=C-E),v.__size=M,v.__cache={},this}function y(v,A){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):de("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let A=v.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function d1(){return Ki===null&&(Ki=new kr(u1,16,16,Us,ri),Ki.name="DFG_LUT",Ki.minFilter=Wn,Ki.magFilter=Wn,Ki.wrapS=ci,Ki.wrapT=ci,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,Hg,kg,Gg,Vg,Wg,Xg,qg,Yg,Zg,$g,Jg,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,_x,yx,vx,Mx,Sx,bx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Zx,$x,Jx,Kx,jx,Qx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,y_,v_,M_,S_,b_,E_,w_,T_,A_,R_,C_,P_,I_,L_,D_,N_,U_,F_,O_,B_,z_,H_,k_,G_,V_,W_,X_,q_,Y_,Z_,$_,J_,K_,j_,Q_,ty,ey,ny,iy,sy,Ae,yo,Wc,ry,Ap,ay,Vu,Yt,ji,Gc,ly,Yp,Rp,py,my,Zp,$p,gy,xy,_y,Kr,Cy,Jp,Kp,jp,Qp,tm,em,Cp,Pp,Ip,Lp,Dp,Wu,Xu,qu,ku,Jr,_v,yv,Fp,bv,Vc,Cv,Iv,Dv,Uv,Ov,Hv,Zu,$u,Zv,jv,Qv,t1,e1,Xp,xo,Gu,a1,o1,Ju,Ku,l1,nm,u1,Ki,qc,ms=ti(()=>{Hu();Hu();Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xx=`#ifdef USE_ANISOTROPY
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,k_=`#define LAMBERT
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,ty=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ny=`uniform vec3 color;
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
}`,iy=`uniform float rotation;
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
}`,sy=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:zg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:kg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:$g,defaultnormal_vertex:Jg,displacementmap_pars_vertex:Kg,displacementmap_vertex:jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:tx,colorspace_fragment:ex,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:xx,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:dx,lightmap_pars_fragment:fx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:_x,lights_toon_pars_fragment:yx,lights_phong_fragment:vx,lights_phong_pars_fragment:Mx,lights_physical_fragment:Sx,lights_physical_pars_fragment:bx,lights_fragment_begin:Ex,lights_fragment_maps:wx,lights_fragment_end:Tx,lightprobes_pars_fragment:Ax,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Cx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Ix,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Nx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Ox,morphinstance_vertex:Bx,morphcolor_vertex:zx,morphnormal_vertex:Hx,morphtarget_pars_vertex:kx,morphtarget_vertex:Gx,normal_fragment_begin:Vx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:jx,opaque_fragment:Qx,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:l_,shadowmap_vertex:c_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:d_,skinning_vertex:f_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:x_,tonemapping_pars_fragment:__,transmission_fragment:y_,transmission_pars_fragment:v_,uv_pars_fragment:M_,uv_pars_vertex:S_,uv_vertex:b_,worldpos_vertex:E_,background_vert:w_,background_frag:T_,backgroundCube_vert:A_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:P_,depth_vert:I_,depth_frag:L_,distance_vert:D_,distance_frag:N_,equirect_vert:U_,equirect_frag:F_,linedashed_vert:O_,linedashed_frag:B_,meshbasic_vert:z_,meshbasic_frag:H_,meshlambert_vert:k_,meshlambert_frag:G_,meshmatcap_vert:V_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:Z_,meshphysical_vert:$_,meshphysical_frag:J_,meshtoon_vert:K_,meshtoon_frag:j_,points_vert:Q_,points_frag:ty,shadow_vert:ey,shadow_frag:ny,sprite_vert:iy,sprite_frag:sy},yo=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ar});r.uniforms.tEquirect.value=e;let a=new qt(s,r),o=e.minFilter;return e.minFilter===lr&&(e.minFilter=Wn),new qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new qt(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fs||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};ry=256,Ap=256,ay=512,Vu=class{constructor(t){this._cubeMapGenerator=new Wc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zc(6/r),16),ry),o=Math.min(2*a,Ap),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xc(a,!1,!1),n.texture.minFilter=Wn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=oy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fs||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zc(s),Ap),ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Yt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ji={basic:{uniforms:Hn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Hn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Hn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Hn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Hn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Hn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Hn([Yt.points,Yt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Hn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Hn([Yt.common,Yt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Hn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Hn([Yt.sprite,Yt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Hn([Yt.common,Yt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Hn([Yt.lights,Yt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ji.physical={uniforms:Hn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};Gc={r:0,b:0,g:0},ly=new xe,Yp=new _e;Yp.set(-1,0,0,0,1,0,0,0,1);Rp=256,py=3,my=20,Zp=256,$p=16,gy=3,xy=new q,_y=new ie,Kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=xy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(_y));let p=new qr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rp,zc(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===Ns?this._setSize(t.image.length===0?Rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xc(t,!1,!1),n=Math.log2(t)-py;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yy(),this._integrationMaterial=vy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/$p);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=My());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Cy={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};Jp=new Xn,Kp=new ds(1,1),jp=new Ba(1),Qp=new Pa,tm=new Il,em=new Oa,Cp=[],Pp=[],Ip=new Float32Array(16),Lp=new Float32Array(9),Dp=new Float32Array(4);Wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jy(e.type)}},Xu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ku=/(\w+)(\])?(\[|\.)?/g;Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};_v=37297,yv=0;Fp=new _e;bv={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[ao]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};Vc=new q;Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Dv={[rr]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};Uv={[Ns]:"ENVMAP_MODE_REFRACTION"};Ov={[tc]:"ENVMAP_BLENDING_MULTIPLY",[tp]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};Hv=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $u(t),e.set(t,n)),n}},$u=class{constructor(t){this.id=Hv++,this.code=t,this.usedTimes=0}};Zv=0;jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,t1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],e1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Xp=new xe,xo=new q,Gu=new q;a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o1=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pi({vertexShader:a1,fragmentShader:o1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,y=typeof XRWebGLBinding<"u",p=new Ju,m={},v=e.getContextAttributes(),A=null,M=null,C=[],E=[],g=new Lt,_=null,I=null,S=new In;S.viewport=new Ne;let F=new In;F.viewport=new Ne;let X=[S,F],k=new jl,Z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let W=C[T];return W===void 0&&(W=new zr,C[T]=W),W.getTargetRaySpace()},this.getControllerGrip=function(T){let W=C[T];return W===void 0&&(W=new zr,C[T]=W),W.getGripSpace()},this.getHand=function(T){let W=C[T];return W===void 0&&(W=new zr,C[T]=W),W.getHandSpace()};function et(T){let W=E.indexOf(T.inputSource);if(W===-1)return;let P=C[W];P!==void 0&&(P.update(T.inputSource,T.frame,c||a),P.dispatchEvent({type:T.type,data:T.inputSource}))}function j(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",rt);for(let T=0;T<C.length;T++){let W=E[T];W!==null&&(E[T]=null,C[T].disconnect(W))}Z=null,$=null,p.reset();for(let T in m)delete m[T];if(t.setRenderTarget(A),f=null,d=null,u=null,s=null,M=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(g.width,g.height,!1),I!==null){let T=I.camera;T.fov=I.fov,T.zoom=I.zoom,T.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){r=T,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){o=T,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(T){c=T},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",j),s.addEventListener("inputsourceschange",rt),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,O=null,R=null;v.depth&&(R=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,P=v.stencil?Ji:Xi,O=v.stencil?cr:Oi);let U={colorFormat:e.RGBA8,depthFormat:R,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(U),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new qn(d.textureWidth,d.textureHeight,{format:mi,type:Jn,depthTexture:new ds(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let P={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,P),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new qn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(T){for(let W=0;W<T.removed.length;W++){let P=T.removed[W],O=E.indexOf(P);O>=0&&(E[O]=null,C[O].disconnect(P))}for(let W=0;W<T.added.length;W++){let P=T.added[W],O=E.indexOf(P);if(O===-1){for(let U=0;U<C.length;U++)if(U>=E.length){E.push(P),O=U;break}else if(E[U]===null){E[U]=P,O=U;break}if(O===-1)break}let R=C[O];R&&R.connect(P)}}function at(T,W){W===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(W.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let W=T.near,P=T.far;p.texture!==null&&(p.depthNear>0&&(W=p.depthNear),p.depthFar>0&&(P=p.depthFar)),k.near=F.near=S.near=W,k.far=F.far=S.far=P,(Z!==k.near||$!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Z=k.near,$=k.far),k.layers.mask=T.layers.mask|6,S.layers.mask=k.layers.mask&-5,F.layers.mask=k.layers.mask&-3;let O=T.parent,R=k.cameras;at(k,O);for(let U=0;U<R.length;U++)at(R[U],O);k.projectionMatrix.copy(S.projectionMatrix),k.projectionMatrixInverse.copy(S.projectionMatrixInverse),I===null&&T.isPerspectiveCamera&&(I={camera:T,fov:T.fov,zoom:T.zoom}),dt(T,k,O)};function dt(T,W,P){P===null?T.matrix.copy(W.matrixWorld):(T.matrix.copy(P.matrixWorld),T.matrix.invert(),T.matrix.multiply(W.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(W.projectionMatrix),T.projectionMatrixInverse.copy(W.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=Rl*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(T){l=T,d!==null&&(d.fixedFoveation=T),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=T)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(T){return m[T]};let bt=null;function _t(T,W){if(h=W.getViewerPose(c||a),x=W,h!==null){let P=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let O=!1;P.length!==k.cameras.length&&(k.cameras.length=0,O=!0);for(let ht=0;ht<P.length;ht++){let Et=P[ht],Wt=null;if(f!==null)Wt=f.getViewport(Et);else{let Tt=u.getViewSubImage(d,Et);Wt=Tt.viewport,ht===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let gt=X[ht];gt===void 0&&(gt=new In,gt.layers.enable(ht),gt.viewport=new Ne,X[ht]=gt),gt.matrix.fromArray(Et.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Et.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),ht===0&&(k.matrix.copy(gt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),O===!0&&k.cameras.push(gt)}let R=s.enabledFeatures;if(R&&R.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ht=u.getDepthInformation(P[0]);ht&&ht.isValid&&ht.texture&&p.init(ht,s.renderState)}if(R&&R.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ht=0;ht<P.length;ht++){let Et=P[ht].camera;if(Et){let Wt=m[Et];Wt||(Wt=new za,m[Et]=Wt);let gt=u.getCameraImage(Et);Wt.sourceTexture=gt}}}}for(let P=0;P<C.length;P++){let O=E[P],R=C[P];O!==null&&R!==void 0&&R.update(O,W,c||a)}bt&&bt(T,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),x=null}let It=new qp;It.setAnimationLoop(_t),this.setAnimationLoop=function(T){bt=T},this.dispose=function(){}}},l1=new xe,nm=new _e;nm.set(-1,0,0,0,1,0,0,0,1);u1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;qc=class{constructor(t={}){let{canvas:e=dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Jn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let y=f,p=new Set([lc,oc,ac]),m=new Set([Jn,Oi,$r,cr,ic,sc]),v=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,E=null,g=[],_=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,F=!1,X=null,k=null,Z=null,$=null;this._outputColorSpace=hn;let et=0,j=0,rt=null,at=-1,dt=null,bt=new Ne,_t=new Ne,It=null,T=new ie(0),W=0,P=e.width,O=e.height,R=1,U=null,ct=null,ht=new Ne(0,0,P,O),Et=new Ne(0,0,P,O),Wt=!1,gt=new As,Tt=new Dl,D=!1,Q=!1,V=new xe,tt=new q,it=new Ne,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Ct(){return rt===null?R:1}let H=n;function Nt(w,Y){return e.getContext(w,Y)}let Ht,ne,ft,Jt,Ut,jt,L,b,nt,Rt,St,Ot,Gt,yt,vt,Bt,se,G,N,z,J,K,lt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),H===null){let Y="webgl2";if(H=Nt(Y,w),H===null)throw Nt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(w){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),me("WebGLRenderer: "+w.message),w}function At(){Ht=new by(H),Ht.init(),J=new r1(H,Ht),ne=new dy(H,Ht,t,J),ft=new i1(H,Ht),ne.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),k=H.createFramebuffer(),Z=H.createFramebuffer(),$=H.createFramebuffer(),Jt=new Ty(H),Ut=new Vv,jt=new s1(H,Ht,ft,Ut,ne,J,Jt),L=new Sy(S),b=new wg(H),K=new hy(H,b),nt=new Ey(H,b,Jt,K),Rt=new Ry(H,nt,b,K,Jt),G=new Ay(H,ne,jt),vt=new fy(Ut),St=new Gv(S,L,Ht,ne,K,vt),Ot=new c1(S,Ut),Gt=new Xv,yt=new Kv(Ht),se=new cy(S,L,ft,Rt,x,l),Bt=new n1(S,Rt,ne),lt=new h1(H,Jt,ne,ft),N=new uy(H,Ht,Jt),z=new wy(H,Ht,Jt),Jt.programs=St.programs,S.capabilities=ne,S.extensions=Ht,S.properties=Ut,S.renderLists=Gt,S.shadowMap=Bt,S.state=ft,S.info=Jt}y!==Jn&&(I=new Py(y,e.width,e.height,o,s,r));let xt=new Ku(S,H);this.xr=xt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(w){w===void 0||w===R||(R=w,this.setSize(P,O,!1))},this.getSize=function(w){return w.set(P,O)},this.setSize=function(w,Y,ut=!0){if(xt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}P=w,O=Y,e.width=Math.floor(w*R),e.height=Math.floor(Y*R),ut===!0&&(e.style.width=w+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(P*R,O*R).floor()},this.setDrawingBufferSize=function(w,Y,ut){P=w,O=Y,R=ut,e.width=Math.floor(w*ut),e.height=Math.floor(Y*ut),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(y===Jn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(bt)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,Y,ut,st){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,Y,ut,st),ft.viewport(bt.copy(ht).multiplyScalar(Ct()).round())},this.getScissor=function(w){return w.copy(Et)},this.setScissor=function(w,Y,ut,st){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,Y,ut,st),ft.scissor(_t.copy(Et).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){ft.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){U=w},this.setTransparentSort=function(w){ct=w},this.getClearColor=function(w){return w.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,ut=!0){let st=0;if(w){let ot=!1;if(rt!==null){let zt=rt.texture.format;ot=p.has(zt)}if(ot){let zt=rt.texture.type,ee=m.has(zt),kt=se.getClearColor(),Zt=se.getClearAlpha(),le=kt.r,ue=kt.g,be=kt.b;ee?(v[0]=le,v[1]=ue,v[2]=be,v[3]=Zt,H.clearBufferuiv(H.COLOR,0,v)):(A[0]=le,A[1]=ue,A[2]=be,A[3]=Zt,H.clearBufferiv(H.COLOR,0,A))}else st|=H.COLOR_BUFFER_BIT}Y&&(st|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(st|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&H.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),I!==null&&I.dispose(),se.dispose(),Gt.dispose(),yt.dispose(),jt.dispose(),Ut.dispose(),L.dispose(),Rt.dispose(),nt.dispose(),K.dispose(),lt.dispose(),St.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Re),xt.removeEventListener("sessionend",Ke),Be.stop()};function te(w){w.preventDefault(),Ca("WebGLRenderer: Context Lost."),F=!0}function wt(){Ca("WebGLRenderer: Context Restored."),F=!1;let w=Jt.autoReset,Y=Bt.enabled,ut=Bt.autoUpdate,st=Bt.needsUpdate,ot=Bt.type;At(),Jt.autoReset=w,Bt.enabled=Y,Bt.autoUpdate=ut,Bt.needsUpdate=st,Bt.type=ot}function Mt(w){me("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xt(w){let Y=w.target;Y.removeEventListener("dispose",Xt),ge(Y)}function ge(w){Le(w),Ut.remove(w)}function Le(w){let Y=Ut.get(w).programs;Y!==void 0&&(Y.forEach(function(ut){St.releaseProgram(ut)}),(w.isShaderMaterial||w.isNodeMaterial)&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,ut,st,ot,zt){Y===null&&(Y=pt);let ee=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,kt=Hi(w,Y,ut,st,ot);ft.setMaterial(st,ee);let Zt=ut.index,le=1;if(st.wireframe===!0){if(Zt=nt.getWireframeAttribute(ut),Zt===void 0)return;le=2}let ue=ut.drawRange,be=ut.attributes.position,re=ue.start*le,Ee=(ue.start+ue.count)*le;zt!==null&&(re=Math.max(re,zt.start*le),Ee=Math.min(Ee,(zt.start+zt.count)*le)),Zt!==null?(re=Math.max(re,0),Ee=Math.min(Ee,Zt.count)):be!=null&&(re=Math.max(re,0),Ee=Math.min(Ee,be.count));let je=Ee-re;if(je<0||je===1/0)return;K.setup(ot,st,kt,ut,Zt);let Xe,Ve=N;if(Zt!==null&&(Xe=b.get(Zt),Ve=z,Ve.setIndex(Xe)),ot.isMesh)st.wireframe===!0?(ft.setLineWidth(st.wireframeLinewidth*Ct()),Ve.setMode(H.LINES)):Ve.setMode(H.TRIANGLES);else if(ot.isLine){let Un=st.linewidth;Un===void 0&&(Un=1),ft.setLineWidth(Un*Ct()),ot.isLineSegments?Ve.setMode(H.LINES):ot.isLineLoop?Ve.setMode(H.LINE_LOOP):Ve.setMode(H.LINE_STRIP)}else ot.isPoints?Ve.setMode(H.POINTS):ot.isSprite&&Ve.setMode(H.TRIANGLES);if(ot.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))Ve.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let Un=ot._multiDrawStarts,ae=ot._multiDrawCounts,Gn=ot._multiDrawCount,He=Zt?b.get(Zt).bytesPerElement:1,Xs=Ut.get(st).currentProgram.getUniforms();for(let Fn=0;Fn<Gn;Fn++)Xs.setValue(H,"_gl_DrawID",Fn),Ve.render(Un[Fn]/He,ae[Fn])}else if(ot.isInstancedMesh)Ve.renderInstances(re,je,ot.count);else if(ut.isInstancedBufferGeometry){let Un=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,ae=Math.min(ut.instanceCount,Un);Ve.renderInstances(re,je,ae)}else Ve.render(re,je)};function qe(w,Y,ut,st){X!==null&&w.isNodeMaterial&&X.setObject(st,w),D===!0&&vt.setState(w,ut,!1),w.transparent===!0&&w.side===Ce&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,An(w,Y,st),w.side=Ds,w.needsUpdate=!0,An(w,Y,st),w.side=Ce):An(w,Y,st)}this.compile=function(w,Y,ut=null){ut===null&&(ut=w),X!==null&&X.renderStart(w,Y,ut),E=yt.get(ut),E.init(Y),_.push(E),ut.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(E.pushLight(ot),ot.castShadow&&E.pushShadow(ot))}),w!==ut&&w.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Y.layers)&&(E.pushLight(ot),ot.castShadow&&E.pushShadow(ot))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Q=this.localClippingEnabled,D=vt.init(this.clippingPlanes,Q),D===!0&&vt.setGlobalState(this.clippingPlanes,Y),X!==null&&Bt.render(E.state.shadowsArray,ut,Y);let st=new Set;return w.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let zt=ot.material;if(zt)if(Array.isArray(zt))for(let ee=0;ee<zt.length;ee++){let kt=zt[ee];qe(kt,ut,Y,ot),st.add(kt)}else qe(zt,ut,Y,ot),st.add(zt)}),E=_.pop(),X!==null&&X.renderEnd(),st},this.compileAsync=function(w,Y,ut=null){let st=this.compile(w,Y,ut);return new Promise(ot=>{function zt(){if(st.forEach(function(ee){let Zt=Ut.get(ee).currentProgram;(Zt===void 0||Zt.isReady())&&st.delete(ee)}),st.size===0){ot(w);return}setTimeout(zt,10)}Ht.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Me=null;function Se(w){Me&&Me(w)}function Re(){Be.stop()}function Ke(){Be.start()}let Be=new qp;Be.setAnimationLoop(Se),typeof self<"u"&&Be.setContext(self),this.setAnimationLoop=function(w){Me=w,xt.setAnimationLoop(w),w===null?Be.stop():Be.start()},xt.addEventListener("sessionstart",Re),xt.addEventListener("sessionend",Ke),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(w,Y);let ut=xt.enabled===!0&&xt.isPresenting===!0,st=I!==null&&(rt===null||ut)&&I.begin(S,rt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(Y),Y=xt.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,Y,rt),E=yt.get(w,_.length),E.init(Y),E.state.textureUnits=jt.getTextureUnits(),_.push(E),V.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Tt.setFromArrayCamera(Y):gt.setFromProjectionMatrix(V,hi,Y.reversedDepth),Q=this.localClippingEnabled,D=vt.init(this.clippingPlanes,Q),C=Gt.get(w,g.length),C.init(),g.push(C),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let ee=S.xr.getDepthSensingMesh();ee!==null&&dn(ee,Y,-1/0,S.sortObjects)}dn(w,Y,0,S.sortObjects),C.finish(),X!==null&&X.updateLights(E.state.lightsArray),S.sortObjects===!0&&C.sort(U,ct),mt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,mt&&se.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),D===!0&&vt.beginShadows();let ot=E.state.shadowsArray;if(Bt.render(ot,w,Y),D===!0&&vt.endShadows(),(st&&I.hasRenderPass())===!1){let ee=C.opaque,kt=C.transmissive;if(E.setupLights(),Y.isArrayCamera){let Zt=Y.cameras;if(kt.length>0)for(let le=0,ue=Zt.length;le<ue;le++){let be=Zt[le];pn(ee,kt,w,be)}mt&&se.render(w);for(let le=0,ue=Zt.length;le<ue;le++){let be=Zt[le];ze(C,w,be,be.viewport)}}else kt.length>0&&pn(ee,kt,w,Y),mt&&se.render(w),ze(C,w,Y)}rt!==null&&j===0&&(jt.updateMultisampleRenderTarget(rt),jt.updateRenderTargetMipmap(rt)),st&&I.end(S),w.isScene===!0&&w.onAfterRender(S,w,Y),K.resetDefaultState(),at=-1,dt=null,_.pop(),_.length>0?(E=_[_.length-1],jt.setTextureUnits(E.state.textureUnits),D===!0&&vt.setGlobalState(S.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,X!==null&&X.renderEnd()};function dn(w,Y,ut,st){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)ut=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let ee=Y.isArrayCamera?Tt:gt;if(!w.frustumCulled||w.intersectsFrustum(ee)){st&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(V);let kt=Rt.update(w),Zt=w.material;Zt.visible&&C.push(w,kt,Zt,ut,it.z,null,Y)}}else if(w.isMesh||w.isLine||w.isPoints){let ee=Y.isArrayCamera?Tt:gt;if(!w.frustumCulled||w.intersectsFrustum(ee)){let kt=Rt.update(w),Zt=w.material;if(st&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),it.copy(kt.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(V)),Array.isArray(Zt)){let le=kt.groups;for(let ue=0,be=le.length;ue<be;ue++){let re=le[ue],Ee=Zt[re.materialIndex];Ee&&Ee.visible&&C.push(w,kt,Ee,ut,it.z,re,Y)}}else Zt.visible&&C.push(w,kt,Zt,ut,it.z,null,Y)}}}let zt=w.children;for(let ee=0,kt=zt.length;ee<kt;ee++)dn(zt[ee],Y,ut,st)}function ze(w,Y,ut,st){let{opaque:ot,transmissive:zt,transparent:ee}=w;E.setupLightsView(ut),D===!0&&vt.setGlobalState(S.clippingPlanes,ut),st&&ft.viewport(bt.copy(st)),ot.length>0&&Tn(ot,Y,ut),zt.length>0&&Tn(zt,Y,ut),ee.length>0&&Tn(ee,Y,ut),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function pn(w,Y,ut,st){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[st.id]===void 0){let re=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[st.id]=new qn(1,1,{generateMipmaps:!0,type:re?ri:Jn,minFilter:lr,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let zt=E.state.transmissionRenderTarget[st.id],ee=st.viewport||bt;zt.setSize(ee.z*S.transmissionResolutionScale,ee.w*S.transmissionResolutionScale);let kt=S.getRenderTarget(),Zt=S.getActiveCubeFace(),le=S.getActiveMipmapLevel();S.setRenderTarget(zt),S.getClearColor(T),W=S.getClearAlpha(),W<1&&S.setClearColor(16777215,.5),S.clear(),mt&&se.render(ut);let ue=S.toneMapping;S.toneMapping=$i;let be=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),E.setupLightsView(st),D===!0&&vt.setGlobalState(S.clippingPlanes,st),Tn(w,ut,st),jt.updateMultisampleRenderTarget(zt),jt.updateRenderTargetMipmap(zt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ee=0,je=Y.length;Ee<je;Ee++){let Xe=Y[Ee],{object:Ve,geometry:Un,material:ae,group:Gn}=Xe;if(ae.side===Ce&&Ve.layers.test(st.layers)){let He=ae.side;ae.side=xn,ae.needsUpdate=!0,nn(Ve,ut,st,Un,ae,Gn),ae.side=He,ae.needsUpdate=!0,re=!0}}re===!0&&(jt.updateMultisampleRenderTarget(zt),jt.updateRenderTargetMipmap(zt))}S.setRenderTarget(kt,Zt,le),S.setClearColor(T,W),be!==void 0&&(st.viewport=be),S.toneMapping=ue}function Tn(w,Y,ut){let st=Y.isScene===!0?Y.overrideMaterial:null;for(let ot=0,zt=w.length;ot<zt;ot++){let ee=w[ot],{object:kt,geometry:Zt,group:le}=ee,ue=ee.material;ue.allowOverride===!0&&st!==null&&(ue=st),kt.layers.test(ut.layers)&&nn(kt,Y,ut,Zt,ue,le)}}function nn(w,Y,ut,st,ot,zt){X!==null&&ot.isNodeMaterial&&X.setObject(w,ot),w.onBeforeRender(S,Y,ut,st,ot,zt),w.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ot.onBeforeRender(S,Y,ut,st,w,zt),ot.transparent===!0&&ot.side===Ce&&ot.forceSinglePass===!1?(ot.side=xn,ot.needsUpdate=!0,S.renderBufferDirect(ut,Y,st,ot,w,zt),ot.side=Ds,ot.needsUpdate=!0,S.renderBufferDirect(ut,Y,st,ot,w,zt),ot.side=Ce):S.renderBufferDirect(ut,Y,st,ot,w,zt),w.onAfterRender(S,Y,ut,st,ot,zt)}function Zn(w){let Y=0;for(let ut of w)ut.texture!==null&&Y++;return Y}function An(w,Y,ut){Y.isScene!==!0&&(Y=pt);let st=Ut.get(w),ot=E.state.lights,zt=E.state.shadowsArray,ee=ot.state.version,kt=St.getParameters(w,ot.state,zt,Y,ut,E.state.lightProbeGridArray),Zt=St.getProgramCacheKey(kt),le=st.programs;st.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,st.fog=Y.fog;let ue=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;st.envMap=L.get(w.envMap||st.environment,ue),st.envMapRotation=st.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,le===void 0&&(w.addEventListener("dispose",Xt),le=new Map,st.programs=le,st.programVariants=new Map);let be=le.get(Zt);if(be!==void 0){if(st.currentProgram===be&&st.lightsStateVersion===ee)return bi(w,kt),be}else kt.uniforms=St.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,ut,kt),w.onBeforeCompile(kt,S),be=St.acquireProgram(kt,Zt),le.set(Zt,be),st.uniforms=kt.uniforms;let re=st.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(re.clippingPlanes=vt.uniform),bi(w,kt),st.needsLights=Vs(w),st.lightsStateVersion=ee,st.needsLights&&(re.ambientLightColor.value=ot.state.ambient,re.sunLights.value=ot.state.sun,re.sunLightShadows.value=ot.state.sunShadow,re.directionalLights.value=ot.state.directional,re.directionalLightShadows.value=ot.state.directionalShadow,re.spotLights.value=ot.state.spot,re.spotLightShadows.value=ot.state.spotShadow,re.rectAreaLights.value=ot.state.rectArea,re.ltc_1.value=ot.state.rectAreaLTC1,re.ltc_2.value=ot.state.rectAreaLTC2,re.pointLights.value=ot.state.point,re.pointLightShadows.value=ot.state.pointShadow,re.hemisphereLights.value=ot.state.hemi,re.sunShadowMatrix.value=ot.state.sunShadowMatrix,re.sunShadowCascade.value=ot.state.sunShadowCascade,re.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,re.spotLightMatrix.value=ot.state.spotLightMatrix,re.spotLightMap.value=ot.state.spotLightMap,re.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Zn(E.state.lightProbeGridArray),st.currentProgram=be,st.uniformsList=null,be}function ss(w,Y,ut,st,ot){let zt=Ut.get(w),ee=zt.currentProgram.id+","+st+","+ot,kt=zt.programVariants.get(ee);return kt===void 0?(kt=An(w,Y,ut),zt.programVariants.set(ee,kt)):(zt.currentProgram=kt,zt.uniformsList=null,zt.outputColorSpace=st,zt.toneMapping=ot),kt}function rs(w){if(w.uniformsList===null){let Y=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function bi(w,Y){let ut=Ut.get(w);ut.outputColorSpace=Y.outputColorSpace,ut.batching=Y.batching,ut.batchingColor=Y.batchingColor,ut.instancing=Y.instancing,ut.instancingColor=Y.instancingColor,ut.instancingMorph=Y.instancingMorph,ut.skinning=Y.skinning,ut.morphTargets=Y.morphTargets,ut.morphNormals=Y.morphNormals,ut.morphColors=Y.morphColors,ut.morphTargetsCount=Y.morphTargetsCount,ut.numClippingPlanes=Y.numClippingPlanes,ut.numIntersection=Y.numClipIntersection,ut.vertexAlphas=Y.vertexAlphas,ut.vertexTangents=Y.vertexTangents,ut.toneMapping=Y.toneMapping}function Hi(w,Y,ut,st,ot){Y.isScene!==!0&&(Y=pt),jt.resetTextureUnits();let zt=Y.fog,ee=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Y.environment:null,kt=rt===null?S.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Pe.workingColorSpace,Zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,le=L.get(st.envMap||ee,Zt),ue=st.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,be=!!ut.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),re=!!ut.morphAttributes.position,Ee=!!ut.morphAttributes.normal,je=!!ut.morphAttributes.color,Xe=$i;st.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Xe=S.toneMapping);let Ve=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Un=Ve!==void 0?Ve.length:0,ae=Ut.get(st),Gn=E.state.lights;if(D===!0&&(Q===!0||w!==dt)){let Qe=w===dt&&st.id===at;vt.setState(st,w,Qe)}let He=!1,Xs=!1;st.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==Gn.state.version||ot.isBatchedMesh&&ae.batching===!1||!ot.isBatchedMesh&&ae.batching===!0||ot.isBatchedMesh&&ae.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ae.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ae.instancing===!1||!ot.isInstancedMesh&&ae.instancing===!0||ot.isSkinnedMesh&&ae.skinning===!1||!ot.isSkinnedMesh&&ae.skinning===!0||ot.isInstancedMesh&&ae.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ae.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ae.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ae.instancingMorph===!1&&ot.morphTexture!==null||ae.envMap!==le||st.fog===!0&&ae.fog!==zt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==vt.numPlanes||ae.numIntersection!==vt.numIntersection)||ae.vertexAlphas!==ue||ae.vertexTangents!==be||ae.morphTargets!==re||ae.morphNormals!==Ee||ae.morphColors!==je||ae.morphTargetsCount!==Un||ae.numLightProbeGrids!==Zn(E.state.lightProbeGridArray)?He=!0:(ae.outputColorSpace!==kt||ae.toneMapping!==Xe)&&(Xs=!0):(He=!0,ae.__version=st.version);let Fn=ae.currentProgram;(He===!0||Xs===!0)&&(Fn=Xs===!0?ss(st,Y,ot,kt,Xe):An(st,Y,ot),X&&st.isNodeMaterial&&X.onUpdateProgram(st,Fn,ae));let zo=!1,Ms=!1,qs=!1,Oe=Fn.getUniforms(),Rn=ae.uniforms;if(ft.useProgram(Fn.program)&&(zo=!0,Ms=!0,qs=!0),st.id!==at&&(at=st.id,Ms=!0),zo||dt!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Oe.setValue(H,"projectionMatrix",w.projectionMatrix),Oe.setValue(H,"viewMatrix",w.matrixWorldInverse);let mn=Oe.map.cameraPosition;mn!==void 0&&mn.setValue(H,tt.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&Oe.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Oe.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),dt!==w&&(dt=w,Ms=!0,qs=!0)}if(ae.needsLights&&(Gn.state.sunShadowMap.length>0&&Oe.setValue(H,"sunShadowMap",Gn.state.sunShadowMap,jt),Gn.state.directionalShadowMap.length>0&&Oe.setValue(H,"directionalShadowMap",Gn.state.directionalShadowMap,jt),Gn.state.spotShadowMap.length>0&&Oe.setValue(H,"spotShadowMap",Gn.state.spotShadowMap,jt),Gn.state.pointShadowMap.length>0&&Oe.setValue(H,"pointShadowMap",Gn.state.pointShadowMap,jt)),ot.isSkinnedMesh){Oe.setOptional(H,ot,"bindMatrix"),Oe.setOptional(H,ot,"bindMatrixInverse");let Qe=ot.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Oe.setValue(H,"boneTexture",Qe.boneTexture,jt))}ot.isBatchedMesh&&(Oe.setOptional(H,ot,"batchingTexture"),Oe.setValue(H,"batchingTexture",ot._matricesTexture,jt),Oe.setOptional(H,ot,"batchingIdTexture"),Oe.setValue(H,"batchingIdTexture",ot._indirectTexture,jt),Oe.setOptional(H,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Oe.setValue(H,"batchingColorTexture",ot._colorsTexture,jt));let Ei=ut.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&G.update(ot,ut,Fn),(Ms||ae.receiveShadow!==ot.receiveShadow)&&(ae.receiveShadow=ot.receiveShadow,Oe.setValue(H,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Y.environment!==null&&(Rn.envMapIntensity.value=Y.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=d1()),Ms){if(Oe.setValue(H,"toneMappingExposure",S.toneMappingExposure),ae.needsLights&&vs(Rn,qs),zt&&st.fog===!0&&Ot.refreshFogUniforms(Rn,zt),Ot.refreshMaterialUniforms(Rn,st,R,O,E.state.transmissionRenderTarget[w.id]),ae.needsLights&&ae.numLightProbeGrids>0){let Qe=M,mn=0;for(let ki of E.state.lightProbeGridArray)ki.texture!==null&&(Qe.textures[mn]=ki.texture,Qe.min[mn]=ki.boundingBox.min,Qe.max[mn]=ki.boundingBox.max,Qe.resolution[mn]=ki.resolution,Qe.intensity[mn]=ki.intensity,mn++);for(let ki in Qe)Qe[ki].length=mn;Rn.probesSH.value=Qe.textures,Rn.probesMin.value=Qe.min,Rn.probesMax.value=Qe.max,Rn.probesResolution.value=Qe.resolution,Rn.probesIntensity.value=Qe.intensity}Jr.upload(H,rs(ae),Rn,jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Jr.upload(H,rs(ae),Rn,jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Oe.setValue(H,"center",ot.center),Oe.setValue(H,"modelViewMatrix",ot.modelViewMatrix),Oe.setValue(H,"normalMatrix",ot.normalMatrix),Oe.setValue(H,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let Qe=st.uniformsGroups;for(let mn=0,ki=Qe.length;mn<ki;mn++){let kd=Qe[mn];lt.update(kd,Fn),lt.bind(kd,Fn)}}return Fn}function vs(w,Y){w.ambientLightColor.needsUpdate=Y,w.sunLights.needsUpdate=Y,w.sunLightShadows.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function Vs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(w,Y,ut){let st=Ut.get(w);st.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=Y,Ut.get(w.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ut,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){let ut=Ut.get(w);ut.__webglFramebuffer=Y,ut.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,ut=0){rt=w,et=Y,j=ut;let st=null,ot=!1,zt=!1;if(w){let kt=Ut.get(w);if(kt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(H.FRAMEBUFFER,kt.__webglFramebuffer),bt.copy(w.viewport),_t.copy(w.scissor),It=w.scissorTest,ft.viewport(bt),ft.scissor(_t),ft.setScissorTest(It),at=-1;return}else if(kt.__webglFramebuffer===void 0)jt.setupRenderTarget(w);else if(kt.__hasExternalTextures)jt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ue=w.depthTexture;if(kt.__boundDepthTexture!==ue){if(ue!==null&&Ut.has(ue)&&(w.width!==ue.image.width||w.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(w)}}let Zt=w.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(zt=!0);let le=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(le[Y])?st=le[Y][ut]:st=le[Y],ot=!0):w.samples>0&&jt.useMultisampledRTT(w)===!1?st=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(le)?st=le[ut]:st=le,bt.copy(w.viewport),_t.copy(w.scissor),It=w.scissorTest}else bt.copy(ht).multiplyScalar(R).round(),_t.copy(Et).multiplyScalar(R).round(),It=Wt;if(ut!==0&&(st=k),ft.bindFramebuffer(H.FRAMEBUFFER,st)&&ft.drawBuffers(w,st),ft.viewport(bt),ft.scissor(_t),ft.setScissorTest(It),ot){let kt=Ut.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+Y,kt.__webglTexture,ut)}else if(zt){let kt=Y;for(let Zt=0;Zt<w.textures.length;Zt++){let le=Ut.get(w.textures[Zt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Zt,le.__webglTexture,ut,kt)}}else if(w!==null&&ut!==0){let kt=Ut.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,kt.__webglTexture,ut)}at=-1};function Ws(w){let Y=Ut.get(w);return(Y.__readFormat!==w.format||Y.__readType!==w.type)&&(Y.__readFormat=w.format,Y.__readType=w.type,Y.__formatReadable=ne.textureFormatReadable(w.format),Y.__typeReadable=ne.textureTypeReadable(w.type)),Y}this.readRenderTargetPixels=function(w,Y,ut,st,ot,zt,ee,kt=0){if(!(w&&w.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ee!==void 0&&(Zt=Zt[ee]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt){let le=ft.getBoundFramebuffer(H.READ_FRAMEBUFFER);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Zt);try{let ue=w.textures[kt],be=ue.format,re=ue.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+kt);let Ee=Ws(ue);if(Ee.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-st&&ut>=0&&ut<=w.height-ot&&H.readPixels(Y,ut,st,ot,J.convert(be),J.convert(re),zt)}finally{ft.bindFramebuffer(H.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(w,Y,ut,st,ot,zt,ee,kt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ee!==void 0&&(Zt=Zt[ee]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt)if(Y>=0&&Y<=w.width-st&&ut>=0&&ut<=w.height-ot){let le=ft.getBoundFramebuffer(H.READ_FRAMEBUFFER);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Zt);let ue=w.textures[kt],be=ue.format,re=ue.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+kt);let Ee=Ws(ue);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,je),H.bufferData(H.PIXEL_PACK_BUFFER,zt.byteLength,H.STREAM_READ),H.readPixels(Y,ut,st,ot,J.convert(be),J.convert(re),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(H.READ_FRAMEBUFFER,le);let Xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await pp(H,Xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,je),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,zt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(je),H.deleteSync(Xe),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,ut=0){let st=Math.pow(2,-ut),ot=Math.floor(w.image.width*st),zt=Math.floor(w.image.height*st),ee=Y!==null?Y.x:0,kt=Y!==null?Y.y:0;jt.setTexture2D(w,0),ft.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ut,0,0,ee,kt,ot,zt),ft.unbindTexture()},this.copyTextureToTexture=function(w,Y,ut=null,st=null,ot=0,zt=0){let ee,kt,Zt,le,ue,be,re,Ee,je,Xe=w.isCompressedTexture?w.mipmaps[zt]:w.image;if(ut!==null)ee=ut.max.x-ut.min.x,kt=ut.max.y-ut.min.y,Zt=ut.isBox3?ut.max.z-ut.min.z:1,le=ut.min.x,ue=ut.min.y,be=ut.isBox3?ut.min.z:0;else{let Oe=Math.pow(2,-ot);ee=Math.floor(w.width*Oe),kt=Math.floor(w.height*Oe),w.isDataArrayTexture?Zt=Xe.depth:w.isData3DTexture?Zt=Math.floor(Xe.depth*Oe):Zt=1,le=0,ue=0,be=0}st!==null?(re=st.x,Ee=st.y,je=st.z):(re=0,Ee=0,je=0);let Ve=J.convert(Y.format),Un=J.convert(Y.type),ae;Y.isData3DTexture?(jt.setTexture3D(Y,0),ae=H.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(jt.setTexture2DArray(Y,0),ae=H.TEXTURE_2D_ARRAY):(jt.setTexture2D(Y,0),ae=H.TEXTURE_2D),ft.activeTexture(H.TEXTURE0),ft.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Y.flipY),ft.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),ft.pixelStorei(H.UNPACK_ALIGNMENT,Y.unpackAlignment);let Gn=ft.getParameter(H.UNPACK_ROW_LENGTH),He=ft.getParameter(H.UNPACK_IMAGE_HEIGHT),Xs=ft.getParameter(H.UNPACK_SKIP_PIXELS),Fn=ft.getParameter(H.UNPACK_SKIP_ROWS),zo=ft.getParameter(H.UNPACK_SKIP_IMAGES);ft.pixelStorei(H.UNPACK_ROW_LENGTH,Xe.width),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe.height),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,le),ft.pixelStorei(H.UNPACK_SKIP_ROWS,ue),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,be);let Ms=w.isDataArrayTexture||w.isData3DTexture,qs=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){let Oe=Ut.get(w),Rn=Ut.get(Y),Ei=Ut.get(Oe.__renderTarget),Qe=Ut.get(Rn.__renderTarget);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Ei.__webglFramebuffer),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let mn=0;mn<Zt;mn++)Ms&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,ot,be+mn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.get(Y).__webglTexture,zt,je+mn)),H.blitFramebuffer(le,ue,le+ee,ue+kt,re,Ee,re+ee,Ee+kt,H.DEPTH_BUFFER_BIT,H.NEAREST);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ot!==0||w.isRenderTargetTexture||Ut.has(w)){let Oe=Ut.get(w),Rn=Ut.get(Y);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Z),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,$);for(let Ei=0;Ei<Zt;Ei++)Ms?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.__webglTexture,ot,be+Ei):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Oe.__webglTexture,ot),qs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rn.__webglTexture,zt,je+Ei):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rn.__webglTexture,zt),ot!==0?H.blitFramebuffer(le,ue,le+ee,ue+kt,re,Ee,re+ee,Ee+kt,H.COLOR_BUFFER_BIT,H.NEAREST):qs?H.copyTexSubImage3D(ae,zt,re,Ee,je+Ei,le,ue,ee,kt):H.copyTexSubImage2D(ae,zt,re,Ee,le,ue,ee,kt);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else qs?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(ae,zt,re,Ee,je,ee,kt,Zt,Ve,Un,Xe.data):Y.isCompressedArrayTexture?H.compressedTexSubImage3D(ae,zt,re,Ee,je,Xe.width,Xe.height,Zt,Ve,Xe.data):H.texSubImage3D(ae,zt,re,Ee,je,ee,kt,Zt,Ve,Un,Xe):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,zt,re,Ee,ee,kt,Ve,Un,Xe.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,zt,re,Ee,Xe.width,Xe.height,Ve,Xe.data):H.texSubImage2D(H.TEXTURE_2D,zt,re,Ee,ee,kt,Ve,Un,Xe);ft.pixelStorei(H.UNPACK_ROW_LENGTH,Gn),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,He),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,Xs),ft.pixelStorei(H.UNPACK_SKIP_ROWS,Fn),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,zo),zt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&H.generateMipmap(ae),ft.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?jt.setTextureCube(w,0):w.isData3DTexture?jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?jt.setTexture2DArray(w,0):jt.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){et=0,j=0,rt=null,ft.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}}});function ea(i){return new Ja({color:0,emissive:16777215,emissiveIntensity:i})}var $c,im=ti(()=>{ms();$c=class extends js{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Cn;t.deleteAttribute("uv");let e=new an({side:xn}),n=new an,s=new eo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new $n(t,n,6),o=new on;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new qt(t,ea(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new qt(t,ea(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new qt(t,ea(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new qt(t,ea(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new qt(t,ea(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new qt(t,ea(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function jn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function na(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),((n^n>>>13)>>>0)/4294967296}function Qi(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,d)=>na(n+h,s+u,r+d);return Ft(Ft(Ft(c(0,0,0),c(1,0,0),a),Ft(c(0,1,0),c(1,1,0),a),o),Ft(Ft(c(0,0,1),c(1,0,1),a),Ft(c(0,1,1),c(1,1,1),a),o),l)}function vn(i){return[16,8,0].map(t=>{let e=(i>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function ia(i,t,e,n){let s=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let p=0;p<o;p++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=i(t[0]+v*n,t[1]+m*n,t[2]+p*n);let h=(p,m,v)=>p+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),d=[],f=[],x=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<o-1;p++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let A=[],M=0;for(let I=0;I<8;I++){let S=l[h(v+(I&1),m+(I>>1&1),p+(I>>2))];A.push(S),S<0&&(M|=1<<I)}if(M===0||M===255)continue;let C=0,E=0,g=0,_=0;for(let[I,S]of x){if(A[I]<0==A[S]<0)continue;let F=A[I]/(A[I]-A[S]);C+=Ft(I&1,S&1,F),E+=Ft(I>>1&1,S>>1&1,F),g+=Ft(I>>2,S>>2,F),_++}u[h(v,m,p)]=d.length/3,d.push(t[0]+(v+C/_)*n,t[1]+(m+E/_)*n,t[2]+(p+g/_)*n)}let y=(p,m,v,A,M)=>{p<0||m<0||v<0||A<0||(M?f.push(p,m,v,p,v,A):f.push(p,v,m,p,A,v))};for(let p=1;p<o-1;p++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let A=l[h(v,m,p)]<0;A!==l[h(v+1,m,p)]<0&&y(u[h(v,m-1,p-1)],u[h(v,m,p-1)],u[h(v,m,p)],u[h(v,m-1,p)],A),A!==l[h(v,m+1,p)]<0&&y(u[h(v-1,m,p-1)],u[h(v-1,m,p)],u[h(v,m,p)],u[h(v,m,p-1)],A),A!==l[h(v,m,p+1)]<0&&y(u[h(v-1,m-1,p)],u[h(v,m-1,p)],u[h(v,m,p)],u[h(v-1,m,p)],A)}return{P:new Float32Array(d),I:new Uint32Array(f)}}var oe,Ft,Dt,un,ye,Fs=ti(()=>{oe=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Dt=(i,t,e)=>{let n=oe((e-i)/(t-i));return n*n*(3-2*n)},un=(i,t,e,n)=>Ft(i,t,1-Math.exp(-e*n));ye=(i,t,e)=>[Ft(i[0],t[0],e),Ft(i[1],t[1],e),Ft(i[2],t[2],e)]});function sm(i,t,e,n){let s=t/i.sx,r=i.a,a=i.b,o=r[0]/i.sx,l=a[0]/i.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],d=s-o,f=e-r[1],x=n-r[2],y=oe((d*c+f*h+x*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(d-c*y,f-h*y,x-u*y)-Ft(i.ra,i.rb,y)}function Qu(i){return(t,e,n)=>{let s=9;for(let r of i){let a=sm(r,t,e,n),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function dr(i,t,e,n,s=.02){let r=i(t+s,e,n)-i(t-s,e,n),a=i(t,e+s,n)-i(t,e-s,n),o=i(t,e,n+s)-i(t,e,n-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function So(i,t,e,n,s=.07){let r=new Map,a=9,o=i.map(h=>{let u=sm(h,t,e,n);return a=Math.min(a,u),u});i.forEach((h,u)=>{let d=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,d))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function am(i,t,e){let n=Jc(ju,i),s=Jc(ju,Math.min(1,i+.02)),r=Jc(ju,Math.max(0,i-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,x)=>f-a[x]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=Jc(f1,i)*t,d=-.1*t*t*(1-i*.4);return{p:[(n[0]+h[0]*u+l[0]*d)*e,n[1]+h[1]*u+l[1]*d,n[2]+h[2]*u+l[2]*d],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var Kc,gi,xi,Bi,ur,ln,vo,Mo,jc,td,rm,Qc,ju,f1,Jc,th=ti(()=>{Fs();Kc=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],gi=Object.fromEntries(Kc.map((i,t)=>[i[0],t])),xi=Object.fromEntries(Kc.map(i=>[i[0],[i[2],i[3],i[4]]])),Bi=[.272,4.05,2.045],ur=[0,3.73,2.6],ln=(i,t,e,n,s,r={})=>({bone:gi[i],a:t,b:e,ra:n,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),vo=[ln("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),ln("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),ln("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),ln("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),ln("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),ln("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),ln("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),ln("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),ln("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),ln("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),ln("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),ln("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[i,t]of[[1,"L"],[-1,"R"]]){let e=n=>[n[0]*i,n[1],n[2]];vo.push(ln("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),ln("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),ln("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),ln("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),ln("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),ln("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),ln("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),ln("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),ln("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}Mo=[ln("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];jc=vo.filter(i=>i.g==="t"),td=Qu(vo),rm=Qu(Mo),Qc=Qu([...jc]);ju=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],f1=[.17,.24,.27,.25,.17,.05],Jc=(i,t)=>{let e=i.length-1,n=oe(t)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=d=>i[oe(d,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(d,f,x,y)=>.5*(2*f+(x-d)*r+(2*d-5*f+4*x-y)*r*r+(3*f-d-3*x+y)*r*r*r);return Array.isArray(o)?o.map((d,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function id(i,t,e){let n=Math.abs(i),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*Dt(.24,.46,n)*(1-.25*Dt(.7,1.1,e)),a=Math.min(s,e+1-.42*oe(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*oe(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*oe(2.7-t),r(.6));return[a,o,l]}function nd(i,t,e,n,s,r){let a=Math.abs(i),o=i<0?-1:1,l=Qi(i*3+9,t*3,e*3),c=Qi(i*7,t*7+5,e*7),h;if(s==="ear"){let{u:_t,v:It,inner:T,t:W,w:P}=r,O=Math.abs(It),R=Dt(.62,1,_t),U=Dt(.62,1,O);return h={dark:ve.char,light:ve.silver,mix:oe(.16+.25*l+.35*U+.25*R),len:.17+.07*U+.045*R,dir:[W[0]+P[0]*It*.7,W[1]+P[1]*It*.7-.25,W[2]+P[2]*It*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:ye(ve.silver,ve.cream,.35*R+.4*U),tipm:.25+.35*Math.max(R,U)},T&&(h.light=ve.cream,h.mix=.55,h.len*=.8,h.dens=1.7),_t<.14&&(h.len*=.6+2.5*_t),h}if(s==="jaw"){let _t=Dt(1.9,2.35,e);h={dark:ve.tan,light:ve.white,mix:.55+.35*l,len:.155+.045*_t,dir:[o*.28*a*4,-1,.1+.25*_t],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:ve.cream,tipm:.4};let It=Dt(3.38,3.52,t)*Dt(2,2.35,e);h.dark=ye(h.dark,ve.rust,.55*It),h.light=ye(h.light,ve.peach,.45*It),n[1]>.45&&(h.dens=0);let T=Dt(2.28,2.42,e)*Dt(.24,.12,a)*Dt(3.28,3.4,t);return h.len*=1-.66*T,h.lift*=1-.6*T,h.dir=ye(h.dir,[o*a*3,-1,0],T),h}let u=Dt(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),d=Dt(2.15,1.35,t),f=Dt(.5,.15,t),x=Dt(-.35,-.8,n[1])*Dt(1.35,1.75,t)*Dt(.7,.2,a),y=e>-.4,p={dark:ye(ve.ink,ve.umber,.45),light:ye(ve.grey,ve.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[i*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:ve.silver,tipm:.22},m=Dt(.55,1,e)*Dt(3.5,2.3,t);e>.55&&(p.dir=[i*.5,-1,-.35*(1-m)],p.len=.25,p.mix+=.1*m);{let _t=Dt(2.8,1.9,t);p.mix+=.18*_t,p.dark=ye(p.dark,ve.brown,.6*_t)}let v={dark:ye(ve.tan,ve.peach,f*.6+.25*l),light:ye(ve.cream,ve.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(y?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:ve.cream,tipm:.35},A=oe(d*1+(l-.5)*.35*Dt(0,.5,d)*Dt(1,.5,d)),M=(_t,It,T)=>({...It,dark:ye(_t.dark,It.dark,T),light:ye(_t.light,It.light,T),mix:Ft(_t.mix,It.mix,T),len:Ft(_t.len,It.len,T),dir:_i(ye(_i(_t.dir),_i(It.dir),T)),lift:Ft(_t.lift,It.lift,T),amp:Ft(_t.amp,It.amp,T),freq:Ft(_t.freq,It.freq,T),dens:Ft(_t.dens,It.dens,T),clump:T<.5?_t.clump:It.clump,cl:Ft(_t.cl,It.cl,T),wid:Ft(_t.wid,It.wid,T),tipc:ye(_t.tipc,It.tipc,T),tipm:Ft(_t.tipm,It.tipm,T)});if(h=A<=0?p:M(p,v,A),x>0&&(h={...h,dark:ye(h.dark,ye(ve.umber,ve.pink,.35),x*.6),len:h.len*(1-.35*x),dens:h.dens*(1-.4*x)}),t<.12&&n[1]<-.5&&(h.dens=0),u<=0)return h;let C=a-Bi[0],E=t-Bi[1],g=e-Bi[2],_=Math.hypot(C,E,g),I=Dt(1.55,1.95,e),S={dark:ve.char,light:ve.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:ve.silver,tipm:.35},F=Dt(.3,.5,a)*Dt(4.35,4.05,t);S.dir=_i(ye(S.dir,[o*.35,-1,-.12],F)),S.len=Ft(S.len,.25,F);let X=oe(Math.max(Dt(.36,.17,Math.hypot(C*.85,(E+.03)*1.15,g*.7)),Dt(.26,.12,a)*Dt(4.34,4.2,t)*I*Dt(3.7,3.8,t),.8*Dt(3.86,3.96,t)*Dt(4.2,4.08,t)*Dt(.75,.45,a)*I));S.dark=ye(S.dark,ve.ink,X),S.light=ye(S.light,ye(ve.char,ve.grey,.25),X),S.mix=Ft(S.mix,.3+.3*c,X),S.tipm*=1-.75*X,X>.3&&(S.dir=_i(ye(S.dir,[o*Ft(.1,.95,Dt(.2,.42,a)),Ft(.3,-.45,Dt(.2,.42,a)),-.35],X)),S.len=Ft(S.len,.18,X),S.lift=Ft(S.lift,.42,X));let k=Dt(2.12,2.36,e)*Dt(.24,.1,a)*Dt(3.78,3.88,t);k>0&&(S.dir=_i(ye(S.dir,[o*.85,.32,-.25],k)),S.dark=ye(S.dark,ve.umber,k),S.light=ye(S.light,ye(ve.char,ve.brown,.5),k),S.len=Ft(S.len,.15,k));let Z=t-(4.265+.07*Dt(.1,.45,a)),$=oe(1.25*ed(Z,.02,.08)*Dt(.055,.13,a)*Dt(.6,.42,a)*Dt(1.68,1.86,e));S.dark=ye(S.dark,ye(ve.grey,ve.tan,.6),$),S.light=ye(S.light,ye(ve.silver,ve.cream,.7),$),S.mix=Ft(S.mix,.36+.4*c,$),S.tipc=ye(S.tipc,ve.cream,$),$>.15&&(S.dir=_i(ye(S.dir,[o*(.55+.9*a),.75-.6*Dt(.25,.55,a),.25],$)),S.len=Ft(S.len,.25,$),S.lift=Ft(S.lift,.5,$),S.dens*=1+.5*$);let et=.55*ed(a,.2,.13)*Dt(4.28,4.4,t)*Dt(1.45,1.8,e);S.dark=ye(S.dark,ve.grey,et),S.light=ye(S.light,ve.cream,et);let j=3.8-.08*Dt(.32,.12,a)-.02*Dt(.28,.6,a)-.02*Dt(2.2,2.45,e),rt=Dt(j+.045,j-.05,t+(c-.5)*.1)*Dt(1.38,1.72,e);if(S.dark=ye(S.dark,ye(ve.tan,ve.cream,.35),rt),S.light=ye(S.light,ve.white,rt),S.mix=Ft(S.mix,.36+.4*l,rt),S.tipc=ye(S.tipc,ve.cream,rt),rt>0){let _t=Dt(2.02,2.3,e);S.dir=_i(ye(S.dir,[o*(.18+.42*_t),-1,.02+.18*_t],rt)),S.len=Ft(S.len,.215,rt),S.lift=Ft(S.lift,.4,rt),S.amp=Ft(S.amp,.03,rt)}let at=oe(1*ed(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*.9),0,.2))*(.6+.6*c);S.dark=ye(S.dark,ve.rust,oe(at)),S.light=ye(S.light,ye(ve.rust,ve.peach,.6),oe(at*.9)),S.tipm*=1-.7*oe(at);let dt=Dt(2.12,2.32,e)*Dt(.26,.12,a)*Dt(3.74,3.6,t);S.dir=_i(ye(S.dir,[o*(1.15+1.2*a),-1,.08],dt)),S.len*=1-.5*dt*Dt(.17,.05,a),S.lift=Ft(S.lift,.3,dt),S.dens*=1+.9*dt,S.wid=Ft(S.wid,.4,dt),dt>.4&&(S.clump=.06,S.cl=.35);let bt=Math.hypot(i/1.25,t-ur[1],e-ur[2]);if(S.len*=Ft(.22,1,Dt(.12,.26,_))*(1-.55*Dt(.02,.1,E)*Dt(.3,.2,E)*Dt(.22,.1,Math.abs(C))*Dt(1.8,1.95,e))*Ft(Ft(.35,.62,dt),1,Dt(.17,.34,bt)),(_<.115||bt<.118)&&(S.dens=0),_<.34){let _t=Dt(.34,.18,_);S.dir=_i(ye(S.dir,[o*C/_,E/_,-.2],_t))}return e>1.9&&n[1]<-.72&&a<.15&&e<2.5&&(S.dens=0),u>=1?S:M(h,S,u)}function om(){let i=[],t=(e,n,s,r,a,o)=>{let l=ia(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),d=new Float32Array(c*4);for(let f=0;f<c;f++){let x=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(dr(e,...x),f*3);let y=So(n,...x);u.set(y.i,f*4),d.set(y.w,f*4)}i.push({...l,N:h,SI:u,SW:d,kind:o})};t(td,vo,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(rm,Mo,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=gi[e>0?"earL":"earR"],d=gi[e>0?"earL2":"earR2"];for(let y of[1,-1])for(let p=0;p<=16;p++)for(let m=0;m<=10;m++){let v=p/16,A=m/10*2-1,M=am(v,A,e),C=y*.022*(1-A*A*.8);r.push(...M.p.map((I,S)=>I+M.n[S]*C)),a.push(...M.n.map(I=>I*y)),o.push({u:v,v:A,inner:y<0,t:M.t,w:M.w});let E=gi.head,g=Dt(0,.16,v),_=Dt(.32,.62,v);l.push(E,u,d,0),c.push(1-g,g*(1-_),g*_,0)}let f=11,x=17*f;for(let y=0;y<2;y++)for(let p=0;p<16;p++)for(let m=0;m<10;m++){let v=y*x+p*f+m;y===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}i.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return i}function lm(i,t,e=7){let n=jn(e),s=[],r=0;for(let d of i){let{P:f,I:x,N:y}=d;d.dens=new Float32Array(f.length/3),d.ao=new Float32Array(f.length/3);for(let p=0;p<d.dens.length;p++){let m=[f[p*3],f[p*3+1],f[p*3+2]],v=[y[p*3],y[p*3+1],y[p*3+2]];d.dens[p]=nd(...m,v,d.kind,d.X&&d.X[p]).dens,d.ao[p]=d.kind==="ear"?d.X[p].inner?.9:1:m1(m,v)}for(let p=0;p<x.length;p+=3){let m=x[p]*3,v=x[p+1]*3,A=x[p+2]*3,M=[f[v]-f[m],f[v+1]-f[m+1],f[v+2]-f[m+2]],C=[f[A]-f[m],f[A+1]-f[m+1],f[A+2]-f[m+2]],E=.5*Math.hypot(M[1]*C[2]-M[2]*C[1],M[2]*C[0]-M[0]*C[2],M[0]*C[1]-M[1]*C[0]),g=(d.dens[x[p]]+d.dens[x[p+1]]+d.dens[x[p+2]])/3;r+=E*g,s.push([r,d,p])}}let a=new Float32Array(t*12),o=new Uint8Array(t*8),l=new Int8Array(t*4),c=new Uint8Array(t*8),h=0,u=0;for(;h<t&&u++<t*2;){let d=n()*r,f=0,x=s.length-1;for(;f<x;){let ft=f+x>>1;s[ft][0]<d?f=ft+1:x=ft}let[,y,p]=s[f],m=y.I[p],v=y.I[p+1],A=y.I[p+2],M=n(),C=n();M+C>1&&(M=1-M,C=1-C);let E=1-M-C,g=(ft,Jt,Ut)=>ft[m*Jt+Ut]*E+ft[v*Jt+Ut]*M+ft[A*Jt+Ut]*C,_=[g(y.P,3,0),g(y.P,3,1),g(y.P,3,2)],I=_i([g(y.N,3,0),g(y.N,3,1),g(y.N,3,2)]),S=y.X&&{u:y.X[m].u*E+y.X[v].u*M+y.X[A].u*C,v:y.X[m].v*E+y.X[v].v*M+y.X[A].v*C,inner:y.X[m].inner,t:y.X[m].t,w:y.X[m].w},F=nd(..._,I,y.kind,S);if(F.dens<=0)continue;let X=F.clump,k=Math.floor(_[0]/X),Z=Math.floor(_[1]/X),$=Math.floor(_[2]/X),et=9,j=_,rt=.5;for(let ft=-1;ft<2;ft++)for(let Jt=-1;Jt<2;Jt++)for(let Ut=-1;Ut<2;Ut++){let jt=k+ft,L=Z+Jt,b=$+Ut,nt=[(jt+na(jt,L,b))*X,(L+na(jt+71,L,b))*X,(b+na(jt,L+37,b))*X],Rt=(nt[0]-_[0])**2+(nt[1]-_[1])**2+(nt[2]-_[2])**2;Rt<et&&(et=Rt,j=nt,rt=na(jt+5,L+11,b+3))}let at=rt*7.13%1,dt=rt*13.7%1,bt=rt*29.3%1,_t=F.dir,It=_t[0]*I[0]+_t[1]*I[1]+_t[2]*I[2];{let ft=Math.hypot(..._t);_t=_t.map((Ut,jt)=>(Ut-I[jt]*Math.min(It,0))/ft);let Jt=Math.hypot(..._t);Jt<.35&&(_t=_t.map(Ut=>Ut/(Jt+1e-6)*.35))}let T=[I[1]*_t[2]-I[2]*_t[1],I[2]*_t[0]-I[0]*_t[2],I[0]*_t[1]-I[1]*_t[0]],W=(at-.5)*(y.kind==="body"&&_[1]<3.4?.72:.9)+(n()-.5)*.38,P=Math.cos(W),O=Math.sin(W);_t=[0,1,2].map(ft=>_t[ft]*P+T[ft]*O);let R=n()<.05,U=oe(F.lift+(dt-.5)*.3+(n()-.5)*.22+(R?.25:0),.08,1),ct=F.len*(.72+.35*bt+.3*n())*(R?1.2:1),ht=Math.sqrt(1-U*U*.8),Et=R?.15:F.cl*(.75+.4*n()),Wt=[0,1,2].map(ft=>j[ft]-_[ft]),gt=Wt[0]*I[0]+Wt[1]*I[1]+Wt[2]*I[2];Wt=Wt.map((ft,Jt)=>ft-I[Jt]*gt);let Tt=[0,1,2].map(ft=>(I[ft]*(U*.75+.18)+_t[ft]*.3)*ct),D=[0,1,2].map(ft=>(_t[ft]*ht+I[ft]*U*.62)*ct+Wt[ft]*Et),Q=oe(F.mix+(rt-.5)*(y.kind==="body"&&_[1]<3.4?.26:.42)+(n()-.5)*.66),V=.86+.28*n(),tt=ye(F.dark,F.light,Dt(.15,.85,Q)).map(ft=>ft*V),it=ye(tt,F.tipc,F.tipm*(.3+.9*n())*(Q>.25?1:.45));a.set([_[0],_[1],_[2],n()],h*12),a.set([...Tt,.0062*F.wid*(.75+.5*n())],h*12+4),a.set([...D,F.amp*(.6+.7*dt)],h*12+8);let pt=ft=>Math.round(255*Math.sqrt(oe(ft)));o.set([...tt.map(pt),Math.round(255*oe(g(y.ao,1,0)*(1.05-.55*Math.sqrt(et)/X))),...it.map(pt),Math.round(255*((rt*5.3+n()*.1)%1))],h*8);let mt=y.kind==="body"?Qc(..._):9,Ct=0;mt<.1&&id(..._).forEach((ft,Jt)=>{ft>0&&(Ct|=1<<Jt)}),y.kind==="body"&&p1(..._)>0&&_[2]>-2.05&&(Ct|=4);let H=S&&S.inner?_i([I[0]+Math.sign(_[0])*.9,I[1]+.9,I[2]*.4]):I;l.set([...H.map(ft=>Math.round(ft*127)),Ct],h*4);let Nt=new Map;for(let[ft,Jt]of[[m,E],[v,M],[A,C]])for(let Ut=0;Ut<4;Ut++){let jt=y.SW[ft*4+Ut]*Jt;jt>0&&Nt.set(y.SI[ft*4+Ut],(Nt.get(y.SI[ft*4+Ut])||0)+jt)}let Ht=[...Nt].sort((ft,Jt)=>Jt[1]-ft[1]).slice(0,4),ne=Ht.reduce((ft,Jt)=>ft+Jt[1],0);Ht.forEach(([ft,Jt],Ut)=>{c[h*8+Ut]=ft,c[h*8+4+Ut]=Math.round(255*Jt/ne)}),a[h*12+3]=a[h*12+3]*.999+Math.round(F.freq*4),h++}return{F:a,K:o,NN:l,BB:c,count:h,cut:new Uint8Array(t).fill(255)}}function cm(i){let t=i.P.length/3,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=[i.P[n*3],i.P[n*3+1],i.P[n*3+2]],r=[i.N[n*3],i.N[n*3+1],i.N[n*3+2]],a=nd(...s,r,i.kind,i.X&&i.X[n]),o=ye(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*i.ao[n]));i.kind==="jaw"&&r[1]>.35&&(o=vn(r[1]>.8?3808286:1051660)),i.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=vn(s[1]<3.52?1182989:3810330)),i.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=vn(2757911)),s[1]<.12&&r[1]<-.5&&(o=vn(1709588)),Math.hypot(Math.abs(s[0])-Bi[0],s[1]-Bi[1],s[2]-Bi[2])<.17&&(o=vn(854538)),Math.hypot(s[0]/1.3,s[1]-ur[1]+.03,s[2]-ur[2])<.2&&(o=vn(1839888)),e.set(o,n*3)}return e}var ve,_i,ed,p1,m1,sd=ti(()=>{Fs();th();ve={ink:vn(2762277),char:vn(4538430),grey:vn(8025458),silver:vn(10722195),cream:vn(14470071),white:vn(15458257),tan:vn(12755082),peach:vn(12421740),rust:vn(10706991),brown:vn(5521455),umber:vn(3812644),pink:vn(12159616)},_i=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},ed=(i,t,e)=>Math.exp(-(((i-t)/e)**2));p1=(i,t,e)=>e<-.8&&t>2?1:-1;m1=(i,t)=>{let e=1;for(let[n,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=td(i[0]+t[0]*n,i[1]+t[1]*n,i[2]+t[2]*n);e*=1-s*oe((n-r)/n*1)}return e}});function hm(i,t){let e=new so,n=[],s=[];for(let c=0;c<=t;c++)if(n.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new fe(n,3)),e.setIndex(s);let r=new sr(i.F,12),a=new sr(i.K,8),o=new sr(i.BB,8);e.setAttribute("aRoot",new Li(r,4,0)),e.setAttribute("aCtrl",new Li(r,4,4)),e.setAttribute("aTip",new Li(r,4,8)),e.setAttribute("aC0",new Li(a,4,0,!0)),e.setAttribute("aC1",new Li(a,4,4,!0)),e.setAttribute("aN",new Ts(i.NN,4,!1)),e.setAttribute("aBi",new Li(o,4,0)),e.setAttribute("aBw",new Li(o,4,4,!0));let l=new Ts(i.cut,1,!0);return l.setUsage(Ru),e.setAttribute("aCut",l),e.instanceCount=i.count,e}function um(i){return new pi({lights:!0,side:Ce,uniforms:kc.merge([Yt.lights,{uB:{value:Array.from({length:i},()=>new xe)},uOutfit:{value:0},uSway:{value:new q},uKeep:{value:0},uShort:{value:1.75},uWide:{value:1},uPx:{value:.001},uSun:{value:new q(.5,.8,.4)},uSunC:{value:new ie(3,2.8,2.5)},uSky:{value:new ie(.8,.85,.9)},uGnd:{value:new ie(.45,.36,.28)},uFill:{value:new ie(.3,.35,.4)},uWet:{value:0},uPet:{value:new Ne(0,0,0,0)}}]),vertexShader:`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec4 aRoot,aCtrl,aTip,aC0,aC1,aN,aBi,aBw;attribute float aCut;
uniform mat4 uB[${i}];uniform int uOutfit;uniform vec3 uSway,uSun;uniform float uKeep,uShort,uWide,uPx;uniform vec4 uPet;
varying vec3 vCol,vN,vT,vW;varying float vS,vAo,vt;
vec3 curve(float t,float freq,vec3 a,vec3 b){vec3 o=2.*t*(1.-t)*aCtrl.xyz+t*t*aTip.xyz;float ph=aC1.w*6.2832,w=freq*6.2832*t+ph,e=aTip.w*smoothstep(0.,.35,t);return o+(a*(cos(w)-cos(ph))+b*(sin(w)-sin(ph)))*e;}
void main(){float cutK=aCut+(1.-aCut)*uKeep,sleek=1.-smoothstep(.22,.55,cutK);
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
 float w=max(aCtrl.w*uWide,uPx*dist*.62)*mix(uShort,1.,smoothstep(.1,.8,cutK))*(1.-.82*t*t*t);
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
}`})}var dm=ti(()=>{ms()});function eh(i,t,e=6,n=3){let s=new we,r=(o,l,c=22)=>{let h=[],u=[],d=[];for(let y=0;y<=c;y++){let p=y/c,m=o(p),v=o(Math.min(1,p+.01)),A=o(Math.max(0,p-.01)),M=new q().subVectors(v.p,A.p).normalize(),C=v.w||new q(0,0,1),E=l*(m.k??1);for(let g=0;g<5;g++){let _=g/4*2-1,I=m.p.clone().addScaledVector(m.w,_*E*.5);if(I.addScaledVector(new q().crossVectors(M,m.w),(1-_*_)*l*.07),h.push(I.x,I.y,I.z),u.push(p,g/4),y<c&&g<4){let S=y*5+g;d.push(S,S+5,S+1,S+1,S+5,S+6)}}}let f=new Ue;f.setAttribute("position",new fe(h,3)),f.setAttribute("uv",new fe(u,2)),f.setIndex(d),f.computeVertexNormals();let x=new qt(f,t);x.castShadow=x.receiveShadow=!0,s.add(x)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=i*(.85+.12*Math.sin(o*2.4)),h=i*(.34+.1*Math.sin(o*1.7+1)),u=new q(Math.cos(l),0,Math.sin(l)),d=new q(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let x=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(x,.75)).add(new q(0,h*x*(Math.sin(f*Math.PI*2)*.9+.95)*.62+i*.04,0)),w:d,k:.36+.64*Math.min(1,x*1.6)}},i*.6,30)}for(let o=0;o<n;o++){let l=o/n*Math.PI*2+1.1,c=new q(Math.cos(l),0,Math.sin(l)),h=new q(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(i*1.25*u).add(new q(0,i*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),i*.5)}let a=new qt(new $e(i*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=i*.13,s.add(a),s}function mm(i,t){let n=(g,_,I)=>Qc(g,_,I)-.135,s=ia(n,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),r=s.P.length/3,a=new Float32Array(r*3),o=new Uint16Array(r*4),l=new Float32Array(r*4),c=[0,1,2].map(()=>new Float32Array(r));for(let g=0;g<r;g++){let _=[s.P[g*3],s.P[g*3+1],s.P[g*3+2]];a.set(dr(n,..._,.04),g*3);let I=So(jc,..._,.14);o.set(I.i,g*4),l.set(I.w,g*4),id(..._).forEach((S,F)=>c[F][g]=S-.01)}let h=(g,_,I,S)=>{let F=new Ue;F.setAttribute("position",new De(s.P,3)),F.setAttribute("normal",new De(a,3)),F.setAttribute("skinIndex",new De(o,4)),F.setAttribute("skinWeight",new De(l,4)),F.setAttribute("aD",new De(c[g],1));let X=[];for(let et=0;et<s.I.length;et+=3)Math.max(c[g][s.I[et]],c[g][s.I[et+1]],c[g][s.I[et+2]])>-.02&&X.push(s.I[et],s.I[et+1],s.I[et+2]);F.setIndex(X);let k=new an({roughness:S,side:Ce,envMapIntensity:.7}),Z=g===0?y1():null;k.onBeforeCompile=et=>{et.uniforms.tP={value:_},Z&&(et.uniforms.tL={value:Z}),et.vertexShader=et.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(Z?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${g===0?"1.5":g===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${g===0?"1.5":g===1?".62":".70"}${g===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${I}
    ${Z?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},k.customProgramCacheKey=()=>"cloth"+g;let $=i(F,k);return $.castShadow=$.receiveShadow=!0,$},u=[0,1,2].map(()=>new we);u[0].add(h(0,g1(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),u[1].add(h(1,x1(),"pc=vD<.03?vec3(.02):pc;",.9)),u[2].add(h(2,fm(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let d=new an({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:Ce,depthWrite:!0,envMapIntensity:.9}),f=_1(),x=new an({map:f,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:Ce}),y=(g,_,I,S,F,X=.14)=>{let k=[],Z=[],$=[],et=[],j=[];for(let dt=0;dt<=g;dt++)for(let bt=0;bt<=_;bt++){let _t=I(dt/g,bt/_);k.push(..._t.p),Z.push(...S(dt/g,bt/_));let It=So(jc,..._t.b,X);if(et.push(...It.i),j.push(...It.w),dt<g&&bt<_){let T=dt*(_+1)+bt;$.push(T,T+_+1,T+1,T+1,T+_+1,T+_+2)}}let rt=new Ue;rt.setAttribute("position",new fe(k,3)),rt.setAttribute("uv",new fe(Z,2)),rt.setAttribute("skinIndex",new Qs(et,4)),rt.setAttribute("skinWeight",new fe(j,4)),rt.setIndex($),rt.computeVertexNormals();let at=i(rt,F);return at.castShadow=at.receiveShadow=!0,at},p=(g,_,I)=>{let S=1.5;for(let F=0;F<40;F++){let X=n(S,g,_)-.01;if(X<.004)break;S-=Math.max(.01,X*.8)}return[Math.max(S,.05)*I,g,_]};for(let g of[1,-1])for(let _ of[0,1]){let I=_?.3:.4;u[2].add(y(150,5,(S,F)=>{let X=Ft(-.75,3.75,S),k=.63,Z=p(2.02+1.18*k*Math.sin(X),.56+k*Math.cos(X),g),$=dr(n,...Z,.04),et=[0,Math.sin(X),Math.cos(X)],j=Math.sin(Math.PI*S)**.5,rt=Math.sin(S*62+_*1.7)*.075*F+Math.sin(S*27+_)*.05*F,at=I*j*F;return{b:Z,p:Z.map((dt,bt)=>dt+$[bt]*(at*.85+rt*.35+.005)-et[bt]*at*(.1+_*.22)+(bt===0?0:(bt===1?Math.cos(X):-Math.sin(X))*rt)-(bt===1?at*F*.25:0))}},(S,F)=>[S*9,1-F],d))}let m=(g,_)=>{let I=.4,S=[Math.sin(_),Math.cos(_)];for(let F=0;F<30;F++){let X=n(S[0]*I,2.6+S[1]*I,g);if(X>-.004)break;I-=X*.8}return I};u[2].add(y(96,4,(g,_)=>{let I=g*Math.PI*2,S=[0,.72,.69],F=[1,0,0],X=[0,.69,-.72],k=[0,3.02,.98],Z=.3,$=[0,1,2].map(j=>F[j]*Math.sin(I)+X[j]*Math.cos(I));for(let j=0;j<30;j++){let rt=n(k[0]+$[0]*Z,k[1]+$[1]*Z,k[2]+$[2]*Z);if(rt>-.004)break;Z-=rt*.8}let et=k.map((j,rt)=>j+$[rt]*Z);return{b:et,p:et.map((j,rt)=>j+$[rt]*(.045+.13*_+.018*_*Math.sin(g*70))-S[rt]*(.34*_-.1))}},(g,_)=>[g*3.4,1-_],x));let v=(g,_,I,S,F,X)=>y(170,12,(k,Z)=>{let $=Ft(-2.2,2.2,k),et=F-_*Z,j=Math.max(et,-1.55),rt=Math.max(m(j,$),.8)+g*Z*(1.1-.35*Math.cos($))+.03,at=Math.sin($*17+X)*.055*Z+Math.sin($*29+X*2)*.03*Z,dt=.34*Z*Z*(.6+.4*Math.cos($));return{b:[Math.sin($)*.7,2.6+Math.cos($)*.7,j],p:[Math.sin($)*(rt+at),2.6+Math.cos($)*(rt+at)-dt,et-at*.3]}},(k,Z)=>[k*S[0],Z*S[1]],I,.2),A=new an({map:fm(),roughness:.8,side:Ce});u[2].add(v(.2,1.22,A,[2.6,.7],-.74,0),v(.3,1.42,d,[1,1],-.72,1.3),v(.1,.17,x,[5,-1],-.66,.6));let M=new gn({color:15044518,roughness:.34,sheen:.6,sheenColor:new ie(1,.8,.85),side:Ce}),C=eh(.5,M,4,2),E=m(-.72,0);return C.rotation.x=-.45,C.position.set(0,2.6+E+.1-2.68,-.72+.62),C.userData.bone="spine",u[2].userData.bow=C,u}var bo,pm,g1,x1,fm,_1,y1,rd=ti(()=>{ms();Fs();th();sd();bo=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new fi(n);return s.colorSpace=hn,s.wrapS=s.wrapT=di,s.anisotropy=4,s},pm=(i,t,e,n,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])n+o>-r&&n+o<t+r&&s+l>-r&&s+l<e+r&&(i.save(),i.translate(n+o,s+l),a(i),i.restore())},g1=()=>bo(256,256,(i,t,e)=>{i.fillStyle="#dfa3aa",i.fillRect(0,0,t,e);let n=jn(3);for(let s=0;s<900;s++)i.fillStyle=`rgba(${n()<.5?255:150},${n()<.5?205:90},${n()<.5?210:100},.07)`,i.fillRect(n()*t,n()*e,14*n(),2);i.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.beginPath(),i.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),i.fill()}),x1=()=>bo(1024,1024,(i,t,e)=>{i.fillStyle="#17161a",i.fillRect(0,0,t,e);let n=jn(11);i.globalAlpha=.08;for(let a=0;a<4e3;a++)i.fillStyle=n()<.5?"#fff":"#000",i.fillRect(n()*t,n()*e,3,1);i.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[n()*t,n()*e,46+34*n()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=n()*7;pm(i,t,e,a,o,l,h=>{h.rotate(c);for(let d=0;d<11;d++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),fm=()=>bo(1024,1024,(i,t,e)=>{i.fillStyle="#ebe4e0",i.fillRect(0,0,t,e),i.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)i.beginPath(),i.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),i.fill();let n=(s,r,a,o,l,c,h)=>pm(i,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let d=0;d<=240;d++){let f=d/240*Math.PI*2,x=1+.055*Math.sin(f*18);u.lineTo(100*x*Math.sin(f),132*x*Math.cos(f))}u.stroke();for(let d of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(d*50,-180,d*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let d=-3;d<4;d++)u.beginPath(),u.moveTo(d*12,16),u.lineTo(d*9.5,70),u.stroke();u.fillStyle=l;for(let[d,f,x]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(d,f,x,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});n(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),n(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),n(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),n(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),_1=()=>bo(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.fillStyle="rgba(250,250,248,.38)",i.fillRect(0,0,t,e-14),i.strokeStyle="rgba(255,255,255,.95)",i.fillStyle="rgba(255,255,255,.95)",i.lineWidth=4;for(let n=0;n<8;n++){let s=n*64+32;i.beginPath(),i.arc(s,e-16,30,0,Math.PI),i.stroke();for(let r=0;r<6;r++)i.beginPath(),i.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),i.fill();i.beginPath(),i.arc(s,52,4,0,7),i.fill(),i.beginPath(),i.moveTo(s-32,20),i.quadraticCurveTo(s,34,s+32,20),i.stroke()}i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=1;for(let n=-20;n<80;n++)i.beginPath(),i.moveTo(n*8,0),i.lineTo(n*8+e,e),i.moveTo(n*8+e,0),i.lineTo(n*8,e),i.stroke()}),y1=()=>{let i=bo(512,256,(t,e,n)=>{t.clearRect(0,0,e,n),t.font='900 132px "Arial Black",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="#fff",t.strokeText("SUGAR",e/2,n/2,490),t.fillStyle="#17151a",t.fillText("SUGAR",e/2,n/2,490)});return i.wrapS=i.wrapT=ci,i}});async function _m({count:i=9e4,seg:t=6,progress:e=async()=>{}}={}){let n=new we,s=[],r={};Kc.forEach(([N,z],J)=>{let K=new Hr;K.name=N,s.push(K),r[N]=K;let lt=xi[N];if(z){let At=xi[z];K.position.set(lt[0]-At[0],lt[1]-At[1],lt[2]-At[2]),r[z].add(K)}else n.add(K)});let a=Object.fromEntries(Object.entries(r).map(([N,z])=>[N,z.position.clone()]));n.updateMatrixWorld(!0);let o=new Ua(s);await e(.08);let l=om();await e(.3);let c=new we;c.add(n);let h=(N,z)=>{let J=new Na(N,z);return J.bind(o,new xe),J.frustumCulled=!1,c.add(J),J},u=new an({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34);let d=lm(l,i);await e(.8);let f=l.map(N=>{let z=new Ue;z.setAttribute("position",new De(N.P,3)),z.setAttribute("normal",new De(N.N,3)),z.setAttribute("color",new De(cm(N),3)),z.setAttribute("skinIndex",new De(N.SI,4)),z.setAttribute("skinWeight",new De(N.SW,4)),z.setIndex(new De(N.I,1));let J=h(z,u);return J.castShadow=!0,J.receiveShadow=!0,J}),x=um(s.length),y=new qt(hm(d,t),x);y.frustumCulled=!1,y.receiveShadow=!0,c.add(y);let p=(N,z,J,K,lt)=>(Math.hypot((N-K[0])/lt[0],(z-K[1])/lt[1],(J-K[2])/lt[2])-1)*Math.min(...lt),m=(N,z,J)=>{let K=Math.max(J-Math.abs(N-z),0);return Math.min(N,z)-K*K/(4*J)},v=(N,z,J)=>{let K=Math.abs(N),lt=p(N,z,J,[0,.015,0],[.15,.105,.13]);return lt=m(lt,p(K,z,J,[.078,-.012,.045],[.078,.078,.085]),.03),lt=m(lt,p(N,z,J,[0,-.065,.045],[.055,.06,.065]),.05),lt=Math.max(lt,-p(K,z,J,[.082,-.012,.125],[.034,.03,.06])),lt=Math.max(lt,-p(K,z,J,[.128,-.035,.09],[.05,.014,.05])),lt=Math.max(lt,-p(N,z,J,[0,-.05,.135],[.007,.08,.035])),lt+.0016*(Qi(N*90,z*90,J*90)-.5)},A=ia(v,[-.19,-.19,-.17],[.19,.16,.19],.0085),M=new Float32Array(A.P.length),C=new Float32Array(A.P.length);for(let N=0;N<A.P.length;N+=3){let z=A.P[N],J=A.P[N+1],K=A.P[N+2];M.set(dr(v,z,J,K,.004),N);let At=1-.9*Math.max(Dt(.045,.02,Math.hypot(Math.abs(z)-.082,J+.012))*Dt(.13,.09,K),Dt(.02,0,Math.abs(J+.035))*Dt(.1,.13,Math.abs(z)));C.set([.007*At,.0062*At,.0062*At],N)}let E=new Ue;E.setAttribute("position",new De(A.P,3)),E.setAttribute("normal",new De(M,3)),E.setAttribute("color",new De(C,3)),E.setIndex(new De(A.I,1));let g=new qt(E,new gn({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));g.position.copy(fr(ur,xi.head)).add(Mn(0,-.005,.02)),g.rotation.x=-.12,r.head.add(g);let _=document.createElement("canvas");_.width=_.height=256;{let N=_.getContext("2d");N.fillStyle="#0a0605",N.fillRect(0,0,256,256);let z=N.createRadialGradient(128,128,10,128,128,58);z.addColorStop(0,"#020101"),z.addColorStop(.42,"#030202"),z.addColorStop(.5,"#241107"),z.addColorStop(.82,"#331808"),z.addColorStop(1,"#0b0604"),N.fillStyle=z,N.beginPath(),N.arc(128,128,58,0,7),N.fill()}let I=new fi(_);I.colorSpace=hn;let S=new gn({map:I,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),F=new $e(.104,28,20);{let N=F.attributes.position,z=F.attributes.uv;for(let J=0;J<N.count;J++)z.setXY(J,N.getZ(J)>0?.5+N.getX(J)/.208*.98:.02,N.getZ(J)>0?.5+N.getY(J)/.208*.98:.02)}let X=[],k=[];for(let N of[1,-1]){let z=new qt(F,S);z.position.copy(fr([Bi[0]*N,Bi[1],Bi[2]],xi.head)),r.head.add(z),X.push(z);let J=new an({color:328708,roughness:1,envMapIntensity:.1,side:Ce}),K=new qt(new $e(.113,20,10,0,Math.PI*2,0,Math.PI*.5),J),lt=new qt(new $e(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),J);for(let At of[K,lt])At.position.copy(z.position),At.rotation.order="YXZ",At.rotation.y=.32*N,r.head.add(At);k.push([K,lt])}let Z=new Yn({color:new ie(2.2,2.3,2.4),toneMapped:!0});X.forEach((N,z)=>{let J=z?-1:1,K=new qt(new Ni(.019,12),Z),lt=Mn(-.1+.08*J,.27,.95).normalize();K.position.copy(N.position).addScaledVector(lt,.1052),K.quaternion.setFromUnitVectors(v1,lt),r.head.add(K),N.userData.glint=K});let $=new an({color:1837579,roughness:.6}),et=new gn({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),j=new an({color:13616032,roughness:.4}),rt=new qt(new $e(1,18,12),$);rt.scale.set(.17,.1,.34),rt.position.copy(fr([0,3.545,2.1],xi.head)),r.head.add(rt);let at=(N,z,J,K,lt,At,xt,te,wt)=>{let Mt=[],Xt=Math.cos(At),ge=Math.sin(At),Le=(Me,Se)=>{let Re=Ft(J,K,Me);Mt.push(fr([Re*lt*Xt*Math.cos(Se),Ft(N[1],z[1],Me)+Re*ge,Ft(N[2],z[2],Me)+Re*Xt*Math.sin(Se)],xi[wt]))};for(let Me=0;Me<5;Me++)Le(Ft(xt,1,Me/5),0);for(let Me=0;Me<=8;Me++)Le(1,Math.PI*Me/8);for(let Me=4;Me>=0;Me--)Le(Ft(xt,1,Me/5),Math.PI);let qe=new qt(new Zi(new Ui(Mt),64,te,8),et);return qe.castShadow=!0,r[wt].add(qe),qe},dt=Mo[0];at(dt.a,dt.b,dt.ra,dt.rb,dt.sx,.62,.12,.026,"jaw"),at([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let N=0;N<6;N++){let z=(N-2.5)/2.5,J=Math.abs(z)===1,K=new qt(new $e(1,8,6),j);K.scale.set(J?.015:.012,J?.03:.016,.011),K.position.copy(fr([z*(J?.108:.085),J?3.572:3.574,2.425-.05*z*z],xi.jaw)),r.jaw.add(K)}for(let N of[1,-1]){let z=new qt(new Rs(.017,.07,8),j);z.rotation.x=Math.PI,z.position.copy(fr([N*.115,3.485,2.44],xi.head)),r.head.add(z)}let bt=40,_t=14,It=(_t+1)*2,T=new Ue;{let N=(bt+1)*It,z=new Float32Array(N*3),J=new Float32Array(N*2),K=[];for(let lt=0;lt<=bt;lt++)for(let At=0;At<It;At++){let xt=lt/bt,te=At<=_t,wt=(te?At:It-1-At)/_t*2-1,Mt=lt*It+At,Xt=1-.42*Math.exp(-wt*wt*110)*(1-Dt(.86,1,xt)),ge=Ft(.5,1,Dt(.12,.55,xt)),Le=1+.07*Math.sin(xt*31+wt*7)*Math.sin(wt*19-xt*11),qe=1+.1*Dt(.6,1,Math.abs(wt)),Me=Xt*ge*Le*qe*(te?1:.8);if(z.set([.5*Me,.15*Me*Ft(.85,1.05,xt),.19*Me],Mt*3),J.set([wt*.5+.5,xt*3],Mt*2),lt<bt){let Se=lt*It+(At+1)%It;K.push(Mt,Mt+It,Se,Se,Mt+It,Se+It)}}T.setAttribute("position",new De(new Float32Array(N*3),3)),T.setAttribute("color",new De(z,3)),T.setAttribute("uv",new De(J,2)),T.setIndex(K)}let W=document.createElement("canvas");W.width=W.height=128;{let N=W.getContext("2d");N.fillStyle="#777",N.fillRect(0,0,128,128);for(let z=0;z<1500;z++){let J=90+Math.random()*110|0;N.fillStyle=`rgba(${J},${J},${J},.5)`,N.beginPath(),N.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),N.fill()}}let P=new fi(W);P.wrapS=P.wrapT=di;let O=new qt(T,new gn({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:P,bumpScale:.6,side:Ce}));r.jaw.add(O),O.castShadow=O.receiveShadow=!0,O.frustumCulled=!1;function R(N,z,J){let K=T.attributes.position,lt=Ft(.36+.72*N,1.3,z),At=3.6-xi.jaw[1],xt=2.02-xi.jaw[2],te=0,wt=Mt=>1-Math.pow(1-Mt/bt,1.7);for(let Mt=0;Mt<=bt;Mt++){let Xt=wt(Mt),ge=Xt*lt,Le=Ft(-.02,-1.4,Dt(.38,.6,ge)*Dt(.05,.45,N))+.16*Dt(.72,1,Xt)*N,qe=.02+1.75*Dt(.62,.9,ge)+.75*Dt(1,1.3,ge);te=Ft(Le,qe,z);let Me=Math.cos(te),Se=Math.sin(te),Re=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Xt-.76)/.24),2.1))),Ke=Ft(.112,.158,Dt(.25,.72,Xt))*Re+.002,Be=Ft(.034,.024,Xt)*(.25+.75*Re),dn=z*.13*Dt(.55,1,Xt);for(let pn=0;pn<It;pn++){let Tn=pn<=_t,nn=(Tn?pn:It-1-pn)/_t*2-1,Zn=Math.sqrt(Math.max(0,1-nn*nn*nn*nn)),An=Tn?Be*Zn*(1-.75*Math.exp(-nn*nn*55))+.022*nn*nn*(1-z)*Xt:-Be*Zn+.022*nn*nn*(1-z)*Xt,ss=Math.sin(J*9+Xt*4)*.006*N*Xt;K.setXYZ(Mt*It+pn,nn*Ke+dn,At+An*Me,xt-An*Se+ss)}let ze=lt*(wt(Mt+1<bt?Mt+1:bt)-Xt);At+=Se*ze,xt+=Me*ze}K.needsUpdate=!0,T.computeVertexNormals()}await e(.86);let U=mm(h);U.forEach(N=>c.add(N));let ct=U[2].userData.bow;r.spine.add(ct),await e(.96);let ht={...Os},Et={},Wt=gm(),gt=gm(),Tt=Mn(),D=Mn(),Q=Mn(),V=new xe,tt=2,it=0,pt=(N,z=0,J=0,K=0)=>N.quaternion.setFromEuler(mt.set(z,J,K,"YXZ")),mt=new zn;function Ct(N){let z=nh[N],J=N[1]==="L"?1:-1,K=r[z.u],lt=r[z.l],At=r[z.p],xt=r[z.par],te=ht[N+"a"]+(Et[N+"a"]||0),wt=J*ht[N+"x"]+(Et[N+"x"]||0),Mt=ht[N+"y"]+(Et[N+"y"]||0),Xt=ht[N+"z"]+(Et[N+"z"]||0),ge=Tt.copy(fr(xi[z.p],z.sole)).applyAxisAngle(xm,te).add(D.set(wt,Math.max(Mt,0),Xt));V.copy(n.matrixWorld).invert().multiply(xt.matrixWorld);let Le=Wt.setFromRotationMatrix(V),qe=V.clone().invert(),Me=ge.clone().applyMatrix4(qe),Se=a[z.u],Re=Me.clone().sub(Se),Ke=a[z.l].length(),Be=a[z.p].length(),dn=oe(Re.length(),Math.abs(Ke-Be)+.05,(Ke+Be)*.995);Re.normalize();let ze=Mn(0,0,z.kn).applyQuaternion(Le.clone().invert());N[0]==="H"?ze.add(Mn(J*.25,0,0)):ze.add(Mn(J*.1,0,0));let pn=ze.sub(Re.clone().multiplyScalar(ze.dot(Re))).normalize(),Tn=oe((Ke*Ke+dn*dn-Be*Be)/(2*Ke*dn),-1,1),nn=Math.sqrt(1-Tn*Tn),Zn=Re.clone().multiplyScalar(Tn).addScaledVector(pn,nn),An=Re.clone().multiplyScalar(dn).addScaledVector(Zn,-Ke).normalize(),ss=a[z.l].clone().normalize(),rs=Mn(0,0,1),bi=(Ws,w)=>{let Y=Ws.clone().normalize(),ut=Y.clone().cross(w).normalize(),st=ut.clone().cross(Y);return new Ln().setFromRotationMatrix(V.makeBasis(ut,Y,st))},Hi=pn.clone().multiplyScalar(z.kn);Math.abs(Zn.dot(Hi))>.98&&Hi.add(Mn(0,.2,0));let vs=bi(Zn,Hi).multiply(bi(ss,rs).invert());K.quaternion.copy(vs);let Vs=bi(An,Hi).multiply(bi(a[z.p].clone().normalize(),rs).invert());lt.quaternion.copy(vs).invert().multiply(Vs),At.quaternion.copy(Le).multiply(Vs).invert().multiply(gt.setFromAxisAngle(xm,te))}function H(N,z,J){let K=wt=>ht[wt]+(Et[wt]||0);r.hips.position.set(K("x"),K("y"),K("z")),pt(r.hips,K("pitch"),K("yaw"),K("roll"));let lt=Math.sin(N*2.1)*.012*K("breath");pt(r.spine,K("spine")+lt*.4,K("spineYaw")*.5,0),pt(r.chest,K("chest")-lt*.4,K("spineYaw")*.5,0),r.chest.scale.setScalar(1+lt*.7),pt(r.neck,K("neck")*.62,K("neckYaw")*.5+J.x*.45,0),pt(r.head,K("neck")*.38+K("head")+J.y,K("neckYaw")*.5+K("headYaw")+J.x*.55,K("headRoll")),pt(r.jaw,oe(K("jaw"),0,.85)*.95);for(let[wt,Mt]of[[1,"L"],[-1,"R"]])pt(r["ear"+Mt],0,0,wt*K("ear")*.5+(Mt==="R"?K("earR"):0)),pt(r["ear"+Mt+"2"],K("ear")*-.12,0,wt*K("ear")*.8);pt(r.tail,-K("tail")*.7,K("tailYaw"),0),pt(r.tail2,-K("tail")*.3,K("tailYaw")*.8,0),n.updateMatrixWorld(!0);for(let wt in nh)Ct(wt);n.updateMatrixWorld(!0),o.update(),tt-=z,tt<0&&(tt=2+Math.random()*4,it=1),it=Math.max(0,it-z*6.5);let At=Math.max(oe(K("lid")),Math.sin(oe(it)*Math.PI));k.forEach(([wt,Mt])=>{wt.rotation.x=Ft(-1.28,.62,At)-0,Mt.rotation.x=Ft(.8,.45,At)}),X.forEach(wt=>wt.userData.glint.visible=At<.55),R(oe(K("tongue")),oe(K("lick")),N);let xt=x.uniforms.uB.value,te=o.boneMatrices;for(let wt=0;wt<xt.length;wt++)xt[wt].fromArray(te,wt*16)}let Nt=d,Ht=Nt.count,ne=.22,ft=new Map,Jt=(N,z,J)=>(N+64)*16384+(z+64)*128+(J+64),Ut=new Uint8Array(Ht),jt=new Set([gi.earL,gi.earL2,gi.earR,gi.earR2]);for(let N=0;N<Ht;N++){let z=Nt.F[N*12],J=Nt.F[N*12+1],K=Nt.F[N*12+2],lt=Jt(Math.floor(z/ne),Math.floor(J/ne),Math.floor(K/ne)),At=ft.get(lt);At||ft.set(lt,At=[]),At.push(N);let xt=Nt.BB[N*8];Ut[N]=jt.has(xt)?3:xt===gi.head||xt===gi.jaw?2:J<1.62?1:0}let L=y.geometry.attributes.aCut,b=l.map(N=>new Float32Array(N.P.length)),nt=()=>{L.needsUpdate=!0};function Rt(){let N=o.boneMatrices;l.forEach((z,J)=>{let K=b[J],lt=z.P;for(let At=0,xt=lt.length/3;At<xt;At++){let te=lt[At*3],wt=lt[At*3+1],Mt=lt[At*3+2],Xt=0,ge=0,Le=0;for(let qe=0;qe<4;qe++){let Me=z.SW[At*4+qe];if(!Me)continue;let Se=z.SI[At*4+qe]*16;Xt+=Me*(N[Se]*te+N[Se+4]*wt+N[Se+8]*Mt+N[Se+12]),ge+=Me*(N[Se+1]*te+N[Se+5]*wt+N[Se+9]*Mt+N[Se+13]),Le+=Me*(N[Se+2]*te+N[Se+6]*wt+N[Se+10]*Mt+N[Se+14])}K[At*3]=Xt,K[At*3+1]=ge,K[At*3+2]=Le}})}function St(N,z,J=0){let K=1e9,lt=null,At=1e9,xt=null;if(l.forEach((Me,Se)=>{let Re=b[Se],Ke=Me.I;for(let Be=0;Be<Ke.length;Be+=3){let dn=Ke[Be]*3,ze=Ke[Be+1]*3,pn=Ke[Be+2]*3,Tn=Re[dn],nn=Re[dn+1],Zn=Re[dn+2],An=Re[ze]-Tn,ss=Re[ze+1]-nn,rs=Re[ze+2]-Zn,bi=Re[pn]-Tn,Hi=Re[pn+1]-nn,vs=Re[pn+2]-Zn,Vs=z.y*vs-z.z*Hi,Ws=z.z*bi-z.x*vs,w=z.x*Hi-z.y*bi,Y=An*Vs+ss*Ws+rs*w,ut=N.x-Tn,st=N.y-nn,ot=N.z-Zn;if(J){let re=-(ut*z.x+st*z.y+ot*z.z),Ee=ut+z.x*re,je=st+z.y*re,Xe=ot+z.z*re,Ve=Ee*Ee+je*je+Xe*Xe;Ve<At&&(At=Ve,xt={q:Se,t:Be,u:0,v:0,s:re})}if(Math.abs(Y)<1e-9)continue;let zt=1/Y,ee=(ut*Vs+st*Ws+ot*w)*zt;if(ee<0||ee>1)continue;let kt=st*rs-ot*ss,Zt=ot*An-ut*rs,le=ut*ss-st*An,ue=(z.x*kt+z.y*Zt+z.z*le)*zt;if(ue<0||ee+ue>1)continue;let be=(bi*kt+Hi*Zt+vs*le)*zt;be>0&&be<K&&(K=be,lt={q:Se,t:Be,u:ee,v:ue,s:be})}}),!lt&&J&&At<J*J&&(lt=xt),!lt)return null;let te=l[lt.q],wt=b[lt.q],Mt=[0,1,2].map(Me=>te.I[lt.t+Me]*3),Xt=[1-lt.u-lt.v,lt.u,lt.v],ge=Me=>Mn(...[0,1,2].map(Se=>Mt.reduce((Re,Ke,Be)=>Re+Me[Ke+Se]*Xt[Be],0))),Le=Mn(wt[Mt[0]],wt[Mt[0]+1],wt[Mt[0]+2]),qe=Mn(wt[Mt[1]],wt[Mt[1]+1],wt[Mt[1]+2]).sub(Le).cross(Mn(wt[Mt[2]],wt[Mt[2]+1],wt[Mt[2]+2]).sub(Le)).normalize();return qe.dot(z)>0&&qe.negate(),{p:ge(wt),n:qe,b:ge(te.P),bn:ge(te.N).normalize(),ear:te.kind==="ear"}}function Ot(N,z,J,K=0){let{b:lt,bn:At}=N,xt=Math.ceil(z/ne),te=Math.floor(lt.x/ne),wt=Math.floor(lt.y/ne),Mt=Math.floor(lt.z/ne),Xt=Nt.cut,ge=0,Le=0,qe=0,Me=0,Se=0;for(let Re=-xt;Re<=xt;Re++)for(let Ke=-xt;Ke<=xt;Ke++)for(let Be=-xt;Be<=xt;Be++){let dn=ft.get(Jt(te+Re,wt+Ke,Mt+Be));if(dn)for(let ze of dn){let pn=Nt.F[ze*12]-lt.x,Tn=Nt.F[ze*12+1]-lt.y,nn=Nt.F[ze*12+2]-lt.z;if(!(Math.sqrt(pn*pn+Tn*Tn+nn*nn)>z*(.82+.18*(ze*7919%97)/97))&&!(!N.ear&&Nt.NN[ze*4]*At.x+Nt.NN[ze*4+1]*At.y+Nt.NN[ze*4+2]*At.z<-20))if(K)Xt[ze]<255&&(Xt[ze]=Math.min(255,Xt[ze]+K*255),ge++);else{let An=255*J*(.93+.14*(ze*104729%101)/101);Xt[ze]>An+1&&(Le+=(Xt[ze]-An)/255,Xt[ze]=An,ge++,qe+=Nt.K[ze*8],Me+=Nt.K[ze*8+1],Se+=Nt.K[ze*8+2])}}}return ge&&nt(),{n:ge,am:Le,c:ge?[qe/ge/255,Me/ge/255,Se/ge/255].map(Re=>Re*Re):null}}function Gt(N){let z=Math.abs(Nt.F[N*12]),J=Nt.F[N*12+1],K=Nt.F[N*12+2],lt=Ut[N];return lt===3?.24:lt===2?J>4.18&&J<4.4&&K>1.68&&z>.1&&z<.56?.34:K>1.95&&J<3.85?.2+.16*Dt(1.95,2.25,K):.22:lt===1?Ft(.42,.27,Dt(.35,1.62,J)):.22}function yt(N){let z=0,J=Nt.cut;for(let K=0;K<Ht;K++)if(Nt.F[K*12+2]<N){let lt=255*Gt(K)*(.93+.14*(K*104729%101)/101);J[K]>lt+1&&(J[K]=lt,z++)}return z&&nt(),z}function vt(N){let z=0,J=Nt.cut;for(let K=0;K<Ht;K++)J[K]<255&&(J[K]=Math.min(255,J[K]+N*255),z++);return z&&nt(),z}function Bt(){let N=[0,0,0,0],z=[0,0,0,0];for(let J=0;J<Ht;J+=5)z[Ut[J]]++,Nt.cut[J]<190&&N[Ut[J]]++;return N.map((J,K)=>J/Math.max(1,z[K]))}function se(N){for(let z=N;z<Ht;z++){let J=Nt.F[z*12],K=Nt.F[z*12+1],lt=Nt.F[z*12+2],At=Math.floor(J/ne),xt=Math.floor(K/ne),te=Math.floor(lt/ne),wt=1e9,Mt=-1;for(let Xt=0;Xt<2&&Mt<0;Xt++)for(let ge=-Xt;ge<=Xt;ge++)for(let Le=-Xt;Le<=Xt;Le++)for(let qe=-Xt;qe<=Xt;qe++){let Me=ft.get(Jt(At+ge,xt+Le,te+qe));if(Me)for(let Se of Me){if(Se>=N)break;let Re=Nt.F[Se*12]-J,Ke=Nt.F[Se*12+1]-K,Be=Nt.F[Se*12+2]-lt,dn=Re*Re+Ke*Ke+Be*Be;dn<wt&&(wt=dn,Mt=Se)}}Mt>=0&&(Nt.cut[z]=Nt.cut[Mt])}nt()}let G={spreadCut:se,pose:Rt,pick:St,trim:Ot,styleTo:yt,growAll:vt,trimmed:Bt,cut:Nt.cut,cutDirty:nt,group:c,root:n,B:r,cur:ht,off:Et,skel:o,fur:y,furMat:x,skins:f,clothes:U,eyes:X,solve:H,strands:d,to(N,z,J){for(let K in Os){let lt=N[K]??Os[K];ht[K]=un(ht[K],lt,z,J)}},snap(N){Object.assign(ht,Os,N)},outfit(N){x.uniforms.uOutfit.value=N,U.forEach((z,J)=>z.visible=J+1===N),ct.visible=N===3},world(N,z=Mn()){return z.setFromMatrixPosition(r[N].matrixWorld)}};return G.outfit(0),G.solve(0,.016,{x:0,y:0}),G}var Mn,gm,xm,_E,v1,fr,Os,ts,Qn,nh,ym=ti(()=>{ms();Fs();th();sd();dm();rd();Mn=(i=0,t=0,e=0)=>new q(i,t,e),gm=()=>new Ln,xm=Mn(1,0,0),_E=Mn(0,1,0),v1=Mn(0,0,1),fr=(i,t)=>Mn(i[0]-t[0],i[1]-t[1],i[2]-t[2]),Os={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},ts=i=>({...Os,...i}),Qn={stand:Os,sit:ts({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:ts({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:ts({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:ts({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:ts({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:ts({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:ts({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:ts({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:ts({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:ts({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},nh={};for(let i of["L","R"])nh["F"+i]={u:"f"+i+"u",l:"f"+i+"l",p:"f"+i+"p",par:"chest",sole:[i==="L"?.52:-.52,0,.66],kn:-1},nh["H"+i]={u:"h"+i+"u",l:"h"+i+"l",p:"h"+i+"p",par:"hips",sole:[i==="L"?.52:-.52,0,-1.52],kn:1}});function yi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Eo.copy(t),Eo[n]=0,Eo.normalize();let c=.5*a/(a+o),h=1-Eo.angleTo(i)/l;return Math.sign(Eo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Eo,gs,ad=ti(()=>{ms();Eo=new q;gs=class i extends Cn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new q,c=new q,h=new q(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,y=new q,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/x)){case 0:y.set(1,0,0),f[v+0]=yi(y,c,"z","y",r,n),f[v+1]=1-yi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-yi(y,c,"z","y",r,n),f[v+1]=1-yi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-yi(y,c,"x","z",r,t),f[v+1]=yi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-yi(y,c,"x","z",r,t),f[v+1]=1-yi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-yi(y,c,"x","y",r,t),f[v+1]=1-yi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=yi(y,c,"x","y",r,t),f[v+1]=1-yi(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function vm(i){let t=[],e={col:t,gifts:[],items:[]},n=(D,Q,V,tt,it,pt={})=>{let mt=new qt(D,Q);return mt.position.set(V,tt,it),mt.castShadow=pt.cast!==!1,mt.receiveShadow=!0,pt.ry&&(mt.rotation.y=pt.ry),(pt.p||i).add(mt),mt},s=(D,Q,V,tt,it,pt,mt,Ct={})=>n(Ct.r?new gs(D,Q,V,4,Ct.r):new Cn(D,Q,V),tt,it,pt,mt,Ct),r=oi(128,128,D=>{let Q=D.createRadialGradient(64,64,6,64,64,64);Q.addColorStop(0,"rgba(0,0,0,.62)"),Q.addColorStop(.55,"rgba(0,0,0,.32)"),Q.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=Q,D.fillRect(0,0,128,128)}),a=(D,Q,V,tt,it=.7,pt=.02)=>{let mt=new qt(new Ge(V,tt),new Yn({map:r,transparent:!0,opacity:it,depthWrite:!1,color:1707270}));return mt.rotation.x=-Math.PI/2,mt.position.set(D,pt,Q),mt.renderOrder=1,i.add(mt),mt};e.blob=a;let o=(D,Q,V,tt,it)=>{let mt=Q/4,Ct=5;for(let H=0;H<4;H++)for(let Nt=0;Nt<4;Nt++)for(let Ht=0;Ht<Ct;Ht++){D.save(),D.translate(H*mt+mt/2,Nt*mt+mt/2),H+Nt&1&&D.rotate(Math.PI/2);let ne=-mt/2+Ht*mt/Ct,ft=tt(),Jt=it?70+tt()*25:0;D.fillStyle=it?`rgb(${Jt+70},${Jt+70},${Jt+70})`:`hsl(${26+ft*6},${56+tt()*12}%,${40+tt()*13}%)`,D.fillRect(-mt/2,ne,mt,mt/Ct),D.globalAlpha=it?.25:.16;for(let Ut=0;Ut<26;Ut++){D.strokeStyle=tt()<.6?"#4a2408":"#ffd79a",D.lineWidth=.6+tt()*1.6,D.beginPath();let jt=ne+tt()*mt/Ct,L=(tt()-.5)*7;D.moveTo(-mt/2,jt),D.bezierCurveTo(-mt/6,jt+L,mt/6,jt-L,mt/2,jt+(tt()-.5)*4),D.save(),D.stroke(),D.restore()}D.globalAlpha=1,D.fillStyle=it?"#ddd":"rgba(50,22,6,.75)",D.fillRect(-mt/2,ne,mt,1.6),D.fillRect(-mt/2,-mt/2,1.6,mt),D.restore()}},l=oi(1024,1024,(D,Q,V,tt)=>o(D,Q,V,tt,!1),[5.2,4]),c=od(oi(512,512,(D,Q,V,tt)=>o(D,Q,V,tt,!0),[5.2,4])),h=n(new Ge(Bs.x*2,Bs.z*2),Ye({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=oi(512,512,(D,Q,V,tt)=>{D.fillStyle="#e6dbc9",D.fillRect(0,0,Q,V);for(let it=0;it<9e3;it++)D.fillStyle=`rgba(${tt()<.5?"255,250,240":"150,130,105"},.05)`,D.fillRect(tt()*Q,tt()*V,3,3)},[6,3]),d=Ye({map:u,roughness:.95}),f=Ye({color:16052198,roughness:.55}),x=26,y=(D,Q,V,tt)=>{let it=n(new Ge(D,x),d,Q,x/2,V,{cast:!1});it.rotation.y=tt;let pt=new we;pt.position.set(Q,0,V),pt.rotation.y=tt,i.add(pt),s(D,1.5,.35,f,0,.75,.17,{p:pt,cast:!1}),s(D,.35,.25,f,0,8.6,.12,{p:pt,cast:!1});for(let mt=0;mt<D/5-1;mt++){let Ct=-D/2+5*(mt+.5)+D%5/2;s(3.9,.12,.12,f,Ct,7.6,.06,{p:pt,cast:!1}),s(3.9,.12,.12,f,Ct,2.4,.06,{p:pt,cast:!1}),s(.12,5.2,.12,f,Ct-1.95,5,.06,{p:pt,cast:!1}),s(.12,5.2,.12,f,Ct+1.95,5,.06,{p:pt,cast:!1})}return pt},p=[y(52,0,-20,0)],m=[y(40,26,0,-Math.PI/2)],v=[y(40,-26,0,Math.PI/2)],A=[y(52,0,20,Math.PI)];e.cut=D=>{let Q=(V,tt)=>V.forEach(it=>it.visible=tt);Q(p,D.z>-19.9),Q(A,D.z<19.9),Q(m,D.x<25.8),Q(v,D.x>-25.8)};let M=n(new Ge(52,40),Ye({color:16183784,roughness:1}),0,x,0,{cast:!1});M.rotation.x=Math.PI/2;let C=oi(512,512,(D,Q,V,tt)=>{let it=D.createLinearGradient(0,0,0,V);it.addColorStop(0,"#bfe3f7"),it.addColorStop(.5,"#f3f8f2"),it.addColorStop(.62,"#b9d3a0"),it.addColorStop(1,"#6f9a5a"),D.fillStyle=it,D.fillRect(0,0,Q,V);for(let Ct=0;Ct<130;Ct++)D.fillStyle=`hsla(${80+tt()*40},${22+tt()*20}%,${45+tt()*35}%,.55)`,D.beginPath(),D.arc(tt()*Q,V*(.52+.5*tt()),12+tt()*34,0,7),D.fill();for(let Ct=0;Ct<26;Ct++)D.fillStyle="rgba(255,255,230,.35)",D.beginPath(),D.arc(tt()*Q,V*(.35+.5*tt()),5+tt()*14,0,7),D.fill();let pt=document.createElement("canvas");pt.width=pt.height=22;let mt=pt.getContext("2d");mt.imageSmoothingQuality="high",mt.drawImage(D.canvas,0,0,22,22),D.imageSmoothingEnabled=!0,D.imageSmoothingQuality="high",D.drawImage(pt,0,0,Q,V)}),E=new we;E.position.set(25.9,14,2),E.rotation.y=-Math.PI/2,i.add(E),m.push(E),n(new Ge(17,14),new Yn({map:C,color:new ie(1.7,1.65,1.55)}),0,0,.02,{p:E,cast:!1});for(let[D,Q,V,tt]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(V,tt,.6,f,D,Q,.2,{p:E,cast:!1});let g=Ye({color:15326411,roughness:1,side:Ce});for(let D of[-1,1]){let Q=new Ge(5.6,21,60,1),V=Q.attributes.position;for(let tt=0;tt<V.count;tt++)V.setZ(tt,.9+.38*Math.sin(V.getX(tt)*6.2)+.15*Math.sin(V.getX(tt)*13));Q.computeVertexNormals(),n(Q,g,D*10.6,-2.8,.1,{p:E,cast:!1})}let _=n(new ke(.16,.16,29,10),Ye({color:9071173,roughness:.5}),0,8.1,1,{p:E});_.rotation.z=Math.PI/2;let I=oi(512,512,(D,Q,V,tt)=>{let it=D.createRadialGradient(Q*.45,V*.35,20,Q/2,V/2,Q*.75);it.addColorStop(0,"#7fcfc8"),it.addColorStop(1,"#43aaa3"),D.fillStyle=it,D.fillRect(0,0,Q,V)});{let D=[],Q=[],V=[];for(let Ct=0;Ct<=40;Ct++){let H=Ct/40,Nt=Math.min(1,Math.max(0,(H-.3)/.3))*Math.PI/2,Ht=4,ne,ft;H<.3?(ne=.03,ft=Ft(4.4,-3,H/.3)):H<.6?(ne=.03+Ht*(1-Math.cos(Nt)),ft=-3-Ht*Math.sin(Nt)):(ne=.03+Ht+(H-.6)/.4*13,ft=-7);for(let Jt of[-1,1])D.push(Jt*8.6,ne,ft),Q.push(Jt*.5+.5,H);if(Ct<40){let Jt=Ct*2;V.push(Jt,Jt+1,Jt+2,Jt+2,Jt+1,Jt+3)}}let pt=new Ue;pt.setAttribute("position",new fe(D,3)),pt.setAttribute("uv",new fe(Q,2)),pt.setIndex(V),pt.computeVertexNormals();let mt=n(pt,Ye({map:I,roughness:.95,side:Ce}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},p.push(mt)}let S=(D,Q)=>[oi(512,512,(V,tt,it,pt)=>{V.fillStyle=D,V.fillRect(0,0,tt,it);for(let mt=0;mt<32;mt++)for(let Ct=0;Ct<32;Ct++){let H=Ct*16+(mt&1?8:0),Nt=mt*16+8,Ht=V.createRadialGradient(H,Nt,1,H,Nt,10);Ht.addColorStop(0,Q),Ht.addColorStop(1,"rgba(0,0,0,.10)"),V.fillStyle=Ht,V.beginPath(),V.arc(H,Nt,10,0,7),V.fill()}for(let mt=0;mt<16e3;mt++){V.strokeStyle=pt()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",V.beginPath();let Ct=pt()*tt,H=pt()*it;V.moveTo(Ct,H),V.lineTo(Ct+pt()*6-3,H+pt()*6-3),V.stroke()}},[3,2]),od(oi(256,256,(V,tt,it)=>{V.fillStyle="#000",V.fillRect(0,0,tt,it);for(let pt=0;pt<16;pt++)for(let mt=0;mt<17;mt++){let Ct=mt*16+(pt&1?8:0),H=pt*16+8,Nt=V.createRadialGradient(Ct,H,1,Ct,H,9);Nt.addColorStop(0,"#fff"),Nt.addColorStop(1,"#000"),V.fillStyle=Nt,V.beginPath(),V.arc(Ct,H,9,0,7),V.fill()}},[6,4]))],F=(D,Q)=>{let V=tt=>(it,pt,mt,Ct)=>{it.fillStyle=tt?"#333":D,it.fillRect(0,0,pt,mt),it.lineCap="round";for(let H=0;H<15e3;H++){let Nt=Ct()*pt,Ht=Ct()*mt,ne=Math.sin(Nt*.02)*1.2+Math.cos(Ht*.023)*1.4+(Ct()-.5)*1.6,ft=7+Ct()*12,Jt=Ct();it.globalAlpha=.55,it.strokeStyle=tt?`rgb(${60+Jt*195|0},${60+Jt*195|0},${60+Jt*195|0})`:Jt<.45?"rgba(70,20,32,.55)":Jt<.8?D:Q,it.lineWidth=1.4+Ct()*1.6;for(let Ut of[-pt,0,pt])for(let jt of[-mt,0,mt])Nt+Ut<-20||Nt+Ut>pt+20||Ht+jt<-20||Ht+jt>mt+20||(it.beginPath(),it.moveTo(Nt+Ut,Ht+jt),it.quadraticCurveTo(Nt+Ut+Math.cos(ne)*ft*.6,Ht+jt+Math.sin(ne)*ft*.6,Nt+Ut+Math.cos(ne+.5)*ft,Ht+jt+Math.sin(ne+.5)*ft),it.stroke())}it.globalAlpha=1};return[oi(512,512,V(!1),[3,2]),od(oi(512,512,V(!0),[3,2]))]},X=(D,Q,V,tt,it,pt=0,mt=!1)=>{let[Ct,H]=(mt?F:S)(...it),Nt=s(D,.16,Q,Ye({map:Ct,bumpMap:H,bumpScale:mt?1.2:2,roughness:1,envMapIntensity:.4}),V,.08,tt,{r:.07,ry:pt});return a(V,tt,D*1.12,Q*1.14,.5,.015),Nt};X(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,X(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let k=Ye({color:3127728,roughness:.45,envMapIntensity:.7}),Z=new gn({color:14277858,roughness:.36,sheen:.25,sheenColor:new ie(1,1,1),side:Ce,envMapIntensity:1});e.satin=Z;let $=(D,Q,V,tt,it,pt=0,mt=!0)=>{let Ct=new we;Ct.position.set(D,pt,Q),Ct.rotation.y=it,i.add(Ct);let H={p:Ct};s(V,tt,V,k,0,tt/2,0,{...H,r:.04});let Nt=V*.17;s(V+.02,tt+.005,Nt,Z,0,tt/2,0,H),s(Nt,tt+.005,V+.02,Z,0,tt/2,0,H);let Ht=new we;Ht.position.y=tt,Ct.add(Ht);let ne=Math.min(.5,tt*.26);s(V+.1,ne,V+.1,k,0,-ne/2+.03,0,{p:Ht,r:.04}),s(V+.125,ne+.01,Nt,Z,0,-ne/2+.032,0,{p:Ht}),s(Nt,ne+.01,V+.125,Z,0,-ne/2+.032,0,{p:Ht});let ft=eh(V*.4,Z,6,3);ft.position.y=.05,Ht.add(ft);let Jt=eh(V*.34,Z,6,3);Jt.rotation.x=Math.PI/2,Jt.position.set(0,tt*.45,V/2+.03),Ct.add(Jt),pt<.3&&a(D,Q,V*1.7,V*1.7,.75,e.matY+.01);let Ut={g:Ct,lid:Ht,x:D,z:Q,s:V,h:tt,r:V*.68,open:!1,t:0,base:pt};return pt<.3&&t.push({x:D,z:Q,r:V*.66,h:tt+pt+.6}),mt&&e.gifts.push(Ut),Ut};$(-10.4,-13.2,3.3,3,-.28,.16),$(-10.6,-13.4,2,2,.2,3.16,!1),$(-17.6,-11.4,2.1,1.9,.32,.16),$(-18,-15,2.8,3.4,.5,.16),$(8.6,-15.6,2.2,1.8,.6,0);let et=oi(1024,512,(D,Q,V,tt)=>{D.fillStyle="#d9ae78",D.fillRect(0,0,Q,V);for(let mt=0;mt<500;mt++)D.fillStyle="rgba(245,222,180,.13)",D.beginPath(),D.arc(tt()*Q,tt()*V,30*tt(),0,7),D.fill();let it=[],pt=0;for(;pt++<9e3&&it.length<430;){let mt=[tt()*Q,tt()*V,11+tt()*7];it.every(Ct=>Math.hypot(mt[0]-Ct[0],mt[1]-Ct[1])>mt[2]+Ct[2]+5)&&it.push(mt)}for(let[mt,Ct,H]of it){D.fillStyle="#a8692f",D.beginPath(),D.ellipse(mt,Ct,H*.75,H*.62,tt()*3,0,7),D.fill(),D.strokeStyle="#22140c",D.lineWidth=5.5,D.lineCap="round";let Nt=tt()*7;for(let Ht=0;Ht<3;Ht++){let ne=1+tt()*.7;D.beginPath(),D.arc(mt+tt()*2,Ct+tt()*2,H*.88,Nt,Nt+ne),D.stroke(),Nt+=ne+.5+tt()*.4}}},[3,1]),j=16,rt=-11.5,at=new we;at.position.set(j,0,rt),i.add(at);let dt=Ye({map:et,roughness:.85}),bt=new Cs(3.3,1.05,22,64);{let D=bt.attributes.position;for(let Q=0;Q<D.count;Q++){let V=D.getX(Q),tt=D.getY(Q),it=Math.atan2(tt,V),pt=1-.42*Math.exp(-((((it+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),mt=1+.03*Math.sin(it*9);D.setZ(Q,D.getZ(Q)*.95*mt*(D.getZ(Q)>0?pt:1))}bt.computeVertexNormals()}let _t=n(bt,dt,0,.82,0,{p:at});_t.rotation.x=-Math.PI/2;let It=n(new $e(3.1,40,16),Ye({color:13482136,roughness:1}),0,.32,0,{p:at});It.scale.y=.16,a(j,rt,12,12,.85),e.bed={x:j,z:rt,r:4.2,in:2.2};let T=oi(256,256,(D,Q,V,tt)=>{D.fillStyle="#8f9aa3",D.fillRect(0,0,Q,V);for(let it=0;it<Q;it+=3)for(let pt=0;pt<V;pt+=3)D.fillStyle=`rgba(${tt()<.5?"255,255,255":"30,35,45"},${tt()*.16})`,D.fillRect(it,pt,3,2)},[4,2]),W=Ye({map:T,roughness:1,envMapIntensity:.4}),P=new we;P.position.set(1,0,-16.4),i.add(P),p.push(P),s(15,2.2,6,W,0,1.9,0,{p:P,r:.4}),s(15,5,1.9,W,0,4.6,-2.2,{p:P,r:.7});for(let D of[-1,1])s(1.9,3.9,6.2,W,D*7.4,2.7,0,{p:P,r:.7}),s(6.3,1.5,4.9,W,D*3.2,3.5,.5,{p:P,r:.55});s(3,3,1.1,Ye({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:P,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,dt,4.4,5.2,-.6,{p:P,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let U=Ye({color:11104575,roughness:.6}),ct=new we;ct.position.set(-24.3,0,6),ct.rotation.y=Math.PI/2,i.add(ct),v.push(ct);for(let D of[.3,4,7.7,11.4])s(11,.35,3,U,0,D,0,{p:ct});for(let D of[-5.4,5.4])s(.35,11.4,3,U,D,5.7,0,{p:ct});{let D=jn(4),Q=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let V of[.5,4.2,7.9]){let tt=-5;for(;tt<3.3;)if(D()<.7){let it=.35+D()*.45,pt=2+D()*1;s(it,pt,2,Ye({color:Q[D()*7|0],roughness:.8}),tt+it/2,V+pt/2,.1,{p:ct}),tt+=it+.04}else s(1.6,1.5,1.6,Ye({color:Q[D()*7|0],roughness:.7}),tt+1.6/2+.2,V+.75,0,{p:ct,r:.12}),tt+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let D=new we;D.position.set(-22,0,16.2),i.add(D),n(new ke(1.7,1.3,2.8,28),Ye({color:15789026,roughness:.5}),0,1.4,0,{p:D}),n(new ke(1.55,1.55,.1,24),Ye({color:3811870,roughness:1}),0,2.72,0,{p:D});let Q=Ye({color:4158272,roughness:.5,side:Ce}),V=jn(9);for(let tt=0;tt<26;tt++){let it=new Ge(1.5,7+V()*4,4,12),pt=it.attributes.position,mt=it.parameters.height,Ct=.5+V()*1.1;for(let Nt=0;Nt<pt.count;Nt++){let Ht=pt.getY(Nt)/mt+.5,ne=pt.getX(Nt);pt.setXYZ(Nt,ne*Math.sin(Math.PI*Math.min(1,Ht*.93+.05))**.7,Ht*mt*Math.cos(Ct*Ht*.8),Ht*Ht*mt*.5*Ct+Math.abs(ne)*.25)}it.computeVertexNormals();let H=n(it,Q,0,2.6,0,{p:D});H.rotation.y=tt*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let ht=(D,Q,V,tt)=>{let it=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(mt=>new Lt(...mt)),pt=n(new nr(it,48),new gn({color:V,roughness:.25,clearcoat:.8,side:Ce}),D,.05,Q);return a(D,Q,4.6,4.6,.9),t.push({x:D,z:Q,r:1.05,h:1}),pt};ht(20.6,7.2,15311022),ht(20.6,11.4,6277055);let Et=n(new Ni(1.24,40),new gn({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});Et.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:Et,level:1},e.food={x:20.6,z:7.2,level:.55},X(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let Wt=new $n(new $e(.13,7,5),Ye({color:10116910,roughness:.9}),260);Wt.castShadow=Wt.receiveShadow=!0,Wt.frustumCulled=!1,i.add(Wt),e.kib=Wt,e.frames=[-5.5,1,7.5].map((D,Q)=>{p.push(s(5,6,.3,Q===1?Ye({color:5753795,roughness:.5}):f,D,14.5,-19.8,{cast:!1}));let V=n(new Ge(4.2,5.2),new Yn({color:16777215}),D,14.5,-19.62,{cast:!1});return p.push(V),V});let gt=(D,Q,V,tt,it,pt={})=>{Q.traverse(Ct=>{Ct.isMesh&&(Ct.castShadow=Ct.receiveShadow=!0)}),Q.position.set(V,pt.y0??it,tt),i.add(Q);let mt={name:D,o:Q,x:V,z:tt,y:pt.y0??it,r:it,vx:0,vz:0,vy:0,held:!1,sh:a(V,tt,it*3.2,it*3.2,.75,.17),...pt};return e.items.push(mt),mt},Tt=oi(256,128,(D,Q,V)=>{D.fillStyle="#d9e24a",D.fillRect(0,0,Q,V);let tt=jn(2);for(let it=0;it<9e3;it++){D.strokeStyle=`rgba(${tt()<.5?"255,255,190":"120,130,20"},.3)`,D.beginPath();let pt=tt()*Q,mt=tt()*V;D.moveTo(pt,mt),D.lineTo(pt+tt()*4-2,mt+tt()*4-2),D.stroke()}D.strokeStyle="#fbfbf2",D.lineWidth=5,D.beginPath();for(let it=0;it<=Q;it++)D.lineTo(it,V/2+Math.sin(it/Q*Math.PI*4)*30);D.stroke()});gt("\u6CE2\u6CE2",new qt(new $e(.55,32,22),Ye({map:Tt,roughness:1})),4,6,.55,{roll:!0});{let D=new we,Q=Ye({color:15040402,roughness:.75}),V=new Fi;V.moveTo(0,-1.25),V.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),V.bezierCurveTo(.66,.7,.5,1.3,0,1.3),V.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),V.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let tt=new qt(new $a(V,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),Q);tt.rotation.x=-Math.PI/2,D.add(tt);let it=new qt(new Cs(.52,.11,10,26,Math.PI),Ye({color:16117486,roughness:.7}));it.scale.set(1,.9,2.6),it.position.set(0,.12,-.35),D.add(it),D.rotation.y=.7,gt("\u62D6\u978B",D,-8,11,.5,{y0:.08})}{let D=new we,Q=Ye({color:15787212,roughness:.7}),V=new qt(new Di(.17,1.1,8,16),Q);V.rotation.z=Math.PI/2,D.add(V);for(let tt of[-.65,.65])for(let it of[-.15,.15]){let pt=new qt(new $e(.23,16,12),Q);pt.position.set(tt,0,it),D.add(pt)}gt("\u9AA8\u982D",D,10,13,.24)}{let D=new we,Q=[5753795,15986662,15044518];for(let V=0;V<3;V++){let tt=[];for(let it=0;it<=40;it++){let pt=it/40,mt=pt*22+V*2.09;tt.push(new q((pt-.5)*2.4,.12*Math.cos(mt),.12*Math.sin(mt)))}D.add(new qt(new Zi(new Ui(tt),90,.105,7),Ye({color:Q[V],roughness:1})))}for(let V of[-.9,.9]){let tt=new qt(new $e(.3,14,12),Ye({color:15986662,roughness:1}));tt.position.x=V,D.add(tt)}D.rotation.y=-.5,gt("\u7E69\u7D50",D,-3,1,.28,{y0:.42})}{let D=new we,Q=new qt(new ke(.85,.72,1.5,26,1,!0),Ye({color:16118508,roughness:.3,side:Ce}));D.add(Q);let V=new qt(new Ni(.72,26),Q.material);V.rotation.x=Math.PI/2,V.position.y=-.75,D.add(V);let tt=new qt(new Di(.17,2,6,12),Q.material);tt.rotation.z=Math.PI/2,tt.position.set(1.9,.4,0),D.add(tt),D.traverse(it=>{it.isMesh&&(it.castShadow=!0)}),D.visible=!1,i.add(D),e.scoop=D}return e}var oi,Ye,od,Bs,Mm=ti(()=>{ms();ad();rd();Fs();oi=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t,jn(i+t+5));let r=new fi(s);return r.colorSpace=hn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=di,r.repeat.set(n[0],n[1])),r},Ye=i=>new an(i),od=i=>(i.colorSpace=ai,i),Bs={x:26,z:20}});function Sm(i){let t={x:999,z:999},e=new $n(new Ue,pe({}),1);e.count=0,e.visible=!1;let n={root:i,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new we,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,d,f={})=>{let x=new qt(l,c);return x.position.set(h,u,d),x.castShadow=f.cast!==!1,x.receiveShadow=!0,f.ry&&(x.rotation.y=f.ry),(f.p||i).add(x),x},r=(l,c,h,u,d,f,x,y={})=>s(y.r?new gs(l,c,h,4,y.r):new Cn(l,c,h),u,d,f,x,y),a=Dn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:n,add:s,box:r,blob:(l,c,h,u,d=.6,f=.02)=>{let x=new qt(new Ge(h,u),new Yn({map:a,transparent:!0,opacity:d,depthWrite:!1,color:1182728}));return x.rotation.x=-Math.PI/2,x.position.set(l,f,c),x.renderOrder=1,i.add(x),x}}}function bm(i){let{W:t,add:e,box:n,blob:s}=Sm(i),r=-8.5,a=jn(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=()=>0,t.floor=r,t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=Dn(512,512,(P,O,R,U)=>{for(let ct=0;ct<4;ct++)for(let ht=0;ht<4;ht++){let Et=ct+ht&1;P.fillStyle=Et?"#d9ded9":"#8fb7b1",P.fillRect(ct*128,ht*128,128,128);for(let Wt=0;Wt<160;Wt++)P.fillStyle=`rgba(${U()<.5?"255,255,255":"60,80,80"},.05)`,P.fillRect(ct*128+U()*124,ht*128+U()*124,4,3)}P.fillStyle="rgba(60,75,72,.5)";for(let ct=0;ct<4;ct++)P.fillRect(ct*128,0,2,R),P.fillRect(0,ct*128,O,2)},[4,3.2]),l=e(new Ge(38,30),pe({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=Dn(512,512,(P,O,R,U)=>{P.fillStyle="#c4cdca",P.fillRect(0,0,O,R);for(let ct=0;ct<8;ct++)for(let ht=-1;ht<5;ht++){let Et=92+U()*3;P.fillStyle=`hsl(165,${9+U()*4}%,${Et}%)`,P.fillRect(ht*128+(ct&1?64:0)+2,ct*64+2,124,60),P.fillStyle="rgba(255,255,255,.5)",P.fillRect(ht*128+(ct&1?64:0)+5,ct*64+5,118,3)}},[5,3]),h=pe({map:c,roughness:.22,envMapIntensity:.6}),u=pe({color:15983580,roughness:.95}),d=pe({color:16184300,roughness:.5}),f=24,x=[[],[],[],[]],y=(P,O,R,U,ct)=>{let ht=new we;ht.position.set(O,r,R),ht.rotation.y=U,i.add(ht),x[ct].push(ht);let Et=e(new Ge(P,13),h,0,6.5,0,{p:ht,cast:!1}),Wt=e(new Ge(P,f-13),u,0,13+(f-13)/2,0,{p:ht,cast:!1});return n(P,.35,.4,d,0,13,.15,{p:ht,cast:!1}),n(P,1,.3,d,0,.5,.12,{p:ht,cast:!1}),ht},p=y(38,0,-15,0,0),m=y(30,19,0,-Math.PI/2,1),v=y(38,0,15,Math.PI,2),A=y(30,-19,0,Math.PI/2,3),M=e(new Ge(38,30),pe({color:16316144,roughness:1}),0,r+f,0,{cast:!1});M.rotation.x=Math.PI/2,t.cut=P=>{let O=(R,U)=>x[R].forEach(ct=>ct.visible=U);O(0,P.z>-14.8),O(1,P.x<18.8),O(2,P.z<14.8),O(3,P.x>-18.8),M.visible=P.y<r+f-.2};let C=Dn(256,256,(P,O,R)=>{let U=P.createLinearGradient(0,0,0,R);U.addColorStop(0,"#cfe9f6"),U.addColorStop(.7,"#f6faf6"),U.addColorStop(1,"#cfe0c4"),P.fillStyle=U,P.fillRect(0,0,O,R)});e(new Ge(13,11),new Yn({map:C,color:new ie(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[P,O,R,U]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])n(R,U,.5,d,P,O,.2,{p:m,cast:!1});let E=Dn(256,256,(P,O,R)=>{let U=P.createLinearGradient(0,0,O,R);U.addColorStop(0,"#dfeceb"),U.addColorStop(.45,"#b9cfcd"),U.addColorStop(.5,"#eef6f5"),U.addColorStop(1,"#a9c2c0"),P.fillStyle=U,P.fillRect(0,0,O,R)});n(10.6,9.6,.4,pe({color:15047334,roughness:.5}),-9,14.2,.2,{p,r:.15,cast:!1}),e(new Ge(9.8,8.8),pe({map:E,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p,cast:!1});let g=pe({color:13146726,roughness:.6}),_=[15047334,7588033,15784360,16118250,10469274,13215695],I=[16118250,9424327,15775680];for(let P of[11.2,15.4]){n(15,.4,2.6,g,8.6,P,1.4,{p});let O=1.8;for(;O<15.2;)if(a()<.36&&O<13){let R=pe({color:I[a()*3|0],roughness:1});for(let U=0;U<3;U++){let ct=e(new ke(.62,.62,2,20),R,O+.7+(U===2?.65:U*1.3),P+.82+(U===2?1.1:0),1.4,{p});ct.rotation.x=Math.PI/2}O+=2.9}else{let R=1.5+a()*1.1,U=.38+a()*.14,ct=_[a()*6|0];e(new ke(U,U,R,18),pe({color:ct,roughness:.35}),O+U,P+.2+R/2,1.4,{p}),e(new ke(U*.4,U*.5,.42,12),d,O+U,P+.4+R,1.4,{p}),e(new ke(U*1.01,U*1.01,R*.45,18),d,O+U,P+.2+R*.48,1.4,{p}),O+=U*2+.35}}n(16,6.4,4.4,pe({color:9356735,roughness:.6}),8.4,3.2,2.4,{p,r:.12}),n(16.5,.45,4.8,d,8.4,6.6,2.5,{p,r:.1});for(let P=0;P<4;P++)n(3.6,5.2,.12,pe({color:10671053,roughness:.55}),2.4+P*4,3.1,4.65,{p,r:.05}),n(1,.14,.2,g,2.4+P*4,5.1,4.8,{p});let S=Dn(256,256,P=>{P.fillStyle="#fbf6ee",P.fillRect(0,0,256,256),P.fillStyle="#d8808f",P.beginPath(),P.ellipse(128,158,46,38,0,0,7),P.fill();for(let[O,R]of[[66,108],[104,74],[152,74],[190,108]])P.beginPath(),P.ellipse(O,R,19,26,(O-128)*.006,0,7),P.fill()});for(let[P,O]of[[-6,A],[6,A],[0,v]])n(5,5,.3,g,P,15.5,.15,{p:O,cast:!1}),e(new Ge(4.3,4.3),pe({map:S,roughness:.9}),P,15.5,.32,{p:O,cast:!1});let F=pe({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),X=Dn(256,256,(P,O,R)=>{P.fillStyle="#34383a",P.fillRect(0,0,O,R);for(let U=0;U<16;U++)for(let ct=0;ct<16;ct++)P.fillStyle=U+ct&1?"#3f4446":"#2c3032",P.beginPath(),P.arc(U*16+8,ct*16+8,5,0,7),P.fill()},[7,5]);n(9.7,.5,6.9,F,0,-.36,0,{r:.18}),n(9.4,.16,6.6,pe({map:X,bumpMap:X,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new ke(.7,.85,7,24),F,0,-4.2,0),e(new ke(3.2,3.5,.5,40),pe({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new ke(.13,.13,8.4,14),F,-4.35,4,-2.9);{let P=e(new ke(.11,.11,3,14),F,-2.95,8.15,-2.9);P.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let k=new we;k.position.set(9.5,r,-3.5),k.rotation.y=-.35,i.add(k);for(let P of[2.2,5,7.6])n(4.6,.2,3.2,d,0,P,0,{p:k,r:.08});for(let P of[-2.1,2.1])for(let O of[-1.4,1.4])e(new ke(.09,.09,7.4,10),F,P,3.9,O,{p:k});for(let P=0;P<5;P++)e(new ke(.32,.32,1.4,16),pe({color:_[P],roughness:.35}),-1.7+P*.85,8.4,-.7,{p:k});n(1.8,.12,.5,pe({color:15047334,roughness:.5}),-.6,7.8,.8,{p:k,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let Z=Dn(64,64,(P,O,R,U)=>{P.lineCap="round";for(let ct=0;ct<34;ct++){let ht=170+U()*85|0;P.strokeStyle=`rgb(${ht},${ht},${ht})`,P.lineWidth=1.5+U();let Et=16+U()*32,Wt=(U()-.5)*26;P.beginPath(),P.moveTo(6+U()*10,Et),P.quadraticCurveTo(32,Et+Wt,48+U()*12,Et+Wt*.3),P.stroke()}}),$=700,et=new $n(new Ge(.27,.27),pe({map:Z,alphaTest:.4,side:Ce,roughness:1}),$);et.frustumCulled=!1,et.receiveShadow=!0,et.count=$;let j=Array.from({length:$},()=>null),rt=new xe,at=new Ln,dt=new zn,bt=new xe().makeScale(0,0,0),_t=new ie;for(let P=0;P<$;P++)et.setMatrixAt(P,bt),et.setColorAt(P,_t);i.add(et);let It=0;t.shed=(P,O,R)=>{let U=It++%$;j[U]={p:P.clone(),v:xs(O.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,O.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},et.setColorAt(U,_t.setRGB(R[0]*.62,R[1]*.6,R[2]*.57)),et.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let P=0;P<$;P++)j[P]=null,et.setMatrixAt(P,bt);et.instanceMatrix.needsUpdate=!0},t.litter=()=>j.reduce((P,O)=>P+(O?1:0),0),t.update=P=>{let O=!1;for(let R=0;R<$;R++){let U=j[R];if(!U||!U.on)continue;O=!0,U.v.y-=16*P,U.v.multiplyScalar(Math.exp(-2.6*P)),U.p.addScaledVector(U.v,P),U.a+=P*4,U.b+=P*3;let ct=Math.abs(U.p.x)<t.table.x&&Math.abs(U.p.z)<t.table.z&&U.p.y>-.4?.035:r+.04;U.p.y<ct&&(U.p.y=ct+R%9*.004,U.a=-Math.PI/2,U.on=!1),rt.compose(U.p,at.setFromEuler(dt.set(U.a,U.on?U.b:0,U.b)),xs(U.s,U.s,U.s)),et.setMatrixAt(R,rt)}O&&(et.instanceMatrix.needsUpdate=!0)};let T={},W=()=>{let P=new we;return P.visible=!1,i.add(P),P};{let P=W();for(let O of[1,-1]){let R=new we,U=new qt(new Rs(.075,1.5,4),F);U.scale.z=.4,U.position.y=-.1,U.rotation.x=Math.PI,R.add(U);let ct=new qt(new ke(.05,.05,.9,8),F);ct.position.set(O*.12,1,0),ct.rotation.z=-O*.25,R.add(ct);let ht=new qt(new Cs(.24,.06,10,24),pe({color:15044512,roughness:.4}));ht.position.set(O*.34,1.62,0),R.add(ht),P.add(R),P["h"+O]=R}T.cut=P}for(let[P,O]of[["clip",5750197],["shave",15044512]]){let R=W(),U=new qt(new gs(.62,2.1,.5,5,.2),pe({color:O,roughness:.35}));U.position.y=1.35,R.add(U);let ct=new qt(new gs(.7,.34,.34,3,.06),F);ct.position.y=.24,R.add(ct);for(let Et=0;Et<9;Et++){let Wt=new qt(new Cn(.035,.2,.1),F);Wt.position.set(-.28+Et*.07,.05,0),R.add(Wt)}let ht=new qt(new Cn(.16,.4,.06),d);ht.position.set(0,1.6,.25),R.add(ht),T[P]=R}{let P=W(),O=pe({color:13146726,roughness:.5}),R=new qt(new gs(1.1,.18,.6,4,.08),O);R.position.y=.32,P.add(R);let U=new qt(new Di(.12,1.3,6,12),O);U.position.set(1.2,.36,0),U.rotation.z=Math.PI/2,P.add(U);let ct=new ke(.012,.012,.26,5);for(let ht=0;ht<9;ht++)for(let Et=0;Et<4;Et++){let Wt=new qt(ct,F);Wt.position.set(-.44+ht*.11,.12,-.2+Et*.13),P.add(Wt)}T.grow=P}for(let P in T)T[P].traverse(O=>{O.isMesh&&(O.castShadow=!0)});return t.tools=T,t}function Em(i){let{W:t,add:e,box:n,blob:s}=Sm(i),r=jn(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=T=>.26*oe((T-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=Dn(1024,512,(T,W,P,O)=>{let R=T.createLinearGradient(0,0,0,P);R.addColorStop(0,"#5f9fd0"),R.addColorStop(.32,"#9cc8e4"),R.addColorStop(.49,"#dcebf0"),R.addColorStop(1,"#dcebf0"),T.fillStyle=R,T.fillRect(0,0,W,P);for(let U=0;U<26;U++){let ct=O()*W,ht=P*(.14+O()*.28),Et=30+O()*70;for(let Wt=0;Wt<26;Wt++){let gt=ct+(O()-.5)*Et*3,Tt=ht+(O()-.6)*Et*.5,D=Et*(.15+O()*.4),Q=T.createRadialGradient(gt,Tt,0,gt,Tt,D);Q.addColorStop(0,"rgba(255,255,255,.16)"),Q.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=Q;for(let V of[-W,0,W])T.save(),T.translate(V,0),T.fillRect(gt-D,Tt-D,D*2,D*2),T.restore()}}}),o=new qt(new $e(420,40,24),new Yn({map:a,side:xn,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,i.add(o),t.sky=o;let l=Dn(512,512,(T,W,P,O)=>{T.fillStyle="#808080",T.fillRect(0,0,W,P);for(let R=0;R<1500;R++){let U=O()*W,ct=O()*P,ht=12+O()*40,Et=O()<.5?255:0;T.strokeStyle=`rgba(${Et},${Et},${Et},.10)`,T.lineWidth=1+O()*3;for(let Wt of[-W,0,W])T.beginPath(),T.moveTo(U+Wt,ct),T.quadraticCurveTo(U+Wt+ht/2,ct-3-O()*4,U+Wt+ht,ct),T.stroke()}},[46,46],!0),c=e(new Ge(700,900),pe({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[T,W,P,O,R]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let U=new $e(1,40,18,0,wo,0,Math.PI/2),ct=U.attributes.position;for(let Et=0;Et<ct.count;Et++){let Wt=ct.getX(Et),gt=ct.getZ(Et),Tt=ct.getY(Et);ct.setY(Et,Tt*(.55+.75*Qi(Wt*2.6+T,3,gt*2.6)))}U.computeVertexNormals(),e(U,pe({color:R,roughness:1,envMapIntensity:.3}),T,-17,W,{cast:!1}).scale.set(P*.55,O,P)}let h=T=>(W,P,O,R)=>{W.fillStyle=T?"#777":"#77797c",W.fillRect(0,0,P,O);for(let U=0;U<60;U++){let ct=R()*P,ht=R()*O,Et=40+R()*120,Wt=W.createRadialGradient(ct,ht,0,ct,ht,Et);Wt.addColorStop(0,R()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),Wt.addColorStop(1,"rgba(0,0,0,0)"),W.fillStyle=Wt;for(let gt of[-P,0,P])for(let Tt of[-O,0,O])W.save(),W.translate(gt,Tt),W.fillRect(ct-Et,ht-Et,Et*2,Et*2),W.restore()}for(let U=0;U<52e3;U++){let ct=T?R()*255|0:40+R()*150|0;W.fillStyle=`rgba(${ct},${ct},${ct+3},${T?.5:.42})`;let ht=1+R()*2.2;W.fillRect(R()*P,R()*O,ht,ht)}},u=e(new Ge(16,280),pe({map:Dn(1024,1024,h(!1),[1.6,28]),bumpMap:Dn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let d=pe({color:13214268,roughness:.9});for(let T of[-6.9,-6.5,6.9,6.5]){let W=e(new Ge(.16,280),d,T,.012,0,{cast:!1});W.rotation.x=-Math.PI/2}let f=new Yn({color:2763565,transparent:!0,opacity:.5});for(let T=0;T<9;T++){let W=[],P=-6+r()*12,O=-55+T*13;for(let U=0;U<9;U++)W.push(xs(P,.013,O)),P+=(r()-.5)*1.5,O+=r()*1.3;let R=new qt(new Zi(new Ui(W),40,.022,3),f);R.scale.y=.1,R.position.y=.012,i.add(R)}let x=Dn(256,256,(T,W,P,O)=>{T.fillStyle="#b5b3ab",T.fillRect(0,0,W,P);for(let R=0;R<9e3;R++){let U=90+O()*150|0;T.fillStyle=`rgba(${U},${U},${U-6},.16)`,T.fillRect(O()*W,O()*P,2,2)}for(let R=0;R<14;R++)T.fillStyle="rgba(60,66,52,.07)",T.fillRect(O()*W,0,6+O()*20,P)},[40,1]),y=pe({map:x,roughness:.95});n(.5,.3,280,y,7.95,.13,0),n(2,.3,280,y,-9.6,.13,0);let p=Dn(512,512,(T,W,P,O)=>{T.fillStyle="#5f7a3c",T.fillRect(0,0,W,P);for(let R=0;R<14e3;R++){let U=O()*W,ct=O()*P,ht=5+O()*12,Et=O()*7;T.strokeStyle=`hsla(${70+O()*34},${28+O()*28}%,${20+O()*32}%,.55)`,T.lineWidth=1+O(),T.beginPath(),T.moveTo(U,ct),T.lineTo(U+Math.cos(Et)*ht,ct+Math.sin(Et)*ht),T.stroke()}},[2,56]),m=pe({map:p,roughness:1,envMapIntensity:.3}),v=e(new Ge(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let A=Dn(512,256,(T,W,P,O)=>{T.fillStyle="#6d6a62",T.fillRect(0,0,W,P);for(let R=0;R<5;R++){let U=-O()*50;for(;U<W;){let ct=44+O()*56,ht=52+O()*20;T.fillStyle=`hsl(${36+O()*18},${6+O()*7}%,${ht}%)`,T.beginPath(),T.roundRect(U+2,R*51+2,ct-4,47,9),T.fill(),T.fillStyle="rgba(255,255,255,.10)",T.fillRect(U+6,R*51+5,ct-12,4),U+=ct}}for(let R=0;R<5e3;R++)T.fillStyle=`rgba(${O()<.5?"40,44,34":"230,228,215"},.10)`,T.fillRect(O()*W,O()*P,3,3)},[28,1]);n(.9,2.7,280,pe({map:A,bumpMap:A,bumpScale:3,roughness:1}),14.4,1.5,0);{let T=new Ge(80,280,40,90),W=T.attributes.position;for(let R=0;R<W.count;R++){let U=W.getX(R)+40,ct=W.getY(R);W.setZ(R,Math.pow(U,.92)*.62+(Qi(U*.09,1,ct*.06)-.5)*9*oe(U/10)+(Qi(U*.4,5,ct*.4)-.5)*1.4)}T.computeVertexNormals();let P=p.clone();P.repeat.set(12,42);let O=e(T,pe({map:P,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});O.rotation.x=-Math.PI/2}{let T=e(new Ge(26,280),m,-21,-7.6,0,{cast:!1});T.rotation.set(-Math.PI/2,-.68,0,"YXZ"),T.rotation.order="ZYX",T.rotation.set(-Math.PI/2,-.68,0)}{let W=new $n(new Cn(.26,2.5,.42),pe({roughness:.7}),290),P=new xe,O=new ie;for(let U=0;U<290;U++)P.makeTranslation(-10,1.5,-138+U*.95),W.setMatrixAt(U,P),W.setColorAt(U,O.setHex(U&1?2500650:15855592));W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,i.add(W);let R=pe({color:15329247,roughness:.75});n(.42,.34,280,R,-10,2.85,0),n(.34,.22,280,R,-10,.55,0)}let M=Dn(256,256,(T,W,P,O)=>{for(let R=0;R<105;R++){let U=O()*7,ct=Math.sqrt(O())*96,ht=128+Math.cos(U)*ct,Et=128+Math.sin(U)*ct;T.save(),T.translate(ht,Et),T.rotate(O()*7),T.fillStyle=`hsl(${78+O()*34},${30+O()*26}%,${20+O()*32}%)`,T.beginPath(),T.moveTo(-17,0),T.quadraticCurveTo(0,-10,17,0),T.quadraticCurveTo(0,10,-17,0),T.fill(),T.strokeStyle="rgba(225,235,180,.35)",T.lineWidth=1,T.beginPath(),T.moveTo(-15,0),T.lineTo(15,0),T.stroke(),T.restore()}}),C=[],E=[],g=(T,W,P,O)=>{let R=T>14?3+(T-14.8)*.55:.26,U=e(new ke(.22*O,.42*O,P,10),pe({color:6968386,roughness:1}),T,R+P/2,W);U.rotation.z=(r()-.5)*.1;for(let ct=0;ct<4;ct++)C.push([T+(r()-.5)*3.4*O,R+P+(r()-.2)*2*O,W+(r()-.5)*3.4*O,2.7*O,2.1*O,2.7*O,64]);T<14&&(t.col.push({x:T,z:W,r:.5*O,h:R+P}),t.sniff.push({x:T,z:W,r:.5*O,n:"\u5927\u6A39"}),s(T,W,5*O,5*O,.5,.29))};g(11.6,-30,7,1.1),g(11.4,2.5,6.5,1),g(11.8,44,7.4,1.15);for(let T=0;T<20;T++)g(20+r()*26,-120+T*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let T=-134;T<136;T+=5.2)C.push([15.8+r()*2,3.4+r()*.8,T+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let T=-130;T<130;T+=7.5)C.push([-13.6-r()*2,-1.7,T+r()*3,2.2,1.5+r()*.6,3,30]);for(let T of[1,-1])for(let W=0;W<7;W++)C.push([-7+W*3.1,1.3,T*(66+r()*2),2.4,2.2+r(),2,40]);{let T=C.reduce((U,ct)=>U+ct[6],0),W=new $n(new Ge(2,2),pe({map:M,alphaTest:.45,side:Ce,roughness:.9,envMapIntensity:.35}),T),P=new on,O=new ie,R=0;for(let[U,ct,ht,Et,Wt,gt,Tt]of C)for(let D=0;D<Tt;D++){let Q=r()*2-1,V=r()*wo,tt=Math.sqrt(1-Q*Q),it=xs(tt*Math.cos(V),Q,tt*Math.sin(V)),pt=.72+.3*r();P.position.set(U+it.x*Et*pt,ct+it.y*Wt*pt,ht+it.z*gt*pt),P.lookAt(P.position.x+it.x+(r()-.5)*.9,P.position.y+it.y+.35+(r()-.5)*.9,P.position.z+it.z+(r()-.5)*.9),P.rotateZ(r()*7),P.scale.setScalar(.75+r()*.55),P.updateMatrix(),W.setMatrixAt(R,P.matrix);let mt=.62+.38*(Q*.5+.5)+r()*.16;W.setColorAt(R++,O.setRGB(mt*(.94+r()*.14),mt,mt*.9))}W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,i.add(W)}{let T=new Ue;T.setAttribute("position",new fe([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),T.setAttribute("normal",new fe([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),T.setIndex([0,1,2,1,3,2,2,3,4]);let W=7e3,P=new $n(T,pe({side:Ce,roughness:.9,envMapIntensity:.3}),W),O=new on,R=new ie;for(let U=0;U<W;U++){let ct=U%7===0;O.position.set(ct?-10.75-r()*.9:8.35+r()*5.5,ct?-.15:.24,-62+r()*124),O.rotation.set(0,r()*7,(r()-.5)*.4),O.scale.set(1,.28+r()*r()*.75,1),O.updateMatrix(),P.setMatrixAt(U,O.matrix),R.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),P.setColorAt(U,R)}P.receiveShadow=!0,P.frustumCulled=!1,i.add(P)}{let T=new Ni(.16,6);T.scale(1,.55,1);let W=new $n(T,pe({side:Ce,roughness:1}),240),P=new on,O=new ie;for(let R=0;R<240;R++)P.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),P.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),P.scale.setScalar(.6+r()*.9),P.updateMatrix(),W.setMatrixAt(R,P.matrix),W.setColorAt(R,O.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,i.add(W)}let _=pe({color:10134438,roughness:.45,metalness:.6});for(let T of[-46,-22,16,34,52]){e(new ke(.16,.24,17,14),_,8.9,8.6,T);let W=e(new ke(.1,.12,3.6,10),_,7.3,17,T);W.rotation.z=Math.PI/2-.12,n(1.3,.22,.5,pe({color:15263970,roughness:.4}),5.4,17.2,T,{r:.08}),e(new ke(.42,.46,1.5,14),_,8.9,1,T),t.col.push({x:8.9,z:T,r:.5,h:17}),t.sniff.push({x:8.9,z:T,r:.5,n:"\u71C8\u67F1"}),s(8.9,T,2.4,2.4,.6,.29)}{let T=pe({color:12069162,roughness:.45}),W=new we;W.position.set(9,.26,-10),i.add(W),e(new ke(.55,.62,1.9,20),T,0,.95,0,{p:W}),e(new $e(.56,20,12,0,wo,0,Math.PI/2),T,0,1.9,0,{p:W}),e(new ke(.75,.75,.2,20),T,0,.1,0,{p:W});for(let P of[-1,1]){let O=e(new ke(.24,.24,.4,14),T,P*.65,1.35,0,{p:W});O.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let T=pe({color:9396024,roughness:.7}),W=pe({color:3488059,roughness:.5,metalness:.4}),P=new we;P.position.set(11.4,.26,-19),P.rotation.y=-Math.PI/2,i.add(P);for(let O=0;O<4;O++)n(6.4,.16,.46,T,0,1.75,-.75+O*.54,{p:P,r:.04});for(let O=0;O<3;O++){let R=n(6.4,.46,.14,T,0,2.35+O*.58,-1.05-O*.12,{p:P,r:.04});R.rotation.x=-.2}for(let O of[-2.7,2.7])n(.2,1.7,.2,W,O,.85,.8,{p:P}),n(.2,3.6,.2,W,O,1.8,-1.05,{p:P}).rotation.x=-.1,n(.2,.16,2,W,O,1.62,-.1,{p:P});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let T of[1,-1])for(let W=0;W<5;W++){let P=pe({color:W&1?15789798:14246188,roughness:.6});n(3,2.4,1,P,-6.4+W*3.2,1.2,T*58.5,{r:.25})}{let T=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(P=>new Lt(...P));e(new nr(T,40),new gn({color:15044512,roughness:.3,clearcoat:.6,side:Ce}),4.8,.02,10);let W=e(new Ni(1.24,36),new gn({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});W.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[T,W,P]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let O=new Fi,R=r()*9;for(let ct=0;ct<=40;ct++){let ht=ct/40*wo,Et=P*(1+.16*Math.sin(ht*3+R)+.1*Math.sin(ht*5+R*2));ct?O.lineTo(Math.cos(ht)*Et*1.25,Math.sin(ht)*Et):O.moveTo(Math.cos(ht)*Et*1.25,Math.sin(ht)*Et)}let U=e(new ir(O,24),new gn({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),T,.016,W,{cast:!1});U.rotation.x=-Math.PI/2,t.puddles.push({x:T,z:W,r:P*1.05})}let I=pe({color:6112048,roughness:1});for(let[T,W]of[[10.9,-39],[10.6,25],[11,10]]){let P=new $e(1,26,12,0,wo,0,Math.PI/2),O=P.attributes.position;for(let U=0;U<O.count;U++){let ct=.8+.4*Qi(O.getX(U)*4+T,O.getY(U)*4,O.getZ(U)*4+W);O.setXYZ(U,O.getX(U)*ct,O.getY(U)*ct,O.getZ(U)*ct)}P.computeVertexNormals();let R=e(P,I,T,.24,W);R.scale.set(1.15,.34,1.15),t.mounds.push({x:T,z:W,o:R,done:!1})}let S=(T,W,P,O,R,U={})=>{W.traverse(ct=>{ct.isMesh&&(ct.castShadow=ct.receiveShadow=!0)}),i.add(W),t.items.push({name:T,o:W,x:P,z:O,y:U.y0??R,r:R,vx:0,vz:0,vy:0,held:!1,sh:s(P,O,R*3.2,R*3.2,.7,.03),...U})},F=Dn(256,128,(T,W,P,O)=>{T.fillStyle="#d9e24a",T.fillRect(0,0,W,P);for(let R=0;R<9e3;R++){T.strokeStyle=`rgba(${O()<.5?"255,255,190":"120,130,20"},.3)`,T.beginPath();let U=O()*W,ct=O()*P;T.moveTo(U,ct),T.lineTo(U+O()*4-2,ct+O()*4-2),T.stroke()}T.strokeStyle="#fbfbf2",T.lineWidth=5,T.beginPath();for(let R=0;R<=W;R++)T.lineTo(R,P/2+Math.sin(R/W*Math.PI*4)*30);T.stroke()});S("\u6CE2\u6CE2",new qt(new $e(.55,30,20),pe({map:F,roughness:1})),2.5,-3,.55,{roll:!0});{let T=new we,W=pe({color:8018750,roughness:1}),P=new qt(new Zi(new Ui([xs(-1.5,0,0),xs(-.5,.08,.1),xs(.5,-.02,-.05),xs(1.5,.1,.12)]),24,.11,7),W);T.add(P);let O=new qt(new ke(.04,.07,.7,6),W);O.position.set(.6,.22,.2),O.rotation.set(.7,0,-.5),T.add(O),S("\u6A39\u679D",T,-5.2,-24,.3,{y0:.12})}let X=pe({color:8226708,roughness:.75}),k=new gn({color:4942438,roughness:.4,sheen:1,sheenColor:new ie(.4,.2,.5)}),Z=pe({color:10134704,roughness:.8,side:Ce}),$=pe({color:3883080,roughness:.8,side:Ce}),et=pe({color:13068378,roughness:.7}),j=pe({color:14186794,roughness:.3}),rt=new Fi;rt.moveTo(0,.3),rt.quadraticCurveTo(.6,.42,1.25,.05),rt.quadraticCurveTo(.9,-.2,.5,-.34),rt.quadraticCurveTo(.2,-.4,0,-.36);let at=new ir(rt,10);at.rotateX(-Math.PI/2);let dt=[],bt=(T,W,P)=>{let O=new we,R=new qt(new $e(.42,20,14),X);R.scale.set(.78,.82,1.35),R.position.y=.62,R.rotation.x=-.18,O.add(R);let U=new we;U.position.set(0,.86,.42);let ct=new qt(new Di(.17,.26,6,12),k);ct.position.y=.1,ct.rotation.x=.25,U.add(ct);let ht=new qt(new $e(.17,16,12),X);ht.position.set(0,.38,.08),U.add(ht);let Et=new qt(new Rs(.045,.2,8),$);Et.rotation.x=Math.PI/2,Et.position.set(0,.36,.31),U.add(Et);for(let Tt of[1,-1]){let D=new qt(new $e(.03,8,6),j);D.position.set(Tt*.14,.41,.15),U.add(D)}O.add(U);let Wt=new qt(new Cn(.4,.05,.62),$);Wt.position.set(0,.55,-.72),Wt.rotation.x=.12,O.add(Wt);let gt=[];for(let Tt of[1,-1]){let D=new we;D.position.set(Tt*.26,.78,.05);let Q=new qt(at,Z);Q.scale.x=Tt,D.add(Q),O.add(D),gt.push(D);let V=new qt(new $e(.36,14,10),Z);V.scale.set(.28,.62,1.25),V.position.set(Tt*.29,.66,-.08),O.add(V),(gt.fold||(gt.fold=[])).push(V);let tt=new qt(new ke(.03,.03,.34,6),et);tt.position.set(Tt*.12,.17,.05),O.add(tt)}O.traverse(Tt=>{Tt.isMesh&&(Tt.castShadow=!0)}),O.scale.setScalar(.92),i.add(O),dt.push({g:O,h:U,ws:gt,f:P,x:T,z:W,y:0,a:r()*7,t:r()*3,m:0,v:xs()})};[[1,-8],[-4,14],[2,-44]].forEach(([T,W],P)=>{for(let O=0;O<6;O++)bt(T+(r()-.5)*5,W+(r()-.5)*5,P)}),t.scare=(T,W,P,O)=>{let R=new Set;for(let U of dt)U.m===0&&Math.hypot(U.x-T,U.z-W)<P&&R.add(U.f);if(R.size){for(let U of dt)if(R.has(U.f)&&U.m===0){U.m=1,U.t=-Math.random()*.25;let ct=Math.atan2(U.x-T,U.z-W)+(Math.random()-.5)*.9;U.v.set(Math.sin(ct)*8,8+Math.random()*3,Math.cos(ct)*8)}O&&O()}};let _t=[];for(let T=0;T<4;T++){let W=new we,P=new Fi;P.moveTo(0,0),P.bezierCurveTo(.1,.35,.42,.38,.4,.12),P.bezierCurveTo(.38,0,.2,-.02,.24,-.12),P.bezierCurveTo(.22,-.3,.04,-.22,0,0);let O=pe({color:[15913034,16777215,15766090,9422054][T],side:Ce,roughness:.8}),R=new ir(P,8);R.rotateX(-Math.PI/2);let U=[1,-1].map(ct=>{let ht=new qt(R,O);return ht.scale.x=ct,W.add(ht),ht});i.add(W),_t.push({g:W,w:U,x:10+r()*2,z:-40+T*26,p:r()*9})}let It=0;return t.update=(T,W,P,O)=>{It+=T,l.offset.set(It*.004,It*.006),o.position.set(W*.6,0,P),t.scare(W,P,O>9?6.5:O>1?3.4:2.2,t.onScare);for(let R of dt){R.t+=T;let U=R.g;if(R.m===0)R.t>1.4&&(R.t=-Math.random()*1.6,R.act=Math.random()<.55?"p":"w",R.a+=(Math.random()-.5)*2.2),R.t>0&&R.act==="w"?(R.x+=Math.sin(R.a)*T*1.1,R.z+=Math.cos(R.a)*T*1.1,R.x=oe(R.x,-7.5,6.5),R.h.position.z=.42+.07*Math.sin(R.t*18),R.h.rotation.x=0):R.h.rotation.x=R.act==="p"&&R.t>0?Math.max(0,Math.sin(R.t*9))*1.5:0,R.y=0,U.rotation.set(0,R.a,0);else if(R.m===1&&R.t>0){if(R.x+=R.v.x*T,R.z+=R.v.z*T,R.y+=R.v.y*T,R.v.y=Math.max(R.v.y-3*T,1.5),R.a=Math.atan2(R.v.x,R.v.z),U.rotation.set(-.35,R.a,0),R.t>5){if(R.m=2,R.t=0,dt.find(Et=>Et.f===R.f)===R){let Et;do Et=-48+Math.random()*96;while(Math.abs(Et-P)<22);R.lead=[(Math.random()-.5)*8,Et]}let ht=dt.find(Et=>Et.f===R.f).lead||[0,P>0?-30:30];R.tx=oe(ht[0]+(Math.random()-.5)*5,-7,6),R.tz=ht[1]+(Math.random()-.5)*5,R.x=R.tx-14,R.z=R.tz-10,R.y=16}}else if(R.m===2){let ht=oe(R.t/2.6);R.x=Ft(R.tx-14,R.tx,ht),R.z=Ft(R.tz-10,R.tz,ht),R.y=16*(1-ht)*(1-ht),U.rotation.set(.1-.3*ht,Math.atan2(14,10),0),ht>=1&&(R.m=0,R.t=0,R.a=Math.atan2(14,10))}let ct=R.m>0&&(R.m!==1||R.t>0);R.ws.forEach((ht,Et)=>{ht.visible=ct,ht.rotation.z=(Et?-1:1)*Math.sin(It*(R.m===1?34:24)+R.x)*1.05}),R.ws.fold.forEach(ht=>ht.visible=!ct),U.position.set(R.x,R.y+(R.y<.3?t.groundAt(R.x):0),R.z)}for(let R of _t){let U=It*.5+R.p;R.g.position.set(R.x+Math.sin(U*1.3)*3,1.9+Math.sin(U*2.7)*.7+Math.sin(It*9+R.p)*.12,R.z+Math.sin(U*.8)*7),R.g.rotation.y=U*1.3,R.w.forEach((ct,ht)=>ct.rotation.z=(ht?-1:1)*(.25+Math.abs(Math.sin(It*11+R.p))*1.1))}},t}var xs,wo,Dn,pe,wm=ti(()=>{ms();ad();Fs();xs=(i=0,t=0,e=0)=>new q(i,t,e),wo=Math.PI*2,Dn=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t,jn(i*3+t+7));let a=new fi(r);return a.colorSpace=s?ai:hn,a.anisotropy=8,n&&(a.wrapS=a.wrapT=di,a.repeat.set(n[0],n[1])),a},pe=i=>new an(i)});function zs(){try{if(!$t){$t=new(window.AudioContext||window.webkitAudioContext),es=$t.createGain(),es.gain.value=.7;let i=$t.createDynamicsCompressor();es.connect(i),i.connect($t.destination),To=$t.createBuffer(1,$t.sampleRate*2,$t.sampleRate);let t=To.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}$t.state!=="running"&&$t.resume()}catch{}}function Tm(i){cn=i,es&&(es.gain.value=i?0:.7)}function Sn(i,t,e,n,s,r="bandpass",a=.004){let o=$t.createBufferSource();o.buffer=To,o.loop=!0;let l=$t.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=n;let c=$t.createGain();return ld(c,i,a,s,t),o.connect(l),l.connect(c),c.connect(es),o.start(i,Math.random()),o.stop(i+t+.1),l}function cd(i=1){if(!(!$t||cn))for(let t=0;t<i;t++){let e=$t.currentTime+.02+t*.27,n=.94+Math.random()*.12,s=$t.createGain();ld(s,e,.012,.85,.17),s.connect(es);let r=$t.createBiquadFilter(),a=$t.createBiquadFilter();r.type=a.type="bandpass",r.frequency.setValueAtTime(700*n,e),r.frequency.linearRampToValueAtTime(1150*n,e+.05),r.frequency.linearRampToValueAtTime(620*n,e+.17),r.Q.value=2.2,a.frequency.value=2300*n,a.Q.value=3,r.connect(s);let o=$t.createGain();o.gain.value=.5,a.connect(o),o.connect(s);for(let[l,c]of[[1,1],[1.505,.35]]){let h=$t.createOscillator();h.type="sawtooth",h.frequency.setValueAtTime(330*n*l,e),h.frequency.linearRampToValueAtTime(610*n*l,e+.045),h.frequency.exponentialRampToValueAtTime(270*n*l,e+.2);let u=$t.createGain();u.gain.value=c*1.4,h.connect(u),u.connect(r),u.connect(a),h.start(e),h.stop(e+.25)}Sn(e,.13,1500*n,.8,.28)}}function Am(i=1){if($t&&!cn){let t=$t.currentTime;Sn(t,.025,3600+Math.random()*1400,3,.05*i),Sn(t,.05,260,1,.1*i)}}function Rm(){if($t&&!cn){let i=$t.currentTime;for(let t=0;t<3;t++)Sn(i+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function Cm(){if($t&&!cn){let i=$t.currentTime;Sn(i,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,i+.07)}}function Pm(i){$t&&!cn&&Sn($t.currentTime,.13,i?1700:1150,1.1,.05,"bandpass",.05)}function Im(){if($t&&!cn){let i=$t.currentTime;for(let t=0;t<13;t++)Sn(i+t*.085,.07,520+(t&1)*240,1.2,.22*(1-t/18),"bandpass",.02)}}function hd(){$t&&!cn&&Sn($t.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function Lm(){if($t&&!cn){let i=$t.currentTime;for(let t=0;t<42;t++)Sn(i+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function Ao(){if($t&&!cn){let i=$t.currentTime;[784,1047,1319].forEach((t,e)=>{let n=$t.createOscillator(),s=$t.createGain();n.type="sine",n.frequency.value=t,ld(s,i+e*.09,.01,.14,.5),n.connect(s),s.connect(es),n.start(i+e*.09),n.stop(i+1)})}}function ud(){$t&&!cn&&Sn($t.currentTime,.12,300,1,.35)}function Dm(i){$t&&!cn&&Sn($t.currentTime,.9,i?210:330,1.6,.09,"bandpass",.45)}function Nm(){$t&&!cn&&(Sn($t.currentTime,.03,3e3,1,.3),Sn($t.currentTime+.07,.04,2200,1,.25))}function ra(){if($t&&!cn)for(let i=0;i<6;i++)Sn($t.currentTime+i*.06,.08,4200,1,.13,"bandpass",.02)}function pr(i,t=0){if(!$t||!sa&&!i)return;let e=$t.currentTime;if(!sa){let n=$t.createGain();n.gain.value=0,n.connect(es);let s=$t.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(n);let r=$t.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=$t.createOscillator();a.type="square",a.frequency.value=237;let o=$t.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=$t.createBufferSource();l.buffer=To,l.loop=!0;let c=$t.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=$t.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(n),r.start(),a.start(),l.start(),sa={g:n,o:r,f:s}}sa.g.gain.setTargetAtTime(i?.1:0,e,.04),sa.o.frequency.setTargetAtTime(118-t*22,e,.05),sa.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function Um(){if($t&&!cn){let i=$t.currentTime;Sn(i,.03,5200,5,.3),Sn(i+.055,.035,3700,6,.34)}}function Fm(){if($t&&!cn){let i=$t.currentTime;for(let t=0;t<4;t++)Sn(i+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function Om(){if($t&&!cn){let i=$t.currentTime;for(let t=0;t<5;t++)Sn(i+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,i+t*.03+.14)}}function Bm(){if($t&&!cn){let i=$t.currentTime;for(let t=0;t<16;t++)Sn(i+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function dd(i){if(!$t||!ih&&!i)return;let t=$t.currentTime;if(!ih){let e=$t.createGain();e.gain.value=0,e.connect(es);let n=$t.createBufferSource();n.buffer=To,n.loop=!0,n.playbackRate.value=.5;let s=$t.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=$t.createGain();r.gain.value=.6;let a=$t.createOscillator(),o=$t.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(e),n.start(),a.start(),ih={g:e}}ih.g.gain.setTargetAtTime(i?.13:0,t,.6)}var $t,es,To,cn,ld,sa,ih,zm=ti(()=>{cn=!1;ld=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};sa=null;ih=null});var tM=u0(()=>{ms();im();ym();Mm();wm();zm();Fs();var ce=i=>document.querySelector(i),ah=Math.PI*2,Fe=(i=0,t=0,e=0)=>new q(i,t,e),ha=i=>Math.atan2(Math.sin(i),Math.cos(i)),fd=new URLSearchParams(location.search),_r=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,is={get(i,t){try{return JSON.parse(localStorage.getItem("sugar."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sugar."+i,JSON.stringify(t))}catch{}}},_s=ce("#c"),En;try{En=new qc({canvas:_s,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ce("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",i}var Id={lite:{n:[5e4,7e4],seg:[4,5],dpr:1.5,sh:1024,min:.45,keep:.2},std:{n:[105e3,165e3],seg:[6,8],dpr:2,sh:2048,min:.4,keep:.06},ultra:{n:[19e4,28e4],seg:[8,9],dpr:2.5,sh:2048,min:.6,keep:.02}},Sd=(()=>{let i=new URLSearchParams(location.search).get("dog");if(!i)try{i=JSON.parse(localStorage.getItem("sugar.model"))}catch{}return Id[i]?i:"std"})(),ys=Id[Sd],Jm=Math.min(devicePixelRatio||1,ys.dpr),ua=1,xr=Jm;En.setPixelRatio(xr);En.toneMapping=ao;En.toneMappingExposure=1.02;En.shadowMap.enabled=!0;En.shadowMap.type=rr;var Nn=new js;Nn.background=new ie(15327442);var S1=new Kr(En);Nn.environment=S1.fromScene(new $c,.04).texture;Nn.environmentIntensity=.46;var Ze=new In(38,1,.15,140),Ld=Fe(.62,.8,.46).normalize(),kn=new io(16772306,2.15);kn.castShadow=!0;kn.shadow.mapSize.set(ys.sh,ys.sh);Object.assign(kn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});kn.shadow.bias=-.0012;kn.shadow.normalBias=.035;kn.shadow.radius=3;Nn.add(kn,kn.target);var bd=new ja(15397631,13212266,.32);Nn.add(bd);var b1={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},Io={},Ie=null,Pt=null,he;function E1(i){if(Io[i])return Io[i];let t=new we;Nn.add(t);let e;return i==="groom"?e=bm(t):i==="walk"?e=Em(t):(e=vm(t),Object.assign(e,{root:t,treats:[],room:Bs,light:b1,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),Io[i]=e}function Uo(){let i=innerWidth,t=innerHeight;En.setPixelRatio(xr),En.setSize(i,t,!1),Ze.aspect=i/t,Ze.fov=i<t?46:36,Ze.updateProjectionMatrix()}addEventListener("resize",Uo);addEventListener("orientationchange",()=>setTimeout(Uo,250));Uo();var Km={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u590F\u5929\u6E05\u723D\u88DD"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u5C0D\u4F4F\u500B\u6D77\u5420"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},Lo=Km.home,ns={},oh={},hh=i=>Ie==="home"?i:i+"."+Ie;function Dd(){let i=Lo.filter(t=>(ns[t[0]]||0)>=(t[2]||1)).length;ce("#tn").textContent=i+"/"+Lo.length,ce("#tl").innerHTML=Lo.map(([t,e,n=1])=>{let s=Math.min(n,Math.floor(ns[t]||0));return`<li class="${s>=n?"ok":""}"><span>${e}</span><b>${s>=n?"\u5B8C\u6210":n>1?s+"/"+n:""}</b></li>`}).join("")}function Je(i,t){let e=Lo.find(r=>r[0]===i);if(!e)return;let n=e[2]||1;if(t!=null){let r=oh[i]||(oh[i]=[]);if(r.includes(t))return;r.push(t),is.set(hh("sets"),oh)}let s=ns[i]||0;s>=n||(ns[i]=s+1,is.set(hh("prog"),ns),ns[i]>=n&&(Si("\u5B8C\u6210\uFF1A"+e[1]),Ao()),(i!=="walk"||ns[i]%10===0||ns[i]>=n)&&Dd())}var Hm;function Si(i){let t=ce("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(Hm),Hm=setTimeout(()=>t.classList.remove("on"),2300)}var Kt=Fe(-13.4,.16,-11.4),B={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},Qt={yaw:.05,pitch:.1,dist:13,tgt:Fe(),drag:0,ty:2.5,boost:0},wn={x:0,y:0,run:!1,keys:{}},Ed=200,jm=[],oa=[];{let i=1,t=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<Ed;e++){let n=t()*ah,s=e/Ed,r=1.12*Math.sqrt(t())*(1-.35*s*s);jm.push([Math.cos(n)*r,.22+.62*s+.12*(1-r),Math.sin(n)*r,t()*6])}}var Ro=new xe,wd=new Ln,km=new zn;function uh(){if(Ie!=="home")return;let i=Math.floor(Pt.food.level*Ed),t=0;for(let e=0;e<i;e++){let n=jm[e];Ro.compose(Fe(Pt.food.x+n[0],n[1]+.05,Pt.food.z+n[2]),wd.setFromEuler(km.set(n[3],n[3]*2,0)),Fe(1,.72,1)),Pt.kib.setMatrixAt(t++,Ro)}for(let e of oa)Ro.compose(e.p,wd.setFromEuler(km.set(e.a,e.a*1.3,0)),Fe(1,.72,1)),t<260&&Pt.kib.setMatrixAt(t++,Ro);Pt.kib.count=t,Pt.kib.instanceMatrix.needsUpdate=!0}var da=-1;function w1(){if(!(da>=0)){if(Pt.food.level>.8){Si("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}da=0,Si("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),Lm(),Je("call")}}function T1(i){if(Ie==="home"){if(da>=0){da+=i;let t=Pt.scoop,e=da,n=Dt(0,.45,e)*(1-Dt(2,2.6,e));if(t.visible=!0,t.position.set(Pt.food.x+Ft(9,1.5,n),Ft(13,4.4,n),Pt.food.z),t.rotation.z=1.95*Dt(.35,.75,e)*(1-Dt(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)oa.push({p:Fe(Pt.food.x+.25+(Math.random()-.5)*.6,3.9,Pt.food.z+(Math.random()-.5)*.6),v:Fe((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});Pt.food.level=Math.min(1,Pt.food.level+i*.85)}e>2.7&&(da=-1,t.visible=!1),uh()}if(oa.length){for(let t=oa.length-1;t>=0;t--){let e=oa[t];e.v.y-=60*i,e.p.addScaledVector(e.v,i),e.a+=i*9,e.p.y<.25+.6*Pt.food.level&&oa.splice(t,1)}uh()}}}var Qm=new Di(.13,.9,6,12),t0=new an({color:11821615,roughness:.7});function A1(i,t){i.open=!0,i.t=0,ra(),Je("gift",t);let e=new qt(Qm,t0);e.castShadow=!0;let n=Math.atan2(Kt.x-i.x,Kt.z-i.z)+.5;e.position.set(i.x,i.base+i.h,i.z),Pt.root.add(e),Pt.treats.push({m:e,v:Fe(Math.sin(n)*4.6,11,Math.cos(n)*4.6),g:Pt.studio&&i.z<-8&&i.x<0?.16:0})}function R1(i,t,e){let n=new qt(Qm,t0);n.castShadow=!0,n.position.set(i,t,e),Pt.root.add(n);let s=B.yaw+(Math.random()-.5);Pt.treats.push({m:n,v:Fe(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:Pt.groundAt?Pt.groundAt(i,e):0})}var Bo=70,Nd=new Ue,Do=new Float32Array(Bo*3).fill(-50),Td=Array.from({length:Bo},()=>Fe()),Co=new Float32Array(Bo);Nd.setAttribute("position",new De(Do,3));var Ud=new Fa(Nd,new Gr({color:14129830,size:.13,transparent:!0,opacity:.75}));Ud.frustumCulled=!1;Nn.add(Ud);var C1=0;function Gm(i,t,e=14129830){Ud.material.color.setHex(e);let n=C1++%Bo;Do.set([i.x,i.y,i.z],n*3),Td[n].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),Co[n]=.8}function P1(i){let t=0;for(let e=0;e<Bo;e++)if(Co[e]>0){t=1,Co[e]-=i,Td[e].y-=16*i;for(let n=0;n<3;n++)Do[e*3+n]+=Td[e].getComponent(n)*i;(Co[e]<=0||Do[e*3+1]<0)&&(Do[e*3+1]=-50,Co[e]=0)}t&&(Nd.attributes.position.needsUpdate=!0)}var I1={sit:1,lie:1,sleep:1,beg:1,belly:1};function en(i,t={}){if(!he||!B.playing)return;zs();let e=B.act;if(!(e&&e.n==="jump")){if(B.idle=0,B.auto=null,I1[i]&&i!=="belly"&&B.rest===i&&!e){B.rest=null;return}if(i==="sit"||i==="lie"||i==="sleep"||i==="beg"){B.act=null,B.rest=i,B.restT=0,i==="beg"&&Je("beg");return}i==="bark"&&(cd(2),Ie==="walk"&&(Pt.scare(Kt.x,Kt.z,13,Pt.onScare),Kt.x<-5&&Je("bark")),Ie==="home"&&(Pt.food.level<.8&&Math.hypot(Kt.x-Pt.food.x,Kt.z-Pt.food.z)<14||Pt.food.level<.12)&&w1()),i==="shake"&&Im(),i==="jump"&&(B.rest=null),["roll","dig","eat","drink","treat","open"].includes(i)&&(B.rest=null),B.act={n:i,t:0,k:0,...t}}}var L1={bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function ph(){let i=Fe(Math.sin(B.yaw),0,Math.cos(B.yaw)),t=Kt.x+i.x*2.2,e=Kt.z+i.z*2.2,n=(a,o)=>Math.hypot(a-t,o-e);if(B.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+B.held.name,f:e0};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};return Pt.treats.forEach(a=>r(n(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>aa(a.m.position.x,a.m.position.z,2.35,()=>en("treat",{t0:a}))})),Pt.food.level>.03&&r(n(Pt.food.x,Pt.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>aa(Pt.food.x,Pt.food.z,3.02,()=>en("eat"))}),r(n(Pt.water.x,Pt.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>aa(Pt.water.x,Pt.water.z,3.02,()=>en("drink"))}),Pt.items.forEach(a=>r(n(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>aa(a.x,a.z,2.3,()=>en("grab",{it:a}))})),Pt.gifts.forEach((a,o)=>{a.open||r(n(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>en("open",{g:a,i:o})})}),Pt.mounds.forEach(a=>{a.done||r(n(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>aa(a.x,a.z,2.2,()=>en("dig",{md:a}))})}),Pt.sniff.forEach((a,o)=>r(n(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>aa(a.x,a.z,a.r+2.5,()=>en("sniff",{sn:a,i:o}))})),s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>en("lick")}}function aa(i,t,e,n){B.rest=null,B.act=null;let s=Math.atan2(i-Kt.x,t-Kt.z);B.auto={x:i-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:i,fz:t,cb:n,t:0}}function e0(){let i=B.held;if(!i)return;B.held=null,i.held=!1,Pt.root.attach(i.o);let t=i.o.getWorldPosition(Fe());i.x=t.x,i.z=t.z,i.cy=t.y,i.vy=0,i.vx=Math.sin(B.yaw)*2,i.vz=Math.cos(B.yaw)*2;let e=Pt.bed;Math.hypot(i.x-e.x,i.z-e.z)<e.r+.6&&(i.x=e.x+(i.x-e.x)*.4,i.z=e.z+(i.z-e.z)*.4,i.vx=i.vz=0,Je("bed",i.name),Si(i.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var n0=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],Ad=i=>{B.outfit=i,he.outfit(i),ce("#wn").textContent=n0[i]};function Fd(i){B.want=i,B.outfit=i,he.outfit(i),ce("#wn").textContent=n0[i],is.set("outfit",i),i&&B.playing&&Je("wear",i),i===1&&B.playing&&Je("vest")}var D1=()=>{let i=he.off;for(let t in i)i[t]=0},Vt=(i,t)=>{he.off[i]=(he.off[i]||0)+t},Vm={HL:0,FL:.25,HR:.5,FR:.75},N1={HL:0,FL:.5,HR:.5,FR:1},Pn=0,Wm=0,pd=Fe(),Po=Fe(),la=0,Rd=Fe();function U1(i){if(Pt.fixed){B.speed=0,B.vyaw=0;return}let t=wn.x,e=wn.y,n=wn.keys;(n.KeyA||n.ArrowLeft)&&(t-=1),(n.KeyD||n.ArrowRight)&&(t+=1),(n.KeyW||n.ArrowUp)&&(e+=1),(n.KeyS||n.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(wn.run||n.ShiftLeft||n.ShiftRight),a=null,o=0;if(s>.12&&B.playing)B.idle=0,B.auto=null,B.act&&B.act.n!=="jump"&&B.act.n!=="bark"&&B.act.n!=="lick"&&(B.act=null),B.rest&&B.rest!=="beg"&&(B.rest=null),B.rest==="beg"&&(B.rest=null),a=Qt.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Ft(2.6,7.6,s);else if(B.auto){let l=B.auto,c=Math.hypot(l.x-Kt.x,l.z-Kt.z);l.t+=i;let h=Math.atan2(l.fx-Kt.x,l.fz-Kt.z);if(c<.22||l.t>2.2){B.speed=un(B.speed,0,14,i);let d=ha(h-B.yaw);B.yaw+=d*Math.min(1,i*9),Math.abs(d)<.08&&(B.auto=null,l.cb());return}if(a=Math.atan2(l.x-Kt.x,l.z-Kt.z),Math.abs(ha(a-h))>1.9&&c<2.2){B.yaw+=ha(h-B.yaw)*Math.min(1,i*7);let d=3*i;Kt.x+=Math.sin(a)*d,Kt.z+=Math.cos(a)*d,B.speed=un(B.speed,-3,8,i);return}o=Math.min(6,2+c*3)}if(a!=null){let l=ha(a-B.yaw),c=r?5.5:7.5;B.vyaw=un(B.vyaw,oe(l*8,-c,c),14,i),B.yaw+=B.vyaw*i,o*=Ft(.25,1,Dt(-.2,.75,Math.cos(l)))}else B.vyaw=un(B.vyaw,0,12,i);B.speed=un(B.speed,o,o>B.speed?5:9,i),Math.abs(B.speed)<.03&&(B.speed=0),Kt.x+=Math.sin(B.yaw)*B.speed*i,Kt.z+=Math.cos(B.yaw)*B.speed*i}function F1(){if(!Pt.fixed)for(let i of[1,-1]){let t=Kt.x+Math.sin(B.yaw)*i,e=Kt.z+Math.cos(B.yaw)*i,n=.95,s=0,r=0;for(let l of Pt.col)if(l.r){let c=t-l.x,h=e-l.z,u=Math.hypot(c,h),d=n+l.r;u<d&&u>1e-4&&(s+=c/u*(d-u),r+=h/u*(d-u))}else{let c=oe(t,l.x0,l.x1),h=oe(e,l.z0,l.z1),u=t-c,d=e-h,f=Math.hypot(u,d);f<n&&(f>1e-4?(s+=u/f*(n-f),r+=d/f*(n-f)):r+=l.z1-e+n)}if(Pt.lim){let l=Pt.lim;s+=oe(t+s,l.x0,l.x1)-(t+s),r+=oe(e+r,l.z0,l.z1)-(e+r),Kt.x+=s,Kt.z+=r;continue}let a=Bs.x-1.7,o=Bs.z-1.7;s+=oe(t+s,-a,a)-(t+s),r+=oe(e+r,-o,o)-(e+r),t+s<-5.6&&t+s>-22.4&&e+r<-17.2&&(r+=-17.2-(e+r)),Kt.x+=s,Kt.z+=r}}function i0(){if(Pt.groundAt)return Pt.groundAt(Kt.x,Kt.z);let i=Math.hypot(Kt.x-Pt.bed.x,Kt.z-Pt.bed.z),t=0;Math.abs(Kt.x+14)<5.6&&Math.abs(Kt.z+12)<3.6&&(t=.16);let e=Pt.rug;return Math.abs(Kt.x-e.x)<e.w/2&&Math.abs(Kt.z-e.z)<e.d/2&&(t=.16),Math.abs(Kt.x-21)<3&&Math.abs(Kt.z-9.3)<5.2&&(t=.16),i<4.6&&(t=Ft(.78,0,Dt(2.3,4.6,i))+.95*Math.exp(-(((i-3.3)/.75)**2))),t}var O1=i=>Math.hypot(Kt.x-Pt[i].x,Kt.z-Pt[i].z);function B1(i){D1();let t=B.act,e=B.rest?Qn[B.rest]:Os,n=B.rest?6:9,s=B.speed,r=oe(Math.abs(s)/2.2),a=Dt(8,15,s),o=Ft(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Ft(.62,.42,a);if(B.gait=(B.gait+o*i*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let M=Math.min(2.25,Math.abs(s)*l/o);for(let g in Vm){let _=(B.gait+Ft(Vm[g],N1[g],Dt(4,9,s)))%1,I,S=0,F=0;if(_<l)I=.5-_/l,F=Ft(-.05,.35*(g[0]==="H"?1.2:1),Dt(.55,1,_/l));else{let X=(_-l)/(1-l);I=-.5+X*X*(3-2*X),S=Math.sin(Math.PI*Math.pow(X,.8))*Ft(.42,.85,a),F=Ft(.9,-.15,X)}Vt(g+"z",I*M*r+(g[0]==="F"?.12*a:0)),Vt(g+"y",S*r),Vt(g+"a",F*r)}let C=B.gait*ah*2;Vt("y",(Math.sin(C)*Ft(.045,.12,a)-.1*a)*r),Vt("pitch",Math.sin(C*(a>.5?.5:1)+1)*Ft(.015,.055,a)*r),Vt("roll",Math.sin(B.gait*ah)*.035*r*(1-a)),Vt("spineYaw",Math.sin(B.gait*ah)*.05*r+oe(B.vyaw*.06,-.3,.3)),Vt("neck",Ft(.1,.28,a)*r+Math.sin(C+1)*.03*r),Vt("head",-.16*a*r),Vt("ear",(Math.sin(C+2)*.22+.12)*a),Vt("jaw",.32*a),Vt("tongue",.55*a);let E=Math.floor(B.gait*4);if(E!==Wm&&(Wm=E,Am(Ft(.6,1,a)),B.playing)){Je("walk");for(let[g,_]of Pt.puddles.entries())if(Math.hypot(Kt.x-_.x,Kt.z-_.z)<_.r+.6){Om(),Je("puddle",g);let I=Math.min(1.6,.5+Math.abs(B.speed)*.08);for(let S=0;S<7;S++)Gm(Fe(Kt.x+(Math.random()-.5)*1.4,.1,Kt.z+(Math.random()-.5)*1.6),Fe((Math.random()-.5)*I,0,(Math.random()-.5)*I),13624042);break}}}B.happy=un(B.happy,.35,.12,i);let c=B.happy+a*.4,h=Ft(8,17,oe(B.happy));B.rest==="sleep"&&(c=0),Vt("tail",.25*B.happy),Vt("tailYaw",Math.sin(Pn*h)*c*.75),B.happy>.7&&Vt("spineYaw",Math.sin(Pn*h)*.035*B.happy);let u=!t&&!B.held&&B.rest!=="sleep";if(B.pant=un(B.pant,u&&(B.rest==="sit"||B.happy>.75||B.warm>0)?1:0,3,i),B.warm=Math.max(0,(B.warm||0)+(a>.5?i*2:-i*.5)),B.warm=Math.min(B.warm,8),B.pant>.05){let M=Math.sin(Pn*15);Vt("jaw",(.6+.06*M)*B.pant),Vt("tongue",(.62+.05*M)*B.pant),Vt("chest",.008*M*B.pant),B.playing&&Math.floor(Pn*4.77)!==B.pi&&(B.pi=Math.floor(Pn*4.77),B.pant>.6&&Pm(B.pi&1))}B.held&&(Vt("jaw",.42),Vt("head",-.1));let d=0,f=0;if(pd.multiplyScalar(Math.exp(-7*i)),t){t.t+=i;let M=t.t,C=L1[t.n],E=Dt(0,.18,M)*(1-Dt(C-.2,C,M)),g=(_,I)=>{let S=Math.floor(M*_);S!==t.k&&(t.k=S,I(S))};if(t.n==="bark"){let _=Math.max(0,Math.sin(oe(M%.27/.2)*Math.PI))*(M<.54?1:0);Vt("jaw",_*.75),Vt("neck",-.16*_-.1*E),Vt("head",-.12*E),Vt("ear",.5*_),Vt("pitch",-.03*_),Vt("y",.05*_),B.happy=Math.max(B.happy,.7)}else if(t.n==="shake"){let _=Math.sin(M*46),I=Math.sin(M*46-1.1),S=E*(1-M/C*.4);Vt("roll",I*.2*S),Vt("headRoll",_*.62*S),Vt("neckYaw",Math.sin(M*46-.4)*.16*S),Vt("ear",Math.abs(_)*1.1*S),Vt("spineYaw",I*.1*S),Vt("tailYaw",I*.8*S),Vt("lid",.8*E);let F=Math.cos(B.yaw),X=-Math.sin(B.yaw);pd.set(F*_,.18,X*_).multiplyScalar(.75*S)}else if(t.n==="lick"){let _=M%1.2/1.2;Vt("jaw",.28*Math.sin(_*Math.PI)*E),Vt("lick",Math.sin(_*Math.PI)**1.5*E),Vt("tongue",.5*Math.sin(_*Math.PI)*E),Vt("head",-.06*E)}else if(t.n==="wash"){e=Qn.wash;let _=Math.sin(M*11);Vt("FRy",_*.2),Vt("FRz",Math.cos(M*11)*.1),Vt("head",.16*_),Vt("headRoll",.08*_),Vt("lid",.75*E),Vt("lick",Math.max(0,Math.sin(M*5.5))*.5),Vt("jaw",.1),n=7}else if(t.n==="roll"){if(e=M<.45?Qn.lie:M<C-.5?Qn.belly:Qn.lie,n=M<.45?9:7,e===Qn.belly){let _=Math.sin((M-.9)*7);Vt("roll",_*.42),Vt("spineYaw",Math.cos((M-.9)*7)*.24);for(let[I,S]of[["FL",0],["FR",2],["HL",1],["HR",3]])Vt(I+"y",Math.sin(M*8+S)*.22),Vt(I+"z",Math.cos(M*7+S)*.2);Vt("ear",-.4)}B.happy=1}else if(t.n==="dig"){e=Qn.dig;let _=M*17;Vt("FLz",.75+.55*Math.sin(_)),Vt("FLy",Math.max(0,Math.cos(_))*.5),Vt("FRz",.75-.55*Math.sin(_)),Vt("FRy",Math.max(0,-Math.cos(_))*.5),Vt("chest",.03*Math.sin(_)),Vt("roll",.03*Math.cos(_)),g(5.4,()=>{hd();let S=Fe(Kt.x+Math.sin(B.yaw)*1.6,Kt.y+.1,Kt.z+Math.cos(B.yaw)*1.6);if(Xm()||t.md||Ie==="walk"&&Kt.x>8)for(let F=0;F<4;F++)Gm(S,Fe(-Math.sin(B.yaw),0,-Math.cos(B.yaw)),Ie==="walk"?7031860:void 0)});let I=t.md;I&&M>1.9&&!I.done&&(I.done=!0,I.o.scale.y=.1,R1(I.x,.5,I.z),Je("mound",Pt.mounds.indexOf(I)),Ao(),B.happy=1)}else if(t.n==="sniff")e=Qn.eat,n=6,Vt("neck",-.42+.05*Math.sin(M*13)),Vt("head",-.05+.05*Math.sin(M*17)),Vt("headYaw",.16*Math.sin(M*2.6)),g(1.3,()=>Fm()),M>1.2&&t.sn&&(Je("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,B.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=Qn.eat,n=8,M>.45){if(t.n==="drink"){let _=Math.max(0,Math.sin(M*20));Vt("jaw",.16+.1*_),Vt("tongue",.1+.32*_),Vt("head",.05*_),g(3.2,()=>Cm())}else{let _=Math.sin(M*21);Vt("jaw",.16+.16*_),Vt("head",.045*Math.sin(M*10.5)),Vt("neck",.05*Math.sin(M*5)),g(3.3,()=>Rm())}if(t.n==="eat"){let _=Pt.food.level;Pt.food.level=_-i*.24<.07?0:_-i*.24,uh(),Pt.food.level<=.02&&_>.02&&(Je("food"),Si("\u98DF\u6652\u5587\uFF0C\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"))}t.n==="treat"&&t.t0&&M>.9&&(Pt.root.remove(t.t0.m),Pt.treats.splice(Pt.treats.indexOf(t.t0),1),t.t0=null,Je("treat"),B.happy=1)}M>C&&(t.n==="drink"&&Je("water"),t.n!=="treat"&&(B.next="lick"))}else if(t.n==="open")Vt("neck",.5*E),Vt("head",.15*Math.sin(M*14)*E),Vt("FRy",.8*E),Vt("FRz",.7*E),M>.4&&!t.g.open&&A1(t.g,t.i),B.happy=1;else if(t.n==="grab"){if(e=Qn.eat,n=11,Vt("jaw",.5*Dt(.1,.3,M)),M>.42&&!B.held){let _=t.it;_.held=!0,B.held=_,he.B.jaw.attach(_.o),_.o.position.set(0,.14,.62),_.o.quaternion.identity(),_.name==="\u62D6\u978B"&&_.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(M<.16?Vt("y",-.55*Dt(0,.14,M)):(t.go||(t.go=1,B.jumpV=15.5),e=Qn.jump,n=16,B.jumpV-=46*i,B.jumpY+=B.jumpV*i,Vt("ear",-B.jumpV*.05),B.jumpY<=0&&(B.jumpY=0,B.act=null,ud(),Vt("y",-.4),B.land=.22)));if(B.act&&M>C){let _=B.next;if(B.next=null,B.act=null,_&&en(_),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let I={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||Xm()?Je(I):Ie==="home"&&Si("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&Ie==="groom"&&Y1()}}}if(B.land>0&&(B.land-=i,Vt("y",-.35*Math.sin(oe(B.land/.22)*Math.PI))),B.rest==="sleep"&&(B.restT=(B.restT||0)+i,Vt("y",Math.sin(Pn*1.7)*.02),Vt("chest",Math.sin(Pn*1.7)*.03),Math.floor(Pn*1.7/Math.PI)!==B.sn&&(B.sn=Math.floor(Pn*1.7/Math.PI),Dm(B.sn&1)),B.restT>4&&O1("bed")<3&&Je("nap")),B.rest==="beg"&&(B.restT=(B.restT||0)+i,Vt("FLy",Math.sin(Pn*7)*.12),Vt("FRy",-Math.sin(Pn*7)*.12),Vt("roll",Math.sin(Pn*2.3)*.03),B.restT>5&&(B.rest="sit")),la>0){la-=i;let M=Dt(0,.3,la);Vt("lid",.75*M),Vt("headRoll",.13*Math.sin(Pn*3)*M),Vt("head",-.08*M),B.happy=1}let x=B.look;x.t-=i;let y=!t&&B.rest!=="sleep"&&la<=0&&!bn&&dh<=0;if(x.t<0){x.t=1.6+Math.random()*2.8;let M=Math.random();x.mode=B.playing?M<.55?"cam":"rand":"cam",x.rx=(Math.random()-.5)*1.3,x.ry=(Math.random()-.5)*.3,x.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let p=0,m=0;if(y){if(x.mode==="cam"&&r<.5){let M=he.world("head"),C=Fe().copy(Ze.position).sub(M),E=ha(Math.atan2(C.x,C.z)-B.yaw);Math.abs(E)<1.9&&(p=oe(E,-1.05,1.05),m=-oe(Math.atan2(C.y,Math.hypot(C.x,C.z)),-.5,.55)*.8)}else r<.5&&(p=x.rx,m=x.ry);Vt("headRoll",x.roll*(1-r)*(B.rest!=="beg"?1:0))}x.r=un(x.r||0,he.off.headRoll||0,t?40:6,i),he.off.headRoll=x.r,x.x=un(x.x,p,5,i),x.y=un(x.y,m,5,i),Ie==="walk"&&B.rest==="sit"&&B.playing&&Kt.x<-5.5?(B.seaT=(B.seaT||0)+i,B.seaT>2.5&&Je("sea")):B.seaT=0,!t&&!B.rest&&B.speed===0&&!B.auto&&B.playing&&Ie!=="groom"&&(B.idle+=i,B.idle>7&&(B.rest="sit")),B.ground=un(B.ground,i0(),14,i),Kt.y=B.ground,he.root.position.set(Kt.x,Kt.y+B.jumpY,Kt.z),he.root.rotation.y=B.yaw,he.to(e,n,i),he.solve(Pn,i,x);let v=Fe().subVectors(he.root.position,Rd).divideScalar(Math.max(i,.004));Rd.copy(he.root.position);let A=he.furMat.uniforms;Po.lerp(v,1-Math.exp(-9*i)),A.uSway.value.set(-Po.x*.022+Math.sin(Pn*1.3)*.012,-Po.y*.02,-Po.z*.022).add(pd),A.uPet.value.w=un(A.uPet.value.w,la>.3?1:0,10,i)}var Xm=()=>{let i=Pt.rug;return Math.abs(Kt.x-i.x)<i.w/2&&Math.abs(Kt.z-i.z)<i.d/2},md=0;function z1(i){md-=i;for(let t of Pt.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*i,t.cy+=t.vy*i;let o=qm(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=Kt.x+Math.sin(B.yaw)*o,c=Kt.z+Math.cos(B.yaw)*o,h=t.x-l,u=t.z-c,d=Math.hypot(h,u),f=1.35;if(d<f&&B.jumpY<1){t.x=l+h/d*f,t.z=c+u/d*f;let x=Math.max(5,Math.abs(B.speed)*1.55);md<0&&Math.abs(B.speed)>1&&(t.vx=h/d*x+Math.sin(B.yaw)*x*.5,t.vz=u/d*x+Math.cos(B.yaw)*x*.5,md=.5,ud(),Je("ball"),B.happy=1,x>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of Pt.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=oe(t.x,o.x0,o.x1),c=oe(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,d=t.z-c,f=Math.hypot(u,d);if(f<h&&f>1e-4){let x=u/f,y=d/f;t.x=l+x*h,t.z=c+y*h;let p=t.vx*x+t.vz*y;p<0&&(t.vx-=1.6*p*x,t.vz-=1.6*p*y)}}}if(Pt.lim){let o=Pt.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let d=oe(t[l],h,u);d!==t[l]&&(t[l]=d,t[c]*=-.6)}}let e=(Pt.lim?300:Bs.x)-.5-t.r,n=Pt.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:Bs.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>n&&(t.z=Math.sign(t.z)*n,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*i);t.x+=t.vx*i,t.z+=t.vz*i,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(wd.setFromAxisAngle(Fe(t.vz/s,0,-t.vx/s),s*i/t.r));let a=qm(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of Pt.treats)t.v&&(t.v.y-=42*i,t.m.position.addScaledVector(t.v,i),t.m.rotation.x+=i*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of Pt.gifts)if(t.open&&t.t<1.2){t.t+=i;let e=t.t;t.lid.position.set(t.s*1.05*Dt(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*Dt(.05,.6,e)}}var qm=(i,t)=>{if(Pt.groundAt)return Pt.groundAt(i,t);if(Math.hypot(i-Pt.bed.x,t-Pt.bed.z)<2.4)return .8;let n=Pt.rug;return Math.abs(i-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2||Math.abs(i+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function H1(i){let t=B.speed>2&&Qt.drag<=0;if(Qt.drag-=i,t&&(wn.x||wn.y)){let c=ha(B.yaw+Math.PI-Qt.yaw);Math.abs(c)<2.5&&(Qt.yaw+=c*Math.min(1,i*.75))}let e=B.rest==="lie"||B.rest==="sleep"||B.act&&B.act.n==="roll"?1.35:B.rest==="sit"||!B.playing?2.45:2.6;if(Qt.ty=un(Qt.ty,e,4,i),Qt.turn>.001){let c=Qt.turn*Math.min(1,i*6);Qt.yaw+=c,Qt.turn-=c}Qt.tgt.set(un(Qt.tgt.x,Kt.x+Math.sin(B.yaw)*.4,11,i),un(Qt.tgt.y,Kt.y+Qt.ty+B.jumpY*.75,9,i),un(Qt.tgt.z,Kt.z+Math.cos(B.yaw)*.4,11,i));let n=Qt.dist,s=0,r=c=>{let h=Math.cos(c),u=Math.sin(Qt.yaw)*h,d=Math.sin(c),f=Math.cos(Qt.yaw)*h;for(let x=2;x<=14;x++){let y=n*x/14,p=Qt.tgt.x+u*y,m=Qt.tgt.y+d*y,v=Qt.tgt.z+f*y;if(Math.abs(p)>Pt.room.x||Math.abs(v)>Pt.room.z)break;for(let A of Pt.col)if(!(m>A.h||A.r<1&&A.h>5)&&(A.r?Math.hypot(p-A.x,v-A.z)<A.r+.35:p>A.x0-.4&&p<A.x1+.4&&v>A.z0-.4&&v<A.z1+.4))return!0}return!1};for(;B.playing&&s<1.1&&Qt.pitch+s<1.35&&r(Qt.pitch+s);)s+=.1;Qt.ex=un(Qt.ex||0,s,5,i);let a=Math.min(1.4,Qt.pitch+Qt.ex),o=Math.cos(a),l=Fe(Math.sin(Qt.yaw)*o,Math.sin(a),Math.cos(Qt.yaw)*o);if(l.y<0&&(n=Math.min(n,(Qt.tgt.y-.35)/-l.y)),Qt.r=un(Qt.r??n,n,n<(Qt.r??n)?18:5,i),Ze.position.copy(Qt.tgt).addScaledVector(l,Qt.r),B.playing)Ze.lookAt(Qt.tgt.x,Qt.tgt.y+.15-(Ie==="groom"?Qt.r*(Ze.aspect<1?.085:.05):0),Qt.tgt.z);else{let c=Ze.aspect<1?0:Qt.r*.2,h=Fe(Math.cos(Qt.yaw),0,-Math.sin(Qt.yaw)),u=Qt.tgt.clone().addScaledVector(h,-c);u.y+=Ze.aspect<1?-Qt.r*.13:0,Ze.position.addScaledVector(h,-c),Ze.lookAt(u)}Pt.cut(Ze.position)}var s0=1;function k1(){let i=he.furMat.uniforms,t=En.domElement.height,e=2*Math.tan(Ze.fov*Math.PI/360)/t;i.uPx.value=e;let n=4.5/(Qt.r*e)/1500,s=oe(ua*oe(n*1.25,.35,1),.22,1);he.fur.geometry.instanceCount=Math.floor(he.strands.count*s),i.uWide.value=Math.min(1.9,Math.pow(s,-.62))*s0,i.uKeep.value=ys.keep}var gd=0,sh=0,xd=[],_d=!1,lh=2;function G1(i){if(document.hidden||i>.4)return;if(lh>0){lh-=i;return}if(gd++,sh+=i,sh<1.4)return;let t=sh/gd*1e3;if(gd=sh=0,window.__ms=t,!(_d||t<22)){if(xd.push(t),xd.length>=3&&t>xd[0]*.88){ua=1,xr=Jm,_d=!0,Uo();return}ua>ys.min+.05?ua=Math.max(ys.min,ua-.2):xr>1.25?(xr=Math.max(1.25,xr-.35),Uo()):_d=!0,lh=.6}}var ch=null;function V1(){if(!B.playing||Ie==="groom")return;let i=ph();(!ch||ch.d!==i.d)&&(ce("#main b").textContent=i.l,ce("#main").setAttribute("aria-label",i.d)),ch=i}function W1(){let i=26/ys.sh,t=Math.round(Kt.x/i)*i,e=Math.round(Kt.z/i)*i;kn.target.position.set(t,1,e),kn.position.set(t,1,e).addScaledVector(Ld,34),kn.target.updateMatrixWorld()}var yd=0,vd=0;function No(i){Pn+=i,U1(i),F1(),T1(i),B1(i),z1(i),P1(i),Pt.update(i,Kt.x,Kt.z,Math.abs(B.speed)),q1(i),H1(i),vd-=i,vd<0&&(vd=.12,V1()),W1(),k1()}var Cd=!1;function r0(i){if(requestAnimationFrame(r0),Cd||document.hidden)return;let t=Math.min(.05,(i-yd)/1e3||.016),e=(i-yd)/1e3;yd=i,No(t),En.render(Nn,Ze),G1(e)}var X1={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},vi="clip",bn=null,dh=0,mr=0,gr=0,zi=-1,Hs=null,rh=0,Md=0;function q1(i){if(dh-=i,Ie!=="groom")return;let t=Pt.tools[vi];if(zi>=0){zi+=i;let e=Ft(-2.8,3.1,oe(zi/2.8)),n=he.styleTo(e);if(gr=1,pr(!0,.6),n)for(let s=0;s<5;s++)Pt.shed(Fe((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Fe(0,1,0),B.yaw),Fe(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);zi>3&&(zi=-1,pr(!1),Je("style"),Ao(),Si("\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),B.happy=1)}if(bn){he.pose();let e=bn.x/innerWidth*2-1,n=1-(bn.y-bn.lift)/innerHeight*2;Gs.setFromCamera(new Lt(e,n),Ze);let s=he.pick(Gs.ray.origin,Gs.ray.direction,.22);if(Hs=s,dh=1.2,s){rh=.35;let r=X1[vi],a;if(vi==="grow"?(a=he.trim(s,r.r,1,i*1.6),a.n&&(Je("grow"),mr-=i,mr<0&&(mr=.28,ra()))):vi==="cut"?(mr-=i,mr<0&&(mr=.17,a=he.trim(s,r.r,r.len),Um())):(a=he.trim(s,r.r,r.len),pr(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&vi!=="grow"){gr=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)Pt.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(gr=1)}else(vi==="clip"||vi==="shave")&&pr(!0,0)}else zi<0&&pr(!1);rh-=i;for(let e in Pt.tools)Pt.tools[e].visible=e===vi&&rh>0&&!!Hs;if(Hs&&rh>0){let e=Fe(0,1,0),n=Hs.n;t.position.copy(Hs.p).addScaledVector(n,vi==="grow"?.16:.1);let s=Fe().copy(Ze.position).sub(Hs.p).normalize(),r=n.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Fe().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(Ro.makeBasis(o,r,a)),vi==="cut"){let l=.3*Math.abs(Math.sin(Pn*18))*(bn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else bn&&vi!=="grow"&&(t.position.x+=Math.sin(Pn*190)*.006)}if(Md-=i,Md<0&&gr){Md=.5;let e=he.trimmed();e.forEach((s,r)=>{s>.7&&Je("t"+r)});let n=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;ce("#pct").textContent=Math.round(n*100)+"%",n>.5&&Je("half"),!bn&&zi<0&&(gr=0,Z1())}}function Y1(){for(let i=0;i<24;i++)Pt.shed(Fe((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Fe(0,1,0),B.yaw),Fe((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function Z1(){let i="",t=he.cut,e=!1;for(let n=0;n<t.length;n++)t[n]<255&&(e=!0);if(!e){is.set("cut",null);return}for(let n=0;n<t.length;n+=8192)i+=String.fromCharCode.apply(null,t.subarray(n,n+8192));is.set("cut",{n:t.length,d:btoa(i)})}function $1(){let i=is.get("cut",null);if(i)try{let t=atob(i.d),e=Math.min(t.length,he.cut.length);for(let n=0;n<e;n++)he.cut[n]=t.charCodeAt(n);he.spreadCut(e),he.cutDirty()}catch{}}function Od(i){vi=i,Hs=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===i))}document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{zs(),Od(i.dataset.t),i.blur()}));var fh={turn(){Qt.turn=(Qt.turn||0)+Math.PI/3},pose(){B.act=null,B.rest=B.rest==="sit"?null:"sit",dh=0},shake(){en("shake")},style(){zi<0&&(B.act=null,B.rest=null,zi=0)},sweep(){Pt.litter()?(hd(),ra(),Pt.sweep(),Je("sweep"),Si("\u6383\u4E7E\u6DE8\u5587")):Si("\u672A\u6709\u788E\u6BDB")},regrow(){he.growAll(1),gr=1,Ao(),Si("\u5572\u6BDB\u751F\u8FD4\u6652"),ce("#pct").textContent="0%"}};document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{zs(),fh[i.dataset.g](),i.blur()}));var ks=ce("#joy"),a0=ce("#knob"),Fo=null;function o0(i){let t=ks.getBoundingClientRect(),e=t.width/2,n=(i.clientX-t.left-e)/e,s=(i.clientY-t.top-e)/e,r=Math.hypot(n,s),a=Math.min(1,r/.82),o=r?n/r*a:0,l=r?s/r*a:0;wn.x=o,wn.y=-l,wn.run=a>.94,a0.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,ks.classList.toggle("run",wn.run)}ks.addEventListener("pointerdown",i=>{zs(),Fo=i.pointerId,ks.setPointerCapture(Fo),ks.classList.add("on"),o0(i),i.preventDefault()});ks.addEventListener("pointermove",i=>{i.pointerId===Fo&&o0(i)});var J1=i=>{i.pointerId===Fo&&(Fo=null,wn.x=wn.y=0,wn.run=!1,a0.style.transform="",ks.classList.remove("on","run"))};for(let i of["pointerup","pointercancel","lostpointercapture"])ks.addEventListener(i,J1);var Mi=new Map,Oo=0,fa=0;_s.addEventListener("pointerdown",i=>{if(zs(),_s.setPointerCapture(i.pointerId),Mi.set(i.pointerId,[i.clientX,i.clientY]),Mi.size===1&&(Oo=0),Ie==="groom"&&B.playing&&Mi.size===1&&zi<0){let t=i.pointerType==="touch"?34:0;he.pose(),Gs.setFromCamera(new Lt(i.clientX/innerWidth*2-1,1-(i.clientY-t)/innerHeight*2),Ze),he.pick(Gs.ray.origin,Gs.ray.direction,.22)&&(bn={id:i.pointerId,x:i.clientX,y:i.clientY,lift:t},mr=0)}if(Mi.size>1&&(bn=null),Mi.size===2){let[t,e]=[...Mi.values()];fa=Math.hypot(t[0]-e[0],t[1]-e[1]),Oo=99}});_s.addEventListener("pointermove",i=>{let t=Mi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,bn){bn.id===i.pointerId&&(bn.x=i.clientX,bn.y=i.clientY);return}if(Ie==="groom"&&Mi.size===2&&(Qt.yaw-=e*.0031,Qt.pitch=oe(Qt.pitch+n*.0022,-.12,1.25)),Mi.size===1)Oo+=Math.abs(e)+Math.abs(n),Oo>7&&(Qt.yaw-=e*.0062,Qt.pitch=oe(Qt.pitch+n*.0045,-.12,1.25),Qt.drag=2.5);else if(Mi.size===2){let[s,r]=[...Mi.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);fa&&l0(fa/a),fa=a}});var l0=i=>{Qt.dist=oe(Qt.dist*i,5.4,24)},c0=i=>{if(Mi.delete(i.pointerId)){if(bn&&bn.id===i.pointerId){bn=null,fa=0;return}fa=0,i.type==="pointerup"&&Oo<=7&&B.playing&&Ie!=="groom"&&K1(i.clientX,i.clientY)}};_s.addEventListener("pointerup",c0);_s.addEventListener("pointercancel",c0);_s.addEventListener("wheel",i=>{l0(Math.exp(oe(i.deltaY,-120,120)*.0012)),i.preventDefault()},{passive:!1});var Gs=new ro;function K1(i,t){Gs.setFromCamera(new Lt(i/innerWidth*2-1,1-t/innerHeight*2),Ze),he.skins.forEach(n=>{n.computeBoundingSphere()});let e=Gs.intersectObjects(he.skins,!1)[0];e&&(he.furMat.uniforms.uPet.value.set(e.point.x,e.point.y,e.point.z,he.furMat.uniforms.uPet.value.w),la=1.3,B.idle=0,B.rest==="sleep"&&(B.rest="lie"),Je("pet"),Math.random()<.3&&!B.act&&!B.held&&en("lick"),ra())}var Ym={KeyE:()=>ph().f(),Space:()=>en("jump"),KeyG:()=>en("bark"),KeyL:()=>en("lick"),KeyR:()=>en("sit"),KeyP:()=>en("lie"),KeyX:()=>en("sleep"),KeyC:()=>en("wash"),KeyT:()=>en("shake"),KeyZ:()=>en("roll"),KeyF:()=>en("dig"),KeyV:()=>en("beg"),KeyB:()=>Fd((B.outfit+1)%4),KeyK:()=>zd(),KeyM:()=>Bd()};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(B.playing&&Ie==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[i.code];t?Od(t):i.code==="KeyR"?fh.pose():i.code==="KeyT"?fh.shake():i.code==="KeyK"?zd():i.code==="KeyM"&&Bd();return}if(!B.playing){i.code==="Enter"&&he&&document.activeElement===document.body&&Hd();return}wn.keys[i.code]=1,!i.repeat&&Ym[i.code]&&!(i.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&Ym[i.code](),/Space|Arrow/.test(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{delete wn.keys[i.code]});addEventListener("blur",()=>{wn.keys={}});for(let i of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.target.closest("#tasks,#shot")||i.preventDefault()},{passive:!1});var Zm=0;document.addEventListener("touchend",i=>{let t=Date.now();t-Zm<320&&!i.target.closest("button,a")&&i.preventDefault(),Zm=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("click",()=>{en(i.dataset.a),i.blur()}));ce("#main").addEventListener("click",()=>{ph().f(),ce("#main").blur()});ce("#wear").addEventListener("click",()=>{ra(),Fd((B.outfit+1)%4),ce("#wear").blur()});ce("#more").addEventListener("click",()=>{let i=document.body.classList.toggle("acts");ce("#more").setAttribute("aria-expanded",i),i&&(_r||innerHeight<600)&&ce("#tasks").classList.remove("open"),ce("#more").blur()});ce("#th").addEventListener("click",()=>{let i=ce("#tasks").classList.toggle("open");ce("#th").setAttribute("aria-expanded",i),i&&(_r||innerHeight<600)&&document.body.classList.remove("acts"),ce("#th").blur()});function Bd(){Tm(!cn),ce("#mute").setAttribute("aria-pressed",cn),ce("#mute").textContent=cn?"\u958B\u8072":"\u975C\u97F3"}ce("#mute").addEventListener("click",()=>{zs(),Bd(),ce("#mute").blur()});var h0=null;function zd(){No(1e-4),En.render(Nn,Ze),_s.toBlob(i=>{if(!i)return;h0=i;let t=ce("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(i),ce("#save").href=t.src,ce("#shot").classList.add("on")},"image/jpeg",.93),Nm(),(Ie==="home"?Math.hypot(Kt.x+14,Kt.z+12)<6:Ie==="walk"||he.trimmed()[0]>.1)&&Je("photo")}ce("#photo").addEventListener("click",()=>{zd(),ce("#photo").blur()});ce("#shut").addEventListener("click",()=>ce("#shot").classList.remove("on"));ce("#share").addEventListener("click",async()=>{try{let i=new File([h0],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[i]})?await navigator.share({files:[i]}):ce("#save").click()}catch{}});_s.addEventListener("webglcontextlost",i=>{i.preventDefault(),ce("#lost").classList.add("on")});function Hd(){zs(),cd(1),B.playing=!0,B.happy=1,document.body.classList.add("play"),Qt.dist=Ie==="groom"?Ze.aspect<1?13:11.5:Ze.aspect<1?15:13.5,Qt.pitch=Ie==="groom"?.16:.24,B.rest=Ie==="groom"?null:"sit",dd(Ie==="walk"),Ie==="groom"?(Qt.yaw=B.yaw+.9,Ad(0),gr=1,Si("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB")):(Ad(B.want),Ie==="walk"&&Si(_r?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857")),!_r&&Ie!=="groom"&&document.body.classList.add("acts"),Dd(),document.activeElement?.blur()}ce("#go").addEventListener("click",()=>{he&&Hd()});var ca={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]};function j1(i){Nn.background=new ie(i.bg),Nn.fog=i.fog?new Ia(...i.fog):null,Nn.environmentIntensity=i.env,kn.intensity=i.sunI,bd.intensity=i.fog?.55:.32,bd.groundColor.setHex(i.fog?8358506:13212266),Ze.far=i.far,Ze.updateProjectionMatrix();let t=he.furMat.uniforms;t.uSunC.value.setRGB(...i.sun),t.uSky.value.setRGB(...i.sky),t.uGnd.value.setRGB(...i.gnd),t.uFill.value.setRGB(...i.fill)}function Pd(i){if(ca[i]||(i="home"),i!==Ie){B.held&&e0(),Ie=i,Pt=E1(i);for(let t in Io)Io[t].root.visible=t===i;document.body.dataset.mode=i,j1(Pt.light),i==="home"&&!Pt.hung&&(Pt.hung=!0,uh(),Q1()),Pt.onScare=()=>{Bm(),B.happy=1,Je("bird")},Kt.set(Pt.start.x,0,Pt.start.z),B.yaw=Pt.start.yaw,B.ground=Kt.y=i0(),B.speed=0,B.act=B.auto=null,B.jumpY=0,B.rest=i==="groom"?null:"sit",B.happy=.8,he.snap(Qn[B.rest||"stand"]),Rd.copy(Kt),Po.set(0,0,0),Qt.tgt.set(Kt.x,Kt.y+2.6,Kt.z),Qt.yaw=B.yaw+(i==="groom"?.55:.12),Qt.pitch=.1,Qt.dist=Ze.aspect<1?14.5:12.5,Qt.ex=0,Qt.r=null,bn=null,Hs=null,zi=-1,ch=null,B.want!=null&&Ad(i==="groom"?0:B.want),Lo=Km[i],ns=is.get(hh("prog"),{}),oh=is.get(hh("sets"),{}),Dd(),ce("#title h1").textContent=ca[i][0],ce("#title p").textContent=ca[i][1],ce("#go").textContent=ca[i][2],document.title=ca[i][0],document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===i)),lh=2}}document.querySelectorAll("[data-m]").forEach(i=>i.addEventListener("click",async()=>{if(!(!he||i.dataset.m===Ie)){ce("#go").disabled=!0,ce("#go").textContent="\u53BB\u7DCA\u2026",await new Promise(t=>setTimeout(t,40)),Pd(i.dataset.m);try{history.replaceState(null,"",Ie==="home"?location.pathname+location.search:"#"+Ie)}catch{}ce("#go").disabled=!1,i.blur()}}));document.querySelectorAll("[data-d]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.d===Sd),i.addEventListener("click",()=>{if(i.dataset.d===Sd)return;is.set("model",i.dataset.d),ce("#go").disabled=!0,ce("#go").textContent="\u63DB\u7DCA\u72D7\u4ED4\u2026";let t=new URL(location.href);t.searchParams.delete("dog"),history.replaceState(null,"",t),setTimeout(()=>location.reload(),60)})});ce("#back").addEventListener("click",()=>{B.playing=!1,wn.x=wn.y=0,bn=null,pr(!1),dd(!1),document.body.classList.remove("play","acts"),ce("#tasks").classList.remove("open"),Qt.pitch=.1,Qt.dist=Ze.aspect<1?14.5:12.5,B.act=null,B.auto=null,B.rest=Ie==="groom"?null:"sit",Qt.yaw=B.yaw+.3,ce("#back").blur()});function Q1(){let i=new In(17,.8076923076923077,.1,100),t=he.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([e,n,s,r],a)=>{he.outfit(e),he.snap({...Qn[n],jaw:.62,tongue:.62,headRoll:r*.6}),he.root.position.set(-14,.16,-12),he.root.rotation.y=s,he.solve(1,.016,{x:0,y:0}),kn.target.position.set(-14,1,-12),kn.position.copy(kn.target.position).addScaledVector(Ld,34),kn.target.updateMatrixWorld(),i.position.set(-13.2,4.3,5.5),i.lookAt(-14,n==="lie"?1.6:2.6,-12);let o=new qn(420,520,{samples:4,type:ri});t.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,En.setRenderTarget(o),En.render(Nn,i),En.setRenderTarget(null),Pt.frames[a].material.map=o.texture,Pt.frames[a].material.needsUpdate=!0})}var $m=()=>new Promise(i=>setTimeout(i,0));(async()=>{await $m();let i=+(fd.get("n")||ys.n[_r?0:1]);s0=Math.pow(i/Id.std.n[_r?0:1],-.55),he=await _m({count:i,seg:ys.seg[_r?0:1],progress:async t=>{ce("#bar i").style.width=t*100+"%",await $m()}}),Nn.add(he.group),he.furMat.uniforms.uSun.value.copy(Ld),$1(),B.want=fd.has("outfit")?+fd.get("outfit"):is.get("outfit",3),Pd(location.hash.slice(1)||"home"),No(.016),En.render(Nn,Ze),ce("#bar").hidden=!0,ce("#go").disabled=!1,ce("#go").textContent=ca[Ie][2],window.__g={get W(){return Pt},get mode(){return Ie},setMode:Pd,setTool:Od,GA:fh,st:B,view:Qt,pos:Kt,D:he,act:en,near:ph,wear:Fd,input:wn,R:En,step:No,start:Hd,get prog(){return ns},cam:Ze,scene:Nn,get q(){return ua},get dpr(){return xr},sim(t){Cd=!0;for(let e=0;e<t*60;e++)No(1/60);En.render(Nn,Ze),En.getContext().finish()},live(){Cd=!1}},window.ready=1,requestAnimationFrame(r0)})().catch(i=>{ce("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(i)})});export default tM();
