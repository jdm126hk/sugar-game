var ug=Object.defineProperty;var Zn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var fg=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},dg=(i,t)=>{for(var e in t)ug(i,e,{get:t[e],enumerable:!0})};function pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function om(){let i=Wa("canvas");return i.style.display="block",i}function Xa(...i){let t="THREE."+i.shift();ia?ia("log",t,...i):console.log(t,...i)}function lm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=lm(i);let t="THREE."+i.shift();if(ia)ia("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=lm(i);let t="THREE."+i.shift();if(ia)ia("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bi(...i){let t=i.join(" ");t in Bd||(Bd[t]=!0,xe(...i))}function cm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function Ce(i,t,e){return Math.max(t,Math.min(e,i))}function xg(i,t){return(i%t+t)%t}function $h(i,t,e){return(1-e)*i+e*t}function oh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function um(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function fm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function yg(){let i={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ga]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:Hd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Hd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}function Ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function nu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}function ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function mu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hr.fromArray(i,r);let o=s.x*Math.abs(hr.x)+s.y*Math.abs(hr.y)+s.z*Math.abs(hr.z),l=t.dot(hr),c=e.dot(hr),h=n.dot(hr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Ug(i,t,e,n,s,r,a,o){let l;if(t.side===An?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Js,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tl);return c<e.near||c>e.far?null:{distance:c,point:Tl.clone(),object:i}}function Al(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,vl),i.getVertexAttribute("position",l,Ml),i.getVertexAttribute("position",c,_l);let h=Ug(i,t,e,n,vl,Ml,_l,np);if(h){let u=new X;Ka.getBarycoord(np,vl,Ml,_l,u),s&&(i.getVertexAttribute("uv",o,Sl),i.getVertexAttribute("uv",l,bl),i.getVertexAttribute("uv",c,El),h.uv=new zt().addScaledVector(Sl,u.x).addScaledVector(bl,u.y).addScaledVector(El,u.z)),r&&(i.getVertexAttribute("uv1",o,Sl),i.getVertexAttribute("uv1",l,bl),i.getVertexAttribute("uv1",c,El),h.uv1=new zt().addScaledVector(Sl,u.x).addScaledVector(bl,u.y).addScaledVector(El,u.z)),a&&(i.getVertexAttribute("normal",o,$d),i.getVertexAttribute("normal",l,tp),i.getVertexAttribute("normal",c,ep),h.normal=new X().addScaledVector($d,u.x).addScaledVector(tp,u.y).addScaledVector(ep,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new X,materialIndex:0};Ka.getNormal(vl,Ml,_l,d.normal),h.face=d,h.barycoord=u}return h}function fp(i,t,e,n,s,r,a){let o=Lu.distanceSqToPoint(i);if(o<e){let l=new X;Lu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function pf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function mp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zg(i,t){let e=1-i;return e*e*t}function Hg(i,t){return 2*(1-i)*i*t}function kg(i,t){return i*i*t}function za(i,t,e,n){return zg(i,t)+Hg(i,e)+kg(i,n)}function Gg(i,t){let e=1-i;return e*e*e*t}function Vg(i,t){let e=1-i;return 3*e*e*i*t}function Wg(i,t){return 3*(1-i)*i*i*t}function Xg(i,t){return i*i*i*t}function Ha(i,t,e,n,s){return Gg(i,t)+Vg(i,e)+Wg(i,n)+Xg(i,s)}function qg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=pm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return lo(r,a,e,o,l,c,0),a}function pm(i,t,e,n,s){let r;if(s===lx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=gp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gp(a/n|0,i[a],i[a+1],r);return r&&ua(r,r.next)&&(ho(r),r=r.next),r}function gr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ua(e,e.next)||cn(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&nx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kg(i,n,s,r):Yg(i)){t.push(l.i,i.i,c.i),ho(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jg(gr(i),t),lo(i,t,e,n,s,r,2)):a===2&&Qg(i,t,e,n,s,r):lo(gr(i),t,e,n,s,r,1);break}}}function Yg(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ba(s,o,r,l,a,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Kg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),M=Math.max(o,l,c),p=Math.max(h,u,d),m=Du(f,g,t,e,n),v=Du(M,p,t,e,n),C=i.prevZ,S=i.nextZ;for(;C&&C.z>=m&&S&&S.z<=v;){if(C.x>=f&&C.x<=M&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&Ba(o,h,l,u,c,d,C.x,C.y)&&cn(C.prev,C,C.next)>=0||(C=C.prevZ,S.x>=f&&S.x<=M&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Ba(o,h,l,u,c,d,S.x,S.y)&&cn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;C&&C.z>=m;){if(C.x>=f&&C.x<=M&&C.y>=g&&C.y<=p&&C!==s&&C!==a&&Ba(o,h,l,u,c,d,C.x,C.y)&&cn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=M&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&Ba(o,h,l,u,c,d,S.x,S.y)&&cn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Jg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ua(n,s)&&gm(n,e,e.next,s)&&co(n,s)&&co(s,n)&&(t.push(n.i,e.i,s.i),ho(e),ho(e.next),e=i=s),e=e.next}while(e!==i);return gr(e)}function Qg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rx(a,o)){let l=xm(a,o);a=gr(a,a.next),l=gr(l,l.next),lo(a,t,e,n,s,r,0),lo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=pm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sx(c))}s.sort(Zg);for(let r=0;r<s.length;r++)e=$g(s[r],e);return e}function Zg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $g(i,t){let e=tx(i,t);if(!e)return t;let n=xm(e,i);return gr(n,n.next),gr(e,e.next)}function tx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ua(i,e))return e;do{if(ua(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&mm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);co(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ex(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ex(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function nx(i,t,e,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ix(s)}function ix(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function sx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function mm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ba(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&mm(i,t,e,n,s,r,a,o)}function rx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ax(i,t)&&(co(i,t)&&co(t,i)&&ox(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||ua(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ua(i,t){return i.x===t.x&&i.y===t.y}function gm(i,t,e,n){let s=Nl(cn(i,t,e)),r=Nl(cn(i,t,n)),a=Nl(cn(e,n,i)),o=Nl(cn(e,n,t));return!!(s!==r&&a!==o||s===0&&Dl(i,e,t)||r===0&&Dl(i,n,t)||a===0&&Dl(e,i,n)||o===0&&Dl(e,t,n))}function Dl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nl(i){return i>0?1:i<0?-1:0}function ax(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function co(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function ox(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xm(i,t){let e=Nu(i.i,i.x,i.y),n=Nu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gp(i,t,e,n){let s=Nu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function xp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function hx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ux(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function wr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vp(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=wr(i[e]);for(let s in n)t[s]=n[s]}return t}function vp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}function jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ym(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function mx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function gx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ym(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=mx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _p(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Ap(i,t){return i.distance-t.distance}function zu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zu(r[a],t,e,!0)}}function yf(i,t,e,n){let s=wx(n);switch(e){case af:return i*t;case Ac:return i*t/s.components*s.byteLength;case Rc:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case of:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case Pc:return i*t*4/s.components*s.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:case Nc:return Math.max(i,16)*Math.max(t,8)/4;case Ic:case Dc:return Math.max(i,8)*Math.max(t,8)/2;case Uc:case Fc:case Bc:case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oc:case Po:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wx(i){switch(i){case oi:case ef:return{byteLength:1,components:1};case ga:case nf:case mi:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case Ji:case Ec:case li:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Rp,ku,Cp,Mr,Pp,pa,Js,An,De,_r,ma,Gu,Vu,Wu,Ip,Sr,Lp,Dp,Np,Up,Fp,Op,Bp,zp,Xu,qu,Hp,kp,Gp,Vp,Wp,Xp,qp,Yp,Kp,kl,Gl,Vl,ea,Wl,Xl,ql,Yl,Sc,Jp,Qp,as,Yu,Ku,Ju,bo,Qu,ju,Zu,Au,jp,$u,Rs,Qs,Eo,wo,Ei,_i,Kl,hn,bc,tf,ti,Zp,br,oi,ef,nf,ga,Ec,Ji,li,mi,wc,Tc,Er,sf,rf,af,of,Ai,ns,os,Ac,Rc,js,Cc,Pc,To,Ao,Ro,Co,Ic,Lc,Dc,Nc,Uc,Fc,Oc,Bc,zc,Po,Hc,kc,Gc,Vc,Wc,Xc,qc,Yc,Kc,Jc,Qc,jc,Zc,$c,th,eh,nh,ih,sh,rh,Io,ah,ka,Jl,zl,Ru,Cu,Pu,Iu,$p,Lo,tm,gi,yn,Ga,Va,Je,Hl,em,nm,im,sm,lf,rm,am,cf,hf,uf,ff,df,Si,na,mg,Bd,ia,hm,is,qn,Zh,Ql,vf,zt,Gn,Mf,X,tu,zd,_f,be,eu,Hd,kd,Ne,Hr,jl,vg,sa,Mg,iu,ei,Sf,Be,Zl,ni,qa,$l,_c,_e,kr,Oi,_g,Sg,Bs,ll,ui,Gd,Vd,Kn,ra,bg,Wd,Gr,_s,cl,Pa,Eg,wg,Xd,qd,Yd,Kd,Tg,Vr,su,ru,au,mn,Re,Ag,aa,dm,Bi,lr,ae,Yn,Ya,dr,zi,Ss,lu,bs,Wr,Xr,Jd,cu,hu,uu,fu,du,pu,Ka,Gi,Es,Hi,hl,qr,Yr,Kr,zs,Hs,cr,Ia,ul,fl,hr,Rg,Mn,dl,Cg,Oe,pr,Ja,ye,Pg,La,gu,Vi,Ig,Mi,xu,Jr,fi,Da,$i,pl,ml,ze,tc,$n,Wi,yu,Lg,Dg,ki,Ng,ss,ws,vu,gl,xl,mr,ii,jd,ur,yl,Zd,vl,Ml,_l,$d,tp,ep,Sl,bl,El,Mu,wl,np,Tl,Qt,Na,ip,sp,rp,Ua,Rl,_u,ap,Su,Qa,oa,la,op,Fg,ja,Gs,Qr,lp,Cl,cp,Og,Fa,Oa,ai,fr,Bg,Pl,Vs,hp,ec,ca,up,Lu,Il,Ll,Za,$a,wi,As,to,eo,On,Xi,qi,Ue,Ws,di,ha,nc,dp,pp,bu,Eu,wu,Yi,no,ic,io,sc,so,ro,ao,rc,ac,oo,Ki,Uu,es,uo,cx,xr,Ye,yr,nn,Xs,rs,ch,dx,px,Ti,oc,un,Tn,fo,lc,cc,qs,hc,uc,fc,dc,pi,Ys,pc,mc,gc,po,Ks,xc,yc,vm,vc,fa,mo,Tu,Sp,bp,go,Fl,Ol,ts,xo,ks,Ep,wp,kn,Fu,yo,vo,Ou,Mo,_o,vr,Zr,$r,da,Mc,gf,xx,xf,yx,vx,Mx,_x,Sx,bx,Ex,Bl,Bu,on,aS,Tp,So,bf,Hu,Ef=Zn(()=>{Rp=0,ku=1,Cp=2,Mr=1,Pp=2,pa=3,Js=0,An=1,De=2,_r=0,ma=1,Gu=2,Vu=3,Wu=4,Ip=5,Sr=100,Lp=101,Dp=102,Np=103,Up=104,Fp=200,Op=201,Bp=202,zp=203,Xu=204,qu=205,Hp=206,kp=207,Gp=208,Vp=209,Wp=210,Xp=211,qp=212,Yp=213,Kp=214,kl=0,Gl=1,Vl=2,ea=3,Wl=4,Xl=5,ql=6,Yl=7,Sc=0,Jp=1,Qp=2,as=0,Yu=1,Ku=2,Ju=3,bo=4,Qu=5,ju=6,Zu=7,Au="attached",jp="detached",$u=300,Rs=301,Qs=302,Eo=303,wo=304,Ei=1e3,_i=1001,Kl=1002,hn=1003,bc=1004,tf=1005,ti=1006,Zp=1007,br=1008,oi=1009,ef=1010,nf=1011,ga=1012,Ec=1013,Ji=1014,li=1015,mi=1016,wc=1017,Tc=1018,Er=1020,sf=35902,rf=35899,af=1021,of=1022,Ai=1023,ns=1026,os=1027,Ac=1028,Rc=1029,js=1030,Cc=1031,Pc=1033,To=33776,Ao=33777,Ro=33778,Co=33779,Ic=35840,Lc=35841,Dc=35842,Nc=35843,Uc=36196,Fc=37492,Oc=37496,Bc=37488,zc=37489,Po=37490,Hc=37491,kc=37808,Gc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Kc=37815,Jc=37816,Qc=37817,jc=37818,Zc=37819,$c=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,Io=36285,ah=36286,ka=2300,Jl=2301,zl=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402,$p=3200,Lo=0,tm=1,gi="",yn="srgb",Ga="srgb-linear",Va="linear",Je="srgb",Hl=7680,em=519,nm=512,im=513,sm=514,lf=515,rm=516,am=517,cf=518,hf=519,uf=35044,ff=35048,df="300 es",Si=2e3,na=2001;mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mg.Float16Array=Float16Array);Bd={},ia=null;hm={[kl]:kl,[Vl]:ql,[Wl]:Wl,[ea]:Xl,[Gl]:Gl,[ql]:Vl,[Yl]:Yl,[Xl]:ea},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=Math.PI/180,Ql=180/Math.PI;vf=class vf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vf.prototype.isVector2=!0;zt=vf,Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(u!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),C=Math.sin(v);m=Math.sin(m*v)/C,o=Math.sin(o*v)/C,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+M*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mf=class Mf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tu.copy(this).projectOnVector(t),this.sub(tu)}reflect(t){return this.sub(tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mf.prototype.isVector3=!0;X=Mf,tu=new X,zd=new Gn,_f=class _f{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],p=s[3],m=s[6],v=s[1],C=s[4],S=s[7],P=s[2],w=s[5],x=s[8];return r[0]=a*M+o*v+l*P,r[3]=a*p+o*C+l*w,r[6]=a*m+o*S+l*x,r[1]=c*M+h*v+u*P,r[4]=c*p+h*C+u*w,r[7]=c*m+h*S+u*x,r[2]=d*M+f*v+g*P,r[5]=d*p+f*C+g*w,r[8]=d*m+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eu.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eu.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_f.prototype.isMatrix3=!0;be=_f,eu=new be,Hd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ne=yg();jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=Wa("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ts(e[n]/255)*255):e[n]=Ts(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vg=0,sa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nu(s[a].image)):r.push(nu(s[a]))}else r=nu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Mg=0,iu=new X,ei=class i extends is{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=ti,a=br,o=Ai,l=oi,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Cs(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=$u;ei.DEFAULT_ANISOTROPY=1;Sf=class Sf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,S=(f+1)/2,P=(m+1)/2,w=(h+d)/4,x=(u+M)/4,y=(g+p)/4;return C>S&&C>P?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=w/n,r=x/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sf.prototype.isVector4=!0;Be=Sf,Zl=class extends is{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qa=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$l=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},_c=class _c{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,M,p)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,M,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=M,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _c().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/kr.setFromMatrixColumn(t,0).length(),r=1/kr.setFromMatrixColumn(t,1).length(),a=1/kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d+M*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,M=c*u;e[0]=d-M*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,M=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+M,e[1]=l*u,e[5]=M*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-M*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+M,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_g,t,Sg)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Bs.crossVectors(n,ui),Bs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Bs.crossVectors(n,ui)),Bs.normalize(),ll.crossVectors(ui,Bs),s[0]=Bs.x,s[4]=ll.x,s[8]=ui.x,s[1]=Bs.y,s[5]=ll.y,s[9]=ui.y,s[2]=Bs.z,s[6]=ll.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],m=n[14],v=n[3],C=n[7],S=n[11],P=n[15],w=s[0],x=s[4],y=s[8],D=s[12],_=s[1],H=s[5],V=s[9],z=s[13],j=s[2],J=s[6],rt=s[10],$=s[14],ft=s[3],st=s[7],pt=s[11],Pt=s[15];return r[0]=a*w+o*_+l*j+c*ft,r[4]=a*x+o*H+l*J+c*st,r[8]=a*y+o*V+l*rt+c*pt,r[12]=a*D+o*z+l*$+c*Pt,r[1]=h*w+u*_+d*j+f*ft,r[5]=h*x+u*H+d*J+f*st,r[9]=h*y+u*V+d*rt+f*pt,r[13]=h*D+u*z+d*$+f*Pt,r[2]=g*w+M*_+p*j+m*ft,r[6]=g*x+M*H+p*J+m*st,r[10]=g*y+M*V+p*rt+m*pt,r[14]=g*D+M*z+p*$+m*Pt,r[3]=v*w+C*_+S*j+P*ft,r[7]=v*x+C*H+S*J+P*st,r[11]=v*y+C*V+S*rt+P*pt,r[15]=v*D+C*z+S*$+P*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],M=t[7],p=t[11],m=t[15],v=l*f-c*d,C=o*f-c*u,S=o*d-l*u,P=a*f-c*h,w=a*d-l*h,x=a*u-o*h;return e*(M*v-p*C+m*S)-n*(g*v-p*P+m*w)+s*(g*C-M*P+m*x)-r*(g*S-M*w+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],M=t[13],p=t[14],m=t[15],v=e*o-n*a,C=e*l-s*a,S=e*c-r*a,P=n*l-s*o,w=n*c-r*o,x=s*c-r*l,y=h*M-u*g,D=h*p-d*g,_=h*m-f*g,H=u*p-d*M,V=u*m-f*M,z=d*m-f*p,j=v*z-C*V+S*H+P*_-w*D+x*y;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/j;return t[0]=(o*z-l*V+c*H)*J,t[1]=(s*V-n*z-r*H)*J,t[2]=(M*x-p*w+m*P)*J,t[3]=(d*w-u*x-f*P)*J,t[4]=(l*_-a*z-c*D)*J,t[5]=(e*z-s*_+r*D)*J,t[6]=(p*S-g*x-m*C)*J,t[7]=(h*x-d*S+f*C)*J,t[8]=(a*V-o*_+c*y)*J,t[9]=(n*_-e*V-r*y)*J,t[10]=(g*w-M*S+m*v)*J,t[11]=(u*S-h*w-f*v)*J,t[12]=(o*D-a*H-l*y)*J,t[13]=(e*H-n*D+s*y)*J,t[14]=(M*C-g*P-p*v)*J,t[15]=(h*P-u*C+d*v)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,M=a*h,p=a*u,m=o*u,v=l*c,C=l*h,S=l*u,P=n.x,w=n.y,x=n.z;return s[0]=(1-(M+m))*P,s[1]=(f+S)*P,s[2]=(g-C)*P,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(d+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(g+C)*x,s[9]=(p-v)*x,s[10]=(1-(d+M))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=kr.set(s[0],s[1],s[2]).length(),o=kr.set(s[4],s[5],s[6]).length(),l=kr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let c=1/a,h=1/o,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===na)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Si,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===Si)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===na)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_c.prototype.isMatrix4=!0;_e=_c,kr=new X,Oi=new _e,_g=new X(0,0,0),Sg=new X(1,1,1),Bs=new X,ll=new X,ui=new X,Gd=new _e,Vd=new Gn,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bg=0,Wd=new X,Gr=new Gn,_s=new _e,cl=new X,Pa=new X,Eg=new X,wg=new Gn,Xd=new X(1,0,0),qd=new X(0,1,0),Yd=new X(0,0,1),Kd={type:"added"},Tg={type:"removed"},Vr={type:"childadded",child:null},su={type:"childremoved",child:null},ru=!0,au=!0,mn=class i extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Kn,n=new Gn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new be}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ru,this.matrixWorldAutoUpdate=au,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gr.setFromAxisAngle(t,e),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(t,e){return Gr.setFromAxisAngle(t,e),this.quaternion.premultiply(Gr),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cl.copy(t):cl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Pa,cl,this.up):_s.lookAt(cl,Pa,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(_s),this.quaternion.premultiply(Gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tg),su.child=t,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,Eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ru}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ru=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au=t}};mn.DEFAULT_UP=new X(0,1,0);Re=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ag={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),m=this._getHandJoint(c,M);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},lr={h:0,s:0,l:0};ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=xg(t,1),e=Ce(e,0,1),n=Ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ou(a,r,t+1/3),this.g=ou(a,r,t),this.b=ou(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=dm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Ne.workingToColorSpace(Yn.copy(this),t),Math.round(Ce(Yn.r*255,0,255))*65536+Math.round(Ce(Yn.g*255,0,255))*256+Math.round(Ce(Yn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=yn){Ne.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(lr),Bi.s===0&&(Bi.h=lr.h),lr.s===0&&(lr.h=Bi.h);let n=$h(Bi.h,lr.h,e),s=$h(Bi.s,lr.s,e),r=$h(Bi.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ae;ae.NAMES=dm;Ya=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zi=new X,Ss=new X,lu=new X,bs=new X,Wr=new X,Xr=new X,Jd=new X,cu=new X,hu=new X,uu=new X,fu=new Be,du=new Be,pu=new Be,Ka=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zi.subVectors(s,e),Ss.subVectors(n,e),lu.subVectors(t,e);let a=zi.dot(zi),o=zi.dot(Ss),l=zi.dot(lu),c=Ss.dot(Ss),h=Ss.dot(lu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(a,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fu.setScalar(0),du.setScalar(0),pu.setScalar(0),fu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,n),pu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fu,r.x),a.addScaledVector(du,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(t,e,n,s){return zi.subVectors(n,e),Ss.subVectors(t,e),zi.cross(Ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),zi.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wr.subVectors(s,n),Xr.subVectors(r,n),cu.subVectors(t,n);let l=Wr.dot(cu),c=Xr.dot(cu);if(l<=0&&c<=0)return e.copy(n);hu.subVectors(t,s);let h=Wr.dot(hu),u=Xr.dot(hu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Wr,a);uu.subVectors(t,r);let f=Wr.dot(uu),g=Xr.dot(uu);if(g>=0&&f<=g)return e.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Xr,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Jd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Jd,o);let m=1/(p+M+d);return a=M*m,o=d*m,e.copy(n).addScaledVector(Wr,a).addScaledVector(Xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(t.matrixWorld),this.union(hl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ia),ul.subVectors(this.max,Ia),qr.subVectors(t.a,Ia),Yr.subVectors(t.b,Ia),Kr.subVectors(t.c,Ia),!mu(Rg,qr,Yr,Kr,ul)))return!1;zs.subVectors(Yr,qr),Hs.subVectors(Kr,Yr),cr.subVectors(qr,Kr);let e=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-cr.z,cr.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,cr.z,0,-cr.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-cr.y,cr.x,0];return mu(e,qr,Yr,Kr,ul)?(fl.crossVectors(zs,Hs),e=[fl.x,fl.y,fl.z],mu(e,qr,Yr,Kr,ul)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Es=[new X,new X,new X,new X,new X,new X,new X,new X],Hi=new X,hl=new Gi,qr=new X,Yr=new X,Kr=new X,zs=new X,Hs=new X,cr=new X,Ia=new X,ul=new X,fl=new X,hr=new X,Rg=[1,0,0,0,1,0,0,0,1];Mn=new X,dl=new zt,Cg=0,Oe=class extends is{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uf,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dl.fromBufferAttribute(this,e),dl.applyMatrix3(t),this.setXY(e,dl.x,dl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):um(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fm(t,this.array)}},pr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ja=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ye=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pg=new Gi,La=new X,gu=new X,Vi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(gu)),this.expandByPoint(La.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ig=0,Mi=new _e,xu=new mn,Jr=new X,fi=new Gi,Da=new Gi,$i=new X,pl=new X,ml=new X,ze=class i extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pg(t)?Ja:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return xu.lookAt(t),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,fi.min),ml.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(pl.addVectors(fi.min,Da.min),ml.addVectors(fi.max,Da.max),fi.expandByPoint(pl),fi.expandByPoint(ml)):(fi.expandByPoint(Da.min),fi.expandByPoint(Da.max))}fi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared($i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$i.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(t,c),$i.add(Jr)),s=Math.max(s,n.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new X,l[D]=new X;let h=new X,u=new X,d=new X,f=new zt,g=new zt,M=new zt,p=new X,m=new X;function v(D,_,H){c[D]=c[_]=c[H]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,_),d.fromBufferAttribute(n,H),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,_),M.fromBufferAttribute(r,H),u.sub(h),d.sub(h),g.sub(f),M.sub(f);let V=1/(g.x*M.y-M.x*g.y);isFinite(V)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(V),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(V),o[D].add(p),o[_].add(p),o[H].add(p),l[D].add(m),l[_].add(m),l[H].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,_=C.length;D<_;++D){let H=C[D],V=H.start,z=H.count;for(let j=V,J=Math.min(t.count,V+z);j<J;j+=3)v(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let S=new X,P=new X,w=new X,x=new X;function y(D){w.fromBufferAttribute(s,D),x.copy(w);let _=o[D];S.copy(_),S.sub(w.multiplyScalar(w.dot(_))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),P.crossVectors(x,_);let V=P.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,V)}for(let D=0,_=n.count;D<_;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Oe(d,h,u)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};$n=new X,Wi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?lh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):um(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fm(t,this.data.array)}},yu=new X,Lg=new X,Dg=new be,ki=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yu.subVectors(n,e).cross(Lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dg.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ng=0,ss=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ma,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=qu,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ki().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=new X,vu=new X,gl=new X,xl=new X,mr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ws)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ws.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ws.copy(this.origin).addScaledVector(this.direction,e),ws.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vu.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),xl.copy(this.origin).sub(vu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(gl,d),f}intersectSphere(t,e){if(t.radius<0)return null;ws.subVectors(t.center,this.origin);let n=ws.dot(this.direction),s=ws.dot(ws)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ws)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,p=e.z-a.z,m=n.x-a.x,v=n.y-a.y,C=n.z-a.z,S=Math.abs(l),P=Math.abs(c),w=Math.abs(h),x,y,D,_,H,V,z,j,J,rt,$,ft;if(S>=P&&S>=w?(D=l,V=u,J=g,ft=m,l>=0?(x=c,y=h,_=d,H=f,z=M,j=p,rt=v,$=C):(x=h,y=c,_=f,H=d,z=p,j=M,rt=C,$=v)):P>=w?(D=c,V=d,J=M,ft=v,c>=0?(x=h,y=l,_=f,H=u,z=p,j=g,rt=C,$=m):(x=l,y=h,_=u,H=f,z=g,j=p,rt=m,$=C)):(D=h,V=f,J=p,ft=C,h>=0?(x=l,y=c,_=u,H=d,z=g,j=M,rt=m,$=v):(x=c,y=l,_=d,H=u,z=M,j=g,rt=v,$=m)),D===0)return null;let st=x/D,pt=y/D,Pt=1/D,xt=_-st*V,It=H-pt*V,I=z-st*J,L=j-pt*J,E=rt-st*ft,A=$-pt*ft,b=E*L-A*I,N=xt*A-It*E,Z=I*It-L*xt;if(s){if(b<0||N<0||Z<0)return null}else if((b<0||N<0||Z<0)&&(b>0||N>0||Z>0))return null;let tt=b+N+Z;if(tt===0)return null;let nt=Pt*(b*V+N*J+Z*ft);return(tt>0?nt<0:nt>0)?null:this.at(nt/tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new _e,ur=new mr,yl=new Vi,Zd=new X,vl=new X,Ml=new X,_l=new X,$d=new X,tp=new X,ep=new X,Sl=new zt,bl=new zt,El=new zt,Mu=new Be,wl=new Be,np=new X,Tl=new X,Qt=class extends mn{constructor(t=new ze,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Mu.fromBufferAttribute(a[c],e),o?wl.addScaledVector(Mu,u):wl.addScaledVector(Mu.sub(n),u))}n.add(wl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),ur.copy(t.ray).recast(t.near),!(yl.containsPoint(ur.origin)===!1&&(ur.intersectSphere(yl,Zd)===null||ur.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),ur.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ur)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=v,P=C;S<P;S+=3){let w=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=Al(this,m,t,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){let v=o.getX(p),C=o.getX(p+1),S=o.getX(p+2);s=Al(this,a,t,n,c,h,u,v,C,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let p=d[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),C=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=v,P=C;S<P;S+=3){let w=S,x=S+1,y=S+2;s=Al(this,m,t,n,c,h,u,w,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,m=M;p<m;p+=3){let v=p,C=p+1,S=p+2;s=Al(this,a,t,n,c,h,u,v,C,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Na=new Be,ip=new Be,sp=new Be,rp=new Be,Ua=new Be,Rl=new X,_u=new Vi,ap=new _e,Su=new mr,Qa=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(s),t.ray.intersectsSphere(_u)!==!1&&(ap.copy(s).invert(),Su.copy(t.ray).applyMatrix4(ap),!(this.boundingBox!==null&&Su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Su)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ua.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ua),n.x=Ua.x,n.y=Ua.y,n.z=Ua.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,t),sp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Na.copy(e),e.set(0,0,0,0)):(Na.set(e.x,e.y,e.z,1),e.set(0,0,0)),Na.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sp.getComponent(r);if(a!==0){let o=ip.getComponent(r);rp.copy(Na).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(rp,a)}}return e.isVector4&&(e.w=Na.w),e.applyMatrix4(this.bindMatrixInverse)}},oa=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},la=class extends ei{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new _e,Fg=new _e,ja=class i{constructor(t=[],e=[]){this.uuid=Cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new _e;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Fg;op.multiplyMatrices(o,e[r]),op.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new la(e,t,t,Ai,li);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(xe("Skeleton: No bone found with UUID:",r),a=new oa),this.bones.push(a),this.boneInverses.push(new _e().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Gs=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new _e,lp=new _e,Cl=[],cp=new Gi,Og=new _e,Fa=new Qt,Oa=new Vi,ai=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Og)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),cp.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),Oa.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),lp.multiplyMatrices(n,Qr),Fa.matrixWorld=lp,Fa.raycast(t,Cl);for(let a=0,o=Cl.length;a<o;a++){let l=Cl[a];l.instanceId=r,l.object=this,e.push(l)}Cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(s*this.count),s,this.count,Ac,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fr=new Vi,Bg=new zt(.5,.5),Pl=new X,Vs=class{constructor(t=new ki,e=new ki,n=new ki,s=new ki,r=new ki,a=new ki){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],M=r[9],p=r[10],m=r[11],v=r[12],C=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,m-g,P-v).normalize(),s[1].setComponents(c+a,f+h,m+g,P+v).normalize(),s[2].setComponents(c+o,f+u,m+M,P+C).normalize(),s[3].setComponents(c-o,f-u,m-M,P-C).normalize(),n)s[4].setComponents(l,d,p,S).normalize(),s[5].setComponents(c-l,f-d,m-p,P-S).normalize();else if(s[4].setComponents(c-l,f-d,m-p,P-S).normalize(),e===Si)s[5].setComponents(c+l,f+d,m+p,P+S).normalize();else if(e===na)s[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(t){fr.center.set(0,0,0);let e=Bg.distanceTo(t.center);return fr.radius=.7071067811865476+e,fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pl.x=s.normal.x>0?t.max.x:t.min.x,Pl.y=s.normal.y>0?t.max.y:t.min.y,Pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new _e,ec=class i{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},ca=class extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},up=new _e,Lu=new mr,Il=new Vi,Ll=new X,Za=class extends mn{constructor(t=new ze,e=new ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,t.ray.intersectsSphere(Il)===!1)return;up.copy(s).invert(),Lu.copy(t.ray).applyMatrix4(up);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,M=f;g<M;g++){let p=c.getX(g);Ll.fromBufferAttribute(u,p),fp(Ll,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,M=f;g<M;g++)Ll.fromBufferAttribute(u,g),fp(Ll,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$a=class extends ei{constructor(t=[],e=Rs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wi=class extends ei{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},As=class extends ei{constructor(t,e,n=Ji,s,r,a,o=hn,l=hn,c,h=ns,u=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends As{constructor(t,e=Ji,n=Rs,s,r,a=hn,o=hn,l,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(M,p,m,v,C,S,P,w,x,y,D){let _=S/x,H=P/y,V=S/2,z=P/2,j=w/2,J=x+1,rt=y+1,$=0,ft=0,st=new X;for(let pt=0;pt<rt;pt++){let Pt=pt*H-z;for(let xt=0;xt<J;xt++){let It=xt*_-V;st[M]=It*v,st[p]=Pt*C,st[m]=j,c.push(st.x,st.y,st.z),st[M]=0,st[p]=0,st[m]=w>0?1:-1,h.push(st.x,st.y,st.z),u.push(xt/x),u.push(1-pt/y),$+=1}}for(let pt=0;pt<y;pt++)for(let Pt=0;Pt<x;Pt++){let xt=d+Pt+J*pt,It=d+Pt+J*(pt+1),I=d+(Pt+1)+J*(pt+1),L=d+(Pt+1)+J*pt;l.push(xt,It,L),l.push(It,I,L),ft+=6}o.addGroup(f,ft,D),f+=ft,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,M=s+1,p=new X,m=new X;for(let v=0;v<=g;v++){let C=0,S=0,P=0,w=0;if(v<=n){let D=v/n,_=D*Math.PI/2;S=-h-t*Math.cos(_),P=t*Math.sin(_),w=-t*Math.cos(_),C=D*u}else if(v<=n+r){let D=(v-n)/r;S=-h+D*e,P=t,w=0,C=u+D*d}else{let D=(v-n-r)/n,_=D*Math.PI/2;S=h+t*Math.sin(_),P=t*Math.cos(_),w=t*Math.sin(_),C=u+d+D*u}let x=Math.max(0,Math.min(1,C/f)),y=0;v===0?y=-.5/s:v===g&&(y=.5/s);for(let D=0;D<=s;D++){let _=D/s,H=_*Math.PI*2,V=Math.sin(H),z=Math.cos(H);m.x=-P*z,m.y=S,m.z=P*V,o.push(m.x,m.y,m.z),p.set(-P*z,w,P*V),p.normalize(),l.push(p.x,p.y,p.z),c.push(_+y,x)}if(v>0){let D=(v-1)*M;for(let _=0;_<s;_++){let H=D+_,V=D+_+1,z=v*M+_,j=v*M+_+1;a.push(H,V,z),a.push(V,j,z)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,M=[],p=n/2,m=0;v(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function v(){let S=new X,P=new X,w=0,x=(e-t)/n;for(let y=0;y<=r;y++){let D=[],_=y/r,H=_*(e-t)+t;for(let V=0;V<=s;V++){let z=V/s,j=z*l+o,J=Math.sin(j),rt=Math.cos(j);P.x=H*J,P.y=-_*n+p,P.z=H*rt,u.push(P.x,P.y,P.z),S.set(J,x,rt).normalize(),d.push(S.x,S.y,S.z),f.push(z,1-_),D.push(g++)}M.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let _=M[D][y],H=M[D+1][y],V=M[D+1][y+1],z=M[D][y+1];(t>0||D!==0)&&(h.push(_,H,z),w+=3),(e>0||D!==r-1)&&(h.push(H,V,z),w+=3)}c.addGroup(m,w,0),m+=w}function C(S){let P=g,w=new zt,x=new X,y=0,D=S===!0?t:e,_=S===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*_,0),d.push(0,_,0),f.push(.5,.5),g++;let H=g;for(let V=0;V<=s;V++){let j=V/s*l+o,J=Math.cos(j),rt=Math.sin(j);x.x=D*rt,x.y=p*_,x.z=D*J,u.push(x.x,x.y,x.z),d.push(0,_,0),w.x=J*.5+.5,w.y=rt*.5*_+.5,f.push(w.x,w.y),g++}for(let V=0;V<s;V++){let z=P+V,j=H+V;S===!0?h.push(j,j+1,z):h.push(j+1,j,z),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class i extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new zt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new _e;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends di{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nc=class extends ha{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};dp=new X,pp=new X,bu=new pf,Eu=new pf,wu=new pf,Yi=class extends di{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),bu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,M,p),Eu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,M,p),wu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Eu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bu.calc(l),Eu.calc(l),wu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};no=class extends di{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ha(t,s.x,r.x,a.x,o.x),Ha(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ic=class extends di{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ha(t,s.x,r.x,a.x,o.x),Ha(t,s.y,r.y,a.y,o.y),Ha(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends di{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sc=class extends di{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends di{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends di{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y),za(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(mp(o,l.x,c.x,h.x,u.x),mp(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:Yi,CubicBezierCurve:no,CubicBezierCurve3:ic,EllipseCurve:ha,LineCurve:io,LineCurve3:sc,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:ao}),ac=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends ac{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new io(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new so(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new no(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ha(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ki=class extends oo{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new oo().fromJSON(s))}return this}};Uu=class{static triangulate(t,e,n=2){return qg(t,e,n)}},es=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xp(t),yp(n,t);let a=t.length;e.forEach(xp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yp(n,e[l]);let o=Uu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};uo=class i extends ze{constructor(t=new Ki([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:cx,C,S=!1,P,w,x,y;if(m){C=m.getSpacedPoints(h),S=!0,d=!1;let ut=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,ut),w=new X,x=new X,y=new X}d||(p=0,f=0,g=0,M=0);let D=o.extractPoints(c),_=D.shape,H=D.holes;!es.isClockWise(_)&&(_=_.reverse());for(let ut=0,Et=H.length;ut<Et;ut++){let U=H[ut];es.isClockWise(U)&&(H[ut]=U.reverse())}function z(ut){let U=10000000000000001e-36,K=ut[0];for(let k=1;k<=ut.length;k++){let et=k%ut.length,it=ut[et],gt=it.x-K.x,ct=it.y-K.y,at=gt*gt+ct*ct,B=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(K.x),Math.abs(K.y)),Wt=U*B*B;if(at<=Wt){ut.splice(et,1),k--;continue}K=it}}z(_),H.forEach(z);let j=H.length,J=_;for(let ut=0;ut<j;ut++){let Et=H[ut];_=_.concat(Et)}function rt(ut,Et,U){return Et||Me("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(Et,U)}let $=_.length;function ft(ut,Et,U){let K,k,et,it=ut.x-Et.x,gt=ut.y-Et.y,ct=U.x-ut.x,at=U.y-ut.y,B=it*it+gt*gt,Wt=it*at-gt*ct;if(Math.abs(Wt)>Number.EPSILON){let Ot=Math.sqrt(B),yt=Math.sqrt(ct*ct+at*at),At=Et.x-gt/Ot,wt=Et.y+it/Ot,Bt=U.x-at/yt,Ht=U.y+ct/yt,F=((Bt-At)*at-(Ht-wt)*ct)/(it*at-gt*ct);K=At+it*F-ut.x,k=wt+gt*F-ut.y;let T=K*K+k*k;if(T<=2)return new zt(K,k);et=Math.sqrt(T/2)}else{let Ot=!1;it>Number.EPSILON?ct>Number.EPSILON&&(Ot=!0):it<-Number.EPSILON?ct<-Number.EPSILON&&(Ot=!0):Math.sign(gt)===Math.sign(at)&&(Ot=!0),Ot?(K=-gt,k=it,et=Math.sqrt(B)):(K=it,k=gt,et=Math.sqrt(B/2))}return new zt(K/et,k/et)}let st=[];for(let ut=0,Et=J.length,U=Et-1,K=ut+1;ut<Et;ut++,U++,K++)U===Et&&(U=0),K===Et&&(K=0),st[ut]=ft(J[ut],J[U],J[K]);let pt=[],Pt,xt=st.concat();for(let ut=0,Et=j;ut<Et;ut++){let U=H[ut];Pt=[];for(let K=0,k=U.length,et=k-1,it=K+1;K<k;K++,et++,it++)et===k&&(et=0),it===k&&(it=0),Pt[K]=ft(U[K],U[et],U[it]);pt.push(Pt),xt=xt.concat(Pt)}let It;if(p===0)It=es.triangulateShape(J,H);else{let ut=[],Et=[];for(let U=0;U<p;U++){let K=U/p,k=f*Math.cos(K*Math.PI/2),et=g*Math.sin(K*Math.PI/2)+M;for(let it=0,gt=J.length;it<gt;it++){let ct=rt(J[it],st[it],et);N(ct.x,ct.y,-k),K===0&&ut.push(ct)}for(let it=0,gt=j;it<gt;it++){let ct=H[it];Pt=pt[it];let at=[];for(let B=0,Wt=ct.length;B<Wt;B++){let Ot=rt(ct[B],Pt[B],et);N(Ot.x,Ot.y,-k),K===0&&at.push(Ot)}K===0&&Et.push(at)}}It=es.triangulateShape(ut,Et)}let I=It.length,L=g+M;for(let ut=0;ut<$;ut++){let Et=d?rt(_[ut],xt[ut],L):_[ut];S?(x.copy(P.normals[0]).multiplyScalar(Et.x),w.copy(P.binormals[0]).multiplyScalar(Et.y),y.copy(C[0]).add(x).add(w),N(y.x,y.y,y.z)):N(Et.x,Et.y,0)}for(let ut=1;ut<=h;ut++)for(let Et=0;Et<$;Et++){let U=d?rt(_[Et],xt[Et],L):_[Et];S?(x.copy(P.normals[ut]).multiplyScalar(U.x),w.copy(P.binormals[ut]).multiplyScalar(U.y),y.copy(C[ut]).add(x).add(w),N(y.x,y.y,y.z)):N(U.x,U.y,u/h*ut)}for(let ut=p-1;ut>=0;ut--){let Et=ut/p,U=f*Math.cos(Et*Math.PI/2),K=g*Math.sin(Et*Math.PI/2)+M;for(let k=0,et=J.length;k<et;k++){let it=rt(J[k],st[k],K);N(it.x,it.y,u+U)}for(let k=0,et=H.length;k<et;k++){let it=H[k];Pt=pt[k];for(let gt=0,ct=it.length;gt<ct;gt++){let at=rt(it[gt],Pt[gt],K);S?N(at.x,at.y+C[h-1].y,C[h-1].x+U):N(at.x,at.y,u+U)}}}E(),A();function E(){let ut=s.length/3;if(d){let Et=0,U=$*Et;for(let K=0;K<I;K++){let k=It[K];Z(k[2]+U,k[1]+U,k[0]+U)}Et=h+p*2,U=$*Et;for(let K=0;K<I;K++){let k=It[K];Z(k[0]+U,k[1]+U,k[2]+U)}}else{for(let Et=0;Et<I;Et++){let U=It[Et];Z(U[2],U[1],U[0])}for(let Et=0;Et<I;Et++){let U=It[Et];Z(U[0]+$*h,U[1]+$*h,U[2]+$*h)}}n.addGroup(ut,s.length/3-ut,0)}function A(){let ut=s.length/3,Et=0;b(J,Et),Et+=J.length;for(let U=0,K=H.length;U<K;U++){let k=H[U];b(k,Et),Et+=k.length}n.addGroup(ut,s.length/3-ut,1)}function b(ut,Et){let U=ut.length;for(;--U>=0;){let K=U,k=U-1;k<0&&(k=ut.length-1);for(let et=0,it=h+p*2;et<it;et++){let gt=$*et,ct=$*(et+1),at=Et+K+gt,B=Et+k+gt,Wt=Et+k+ct,Ot=Et+K+ct;tt(at,B,Wt,Ot)}}}function N(ut,Et,U){l.push(ut),l.push(Et),l.push(U)}function Z(ut,Et,U){nt(ut),nt(Et),nt(U);let K=s.length/3,k=v.generateTopUV(n,s,K-3,K-2,K-1);Dt(k[0]),Dt(k[1]),Dt(k[2])}function tt(ut,Et,U,K){nt(ut),nt(Et),nt(K),nt(Et),nt(U),nt(K);let k=s.length/3,et=v.generateSideWallUV(n,s,k-6,k-3,k-2,k-1);Dt(et[0]),Dt(et[1]),Dt(et[3]),Dt(et[1]),Dt(et[2]),Dt(et[3])}function nt(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function Dt(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rc[s.type]().fromJSON(s)),new i(n,t.options)}},cx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,a),new zt(o,l),new zt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],M=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new zt(a,1-l),new zt(c,1-u),new zt(d,1-g),new zt(M,1-m)]:[new zt(o,1-l),new zt(h,1-u),new zt(f,1-g),new zt(p,1-m)]}};xr=class i extends ze{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new X,d=new zt,f=new X,g=new X,M=new X,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(g)}for(let v=0;v<=e;v++){let C=n+v*h*s,S=Math.sin(C),P=Math.cos(C);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*S,u.y=t[w].y,u.z=t[w].x*P,a.push(u.x,u.y,u.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let x=l[3*w+0]*S,y=l[3*w+1],D=l[3*w+0]*P;c.push(x,y,D)}}for(let v=0;v<e;v++)for(let C=0;C<t.length-1;C++){let S=C+v*t.length,P=S,w=S+t.length,x=S+t.length+1,y=S+1;r.push(P,w,y),r.push(x,y,w)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ye=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],M=[],p=[];for(let m=0;m<h;m++){let v=m*d-a;for(let C=0;C<c;C++){let S=C*u-r;g.push(S,-v,0),M.push(0,0,1),p.push(C/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let C=v+c*m,S=v+c*(m+1),P=v+1+c*(m+1),w=v+1+c*m;f.push(C,S,w),f.push(S,P,w)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(M,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yr=class i extends ze{constructor(t=new Ki([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;es.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];es.isClockWise(v)===!0&&(g[p]=v.reverse())}let M=es.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=M.length;p<m;p++){let v=M[p],C=v[0]+u,S=v[1]+u,P=v[2]+u;n.push(C,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ux(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};nn=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new X,d=new X,f=[],g=[],M=[],p=[];for(let m=0;m<=n;m++){let v=[],C=m/n,S=a+C*o,P=t*Math.cos(S),w=Math.sqrt(t*t-P*P),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let D=y/e,_=s+D*r;u.x=-w*Math.cos(_),u.y=P,u.z=w*Math.sin(_),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(D+x,1-C),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let C=h[m][v+1],S=h[m][v],P=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(C,S,w),(m!==n-1||l<Math.PI)&&f.push(S,P,w)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(M,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xs=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new X,f=new X,g=new X;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let m=(s+1)*M+p-1,v=(s+1)*(M-1)+p-1,C=(s+1)*(M-1)+p,S=(s+1)*M+p;l.push(m,v,S),l.push(v,C,S)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rs=class i extends ze{constructor(t=new ro(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,l=new X,c=new zt,h=new X,u=[],d=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function M(){for(let C=0;C<e;C++)p(C);p(r===!1?e:0),v(),m()}function p(C){h=t.getPointAt(C/e,h);let S=a.normals[C],P=a.binormals[C];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,y=Math.sin(x),D=-Math.cos(x);l.x=D*S.x+y*P.x,l.y=D*S.y+y*P.y,l.z=D*S.z+y*P.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let C=1;C<=e;C++)for(let S=1;S<=s;S++){let P=(s+1)*(C-1)+(S-1),w=(s+1)*C+(S-1),x=(s+1)*C+S,y=(s+1)*(C-1)+S;g.push(P,w,y),g.push(w,x,y)}}function v(){for(let C=0;C<=e;C++)for(let S=0;S<=s;S++)c.x=C/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};ch={clone:wr,merge:Jn},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=fx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oc=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends un{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},fo=class extends ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hc=class extends qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,o=2*e-n;break;case Iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=t,l=2*n-e;break;case Iu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),M=g*g,p=M*g,m=-d*p+2*d*M-d*g,v=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*g+1,C=(-1-f)*p+(1.5+f)*M+.5*g,S=f*p-f*M;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+v*a[c+P]+C*a[l+P]+S*a[u+P];return r}},uc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},fc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dc=class extends qs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),M=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[c+g],p=a[l+g],m=f*d+g*2,v=u[m],C=u[m+1],S=t*d+g*2,P=h[S],w=h[S+1],x=gx(n,e,v,P,s);r[g]=ym(x,M,C,w,p)}return r}};pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ul(t.settings)&&(n.settings={inTangents:jr(t.settings.inTangents,Array),outTangents:jr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case zl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ul(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ul(this.settings)&&(_p(this.settings.inTangents,t),_p(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&gg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=e[u+g];if(M!==e[d+g]||M!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Jl;Ys=class extends pi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=ka;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;pc=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}};pc.prototype.ValueTypeName="color";mc=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="number";gc=class extends qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},po=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;Ks=class extends pi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ka;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends pi{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="vector";yc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vm=new yc,vc=class{constructor(t){this.manager=t!==void 0?t:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";fa=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},mo=class extends fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new _e,Sp=new X,bp=new X,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===na||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fl=new X,Ol=new Gn,ts=new X,xo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fl,Ol,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fl,Ol,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new X,Ep=new zt,wp=new zt,kn=class extends xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,wp),e.subVectors(wp,Ep)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fu=class extends go{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},yo=class extends fa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},vo=class extends xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ou=class extends go{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_o=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},vr=class extends tc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Zr=-90,$r=1,da=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Zr,$r,t,e);s.layers=this.layers,this.add(s);let r=new kn(Zr,$r,t,e);r.layers=this.layers,this.add(r);let a=new kn(Zr,$r,t,e);a.layers=this.layers,this.add(a);let o=new kn(Zr,$r,t,e);o.layers=this.layers,this.add(o);let l=new kn(Zr,$r,t,e);l.layers=this.layers,this.add(l);let c=new kn(Zr,$r,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},gf="\\[\\]\\.:\\/",xx=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",yx="[^"+gf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",xf),Mx=/(WCOD+)?/.source.replace("WCOD",yx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),bx=new RegExp("^"+vx+Mx+_x+Sx+"$"),Ex=["material","materials","bones","map"],Bl=["__proto__","constructor","prototype"],Bu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=bx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ex.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bl.includes(n)||Bl.includes(e.objectIndex)||Bl.includes(s)||Bl.includes(r)){Me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Bu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];aS=new Float32Array(1),Tp=new _e,So=class{constructor(t,e,n=0,s=1/0){this.ray=new mr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(t,e=!0,n=[]){return zu(t,this,n,e),n.sort(Ap),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)zu(t[s],this,n,e);return n.sort(Ap),n}};bf=class bf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};bf.prototype.isMatrix2=!0;Hu=bf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function km(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ax(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let M=d[f],p=d[g];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,M=d.length;g<M;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function dh(i,t,e){return new Uo(i,{minFilter:br,generateMipmaps:t,type:mi,colorSpace:Ga,depthBuffer:e})}function va(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:An,blending:_r,depthTest:!1,depthWrite:!1})}function Mm(i){return va(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(i){return va(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function c1(){return va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function u1(i,t,e,n,s,r){let a=new ae(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function M(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Rs||x===Qs||x===Eo||x===wo)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(P):w=t.get(w)}return w}function p(P){let w=P.background,x=f.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(P,x));let y=P.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==y){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Af(i)),x.renderTarget=g.fromTexture(w,y,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(P){let w=!1,x=M(P);x===null?C(a,o):x&&x.isColor&&(C(x,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,w){let x=M(w);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new On(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:wr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gm),c.material.toneMapped=Ne.getTransfer(x.colorSpace)!==Je,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Ye(2,2),new Ti({name:"BackgroundMaterial",uniforms:wr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,w){P.getRGB(hh,mf(i)),e.buffers.color.setClear(hh.r,hh.g,hh.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,w=1){a.set(P),o=w,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,C(a,o)},render:m,addToRenderList:v,dispose:S}}function f1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(H,V,z,j,J){let rt=!1,$=u(H,j,z,V);r!==$&&(r=$,c(r.object)),rt=f(H,j,z,J),rt&&g(H,j,z,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,S(H,V,z,j),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function u(H,V,z,j){let J=j.wireframe===!0,rt=n[V.id];rt===void 0&&(rt={},n[V.id]=rt);let $=H.isInstancedMesh===!0?H.id:0,ft=rt[$];ft===void 0&&(ft={},rt[$]=ft);let st=ft[z.id];st===void 0&&(st={},ft[z.id]=st);let pt=st[J];return pt===void 0&&(pt=d(l()),st[J]=pt),pt}function d(H){let V=[],z=[],j=[];for(let J=0;J<e;J++)V[J]=0,z[J]=0,j[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:j,object:H,attributes:{},index:null}}function f(H,V,z,j){let J=r.attributes,rt=V.attributes,$=0,ft=z.getAttributes();for(let st in ft)if(ft[st].location>=0){let Pt=J[st],xt=rt[st];if(xt===void 0&&(st==="instanceMatrix"&&H.instanceMatrix&&(xt=H.instanceMatrix),st==="instanceColor"&&H.instanceColor&&(xt=H.instanceColor)),Pt===void 0||Pt.attribute!==xt||xt&&Pt.data!==xt.data)return!0;$++}return r.attributesNum!==$||r.index!==j}function g(H,V,z,j){let J={},rt=V.attributes,$=0,ft=z.getAttributes();for(let st in ft)if(ft[st].location>=0){let Pt=rt[st];Pt===void 0&&(st==="instanceMatrix"&&H.instanceMatrix&&(Pt=H.instanceMatrix),st==="instanceColor"&&H.instanceColor&&(Pt=H.instanceColor));let xt={};xt.attribute=Pt,Pt&&Pt.data&&(xt.data=Pt.data),J[st]=xt,$++}r.attributes=J,r.attributesNum=$,r.index=j}function M(){let H=r.newAttributes;for(let V=0,z=H.length;V<z;V++)H[V]=0}function p(H){m(H,0)}function m(H,V){let z=r.newAttributes,j=r.enabledAttributes,J=r.attributeDivisors;z[H]=1,j[H]===0&&(i.enableVertexAttribArray(H),j[H]=1),J[H]!==V&&(i.vertexAttribDivisor(H,V),J[H]=V)}function v(){let H=r.newAttributes,V=r.enabledAttributes;for(let z=0,j=V.length;z<j;z++)V[z]!==H[z]&&(i.disableVertexAttribArray(z),V[z]=0)}function C(H,V,z,j,J,rt,$){$===!0?i.vertexAttribIPointer(H,V,z,J,rt):i.vertexAttribPointer(H,V,z,j,J,rt)}function S(H,V,z,j){M();let J=j.attributes,rt=z.getAttributes(),$=V.defaultAttributeValues;for(let ft in rt){let st=rt[ft];if(st.location>=0){let pt=J[ft];if(pt===void 0&&(ft==="instanceMatrix"&&H.instanceMatrix&&(pt=H.instanceMatrix),ft==="instanceColor"&&H.instanceColor&&(pt=H.instanceColor)),pt!==void 0){let Pt=pt.normalized,xt=pt.itemSize,It=t.get(pt);if(It===void 0)continue;let I=It.buffer,L=It.type,E=It.bytesPerElement,A=L===i.INT||L===i.UNSIGNED_INT||pt.gpuType===Ec;if(pt.isInterleavedBufferAttribute){let b=pt.data,N=b.isInterleavedBuffer===!0?b.stride:b.itemSize,Z=pt.offset;if(b.isInstancedInterleavedBuffer||b.isInstancedBufferAttribute){for(let tt=0;tt<st.locationSize;tt++)m(st.location+tt,b.meshPerAttribute);H.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let tt=0;tt<st.locationSize;tt++)p(st.location+tt);i.bindBuffer(i.ARRAY_BUFFER,I);for(let tt=0;tt<st.locationSize;tt++)C(st.location+tt,xt/st.locationSize,L,Pt,N*E,(Z+xt/st.locationSize*tt)*E,A)}else{if(pt.isInstancedBufferAttribute){for(let b=0;b<st.locationSize;b++)m(st.location+b,pt.meshPerAttribute);H.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let b=0;b<st.locationSize;b++)p(st.location+b);i.bindBuffer(i.ARRAY_BUFFER,I);for(let b=0;b<st.locationSize;b++)C(st.location+b,xt/st.locationSize,L,Pt,xt*E,xt/st.locationSize*b*E,A)}}else if($!==void 0){let Pt=$[ft];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(st.location,Pt);break;case 3:i.vertexAttrib3fv(st.location,Pt);break;case 4:i.vertexAttrib4fv(st.location,Pt);break;default:i.vertexAttrib1fv(st.location,Pt)}}}}v()}function P(){D();for(let H in n){let V=n[H];for(let z in V){let j=V[z];for(let J in j){let rt=j[J];for(let $ in rt)h(rt[$].object),delete rt[$];delete j[J]}}delete n[H]}}function w(H){if(n[H.id]===void 0)return;let V=n[H.id];for(let z in V){let j=V[z];for(let J in j){let rt=j[J];for(let $ in rt)h(rt[$].object),delete rt[$];delete j[J]}}delete n[H.id]}function x(H){for(let V in n){let z=n[V];for(let j in z){let J=z[j];if(J[H.id]===void 0)continue;let rt=J[H.id];for(let $ in rt)h(rt[$].object),delete rt[$];delete J[H.id]}}}function y(H){for(let V in n){let z=n[V],j=H.isInstancedMesh===!0?H.id:0,J=z[j];if(J!==void 0){for(let rt in J){let $=J[rt];for(let ft in $)h($[ft].object),delete $[ft];delete J[rt]}delete z[j],Object.keys(z).length===0&&delete n[V]}}}function D(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:p,disableUnusedAttributes:v}}function d1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function p1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==oi&&x!==li&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:S,maxSamples:P,samples:w}}function m1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ki,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,C=v*4,S=m.clippingState||null;l.value=S,S=h(g,d,C,f);for(let P=0;P!==C;++P)S[P]=e[P];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let m=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let C=0,S=f;C!==M;++C,S+=4)a.copy(u[C]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}function _1(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vm}u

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
	`)}function S1(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function b1(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x1}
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
	`)}function E1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Eo||f===wo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new Uo(g.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Eo||f===wo,M=f===Rs||f===Qs;if(g||M){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ya(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let v=d.image;return g&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new ya(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Eo?d.mapping=Rs:f===wo&&(d.mapping=Qs),d}function l(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function w1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bi("WebGLRenderer: "+n+" extension not supported."),s}}}function T1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function u(g){let M=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=M!==null?M.count:p.count-1,C=p.count>=65535?Ja:pr,S=new C(Math.ceil(v/3)*6,1),P=S.array;if(M!==null){let x=M.array;m=M.version;for(let y=0,D=0;y<v;y+=3){let _=x[y+0],H=x[y+1],V=x[y+2];P[D++]=_,P[D++]=H,P[D++]=H,P[D++]=V,P[D++]=V,P[D++]=_}}else{m=p.version;for(let x=0,y=0;x<v;x+=3){let D=x+0,_=x+1,H=x+2;P[y++]=D,P[y++]=_,P[y++]=_,P[y++]=H,P[y++]=H,P[y++]=D}}S.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,S)}function d(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function A1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function R1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C1(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],C=0;f===!0&&(C=1),g===!0&&(C=2),M===!0&&(C=3);let S=o.attributes.position.count*C,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*P*4*u),x=new qa(w,S,P,u);x.type=li,x.needsUpdate=!0;let y=C*4;for(let _=0;_<u;_++){let H=p[_],V=m[_],z=v[_],j=S*P*4*_;for(let J=0;J<H.count;J++){let rt=J*y;f===!0&&(s.fromBufferAttribute(H,J),w[j+rt+0]=s.x,w[j+rt+1]=s.y,w[j+rt+2]=s.z,w[j+rt+3]=0),g===!0&&(s.fromBufferAttribute(V,J),w[j+rt+4]=s.x,w[j+rt+5]=s.y,w[j+rt+6]=s.z,w[j+rt+7]=0),M===!0&&(s.fromBufferAttribute(z,J),w[j+rt+8]=s.x,w[j+rt+9]=s.y,w[j+rt+10]=s.z,w[j+rt+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new zt(S,P)},n.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function P1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function L1(i,t,e,n,s,r){let a=new ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let u=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qt(h,u),f=new vo(-1,1,1,-1,0,1),g=null,M=null,p=!1,m,v=null,C=[],S=!1,P=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let y=0;y<C.length;y++){let D=C[y];D.setSize&&D.setSize(w,x)}},this.setEffects=function(w){C=w,S=C.length>0&&C[0].isRenderPass===!0;let x=a.width,y=a.height;C.length>0&&o===null&&(o=new ni(x,y,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new ni(x,y,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(_=>_.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new As(x,y),r===!0&&(c.format=os,c.type=Er)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let _=0;_<C.length;_++){let H=C[_];H.setSize&&H.setSize(x,y),D&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(w,x){if(p||w.toneMapping===as&&C.length===0)return!1;if(v=x,x!==null){let y=x.width,D=x.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=as,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,p=!0;let x=performance.now(),y=(x-P)/1e3;P=x;let D=a,_=o;for(let H=0;H<C.length;H++){let V=C[H];V.enabled!==!1&&(V.render(w,_,D,y),V.needsSwap!==!1&&(D=_,_=_===o?l:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,u.defines={},Ne.getTransfer(g)===Je&&(u.defines.SRGB_TRANSFER="");let H=I1[M];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(v),w.render(d,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Ma(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Em[s];if(r===void 0&&(r=new Float32Array(s),Em[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mh(i,t){let e=wm[t];e===void 0&&(e=new Int32Array(t),wm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function D1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function U1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Rm.set(n),i.uniformMatrix2fv(this.addr,!1,Rm),Cn(e,n)}}function B1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Am.set(n),i.uniformMatrix3fv(this.addr,!1,Am),Cn(e,n)}}function z1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;Tm.set(n),i.uniformMatrix4fv(this.addr,!1,Tm),Cn(e,n)}}function H1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function W1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function gh(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function K1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gh(qm):r=Xm,e.setTexture2D(t||r,s)}function J1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jm,s)}function Q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gh(Ym):r=Qm,e.setTextureCube(t||r,s)}function j1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Km,s)}function Z1(i){switch(i){case 5126:return D1;case 35664:return N1;case 35665:return U1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return k1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return K1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return j1}}function $1(i,t){i.uniform1fv(this.addr,t)}function tM(i,t){let e=Ma(t,this.size,2);i.uniform2fv(this.addr,e)}function eM(i,t){let e=Ma(t,this.size,3);i.uniform3fv(this.addr,e)}function nM(i,t){let e=Ma(t,this.size,4);i.uniform4fv(this.addr,e)}function iM(i,t){let e=Ma(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function sM(i,t){let e=Ma(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rM(i,t){let e=Ma(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function aM(i,t){i.uniform1iv(this.addr,t)}function oM(i,t){i.uniform2iv(this.addr,t)}function lM(i,t){i.uniform3iv(this.addr,t)}function cM(i,t){i.uniform4iv(this.addr,t)}function hM(i,t){i.uniform1uiv(this.addr,t)}function uM(i,t){i.uniform2uiv(this.addr,t)}function fM(i,t){i.uniform3uiv(this.addr,t)}function dM(i,t){i.uniform4uiv(this.addr,t)}function pM(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=gh(qm):a=Xm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function mM(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jm,r[a])}function gM(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=gh(Ym):a=Qm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function xM(i,t,e){let n=this.cache,s=t.length,r=mh(e,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Km,r[a])}function yM(i){switch(i){case 5126:return $1;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return rM;case 5124:case 35670:return aM;case 35667:case 35671:return oM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return xM}}function Cm(i,t){i.seq.push(t),i.map[t.id]=t}function vM(i,t,e){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),a=wf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cm(e,c===void 0?new Rf(o,i,t):new Cf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Pf(o),Cm(e,u)),e=u}}}function Pm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function SM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function bM(i){Ne._getMatrix(Im,Ne.workingColorSpace,i);let t=`mat3( ${Im.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+SM(i.getShaderSource(t),o)}else return r}function EM(i,t){let e=bM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function TM(i,t){let e=wM[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function AM(){Ne.getLuminanceCoefficients(uh);let i=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function CM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function PM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function No(i){return i!==""}function Dm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function If(i){return i.replace(IM,LM)}function LM(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}function Um(i){return i.replace(DM,NM)}function NM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function FM(i){return UM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function BM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":OM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function HM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":zM[i.combine]||"ENVMAP_BLENDING_NONE"}function kM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=FM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=BM(e),u=HM(e),d=RM(e),f=CM(r),g=s.createProgram(),M,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),p.length>0&&(p+=`
`)):(M=[Fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),p=[Fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?Pe.tonemapping_pars_fragment:"",e.toneMapping!==as?TM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,EM("linearToOutputTexel",e.outputColorSpace),AM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),a=If(a),a=Dm(a,e),a=Nm(a,e),o=If(o),o=Dm(o,e),o=Nm(o,e),a=Um(a),o=Um(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+M+a,C=m+p+o,S=Pm(s,s.VERTEX_SHADER,v),P=Pm(s,s.FRAGMENT_SHADER,C);s.attachShader(g,S),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(_){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(P)||"",j=H.trim(),J=V.trim(),rt=z.trim(),$=!0,ft=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,P);else{let st=Lm(s,S,"vertex"),pt=Lm(s,P,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+j+`
`+st+`
`+pt)}else j!==""?xe("WebGLProgram: Program Info Log:",j):(J===""||rt==="")&&(ft=!1);ft&&(_.diagnostics={runnable:$,programLog:j,vertexShader:{log:J,prefix:M},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(S),s.deleteShader(P),x=new xa(s,g),y=PM(s,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,MM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_M++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}function VM(i){return i===js||i===Po||i===Io}function WM(i,t,e,n,s,r){let a=new ra,o=new Lf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,D,_,H,V){let z=_.fog,j=H.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?_.environment:null,rt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||J,rt),ft=d[x.type],st=n.precision;x.precision!==null&&(st=n.getMaxPrecision(x.precision),st!==x.precision&&xe("WebGLProgram.getParameters:",x.precision,"not supported, using",st,"instead."));let pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pt=pt!==void 0?pt.length:0,xt=0;j.morphAttributes.position!==void 0&&(xt=1),j.morphAttributes.normal!==void 0&&(xt=2),j.morphAttributes.color!==void 0&&(xt=3);let It,I,L,E;if(ft){let Lt=cs[ft];It=Lt.vertexShader,I=Lt.fragmentShader}else{It=x.vertexShader,I=x.fragmentShader;let Lt=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,Lt,re),L=Lt.id,E=re.id}let A=i.getRenderTarget(),b=i.state.buffers.depth.getReversed(),N=H.isInstancedMesh===!0,Z=H.isBatchedMesh===!0,tt=!!x.map,nt=!!x.matcap,Dt=!!$,ut=Dt&&$.isPMREMTexture===!0,Et=!!x.aoMap,U=!!x.lightMap,K=!!x.bumpMap&&x.wireframe===!1,k=!!x.normalMap,et=!!x.displacementMap,it=!!x.emissiveMap,gt=!!x.metalnessMap,ct=!!x.roughnessMap,at=x.anisotropy>0,B=x.clearcoat>0,Wt=x.diffuseRoughness>0,Ot=x.dispersion>0,yt=x.retroreflectivity>0,At=x.iridescence>0,wt=x.sheen>0,Bt=x.transmission>0,Ht=at&&!!x.anisotropyMap,F=B&&!!x.clearcoatMap,T=B&&!!x.clearcoatNormalMap,ot=B&&!!x.clearcoatRoughnessMap,Nt=Wt&&!!x.diffuseRoughnessMap,St=At&&!!x.iridescenceMap,Xt=At&&!!x.iridescenceThicknessMap,Kt=wt&&!!x.sheenColorMap,_t=wt&&!!x.sheenRoughnessMap,bt=!!x.specularMap,qt=!!x.specularColorMap,oe=!!x.specularIntensityMap,W=Bt&&!!x.transmissionMap,vt=Bt&&!!x.thicknessMap,Ut=!!x.gradientMap,kt=!!x.alphaMap,G=x.alphaTest>0,q=!!x.alphaHash,dt=!!x.extensions,Y=as;x.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Y=i.toneMapping);let Mt=ut?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Tt={shaderID:ft,shaderType:x.type,shaderName:x.name,vertexShader:It,fragmentShader:I,defines:x.defines,customVertexShaderID:L,customFragmentShaderID:E,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:st,batching:Z,batchingColor:Z&&H._colorsTexture!==null,instancing:N,instancingColor:N&&H.instanceColor!==null,instancingMorph:N&&H.morphTexture!==null,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:tt,matcap:nt,envMap:Dt,envMapMode:Dt&&$.mapping,envMapPMREM:ut,envMapMaxLod:ut?Mt.length-1:null,envMapSize:ut?Mt[0].width:null,aoMap:Et,lightMap:U,bumpMap:K,normalMap:k,displacementMap:et,emissiveMap:it,normalMapObjectSpace:k&&x.normalMapType===tm,normalMapTangentSpace:k&&x.normalMapType===Lo,packedNormalMap:k&&x.normalMapType===Lo&&VM(x.normalMap.format),metalnessMap:gt,roughnessMap:ct,anisotropy:at,anisotropyMap:Ht,clearcoat:B,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:ot,diffuseRoughness:Wt,diffuseRoughnessMap:Nt,dispersion:Ot,retroreflection:yt,iridescence:At,iridescenceMap:St,iridescenceThicknessMap:Xt,sheen:wt,sheenColorMap:Kt,sheenRoughnessMap:_t,specularMap:bt,specularColorMap:qt,specularIntensityMap:oe,transmission:Bt,transmissionMap:W,thicknessMap:vt,gradientMap:Ut,opaque:x.transparent===!1&&x.blending===ma&&x.alphaToCoverage===!1,alphaMap:kt,alphaTest:G,alphaHash:q,combine:x.combine,mapUv:tt&&f(x.map.channel),aoMapUv:Et&&f(x.aoMap.channel),lightMapUv:U&&f(x.lightMap.channel),bumpMapUv:K&&f(x.bumpMap.channel),normalMapUv:k&&f(x.normalMap.channel),displacementMapUv:et&&f(x.displacementMap.channel),emissiveMapUv:it&&f(x.emissiveMap.channel),metalnessMapUv:gt&&f(x.metalnessMap.channel),roughnessMapUv:ct&&f(x.roughnessMap.channel),anisotropyMapUv:Ht&&f(x.anisotropyMap.channel),clearcoatMapUv:F&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:St&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&f(x.sheenRoughnessMap.channel),specularMapUv:bt&&f(x.specularMap.channel),specularColorMapUv:qt&&f(x.specularColorMap.channel),specularIntensityMapUv:oe&&f(x.specularIntensityMap.channel),transmissionMapUv:W&&f(x.transmissionMap.channel),thicknessMapUv:vt&&f(x.thicknessMap.channel),alphaMapUv:kt&&f(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(k||at),vertexNormals:!!j.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(tt||kt),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||j.attributes.normal===void 0&&k===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:b,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:xt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:tt&&x.map.isVideoTexture===!0&&Ne.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:it&&x.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===De,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||Z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function M(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=d[x.type],D;if(y){let _=cs[y];D=ch.clone(_.uniforms)}else D=x.uniforms;return D}function C(x,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new kM(i,y,x,s),c.push(D),h.set(y,D)),D}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:w}}function XM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Om(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,p,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=p,v.group=m),t++,v}function l(d,f,g,M,p,m,v){v.reversedDepth===!0&&(p=-p);let C=o(d,f,g,M,p,m);g.transmission>0?n.push(C):g.transparent===!0?s.push(C):e.push(C)}function c(d,f,g,M,p,m){let v=o(d,f,g,M,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||qM),n.length>1&&n.sort(f||Om),s.length>1&&s.sort(f||Om)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function YM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bm,i.set(n,[a])):s>=r.length?(a=new Bm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function KM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ae};break;case"SpotLight":e={position:new X,direction:new X,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function JM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function jM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ZM(i){let t=new KM,e=JM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new _e,a=new _e;function o(c){let h=0,u=0,d=0,f=0,g=0,M=0,p=0,m=0,v=0,C=0,S=0,P=0,w=0,x=0,y=0,D=0;c.sort(jM);for(let H=0,V=c.length;H<V;H++){let z=c[H],j=z.color,J=z.intensity,rt=z.distance,$=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===js?$=z.shadow.map.texture:$=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=j.r*J,u+=j.g*J,d+=j.b*J;else if(z.isSunLight){let ft=t.get(z);if(ft.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,pt=e.get(z);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[g]=pt,n.sunShadowMap[g]=$;let Pt=st.getViewportCount();for(let xt=0;xt<Pt;xt++)n.sunShadowMatrix[M+xt]=st.getMatrix(xt),n.sunShadowCascade[M+xt]=st._cascadeData[xt];M+=Pt,g++}n.sun[f]=ft,f++}else if(z.isDirectionalLight){let ft=t.get(z);if(ft.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,pt=e.get(z);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,n.directionalShadow[p]=pt,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=z.shadow.matrix,P++}n.directional[p]=ft,p++}else if(z.isSpotLight){let ft=t.get(z);ft.position.setFromMatrixPosition(z.matrixWorld),ft.color.copy(j).multiplyScalar(J),ft.distance=rt,ft.coneCos=Math.cos(z.angle),ft.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ft.decay=z.decay,n.spot[v]=ft;let st=z.shadow;if(z.map&&(n.spotLightMap[y]=z.map,y++,st.updateMatrices(z),z.castShadow&&D++),n.spotLightMatrix[v]=st.matrix,z.castShadow){let pt=e.get(z);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,n.spotShadow[v]=pt,n.spotShadowMap[v]=$,x++}v++}else if(z.isRectAreaLight){let ft=t.get(z);ft.color.copy(j).multiplyScalar(J),ft.halfWidth.set(z.width*.5,0,0),ft.halfHeight.set(0,z.height*.5,0),n.rectArea[C]=ft,C++}else if(z.isPointLight){let ft=t.get(z);if(ft.color.copy(z.color).multiplyScalar(z.intensity),ft.distance=z.distance,ft.decay=z.decay,z.castShadow){let st=z.shadow,pt=e.get(z);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,pt.shadowCameraNear=st.camera.near,pt.shadowCameraFar=st.camera.far,n.pointShadow[m]=pt,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=z.shadow.matrix,w++}n.point[m]=ft,m++}else if(z.isHemisphereLight){let ft=t.get(z);ft.skyColor.copy(z.color).multiplyScalar(J),ft.groundColor.copy(z.groundColor).multiplyScalar(J),n.hemi[S]=ft,S++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let _=n.hash;(_.sunLength!==f||_.directionalLength!==p||_.pointLength!==m||_.spotLength!==v||_.rectAreaLength!==C||_.hemiLength!==S||_.numSunShadows!==g||_.numDirectionalShadows!==P||_.numPointShadows!==w||_.numSpotShadows!==x||_.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=C,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,_.sunLength=f,_.directionalLength=p,_.pointLength=m,_.spotLength=v,_.rectAreaLength=C,_.hemiLength=S,_.numSunShadows=g,_.numDirectionalShadows=P,_.numPointShadows=w,_.numSpotShadows=x,_.numSpotMaps=y,n.version=QM++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0,p=0,m=h.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){let S=c[v];if(S.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),d++}else if(S.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let P=n.hemi[p];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function zm(i){let t=new ZM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $M(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zm(i),t.set(s,[o])):r>=a.length?(o=new zm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function s_(i,t,e){let n=new Vs,s=new zt,r=new zt,a=new Be,o=new lc,l=new cc,c={},h=e.maxTextureSize,u={[Js]:An,[An]:Js,[De]:De},d=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:t_,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Qt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(w,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Pp&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let D=i.getRenderTarget(),_=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),V=i.state;V.setBlending(_r),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=m!==this.type;z&&x.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(J=>J.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,J=w.length;j<J;j++){let rt=w[j],$=rt.shadow;if($===void 0){xe("WebGLShadowMap:",rt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ft=$.getFrameExtents();s.multiply(ft),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,$.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=st,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===pa){if(rt.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ni(s.x,s.y,{format:js,type:mi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),$.map.texture.name=rt.name+".shadowMap",$.map.depthTexture=new As(s.x,s.y,li),$.map.depthTexture.name=rt.name+".shadowMapDepth",$.map.depthTexture.format=ns,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=hn,$.map.depthTexture.magFilter=hn}else rt.isPointLight?($.map=new Uo(s.x),$.map.depthTexture=new to(s.x,Ji)):($.map=new ni(s.x,s.y),$.map.depthTexture=new As(s.x,s.y,Ji)),$.map.depthTexture.name=rt.name+".shadowMap",$.map.depthTexture.format=ns,this.type===Mr?($.map.depthTexture.compareFunction=st?cf:lf,$.map.depthTexture.minFilter=ti,$.map.depthTexture.magFilter=ti):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=hn,$.map.depthTexture.magFilter=hn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let pt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();rt.isPointLight!==!0&&$.updateMatrices(rt,y);let Pt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:y.layers;for(let xt=0;xt<pt;xt++){let It=$.getCamera(xt);if(rt.isPointLight){let I=$.camera,L=$.matrix,E=rt.distance||I.far;E!==I.far&&(I.far=E,I.updateProjectionMatrix()),Do.setFromMatrixPosition(rt.matrixWorld),I.position.copy(Do),Tf.copy(I.position),Tf.add(n_[xt]),I.up.copy(i_[xt]),I.lookAt(Tf),I.updateMatrixWorld(),L.makeTranslation(-Do.x,-Do.y,-Do.z),Hm.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Hm,I.coordinateSystem,I.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,xt),i.clear();else{xt===0&&(i.setRenderTarget($.map),i.clear());let I=$.getViewport(xt);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),V.viewport(a)}n=$.getFrustum(xt),S(x,y,It,rt,Pt,this.type)}$.isPointLightShadow!==!0&&this.type===pa&&v($,y),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,_,H)};function v(w,x){let y=t.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ni(s.x,s.y,{format:js,type:mi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,y,f,M,null)}function C(w,x,y,D){let _=null,H=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)_=H;else if(_=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=_.uuid,z=x.uuid,j=c[V];j===void 0&&(j={},c[V]=j);let J=j[z];J===void 0&&(J=_.clone(),j[z]=J,x.addEventListener("dispose",P)),_=J}if(_.visible=x.visible,_.wireframe=x.wireframe,D===pa?_.side=x.shadowSide!==null?x.shadowSide:x.side:_.side=x.shadowSide!==null?x.shadowSide:u[x.side],_.alphaMap=x.alphaMap,_.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,_.map=x.map,_.clipShadows=x.clipShadows,_.clippingPlanes=x.clippingPlanes,_.clipIntersection=x.clipIntersection,_.displacementMap=x.displacementMap,_.displacementScale=x.displacementScale,_.displacementBias=x.displacementBias,_.wireframeLinewidth=x.wireframeLinewidth,_.linewidth=x.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let V=i.properties.get(_);V.light=y}return _}function S(w,x,y,D,_,H){if(w.visible===!1)return;if(w.layers.test(_)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===pa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let j=t.update(w),J=w.material;if(Array.isArray(J)){let rt=j.groups;for(let $=0,ft=rt.length;$<ft;$++){let st=rt[$],pt=J[st.materialIndex];if(pt&&pt.visible){let Pt=C(w,pt,D,H);w.onBeforeShadow(i,w,x,y,j,Pt,st),i.renderBufferDirect(y,null,j,Pt,w,st),w.onAfterShadow(i,w,x,y,j,Pt,st)}}}else if(J.visible){let rt=C(w,J,D,H);w.onBeforeShadow(i,w,x,y,j,rt,null),i.renderBufferDirect(y,null,j,rt,w,null),w.onAfterShadow(i,w,x,y,j,rt,null)}}let z=w.children;for(let j=0,J=z.length;j<J;j++)S(z[j],x,y,D,_,H)}function P(w){w.target.removeEventListener("dispose",P);for(let y in c){let D=c[y],_=w.target.uuid;_ in D&&(D[_].dispose(),delete D[_])}}}function r_(i,t){function e(){let W=!1,vt=new Be,Ut=null,kt=new Be(0,0,0,0);return{setMask:function(G){Ut!==G&&!W&&(i.colorMask(G,G,G,G),Ut=G)},setLocked:function(G){W=G},setClear:function(G,q,dt,Y,Mt){Mt===!0&&(G*=Y,q*=Y,dt*=Y),vt.set(G,q,dt,Y),kt.equals(vt)===!1&&(i.clearColor(G,q,dt,Y),kt.copy(vt))},reset:function(){W=!1,Ut=null,kt.set(-1,0,0,0)}}}function n(){let W=!1,vt=!1,Ut=null,kt=null,G=null;return{setReversed:function(q){if(vt!==q){let dt=t.get("EXT_clip_control");q?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),vt=q;let Y=G;G=null,this.setClear(Y)}},getReversed:function(){return vt},setTest:function(q){q?b(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(q){Ut!==q&&!W&&(i.depthMask(q),Ut=q)},setFunc:function(q){if(vt&&(q=hm[q]),kt!==q){switch(q){case kl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case ea:i.depthFunc(i.LEQUAL);break;case Wl:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case ql:i.depthFunc(i.GREATER);break;case Yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=q}},setLocked:function(q){W=q},setClear:function(q){G!==q&&(G=q,vt&&(q=1-q),i.clearDepth(q))},reset:function(){W=!1,Ut=null,kt=null,G=null,vt=!1}}}function s(){let W=!1,vt=null,Ut=null,kt=null,G=null,q=null,dt=null,Y=null,Mt=null;return{setTest:function(Tt){W||(Tt?b(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(Tt){vt!==Tt&&!W&&(i.stencilMask(Tt),vt=Tt)},setFunc:function(Tt,Lt,re){(Ut!==Tt||kt!==Lt||G!==re)&&(i.stencilFunc(Tt,Lt,re),Ut=Tt,kt=Lt,G=re)},setOp:function(Tt,Lt,re){(q!==Tt||dt!==Lt||Y!==re)&&(i.stencilOp(Tt,Lt,re),q=Tt,dt=Lt,Y=re)},setLocked:function(Tt){W=Tt},setClear:function(Tt){Mt!==Tt&&(i.clearStencil(Tt),Mt=Tt)},reset:function(){W=!1,vt=null,Ut=null,kt=null,G=null,q=null,dt=null,Y=null,Mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,C=null,S=null,P=null,w=null,x=null,y=new ae(0,0,0),D=0,_=!1,H=null,V=null,z=null,j=null,J=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ft=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(st)[1]),$=ft>=1):st.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),$=ft>=2);let pt=null,Pt={},xt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),I=new Be().fromArray(xt),L=new Be().fromArray(It);function E(W,vt,Ut,kt){let G=new Uint8Array(4),q=i.createTexture();i.bindTexture(W,q),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<Ut;dt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(vt+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return q}let A={};A[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),b(i.DEPTH_TEST),a.setFunc(ea),k(!1),et(ku),b(i.CULL_FACE),U(_r);function b(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function N(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function Z(W,vt){return W===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===vt&&d[i.READ_FRAMEBUFFER]===vt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,vt),d[i.DRAW_FRAMEBUFFER]=vt,d[i.READ_FRAMEBUFFER]=vt,!0):d[W]===vt?!1:(i.bindFramebuffer(W,vt),d[W]=vt,!0)}function tt(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),d[W]||null}function nt(W,vt){let Ut=g,kt=!1;if(W){Ut=f.get(vt),Ut===void 0&&(Ut=[],f.set(vt,Ut));let G=W.textures;if(Ut.length!==G.length||Ut[0]!==i.COLOR_ATTACHMENT0){for(let q=0,dt=G.length;q<dt;q++)Ut[q]=i.COLOR_ATTACHMENT0+q;Ut.length=G.length,kt=!0}}else Ut[0]!==i.BACK&&(Ut[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Ut)}function Dt(W){return M!==W?(i.useProgram(W),M=W,!0):!1}let ut={[Sr]:i.FUNC_ADD,[Lp]:i.FUNC_SUBTRACT,[Dp]:i.FUNC_REVERSE_SUBTRACT};ut[Np]=i.MIN,ut[Up]=i.MAX;let Et={[Fp]:i.ZERO,[Op]:i.ONE,[Bp]:i.SRC_COLOR,[Xu]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[Hp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[qu]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Xp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(W,vt,Ut,kt,G,q,dt,Y,Mt,Tt){if(W===_r){p===!0&&(N(i.BLEND),p=!1);return}if(p===!1&&(b(i.BLEND),p=!0),W!==Ip){if(W!==m||Tt!==_){if((v!==Sr||P!==Sr)&&(i.blendEquation(i.FUNC_ADD),v=Sr,P=Sr),Tt)switch(W){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gu:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",W);break}else switch(W){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",W);break}C=null,S=null,w=null,x=null,y.set(0,0,0),D=0,m=W,_=Tt}return}G=G||vt,q=q||Ut,dt=dt||kt,(vt!==v||G!==P)&&(i.blendEquationSeparate(ut[vt],ut[G]),v=vt,P=G),(Ut!==C||kt!==S||q!==w||dt!==x)&&(i.blendFuncSeparate(Et[Ut],Et[kt],Et[q],Et[dt]),C=Ut,S=kt,w=q,x=dt),(Y.equals(y)===!1||Mt!==D)&&(i.blendColor(Y.r,Y.g,Y.b,Mt),y.copy(Y),D=Mt),m=W,_=!1}function K(W,vt){W.side===De?N(i.CULL_FACE):b(i.CULL_FACE);let Ut=W.side===An;vt&&(Ut=!Ut),k(Ut),W.blending===ma&&W.transparent===!1?U(_r):U(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let kt=W.stencilWrite;o.setTest(kt),kt&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),gt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?b(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(W){H!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),H=W)}function et(W){W!==Rp?(b(i.CULL_FACE),W!==V&&(W===ku?i.cullFace(i.BACK):W===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),V=W}function it(W){W!==z&&($&&i.lineWidth(W),z=W)}function gt(W,vt,Ut){W?(b(i.POLYGON_OFFSET_FILL),(j!==vt||J!==Ut)&&(j=vt,J=Ut,a.getReversed()&&(vt=-vt,Ut=-Ut),i.polygonOffset(vt,Ut))):N(i.POLYGON_OFFSET_FILL)}function ct(W){W?b(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function at(W){W===void 0&&(W=i.TEXTURE0+rt-1),pt!==W&&(i.activeTexture(W),pt=W)}function B(W,vt,Ut){Ut===void 0&&(pt===null?Ut=i.TEXTURE0+rt-1:Ut=pt);let kt=Pt[Ut];kt===void 0&&(kt={type:void 0,texture:void 0},Pt[Ut]=kt),(kt.type!==W||kt.texture!==vt)&&(pt!==Ut&&(i.activeTexture(Ut),pt=Ut),i.bindTexture(W,vt||A[W]),kt.type=W,kt.texture=vt)}function Wt(){let W=Pt[pt];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function At(){try{i.texSubImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function wt(){try{i.texSubImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function F(){try{i.texStorage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function T(){try{i.texStorage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function ot(){try{i.texImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function Nt(){try{i.texImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function St(W){return u[W]!==void 0?u[W]:i.getParameter(W)}function Xt(W,vt){u[W]!==vt&&(i.pixelStorei(W,vt),u[W]=vt)}function Kt(W){I.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),I.copy(W))}function _t(W){L.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),L.copy(W))}function bt(W,vt){let Ut=c.get(vt);Ut===void 0&&(Ut=new WeakMap,c.set(vt,Ut));let kt=Ut.get(W);kt===void 0&&(kt=i.getUniformBlockIndex(vt,W.name),i.uniformBlockBinding(vt,kt,kt),Ut.set(W,kt))}function qt(W,vt,Ut){let G=c.get(vt).get(W);l[G]!==Ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,G,Ut),l[G]=Ut)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},pt=null,Pt={},d={},l={},f=new WeakMap,g=[],M=null,p=!1,m=null,v=null,C=null,S=null,P=null,w=null,x=null,y=new ae(0,0,0),D=0,_=!1,H=null,V=null,z=null,j=null,J=null,I.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:b,disable:N,bindFramebuffer:Z,getBoundFramebuffer:tt,drawBuffers:nt,useProgram:Dt,setBlending:U,setMaterial:K,setFlipSided:k,setCullFace:et,setLineWidth:it,setPolygonOffset:gt,setScissorTest:ct,activeTexture:at,bindTexture:B,unbindTexture:Wt,compressedTexImage2D:Ot,compressedTexImage3D:yt,texImage2D:ot,texImage3D:Nt,pixelStorei:Xt,getParameter:St,updateUBOMapping:bt,uniformBlockBinding:qt,texStorage2D:F,texStorage3D:T,texSubImage2D:At,texSubImage3D:wt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:Kt,viewport:_t,reset:oe}}function a_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,M=new FinalizationRegistry(F=>g.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,T){return p?new OffscreenCanvas(F,T):Wa("canvas")}function v(F,T,ot){let Nt=1,St=Ht(F);if((St.width>ot||St.height>ot)&&(Nt=ot/Math.max(St.width,St.height)),Nt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Xt=Math.floor(Nt*St.width),Kt=Math.floor(Nt*St.height);d===void 0&&(d=m(Xt,Kt));let _t=T?m(Xt,Kt):d;return _t.width=Xt,_t.height=Kt,_t.getContext("2d").drawImage(F,0,0,Xt,Kt),xe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Xt+"x"+Kt+")."),_t}else return"data"in F&&xe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),F;return F}function C(F){return F.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){i.generateMipmap(F)}function P(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,T,ot,Nt,St,Xt=!1){if(F!==null){if(i[F]!==void 0)return i[F];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Kt;Nt&&(Kt=t.get("EXT_texture_norm16"),Kt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=T;if(T===i.RED&&(ot===i.FLOAT&&(_t=i.R32F),ot===i.HALF_FLOAT&&(_t=i.R16F),ot===i.UNSIGNED_BYTE&&(_t=i.R8),ot===i.UNSIGNED_SHORT&&Kt&&(_t=Kt.R16_EXT),ot===i.SHORT&&Kt&&(_t=Kt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.R8UI),ot===i.UNSIGNED_SHORT&&(_t=i.R16UI),ot===i.UNSIGNED_INT&&(_t=i.R32UI),ot===i.BYTE&&(_t=i.R8I),ot===i.SHORT&&(_t=i.R16I),ot===i.INT&&(_t=i.R32I)),T===i.RG&&(ot===i.FLOAT&&(_t=i.RG32F),ot===i.HALF_FLOAT&&(_t=i.RG16F),ot===i.UNSIGNED_BYTE&&(_t=i.RG8),ot===i.UNSIGNED_SHORT&&Kt&&(_t=Kt.RG16_EXT),ot===i.SHORT&&Kt&&(_t=Kt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.RG8UI),ot===i.UNSIGNED_SHORT&&(_t=i.RG16UI),ot===i.UNSIGNED_INT&&(_t=i.RG32UI),ot===i.BYTE&&(_t=i.RG8I),ot===i.SHORT&&(_t=i.RG16I),ot===i.INT&&(_t=i.RG32I)),T===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),ot===i.UNSIGNED_INT&&(_t=i.RGB32UI),ot===i.BYTE&&(_t=i.RGB8I),ot===i.SHORT&&(_t=i.RGB16I),ot===i.INT&&(_t=i.RGB32I)),T===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),ot===i.UNSIGNED_INT&&(_t=i.RGBA32UI),ot===i.BYTE&&(_t=i.RGBA8I),ot===i.SHORT&&(_t=i.RGBA16I),ot===i.INT&&(_t=i.RGBA32I)),T===i.RGB&&(ot===i.UNSIGNED_SHORT&&Kt&&(_t=Kt.RGB16_EXT),ot===i.SHORT&&Kt&&(_t=Kt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),T===i.RGBA){let bt=Xt?Va:Ne.getTransfer(St);ot===i.FLOAT&&(_t=i.RGBA32F),ot===i.HALF_FLOAT&&(_t=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(_t=bt===Je?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Kt&&(_t=Kt.RGBA16_EXT),ot===i.SHORT&&Kt&&(_t=Kt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function x(F,T){let ot;return F?T===null||T===Ji||T===Er?ot=i.DEPTH24_STENCIL8:T===li?ot=i.DEPTH32F_STENCIL8:T===ga&&(ot=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Er?ot=i.DEPTH_COMPONENT24:T===li?ot=i.DEPTH_COMPONENT32F:T===ga&&(ot=i.DEPTH_COMPONENT16),ot}function y(F,T){return C(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==ti?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function D(F){let T=new WeakRef(F);n.get(F).__ref=T,g.add(T),M.register(F,T,T)}function _(F){let T=n.get(F).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function H(F){z(F.target)}function V(F){j(F.target)}function z(F){F.removeEventListener("dispose",H),_(F),rt(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function j(F){F.removeEventListener("dispose",V),_(F),ft(F)}function J(){for(let F of g){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?j(T):z(T))}g.clear(),u.clear()}function rt(F){let T=n.get(F);if(T.__webglInit===void 0)return;let ot=F.source,Nt=f.get(ot);if(Nt){let St=Nt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&$(F),Object.keys(Nt).length===0&&f.delete(ot)}n.remove(F)}function $(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let ot=F.source,Nt=f.get(ot);delete Nt[T.__cacheKey],a.memory.textures--}function ft(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ot=F.depthTexture;if(ot&&ot.renderTarget===F&&z(ot),F.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(T.__webglFramebuffer[St]))for(let Xt=0;Xt<T.__webglFramebuffer[St].length;Xt++)i.deleteFramebuffer(T.__webglFramebuffer[St][Xt]);else i.deleteFramebuffer(T.__webglFramebuffer[St]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[St])}else{if(Array.isArray(T.__webglFramebuffer))for(let St=0;St<T.__webglFramebuffer.length;St++)i.deleteFramebuffer(T.__webglFramebuffer[St]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let St=0;St<T.__webglColorRenderbuffer.length;St++)T.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[St]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Nt=F.textures;for(let St=0,Xt=Nt.length;St<Xt;St++){let Kt=n.get(Nt[St]);Kt.__webglTexture&&(i.deleteTexture(Kt.__webglTexture),a.memory.textures--),n.remove(Nt[St])}n.remove(F)}let st=0;function pt(){st=0}function Pt(){return st}function xt(F){st=F}function It(){let F=st;return F>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,F}function I(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function L(F,T){let ot=n.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ot.__version!==F.version){let Nt=F.image;if(Nt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{U(ot,F,T);return}}else F.isExternalTexture&&(ot.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+T)}function E(F,T){let ot=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){U(ot,F,T);return}else F.isExternalTexture&&(ot.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+T)}function A(F,T){let ot=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){U(ot,F,T);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+T)}function b(F,T){let ot=n.get(F);if(F.version>0&&ot.__version!==F.version){K(ot,F,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+T)}let N={[Ei]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},Z={[hn]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[tf]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Zp]:i.LINEAR_MIPMAP_NEAREST,[br]:i.LINEAR_MIPMAP_LINEAR},tt={[nm]:i.NEVER,[hf]:i.ALWAYS,[im]:i.LESS,[lf]:i.LEQUAL,[sm]:i.EQUAL,[cf]:i.GEQUAL,[rm]:i.GREATER,[am]:i.NOTEQUAL};function nt(F,T){let ot=T.magFilter,Nt=T.minFilter;if(T.type===li&&T.format!==ns&&T.format!==os&&t.has("OES_texture_float_linear")===!1&&((ot!==hn||Nt!==hn&&Nt!==bc)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=hn,Nt=Nt!==hn&&Nt!==ti&&T.mipmaps.length>0?bc:hn),i.texParameteri(F,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,N[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Z[ot]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Z[Nt]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,tt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==tf&&T.minFilter!==br||T.type===li&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(F,T){let ot=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",H),D(T));let Nt=T.source,St=f.get(Nt);St===void 0&&(St={},f.set(Nt,St));let Xt=I(T);if(Xt!==F.__cacheKey){St[Xt]===void 0&&(St[Xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),St[Xt].usedTimes++;let Kt=St[F.__cacheKey];Kt!==void 0&&(St[F.__cacheKey].usedTimes--,Kt.usedTimes===0&&$(T)),F.__cacheKey=Xt,F.__webglTexture=St[Xt].texture}return ot}function ut(F,T,ot){return Math.floor(Math.floor(F/ot)/T)}function Et(F,T,ot,Nt){let Xt=F.updateRanges;if(Xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ot,Nt,T.data);else{Xt.sort((oe,W)=>oe.start-W.start);let Kt=0;for(let oe=1;oe<Xt.length;oe++){let W=Xt[Kt],vt=Xt[oe],Ut=W.start+W.count,kt=ut(vt.start,T.width,4),G=ut(W.start,T.width,4);vt.start<=Ut+1&&kt===G&&ut(vt.start+vt.count-1,T.width,4)===kt?W.count=Math.max(W.count,vt.start+vt.count-W.start):(++Kt,Xt[Kt]=vt)}Xt.length=Kt+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let oe=0,W=Xt.length;oe<W;oe++){let vt=Xt[oe],Ut=Math.floor(vt.start/4),kt=Math.ceil(vt.count/4),G=Ut%T.width,q=Math.floor(Ut/T.width),dt=kt,Y=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,G,q,dt,Y,ot,Nt,T.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function U(F,T,ot){let Nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Nt=i.TEXTURE_3D);let St=Dt(F,T),Xt=T.source;e.bindTexture(Nt,F.__webglTexture,i.TEXTURE0+ot);let Kt=n.get(Xt);if(Xt.version!==Kt.__version||St===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Y=Ne.getPrimaries(Ne.workingColorSpace),Mt=T.colorSpace===gi?null:Ne.getPrimaries(T.colorSpace),Tt=T.colorSpace===gi||Y===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let bt=v(T.image,!1,s.maxTextureSize);bt=Bt(T,bt);let qt=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),W=w(T.internalFormat,qt,oe,T.normalized,T.colorSpace,T.isVideoTexture);nt(Nt,T);let vt,Ut=T.mipmaps,kt=T.isVideoTexture!==!0,G=Kt.__version===void 0||St===!0,q=Xt.dataReady,dt=y(T,bt);if(T.isDepthTexture)W=x(T.format===os,T.type),G&&(kt?e.texStorage2D(i.TEXTURE_2D,1,W,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,W,bt.width,bt.height,0,qt,oe,null));else if(T.isDataTexture)if(Ut.length>0){kt&&G&&e.texStorage2D(i.TEXTURE_2D,dt,W,Ut[0].width,Ut[0].height);for(let Y=0,Mt=Ut.length;Y<Mt;Y++)vt=Ut[Y],kt?q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,vt.width,vt.height,qt,oe,vt.data):e.texImage2D(i.TEXTURE_2D,Y,W,vt.width,vt.height,0,qt,oe,vt.data);T.generateMipmaps=!1}else kt?(G&&e.texStorage2D(i.TEXTURE_2D,dt,W,bt.width,bt.height),q&&Et(T,bt,qt,oe)):e.texImage2D(i.TEXTURE_2D,0,W,bt.width,bt.height,0,qt,oe,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,W,Ut[0].width,Ut[0].height,bt.depth);for(let Y=0,Mt=Ut.length;Y<Mt;Y++)if(vt=Ut[Y],T.format!==Ai)if(qt!==null)if(kt){if(q)if(T.layerUpdates.size>0){let Tt=yf(vt.width,vt.height,T.format,T.type);for(let Lt of T.layerUpdates){let re=vt.data.subarray(Lt*Tt/vt.data.BYTES_PER_ELEMENT,(Lt+1)*Tt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Lt,vt.width,vt.height,1,qt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,bt.depth,qt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,W,vt.width,vt.height,bt.depth,0,vt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,vt.width,vt.height,bt.depth,qt,oe,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,W,vt.width,vt.height,bt.depth,0,qt,oe,vt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{kt&&G&&e.texStorage2D(i.TEXTURE_2D,dt,W,Ut[0].width,Ut[0].height);for(let Y=0,Mt=Ut.length;Y<Mt;Y++)vt=Ut[Y],T.format!==Ai?qt!==null?kt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,vt.width,vt.height,qt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,W,vt.width,vt.height,0,vt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,vt.width,vt.height,qt,oe,vt.data):e.texImage2D(i.TEXTURE_2D,Y,W,vt.width,vt.height,0,qt,oe,vt.data)}else if(T.isDataArrayTexture)if(kt){if(G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,W,bt.width,bt.height,bt.depth),q)if(T.layerUpdates.size>0){let Y=yf(bt.width,bt.height,T.format,T.type);for(let Mt of T.layerUpdates){let Tt=bt.data.subarray(Mt*Y/bt.data.BYTES_PER_ELEMENT,(Mt+1)*Y/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Mt,bt.width,bt.height,1,qt,oe,Tt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,qt,oe,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,W,bt.width,bt.height,bt.depth,0,qt,oe,bt.data);else if(T.isData3DTexture)kt?(G&&e.texStorage3D(i.TEXTURE_3D,dt,W,bt.width,bt.height,bt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,qt,oe,bt.data)):e.texImage3D(i.TEXTURE_3D,0,W,bt.width,bt.height,bt.depth,0,qt,oe,bt.data);else if(T.isFramebufferTexture){if(G)if(kt)e.texStorage2D(i.TEXTURE_2D,dt,W,bt.width,bt.height);else{let Y=bt.width,Mt=bt.height;for(let Tt=0;Tt<dt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,W,Y,Mt,0,qt,oe,null),Y>>=1,Mt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Y=i.canvas;if(Y.getAttribute("content")!=="drawable"&&Y.setAttribute("content","drawable"),bt.hasAttribute("drawable")||bt.setAttribute("drawable",""),bt.parentNode!==Y){Y.appendChild(bt),u.add(T),Y.onpaint=re=>{let te=re.changedElements;for(let de of u)te.includes(de.image)&&(de.needsUpdate=!0)},Y.requestPaint();return}let Mt;try{Mt=Y.getElementImageDefaultSize(bt)}catch(re){if(re.name!=="InvalidStateError")throw re;Y.requestPaint();return}let Tt=Math.ceil(Mt.width),Lt=Math.ceil(Mt.height);if(Tt===0||Lt===0)return;(G||F.__width!==Tt||F.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Tt,F.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,bt,{width:Tt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(kt&&G){let Y=Ht(Ut[0]);e.texStorage2D(i.TEXTURE_2D,dt,W,Y.width,Y.height)}for(let Y=0,Mt=Ut.length;Y<Mt;Y++)vt=Ut[Y],kt?q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,qt,oe,vt):e.texImage2D(i.TEXTURE_2D,Y,W,qt,oe,vt);T.generateMipmaps=!1}else if(kt){if(G){let Y=Ht(bt);e.texStorage2D(i.TEXTURE_2D,dt,W,Y.width,Y.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,oe,bt)}else e.texImage2D(i.TEXTURE_2D,0,W,qt,oe,bt);C(T)&&T.mipmapsAutoUpdate===!0&&S(Nt),Kt.__version=Xt.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function K(F,T,ot){if(T.image.length!==6)return;let Nt=Dt(F,T),St=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ot);let Xt=n.get(St);if(St.version!==Xt.__version||Nt===!0){e.activeTexture(i.TEXTURE0+ot);let Kt=Ne.getPrimaries(Ne.workingColorSpace),_t=T.colorSpace===gi?null:Ne.getPrimaries(T.colorSpace),bt=T.colorSpace===gi||Kt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,W=[];for(let Lt=0;Lt<6;Lt++)!qt&&!oe?W[Lt]=v(T.image[Lt],!0,s.maxCubemapSize):W[Lt]=oe?T.image[Lt].image:T.image[Lt],W[Lt]=Bt(T,W[Lt]);let vt=W[0],Ut=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),G=w(T.internalFormat,Ut,kt,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,dt=Xt.__version===void 0||Nt===!0,Y=St.dataReady,Mt=y(T,vt);nt(i.TEXTURE_CUBE_MAP,T);let Tt;if(T.isDepthTexture){if(G=x(T.format===os,T.type),dt)if(q)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,G,vt.width,vt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,G,vt.width,vt.height,0,Ut,kt,null)}else if(qt){q&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,G,vt.width,vt.height);for(let Lt=0;Lt<6;Lt++){Tt=W[Lt].mipmaps;for(let re=0;re<Tt.length;re++){let te=Tt[re];T.format!==Ai?Ut!==null?q?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,0,0,te.width,te.height,Ut,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,G,te.width,te.height,0,te.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,0,0,te.width,te.height,Ut,kt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re,G,te.width,te.height,0,Ut,kt,te.data)}}}else{if(Tt=T.mipmaps,q&&dt){Tt.length>0&&Mt++;let Lt=Ht(W[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,G,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(oe){q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,W[Lt].width,W[Lt].height,Ut,kt,W[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,G,W[Lt].width,W[Lt].height,0,Ut,kt,W[Lt].data);for(let re=0;re<Tt.length;re++){let de=Tt[re].image[Lt].image;q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,0,0,de.width,de.height,Ut,kt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,G,de.width,de.height,0,Ut,kt,de.data)}}else{q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Ut,kt,W[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,G,Ut,kt,W[Lt]);for(let re=0;re<Tt.length;re++){let te=Tt[re];q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,0,0,Ut,kt,te.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,re+1,G,Ut,kt,te.image[Lt])}}}C(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Xt.__version=St.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function k(F,T,ot,Nt,St,Xt){let Kt=r.convert(ot.format,ot.colorSpace),_t=r.convert(ot.type),bt=w(ot.internalFormat,Kt,_t,ot.normalized,ot.colorSpace),qt=n.get(T),oe=n.get(ot);if(oe.__renderTarget=T,!qt.__hasExternalTextures){let W=Math.max(1,T.width>>Xt),vt=Math.max(1,T.height>>Xt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Xt,bt,W,vt,T.depth,0,Kt,_t,null):e.texImage2D(St,Xt,bt,W,vt,0,Kt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),At(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,St,oe.__webglTexture,0,yt(T)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Nt,St,oe.__webglTexture,Xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(F,T,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let Nt=T.depthTexture,St=Nt&&Nt.isDepthTexture?Nt.type:null,Xt=x(T.stencilBuffer,St),Kt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(T),Xt,T.width,T.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(T),Xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,F)}else{let Nt=T.textures;for(let St=0;St<Nt.length;St++){let Xt=Nt[St],Kt=r.convert(Xt.format,Xt.colorSpace),_t=r.convert(Xt.type),bt=w(Xt.internalFormat,Kt,_t,Xt.normalized,Xt.colorSpace);At(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(T),bt,T.width,T.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(T),bt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,bt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(F,T,ot){let Nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=n.get(T.depthTexture);St.__renderTarget=T;let Xt=Nt?T.depthTexture.image[0]:T.depthTexture.image;(!St.__webglTexture||Xt.width!==T.width||Xt.height!==T.height)&&(Xt.width=T.width,Xt.height=T.height,T.depthTexture.needsUpdate=!0),Nt?b(T.depthTexture,0):L(T.depthTexture,0);let Kt=St.__webglTexture,_t=yt(T),bt=Nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,qt=T.depthTexture.format===os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ns)At(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,bt,Kt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,qt,bt,Kt,0);else if(T.depthTexture.format===os)At(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,bt,Kt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,qt,bt,Kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(F){let T=n.get(F),ot=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let Nt=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Nt){let St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Nt.removeEventListener("dispose",St)};Nt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=Nt}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(ot)for(let Nt=0;Nt<6;Nt++)it(T.__webglFramebuffer[Nt],F,Nt);else F.texture.mipmaps.length>0?it(T.__webglFramebuffer[0],F,0):it(T.__webglFramebuffer,F,0);else if(ot){T.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Nt]),T.__webglDepthbuffer[Nt]===void 0)T.__webglDepthbuffer[Nt]=i.createRenderbuffer(),et(T.__webglDepthbuffer[Nt],F,!1);else{let St=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=T.__webglDepthbuffer[Nt];i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Xt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),et(T.__webglDepthbuffer,F,!1);else{let St=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(F,T,ot){let Nt=n.get(F);T!==void 0&&k(Nt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&gt(F)}function at(F){let T=F.texture,ot=n.get(F),Nt=n.get(T);F.addEventListener("dispose",V),D(F);let St=F.textures,Xt=F.isWebGLCubeRenderTarget===!0,Kt=St.length>1;if(Kt||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture()),Nt.__version=T.version,a.memory.textures++),Xt){ot.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps.length>0){ot.__webglFramebuffer[_t]=[];for(let bt=0;bt<T.mipmaps.length;bt++)ot.__webglFramebuffer[_t][bt]=i.createFramebuffer()}else ot.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ot.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)ot.__webglFramebuffer[_t]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let _t=0,bt=St.length;_t<bt;_t++){let qt=n.get(St[_t]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&At(F)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let _t=0;_t<St.length;_t++){let bt=St[_t];ot.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[_t]);let qt=r.convert(bt.format,bt.colorSpace),oe=r.convert(bt.type),W=w(bt.internalFormat,qt,oe,bt.normalized,bt.colorSpace,F.isXRRenderTarget===!0),vt=yt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,W,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,ot.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),et(ot.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xt){e.bindTexture(i.TEXTURE_CUBE_MAP,Nt.__webglTexture),nt(i.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)k(ot.__webglFramebuffer[_t][bt],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,bt);else k(ot.__webglFramebuffer[_t],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);C(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Kt){for(let _t=0,bt=St.length;_t<bt;_t++){let qt=St[_t],oe=n.get(qt),W=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(W=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,oe.__webglTexture),nt(W,qt),k(ot.__webglFramebuffer,F,qt,i.COLOR_ATTACHMENT0+_t,W,0),C(qt)&&S(W)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(_t=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Nt.__webglTexture),nt(_t,T),T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)k(ot.__webglFramebuffer[bt],F,T,i.COLOR_ATTACHMENT0,_t,bt);else k(ot.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,_t,0);C(T)?S(_t):T.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&gt(F)}function B(F){let T=F.textures;for(let ot=0,Nt=T.length;ot<Nt;ot++){let St=T[ot];if(C(St)&&St.mipmapsAutoUpdate===!0){let Xt=P(F),Kt=n.get(St).__webglTexture;e.bindTexture(Xt,Kt),S(Xt),e.unbindTexture()}}}let Wt=[];function Ot(F){if(F.samples>0){if(At(F)===!1){let T=F.textures,ot=F.width,Nt=F.height,St=i.COLOR_BUFFER_BIT,Xt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(F),_t=T.length>1;if(_t)for(let qt=0;qt<T.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let qt=0;qt<T.length;qt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[qt]);let oe=n.get(T[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,ot,Nt,0,0,ot,Nt,St,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+qt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Wt.push(Xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let qt=0;qt<T.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[qt]);let oe=n.get(T[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,oe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function yt(F){return Math.min(s.maxSamples,F.samples)}function At(F){let T=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(F){let T=a.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function Bt(F,T){let ot=F.colorSpace,Nt=F.format,St=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ot!==Ga&&ot!==gi&&(Ne.getTransfer(ot)===Je?(Nt!==Ai||St!==oi)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",ot)),T}function Ht(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=pt,this.getTextureUnits=Pt,this.setTextureUnits=xt,this.setTexture2D=L,this.setTexture2DArray=E,this.setTexture3D=A,this.setTextureCube=b,this.rebindTextures=ct,this.setupRenderTarget=at,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=At,this.dispose=J}function o_(i,t){function e(n,s=gi){let r,a=Ne.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ef)return i.BYTE;if(n===nf)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===Ec)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===af)return i.ALPHA;if(n===of)return i.RGB;if(n===Ai)return i.RGBA;if(n===ns)return i.DEPTH_COMPONENT;if(n===os)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Ro||n===Co)if(a===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Lc||n===Dc||n===Nc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Po||n===Hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Fc)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bc)return r.COMPRESSED_R11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Jc||n===Qc||n===jc||n===Zc||n===$c||n===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===nh||n===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===Io||n===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function u_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,C,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),M(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,C):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),C=v.envMap,S=v.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,C){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=C*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function M(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function f_(i,t,e,n){let s={},r={};function a(v,C){let S=C.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,C){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",p));let P=C.program;n.updateUBOMapping(v,P);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let C=i.createBuffer(),S=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(v){let C=s[v.id],S=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let w=0,x=S.length;w<x;w++){let y=S[w];if(Array.isArray(y))for(let D=0,_=y.length;D<_;D++)h(y[D],w,D,P);else h(y,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,C,S,P){if(d(v,C,S,P)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){let _=x[D],H=M(_,!0);u(_,v.__data,y),y+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,C,S){typeof v=="number"||typeof v=="boolean"?C[S]=v:v.isMatrix3?(C[S]=v.elements[0],C[S+1]=v.elements[1],C[S+2]=v.elements[2],C[S+3]=0,C[S+4]=v.elements[3],C[S+5]=v.elements[4],C[S+6]=v.elements[5],C[S+7]=0,C[S+8]=v.elements[6],C[S+9]=v.elements[7],C[S+10]=v.elements[8],C[S+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-S),S):v.toArray(C,S)}function d(v,C,S,P){let w=v.value,x=C+"_"+S;if(Array.isArray(w)){P[x]===void 0&&(P[x]=[]);let y=P[x],D=!1;for(let _=0;_<w.length;_++)f(w[_],y,_)===!0&&(D=!0);return D}return f(w,P,x)}function f(v,C,S){if(C[S]===void 0)return typeof v=="number"||typeof v=="boolean"?C[S]=v:ArrayBuffer.isView(v)?C[S]=v.slice():C[S]=v.clone(),!0;{let P=C[S];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return C[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function g(v){let C=v.uniforms,S=0,P=16;for(let x=0,y=C.length;x<y;x++){let D=Array.isArray(C[x])?C[x]:[C[x]];for(let _=0,H=D.length;_<H;_++){let V=D[_],z=Array.isArray(V.value)?V.value:[V.value],j=Array.isArray(C[x])||Array.isArray(V.value),J=S;for(let $=0,ft=z.length;$<ft;$++){let st=z[$],pt=M(st,j),Pt=S%P,xt=Pt%pt.boundary,It=Pt+xt;S+=xt,It!==0&&P-It<pt.storage&&(S+=P-It),$===0&&(J=S),S+=pt.storage}let rt=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new rt((S-J)/Float32Array.BYTES_PER_ELEMENT),V.__offset=J}}let w=S%P;return w>0&&(S+=P-w),v.__size=S,v.__cache={},this}function M(v,C){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){let C=v.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function p_(){return ls===null&&(ls=new la(d_,16,16,js,mi),ls.name="DFG_LUT",ls.minFilter=ti,ls.magFilter=ti,ls.wrapS=_i,ls.wrapT=_i,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Kx,Jx,Qx,jx,Zx,$x,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,My,_y,Sy,by,Ey,wy,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,Hy,ky,Gy,Vy,Wy,Xy,qy,Yy,Ky,Jy,Qy,jy,Zy,$y,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,Mv,_v,Sv,bv,Ev,wv,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,Hv,kv,Gv,Vv,Wv,Xv,qv,Yv,Kv,Jv,Qv,jv,Zv,$v,t1,e1,n1,i1,s1,r1,a1,Pe,Uo,fh,o1,Sm,l1,Af,Zt,cs,hh,h1,Gm,bm,g1,x1,Vm,Wm,y1,v1,M1,ya,I1,Xm,qm,Ym,Km,Jm,Qm,Em,wm,Tm,Am,Rm,Rf,Cf,Pf,wf,xa,MM,_M,Im,wM,uh,IM,DM,UM,OM,zM,GM,Lf,Df,QM,t_,e_,n_,i_,Hm,Do,Tf,l_,c_,Nf,Uf,h_,jm,d_,ls,ph,hs=Zn(()=>{Ef();Ef();Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nx=`#ifdef USE_AOMAP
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
#endif`,Ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fx=`#ifdef USE_BATCHING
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
#endif`,Ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jx=`#define PI 3.141592653589793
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
} // validated`,Zx=`vec3 transformedNormal = objectNormal;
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
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ey=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,py=`#ifdef USE_GRADIENTMAP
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
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vy=`#ifdef USE_ANISOTROPY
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
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ey=`PhysicalMaterial material;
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
#endif`,wy=`uniform sampler2D dfgLUT;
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
}`,Ty=`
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Oy=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rv=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform float backgroundBlurriness;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Qv=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,t1=`#define TOON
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
}`,e1=`uniform float size;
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,s1=`uniform vec3 color;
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
}`,r1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Rx,alphahash_pars_fragment:Cx,alphamap_fragment:Px,alphamap_pars_fragment:Ix,alphatest_fragment:Lx,alphatest_pars_fragment:Dx,aomap_fragment:Nx,aomap_pars_fragment:Ux,batching_pars_vertex:Fx,batching_vertex:Ox,begin_vertex:Bx,beginnormal_vertex:zx,bsdfs:Hx,iridescence_fragment:kx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Vx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:Xx,clipping_planes_vertex:qx,color_fragment:Yx,color_pars_fragment:Kx,color_pars_vertex:Jx,color_vertex:Qx,common:jx,defaultnormal_vertex:Zx,displacementmap_pars_vertex:$x,displacementmap_vertex:ty,emissivemap_fragment:ey,emissivemap_pars_fragment:ny,colorspace_fragment:iy,colorspace_pars_fragment:sy,envmap_fragment:ry,envmap_common_pars_fragment:ay,envmap_pars_fragment:oy,envmap_pars_vertex:ly,envmap_physical_pars_fragment:vy,envmap_vertex:cy,fog_vertex:hy,fog_pars_vertex:uy,fog_fragment:fy,fog_pars_fragment:dy,gradientmap_pars_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:xy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:_y,lights_phong_fragment:Sy,lights_phong_pars_fragment:by,lights_physical_fragment:Ey,lights_physical_pars_fragment:wy,lights_fragment_begin:Ty,lights_fragment_maps:Ay,lights_fragment_end:Ry,lightprobes_pars_fragment:Cy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Iy,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:Dy,map_fragment:Ny,map_pars_fragment:Uy,map_particle_fragment:Fy,map_particle_pars_fragment:Oy,metalnessmap_fragment:By,metalnessmap_pars_fragment:zy,morphinstance_vertex:Hy,morphcolor_vertex:ky,morphnormal_vertex:Gy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Wy,normal_fragment_begin:Xy,normal_fragment_maps:qy,normal_pars_fragment:Yy,normal_pars_vertex:Ky,normal_vertex:Jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Zy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:tv,opaque_fragment:ev,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:av,roughnessmap_fragment:ov,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:hv,shadowmap_vertex:uv,shadowmask_pars_fragment:fv,skinbase_vertex:dv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:xv,specularmap_pars_fragment:yv,tonemapping_fragment:vv,tonemapping_pars_fragment:Mv,transmission_fragment:_v,transmission_pars_fragment:Sv,uv_pars_fragment:bv,uv_pars_vertex:Ev,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Rv,backgroundCube_vert:Cv,backgroundCube_frag:Pv,cube_vert:Iv,cube_frag:Lv,depth_vert:Dv,depth_frag:Nv,distance_vert:Uv,distance_frag:Fv,equirect_vert:Ov,equirect_frag:Bv,linedashed_vert:zv,linedashed_frag:Hv,meshbasic_vert:kv,meshbasic_frag:Gv,meshlambert_vert:Vv,meshlambert_frag:Wv,meshmatcap_vert:Xv,meshmatcap_frag:qv,meshnormal_vert:Yv,meshnormal_frag:Kv,meshphong_vert:Jv,meshphong_frag:Qv,meshphysical_vert:jv,meshphysical_frag:Zv,meshtoon_vert:$v,meshtoon_frag:t1,points_vert:e1,points_frag:n1,shadow_vert:i1,shadow_frag:s1,sprite_vert:r1,sprite_frag:a1},Uo=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:_r});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===br&&(e.minFilter=ti),new da(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new da(1,10,null),this._boxMesh=new Qt(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Rs||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};o1=256,Sm=256,l1=512,Af=class{constructor(t){this._cubeMapGenerator=new fh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oh(6/r),16),o1),o=Math.min(2*a,Sm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dh(a,!1,!1),n.texture.minFilter=ti);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===Qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oh(s),Sm),l1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Zt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},cs={basic:{uniforms:Jn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Jn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Jn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Jn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Jn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Jn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Jn([Zt.points,Zt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Jn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Jn([Zt.common,Zt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Jn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Jn([Zt.sprite,Zt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Jn([Zt.common,Zt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Jn([Zt.lights,Zt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};cs.physical={uniforms:Jn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};hh={r:0,b:0,g:0},h1=new _e,Gm=new be;Gm.set(-1,0,0,0,1,0,0,0,1);bm=256,g1=3,x1=20,Vm=256,Wm=16,y1=3,v1=new X,M1=new ae,ya=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=v1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(M1));let p=new da(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bm,oh(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===Qs?this._setSize(t.image.length===0?bm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dh(t,!1,!1),n=Math.log2(t)-g1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_1(),this._integrationMaterial=S1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};I1={[Yu]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[Qu]:"CUSTOM_TONE_MAPPING"};Xm=new ei,qm=new As(1,1),Ym=new to(1),Km=new qa,Jm=new $l,Qm=new $a,Em=[],wm=[],Tm=new Float32Array(16),Am=new Float32Array(9),Rm=new Float32Array(4);Rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Z1(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yM(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;xa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);vM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};MM=37297,_M=0;Im=new be;wM={[Yu]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[bo]:"ACESFilmic",[ju]:"AgX",[Zu]:"Neutral",[Qu]:"Custom"};uh=new X;IM=/^[ \t]*#include +<([\w\d./]+)>/gm;DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;UM={[Mr]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};OM={[Qs]:"ENVMAP_MODE_REFRACTION"};zM={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};GM=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Df(t),e.set(t,n)),n}},Df=class{constructor(t){this.id=GM++,this.code=t,this.usedTimes=0}};QM=0;t_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`,n_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],i_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Hm=new _e,Do=new X,Tf=new X;l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c_=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:l_,fragmentShader:c_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends is{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,M=typeof XRWebGLBinding<"u",p=new Nf,m={},v=e.getContextAttributes(),C=null,S=null,P=[],w=[],x=new zt,y=null,D=null,_=new kn;_.viewport=new Be;let H=new kn;H.viewport=new Be;let V=[_,H],z=new Mc,j=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let L=P[I];return L===void 0&&(L=new aa,P[I]=L),L.getTargetRaySpace()},this.getControllerGrip=function(I){let L=P[I];return L===void 0&&(L=new aa,P[I]=L),L.getGripSpace()},this.getHand=function(I){let L=P[I];return L===void 0&&(L=new aa,P[I]=L),L.getHandSpace()};function rt(I){let L=w.indexOf(I.inputSource);if(L===-1)return;let E=P[L];E!==void 0&&(E.update(I.inputSource,I.frame,c||a),E.dispatchEvent({type:I.type,data:I.inputSource}))}function $(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ft);for(let I=0;I<P.length;I++){let L=w[I];L!==null&&(w[I]=null,P[I].disconnect(L))}j=null,J=null,p.reset();for(let I in m)delete m[I];if(t.setRenderTarget(C),f=null,d=null,u=null,s=null,S=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),D!==null){let I=D.camera;I.fov=D.fov,I.zoom=D.zoom,I.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ft),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let E=null,A=null,b=null;v.depth&&(b=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,E=v.stencil?os:ns,A=v.stencil?Er:Ji);let N={colorFormat:e.RGBA8,depthFormat:b,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(N),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ni(d.textureWidth,d.textureHeight,{format:Ai,type:oi,depthTexture:new As(d.textureWidth,d.textureHeight,A,void 0,void 0,void 0,void 0,void 0,void 0,E),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let E={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,E),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ni(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ft(I){for(let L=0;L<I.removed.length;L++){let E=I.removed[L],A=w.indexOf(E);A>=0&&(w[A]=null,P[A].disconnect(E))}for(let L=0;L<I.added.length;L++){let E=I.added[L],A=w.indexOf(E);if(A===-1){for(let N=0;N<P.length;N++)if(N>=w.length){w.push(E),A=N;break}else if(w[N]===null){w[N]=E,A=N;break}if(A===-1)break}let b=P[A];b&&b.connect(E)}}function st(I,L){L===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(L.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let L=I.near,E=I.far;p.texture!==null&&(p.depthNear>0&&(L=p.depthNear),p.depthFar>0&&(E=p.depthFar)),z.near=H.near=_.near=L,z.far=H.far=_.far=E,(j!==z.near||J!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),j=z.near,J=z.far),z.layers.mask=I.layers.mask|6,_.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let A=I.parent,b=z.cameras;st(z,A);for(let N=0;N<b.length;N++)st(b[N],A);z.projectionMatrix.copy(_.projectionMatrix),z.projectionMatrixInverse.copy(_.projectionMatrixInverse),D===null&&I.isPerspectiveCamera&&(D={camera:I,fov:I.fov,zoom:I.zoom}),pt(I,z,A)};function pt(I,L,E){E===null?I.matrix.copy(L.matrixWorld):(I.matrix.copy(E.matrixWorld),I.matrix.invert(),I.matrix.multiply(L.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrixInverse.copy(L.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Ql*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=I)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(I){return m[I]};let Pt=null;function xt(I,L){if(h=L.getViewerPose(c||a),g=L,h!==null){let E=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let A=!1;E.length!==z.cameras.length&&(z.cameras.length=0,A=!0);for(let tt=0;tt<E.length;tt++){let nt=E[tt],Dt=null;if(f!==null)Dt=f.getViewport(nt);else{let Et=u.getViewSubImage(d,nt);Dt=Et.viewport,tt===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let ut=V[tt];ut===void 0&&(ut=new kn,ut.layers.enable(tt),ut.viewport=new Be,V[tt]=ut),ut.matrix.fromArray(nt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(nt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),tt===0&&(z.matrix.copy(ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),A===!0&&z.cameras.push(ut)}let b=s.enabledFeatures;if(b&&b.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let tt=u.getDepthInformation(E[0]);tt&&tt.isValid&&tt.texture&&p.init(tt,s.renderState)}if(b&&b.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let tt=0;tt<E.length;tt++){let nt=E[tt].camera;if(nt){let Dt=m[nt];Dt||(Dt=new eo,m[nt]=Dt);let ut=u.getCameraImage(nt);Dt.sourceTexture=ut}}}}for(let E=0;E<P.length;E++){let A=w[E],b=P[E];A!==null&&b!==void 0&&b.update(A,L,c||a)}Pt&&Pt(I,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),g=null}let It=new km;It.setAnimationLoop(xt),this.setAnimationLoop=function(I){Pt=I},this.dispose=function(){}}},h_=new _e,jm=new be;jm.set(-1,0,0,0,1,0,0,0,1);d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;ph=class{constructor(t={}){let{canvas:e=om(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,p=new Set([Pc,Cc,Rc]),m=new Set([oi,Ji,ga,Er,wc,Tc]),v=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,x=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,H=!1,V=null,z=null,j=null,J=null;this._outputColorSpace=yn;let rt=0,$=0,ft=null,st=-1,pt=null,Pt=new Be,xt=new Be,It=null,I=new ae(0),L=0,E=e.width,A=e.height,b=1,N=null,Z=null,tt=new Be(0,0,E,A),nt=new Be(0,0,E,A),Dt=!1,ut=new Vs,Et=new ec,U=!1,K=!1,k=new _e,et=new X,it=new Be,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function at(){return ft===null?b:1}let B=n;function Wt(R,Q){return e.getContext(R,Q)}let Ot,yt,At,wt,Bt,Ht,F,T,ot,Nt,St,Xt,Kt,_t,bt,qt,oe,W,vt,Ut,kt,G,q;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),B===null){let Q="webgl2";if(B=Wt(Q,R),B===null)throw Wt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(R){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Me("WebGLRenderer: "+R.message),R}function dt(){Ot=new w1(B),Ot.init(),kt=new o_(B,Ot),yt=new p1(B,Ot,t,kt),At=new r_(B,Ot),yt.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),z=B.createFramebuffer(),j=B.createFramebuffer(),J=B.createFramebuffer(),wt=new R1(B),Bt=new XM,Ht=new a_(B,Ot,At,Bt,yt,kt,wt),F=new E1(_),T=new Ax(B),G=new f1(B,T),ot=new T1(B,T,wt,G),Nt=new P1(B,ot,T,G,wt),W=new C1(B,yt,Ht),bt=new m1(Bt),St=new WM(_,F,Ot,yt,G,bt),Xt=new u_(_,Bt),Kt=new YM,_t=new $M(Ot),oe=new u1(_,F,At,Nt,g,l),qt=new s_(_,Nt,yt),q=new f_(B,wt,yt,At),vt=new d1(B,Ot,wt),Ut=new A1(B,Ot,wt),wt.programs=St.programs,_.capabilities=yt,_.extensions=Ot,_.properties=Bt,_.renderLists=Kt,_.shadowMap=qt,_.state=At,_.info=wt}M!==oi&&(D=new L1(M,e.width,e.height,o,s,r));let Y=new Uf(_,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(R){R===void 0||R===b||(b=R,this.setSize(E,A,!1))},this.getSize=function(R){return R.set(E,A)},this.setSize=function(R,Q,mt=!0){if(Y.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}E=R,A=Q,e.width=Math.floor(R*b),e.height=Math.floor(Q*b),mt===!0&&(e.style.width=R+"px",e.style.height=Q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(E*b,A*b).floor()},this.setDrawingBufferSize=function(R,Q,mt){E=R,A=Q,b=mt,e.width=Math.floor(R*mt),e.height=Math.floor(Q*mt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.setEffects=function(R){if(M===oi){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Q=0;Q<R.length;Q++)if(R[Q].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Pt)},this.getViewport=function(R){return R.copy(tt)},this.setViewport=function(R,Q,mt,lt){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,Q,mt,lt),At.viewport(Pt.copy(tt).multiplyScalar(at()).round())},this.getScissor=function(R){return R.copy(nt)},this.setScissor=function(R,Q,mt,lt){R.isVector4?nt.set(R.x,R.y,R.z,R.w):nt.set(R,Q,mt,lt),At.scissor(xt.copy(nt).multiplyScalar(at()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){At.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){N=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,mt=!0){let lt=0;if(R){let ht=!1;if(ft!==null){let Gt=ft.texture.format;ht=p.has(Gt)}if(ht){let Gt=ft.texture.type,ee=m.has(Gt),Vt=oe.getClearColor(),jt=oe.getClearAlpha(),pe=Vt.r,ve=Vt.g,Le=Vt.b;ee?(v[0]=pe,v[1]=ve,v[2]=Le,v[3]=jt,B.clearBufferuiv(B.COLOR,0,v)):(C[0]=pe,C[1]=ve,C[2]=Le,C[3]=jt,B.clearBufferiv(B.COLOR,0,C))}else lt|=B.COLOR_BUFFER_BIT}Q&&(lt|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(lt|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&B.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),V=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),D!==null&&D.dispose(),oe.dispose(),Kt.dispose(),_t.dispose(),Ht.dispose(),Bt.dispose(),F.dispose(),Nt.dispose(),ot.dispose(),G.dispose(),q.dispose(),St.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",je),Y.removeEventListener("sessionend",Ee),Se.stop()};function Mt(R){R.preventDefault(),Xa("WebGLRenderer: Context Lost."),H=!0}function Tt(){Xa("WebGLRenderer: Context Restored."),H=!1;let R=wt.autoReset,Q=qt.enabled,mt=qt.autoUpdate,lt=qt.needsUpdate,ht=qt.type;dt(),wt.autoReset=R,qt.enabled=Q,qt.autoUpdate=mt,qt.needsUpdate=lt,qt.type=ht}function Lt(R){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function re(R){let Q=R.target;Q.removeEventListener("dispose",re),te(Q)}function te(R){de(R),Bt.remove(R)}function de(R){let Q=Bt.get(R).programs;Q!==void 0&&(Q.forEach(function(mt){St.releaseProgram(mt)}),(R.isShaderMaterial||R.isNodeMaterial)&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,mt,lt,ht,Gt){Q===null&&(Q=gt);let ee=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,Vt=Ms(R,Q,mt,lt,ht);At.setMaterial(lt,ee);let jt=mt.index,pe=1;if(lt.wireframe===!0){if(jt=ot.getWireframeAttribute(mt),jt===void 0)return;pe=2}let ve=mt.drawRange,Le=mt.attributes.position,he=ve.start*pe,Ae=(ve.start+ve.count)*pe;Gt!==null&&(he=Math.max(he,Gt.start*pe),Ae=Math.min(Ae,(Gt.start+Gt.count)*pe)),jt!==null?(he=Math.max(he,0),Ae=Math.min(Ae,jt.count)):Le!=null&&(he=Math.max(he,0),Ae=Math.min(Ae,Le.count));let en=Ae-he;if(en<0||en===1/0)return;G.setup(ht,lt,Vt,mt,jt);let Xe,Ke=vt;if(jt!==null&&(Xe=T.get(jt),Ke=Ut,Ke.setIndex(Xe)),ht.isMesh)lt.wireframe===!0?(At.setLineWidth(lt.wireframeLinewidth*at()),Ke.setMode(B.LINES)):Ke.setMode(B.TRIANGLES);else if(ht.isLine){let En=lt.linewidth;En===void 0&&(En=1),At.setLineWidth(En*at()),ht.isLineSegments?Ke.setMode(B.LINES):ht.isLineLoop?Ke.setMode(B.LINE_LOOP):Ke.setMode(B.LINE_STRIP)}else ht.isPoints?Ke.setMode(B.POINTS):ht.isSprite&&Ke.setMode(B.TRIANGLES);if(ht.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Ke.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let En=ht._multiDrawStarts,le=ht._multiDrawCounts,Un=ht._multiDrawCount,qe=jt?T.get(jt).bytesPerElement:1,ar=Bt.get(lt).currentProgram.getUniforms();for(let Xn=0;Xn<Un;Xn++)ar.setValue(B,"_gl_DrawID",Xn),Ke.render(En[Xn]/qe,le[Xn])}else if(ht.isInstancedMesh)Ke.renderInstances(he,en,ht.count);else if(mt.isInstancedBufferGeometry){let En=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,le=Math.min(mt.instanceCount,En);Ke.renderInstances(he,en,le)}else Ke.render(he,en)};function Te(R,Q,mt,lt){V!==null&&R.isNodeMaterial&&V.setObject(lt,R),U===!0&&bt.setState(R,mt,!1),R.transparent===!0&&R.side===De&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,bn(R,Q,lt),R.side=Js,R.needsUpdate=!0,bn(R,Q,lt),R.side=De):bn(R,Q,lt)}this.compile=function(R,Q,mt=null){mt===null&&(mt=R),V!==null&&V.renderStart(R,Q,mt),w=_t.get(mt),w.init(Q),y.push(w),mt.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Q.layers)&&(w.pushLight(ht),ht.castShadow&&w.pushShadow(ht))}),R!==mt&&R.traverseVisible(function(ht){ht.isLight&&ht.layers.test(Q.layers)&&(w.pushLight(ht),ht.castShadow&&w.pushShadow(ht))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),K=this.localClippingEnabled,U=bt.init(this.clippingPlanes,K),U===!0&&bt.setGlobalState(this.clippingPlanes,Q),V!==null&&qt.render(w.state.shadowsArray,mt,Q);let lt=new Set;return R.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Gt=ht.material;if(Gt)if(Array.isArray(Gt))for(let ee=0;ee<Gt.length;ee++){let Vt=Gt[ee];Te(Vt,mt,Q,ht),lt.add(Vt)}else Te(Gt,mt,Q,ht),lt.add(Gt)}),w=y.pop(),V!==null&&V.renderEnd(),lt},this.compileAsync=function(R,Q,mt=null){let lt=this.compile(R,Q,mt);return new Promise(ht=>{function Gt(){if(lt.forEach(function(ee){let jt=Bt.get(ee).currentProgram;(jt===void 0||jt.isReady())&&lt.delete(ee)}),lt.size===0){ht(R);return}setTimeout(Gt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ke=null;function sn(R){ke&&ke(R)}function je(){Se.stop()}function Ee(){Se.start()}let Se=new km;Se.setAnimationLoop(sn),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(R){ke=R,Y.setAnimationLoop(R),R===null?Se.stop():Se.start()},Y.addEventListener("sessionstart",je),Y.addEventListener("sessionend",Ee),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(R,Q);let mt=Y.enabled===!0&&Y.isPresenting===!0,lt=D!==null&&(ft===null||mt)&&D.begin(_,ft);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(Q),Q=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Q,ft),w=_t.get(R,y.length),w.init(Q),w.state.textureUnits=Ht.getTextureUnits(),y.push(w),k.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Et.setFromArrayCamera(Q):ut.setFromProjectionMatrix(k,Si,Q.reversedDepth),K=this.localClippingEnabled,U=bt.init(this.clippingPlanes,K),P=Kt.get(R,x.length),P.init(),x.push(P),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&Ie(ee,Q,-1/0,_.sortObjects)}Ie(R,Q,0,_.sortObjects),P.finish(),V!==null&&V.updateLights(w.state.lightsArray),_.sortObjects===!0&&P.sort(N,Z),ct=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ct&&oe.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),U===!0&&bt.beginShadows();let ht=w.state.shadowsArray;if(qt.render(ht,R,Q),U===!0&&bt.endShadows(),(lt&&D.hasRenderPass())===!1){let ee=P.opaque,Vt=P.transmissive;if(w.setupLights(),Q.isArrayCamera){let jt=Q.cameras;if(Vt.length>0)for(let pe=0,ve=jt.length;pe<ve;pe++){let Le=jt[pe];tn(ee,Vt,R,Le)}ct&&oe.render(R);for(let pe=0,ve=jt.length;pe<ve;pe++){let Le=jt[pe];rn(P,R,Le,Le.viewport)}}else Vt.length>0&&tn(ee,Vt,R,Q),ct&&oe.render(R),rn(P,R,Q)}ft!==null&&$===0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft)),lt&&D.end(_),R.isScene===!0&&R.onAfterRender(_,R,Q),G.resetDefaultState(),st=-1,pt=null,y.pop(),y.length>0?(w=y[y.length-1],Ht.setTextureUnits(w.state.textureUnits),U===!0&&bt.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,V!==null&&V.renderEnd()};function Ie(R,Q,mt,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)mt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let ee=Q.isArrayCamera?Et:ut;if(!R.frustumCulled||R.intersectsFrustum(ee)){lt&&it.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let Vt=Nt.update(R),jt=R.material;jt.visible&&P.push(R,Vt,jt,mt,it.z,null,Q)}}else if(R.isMesh||R.isLine||R.isPoints){let ee=Q.isArrayCamera?Et:ut;if(!R.frustumCulled||R.intersectsFrustum(ee)){let Vt=Nt.update(R),jt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),it.copy(R.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),it.copy(Vt.boundingSphere.center)),it.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(jt)){let pe=Vt.groups;for(let ve=0,Le=pe.length;ve<Le;ve++){let he=pe[ve],Ae=jt[he.materialIndex];Ae&&Ae.visible&&P.push(R,Vt,Ae,mt,it.z,he,Q)}}else jt.visible&&P.push(R,Vt,jt,mt,it.z,null,Q)}}}let Gt=R.children;for(let ee=0,Vt=Gt.length;ee<Vt;ee++)Ie(Gt[ee],Q,mt,lt)}function rn(R,Q,mt,lt){let{opaque:ht,transmissive:Gt,transparent:ee}=R;w.setupLightsView(mt),U===!0&&bt.setGlobalState(_.clippingPlanes,mt),lt&&At.viewport(Pt.copy(lt)),ht.length>0&&xn(ht,Q,mt),Gt.length>0&&xn(Gt,Q,mt),ee.length>0&&xn(ee,Q,mt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function tn(R,Q,mt,lt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[lt.id]===void 0){let he=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[lt.id]=new ni(1,1,{generateMipmaps:!0,type:he?mi:oi,minFilter:br,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Gt=w.state.transmissionRenderTarget[lt.id],ee=lt.viewport||Pt;Gt.setSize(ee.z*_.transmissionResolutionScale,ee.w*_.transmissionResolutionScale);let Vt=_.getRenderTarget(),jt=_.getActiveCubeFace(),pe=_.getActiveMipmapLevel();_.setRenderTarget(Gt),_.getClearColor(I),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),ct&&oe.render(mt);let ve=_.toneMapping;_.toneMapping=as;let Le=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),w.setupLightsView(lt),U===!0&&bt.setGlobalState(_.clippingPlanes,lt),xn(R,mt,lt),Ht.updateMultisampleRenderTarget(Gt),Ht.updateRenderTargetMipmap(Gt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ae=0,en=Q.length;Ae<en;Ae++){let Xe=Q[Ae],{object:Ke,geometry:En,material:le,group:Un}=Xe;if(le.side===De&&Ke.layers.test(lt.layers)){let qe=le.side;le.side=An,le.needsUpdate=!0,Ve(Ke,mt,lt,En,le,Un),le.side=qe,le.needsUpdate=!0,he=!0}}he===!0&&(Ht.updateMultisampleRenderTarget(Gt),Ht.updateRenderTargetMipmap(Gt))}_.setRenderTarget(Vt,jt,pe),_.setClearColor(I,L),Le!==void 0&&(lt.viewport=Le),_.toneMapping=ve}function xn(R,Q,mt){let lt=Q.isScene===!0?Q.overrideMaterial:null;for(let ht=0,Gt=R.length;ht<Gt;ht++){let ee=R[ht],{object:Vt,geometry:jt,group:pe}=ee,ve=ee.material;ve.allowOverride===!0&&lt!==null&&(ve=lt),Vt.layers.test(mt.layers)&&Ve(Vt,Q,mt,jt,ve,pe)}}function Ve(R,Q,mt,lt,ht,Gt){V!==null&&ht.isNodeMaterial&&V.setObject(R,ht),R.onBeforeRender(_,Q,mt,lt,ht,Gt),R.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ht.onBeforeRender(_,Q,mt,lt,R,Gt),ht.transparent===!0&&ht.side===De&&ht.forceSinglePass===!1?(ht.side=An,ht.needsUpdate=!0,_.renderBufferDirect(mt,Q,lt,ht,R,Gt),ht.side=Js,ht.needsUpdate=!0,_.renderBufferDirect(mt,Q,lt,ht,R,Gt),ht.side=De):_.renderBufferDirect(mt,Q,lt,ht,R,Gt),R.onAfterRender(_,Q,mt,lt,ht,Gt)}function Sn(R){let Q=0;for(let mt of R)mt.texture!==null&&Q++;return Q}function bn(R,Q,mt){Q.isScene!==!0&&(Q=gt);let lt=Bt.get(R),ht=w.state.lights,Gt=w.state.shadowsArray,ee=ht.state.version,Vt=St.getParameters(R,ht.state,Gt,Q,mt,w.state.lightProbeGridArray),jt=St.getProgramCacheKey(Vt),pe=lt.programs;lt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Q.environment:null,lt.fog=Q.fog;let ve=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;lt.envMap=F.get(R.envMap||lt.environment,ve),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,pe===void 0&&(R.addEventListener("dispose",re),pe=new Map,lt.programs=pe,lt.programVariants=new Map);let Le=pe.get(jt);if(Le!==void 0){if(lt.currentProgram===Le&&lt.lightsStateVersion===ee)return jn(R,Vt),Le}else Vt.uniforms=St.getUniforms(R),V!==null&&R.isNodeMaterial&&V.build(R,mt,Vt),R.onBeforeCompile(Vt,_),Le=St.acquireProgram(Vt,jt),pe.set(jt,Le),lt.uniforms=Vt.uniforms;let he=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(he.clippingPlanes=bt.uniform),jn(R,Vt),lt.needsLights=ji(R),lt.lightsStateVersion=ee,lt.needsLights&&(he.ambientLightColor.value=ht.state.ambient,he.sunLights.value=ht.state.sun,he.sunLightShadows.value=ht.state.sunShadow,he.directionalLights.value=ht.state.directional,he.directionalLightShadows.value=ht.state.directionalShadow,he.spotLights.value=ht.state.spot,he.spotLightShadows.value=ht.state.spotShadow,he.rectAreaLights.value=ht.state.rectArea,he.ltc_1.value=ht.state.rectAreaLTC1,he.ltc_2.value=ht.state.rectAreaLTC2,he.pointLights.value=ht.state.point,he.pointLightShadows.value=ht.state.pointShadow,he.hemisphereLights.value=ht.state.hemi,he.sunShadowMatrix.value=ht.state.sunShadowMatrix,he.sunShadowCascade.value=ht.state.sunShadowCascade,he.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,he.spotLightMatrix.value=ht.state.spotLightMatrix,he.spotLightMap.value=ht.state.spotLightMap,he.pointShadowMatrix.value=ht.state.pointShadowMatrix),lt.numLightProbeGrids=Sn(w.state.lightProbeGridArray),lt.currentProgram=Le,lt.uniformsList=null,Le}function pn(R,Q,mt,lt,ht){let Gt=Bt.get(R),ee=Gt.currentProgram.id+","+lt+","+ht,Vt=Gt.programVariants.get(ee);return Vt===void 0?(Vt=bn(R,Q,mt),Gt.programVariants.set(ee,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=lt,Gt.toneMapping=ht),Vt}function ri(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=xa.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function jn(R,Q){let mt=Bt.get(R);mt.outputColorSpace=Q.outputColorSpace,mt.batching=Q.batching,mt.batchingColor=Q.batchingColor,mt.instancing=Q.instancing,mt.instancingColor=Q.instancingColor,mt.instancingMorph=Q.instancingMorph,mt.skinning=Q.skinning,mt.morphTargets=Q.morphTargets,mt.morphNormals=Q.morphNormals,mt.morphColors=Q.morphColors,mt.morphTargetsCount=Q.morphTargetsCount,mt.numClippingPlanes=Q.numClippingPlanes,mt.numIntersection=Q.numClipIntersection,mt.vertexAlphas=Q.vertexAlphas,mt.vertexTangents=Q.vertexTangents,mt.toneMapping=Q.toneMapping}function Ms(R,Q,mt,lt,ht){Q.isScene!==!0&&(Q=gt),Ht.resetTextureUnits();let Gt=Q.fog,ee=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?Q.environment:null,Vt=ft===null?_.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Ne.workingColorSpace,jt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,pe=F.get(lt.envMap||ee,jt),ve=lt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Le=!!mt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),he=!!mt.morphAttributes.position,Ae=!!mt.morphAttributes.normal,en=!!mt.morphAttributes.color,Xe=as;lt.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let Ke=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,En=Ke!==void 0?Ke.length:0,le=Bt.get(lt),Un=w.state.lights;if(U===!0&&(K===!0||R!==pt)){let an=R===pt&&lt.id===st;bt.setState(lt,R,an)}let qe=!1,ar=!1;lt.version===le.__version?le.needsLights&&le.lightsStateVersion!==Un.state.version||ht.isBatchedMesh&&le.batching===!1||!ht.isBatchedMesh&&le.batching===!0||ht.isBatchedMesh&&le.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&le.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&le.instancing===!1||!ht.isInstancedMesh&&le.instancing===!0||ht.isSkinnedMesh&&le.skinning===!1||!ht.isSkinnedMesh&&le.skinning===!0||ht.isInstancedMesh&&le.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&le.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&le.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&le.instancingMorph===!1&&ht.morphTexture!==null||le.envMap!==pe||lt.fog===!0&&le.fog!==Gt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==bt.numPlanes||le.numIntersection!==bt.numIntersection)||le.vertexAlphas!==ve||le.vertexTangents!==Le||le.morphTargets!==he||le.morphNormals!==Ae||le.morphColors!==en||le.morphTargetsCount!==En||le.numLightProbeGrids!==Sn(w.state.lightProbeGridArray)?qe=!0:(le.outputColorSpace!==Vt||le.toneMapping!==Xe)&&(ar=!0):(qe=!0,le.__version=lt.version);let Xn=le.currentProgram;(qe===!0||ar===!0)&&(Xn=ar===!0?pn(lt,Q,ht,Vt,Xe):bn(lt,Q,ht),V&&lt.isNodeMaterial&&V.onUpdateProgram(lt,Xn,le));let ol=!1,Os=!1,or=!1,Ge=Xn.getUniforms(),Fn=le.uniforms;if(At.useProgram(Xn.program)&&(ol=!0,Os=!0,or=!0),lt.id!==st&&(st=lt.id,Os=!0),ol||pt!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ge.setValue(B,"projectionMatrix",R.projectionMatrix),Ge.setValue(B,"viewMatrix",R.matrixWorldInverse);let wn=Ge.map.cameraPosition;wn!==void 0&&wn.setValue(B,et.setFromMatrixPosition(R.matrixWorld)),yt.logarithmicDepthBuffer&&Ge.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ge.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),pt!==R&&(pt=R,Os=!0,or=!0)}if(le.needsLights&&(Un.state.sunShadowMap.length>0&&Ge.setValue(B,"sunShadowMap",Un.state.sunShadowMap,Ht),Un.state.directionalShadowMap.length>0&&Ge.setValue(B,"directionalShadowMap",Un.state.directionalShadowMap,Ht),Un.state.spotShadowMap.length>0&&Ge.setValue(B,"spotShadowMap",Un.state.spotShadowMap,Ht),Un.state.pointShadowMap.length>0&&Ge.setValue(B,"pointShadowMap",Un.state.pointShadowMap,Ht)),ht.isSkinnedMesh){Ge.setOptional(B,ht,"bindMatrix"),Ge.setOptional(B,ht,"bindMatrixInverse");let an=ht.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ge.setValue(B,"boneTexture",an.boneTexture,Ht))}ht.isBatchedMesh&&(Ge.setOptional(B,ht,"batchingTexture"),Ge.setValue(B,"batchingTexture",ht._matricesTexture,Ht),Ge.setOptional(B,ht,"batchingIdTexture"),Ge.setValue(B,"batchingIdTexture",ht._indirectTexture,Ht),Ge.setOptional(B,ht,"batchingColorTexture"),ht._colorsTexture!==null&&Ge.setValue(B,"batchingColorTexture",ht._colorsTexture,Ht));let Fi=mt.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&W.update(ht,mt,Xn),(Os||le.receiveShadow!==ht.receiveShadow)&&(le.receiveShadow=ht.receiveShadow,Ge.setValue(B,"receiveShadow",ht.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&Q.environment!==null&&(Fn.envMapIntensity.value=Q.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=p_()),Os){if(Ge.setValue(B,"toneMappingExposure",_.toneMappingExposure),le.needsLights&&Fs(Fn,or),Gt&&lt.fog===!0&&Xt.refreshFogUniforms(Fn,Gt),Xt.refreshMaterialUniforms(Fn,lt,b,A,w.state.transmissionRenderTarget[R.id]),le.needsLights&&le.numLightProbeGrids>0){let an=S,wn=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(an.textures[wn]=Zi.texture,an.min[wn]=Zi.boundingBox.min,an.max[wn]=Zi.boundingBox.max,an.resolution[wn]=Zi.resolution,an.intensity[wn]=Zi.intensity,wn++);for(let Zi in an)an[Zi].length=wn;Fn.probesSH.value=an.textures,Fn.probesMin.value=an.min,Fn.probesMax.value=an.max,Fn.probesResolution.value=an.resolution,Fn.probesIntensity.value=an.intensity}xa.upload(B,ri(le),Fn,Ht)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(xa.upload(B,ri(le),Fn,Ht),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ge.setValue(B,"center",ht.center),Ge.setValue(B,"modelViewMatrix",ht.modelViewMatrix),Ge.setValue(B,"normalMatrix",ht.normalMatrix),Ge.setValue(B,"modelMatrix",ht.matrixWorld),lt.uniformsGroups!==void 0){let an=lt.uniformsGroups;for(let wn=0,Zi=an.length;wn<Zi;wn++){let Od=an[wn];q.update(Od,Xn),q.bind(Od,Xn)}}return Xn}function Fs(R,Q){R.ambientLightColor.needsUpdate=Q,R.sunLights.needsUpdate=Q,R.sunLightShadows.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function ji(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(R,Q,mt){let lt=Bt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=Q,Bt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:mt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){let mt=Bt.get(R);mt.__webglFramebuffer=Q,mt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,mt=0){ft=R,rt=Q,$=mt;let lt=null,ht=!1,Gt=!1;if(R){let Vt=Bt.get(R);if(Vt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(B.FRAMEBUFFER,Vt.__webglFramebuffer),Pt.copy(R.viewport),xt.copy(R.scissor),It=R.scissorTest,At.viewport(Pt),At.scissor(xt),At.setScissorTest(It),st=-1;return}else if(Vt.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(Vt.__hasExternalTextures)Ht.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ve=R.depthTexture;if(Vt.__boundDepthTexture!==ve){if(ve!==null&&Bt.has(ve)&&(R.width!==ve.image.width||R.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Gt=!0);let pe=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(pe[Q])?lt=pe[Q][mt]:lt=pe[Q],ht=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?lt=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(pe)?lt=pe[mt]:lt=pe,Pt.copy(R.viewport),xt.copy(R.scissor),It=R.scissorTest}else Pt.copy(tt).multiplyScalar(b).round(),xt.copy(nt).multiplyScalar(b).round(),It=Dt;if(mt!==0&&(lt=z),At.bindFramebuffer(B.FRAMEBUFFER,lt)&&At.drawBuffers(R,lt),At.viewport(Pt),At.scissor(xt),At.setScissorTest(It),ht){let Vt=Bt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Vt.__webglTexture,mt)}else if(Gt){let Vt=Q;for(let jt=0;jt<R.textures.length;jt++){let pe=Bt.get(R.textures[jt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+jt,pe.__webglTexture,mt,Vt)}}else if(R!==null&&mt!==0){let Vt=Bt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Vt.__webglTexture,mt)}st=-1};function Ui(R){let Q=Bt.get(R);return(Q.__readFormat!==R.format||Q.__readType!==R.type)&&(Q.__readFormat=R.format,Q.__readType=R.type,Q.__formatReadable=yt.textureFormatReadable(R.format),Q.__typeReadable=yt.textureTypeReadable(R.type)),Q}this.readRenderTargetPixels=function(R,Q,mt,lt,ht,Gt,ee,Vt=0){if(!(R&&R.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt){let pe=At.getBoundFramebuffer(B.READ_FRAMEBUFFER);At.bindFramebuffer(B.READ_FRAMEBUFFER,jt);try{let ve=R.textures[Vt],Le=ve.format,he=ve.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Vt);let Ae=Ui(ve);if(Ae.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&mt>=0&&mt<=R.height-ht&&B.readPixels(Q,mt,lt,ht,kt.convert(Le),kt.convert(he),Gt)}finally{At.bindFramebuffer(B.READ_FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(R,Q,mt,lt,ht,Gt,ee,Vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt)if(Q>=0&&Q<=R.width-lt&&mt>=0&&mt<=R.height-ht){let pe=At.getBoundFramebuffer(B.READ_FRAMEBUFFER);At.bindFramebuffer(B.READ_FRAMEBUFFER,jt);let ve=R.textures[Vt],Le=ve.format,he=ve.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Vt);let Ae=Ui(ve);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,en),B.bufferData(B.PIXEL_PACK_BUFFER,Gt.byteLength,B.STREAM_READ),B.readPixels(Q,mt,lt,ht,kt.convert(Le),kt.convert(he),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(B.READ_FRAMEBUFFER,pe);let Xe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await cm(B,Xe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,en),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(en),B.deleteSync(Xe),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,mt=0){let lt=Math.pow(2,-mt),ht=Math.floor(R.image.width*lt),Gt=Math.floor(R.image.height*lt),ee=Q!==null?Q.x:0,Vt=Q!==null?Q.y:0;Ht.setTexture2D(R,0),At.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,mt,0,0,ee,Vt,ht,Gt),At.unbindTexture()},this.copyTextureToTexture=function(R,Q,mt=null,lt=null,ht=0,Gt=0){let ee,Vt,jt,pe,ve,Le,he,Ae,en,Xe=R.isCompressedTexture?R.mipmaps[Gt]:R.image;if(mt!==null)ee=mt.max.x-mt.min.x,Vt=mt.max.y-mt.min.y,jt=mt.isBox3?mt.max.z-mt.min.z:1,pe=mt.min.x,ve=mt.min.y,Le=mt.isBox3?mt.min.z:0;else{let Ge=Math.pow(2,-ht);ee=Math.floor(R.width*Ge),Vt=Math.floor(R.height*Ge),R.isDataArrayTexture?jt=Xe.depth:R.isData3DTexture?jt=Math.floor(Xe.depth*Ge):jt=1,pe=0,ve=0,Le=0}lt!==null?(he=lt.x,Ae=lt.y,en=lt.z):(he=0,Ae=0,en=0);let Ke=kt.convert(Q.format),En=kt.convert(Q.type),le;Q.isData3DTexture?(Ht.setTexture3D(Q,0),le=B.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ht.setTexture2DArray(Q,0),le=B.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Q,0),le=B.TEXTURE_2D),At.activeTexture(B.TEXTURE0),At.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Q.flipY),At.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),At.pixelStorei(B.UNPACK_ALIGNMENT,Q.unpackAlignment);let Un=At.getParameter(B.UNPACK_ROW_LENGTH),qe=At.getParameter(B.UNPACK_IMAGE_HEIGHT),ar=At.getParameter(B.UNPACK_SKIP_PIXELS),Xn=At.getParameter(B.UNPACK_SKIP_ROWS),ol=At.getParameter(B.UNPACK_SKIP_IMAGES);At.pixelStorei(B.UNPACK_ROW_LENGTH,Xe.width),At.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xe.height),At.pixelStorei(B.UNPACK_SKIP_PIXELS,pe),At.pixelStorei(B.UNPACK_SKIP_ROWS,ve),At.pixelStorei(B.UNPACK_SKIP_IMAGES,Le);let Os=R.isDataArrayTexture||R.isData3DTexture,or=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){let Ge=Bt.get(R),Fn=Bt.get(Q),Fi=Bt.get(Ge.__renderTarget),an=Bt.get(Fn.__renderTarget);At.bindFramebuffer(B.READ_FRAMEBUFFER,Fi.__webglFramebuffer),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let wn=0;wn<jt;wn++)Os&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,ht,Le+wn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.get(Q).__webglTexture,Gt,en+wn)),B.blitFramebuffer(pe,ve,pe+ee,ve+Vt,he,Ae,he+ee,Ae+Vt,B.DEPTH_BUFFER_BIT,B.NEAREST);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ht!==0||R.isRenderTargetTexture||Bt.has(R)){let Ge=Bt.get(R),Fn=Bt.get(Q);At.bindFramebuffer(B.READ_FRAMEBUFFER,j),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,J);for(let Fi=0;Fi<jt;Fi++)Os?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,ht,Le+Fi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,ht),or?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fn.__webglTexture,Gt,en+Fi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fn.__webglTexture,Gt),ht!==0?B.blitFramebuffer(pe,ve,pe+ee,ve+Vt,he,Ae,he+ee,Ae+Vt,B.COLOR_BUFFER_BIT,B.NEAREST):or?B.copyTexSubImage3D(le,Gt,he,Ae,en+Fi,pe,ve,ee,Vt):B.copyTexSubImage2D(le,Gt,he,Ae,pe,ve,ee,Vt);At.bindFramebuffer(B.READ_FRAMEBUFFER,null),At.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else or?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(le,Gt,he,Ae,en,ee,Vt,jt,Ke,En,Xe.data):Q.isCompressedArrayTexture?B.compressedTexSubImage3D(le,Gt,he,Ae,en,Xe.width,Xe.height,jt,Ke,Xe.data):B.texSubImage3D(le,Gt,he,Ae,en,ee,Vt,jt,Ke,En,Xe):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Gt,he,Ae,ee,Vt,Ke,En,Xe.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Gt,he,Ae,Xe.width,Xe.height,Ke,Xe.data):B.texSubImage2D(B.TEXTURE_2D,Gt,he,Ae,ee,Vt,Ke,En,Xe);At.pixelStorei(B.UNPACK_ROW_LENGTH,Un),At.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qe),At.pixelStorei(B.UNPACK_SKIP_PIXELS,ar),At.pixelStorei(B.UNPACK_SKIP_ROWS,Xn),At.pixelStorei(B.UNPACK_SKIP_IMAGES,ol),Gt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&B.generateMipmap(le),At.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){rt=0,$=0,ft=null,At.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}});function _a(i){return new fo({color:0,emissive:16777215,emissiveIntensity:i})}var xh,Zm=Zn(()=>{hs();xh=class extends dr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new On;t.deleteAttribute("uv");let e=new un({side:An}),n=new un,s=new yo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ai(t,n,6),o=new mn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qt(t,_a(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qt(t,_a(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qt(t,_a(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qt(t,_a(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Qt(t,_a(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Qt(t,_a(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function ci(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Sa(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),((n^n>>>13)>>>0)/4294967296}function us(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,d)=>Sa(n+h,s+u,r+d);return Ft(Ft(Ft(c(0,0,0),c(1,0,0),a),Ft(c(0,1,0),c(1,1,0),a),o),Ft(Ft(c(0,0,1),c(1,0,1),a),Ft(c(0,1,1),c(1,1,1),a),o),l)}function Pn(i){return[16,8,0].map(t=>{let e=(i>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function ba(i,t,e,n){let s=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let p=0;p<o;p++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=i(t[0]+v*n,t[1]+m*n,t[2]+p*n);let h=(p,m,v)=>p+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),d=[],f=[],g=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<o-1;p++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let C=[],S=0;for(let D=0;D<8;D++){let _=l[h(v+(D&1),m+(D>>1&1),p+(D>>2))];C.push(_),_<0&&(S|=1<<D)}if(S===0||S===255)continue;let P=0,w=0,x=0,y=0;for(let[D,_]of g){if(C[D]<0==C[_]<0)continue;let H=C[D]/(C[D]-C[_]);P+=Ft(D&1,_&1,H),w+=Ft(D>>1&1,_>>1&1,H),x+=Ft(D>>2,_>>2,H),y++}u[h(v,m,p)]=d.length/3,d.push(t[0]+(v+P/y)*n,t[1]+(m+w/y)*n,t[2]+(p+x/y)*n)}let M=(p,m,v,C,S)=>{p<0||m<0||v<0||C<0||(S?f.push(p,m,v,p,v,C):f.push(p,v,m,p,C,v))};for(let p=1;p<o-1;p++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let C=l[h(v,m,p)]<0;C!==l[h(v+1,m,p)]<0&&M(u[h(v,m-1,p-1)],u[h(v,m,p-1)],u[h(v,m,p)],u[h(v,m-1,p)],C),C!==l[h(v,m+1,p)]<0&&M(u[h(v-1,m,p-1)],u[h(v-1,m,p)],u[h(v,m,p)],u[h(v,m,p-1)],C),C!==l[h(v,m,p+1)]<0&&M(u[h(v-1,m-1,p)],u[h(v,m-1,p)],u[h(v,m,p)],u[h(v-1,m,p)],C)}return{P:new Float32Array(d),I:new Uint32Array(f)}}var $t,Ft,Rt,He,me,Ps=Zn(()=>{$t=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Rt=(i,t,e)=>{let n=$t((e-i)/(t-i));return n*n*(3-2*n)},He=(i,t,e,n)=>Ft(i,t,1-Math.exp(-e*n));me=(i,t,e)=>[Ft(i[0],t[0],e),Ft(i[1],t[1],e),Ft(i[2],t[2],e)]});function $m(i,t,e,n){let s=t/i.sx,r=i.a,a=i.b,o=r[0]/i.sx,l=a[0]/i.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],d=s-o,f=e-r[1],g=n-r[2],M=$t((d*c+f*h+g*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(d-c*M,f-h*M,g-u*M)-Ft(i.ra,i.rb,M)}function Of(i){return(t,e,n)=>{let s=9;for(let r of i){let a=$m(r,t,e,n),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function Rr(i,t,e,n,s=.02){let r=i(t+s,e,n)-i(t-s,e,n),a=i(t,e+s,n)-i(t,e-s,n),o=i(t,e,n+s)-i(t,e,n-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function Bo(i,t,e,n,s=.07){let r=new Map,a=9,o=i.map(h=>{let u=$m(h,t,e,n);return a=Math.min(a,u),u});i.forEach((h,u)=>{let d=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,d))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function e0(i,t,e){let n=yh(Ff,i),s=yh(Ff,Math.min(1,i+.02)),r=yh(Ff,Math.max(0,i-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,g)=>f-a[g]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=yh(m_,i)*t,d=-.1*t*t*(1-i*.4);return{p:[(n[0]+h[0]*u+l[0]*d)*e,n[1]+h[1]*u+l[1]*d,n[2]+h[2]*u+l[2]*d],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var vh,Ri,Ci,Qi,Ar,gn,Fo,Oo,Mh,Bf,t0,_h,Ff,m_,yh,Sh=Zn(()=>{Ps();vh=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],Ri=Object.fromEntries(vh.map((i,t)=>[i[0],t])),Ci=Object.fromEntries(vh.map(i=>[i[0],[i[2],i[3],i[4]]])),Qi=[.272,4.05,2.045],Ar=[0,3.73,2.6],gn=(i,t,e,n,s,r={})=>({bone:Ri[i],a:t,b:e,ra:n,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),Fo=[gn("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),gn("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),gn("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),gn("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),gn("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),gn("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),gn("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),gn("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),gn("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),gn("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),gn("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),gn("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[i,t]of[[1,"L"],[-1,"R"]]){let e=n=>[n[0]*i,n[1],n[2]];Fo.push(gn("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),gn("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),gn("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),gn("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),gn("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),gn("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),gn("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),gn("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),gn("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}Oo=[gn("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];Mh=Fo.filter(i=>i.g==="t"),Bf=Of(Fo),t0=Of(Oo),_h=Of([...Mh]);Ff=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],m_=[.17,.24,.27,.25,.17,.05],yh=(i,t)=>{let e=i.length-1,n=$t(t)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=d=>i[$t(d,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(d,f,g,M)=>.5*(2*f+(g-d)*r+(2*d-5*f+4*g-M)*r*r+(3*f-d-3*g+M)*r*r*r);return Array.isArray(o)?o.map((d,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function Hf(i,t,e){let n=Math.abs(i),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*Rt(.24,.46,n)*(1-.25*Rt(.7,1.1,e)),a=Math.min(s,e+1-.42*$t(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*$t(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*$t(2.7-t),r(.6));return[a,o,l]}function zf(i,t,e,n,s,r){let a=Math.abs(i),o=i<0?-1:1,l=us(i*3+9,t*3,e*3),c=us(i*7,t*7+5,e*7),h;if(s==="ear"){let{u:xt,v:It,inner:I,t:L,w:E}=r,A=Math.abs(It),b=Rt(.62,1,xt),N=Rt(.62,1,A);return h={dark:ce.char,light:ce.silver,mix:$t(.16+.25*l+.35*N+.25*b),len:.17+.07*N+.045*b,dir:[L[0]+E[0]*It*.7,L[1]+E[1]*It*.7-.25,L[2]+E[2]*It*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:me(ce.silver,ce.cream,.35*b+.4*N),tipm:.25+.35*Math.max(b,N)},In&&(h.mix=$t(.24+.34*l+.3*N+.15*b),h.len*=1.5,h.amp=.045,h.freq=1.3,h.tipc=ce.silver),I&&(h.light=ce.cream,h.mix=.55,h.len*=.8,h.dens=1.7),xt<.14&&(h.len*=.6+2.5*xt),h}if(s==="jaw"){let xt=Rt(1.9,2.35,e);h={dark:ce.tan,light:ce.white,mix:.55+.35*l,len:.155+.045*xt,dir:[o*.28*a*4,-1,.1+.25*xt],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:ce.cream,tipm:.4};let It=In?1.35*Rt(3.3,3.48,t)*Rt(1.85,2.25,e):Rt(3.38,3.52,t)*Rt(2,2.35,e);h.dark=me(h.dark,ce.rust,.55*It),h.light=me(h.light,ce.peach,.45*It),n[1]>.45&&(h.dens=0);let I=Rt(2.28,2.42,e)*Rt(.24,.12,a)*Rt(3.28,3.4,t);return h.len*=1-.66*I,h.lift*=1-.6*I,h.dir=me(h.dir,[o*a*3,-1,0],I),h}let u=Rt(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),d=Rt(2.15,1.35,t),f=Rt(.5,.15,t),g=Rt(-.35,-.8,n[1])*Rt(1.35,1.75,t)*Rt(.7,.2,a),M=e>-.4,p={dark:me(ce.ink,ce.umber,.45),light:me(ce.grey,ce.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[i*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:ce.silver,tipm:.22};In&&(p.dark=me(ce.ink,ce.char,.35),p.light=me(ce.grey,ce.silver,.35),p.mix=.08+.32*l+.14*c,p.len=.27,p.amp=.046,p.freq=1.3,p.tipm=.26);let m=Rt(.55,1,e)*Rt(3.5,2.3,t);if(e>.55&&(p.dir=[i*.5,-1,-.35*(1-m)],p.len=In?.29:.25,p.mix+=(In?.02:.1)*m),In){let xt=bh(t+(c-.5)*.22,2.36,.21)*Rt(.75,1.05,e)*Rt(.85,.6,a);p.dark=me(p.dark,me(ce.tan,ce.grey,.35),.85*xt),p.light=me(p.light,ce.cream,xt),p.mix=Ft(p.mix,.5,xt),p.tipc=me(p.tipc,ce.cream,xt)}else{let xt=Rt(2.8,1.9,t);p.mix+=.18*xt,p.dark=me(p.dark,ce.brown,.6*xt)}let v={dark:me(ce.tan,ce.peach,f*.6+.25*l),light:me(ce.cream,ce.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(M?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:ce.cream,tipm:.35};if(In){let xt=Rt(.75,.2,t);v.dark=me(ce.tan,me(ce.rust,ce.brown,.3),xt*.8),v.light=me(ce.white,me(ce.peach,ce.rust,.25),.06+xt*.72),v.mix=.42+.4*c,v.len=.29-.06*f,v.amp=.056}let C=$t(d*1+(l-.5)*.35*Rt(0,.5,d)*Rt(1,.5,d)),S=(xt,It,I)=>({...It,dark:me(xt.dark,It.dark,I),light:me(xt.light,It.light,I),mix:Ft(xt.mix,It.mix,I),len:Ft(xt.len,It.len,I),dir:Pi(me(Pi(xt.dir),Pi(It.dir),I)),lift:Ft(xt.lift,It.lift,I),amp:Ft(xt.amp,It.amp,I),freq:Ft(xt.freq,It.freq,I),dens:Ft(xt.dens,It.dens,I),clump:I<.5?xt.clump:It.clump,cl:Ft(xt.cl,It.cl,I),wid:Ft(xt.wid,It.wid,I),tipc:me(xt.tipc,It.tipc,I),tipm:Ft(xt.tipm,It.tipm,I)});if(h=C<=0?p:S(p,v,C),g>0&&(h={...h,dark:me(h.dark,me(ce.umber,ce.pink,.35),g*.6),len:h.len*(1-.35*g),dens:h.dens*(1-.4*g)}),t<.12&&n[1]<-.5&&(h.dens=0),u<=0)return h;let P=a-Qi[0],w=t-Qi[1],x=e-Qi[2],y=Math.hypot(P,w,x),D=Rt(1.55,1.95,e),_={dark:ce.char,light:ce.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:ce.silver,tipm:.35};In&&(_.light=me(ce.silver,ce.cream,.22),_.mix=.4+.36*l+.12*c,_.len=.25,_.amp=.034,_.freq=1.1);let H=Rt(.3,.5,a)*Rt(4.35,4.05,t);_.dir=Pi(me(_.dir,[o*.35,-1,-.12],H)),_.len=Ft(_.len,.25,H);let V=$t(Math.max(Rt(.36,.17,Math.hypot(P*.85,(w+.03)*1.15,x*.7)),Rt(.26,.12,a)*Rt(4.34,4.2,t)*D*Rt(3.7,3.8,t),.8*Rt(3.86,3.96,t)*Rt(4.2,4.08,t)*Rt(.75,.45,a)*D));_.dark=me(_.dark,ce.ink,V*(In?.8:1)),_.light=me(_.light,me(ce.char,ce.grey,.25),V),_.mix=Ft(_.mix,.3+.3*c,V),_.tipm*=1-.75*V,V>.3&&(_.dir=Pi(me(_.dir,[o*Ft(.1,.95,Rt(.2,.42,a)),Ft(.3,-.45,Rt(.2,.42,a)),-.35],V)),_.len=Ft(_.len,.18,V),_.lift=Ft(_.lift,.42,V));let z=In?Rt(1.9,2.1,e)*Rt(.3,.16,a)*Rt(3.7,3.8,t):Rt(2.12,2.36,e)*Rt(.24,.1,a)*Rt(3.78,3.88,t);z>0&&(_.dir=Pi(me(_.dir,[o*.85,.32,-.25],z)),_.dark=me(_.dark,In?ce.ink:ce.umber,z),_.light=me(_.light,In?ce.char:me(ce.char,ce.brown,.5),z),_.len=Ft(_.len,.15,z));let j=t-(4.265+.07*Rt(.1,.45,a)),J=$t((In?.95:1.25)*bh(j,.02,In?.105:.08)*Rt(.055,.13,a)*Rt(.6,.42,a)*Rt(1.68,1.86,e));_.dark=me(_.dark,me(ce.grey,ce.tan,.6),J),_.light=me(_.light,me(ce.silver,ce.cream,.7),J),_.mix=Ft(_.mix,.36+.4*c,J),_.tipc=me(_.tipc,ce.cream,J),J>.15&&(_.dir=Pi(me(_.dir,[o*(.55+.9*a),.75-.6*Rt(.25,.55,a),.25],J)),_.len=Ft(_.len,.25,J),_.lift=Ft(_.lift,.5,J),_.dens*=1+.5*J);let rt=.55*bh(a,.2,.13)*Rt(4.28,4.4,t)*Rt(1.45,1.8,e);_.dark=me(_.dark,ce.grey,rt),_.light=me(_.light,ce.cream,rt);let $=3.8-.08*Rt(.32,.12,a)-.02*Rt(.28,.6,a)-.02*Rt(2.2,2.45,e),ft=Rt($+.045,$-.05,t+(c-.5)*.1)*Rt(1.38,1.72,e);if(_.dark=me(_.dark,me(ce.tan,ce.cream,.35),ft),_.light=me(_.light,ce.white,ft),_.mix=Ft(_.mix,.36+.4*l,ft),_.tipc=me(_.tipc,ce.cream,ft),ft>0){let xt=Rt(2.02,2.3,e);_.dir=Pi(me(_.dir,[o*(.18+.42*xt),-1,.02+.18*xt],ft)),_.len=Ft(_.len,.215,ft),_.lift=Ft(_.lift,.4,ft),_.amp=Ft(_.amp,.03,ft)}let st=$t((In?1.15:1)*bh(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*(In?.7:.9)),0,In?.29:.2))*(.6+.6*c)*(In?.72*Rt(3.8,3.62,t+(c-.5)*.1):1);_.dark=me(_.dark,ce.rust,$t(st)),_.light=me(_.light,me(ce.rust,ce.peach,.6),$t(st*.9)),_.tipm*=1-.7*$t(st);let pt=Rt(2.12,2.32,e)*Rt(.26,.12,a)*Rt(3.74,3.6,t);_.dir=Pi(me(_.dir,[o*(1.15+1.2*a),-1,.08],pt)),_.len*=1-.5*pt*Rt(.17,.05,a),_.lift=Ft(_.lift,.3,pt),_.dens*=1+.9*pt,_.wid=Ft(_.wid,.4,pt),pt>.4&&(_.clump=.06,_.cl=.35);let Pt=Math.hypot(i/1.25,t-Ar[1],e-Ar[2]);if(_.len*=Ft(.22,1,Rt(.12,.26,y))*(1-.55*Rt(.02,.1,w)*Rt(.3,.2,w)*Rt(.22,.1,Math.abs(P))*Rt(1.8,1.95,e))*Ft(Ft(.35,.62,pt),1,Rt(.17,.34,Pt)),(y<.115||Pt<.118)&&(_.dens=0),y<.34){let xt=Rt(.34,.18,y);_.dir=Pi(me(_.dir,[o*P/y,w/y,-.2],xt))}return e>1.9&&n[1]<-.72&&a<.15&&e<2.5&&(_.dens=0),u>=1?_:S(h,_,u)}function i0(){let i=[],t=(e,n,s,r,a,o)=>{let l=ba(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),d=new Float32Array(c*4);for(let f=0;f<c;f++){let g=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(Rr(e,...g),f*3);let M=Bo(n,...g);u.set(M.i,f*4),d.set(M.w,f*4)}i.push({...l,N:h,SI:u,SW:d,kind:o})};t(Bf,Fo,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(t0,Oo,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=Ri[e>0?"earL":"earR"],d=Ri[e>0?"earL2":"earR2"];for(let M of[1,-1])for(let p=0;p<=16;p++)for(let m=0;m<=10;m++){let v=p/16,C=m/10*2-1,S=e0(v,C,e),P=M*.022*(1-C*C*.8);r.push(...S.p.map((D,_)=>D+S.n[_]*P)),a.push(...S.n.map(D=>D*M)),o.push({u:v,v:C,inner:M<0,t:S.t,w:S.w});let w=Ri.head,x=Rt(0,.16,v),y=Rt(.32,.62,v);l.push(w,u,d,0),c.push(1-x,x*(1-y),x*y,0)}let f=11,g=17*f;for(let M=0;M<2;M++)for(let p=0;p<16;p++)for(let m=0;m<10;m++){let v=M*g+p*f+m;M===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}i.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return i}async function s0(i,t,e=7,n){let s=ci(e),r=[],a=0;for(let f of i){let{P:g,I:M,N:p}=f;f.dens=new Float32Array(g.length/3),f.ao=new Float32Array(g.length/3);for(let m=0;m<f.dens.length;m++){let v=[g[m*3],g[m*3+1],g[m*3+2]],C=[p[m*3],p[m*3+1],p[m*3+2]];f.dens[m]=zf(...v,C,f.kind,f.X&&f.X[m]).dens,f.ao[m]=f.kind==="ear"?f.X[m].inner?.9:1:x_(v,C),n&&m%700===0&&await n()}for(let m=0;m<M.length;m+=3){let v=M[m]*3,C=M[m+1]*3,S=M[m+2]*3,P=[g[C]-g[v],g[C+1]-g[v+1],g[C+2]-g[v+2]],w=[g[S]-g[v],g[S+1]-g[v+1],g[S+2]-g[v+2]],x=.5*Math.hypot(P[1]*w[2]-P[2]*w[1],P[2]*w[0]-P[0]*w[2],P[0]*w[1]-P[1]*w[0]),y=(f.dens[M[m]]+f.dens[M[m+1]]+f.dens[M[m+2]])/3;a+=x*y,r.push([a,f,m])}}let o=new Float32Array(t*12),l=new Uint8Array(t*8),c=new Int8Array(t*4),h=new Uint8Array(t*8),u=0,d=0;for(;u<t&&d++<t*2;){n&&d%500===0&&await n();let f=s()*a,g=0,M=r.length-1;for(;g<M;){let wt=g+M>>1;r[wt][0]<f?g=wt+1:M=wt}let[,p,m]=r[g],v=p.I[m],C=p.I[m+1],S=p.I[m+2],P=s(),w=s();P+w>1&&(P=1-P,w=1-w);let x=1-P-w,y=(wt,Bt,Ht)=>wt[v*Bt+Ht]*x+wt[C*Bt+Ht]*P+wt[S*Bt+Ht]*w,D=[y(p.P,3,0),y(p.P,3,1),y(p.P,3,2)],_=Pi([y(p.N,3,0),y(p.N,3,1),y(p.N,3,2)]),H=p.X&&{u:p.X[v].u*x+p.X[C].u*P+p.X[S].u*w,v:p.X[v].v*x+p.X[C].v*P+p.X[S].v*w,inner:p.X[v].inner,t:p.X[v].t,w:p.X[v].w},V=zf(...D,_,p.kind,H);if(V.dens<=0)continue;let z=V.clump,j=Math.floor(D[0]/z),J=Math.floor(D[1]/z),rt=Math.floor(D[2]/z),$=9,ft=D,st=.5;for(let wt=-1;wt<2;wt++)for(let Bt=-1;Bt<2;Bt++)for(let Ht=-1;Ht<2;Ht++){let F=j+wt,T=J+Bt,ot=rt+Ht,Nt=[(F+Sa(F,T,ot))*z,(T+Sa(F+71,T,ot))*z,(ot+Sa(F,T+37,ot))*z],St=(Nt[0]-D[0])**2+(Nt[1]-D[1])**2+(Nt[2]-D[2])**2;St<$&&($=St,ft=Nt,st=Sa(F+5,T+11,ot+3))}let pt=st*7.13%1,Pt=st*13.7%1,xt=st*29.3%1,It=V.dir,I=It[0]*_[0]+It[1]*_[1]+It[2]*_[2];{let wt=Math.hypot(...It);It=It.map((Ht,F)=>(Ht-_[F]*Math.min(I,0))/wt);let Bt=Math.hypot(...It);Bt<.35&&(It=It.map(Ht=>Ht/(Bt+1e-6)*.35))}let L=[_[1]*It[2]-_[2]*It[1],_[2]*It[0]-_[0]*It[2],_[0]*It[1]-_[1]*It[0]],E=(pt-.5)*(p.kind==="body"&&D[1]<3.4?.72:.9)+(s()-.5)*.38,A=Math.cos(E),b=Math.sin(E);It=[0,1,2].map(wt=>It[wt]*A+L[wt]*b);let N=s()<.05,Z=$t(V.lift+(Pt-.5)*.3+(s()-.5)*.22+(N?.25:0),.08,1),tt=V.len*(.72+.35*xt+.3*s())*(N?1.2:1),nt=Math.sqrt(1-Z*Z*.8),Dt=N?.15:V.cl*(.75+.4*s()),ut=[0,1,2].map(wt=>ft[wt]-D[wt]),Et=ut[0]*_[0]+ut[1]*_[1]+ut[2]*_[2];ut=ut.map((wt,Bt)=>wt-_[Bt]*Et);let U=[0,1,2].map(wt=>(_[wt]*(Z*.75+.18)+It[wt]*.3)*tt),K=[0,1,2].map(wt=>(It[wt]*nt+_[wt]*Z*.62)*tt+ut[wt]*Dt),k=$t(V.mix+(st-.5)*(p.kind==="body"&&D[1]<3.4?.26:.42)+(s()-.5)*.66),et=.86+.28*s(),it=me(V.dark,V.light,Rt(.15,.85,k)).map(wt=>wt*et),gt=me(it,V.tipc,V.tipm*(.3+.9*s())*(k>.25?1:.45));o.set([D[0],D[1],D[2],s()],u*12),o.set([...U,.0062*V.wid*(.75+.5*s())],u*12+4),o.set([...K,V.amp*(.6+.7*Pt)],u*12+8);let ct=wt=>Math.round(255*Math.sqrt($t(wt)));l.set([...it.map(ct),Math.round(255*$t(y(p.ao,1,0)*(1.05-.55*Math.sqrt($)/z))),...gt.map(ct),Math.round(255*((st*5.3+s()*.1)%1))],u*8);let at=p.kind==="body"?_h(...D):9,B=0;at<.1&&Hf(...D).forEach((wt,Bt)=>{wt>0&&(B|=1<<Bt)}),p.kind==="body"&&g_(...D)>0&&D[2]>-2.05&&(B|=4);let Wt=H&&H.inner?Pi([_[0]+Math.sign(D[0])*.9,_[1]+.9,_[2]*.4]):_;c.set([...Wt.map(wt=>Math.round(wt*127)),B],u*4);let Ot=new Map;for(let[wt,Bt]of[[v,x],[C,P],[S,w]])for(let Ht=0;Ht<4;Ht++){let F=p.SW[wt*4+Ht]*Bt;F>0&&Ot.set(p.SI[wt*4+Ht],(Ot.get(p.SI[wt*4+Ht])||0)+F)}let yt=[...Ot].sort((wt,Bt)=>Bt[1]-wt[1]).slice(0,4),At=yt.reduce((wt,Bt)=>wt+Bt[1],0);yt.forEach(([wt,Bt],Ht)=>{h[u*8+Ht]=wt,h[u*8+4+Ht]=Math.round(255*Bt/At)}),o[u*12+3]=o[u*12+3]*.999+Math.round(V.freq*4),u++}return{F:o,K:l,NN:c,BB:h,count:u,cut:new Uint8Array(t).fill(255)}}function r0(i){let t=i.P.length/3,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=[i.P[n*3],i.P[n*3+1],i.P[n*3+2]],r=[i.N[n*3],i.N[n*3+1],i.N[n*3+2]],a=zf(...s,r,i.kind,i.X&&i.X[n]),o=me(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*i.ao[n]));i.kind==="jaw"&&r[1]>.35&&(o=Pn(r[1]>.8?3808286:1051660)),i.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=Pn(s[1]<3.52?1182989:3810330)),i.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=Pn(2757911)),s[1]<.12&&r[1]<-.5&&(o=Pn(1709588)),Math.hypot(Math.abs(s[0])-Qi[0],s[1]-Qi[1],s[2]-Qi[2])<.17&&(o=Pn(854538)),Math.hypot(s[0]/1.3,s[1]-Ar[1]+.03,s[2]-Ar[2])<.2&&(o=Pn(1839888)),e.set(o,n*3)}return e}var ce,Pi,bh,g_,In,n0,x_,kf=Zn(()=>{Ps();Sh();ce={ink:Pn(2762277),char:Pn(4538430),grey:Pn(8025458),silver:Pn(10722195),cream:Pn(14470071),white:Pn(15458257),tan:Pn(12755082),peach:Pn(12421740),rust:Pn(10706991),brown:Pn(5521455),umber:Pn(3812644),pink:Pn(12159616)},Pi=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},bh=(i,t,e)=>Math.exp(-(((i-t)/e)**2));g_=(i,t,e)=>e<-.8&&t>2?1:-1,In=0,n0=i=>{In=i==="boy"?1:0};x_=(i,t)=>{let e=1;for(let[n,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=Bf(i[0]+t[0]*n,i[1]+t[1]*n,i[2]+t[2]*n);e*=1-s*$t((n-r)/n*1)}return e}});function a0(i,t){let e=new _o,n=[],s=[];for(let c=0;c<=t;c++)if(n.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new ye(n,3)),e.setIndex(s);let r=new vr(i.F,12),a=new vr(i.K,8),o=new vr(i.BB,8);e.setAttribute("aRoot",new Wi(r,4,0)),e.setAttribute("aCtrl",new Wi(r,4,4)),e.setAttribute("aTip",new Wi(r,4,8)),e.setAttribute("aC0",new Wi(a,4,0,!0)),e.setAttribute("aC1",new Wi(a,4,4,!0)),e.setAttribute("aN",new Gs(i.NN,4,!1)),e.setAttribute("aBi",new Wi(o,4,0)),e.setAttribute("aBw",new Wi(o,4,4,!0));let l=new Gs(i.cut,1,!0);return l.setUsage(ff),e.setAttribute("aCut",l),e.instanceCount=i.count,e}function o0(i){return new Ti({lights:!0,side:De,uniforms:ch.merge([Zt.lights,{uB:{value:Array.from({length:i},()=>new _e)},uOutfit:{value:0},uSway:{value:new X},uKeep:{value:0},uSleek:{value:0},uShort:{value:1.4},uWide:{value:1},uPx:{value:.001},uSun:{value:new X(.5,.8,.4)},uSunC:{value:new ae(3,2.8,2.5)},uSky:{value:new ae(.8,.85,.9)},uGnd:{value:new ae(.45,.36,.28)},uFill:{value:new ae(.3,.35,.4)},uWet:{value:0},uPet:{value:new Be(0,0,0,0)}}]),vertexShader:`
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
}`})}var l0=Zn(()=>{hs()});function Eh(i,t,e=6,n=3){let s=new Re,r=(o,l,c=22)=>{let h=[],u=[],d=[];for(let M=0;M<=c;M++){let p=M/c,m=o(p),v=o(Math.min(1,p+.01)),C=o(Math.max(0,p-.01)),S=new X().subVectors(v.p,C.p).normalize(),P=v.w||new X(0,0,1),w=l*(m.k??1);for(let x=0;x<5;x++){let y=x/4*2-1,D=m.p.clone().addScaledVector(m.w,y*w*.5);if(D.addScaledVector(new X().crossVectors(S,m.w),(1-y*y)*l*.07),h.push(D.x,D.y,D.z),u.push(p,x/4),M<c&&x<4){let _=M*5+x;d.push(_,_+5,_+1,_+1,_+5,_+6)}}}let f=new ze;f.setAttribute("position",new ye(h,3)),f.setAttribute("uv",new ye(u,2)),f.setIndex(d),f.computeVertexNormals();let g=new Qt(f,t);g.castShadow=g.receiveShadow=!0,s.add(g)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=i*(.85+.12*Math.sin(o*2.4)),h=i*(.34+.1*Math.sin(o*1.7+1)),u=new X(Math.cos(l),0,Math.sin(l)),d=new X(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let g=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(g,.75)).add(new X(0,h*g*(Math.sin(f*Math.PI*2)*.9+.95)*.62+i*.04,0)),w:d,k:.36+.64*Math.min(1,g*1.6)}},i*.6,30)}for(let o=0;o<n;o++){let l=o/n*Math.PI*2+1.1,c=new X(Math.cos(l),0,Math.sin(l)),h=new X(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(i*1.25*u).add(new X(0,i*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),i*.5)}let a=new Qt(new nn(i*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=i*.13,s.add(a),s}function u0(i,t,e="SUGAR"){let s=(y,D,_)=>_h(y,D,_)-.135,r=ba(s,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),a=r.P.length/3,o=new Float32Array(a*3),l=new Uint16Array(a*4),c=new Float32Array(a*4),h=[0,1,2].map(()=>new Float32Array(a));for(let y=0;y<a;y++){let D=[r.P[y*3],r.P[y*3+1],r.P[y*3+2]];o.set(Rr(s,...D,.04),y*3);let _=Bo(Mh,...D,.14);l.set(_.i,y*4),c.set(_.w,y*4),Hf(...D).forEach((H,V)=>h[V][y]=H-.01)}let u=(y,D,_,H)=>{let V=new ze;V.setAttribute("position",new Oe(r.P,3)),V.setAttribute("normal",new Oe(o,3)),V.setAttribute("skinIndex",new Oe(l,4)),V.setAttribute("skinWeight",new Oe(c,4)),V.setAttribute("aD",new Oe(h[y],1));let z=[];for(let $=0;$<r.I.length;$+=3)Math.max(h[y][r.I[$]],h[y][r.I[$+1]],h[y][r.I[$+2]])>-.02&&z.push(r.I[$],r.I[$+1],r.I[$+2]);V.setIndex(z);let j=new un({roughness:H,side:De,envMapIntensity:.7}),J=y===0?__(e):null;j.onBeforeCompile=$=>{$.uniforms.tP={value:D},J&&($.uniforms.tL={value:J}),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(J?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${y===0?"1.5":y===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${y===0?"1.5":y===1?".62":".70"}${y===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${_}
    ${J?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},j.customProgramCacheKey=()=>"cloth"+y;let rt=i(V,j);return rt.castShadow=rt.receiveShadow=!0,rt},d=[0,1,2].map(()=>new Re);d[0].add(u(0,y_(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),d[1].add(u(1,v_(),"pc=vD<.03?vec3(.02):pc;",.9)),d[2].add(u(2,c0(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let f=new un({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:De,depthWrite:!0,envMapIntensity:.9}),g=M_(),M=new un({map:g,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:De}),p=(y,D,_,H,V,z=.14)=>{let j=[],J=[],rt=[],$=[],ft=[];for(let Pt=0;Pt<=y;Pt++)for(let xt=0;xt<=D;xt++){let It=_(Pt/y,xt/D);j.push(...It.p),J.push(...H(Pt/y,xt/D));let I=Bo(Mh,...It.b,z);if($.push(...I.i),ft.push(...I.w),Pt<y&&xt<D){let L=Pt*(D+1)+xt;rt.push(L,L+D+1,L+1,L+1,L+D+1,L+D+2)}}let st=new ze;st.setAttribute("position",new ye(j,3)),st.setAttribute("uv",new ye(J,2)),st.setAttribute("skinIndex",new pr($,4)),st.setAttribute("skinWeight",new ye(ft,4)),st.setIndex(rt),st.computeVertexNormals();let pt=i(st,V);return pt.castShadow=pt.receiveShadow=!0,pt},m=(y,D,_)=>{let H=1.5;for(let V=0;V<40;V++){let z=s(H,y,D)-.01;if(z<.004)break;H-=Math.max(.01,z*.8)}return[Math.max(H,.05)*_,y,D]};for(let y of[1,-1])for(let D of[0,1]){let _=D?.3:.4;d[2].add(p(150,5,(H,V)=>{let z=Ft(-.75,3.75,H),j=.63,J=m(2.02+1.18*j*Math.sin(z),.56+j*Math.cos(z),y),rt=Rr(s,...J,.04),$=[0,Math.sin(z),Math.cos(z)],ft=Math.sin(Math.PI*H)**.5,st=Math.sin(H*62+D*1.7)*.075*V+Math.sin(H*27+D)*.05*V,pt=_*ft*V;return{b:J,p:J.map((Pt,xt)=>Pt+rt[xt]*(pt*.85+st*.35+.005)-$[xt]*pt*(.1+D*.22)+(xt===0?0:(xt===1?Math.cos(z):-Math.sin(z))*st)-(xt===1?pt*V*.25:0))}},(H,V)=>[H*9,1-V],f))}let v=(y,D)=>{let _=.4,H=[Math.sin(D),Math.cos(D)];for(let V=0;V<30;V++){let z=s(H[0]*_,2.6+H[1]*_,y);if(z>-.004)break;_-=z*.8}return _};d[2].add(p(96,4,(y,D)=>{let _=y*Math.PI*2,H=[0,.72,.69],V=[1,0,0],z=[0,.69,-.72],j=[0,3.02,.98],J=.3,rt=[0,1,2].map(ft=>V[ft]*Math.sin(_)+z[ft]*Math.cos(_));for(let ft=0;ft<30;ft++){let st=s(j[0]+rt[0]*J,j[1]+rt[1]*J,j[2]+rt[2]*J);if(st>-.004)break;J-=st*.8}let $=j.map((ft,st)=>ft+rt[st]*J);return{b:$,p:$.map((ft,st)=>ft+rt[st]*(.045+.13*D+.018*D*Math.sin(y*70))-H[st]*(.34*D-.1))}},(y,D)=>[y*3.4,1-D],M));let C=(y,D,_,H,V,z)=>p(170,12,(j,J)=>{let rt=Ft(-2.2,2.2,j),$=V-D*J,ft=Math.max($,-1.55),st=Math.max(v(ft,rt),.8)+y*J*(1.1-.35*Math.cos(rt))+.03,pt=Math.sin(rt*17+z)*.055*J+Math.sin(rt*29+z*2)*.03*J,Pt=.34*J*J*(.6+.4*Math.cos(rt));return{b:[Math.sin(rt)*.7,2.6+Math.cos(rt)*.7,ft],p:[Math.sin(rt)*(st+pt),2.6+Math.cos(rt)*(st+pt)-Pt,$-pt*.3]}},(j,J)=>[j*H[0],J*H[1]],_,.2),S=new un({map:c0(),roughness:.8,side:De});d[2].add(C(.2,1.22,S,[2.6,.7],-.74,0),C(.3,1.42,f,[1,1],-.72,1.3),C(.1,.17,M,[5,-1],-.66,.6));let P=new Tn({color:15044518,roughness:.34,sheen:.6,sheenColor:new ae(1,.8,.85),side:De}),w=Eh(.5,P,4,2),x=v(-.72,0);return w.rotation.x=-.45,w.position.set(0,2.6+x+.1-2.68,-.72+.62),w.userData.bone="spine",d[2].userData.bow=w,d}var zo,h0,y_,v_,c0,M_,__,Gf=Zn(()=>{hs();Ps();Sh();kf();zo=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new wi(n);return s.colorSpace=yn,s.wrapS=s.wrapT=Ei,s.anisotropy=4,s},h0=(i,t,e,n,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])n+o>-r&&n+o<t+r&&s+l>-r&&s+l<e+r&&(i.save(),i.translate(n+o,s+l),a(i),i.restore())},y_=()=>zo(256,256,(i,t,e)=>{i.fillStyle="#dfa3aa",i.fillRect(0,0,t,e);let n=ci(3);for(let s=0;s<900;s++)i.fillStyle=`rgba(${n()<.5?255:150},${n()<.5?205:90},${n()<.5?210:100},.07)`,i.fillRect(n()*t,n()*e,14*n(),2);i.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.beginPath(),i.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),i.fill()}),v_=()=>zo(1024,1024,(i,t,e)=>{i.fillStyle="#17161a",i.fillRect(0,0,t,e);let n=ci(11);i.globalAlpha=.08;for(let a=0;a<4e3;a++)i.fillStyle=n()<.5?"#fff":"#000",i.fillRect(n()*t,n()*e,3,1);i.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[n()*t,n()*e,46+34*n()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=n()*7;h0(i,t,e,a,o,l,h=>{h.rotate(c);for(let d=0;d<11;d++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),c0=()=>zo(1024,1024,(i,t,e)=>{i.fillStyle="#ebe4e0",i.fillRect(0,0,t,e),i.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)i.beginPath(),i.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),i.fill();let n=(s,r,a,o,l,c,h)=>h0(i,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let d=0;d<=240;d++){let f=d/240*Math.PI*2,g=1+.055*Math.sin(f*18);u.lineTo(100*g*Math.sin(f),132*g*Math.cos(f))}u.stroke();for(let d of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(d*50,-180,d*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let d=-3;d<4;d++)u.beginPath(),u.moveTo(d*12,16),u.lineTo(d*9.5,70),u.stroke();u.fillStyle=l;for(let[d,f,g]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(d,f,g,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});n(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),n(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),n(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),n(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),M_=()=>zo(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.fillStyle="rgba(250,250,248,.38)",i.fillRect(0,0,t,e-14),i.strokeStyle="rgba(255,255,255,.95)",i.fillStyle="rgba(255,255,255,.95)",i.lineWidth=4;for(let n=0;n<8;n++){let s=n*64+32;i.beginPath(),i.arc(s,e-16,30,0,Math.PI),i.stroke();for(let r=0;r<6;r++)i.beginPath(),i.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),i.fill();i.beginPath(),i.arc(s,52,4,0,7),i.fill(),i.beginPath(),i.moveTo(s-32,20),i.quadraticCurveTo(s,34,s+32,20),i.stroke()}i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=1;for(let n=-20;n<80;n++)i.beginPath(),i.moveTo(n*8,0),i.lineTo(n*8+e,e),i.moveTo(n*8+e,0),i.lineTo(n*8,e),i.stroke()}),__=i=>{let t=zo(512,256,(e,n,s)=>{e.clearRect(0,0,n,s),e.font='900 132px "Arial Black",Impact,sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineWidth=16,e.lineJoin="round",e.strokeStyle="#fff",e.strokeText(i,n/2,s/2,490),e.fillStyle="#17151a",e.fillText(i,n/2,s/2,490)});return t.wrapS=t.wrapT=_i,t}});async function Vf({count:i=9e4,seg:t=6,progress:e=async()=>{},coat:n="sugar",pause:s}={}){let r=new Re,a=[],o={};vh.forEach(([G,q],dt)=>{let Y=new oa;Y.name=G,a.push(Y),o[G]=Y;let Mt=Ci[G];if(q){let Tt=Ci[q];Y.position.set(Mt[0]-Tt[0],Mt[1]-Tt[1],Mt[2]-Tt[2]),o[q].add(Y)}else r.add(Y)});let l=Object.fromEntries(Object.entries(o).map(([G,q])=>[G,q.position.clone()]));r.updateMatrixWorld(!0);let c=new ja(a);await e(.08);let h=(p0||(p0=i0())).map(G=>({...G}));await e(.3);let u=new Re;u.add(r);let d=(G,q)=>{let dt=new Qa(G,q);return dt.bind(c,new _e),dt.frustumCulled=!1,u.add(dt),dt},f=new un({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34),n0(n);let g=await s0(h,i,n==="boy"?23:7,s);await e(.8);let M=h.map(G=>{let q=new ze;q.setAttribute("position",new Oe(G.P,3)),q.setAttribute("normal",new Oe(G.N,3)),q.setAttribute("color",new Oe(r0(G),3)),q.setAttribute("skinIndex",new Oe(G.SI,4)),q.setAttribute("skinWeight",new Oe(G.SW,4)),q.setIndex(new Oe(G.I,1));let dt=d(q,f);return dt.castShadow=!0,dt.receiveShadow=!0,dt}),p=o0(a.length),m=new Qt(a0(g,t),p);m.frustumCulled=!1,m.receiveShadow=!0,u.add(m);let v=(G,q,dt,Y,Mt)=>(Math.hypot((G-Y[0])/Mt[0],(q-Y[1])/Mt[1],(dt-Y[2])/Mt[2])-1)*Math.min(...Mt),C=(G,q,dt)=>{let Y=Math.max(dt-Math.abs(G-q),0);return Math.min(G,q)-Y*Y/(4*dt)},S=(G,q,dt)=>{let Y=Math.abs(G),Mt=v(G,q,dt,[0,.015,0],[.15,.105,.13]);return Mt=C(Mt,v(Y,q,dt,[.078,-.012,.045],[.078,.078,.085]),.03),Mt=C(Mt,v(G,q,dt,[0,-.065,.045],[.055,.06,.065]),.05),Mt=Math.max(Mt,-v(Y,q,dt,[.082,-.012,.125],[.034,.03,.06])),Mt=Math.max(Mt,-v(Y,q,dt,[.128,-.035,.09],[.05,.014,.05])),Mt=Math.max(Mt,-v(G,q,dt,[0,-.05,.135],[.007,.08,.035])),Mt+.0016*(us(G*90,q*90,dt*90)-.5)},P=ba(S,[-.19,-.19,-.17],[.19,.16,.19],.0085),w=new Float32Array(P.P.length),x=new Float32Array(P.P.length);for(let G=0;G<P.P.length;G+=3){let q=P.P[G],dt=P.P[G+1],Y=P.P[G+2];w.set(Rr(S,q,dt,Y,.004),G);let Tt=1-.9*Math.max(Rt(.045,.02,Math.hypot(Math.abs(q)-.082,dt+.012))*Rt(.13,.09,Y),Rt(.02,0,Math.abs(dt+.035))*Rt(.1,.13,Math.abs(q)));x.set([.007*Tt,.0062*Tt,.0062*Tt],G)}let y=new ze;y.setAttribute("position",new Oe(P.P,3)),y.setAttribute("normal",new Oe(w,3)),y.setAttribute("color",new Oe(x,3)),y.setIndex(new Oe(P.I,1));let D=new Qt(y,new Tn({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));D.position.copy(Cr(Ar,Ci.head)).add(Ln(0,-.005,.02)),D.rotation.x=-.12,o.head.add(D);let _=document.createElement("canvas");_.width=_.height=256;{let G=_.getContext("2d");G.fillStyle="#0a0605",G.fillRect(0,0,256,256);let q=G.createRadialGradient(128,128,10,128,128,58);q.addColorStop(0,"#020101"),q.addColorStop(.42,"#030202"),q.addColorStop(.5,"#241107"),q.addColorStop(.82,"#331808"),q.addColorStop(1,"#0b0604"),G.fillStyle=q,G.beginPath(),G.arc(128,128,58,0,7),G.fill()}let H=new wi(_);H.colorSpace=yn;let V=new Tn({map:H,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),z=new nn(.104,28,20);{let G=z.attributes.position,q=z.attributes.uv;for(let dt=0;dt<G.count;dt++)q.setXY(dt,G.getZ(dt)>0?.5+G.getX(dt)/.208*.98:.02,G.getZ(dt)>0?.5+G.getY(dt)/.208*.98:.02)}let j=[],J=[];for(let G of[1,-1]){let q=new Qt(z,V);q.position.copy(Cr([Qi[0]*G,Qi[1],Qi[2]],Ci.head)),o.head.add(q),j.push(q);let dt=new un({color:328708,roughness:1,envMapIntensity:.1,side:De}),Y=new Qt(new nn(.113,20,10,0,Math.PI*2,0,Math.PI*.5),dt),Mt=new Qt(new nn(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),dt);for(let Tt of[Y,Mt])Tt.position.copy(q.position),Tt.rotation.order="YXZ",Tt.rotation.y=.32*G,o.head.add(Tt);J.push([Y,Mt])}let rt=new ii({color:new ae(2.2,2.3,2.4),toneMapped:!0});j.forEach((G,q)=>{let dt=q?-1:1,Y=new Qt(new qi(.019,12),rt),Mt=Ln(-.1+.08*dt,.27,.95).normalize();Y.position.copy(G.position).addScaledVector(Mt,.1052),Y.quaternion.setFromUnitVectors(S_,Mt),o.head.add(Y),G.userData.glint=Y});let $=new un({color:1837579,roughness:.6}),ft=new Tn({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),st=new un({color:13616032,roughness:.4}),pt=new Qt(new nn(1,18,12),$);pt.scale.set(.17,.1,.34),pt.position.copy(Cr([0,3.545,2.1],Ci.head)),o.head.add(pt);let Pt=(G,q,dt,Y,Mt,Tt,Lt,re,te)=>{let de=[],Te=Math.cos(Tt),ke=Math.sin(Tt),sn=(Ee,Se)=>{let Ie=Ft(dt,Y,Ee);de.push(Cr([Ie*Mt*Te*Math.cos(Se),Ft(G[1],q[1],Ee)+Ie*ke,Ft(G[2],q[2],Ee)+Ie*Te*Math.sin(Se)],Ci[te]))};for(let Ee=0;Ee<5;Ee++)sn(Ft(Lt,1,Ee/5),0);for(let Ee=0;Ee<=8;Ee++)sn(1,Math.PI*Ee/8);for(let Ee=4;Ee>=0;Ee--)sn(Ft(Lt,1,Ee/5),Math.PI);let je=new Qt(new rs(new Yi(de),64,re,8),ft);return je.castShadow=!0,o[te].add(je),je},xt=Oo[0];Pt(xt.a,xt.b,xt.ra,xt.rb,xt.sx,.62,.12,.026,"jaw"),Pt([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let G=0;G<6;G++){let q=(G-2.5)/2.5,dt=Math.abs(q)===1,Y=new Qt(new nn(1,8,6),st);Y.scale.set(dt?.015:.012,dt?.03:.016,.011),Y.position.copy(Cr([q*(dt?.108:.085),dt?3.572:3.574,2.425-.05*q*q],Ci.jaw)),o.jaw.add(Y)}for(let G of[1,-1]){let q=new Qt(new Ws(.017,.07,8),st);q.rotation.x=Math.PI,q.position.copy(Cr([G*.115,3.485,2.44],Ci.head)),o.head.add(q)}let It=40,I=14,L=(I+1)*2,E=new ze;{let G=(It+1)*L,q=new Float32Array(G*3),dt=new Float32Array(G*2),Y=[];for(let Mt=0;Mt<=It;Mt++)for(let Tt=0;Tt<L;Tt++){let Lt=Mt/It,re=Tt<=I,te=(re?Tt:L-1-Tt)/I*2-1,de=Mt*L+Tt,Te=1-.42*Math.exp(-te*te*110)*(1-Rt(.86,1,Lt)),ke=Ft(.5,1,Rt(.12,.55,Lt)),sn=1+.07*Math.sin(Lt*31+te*7)*Math.sin(te*19-Lt*11),je=1+.1*Rt(.6,1,Math.abs(te)),Ee=Te*ke*sn*je*(re?1:.8);if(q.set([.5*Ee,.15*Ee*Ft(.85,1.05,Lt),.19*Ee],de*3),dt.set([te*.5+.5,Lt*3],de*2),Mt<It){let Se=Mt*L+(Tt+1)%L;Y.push(de,de+L,Se,Se,de+L,Se+L)}}E.setAttribute("position",new Oe(new Float32Array(G*3),3)),E.setAttribute("color",new Oe(q,3)),E.setAttribute("uv",new Oe(dt,2)),E.setIndex(Y)}let A=document.createElement("canvas");A.width=A.height=128;{let G=A.getContext("2d");G.fillStyle="#777",G.fillRect(0,0,128,128);for(let q=0;q<1500;q++){let dt=90+Math.random()*110|0;G.fillStyle=`rgba(${dt},${dt},${dt},.5)`,G.beginPath(),G.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),G.fill()}}let b=new wi(A);b.wrapS=b.wrapT=Ei;let N=new Qt(E,new Tn({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:b,bumpScale:.6,side:De}));o.jaw.add(N),N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1;function Z(G,q,dt){let Y=E.attributes.position,Mt=Ft(.36+.72*G,1.3,q),Tt=3.6-Ci.jaw[1],Lt=2.02-Ci.jaw[2],re=0,te=de=>1-Math.pow(1-de/It,1.7);for(let de=0;de<=It;de++){let Te=te(de),ke=Te*Mt,sn=Ft(-.02,-1.4,Rt(.38,.6,ke)*Rt(.05,.45,G))+.16*Rt(.72,1,Te)*G,je=.02+1.75*Rt(.62,.9,ke)+.75*Rt(1,1.3,ke);re=Ft(sn,je,q);let Ee=Math.cos(re),Se=Math.sin(re),Ie=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Te-.76)/.24),2.1))),rn=Ft(.112,.158,Rt(.25,.72,Te))*Ie+.002,tn=Ft(.034,.024,Te)*(.25+.75*Ie),xn=q*.13*Rt(.55,1,Te);for(let Sn=0;Sn<L;Sn++){let bn=Sn<=I,pn=(bn?Sn:L-1-Sn)/I*2-1,ri=Math.sqrt(Math.max(0,1-pn*pn*pn*pn)),jn=bn?tn*ri*(1-.75*Math.exp(-pn*pn*55))+.022*pn*pn*(1-q)*Te:-tn*ri+.022*pn*pn*(1-q)*Te,Ms=Math.sin(dt*9+Te*4)*.006*G*Te;Y.setXYZ(de*L+Sn,pn*rn+xn,Tt+jn*Ee,Lt-jn*Se+Ms)}let Ve=Mt*(te(de+1<It?de+1:It)-Te);Tt+=Se*Ve,Lt+=Ee*Ve}Y.needsUpdate=!0,E.computeVertexNormals()}await e(.86);let tt=u0(d,null,n==="boy"?"BOY":"SUGAR");tt.forEach(G=>u.add(G));let nt=tt[2].userData.bow;o.spine.add(nt),await e(.96);let Dt={...ds},ut={},Et=f0(),U=f0(),K=Ln(),k=Ln(),et=Ln(),it=new _e,gt=2,ct=0,at=(G,q=0,dt=0,Y=0)=>G.quaternion.setFromEuler(B.set(q,dt,Y,"YXZ")),B=new Kn;function Wt(G){let q=wh[G],dt=G[1]==="L"?1:-1,Y=o[q.u],Mt=o[q.l],Tt=o[q.p],Lt=o[q.par],re=Dt[G+"a"]+(ut[G+"a"]||0),te=dt*Dt[G+"x"]+(ut[G+"x"]||0),de=Dt[G+"y"]+(ut[G+"y"]||0),Te=Dt[G+"z"]+(ut[G+"z"]||0),ke=K.copy(Cr(Ci[q.p],q.sole)).applyAxisAngle(d0,re).add(k.set(te,Math.max(de,0),Te));it.copy(r.matrixWorld).invert().multiply(Lt.matrixWorld);let sn=Et.setFromRotationMatrix(it),je=it.clone().invert(),Ee=ke.clone().applyMatrix4(je),Se=l[q.u],Ie=Ee.clone().sub(Se),rn=l[q.l].length(),tn=l[q.p].length(),xn=$t(Ie.length(),Math.abs(rn-tn)+.05,(rn+tn)*.995);Ie.normalize();let Ve=Ln(0,0,q.kn).applyQuaternion(sn.clone().invert());G[0]==="H"?Ve.add(Ln(dt*.25,0,0)):Ve.add(Ln(dt*.1,0,0));let Sn=Ve.sub(Ie.clone().multiplyScalar(Ve.dot(Ie))).normalize(),bn=$t((rn*rn+xn*xn-tn*tn)/(2*rn*xn),-1,1),pn=Math.sqrt(1-bn*bn),ri=Ie.clone().multiplyScalar(bn).addScaledVector(Sn,pn),jn=Ie.clone().multiplyScalar(xn).addScaledVector(ri,-rn).normalize(),Ms=l[q.l].clone().normalize(),Fs=Ln(0,0,1),ji=(mt,lt)=>{let ht=mt.clone().normalize(),Gt=ht.clone().cross(lt).normalize(),ee=Gt.clone().cross(ht);return new Gn().setFromRotationMatrix(it.makeBasis(Gt,ht,ee))},Ui=Sn.clone().multiplyScalar(q.kn);Math.abs(ri.dot(Ui))>.98&&Ui.add(Ln(0,.2,0));let R=ji(ri,Ui).multiply(ji(Ms,Fs).invert());Y.quaternion.copy(R);let Q=ji(jn,Ui).multiply(ji(l[q.p].clone().normalize(),Fs).invert());Mt.quaternion.copy(R).invert().multiply(Q),Tt.quaternion.copy(sn).multiply(Q).invert().multiply(U.setFromAxisAngle(d0,re))}function Ot(G,q,dt){let Y=te=>Dt[te]+(ut[te]||0);o.hips.position.set(Y("x"),Y("y"),Y("z")),at(o.hips,Y("pitch"),Y("yaw"),Y("roll"));let Mt=Math.sin(G*2.1)*.012*Y("breath");at(o.spine,Y("spine")+Mt*.4,Y("spineYaw")*.5,0),at(o.chest,Y("chest")-Mt*.4,Y("spineYaw")*.5,0),o.chest.scale.setScalar(1+Mt*.7),at(o.neck,Y("neck")*.62,Y("neckYaw")*.5+dt.x*.45,0),at(o.head,Y("neck")*.38+Y("head")+dt.y,Y("neckYaw")*.5+Y("headYaw")+dt.x*.55,Y("headRoll")),at(o.jaw,$t(Y("jaw"),0,.85)*.95);for(let[te,de]of[[1,"L"],[-1,"R"]])at(o["ear"+de],0,0,te*Y("ear")*.5+(de==="R"?Y("earR"):0)),at(o["ear"+de+"2"],Y("ear")*-.12,0,te*Y("ear")*.8);at(o.tail,-Y("tail")*.7,Y("tailYaw"),0),at(o.tail2,-Y("tail")*.3,Y("tailYaw")*.8,0),r.updateMatrixWorld(!0);for(let te in wh)Wt(te);r.updateMatrixWorld(!0),c.update(),gt-=q,gt<0&&(gt=2+Math.random()*4,ct=1),ct=Math.max(0,ct-q*6.5);let Tt=Math.max($t(Y("lid")),Math.sin($t(ct)*Math.PI));J.forEach(([te,de])=>{te.rotation.x=Ft(-1.28,.62,Tt)-0,de.rotation.x=Ft(.8,.45,Tt)}),j.forEach(te=>te.userData.glint.visible=Tt<.55),Z($t(Y("tongue")),$t(Y("lick")),G);let Lt=p.uniforms.uB.value,re=c.boneMatrices;for(let te=0;te<Lt.length;te++)Lt[te].fromArray(re,te*16)}let yt=g,At=yt.count,wt=.22,Bt=new Map,Ht=(G,q,dt)=>(G+64)*16384+(q+64)*128+(dt+64),F=new Uint8Array(At),T=new Set([Ri.earL,Ri.earL2,Ri.earR,Ri.earR2]);for(let G=0;G<At;G++){let q=yt.F[G*12],dt=yt.F[G*12+1],Y=yt.F[G*12+2],Mt=Ht(Math.floor(q/wt),Math.floor(dt/wt),Math.floor(Y/wt)),Tt=Bt.get(Mt);Tt||Bt.set(Mt,Tt=[]),Tt.push(G);let Lt=yt.BB[G*8];F[G]=T.has(Lt)?3:Lt===Ri.head||Lt===Ri.jaw?2:dt<1.62?1:0}let ot=m.geometry.attributes.aCut,Nt=h.map(G=>new Float32Array(G.P.length)),St=()=>{ot.needsUpdate=!0};function Xt(){let G=c.boneMatrices;h.forEach((q,dt)=>{let Y=Nt[dt],Mt=q.P;for(let Tt=0,Lt=Mt.length/3;Tt<Lt;Tt++){let re=Mt[Tt*3],te=Mt[Tt*3+1],de=Mt[Tt*3+2],Te=0,ke=0,sn=0;for(let je=0;je<4;je++){let Ee=q.SW[Tt*4+je];if(!Ee)continue;let Se=q.SI[Tt*4+je]*16;Te+=Ee*(G[Se]*re+G[Se+4]*te+G[Se+8]*de+G[Se+12]),ke+=Ee*(G[Se+1]*re+G[Se+5]*te+G[Se+9]*de+G[Se+13]),sn+=Ee*(G[Se+2]*re+G[Se+6]*te+G[Se+10]*de+G[Se+14])}Y[Tt*3]=Te,Y[Tt*3+1]=ke,Y[Tt*3+2]=sn}})}function Kt(G,q,dt=0){let Y=1e9,Mt=null,Tt=1e9,Lt=null;if(h.forEach((Ee,Se)=>{let Ie=Nt[Se],rn=Ee.I;for(let tn=0;tn<rn.length;tn+=3){let xn=rn[tn]*3,Ve=rn[tn+1]*3,Sn=rn[tn+2]*3,bn=Ie[xn],pn=Ie[xn+1],ri=Ie[xn+2],jn=Ie[Ve]-bn,Ms=Ie[Ve+1]-pn,Fs=Ie[Ve+2]-ri,ji=Ie[Sn]-bn,Ui=Ie[Sn+1]-pn,R=Ie[Sn+2]-ri,Q=q.y*R-q.z*Ui,mt=q.z*ji-q.x*R,lt=q.x*Ui-q.y*ji,ht=jn*Q+Ms*mt+Fs*lt,Gt=G.x-bn,ee=G.y-pn,Vt=G.z-ri;if(dt){let Xe=-(Gt*q.x+ee*q.y+Vt*q.z),Ke=Gt+q.x*Xe,En=ee+q.y*Xe,le=Vt+q.z*Xe,Un=Ke*Ke+En*En+le*le;Un<Tt&&(Tt=Un,Lt={q:Se,t:tn,u:0,v:0,s:Xe})}if(Math.abs(ht)<1e-9)continue;let jt=1/ht,pe=(Gt*Q+ee*mt+Vt*lt)*jt;if(pe<0||pe>1)continue;let ve=ee*Fs-Vt*Ms,Le=Vt*jn-Gt*Fs,he=Gt*Ms-ee*jn,Ae=(q.x*ve+q.y*Le+q.z*he)*jt;if(Ae<0||pe+Ae>1)continue;let en=(ji*ve+Ui*Le+R*he)*jt;en>0&&en<Y&&(Y=en,Mt={q:Se,t:tn,u:pe,v:Ae,s:en})}}),!Mt&&dt&&Tt<dt*dt&&(Mt=Lt),!Mt)return null;let re=h[Mt.q],te=Nt[Mt.q],de=[0,1,2].map(Ee=>re.I[Mt.t+Ee]*3),Te=[1-Mt.u-Mt.v,Mt.u,Mt.v],ke=Ee=>Ln(...[0,1,2].map(Se=>de.reduce((Ie,rn,tn)=>Ie+Ee[rn+Se]*Te[tn],0))),sn=Ln(te[de[0]],te[de[0]+1],te[de[0]+2]),je=Ln(te[de[1]],te[de[1]+1],te[de[1]+2]).sub(sn).cross(Ln(te[de[2]],te[de[2]+1],te[de[2]+2]).sub(sn)).normalize();return je.dot(q)>0&&je.negate(),{p:ke(te),n:je,b:ke(re.P),bn:ke(re.N).normalize(),ear:re.kind==="ear"}}function _t(G,q,dt,Y=0){let{b:Mt,bn:Tt}=G,Lt=Math.ceil(q/wt),re=Math.floor(Mt.x/wt),te=Math.floor(Mt.y/wt),de=Math.floor(Mt.z/wt),Te=yt.cut,ke=0,sn=0,je=0,Ee=0,Se=0;for(let Ie=-Lt;Ie<=Lt;Ie++)for(let rn=-Lt;rn<=Lt;rn++)for(let tn=-Lt;tn<=Lt;tn++){let xn=Bt.get(Ht(re+Ie,te+rn,de+tn));if(xn)for(let Ve of xn){let Sn=yt.F[Ve*12]-Mt.x,bn=yt.F[Ve*12+1]-Mt.y,pn=yt.F[Ve*12+2]-Mt.z;if(!(Math.sqrt(Sn*Sn+bn*bn+pn*pn)>q*(.82+.18*(Ve*7919%97)/97))&&!(!G.ear&&yt.NN[Ve*4]*Tt.x+yt.NN[Ve*4+1]*Tt.y+yt.NN[Ve*4+2]*Tt.z<-20))if(Y)Te[Ve]<255&&(Te[Ve]=Math.min(255,Te[Ve]+Y*255),ke++);else{let jn=255*dt*(.93+.14*(Ve*104729%101)/101);Te[Ve]>jn+1&&(sn+=(Te[Ve]-jn)/255,Te[Ve]=jn,ke++,je+=yt.K[Ve*8],Ee+=yt.K[Ve*8+1],Se+=yt.K[Ve*8+2])}}}return ke&&St(),{n:ke,am:sn,c:ke?[je/ke/255,Ee/ke/255,Se/ke/255].map(Ie=>Ie*Ie):null}}function bt(G){let q=Math.abs(yt.F[G*12]),dt=yt.F[G*12+1],Y=yt.F[G*12+2],Mt=F[G];return Mt===3?.24:Mt===2?dt>4.18&&dt<4.4&&Y>1.68&&q>.1&&q<.56?.34:Y>1.95&&dt<3.85?.2+.16*Rt(1.95,2.25,Y):.22:Mt===1?Ft(.42,.27,Rt(.35,1.62,dt)):.22}function qt(G){let q=Math.abs(yt.F[G*12]),dt=yt.F[G*12+1],Y=yt.F[G*12+2],Mt=F[G];return Mt===3?.26:Mt===2?dt>4.12&&dt<4.4&&Y>1.72&&q>.08&&q<.6?.42:Y>1.95&&dt<3.85?.34:.2:Mt===1?Ft(.5,.26,Rt(.8,1.7,dt)):.17}function oe(G,q){let dt=q?bt:qt,Y=0,Mt=yt.cut;for(let Tt=0;Tt<At;Tt++)if(yt.F[Tt*12+2]<G){let Lt=255*dt(Tt)*(.93+.14*(Tt*104729%101)/101);Mt[Tt]>Lt+1&&(Mt[Tt]=Lt,Y++)}return Y&&St(),Y}function W(G){let q=0,dt=yt.cut;for(let Y=0;Y<At;Y++)dt[Y]<255&&(dt[Y]=Math.min(255,dt[Y]+G*255),q++);return q&&St(),q}function vt(){let G=[0,0,0,0],q=[0,0,0,0];for(let dt=0;dt<At;dt+=5)q[F[dt]]++,yt.cut[dt]<190&&G[F[dt]]++;return G.map((dt,Y)=>dt/Math.max(1,q[Y]))}function Ut(G){for(let q=G;q<At;q++){let dt=yt.F[q*12],Y=yt.F[q*12+1],Mt=yt.F[q*12+2],Tt=Math.floor(dt/wt),Lt=Math.floor(Y/wt),re=Math.floor(Mt/wt),te=1e9,de=-1;for(let Te=0;Te<2&&de<0;Te++)for(let ke=-Te;ke<=Te;ke++)for(let sn=-Te;sn<=Te;sn++)for(let je=-Te;je<=Te;je++){let Ee=Bt.get(Ht(Tt+ke,Lt+sn,re+je));if(Ee)for(let Se of Ee){if(Se>=G)break;let Ie=yt.F[Se*12]-dt,rn=yt.F[Se*12+1]-Y,tn=yt.F[Se*12+2]-Mt,xn=Ie*Ie+rn*rn+tn*tn;xn<te&&(te=xn,de=Se)}}de>=0&&(yt.cut[q]=yt.cut[de])}St()}let kt={spreadCut:Ut,pose:Xt,pick:Kt,trim:_t,styleTo:oe,growAll:W,trimmed:vt,cut:yt.cut,cutDirty:St,group:u,root:r,B:o,cur:Dt,off:ut,skel:c,fur:m,furMat:p,skins:M,clothes:tt,eyes:j,solve:Ot,strands:g,to(G,q,dt){for(let Y in ds){let Mt=G[Y]??ds[Y];Dt[Y]=He(Dt[Y],Mt,q,dt)}},snap(G){Object.assign(Dt,ds,G)},outfit(G){p.uniforms.uOutfit.value=G,tt.forEach((q,dt)=>q.visible=dt+1===G),nt.visible=G===3},world(G,q=Ln()){return q.setFromMatrixPosition(o[G].matrixWorld)}};if(n==="boy"){r.scale.setScalar(1.05);for(let G of["earL","earR"])o[G].scale.setScalar(1.14)}return kt.outfit(0),kt.solve(0,.016,{x:0,y:0}),kt}var Ln,f0,d0,Sw,S_,Cr,ds,fs,Qe,wh,p0,Wf=Zn(()=>{hs();Ps();Sh();kf();l0();Gf();Ln=(i=0,t=0,e=0)=>new X(i,t,e),f0=()=>new Gn,d0=Ln(1,0,0),Sw=Ln(0,1,0),S_=Ln(0,0,1),Cr=(i,t)=>Ln(i[0]-t[0],i[1]-t[1],i[2]-t[2]),ds={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},fs=i=>({...ds,...i}),Qe={stand:ds,sit:fs({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:fs({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:fs({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:fs({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:fs({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:fs({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:fs({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:fs({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:fs({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:fs({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},wh={};for(let i of["L","R"])wh["F"+i]={u:"f"+i+"u",l:"f"+i+"l",p:"f"+i+"p",par:"chest",sole:[i==="L"?.52:-.52,0,.66],kn:-1},wh["H"+i]={u:"h"+i+"u",l:"h"+i+"l",p:"h"+i+"p",par:"hips",sole:[i==="L"?.52:-.52,0,-1.52],kn:1};p0=null});function Xf(i,t,e,n,s){if(t==="greet")i("neck",(.16+.05*Math.sin(e*12+s))*n),i("head",.04*Math.sin(e*15+s)*n),i("neckYaw",s*.1*Math.sin(e*2.4)*n),i("headRoll",s*.16*Math.sin(e*2.4)*n),i("ear",.12*n);else{let r=Math.floor(e/.8)%2===(s>0?0:1),a=e%.8/.8,o=r?Math.sin(a*Math.PI):0;i("neck",.12*n),i("jaw",(.06+.24*o)*n),i("lick",Math.pow(o,1.4)*n),i("tongue",.6*o*n),i("head",(-.1*o+(r?0:.05))*n),i("headRoll",s*(r?.1:.2)*n),i("lid",r?0:.8*n)}}function g0(i,t){let e=t.S,n=t.sugar.pos,s=t.sugar.st,r=Pr(),a={yaw:0,speed:0,vyaw:0,gait:0,act:null,rest:null,restT:0,goal:null,plan:1,stuck:0,steer:0,steerT:0,ground:0,happy:.5,pet:0,pant:0,jy:0,hold:0,flee:0,fleeT:0,echo:null,hist:[]},o={x:0,y:0,r:0,t:0,mode:"sugar",rx:0,ry:0,roll:0},l=Math.random()*9,c=0,h=0,u=Pr(),d=Pr(),f=Pr(),g=Pr(),M=()=>Math.hypot(n.x-r.x,n.z-r.z),p=L=>{let E=M();return $t(1-(E-5)/16)*L},m=(L,E,A)=>(g.set(L,0,E),t.push(g,A),Math.hypot(g.x-L,g.z-E)),v=(L,E)=>m(L,E,0)<.05&&m(L,E,Math.PI/2)<.05,C=(L,E,A,b)=>{let N=Math.hypot(A-L,b-E),Z=Math.ceil(N/.7);for(let tt=1;tt<Z;tt++)if(!t.open(L+(A-L)*tt/Z,E+(b-E)*tt/Z,.98))return!1;return!0};function S(L,E){let N=Math.round((r.x+L)/2),Z=Math.round((r.z+E)/2),tt=(ct,at)=>ct*61+at,nt=ct=>$t(Math.round(ct-N)+30,0,60),Dt=ct=>$t(Math.round(ct-Z)+30,0,60),ut=new Int32Array(3721).fill(-1),Et=tt(nt(L),Dt(E)),U=tt(nt(r.x),Dt(r.z)),K=[Et];ut[Et]=Et;let k=Et,et=1e9;for(let ct=0;ct<K.length;ct++){let at=K[ct],B=at/61|0,Wt=at%61,Ot=Math.hypot(B+N-30-r.x,Wt+Z-30-r.z);if(Ot<et&&C(r.x,r.z,B+N-30,Wt+Z-30)&&(et=Ot,k=at),at===U||et<1.5)break;for(let[yt,At]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let wt=B+yt,Bt=Wt+At;if(wt<0||Bt<0||wt>=61||Bt>=61)continue;let Ht=tt(wt,Bt);ut[Ht]>=0||!t.open(wt+N-30,Bt+Z-30)||(ut[Ht]=at,K.push(Ht))}}if(et>3)return null;let it=k,gt=it;for(let ct=0;ct<60&&ut[it]!==it&&(it=ut[it],C(r.x,r.z,(it/61|0)+N-30,it%61+Z-30));ct++)gt=it;return[(gt/61|0)+N-30,gt%61+Z-30]}function P(L){a.act={n:L,t:0,k:-1},L==="shake"&&p(1)>.2&&e.shake(p(.6))}let w=()=>Math.abs(s.speed)<.5&&!s.act&&!s.auto&&!s.held&&(!s.rest||s.rest==="sit"),x=(L,E,A={})=>{a.goal={x:L,z:E,t:0,stop:.5,...A},a.rest=null,a.act=null,a.stuck=0};function y(L,E){let A=t.viewYaw()+Math.PI;for(let b=0;b<30;b++){let N=b<18?t.cam.aspect<1?1.05:1.5:2.3,Z=A+_n(-N,N),tt=_n(L,E),nt=n.x+Math.sin(Z)*tt,Dt=n.z+Math.cos(Z)*tt;if(v(nt,Dt)&&C(n.x,n.z,nt,Dt))return[nt,Dt]}for(let b=0;b<24;b++){let N=Math.random()*Ho,Z=_n(L,E+4),tt=n.x+Math.sin(N)*Z,nt=n.z+Math.cos(N)*Z;if(v(tt,nt)&&!D(tt,nt)&&Math.hypot(tt-r.x,nt-r.z)>1.5&&(C(r.x,r.z,tt,nt)||S(tt,nt)))return[tt,nt]}return null}let D=(L,E)=>{let A=L-n.x,b=E-n.z;return Math.abs(Zs(Math.atan2(A,b)-t.viewYaw()))<.75&&Math.hypot(A,b)>1.5};function _(L,E,A=0){for(let b of[0,.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.7]){let N=s.yaw+b,Z=n.x+Math.sin(N)*$s,tt=n.z+Math.cos(N)*$s;if(!(!E&&Math.abs(b)>1.5||!v(Z,tt)||!C(n.x,n.z,Z,tt)))return a.flee=0,x(Z,tt,{face:()=>n,run:E,stop:.45,cb:()=>{(E||w())&&(a.hold=4,t.meet(L,A))}}),!0}return!1}let H=L=>{a.hold=L,a.goal=a.act=a.rest=a.echo=null,a.flee=0};function V(){a.goal=a.rest=a.echo=null,a.hold=0,P("bow"),a.act.t=1.1,a.flee=30,a.fleeT=0}function z(){let L=-1e9,E=null;for(let A=0;A<20;A++){let b=Math.random()*Ho,N=_n(6,11),Z=r.x+Math.sin(b)*N,tt=r.z+Math.cos(b)*N;if(!v(Z,tt)||!C(r.x,r.z,Z,tt))continue;let nt=Math.min(15,Math.hypot(Z-n.x,tt-n.z))-(D(Z,tt)?4:0)-4*Math.max(0,Math.cos(b-Math.atan2(n.x-r.x,n.z-r.z)));nt>L&&(L=nt,E=[Z,tt])}E&&x(...E,{run:!0,stop:1})}let j={bark:["bow","hop"],jump:["hop"],roll:["roll"],shake:["shake"],dig:["dig"],lick:["lick"],wash:["wash"],sit:["sit"],lie:["lie"],sleep:["sleep"],beg:["sit"]};function J(L){if(!j[L]||t.W().fixed||a.flee>0||a.hold>0||M()>12||L!=="bark"&&L!=="sleep"&&Math.random()<.2)return;let E=j[L];a.echo={n:E[Math.random()*E.length|0],t:_n(.35,.8)}}let rt=()=>{a.rest=s.rest==="sleep"?"sleep":Math.random()<.65?"sit":"lie",a.restT=_n(3,6.5)};function $(){let L=["sniff","sniff","shake","lick","wash","roll","dig","bow","hop"].filter(A=>!a.hist.includes(A)),E=L[Math.random()*L.length|0];a.hist.push(E),a.hist.length>3&&a.hist.shift(),P(E)}function ft(){let L=t.W();if(L.fixed){if(Math.random()<.5)rt();else{let b=["lick","shake","wash","bow"][Math.random()*4|0];a.rest=null,P(b)}a.plan=_n(1,3);return}let E=M(),A=Math.random();if(E>9.5){st();return}if(s.rest==="sleep"&&A<.7){rt();return}if(A<.26){let b=y(3.8,7.5);b&&x(...b,{cb:$})}else if(A<.42)$();else if(A<.6)rt();else{if(A<.78&&w()&&s.idle>1.5&&_(Math.random()<.6?"greet":"kiss"))return;if(A<.74&&Math.abs(s.speed)<1&&!s.act){let b=s.yaw+(Math.random()<.5?1:-1)*_n(.7,1.5),N=n.x+Math.sin(b)*4.1,Z=n.z+Math.cos(b)*4.1;v(N,Z)&&x(N,Z,{face:()=>n,cb:()=>P(Math.random()<.55?"sniff":"bow")})}else if(A<.9){let b=L.items.find(N=>N.roll&&!N.held);b&&Math.hypot(b.x-n.x,b.z-n.z)<15&&x(b.x,b.z,{ball:b,run:Math.random()<.6,stop:2.1})}else{let b=L.water;if(b&&Math.hypot(b.x-r.x,b.z-r.z)<16&&Math.hypot(b.x-n.x,b.z-n.z)>4.5){let N=Math.atan2(r.x-b.x,r.z-b.z);x(b.x+Math.sin(N)*3.02,b.z+Math.cos(N)*3.02,{face:()=>b,stop:.25,cb:()=>P("drink")})}}}a.plan=_n(.3,1.6)}function st(){a.act=null;let L=Math.random()<.5?1:-1;x(n.x,n.z,{follow:1,side:L,stop:.9})}function pt(L){let E=a.goal,A=null,b=0,N=M();if(!t.W().fixed&&N>13&&a.flee<=0&&!(E&&E.follow)&&a.act?.n!=="hop"&&st(),a.goal){let nt=a.goal;if(nt.t+=L,nt.follow){let U=t.viewYaw()+Math.PI+nt.side*.8;nt.x=n.x+Math.sin(U)*4.4,nt.z=n.z+Math.cos(U)*4.4}if(nt.ball&&(nt.x=nt.ball.x,nt.z=nt.ball.z,nt.ball.held)){a.goal=null;return}let Dt=Math.hypot(nt.x-r.x,nt.z-r.z);if(Dt<nt.stop||nt.follow&&N<5.2&&Math.abs(s.speed)<1&&!D(r.x,r.z)){if(a.speed=He(a.speed,0,12,L),nt.ball){let K=nt.ball,k=_n(7,14),et=Math.atan2(K.x-r.x,K.z-r.z)+_n(-.4,.4);K.vx=Math.sin(et)*k,K.vz=Math.cos(et)*k,p(1)>.1&&e.boing(),a.happy=1,a.goal=null,a.plan=_n(.1,.5),Math.random()<.6&&x(K.x,K.z,{ball:K,run:!0,stop:2.1});return}let U=0;if(nt.face){let K=nt.face();U=Zs(Math.atan2(K.x-r.x,K.z-r.z)-a.yaw),a.yaw+=U*Math.min(1,L*8)}Math.abs(U)<.12&&(a.goal=null,a.plan=nt.follow?_n(.4,1.6):_n(.6,2),nt.cb&&nt.cb());return}if(nt.t>(nt.follow?1e9:9)||a.stuck>1.3){a.goal=null,a.plan=.2,a.stuck=0;return}nt.rt=(nt.rt||0)-L,nt.rt<=0&&(nt.rt=.45,nt.w=C(r.x,r.z,nt.x,nt.z)?null:S(nt.x,nt.z));let ut=nt.w?nt.w[0]:nt.x,Et=nt.w?nt.w[1]:nt.z;if(nt.w&&Math.hypot(ut-r.x,Et-r.z)<1&&(nt.rt=0),A=Math.atan2(ut-r.x,Et-r.z),a.steerT-=L,a.steerT<0){a.steerT=.12;let U=1e9,K=0;for(let k of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9]){let et=A+k,it=Math.sin(et),gt=Math.cos(et),ct=Math.abs(k)*.55+Math.abs(k-a.steer)*.25;Dt>1.7&&(ct+=m(r.x+it*1.5,r.z+gt*1.5,et)*4),Dt>3.4&&(ct+=m(r.x+it*3.1,r.z+gt*3.1,et)*2);let at=r.x+it*2-n.x,B=r.z+gt*2-n.z,Wt=Math.hypot(at,B);Wt<2.7&&Dt>1.5&&(ct+=(2.7-Wt)*1.5),D(r.x+it*2,r.z+gt*2)&&Dt>2&&(ct+=.7),ct<U&&(U=ct,K=k)}a.steer=K}A+=a.steer,b=nt.follow?$t(Math.max(Dt*1.25,Math.abs(s.speed)*(Dt>2.2?1.12:.9)),2.6,21):Math.min(nt.run?a.flee>0?13.5:11:5.2,1.8+Dt*2.4)}if(A!=null){let nt=Zs(A-a.yaw),Dt=b>9?5.5:6.5;a.vyaw=He(a.vyaw,$t(nt*7,-Dt,Dt),13,L),a.yaw+=a.vyaw*L,b*=Ft(.22,1,Rt(-.2,.75,Math.cos(nt)))}else a.vyaw=He(a.vyaw,0,12,L);a.speed=He(a.speed,b,b>a.speed?5:9,L),Math.abs(a.speed)<.03&&(a.speed=0);let Z=r.x,tt=r.z;if(r.x+=Math.sin(a.yaw)*a.speed*L,r.z+=Math.cos(a.yaw)*a.speed*L,!t.W().fixed){if(t.push(r,a.yaw),s.jumpY<1.5)for(let nt=0;nt<2;nt++)for(let Dt of[1.05,-1.05])for(let ut of[1.05,-1.05]){let Et=r.x+Math.sin(a.yaw)*Dt-n.x-Math.sin(s.yaw)*ut,U=r.z+Math.cos(a.yaw)*Dt-n.z-Math.cos(s.yaw)*ut,K=Math.hypot(Et,U);if(K<2.15&&K>1e-4){let k=Math.min(2.15-K,14*L);r.x+=Et/K*k,r.z+=U/K*k}}t.push(r,a.yaw)}if(a.act&&a.act.n==="bow"&&N<6.6&&!t.W().fixed&&Math.abs(Zs(Math.atan2(n.x-r.x,n.z-r.z)-a.yaw))<1.2&&(r.x-=Math.sin(a.yaw)*7*L,r.z-=Math.cos(a.yaw)*7*L,t.push(r,a.yaw)),a.goal&&a.speed>1){let nt=Math.hypot(r.x-Z,r.z-tt);a.stuck=nt<a.speed*L*.3?a.stuck+L:Math.max(0,a.stuck-L)}if(a.lost=N>15&&a.flee<=0?(a.lost||0)+L:0,(N>34||a.lost>9)&&!t.W().fixed){a.lost=0;let nt=y(9,12);nt&&Math.abs(Zs(Math.atan2(nt[0]-n.x,nt[1]-n.z)-t.viewYaw()))<1.4&&Pt(...nt)}}function Pt(L,E,A){r.x=L,r.z=E,a.ground=r.y=t.ground(L,E),a.yaw=A??Math.atan2(n.x-L,n.z-E),a.speed=0,a.goal=a.act=a.echo=null,a.hold=a.flee=0,a.jy=0,u.copy(r),d.set(0,0,0)}function xt(){let L=t.W();if(a.rest="sit",a.restT=_n(2.5,4),a.plan=1,L.fixed)Pt(L.pal.x,L.pal.z);else{let E=s.yaw,A=[.62,-.62,.95,-.95,.3,-.3,1.4,-1.4].map(b=>{let N=t.viewYaw()+Math.PI+b;return[n.x+Math.sin(N)*4.6,n.z+Math.cos(N)*4.6]}).find(b=>v(...b)&&C(n.x,n.z,...b))||y(4,8)||[n.x+4,n.z];Pt(...A,E)}i.snap(Qe.sit)}function It(L){let E=i.off,A=(at,B)=>{E[at]=(E[at]||0)+B};for(let at in E)E[at]=0;let b=a.act,N=a.speed/1.05,Z=$t(Math.abs(N)/2.2),tt=Rt(8,15,N),nt=a.rest?Qe[a.rest]:ds,Dt=a.rest?5:9,ut=Ft(1.15+Math.min(Math.abs(N),8)*.13,3.35,tt),Et=Ft(.62,.42,tt);if(a.gait=(a.gait+ut*L*(Z>0?1:0))%1,Z>0){let at=Math.min(2.25,Math.abs(N)*Et/ut);for(let Ot in m0){let yt=(a.gait+Ft(m0[Ot],b_[Ot],Rt(4,9,N)))%1,At,wt=0,Bt;if(yt<Et)At=.5-yt/Et,Bt=Ft(-.05,.35*(Ot[0]==="H"?1.2:1),Rt(.55,1,yt/Et));else{let Ht=(yt-Et)/(1-Et);At=-.5+Ht*Ht*(3-2*Ht),wt=Math.sin(Math.PI*Math.pow(Ht,.8))*Ft(.42,.85,tt),Bt=Ft(.9,-.15,Ht)}A(Ot+"z",At*at*Z+(Ot[0]==="F"?.12*tt:0)),A(Ot+"y",wt*Z),A(Ot+"a",Bt*Z)}let B=a.gait*Ho*2;A("y",(Math.sin(B)*Ft(.045,.12,tt)-.1*tt)*Z),A("pitch",Math.sin(B*(tt>.5?.5:1)+1)*Ft(.015,.055,tt)*Z),A("roll",Math.sin(a.gait*Ho)*.035*Z*(1-tt)),A("spineYaw",Math.sin(a.gait*Ho)*.05*Z+$t(a.vyaw*.06,-.3,.3)),A("neck",Ft(.12,.28,tt)*Z+Math.sin(B+1)*.03*Z),A("head",-.16*tt*Z),A("ear",(Math.sin(B+2)*.22+.12)*tt),A("jaw",.32*tt),A("tongue",.55*tt);let Wt=Math.floor(a.gait*4);if(Wt!==c){c=Wt;let Ot=p(Ft(.35,.6,tt));Ot>.05&&e.step(Ot)}}a.happy=He(a.happy,.4,.12,L);let U=a.rest==="sleep",K=U?0:a.happy+tt*.4,k=Ft(8,16,$t(a.happy));if(A("tail",.25*a.happy),A("tailYaw",Math.sin(l*k)*K*.75),a.happy>.7&&A("spineYaw",Math.sin(l*k)*.035*a.happy),a.pant=He(a.pant,!b&&!U&&(a.rest==="sit"||a.happy>.75)?1:0,3,L),a.pant>.05){let at=Math.sin(l*14);A("jaw",(.55+.06*at)*a.pant),A("tongue",(.58+.05*at)*a.pant),A("chest",.008*at*a.pant)}if(f.multiplyScalar(Math.exp(-7*L)),a.jy=0,b){b.t+=L;let at=b.t,B=E_[b.n],Wt=Rt(0,.18,at)*(1-Rt(B-.2,B,at)),Ot=(yt,At)=>{let wt=Math.floor(at*yt);wt!==b.k&&(b.k=wt,p(1)>.3&&At())};if(b.n==="shake"){let yt=Math.sin(at*44),At=Math.sin(at*44-1.1),wt=Wt*(1-at/B*.4);A("roll",At*.2*wt),A("headRoll",yt*.62*wt),A("neckYaw",Math.sin(at*44-.4)*.16*wt),A("ear",Math.abs(yt)*1.1*wt),A("spineYaw",At*.1*wt),A("tailYaw",At*.8*wt),A("lid",.8*Wt),f.set(Math.cos(a.yaw)*yt,.18,-Math.sin(a.yaw)*yt).multiplyScalar(.75*wt)}else if(b.n==="lick"){let yt=at%1/1;A("jaw",.28*Math.sin(yt*Math.PI)*Wt),A("lick",Math.sin(yt*Math.PI)**1.5*Wt),A("tongue",.5*Math.sin(yt*Math.PI)*Wt),A("head",-.06*Wt)}else if(b.n==="wash"){nt=Qe.wash,Dt=7;let yt=Math.sin(at*11);A("FRy",yt*.2),A("FRz",Math.cos(at*11)*.1),A("head",.16*yt),A("headRoll",.08*yt),A("lid",.75*Wt),A("lick",Math.max(0,Math.sin(at*5.5))*.5),A("jaw",.1)}else if(b.n==="roll"){if(nt=at<.45?Qe.lie:at<B-.5?Qe.belly:Qe.lie,Dt=at<.45?9:7,nt===Qe.belly){let yt=Math.sin((at-.9)*7);A("roll",yt*.42),A("spineYaw",Math.cos((at-.9)*7)*.24);for(let[At,wt]of[["FL",0],["FR",2],["HL",1],["HR",3]])A(At+"y",Math.sin(at*8+wt)*.22),A(At+"z",Math.cos(at*7+wt)*.2);A("ear",-.4)}a.happy=1}else if(b.n==="dig"){nt=Qe.dig;let yt=at*17;A("FLz",.75+.55*Math.sin(yt)),A("FLy",Math.max(0,Math.cos(yt))*.5),A("FRz",.75-.55*Math.sin(yt)),A("FRy",Math.max(0,-Math.cos(yt))*.5),A("chest",.03*Math.sin(yt)),A("roll",.03*Math.cos(yt)),Ot(5.4,()=>e.scratch())}else if(b.n==="sniff")nt=Qe.eat,Dt=6,A("neck",-.36+.05*Math.sin(at*13)),A("head",.05*Math.sin(at*17)),A("headYaw",.2*Math.sin(at*2.6));else if(b.n==="drink"){if(nt=Qe.eat,Dt=8,at>.45){let yt=Math.max(0,Math.sin(at*20));A("jaw",.16+.1*yt),A("tongue",.1+.32*yt),A("head",.05*yt),Ot(3.2,()=>e.lap())}}else if(b.n==="greet"||b.n==="kiss")Xf(A,b.n,at,Wt,-1),a.happy=1,Math.abs(M()-$s)>1.6&&(b.t=B+1);else if(b.n==="bow")nt=Qe.play,Dt=9,A("tailYaw",Math.sin(l*17)*.5),A("y",Math.abs(Math.sin(at*7))*.06),a.happy=1;else if(b.n==="hop"){let yt=$t((at-.14)/.5);at<.14?A("y",-.45*Rt(0,.12,at)):yt<1?(nt=Qe.jump,Dt=16,a.jy=2.1*4*yt*(1-yt),A("ear",(yt-.5)*1.2)):A("y",-.3*(1-Rt(.64,.75,at))),a.happy=1}if(at>B){if(a.act=null,b.n==="drink")P("lick");else if(b.n==="greet"&&Math.random()<.6)P("bow");else if(b.n==="bow"&&a.flee<=0&&!t.W().fixed&&Math.random()<.6){let yt=y(5,8);yt&&x(...yt,{run:!0})}}}if(U&&(A("y",Math.sin(l*1.6)*.02),A("chest",Math.sin(l*1.6)*.03)),a.pet>0){a.pet-=L;let at=Rt(0,.3,a.pet);A("lid",.75*at),A("headRoll",.13*Math.sin(l*3)*at),A("head",-.08*at),a.happy=1}if(o.t-=L,o.t<0){o.t=_n(1.4,3.8);let at=Math.random();o.mode=at<.55?"sugar":at<.75?"cam":"rand",o.rx=_n(-.7,.7),o.ry=_n(-.15,.15),o.roll=Math.random()<.3?Math.random()<.5?-.26:.26:0}let et=0,it=0;if(!b&&!U&&a.pet<=0&&Z<.5){if(o.mode==="rand")et=o.rx,it=o.ry;else{let at=i.world("head",Pr()),B=o.mode==="cam"?t.cam.position:t.head(),Wt=B.x-at.x,Ot=B.z-at.z,yt=Zs(Math.atan2(Wt,Ot)-a.yaw);Math.abs(yt)<2&&(et=$t(yt,-1.05,1.05),it=-$t(Math.atan2(B.y-at.y,Math.hypot(Wt,Ot)),-.5,.6)*.8)}A("headRoll",o.roll*(1-Z))}o.r=He(o.r,E.headRoll||0,b?40:6,L),E.headRoll=o.r,o.x=He(o.x,et,5,L),o.y=He(o.y,it,5,L),a.ground=He(a.ground,t.ground(r.x,r.z),14,L),r.y=a.ground,i.root.position.set(r.x,r.y+a.jy,r.z),i.root.rotation.y=a.yaw,i.to(nt,Dt,L),i.solve(l,L,o);let gt=Pr().subVectors(i.root.position,u).divideScalar(Math.max(L,.004));u.copy(i.root.position),gt.length()>60&&gt.set(0,0,0),d.lerp(gt,1-Math.exp(-9*L));let ct=i.furMat.uniforms;ct.uSway.value.set(-d.x*.022+Math.sin(l*1.2+2)*.012,-d.y*.02,-d.z*.022).add(f),ct.uPet.value.w=He(ct.uPet.value.w,a.pet>.3?1:0,10,L)}function I(L){if(l+=L,a.echo&&(a.echo.t-=L)<0){let E=a.echo.n;a.echo=null,a.goal=null;let A=Zs(Math.atan2(n.x-r.x,n.z-r.z)-a.yaw);E==="sit"||E==="lie"||E==="sleep"?(a.act=null,a.rest=E,a.restT=_n(4,7)):(a.rest=null,P(E),Math.abs(A)>.5&&(a.turn=.5))}if(a.hold>0&&(a.hold-=L,a.turn=.1,a.act&&(a.hold=0)),a.turn>0&&(a.turn-=L,a.yaw+=Zs(Math.atan2(n.x-r.x,n.z-r.z)-a.yaw)*Math.min(1,L*8)),a.flee>0&&!a.act){a.flee-=L,a.fleeT-=L;let E=M();E<3.6&&a.flee<27?(a.flee=0,a.goal=null,a.hist=[],P("roll"),t.caught()):a.flee<=0?(a.goal=null,a.plan=.2,t.away()):E>13?(a.goal=null,a.turn=.1):(!a.goal||E<6&&a.fleeT<0)&&(a.fleeT=.9,z())}if(a.rest&&(a.restT-=L,a.restT<0&&!(a.rest==="sleep"&&s.rest==="sleep")&&(a.rest=null,a.plan=_n(.2,.8))),!a.goal&&!a.act&&!a.rest&&a.pet<=0&&a.hold<=0&&a.flee<=0&&(a.plan-=L,a.plan<0&&(t.playing()?ft():rt())),!t.W().fixed&&t.playing()&&!a.goal&&a.pet<=0&&a.hold<=0&&a.flee<=0&&!(a.act&&ko[a.act.n])&&M()<11&&D(r.x,r.z)){if(a.way=(a.way||0)+L,a.way>.7){a.way=0;let E=y(4,6.5);E&&x(...E,{run:!0})}}else a.way=0;pt(L),(a.goal||a.speed>1)&&(a.rest=null),It(L)}return{D:i,pos:r,b:a,enter:xt,place:Pt,update:I,act:P,clear:()=>C(n.x,n.z,r.x,r.z),visit:_,hold:H,chase:V,react:J,pet(){a.pet=1.4,a.goal=null,a.rest==="sleep"&&(a.rest="lie")}}}var Ho,Pr,Zs,_n,m0,b_,E_,ko,$s,x0=Zn(()=>{hs();Wf();Ps();Ho=Math.PI*2,Pr=(i=0,t=0,e=0)=>new X(i,t,e),Zs=i=>Math.atan2(Math.sin(i),Math.cos(i)),_n=(i,t)=>i+Math.random()*(t-i),m0={HL:0,FL:.25,HR:.5,FR:.75},b_={HL:0,FL:.5,HR:.5,FR:1},E_={shake:1.35,lick:2,wash:3.2,roll:3.6,dig:2.4,drink:2.8,sniff:1.9,bow:2.2,hop:.75,greet:2.6,kiss:3.2},ko={greet:2.6,kiss:3.2},$s=5.15});function Ii(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Go.copy(t),Go[n]=0,Go.normalize();let c=.5*a/(a+o),h=1-Go.angleTo(i)/l;return Math.sign(Go[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Go,Is,qf=Zn(()=>{hs();Go=new X;Is=class i extends On{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new X,c=new X,h=new X(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,M=new X,p=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:M.set(1,0,0),f[v+0]=Ii(M,c,"z","y",r,n),f[v+1]=1-Ii(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),f[v+0]=1-Ii(M,c,"z","y",r,n),f[v+1]=1-Ii(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),f[v+0]=1-Ii(M,c,"x","z",r,t),f[v+1]=Ii(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),f[v+0]=1-Ii(M,c,"x","z",r,t),f[v+1]=1-Ii(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),f[v+0]=1-Ii(M,c,"x","y",r,t),f[v+1]=1-Ii(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),f[v+0]=Ii(M,c,"x","y",r,t),f[v+1]=1-Ii(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function y0(i){let t=[],e={col:t,gifts:[],items:[]},n=(U,K,k,et,it,gt={})=>{let ct=new Qt(U,K);return ct.position.set(k,et,it),ct.castShadow=gt.cast!==!1,ct.receiveShadow=!0,gt.ry&&(ct.rotation.y=gt.ry),(gt.p||i).add(ct),ct},s=(U,K,k,et,it,gt,ct,at={})=>n(at.r?new Is(U,K,k,4,at.r):new On(U,K,k),et,it,gt,ct,at),r=xi(128,128,U=>{let K=U.createRadialGradient(64,64,6,64,64,64);K.addColorStop(0,"rgba(0,0,0,.62)"),K.addColorStop(.55,"rgba(0,0,0,.32)"),K.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=K,U.fillRect(0,0,128,128)}),a=(U,K,k,et,it=.7,gt=.02)=>{let ct=new Qt(new Ye(k,et),new ii({map:r,transparent:!0,opacity:it,depthWrite:!1,color:1707270}));return ct.rotation.x=-Math.PI/2,ct.position.set(U,gt,K),ct.renderOrder=1,i.add(ct),ct};e.blob=a;let o=(U,K,k,et,it)=>{let ct=K/4,at=5;for(let B=0;B<4;B++)for(let Wt=0;Wt<4;Wt++)for(let Ot=0;Ot<at;Ot++){U.save(),U.translate(B*ct+ct/2,Wt*ct+ct/2),B+Wt&1&&U.rotate(Math.PI/2);let yt=-ct/2+Ot*ct/at,At=et(),wt=it?70+et()*25:0;U.fillStyle=it?`rgb(${wt+70},${wt+70},${wt+70})`:`hsl(${26+At*6},${56+et()*12}%,${40+et()*13}%)`,U.fillRect(-ct/2,yt,ct,ct/at),U.globalAlpha=it?.25:.16;for(let Bt=0;Bt<26;Bt++){U.strokeStyle=et()<.6?"#4a2408":"#ffd79a",U.lineWidth=.6+et()*1.6,U.beginPath();let Ht=yt+et()*ct/at,F=(et()-.5)*7;U.moveTo(-ct/2,Ht),U.bezierCurveTo(-ct/6,Ht+F,ct/6,Ht-F,ct/2,Ht+(et()-.5)*4),U.save(),U.stroke(),U.restore()}U.globalAlpha=1,U.fillStyle=it?"#ddd":"rgba(50,22,6,.75)",U.fillRect(-ct/2,yt,ct,1.6),U.fillRect(-ct/2,-ct/2,1.6,ct),U.restore()}},l=xi(1024,1024,(U,K,k,et)=>o(U,K,k,et,!1),[5.2,4]),c=Yf(xi(512,512,(U,K,k,et)=>o(U,K,k,et,!0),[5.2,4])),h=n(new Ye(ps.x*2,ps.z*2),Ze({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=xi(512,512,(U,K,k,et)=>{U.fillStyle="#e6dbc9",U.fillRect(0,0,K,k);for(let it=0;it<9e3;it++)U.fillStyle=`rgba(${et()<.5?"255,250,240":"150,130,105"},.05)`,U.fillRect(et()*K,et()*k,3,3)},[6,3]),d=Ze({map:u,roughness:.95}),f=Ze({color:16052198,roughness:.55}),g=26,M=(U,K,k,et)=>{let it=n(new Ye(U,g),d,K,g/2,k,{cast:!1});it.rotation.y=et;let gt=new Re;gt.position.set(K,0,k),gt.rotation.y=et,i.add(gt),s(U,1.5,.35,f,0,.75,.17,{p:gt,cast:!1}),s(U,.35,.25,f,0,8.6,.12,{p:gt,cast:!1});for(let ct=0;ct<U/5-1;ct++){let at=-U/2+5*(ct+.5)+U%5/2;s(3.9,.12,.12,f,at,7.6,.06,{p:gt,cast:!1}),s(3.9,.12,.12,f,at,2.4,.06,{p:gt,cast:!1}),s(.12,5.2,.12,f,at-1.95,5,.06,{p:gt,cast:!1}),s(.12,5.2,.12,f,at+1.95,5,.06,{p:gt,cast:!1})}return gt},p=[M(52,0,-20,0)],m=[M(40,26,0,-Math.PI/2)],v=[M(40,-26,0,Math.PI/2)],C=[M(52,0,20,Math.PI)];e.cut=U=>{let K=(k,et)=>k.forEach(it=>it.visible=et);K(p,U.z>-19.9),K(C,U.z<19.9),K(m,U.x<25.8),K(v,U.x>-25.8)};let S=n(new Ye(52,40),Ze({color:16183784,roughness:1}),0,g,0,{cast:!1});S.rotation.x=Math.PI/2;let P=xi(512,512,(U,K,k,et)=>{let it=U.createLinearGradient(0,0,0,k);it.addColorStop(0,"#bfe3f7"),it.addColorStop(.5,"#f3f8f2"),it.addColorStop(.62,"#b9d3a0"),it.addColorStop(1,"#6f9a5a"),U.fillStyle=it,U.fillRect(0,0,K,k);for(let at=0;at<130;at++)U.fillStyle=`hsla(${80+et()*40},${22+et()*20}%,${45+et()*35}%,.55)`,U.beginPath(),U.arc(et()*K,k*(.52+.5*et()),12+et()*34,0,7),U.fill();for(let at=0;at<26;at++)U.fillStyle="rgba(255,255,230,.35)",U.beginPath(),U.arc(et()*K,k*(.35+.5*et()),5+et()*14,0,7),U.fill();let gt=document.createElement("canvas");gt.width=gt.height=22;let ct=gt.getContext("2d");ct.imageSmoothingQuality="high",ct.drawImage(U.canvas,0,0,22,22),U.imageSmoothingEnabled=!0,U.imageSmoothingQuality="high",U.drawImage(gt,0,0,K,k)}),w=new Re;w.position.set(25.9,14,2),w.rotation.y=-Math.PI/2,i.add(w),m.push(w),n(new Ye(17,14),new ii({map:P,color:new ae(1.7,1.65,1.55)}),0,0,.02,{p:w,cast:!1});for(let[U,K,k,et]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(k,et,.6,f,U,K,.2,{p:w,cast:!1});let x=Ze({color:15326411,roughness:1,side:De});for(let U of[-1,1]){let K=new Ye(5.6,21,60,1),k=K.attributes.position;for(let et=0;et<k.count;et++)k.setZ(et,.9+.38*Math.sin(k.getX(et)*6.2)+.15*Math.sin(k.getX(et)*13));K.computeVertexNormals(),n(K,x,U*10.6,-2.8,.1,{p:w,cast:!1})}let y=n(new Ue(.16,.16,29,10),Ze({color:9071173,roughness:.5}),0,8.1,1,{p:w});y.rotation.z=Math.PI/2;let D=xi(512,512,(U,K,k,et)=>{let it=U.createRadialGradient(K*.45,k*.35,20,K/2,k/2,K*.75);it.addColorStop(0,"#7fcfc8"),it.addColorStop(1,"#43aaa3"),U.fillStyle=it,U.fillRect(0,0,K,k)});{let U=[],K=[],k=[];for(let at=0;at<=40;at++){let B=at/40,Wt=Math.min(1,Math.max(0,(B-.3)/.3))*Math.PI/2,Ot=4,yt,At;B<.3?(yt=.03,At=Ft(4.4,-3,B/.3)):B<.6?(yt=.03+Ot*(1-Math.cos(Wt)),At=-3-Ot*Math.sin(Wt)):(yt=.03+Ot+(B-.6)/.4*13,At=-7);for(let wt of[-1,1])U.push(wt*8.6,yt,At),K.push(wt*.5+.5,B);if(at<40){let wt=at*2;k.push(wt,wt+1,wt+2,wt+2,wt+1,wt+3)}}let gt=new ze;gt.setAttribute("position",new ye(U,3)),gt.setAttribute("uv",new ye(K,2)),gt.setIndex(k),gt.computeVertexNormals();let ct=n(gt,Ze({map:D,roughness:.95,side:De}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},p.push(ct)}let _=(U,K)=>[xi(512,512,(k,et,it,gt)=>{k.fillStyle=U,k.fillRect(0,0,et,it);for(let ct=0;ct<32;ct++)for(let at=0;at<32;at++){let B=at*16+(ct&1?8:0),Wt=ct*16+8,Ot=k.createRadialGradient(B,Wt,1,B,Wt,10);Ot.addColorStop(0,K),Ot.addColorStop(1,"rgba(0,0,0,.10)"),k.fillStyle=Ot,k.beginPath(),k.arc(B,Wt,10,0,7),k.fill()}for(let ct=0;ct<16e3;ct++){k.strokeStyle=gt()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",k.beginPath();let at=gt()*et,B=gt()*it;k.moveTo(at,B),k.lineTo(at+gt()*6-3,B+gt()*6-3),k.stroke()}},[3,2]),Yf(xi(256,256,(k,et,it)=>{k.fillStyle="#000",k.fillRect(0,0,et,it);for(let gt=0;gt<16;gt++)for(let ct=0;ct<17;ct++){let at=ct*16+(gt&1?8:0),B=gt*16+8,Wt=k.createRadialGradient(at,B,1,at,B,9);Wt.addColorStop(0,"#fff"),Wt.addColorStop(1,"#000"),k.fillStyle=Wt,k.beginPath(),k.arc(at,B,9,0,7),k.fill()}},[6,4]))],H=(U,K)=>{let k=et=>(it,gt,ct,at)=>{it.fillStyle=et?"#333":U,it.fillRect(0,0,gt,ct),it.lineCap="round";for(let B=0;B<15e3;B++){let Wt=at()*gt,Ot=at()*ct,yt=Math.sin(Wt*.02)*1.2+Math.cos(Ot*.023)*1.4+(at()-.5)*1.6,At=7+at()*12,wt=at();it.globalAlpha=.55,it.strokeStyle=et?`rgb(${60+wt*195|0},${60+wt*195|0},${60+wt*195|0})`:wt<.45?"rgba(70,20,32,.55)":wt<.8?U:K,it.lineWidth=1.4+at()*1.6;for(let Bt of[-gt,0,gt])for(let Ht of[-ct,0,ct])Wt+Bt<-20||Wt+Bt>gt+20||Ot+Ht<-20||Ot+Ht>ct+20||(it.beginPath(),it.moveTo(Wt+Bt,Ot+Ht),it.quadraticCurveTo(Wt+Bt+Math.cos(yt)*At*.6,Ot+Ht+Math.sin(yt)*At*.6,Wt+Bt+Math.cos(yt+.5)*At,Ot+Ht+Math.sin(yt+.5)*At),it.stroke())}it.globalAlpha=1};return[xi(512,512,k(!1),[3,2]),Yf(xi(512,512,k(!0),[3,2]))]},V=(U,K,k,et,it,gt=0,ct=!1)=>{let[at,B]=(ct?H:_)(...it),Wt=s(U,.16,K,Ze({map:at,bumpMap:B,bumpScale:ct?1.2:2,roughness:1,envMapIntensity:.4}),k,.08,et,{r:.07,ry:gt});return a(k,et,U*1.12,K*1.14,.5,.015),Wt};V(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,V(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let z=Ze({color:3127728,roughness:.45,envMapIntensity:.7}),j=new Tn({color:14277858,roughness:.36,sheen:.25,sheenColor:new ae(1,1,1),side:De,envMapIntensity:1});e.satin=j;let J=(U,K,k,et,it,gt=0,ct=!0)=>{let at=new Re;at.position.set(U,gt,K),at.rotation.y=it,i.add(at);let B={p:at};s(k,et,k,z,0,et/2,0,{...B,r:.04});let Wt=k*.17;s(k+.02,et+.005,Wt,j,0,et/2,0,B),s(Wt,et+.005,k+.02,j,0,et/2,0,B);let Ot=new Re;Ot.position.y=et,at.add(Ot);let yt=Math.min(.5,et*.26);s(k+.1,yt,k+.1,z,0,-yt/2+.03,0,{p:Ot,r:.04}),s(k+.125,yt+.01,Wt,j,0,-yt/2+.032,0,{p:Ot}),s(Wt,yt+.01,k+.125,j,0,-yt/2+.032,0,{p:Ot});let At=Eh(k*.4,j,6,3);At.position.y=.05,Ot.add(At);let wt=Eh(k*.34,j,6,3);wt.rotation.x=Math.PI/2,wt.position.set(0,et*.45,k/2+.03),at.add(wt),gt<.3&&a(U,K,k*1.7,k*1.7,.75,e.matY+.01);let Bt={g:at,lid:Ot,x:U,z:K,s:k,h:et,r:k*.68,open:!1,t:0,base:gt};return gt<.3&&t.push({x:U,z:K,r:k*.66,h:et+gt+.6}),ct&&e.gifts.push(Bt),Bt};J(-10.4,-13.2,3.3,3,-.28,.16),J(-10.6,-13.4,2,2,.2,3.16,!1),J(-17.6,-11.4,2.1,1.9,.32,.16),J(-18,-15,2.8,3.4,.5,.16),J(8.6,-15.6,2.2,1.8,.6,0);let rt=xi(1024,512,(U,K,k,et)=>{U.fillStyle="#d9ae78",U.fillRect(0,0,K,k);for(let ct=0;ct<500;ct++)U.fillStyle="rgba(245,222,180,.13)",U.beginPath(),U.arc(et()*K,et()*k,30*et(),0,7),U.fill();let it=[],gt=0;for(;gt++<9e3&&it.length<430;){let ct=[et()*K,et()*k,11+et()*7];it.every(at=>Math.hypot(ct[0]-at[0],ct[1]-at[1])>ct[2]+at[2]+5)&&it.push(ct)}for(let[ct,at,B]of it){U.fillStyle="#a8692f",U.beginPath(),U.ellipse(ct,at,B*.75,B*.62,et()*3,0,7),U.fill(),U.strokeStyle="#22140c",U.lineWidth=5.5,U.lineCap="round";let Wt=et()*7;for(let Ot=0;Ot<3;Ot++){let yt=1+et()*.7;U.beginPath(),U.arc(ct+et()*2,at+et()*2,B*.88,Wt,Wt+yt),U.stroke(),Wt+=yt+.5+et()*.4}}},[3,1]),$=16,ft=-11.5,st=new Re;st.position.set($,0,ft),i.add(st);let pt=Ze({map:rt,roughness:.85}),Pt=new Xs(3.3,1.05,22,64);{let U=Pt.attributes.position;for(let K=0;K<U.count;K++){let k=U.getX(K),et=U.getY(K),it=Math.atan2(et,k),gt=1-.42*Math.exp(-((((it+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),ct=1+.03*Math.sin(it*9);U.setZ(K,U.getZ(K)*.95*ct*(U.getZ(K)>0?gt:1))}Pt.computeVertexNormals()}let xt=n(Pt,pt,0,.82,0,{p:st});xt.rotation.x=-Math.PI/2;let It=n(new nn(3.1,40,16),Ze({color:13482136,roughness:1}),0,.32,0,{p:st});It.scale.y=.16,a($,ft,12,12,.85),e.bed={x:$,z:ft,r:4.2,in:2.2};let I=xi(256,256,(U,K,k,et)=>{U.fillStyle="#8f9aa3",U.fillRect(0,0,K,k);for(let it=0;it<K;it+=3)for(let gt=0;gt<k;gt+=3)U.fillStyle=`rgba(${et()<.5?"255,255,255":"30,35,45"},${et()*.16})`,U.fillRect(it,gt,3,2)},[4,2]),L=Ze({map:I,roughness:1,envMapIntensity:.4}),E=new Re;E.position.set(1,0,-16.4),i.add(E),p.push(E),s(15,2.2,6,L,0,1.9,0,{p:E,r:.4}),s(15,5,1.9,L,0,4.6,-2.2,{p:E,r:.7});for(let U of[-1,1])s(1.9,3.9,6.2,L,U*7.4,2.7,0,{p:E,r:.7}),s(6.3,1.5,4.9,L,U*3.2,3.5,.5,{p:E,r:.55});s(3,3,1.1,Ze({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:E,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,pt,4.4,5.2,-.6,{p:E,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let N=Ze({color:11104575,roughness:.6}),Z=new Re;Z.position.set(-24.3,0,6),Z.rotation.y=Math.PI/2,i.add(Z),v.push(Z);for(let U of[.3,4,7.7,11.4])s(11,.35,3,N,0,U,0,{p:Z});for(let U of[-5.4,5.4])s(.35,11.4,3,N,U,5.7,0,{p:Z});{let U=ci(4),K=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let k of[.5,4.2,7.9]){let et=-5;for(;et<3.3;)if(U()<.7){let it=.35+U()*.45,gt=2+U()*1;s(it,gt,2,Ze({color:K[U()*7|0],roughness:.8}),et+it/2,k+gt/2,.1,{p:Z}),et+=it+.04}else s(1.6,1.5,1.6,Ze({color:K[U()*7|0],roughness:.7}),et+1.6/2+.2,k+.75,0,{p:Z,r:.12}),et+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let U=new Re;U.position.set(-22,0,16.2),i.add(U),n(new Ue(1.7,1.3,2.8,28),Ze({color:15789026,roughness:.5}),0,1.4,0,{p:U}),n(new Ue(1.55,1.55,.1,24),Ze({color:3811870,roughness:1}),0,2.72,0,{p:U});let K=Ze({color:4158272,roughness:.5,side:De}),k=ci(9);for(let et=0;et<26;et++){let it=new Ye(1.5,7+k()*4,4,12),gt=it.attributes.position,ct=it.parameters.height,at=.5+k()*1.1;for(let Wt=0;Wt<gt.count;Wt++){let Ot=gt.getY(Wt)/ct+.5,yt=gt.getX(Wt);gt.setXYZ(Wt,yt*Math.sin(Math.PI*Math.min(1,Ot*.93+.05))**.7,Ot*ct*Math.cos(at*Ot*.8),Ot*Ot*ct*.5*at+Math.abs(yt)*.25)}it.computeVertexNormals();let B=n(it,K,0,2.6,0,{p:U});B.rotation.y=et*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let tt=(U,K,k,et)=>{let it=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(ct=>new zt(...ct)),gt=n(new xr(it,48),new Tn({color:k,roughness:.25,clearcoat:.8,side:De}),U,.05,K);return a(U,K,4.6,4.6,.9),t.push({x:U,z:K,r:1.05,h:1}),gt};tt(20.6,7.2,15311022),tt(20.6,11.4,6277055);let nt=n(new qi(1.24,40),new Tn({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});nt.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:nt,level:1},e.food={x:20.6,z:7.2,level:.55},V(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let Dt=new ai(new nn(.13,7,5),Ze({color:10116910,roughness:.9}),260);Dt.castShadow=Dt.receiveShadow=!0,Dt.frustumCulled=!1,i.add(Dt),e.kib=Dt,e.frames=[-5.5,1,7.5].map((U,K)=>{p.push(s(5,6,.3,K===1?Ze({color:5753795,roughness:.5}):f,U,14.5,-19.8,{cast:!1}));let k=n(new Ye(4.2,5.2),new ii({color:16777215}),U,14.5,-19.62,{cast:!1});return p.push(k),k});let ut=(U,K,k,et,it,gt={})=>{K.traverse(at=>{at.isMesh&&(at.castShadow=at.receiveShadow=!0)}),K.position.set(k,gt.y0??it,et),i.add(K);let ct={name:U,o:K,x:k,z:et,y:gt.y0??it,r:it,vx:0,vz:0,vy:0,held:!1,sh:a(k,et,it*3.2,it*3.2,.75,.17),...gt};return e.items.push(ct),ct},Et=xi(256,128,(U,K,k)=>{U.fillStyle="#d9e24a",U.fillRect(0,0,K,k);let et=ci(2);for(let it=0;it<9e3;it++){U.strokeStyle=`rgba(${et()<.5?"255,255,190":"120,130,20"},.3)`,U.beginPath();let gt=et()*K,ct=et()*k;U.moveTo(gt,ct),U.lineTo(gt+et()*4-2,ct+et()*4-2),U.stroke()}U.strokeStyle="#fbfbf2",U.lineWidth=5,U.beginPath();for(let it=0;it<=K;it++)U.lineTo(it,k/2+Math.sin(it/K*Math.PI*4)*30);U.stroke()});ut("\u6CE2\u6CE2",new Qt(new nn(.55,32,22),Ze({map:Et,roughness:1})),4,6,.55,{roll:!0});{let U=new Re,K=Ze({color:15040402,roughness:.75}),k=new Ki;k.moveTo(0,-1.25),k.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),k.bezierCurveTo(.66,.7,.5,1.3,0,1.3),k.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),k.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let et=new Qt(new uo(k,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),K);et.rotation.x=-Math.PI/2,U.add(et);let it=new Qt(new Xs(.52,.11,10,26,Math.PI),Ze({color:16117486,roughness:.7}));it.scale.set(1,.9,2.6),it.position.set(0,.12,-.35),U.add(it),U.rotation.y=.7,ut("\u62D6\u978B",U,-8,11,.5,{y0:.08})}{let U=new Re,K=Ze({color:15787212,roughness:.7}),k=new Qt(new Xi(.17,1.1,8,16),K);k.rotation.z=Math.PI/2,U.add(k);for(let et of[-.65,.65])for(let it of[-.15,.15]){let gt=new Qt(new nn(.23,16,12),K);gt.position.set(et,0,it),U.add(gt)}ut("\u9AA8\u982D",U,10,13,.24)}{let U=new Re,K=[5753795,15986662,15044518];for(let k=0;k<3;k++){let et=[];for(let it=0;it<=40;it++){let gt=it/40,ct=gt*22+k*2.09;et.push(new X((gt-.5)*2.4,.12*Math.cos(ct),.12*Math.sin(ct)))}U.add(new Qt(new rs(new Yi(et),90,.105,7),Ze({color:K[k],roughness:1})))}for(let k of[-.9,.9]){let et=new Qt(new nn(.3,14,12),Ze({color:15986662,roughness:1}));et.position.x=k,U.add(et)}U.rotation.y=-.5,ut("\u7E69\u7D50",U,-3,1,.28,{y0:.42})}{let U=new Re,K=new Qt(new Ue(.85,.72,1.5,26,1,!0),Ze({color:16118508,roughness:.3,side:De}));U.add(K);let k=new Qt(new qi(.72,26),K.material);k.rotation.x=Math.PI/2,k.position.y=-.75,U.add(k);let et=new Qt(new Xi(.17,2,6,12),K.material);et.rotation.z=Math.PI/2,et.position.set(1.9,.4,0),U.add(et),U.traverse(it=>{it.isMesh&&(it.castShadow=!0)}),U.visible=!1,i.add(U),e.scoop=U}return e}var xi,Ze,Yf,ps,v0=Zn(()=>{hs();qf();Gf();Ps();xi=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t,ci(i+t+5));let r=new wi(s);return r.colorSpace=yn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Ei,r.repeat.set(n[0],n[1])),r},Ze=i=>new un(i),Yf=i=>(i.colorSpace=gi,i),ps={x:26,z:20}});function M0(i){let t={x:999,z:999},e=new ai(new ze,ge({}),1);e.count=0,e.visible=!1;let n={root:i,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new Re,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,d,f={})=>{let g=new Qt(l,c);return g.position.set(h,u,d),g.castShadow=f.cast!==!1,g.receiveShadow=!0,f.ry&&(g.rotation.y=f.ry),(f.p||i).add(g),g},r=(l,c,h,u,d,f,g,M={})=>s(M.r?new Is(l,c,h,4,M.r):new On(l,c,h),u,d,f,g,M),a=Vn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:n,add:s,box:r,blob:(l,c,h,u,d=.6,f=.02)=>{let g=new Qt(new Ye(h,u),new ii({map:a,transparent:!0,opacity:d,depthWrite:!1,color:1182728}));return g.rotation.x=-Math.PI/2,g.position.set(l,f,c),g.renderOrder=1,i.add(g),g}}}function _0(i){let{W:t,add:e,box:n,blob:s}=M0(i),r=-8.5,a=ci(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=(E,A)=>Math.hypot(E-t.pal.x,A-t.pal.z)<1?t.pal.y:0,t.floor=r,t.pal={x:-8.5,z:-2.5,y:.5};{let E=t.stool=new Re;E.position.set(t.pal.x,0,t.pal.z),E.visible=!1,i.add(E);let A=t.pal.y;e(new Ue(2.5,2.5,.7,40),ge({color:14256792,roughness:.6}),0,A-.38,0,{p:E}),e(new Ue(2.55,2.55,.14,40),ge({color:15986148,roughness:.5}),0,A-.76,0,{p:E}),e(new Ue(.34,.34,A-.8-r,20),ge({color:12173507,roughness:.3,metalness:.8}),0,(A-.8+r)/2,0,{p:E}),e(new Ue(1.9,2.1,.3,36),ge({color:12173507,roughness:.35,metalness:.8}),0,r+.15,0,{p:E})}t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=Vn(512,512,(E,A,b,N)=>{for(let Z=0;Z<4;Z++)for(let tt=0;tt<4;tt++){let nt=Z+tt&1;E.fillStyle=nt?"#d9ded9":"#8fb7b1",E.fillRect(Z*128,tt*128,128,128);for(let Dt=0;Dt<160;Dt++)E.fillStyle=`rgba(${N()<.5?"255,255,255":"60,80,80"},.05)`,E.fillRect(Z*128+N()*124,tt*128+N()*124,4,3)}E.fillStyle="rgba(60,75,72,.5)";for(let Z=0;Z<4;Z++)E.fillRect(Z*128,0,2,b),E.fillRect(0,Z*128,A,2)},[4,3.2]),l=e(new Ye(38,30),ge({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=Vn(512,512,(E,A,b,N)=>{E.fillStyle="#c4cdca",E.fillRect(0,0,A,b);for(let Z=0;Z<8;Z++)for(let tt=-1;tt<5;tt++){let nt=92+N()*3;E.fillStyle=`hsl(165,${9+N()*4}%,${nt}%)`,E.fillRect(tt*128+(Z&1?64:0)+2,Z*64+2,124,60),E.fillStyle="rgba(255,255,255,.5)",E.fillRect(tt*128+(Z&1?64:0)+5,Z*64+5,118,3)}},[5,3]),h=ge({map:c,roughness:.22,envMapIntensity:.6}),u=ge({color:15983580,roughness:.95}),d=ge({color:16184300,roughness:.5}),f=24,g=[[],[],[],[]],M=(E,A,b,N,Z)=>{let tt=new Re;tt.position.set(A,r,b),tt.rotation.y=N,i.add(tt),g[Z].push(tt);let nt=e(new Ye(E,13),h,0,6.5,0,{p:tt,cast:!1}),Dt=e(new Ye(E,f-13),u,0,13+(f-13)/2,0,{p:tt,cast:!1});return n(E,.35,.4,d,0,13,.15,{p:tt,cast:!1}),n(E,1,.3,d,0,.5,.12,{p:tt,cast:!1}),tt},p=M(38,0,-15,0,0),m=M(30,19,0,-Math.PI/2,1),v=M(38,0,15,Math.PI,2),C=M(30,-19,0,Math.PI/2,3),S=e(new Ye(38,30),ge({color:16316144,roughness:1}),0,r+f,0,{cast:!1});S.rotation.x=Math.PI/2,t.cut=E=>{let A=(b,N)=>g[b].forEach(Z=>Z.visible=N);A(0,E.z>-14.8),A(1,E.x<18.8),A(2,E.z<14.8),A(3,E.x>-18.8),S.visible=E.y<r+f-.2};let P=Vn(256,256,(E,A,b)=>{let N=E.createLinearGradient(0,0,0,b);N.addColorStop(0,"#cfe9f6"),N.addColorStop(.7,"#f6faf6"),N.addColorStop(1,"#cfe0c4"),E.fillStyle=N,E.fillRect(0,0,A,b)});e(new Ye(13,11),new ii({map:P,color:new ae(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[E,A,b,N]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])n(b,N,.5,d,E,A,.2,{p:m,cast:!1});let w=Vn(256,256,(E,A,b)=>{let N=E.createLinearGradient(0,0,A,b);N.addColorStop(0,"#dfeceb"),N.addColorStop(.45,"#b9cfcd"),N.addColorStop(.5,"#eef6f5"),N.addColorStop(1,"#a9c2c0"),E.fillStyle=N,E.fillRect(0,0,A,b)});n(10.6,9.6,.4,ge({color:15047334,roughness:.5}),-9,14.2,.2,{p,r:.15,cast:!1}),e(new Ye(9.8,8.8),ge({map:w,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p,cast:!1});let x=ge({color:13146726,roughness:.6}),y=[15047334,7588033,15784360,16118250,10469274,13215695],D=[16118250,9424327,15775680];for(let E of[11.2,15.4]){n(15,.4,2.6,x,8.6,E,1.4,{p});let A=1.8;for(;A<15.2;)if(a()<.36&&A<13){let b=ge({color:D[a()*3|0],roughness:1});for(let N=0;N<3;N++){let Z=e(new Ue(.62,.62,2,20),b,A+.7+(N===2?.65:N*1.3),E+.82+(N===2?1.1:0),1.4,{p});Z.rotation.x=Math.PI/2}A+=2.9}else{let b=1.5+a()*1.1,N=.38+a()*.14,Z=y[a()*6|0];e(new Ue(N,N,b,18),ge({color:Z,roughness:.35}),A+N,E+.2+b/2,1.4,{p}),e(new Ue(N*.4,N*.5,.42,12),d,A+N,E+.4+b,1.4,{p}),e(new Ue(N*1.01,N*1.01,b*.45,18),d,A+N,E+.2+b*.48,1.4,{p}),A+=N*2+.35}}n(16,6.4,4.4,ge({color:9356735,roughness:.6}),8.4,3.2,2.4,{p,r:.12}),n(16.5,.45,4.8,d,8.4,6.6,2.5,{p,r:.1});for(let E=0;E<4;E++)n(3.6,5.2,.12,ge({color:10671053,roughness:.55}),2.4+E*4,3.1,4.65,{p,r:.05}),n(1,.14,.2,x,2.4+E*4,5.1,4.8,{p});let _=Vn(256,256,E=>{E.fillStyle="#fbf6ee",E.fillRect(0,0,256,256),E.fillStyle="#d8808f",E.beginPath(),E.ellipse(128,158,46,38,0,0,7),E.fill();for(let[A,b]of[[66,108],[104,74],[152,74],[190,108]])E.beginPath(),E.ellipse(A,b,19,26,(A-128)*.006,0,7),E.fill()});for(let[E,A]of[[-6,C],[6,C],[0,v]])n(5,5,.3,x,E,15.5,.15,{p:A,cast:!1}),e(new Ye(4.3,4.3),ge({map:_,roughness:.9}),E,15.5,.32,{p:A,cast:!1});let H=ge({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),V=Vn(256,256,(E,A,b)=>{E.fillStyle="#34383a",E.fillRect(0,0,A,b);for(let N=0;N<16;N++)for(let Z=0;Z<16;Z++)E.fillStyle=N+Z&1?"#3f4446":"#2c3032",E.beginPath(),E.arc(N*16+8,Z*16+8,5,0,7),E.fill()},[7,5]);n(9.7,.5,6.9,H,0,-.36,0,{r:.18}),n(9.4,.16,6.6,ge({map:V,bumpMap:V,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new Ue(.7,.85,7,24),H,0,-4.2,0),e(new Ue(3.2,3.5,.5,40),ge({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new Ue(.13,.13,8.4,14),H,-4.35,4,-2.9);{let E=e(new Ue(.11,.11,3,14),H,-2.95,8.15,-2.9);E.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let z=new Re;z.position.set(9.5,r,-3.5),z.rotation.y=-.35,i.add(z);for(let E of[2.2,5,7.6])n(4.6,.2,3.2,d,0,E,0,{p:z,r:.08});for(let E of[-2.1,2.1])for(let A of[-1.4,1.4])e(new Ue(.09,.09,7.4,10),H,E,3.9,A,{p:z});for(let E=0;E<5;E++)e(new Ue(.32,.32,1.4,16),ge({color:y[E],roughness:.35}),-1.7+E*.85,8.4,-.7,{p:z});n(1.8,.12,.5,ge({color:15047334,roughness:.5}),-.6,7.8,.8,{p:z,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let j=Vn(64,64,(E,A,b,N)=>{E.lineCap="round";for(let Z=0;Z<34;Z++){let tt=170+N()*85|0;E.strokeStyle=`rgb(${tt},${tt},${tt})`,E.lineWidth=1.5+N();let nt=16+N()*32,Dt=(N()-.5)*26;E.beginPath(),E.moveTo(6+N()*10,nt),E.quadraticCurveTo(32,nt+Dt,48+N()*12,nt+Dt*.3),E.stroke()}}),J=700,rt=new ai(new Ye(.27,.27),ge({map:j,alphaTest:.4,side:De,roughness:1}),J);rt.frustumCulled=!1,rt.receiveShadow=!0,rt.count=J;let $=Array.from({length:J},()=>null),ft=new _e,st=new Gn,pt=new Kn,Pt=new _e().makeScale(0,0,0),xt=new ae;for(let E=0;E<J;E++)rt.setMatrixAt(E,Pt),rt.setColorAt(E,xt);i.add(rt);let It=0;t.shed=(E,A,b)=>{let N=It++%J;$[N]={p:E.clone(),v:Ls(A.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,A.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},rt.setColorAt(N,xt.setRGB(b[0]*.62,b[1]*.6,b[2]*.57)),rt.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let E=0;E<J;E++)$[E]=null,rt.setMatrixAt(E,Pt);rt.instanceMatrix.needsUpdate=!0},t.litter=()=>$.reduce((E,A)=>E+(A?1:0),0),t.update=E=>{let A=!1;for(let b=0;b<J;b++){let N=$[b];if(!N||!N.on)continue;A=!0,N.v.y-=16*E,N.v.multiplyScalar(Math.exp(-2.6*E)),N.p.addScaledVector(N.v,E),N.a+=E*4,N.b+=E*3;let Z=Math.abs(N.p.x)<t.table.x&&Math.abs(N.p.z)<t.table.z&&N.p.y>-.4?.035:r+.04;N.p.y<Z&&(N.p.y=Z+b%9*.004,N.a=-Math.PI/2,N.on=!1),ft.compose(N.p,st.setFromEuler(pt.set(N.a,N.on?N.b:0,N.b)),Ls(N.s,N.s,N.s)),rt.setMatrixAt(b,ft)}A&&(rt.instanceMatrix.needsUpdate=!0)};let I={},L=()=>{let E=new Re;return E.visible=!1,i.add(E),E};{let E=L();for(let A of[1,-1]){let b=new Re,N=new Qt(new Ws(.075,1.5,4),H);N.scale.z=.4,N.position.y=-.1,N.rotation.x=Math.PI,b.add(N);let Z=new Qt(new Ue(.05,.05,.9,8),H);Z.position.set(A*.12,1,0),Z.rotation.z=-A*.25,b.add(Z);let tt=new Qt(new Xs(.24,.06,10,24),ge({color:15044512,roughness:.4}));tt.position.set(A*.34,1.62,0),b.add(tt),E.add(b),E["h"+A]=b}I.cut=E}for(let[E,A]of[["clip",5750197],["shave",15044512]]){let b=L(),N=new Qt(new Is(.62,2.1,.5,5,.2),ge({color:A,roughness:.35}));N.position.y=1.35,b.add(N);let Z=new Qt(new Is(.7,.34,.34,3,.06),H);Z.position.y=.24,b.add(Z);for(let nt=0;nt<9;nt++){let Dt=new Qt(new On(.035,.2,.1),H);Dt.position.set(-.28+nt*.07,.05,0),b.add(Dt)}let tt=new Qt(new On(.16,.4,.06),d);tt.position.set(0,1.6,.25),b.add(tt),I[E]=b}{let E=L(),A=ge({color:13146726,roughness:.5}),b=new Qt(new Is(1.1,.18,.6,4,.08),A);b.position.y=.32,E.add(b);let N=new Qt(new Xi(.12,1.3,6,12),A);N.position.set(1.2,.36,0),N.rotation.z=Math.PI/2,E.add(N);let Z=new Ue(.012,.012,.26,5);for(let tt=0;tt<9;tt++)for(let nt=0;nt<4;nt++){let Dt=new Qt(Z,H);Dt.position.set(-.44+tt*.11,.12,-.2+nt*.13),E.add(Dt)}I.grow=E}for(let E in I)I[E].traverse(A=>{A.isMesh&&(A.castShadow=!0)});return t.tools=I,t}function S0(i){let{W:t,add:e,box:n,blob:s}=M0(i),r=ci(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=I=>.26*$t((I-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=Vn(1024,512,(I,L,E,A)=>{let b=I.createLinearGradient(0,0,0,E);b.addColorStop(0,"#5f9fd0"),b.addColorStop(.32,"#9cc8e4"),b.addColorStop(.49,"#dcebf0"),b.addColorStop(1,"#dcebf0"),I.fillStyle=b,I.fillRect(0,0,L,E);for(let N=0;N<26;N++){let Z=A()*L,tt=E*(.14+A()*.28),nt=30+A()*70;for(let Dt=0;Dt<26;Dt++){let ut=Z+(A()-.5)*nt*3,Et=tt+(A()-.6)*nt*.5,U=nt*(.15+A()*.4),K=I.createRadialGradient(ut,Et,0,ut,Et,U);K.addColorStop(0,"rgba(255,255,255,.16)"),K.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=K;for(let k of[-L,0,L])I.save(),I.translate(k,0),I.fillRect(ut-U,Et-U,U*2,U*2),I.restore()}}}),o=new Qt(new nn(420,40,24),new ii({map:a,side:An,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,i.add(o),t.sky=o;let l=Vn(512,512,(I,L,E,A)=>{I.fillStyle="#808080",I.fillRect(0,0,L,E);for(let b=0;b<1500;b++){let N=A()*L,Z=A()*E,tt=12+A()*40,nt=A()<.5?255:0;I.strokeStyle=`rgba(${nt},${nt},${nt},.10)`,I.lineWidth=1+A()*3;for(let Dt of[-L,0,L])I.beginPath(),I.moveTo(N+Dt,Z),I.quadraticCurveTo(N+Dt+tt/2,Z-3-A()*4,N+Dt+tt,Z),I.stroke()}},[46,46],!0),c=e(new Ye(700,900),ge({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[I,L,E,A,b]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let N=new nn(1,40,18,0,Vo,0,Math.PI/2),Z=N.attributes.position;for(let nt=0;nt<Z.count;nt++){let Dt=Z.getX(nt),ut=Z.getZ(nt),Et=Z.getY(nt);Z.setY(nt,Et*(.55+.75*us(Dt*2.6+I,3,ut*2.6)))}N.computeVertexNormals(),e(N,ge({color:b,roughness:1,envMapIntensity:.3}),I,-17,L,{cast:!1}).scale.set(E*.55,A,E)}let h=I=>(L,E,A,b)=>{L.fillStyle=I?"#777":"#77797c",L.fillRect(0,0,E,A);for(let N=0;N<60;N++){let Z=b()*E,tt=b()*A,nt=40+b()*120,Dt=L.createRadialGradient(Z,tt,0,Z,tt,nt);Dt.addColorStop(0,b()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),Dt.addColorStop(1,"rgba(0,0,0,0)"),L.fillStyle=Dt;for(let ut of[-E,0,E])for(let Et of[-A,0,A])L.save(),L.translate(ut,Et),L.fillRect(Z-nt,tt-nt,nt*2,nt*2),L.restore()}for(let N=0;N<52e3;N++){let Z=I?b()*255|0:40+b()*150|0;L.fillStyle=`rgba(${Z},${Z},${Z+3},${I?.5:.42})`;let tt=1+b()*2.2;L.fillRect(b()*E,b()*A,tt,tt)}},u=e(new Ye(16,280),ge({map:Vn(1024,1024,h(!1),[1.6,28]),bumpMap:Vn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let d=ge({color:13214268,roughness:.9});for(let I of[-6.9,-6.5,6.9,6.5]){let L=e(new Ye(.16,280),d,I,.012,0,{cast:!1});L.rotation.x=-Math.PI/2}let f=new ii({color:2763565,transparent:!0,opacity:.5});for(let I=0;I<9;I++){let L=[],E=-6+r()*12,A=-55+I*13;for(let N=0;N<9;N++)L.push(Ls(E,.013,A)),E+=(r()-.5)*1.5,A+=r()*1.3;let b=new Qt(new rs(new Yi(L),40,.022,3),f);b.scale.y=.1,b.position.y=.012,i.add(b)}let g=Vn(256,256,(I,L,E,A)=>{I.fillStyle="#b5b3ab",I.fillRect(0,0,L,E);for(let b=0;b<9e3;b++){let N=90+A()*150|0;I.fillStyle=`rgba(${N},${N},${N-6},.16)`,I.fillRect(A()*L,A()*E,2,2)}for(let b=0;b<14;b++)I.fillStyle="rgba(60,66,52,.07)",I.fillRect(A()*L,0,6+A()*20,E)},[40,1]),M=ge({map:g,roughness:.95});n(.5,.3,280,M,7.95,.13,0),n(2,.3,280,M,-9.6,.13,0);let p=Vn(512,512,(I,L,E,A)=>{I.fillStyle="#5f7a3c",I.fillRect(0,0,L,E);for(let b=0;b<14e3;b++){let N=A()*L,Z=A()*E,tt=5+A()*12,nt=A()*7;I.strokeStyle=`hsla(${70+A()*34},${28+A()*28}%,${20+A()*32}%,.55)`,I.lineWidth=1+A(),I.beginPath(),I.moveTo(N,Z),I.lineTo(N+Math.cos(nt)*tt,Z+Math.sin(nt)*tt),I.stroke()}},[2,56]),m=ge({map:p,roughness:1,envMapIntensity:.3}),v=e(new Ye(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let C=Vn(512,256,(I,L,E,A)=>{I.fillStyle="#6d6a62",I.fillRect(0,0,L,E);for(let b=0;b<5;b++){let N=-A()*50;for(;N<L;){let Z=44+A()*56,tt=52+A()*20;I.fillStyle=`hsl(${36+A()*18},${6+A()*7}%,${tt}%)`,I.beginPath(),I.roundRect(N+2,b*51+2,Z-4,47,9),I.fill(),I.fillStyle="rgba(255,255,255,.10)",I.fillRect(N+6,b*51+5,Z-12,4),N+=Z}}for(let b=0;b<5e3;b++)I.fillStyle=`rgba(${A()<.5?"40,44,34":"230,228,215"},.10)`,I.fillRect(A()*L,A()*E,3,3)},[28,1]);n(.9,2.7,280,ge({map:C,bumpMap:C,bumpScale:3,roughness:1}),14.4,1.5,0);{let I=new Ye(80,280,40,90),L=I.attributes.position;for(let b=0;b<L.count;b++){let N=L.getX(b)+40,Z=L.getY(b);L.setZ(b,Math.pow(N,.92)*.62+(us(N*.09,1,Z*.06)-.5)*9*$t(N/10)+(us(N*.4,5,Z*.4)-.5)*1.4)}I.computeVertexNormals();let E=p.clone();E.repeat.set(12,42);let A=e(I,ge({map:E,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});A.rotation.x=-Math.PI/2}{let I=e(new Ye(26,280),m,-21,-7.6,0,{cast:!1});I.rotation.set(-Math.PI/2,-.68,0,"YXZ"),I.rotation.order="ZYX",I.rotation.set(-Math.PI/2,-.68,0)}{let L=new ai(new On(.26,2.5,.42),ge({roughness:.7}),290),E=new _e,A=new ae;for(let N=0;N<290;N++)E.makeTranslation(-10,1.5,-138+N*.95),L.setMatrixAt(N,E),L.setColorAt(N,A.setHex(N&1?2500650:15855592));L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,i.add(L);let b=ge({color:15329247,roughness:.75});n(.42,.34,280,b,-10,2.85,0),n(.34,.22,280,b,-10,.55,0)}let S=Vn(256,256,(I,L,E,A)=>{for(let b=0;b<105;b++){let N=A()*7,Z=Math.sqrt(A())*96,tt=128+Math.cos(N)*Z,nt=128+Math.sin(N)*Z;I.save(),I.translate(tt,nt),I.rotate(A()*7),I.fillStyle=`hsl(${78+A()*34},${30+A()*26}%,${20+A()*32}%)`,I.beginPath(),I.moveTo(-17,0),I.quadraticCurveTo(0,-10,17,0),I.quadraticCurveTo(0,10,-17,0),I.fill(),I.strokeStyle="rgba(225,235,180,.35)",I.lineWidth=1,I.beginPath(),I.moveTo(-15,0),I.lineTo(15,0),I.stroke(),I.restore()}}),P=[],w=[],x=(I,L,E,A)=>{let b=I>14?3+(I-14.8)*.55:.26,N=e(new Ue(.22*A,.42*A,E,10),ge({color:6968386,roughness:1}),I,b+E/2,L);N.rotation.z=(r()-.5)*.1;for(let Z=0;Z<4;Z++)P.push([I+(r()-.5)*3.4*A,b+E+(r()-.2)*2*A,L+(r()-.5)*3.4*A,2.7*A,2.1*A,2.7*A,64]);I<14&&(t.col.push({x:I,z:L,r:.5*A,h:b+E}),t.sniff.push({x:I,z:L,r:.5*A,n:"\u5927\u6A39"}),s(I,L,5*A,5*A,.5,.29))};x(11.6,-30,7,1.1),x(11.4,2.5,6.5,1),x(11.8,44,7.4,1.15);for(let I=0;I<20;I++)x(20+r()*26,-120+I*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let I=-134;I<136;I+=5.2)P.push([15.8+r()*2,3.4+r()*.8,I+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let I=-130;I<130;I+=7.5)P.push([-13.6-r()*2,-1.7,I+r()*3,2.2,1.5+r()*.6,3,30]);for(let I of[1,-1])for(let L=0;L<7;L++)P.push([-7+L*3.1,1.3,I*(66+r()*2),2.4,2.2+r(),2,40]);{let I=P.reduce((N,Z)=>N+Z[6],0),L=new ai(new Ye(2,2),ge({map:S,alphaTest:.45,side:De,roughness:.9,envMapIntensity:.35}),I),E=new mn,A=new ae,b=0;for(let[N,Z,tt,nt,Dt,ut,Et]of P)for(let U=0;U<Et;U++){let K=r()*2-1,k=r()*Vo,et=Math.sqrt(1-K*K),it=Ls(et*Math.cos(k),K,et*Math.sin(k)),gt=.72+.3*r();E.position.set(N+it.x*nt*gt,Z+it.y*Dt*gt,tt+it.z*ut*gt),E.lookAt(E.position.x+it.x+(r()-.5)*.9,E.position.y+it.y+.35+(r()-.5)*.9,E.position.z+it.z+(r()-.5)*.9),E.rotateZ(r()*7),E.scale.setScalar(.75+r()*.55),E.updateMatrix(),L.setMatrixAt(b,E.matrix);let ct=.62+.38*(K*.5+.5)+r()*.16;L.setColorAt(b++,A.setRGB(ct*(.94+r()*.14),ct,ct*.9))}L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,i.add(L)}{let I=new ze;I.setAttribute("position",new ye([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),I.setAttribute("normal",new ye([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),I.setIndex([0,1,2,1,3,2,2,3,4]);let L=7e3,E=new ai(I,ge({side:De,roughness:.9,envMapIntensity:.3}),L),A=new mn,b=new ae;for(let N=0;N<L;N++){let Z=N%7===0;A.position.set(Z?-10.75-r()*.9:8.35+r()*5.5,Z?-.15:.24,-62+r()*124),A.rotation.set(0,r()*7,(r()-.5)*.4),A.scale.set(1,.28+r()*r()*.75,1),A.updateMatrix(),E.setMatrixAt(N,A.matrix),b.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),E.setColorAt(N,b)}E.receiveShadow=!0,E.frustumCulled=!1,i.add(E)}{let I=new qi(.16,6);I.scale(1,.55,1);let L=new ai(I,ge({side:De,roughness:1}),240),E=new mn,A=new ae;for(let b=0;b<240;b++)E.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),E.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),E.scale.setScalar(.6+r()*.9),E.updateMatrix(),L.setMatrixAt(b,E.matrix),L.setColorAt(b,A.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,i.add(L)}let y=ge({color:10134438,roughness:.45,metalness:.6});for(let I of[-46,-22,16,34,52]){e(new Ue(.16,.24,17,14),y,8.9,8.6,I);let L=e(new Ue(.1,.12,3.6,10),y,7.3,17,I);L.rotation.z=Math.PI/2-.12,n(1.3,.22,.5,ge({color:15263970,roughness:.4}),5.4,17.2,I,{r:.08}),e(new Ue(.42,.46,1.5,14),y,8.9,1,I),t.col.push({x:8.9,z:I,r:.5,h:17}),t.sniff.push({x:8.9,z:I,r:.5,n:"\u71C8\u67F1"}),s(8.9,I,2.4,2.4,.6,.29)}{let I=ge({color:12069162,roughness:.45}),L=new Re;L.position.set(9,.26,-10),i.add(L),e(new Ue(.55,.62,1.9,20),I,0,.95,0,{p:L}),e(new nn(.56,20,12,0,Vo,0,Math.PI/2),I,0,1.9,0,{p:L}),e(new Ue(.75,.75,.2,20),I,0,.1,0,{p:L});for(let E of[-1,1]){let A=e(new Ue(.24,.24,.4,14),I,E*.65,1.35,0,{p:L});A.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let I=ge({color:9396024,roughness:.7}),L=ge({color:3488059,roughness:.5,metalness:.4}),E=new Re;E.position.set(11.4,.26,-19),E.rotation.y=-Math.PI/2,i.add(E);for(let A=0;A<4;A++)n(6.4,.16,.46,I,0,1.75,-.75+A*.54,{p:E,r:.04});for(let A=0;A<3;A++){let b=n(6.4,.46,.14,I,0,2.35+A*.58,-1.05-A*.12,{p:E,r:.04});b.rotation.x=-.2}for(let A of[-2.7,2.7])n(.2,1.7,.2,L,A,.85,.8,{p:E}),n(.2,3.6,.2,L,A,1.8,-1.05,{p:E}).rotation.x=-.1,n(.2,.16,2,L,A,1.62,-.1,{p:E});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let I of[1,-1])for(let L=0;L<5;L++){let E=ge({color:L&1?15789798:14246188,roughness:.6});n(3,2.4,1,E,-6.4+L*3.2,1.2,I*58.5,{r:.25})}{let I=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(E=>new zt(...E));e(new xr(I,40),new Tn({color:15044512,roughness:.3,clearcoat:.6,side:De}),4.8,.02,10);let L=e(new qi(1.24,36),new Tn({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});L.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[I,L,E]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let A=new Ki,b=r()*9;for(let Z=0;Z<=40;Z++){let tt=Z/40*Vo,nt=E*(1+.16*Math.sin(tt*3+b)+.1*Math.sin(tt*5+b*2));Z?A.lineTo(Math.cos(tt)*nt*1.25,Math.sin(tt)*nt):A.moveTo(Math.cos(tt)*nt*1.25,Math.sin(tt)*nt)}let N=e(new yr(A,24),new Tn({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),I,.016,L,{cast:!1});N.rotation.x=-Math.PI/2,t.puddles.push({x:I,z:L,r:E*1.05})}let D=ge({color:6112048,roughness:1});for(let[I,L]of[[10.9,-39],[10.6,25],[11,10]]){let E=new nn(1,26,12,0,Vo,0,Math.PI/2),A=E.attributes.position;for(let N=0;N<A.count;N++){let Z=.8+.4*us(A.getX(N)*4+I,A.getY(N)*4,A.getZ(N)*4+L);A.setXYZ(N,A.getX(N)*Z,A.getY(N)*Z,A.getZ(N)*Z)}E.computeVertexNormals();let b=e(E,D,I,.24,L);b.scale.set(1.15,.34,1.15),t.mounds.push({x:I,z:L,o:b,done:!1})}let _=(I,L,E,A,b,N={})=>{L.traverse(Z=>{Z.isMesh&&(Z.castShadow=Z.receiveShadow=!0)}),i.add(L),t.items.push({name:I,o:L,x:E,z:A,y:N.y0??b,r:b,vx:0,vz:0,vy:0,held:!1,sh:s(E,A,b*3.2,b*3.2,.7,.03),...N})},H=Vn(256,128,(I,L,E,A)=>{I.fillStyle="#d9e24a",I.fillRect(0,0,L,E);for(let b=0;b<9e3;b++){I.strokeStyle=`rgba(${A()<.5?"255,255,190":"120,130,20"},.3)`,I.beginPath();let N=A()*L,Z=A()*E;I.moveTo(N,Z),I.lineTo(N+A()*4-2,Z+A()*4-2),I.stroke()}I.strokeStyle="#fbfbf2",I.lineWidth=5,I.beginPath();for(let b=0;b<=L;b++)I.lineTo(b,E/2+Math.sin(b/L*Math.PI*4)*30);I.stroke()});_("\u6CE2\u6CE2",new Qt(new nn(.55,30,20),ge({map:H,roughness:1})),2.5,-3,.55,{roll:!0});{let I=new Re,L=ge({color:8018750,roughness:1}),E=new Qt(new rs(new Yi([Ls(-1.5,0,0),Ls(-.5,.08,.1),Ls(.5,-.02,-.05),Ls(1.5,.1,.12)]),24,.11,7),L);I.add(E);let A=new Qt(new Ue(.04,.07,.7,6),L);A.position.set(.6,.22,.2),A.rotation.set(.7,0,-.5),I.add(A),_("\u6A39\u679D",I,-5.2,-24,.3,{y0:.12})}let V=ge({color:8226708,roughness:.75}),z=new Tn({color:4942438,roughness:.4,sheen:1,sheenColor:new ae(.4,.2,.5)}),j=ge({color:10134704,roughness:.8,side:De}),J=ge({color:3883080,roughness:.8,side:De}),rt=ge({color:13068378,roughness:.7}),$=ge({color:14186794,roughness:.3}),ft=new Ki;ft.moveTo(0,.3),ft.quadraticCurveTo(.6,.42,1.25,.05),ft.quadraticCurveTo(.9,-.2,.5,-.34),ft.quadraticCurveTo(.2,-.4,0,-.36);let st=new yr(ft,10);st.rotateX(-Math.PI/2);let pt=[],Pt=(I,L,E)=>{let A=new Re,b=new Qt(new nn(.42,20,14),V);b.scale.set(.78,.82,1.35),b.position.y=.62,b.rotation.x=-.18,A.add(b);let N=new Re;N.position.set(0,.86,.42);let Z=new Qt(new Xi(.17,.26,6,12),z);Z.position.y=.1,Z.rotation.x=.25,N.add(Z);let tt=new Qt(new nn(.17,16,12),V);tt.position.set(0,.38,.08),N.add(tt);let nt=new Qt(new Ws(.045,.2,8),J);nt.rotation.x=Math.PI/2,nt.position.set(0,.36,.31),N.add(nt);for(let Et of[1,-1]){let U=new Qt(new nn(.03,8,6),$);U.position.set(Et*.14,.41,.15),N.add(U)}A.add(N);let Dt=new Qt(new On(.4,.05,.62),J);Dt.position.set(0,.55,-.72),Dt.rotation.x=.12,A.add(Dt);let ut=[];for(let Et of[1,-1]){let U=new Re;U.position.set(Et*.26,.78,.05);let K=new Qt(st,j);K.scale.x=Et,U.add(K),A.add(U),ut.push(U);let k=new Qt(new nn(.36,14,10),j);k.scale.set(.28,.62,1.25),k.position.set(Et*.29,.66,-.08),A.add(k),(ut.fold||(ut.fold=[])).push(k);let et=new Qt(new Ue(.03,.03,.34,6),rt);et.position.set(Et*.12,.17,.05),A.add(et)}A.traverse(Et=>{Et.isMesh&&(Et.castShadow=!0)}),A.scale.setScalar(.92),i.add(A),pt.push({g:A,h:N,ws:ut,f:E,x:I,z:L,y:0,a:r()*7,t:r()*3,m:0,v:Ls()})};[[1,-8],[-4,14],[2,-44]].forEach(([I,L],E)=>{for(let A=0;A<6;A++)Pt(I+(r()-.5)*5,L+(r()-.5)*5,E)}),t.scare=(I,L,E,A)=>{let b=new Set;for(let N of pt)N.m===0&&Math.hypot(N.x-I,N.z-L)<E&&b.add(N.f);if(b.size){for(let N of pt)if(b.has(N.f)&&N.m===0){N.m=1,N.t=-Math.random()*.25;let Z=Math.atan2(N.x-I,N.z-L)+(Math.random()-.5)*.9;N.v.set(Math.sin(Z)*8,8+Math.random()*3,Math.cos(Z)*8)}A&&A()}};let xt=[];for(let I=0;I<4;I++){let L=new Re,E=new Ki;E.moveTo(0,0),E.bezierCurveTo(.1,.35,.42,.38,.4,.12),E.bezierCurveTo(.38,0,.2,-.02,.24,-.12),E.bezierCurveTo(.22,-.3,.04,-.22,0,0);let A=ge({color:[15913034,16777215,15766090,9422054][I],side:De,roughness:.8}),b=new yr(E,8);b.rotateX(-Math.PI/2);let N=[1,-1].map(Z=>{let tt=new Qt(b,A);return tt.scale.x=Z,L.add(tt),tt});i.add(L),xt.push({g:L,w:N,x:10+r()*2,z:-40+I*26,p:r()*9})}let It=0;return t.update=(I,L,E,A)=>{It+=I,l.offset.set(It*.004,It*.006),o.position.set(L*.6,0,E),t.scare(L,E,A>9?6.5:A>1?3.4:2.2,t.onScare);for(let b of pt){b.t+=I;let N=b.g;if(b.m===0)b.t>1.4&&(b.t=-Math.random()*1.6,b.act=Math.random()<.55?"p":"w",b.a+=(Math.random()-.5)*2.2),b.t>0&&b.act==="w"?(b.x+=Math.sin(b.a)*I*1.1,b.z+=Math.cos(b.a)*I*1.1,b.x=$t(b.x,-7.5,6.5),b.h.position.z=.42+.07*Math.sin(b.t*18),b.h.rotation.x=0):b.h.rotation.x=b.act==="p"&&b.t>0?Math.max(0,Math.sin(b.t*9))*1.5:0,b.y=0,N.rotation.set(0,b.a,0);else if(b.m===1&&b.t>0){if(b.x+=b.v.x*I,b.z+=b.v.z*I,b.y+=b.v.y*I,b.v.y=Math.max(b.v.y-3*I,1.5),b.a=Math.atan2(b.v.x,b.v.z),N.rotation.set(-.35,b.a,0),b.t>5){if(b.m=2,b.t=0,pt.find(nt=>nt.f===b.f)===b){let nt;do nt=-48+Math.random()*96;while(Math.abs(nt-E)<22);b.lead=[(Math.random()-.5)*8,nt]}let tt=pt.find(nt=>nt.f===b.f).lead||[0,E>0?-30:30];b.tx=$t(tt[0]+(Math.random()-.5)*5,-7,6),b.tz=tt[1]+(Math.random()-.5)*5,b.x=b.tx-14,b.z=b.tz-10,b.y=16}}else if(b.m===2){let tt=$t(b.t/2.6);b.x=Ft(b.tx-14,b.tx,tt),b.z=Ft(b.tz-10,b.tz,tt),b.y=16*(1-tt)*(1-tt),N.rotation.set(.1-.3*tt,Math.atan2(14,10),0),tt>=1&&(b.m=0,b.t=0,b.a=Math.atan2(14,10))}let Z=b.m>0&&(b.m!==1||b.t>0);b.ws.forEach((tt,nt)=>{tt.visible=Z,tt.rotation.z=(nt?-1:1)*Math.sin(It*(b.m===1?34:24)+b.x)*1.05}),b.ws.fold.forEach(tt=>tt.visible=!Z),N.position.set(b.x,b.y+(b.y<.3?t.groundAt(b.x):0),b.z)}for(let b of xt){let N=It*.5+b.p;b.g.position.set(b.x+Math.sin(N*1.3)*3,1.9+Math.sin(N*2.7)*.7+Math.sin(It*9+b.p)*.12,b.z+Math.sin(N*.8)*7),b.g.rotation.y=N*1.3,b.w.forEach((Z,tt)=>Z.rotation.z=(tt?-1:1)*(.25+Math.abs(Math.sin(It*11+b.p))*1.1))}},t}var Ls,Vo,Vn,ge,b0=Zn(()=>{hs();qf();Ps();Ls=(i=0,t=0,e=0)=>new X(i,t,e),Vo=Math.PI*2,Vn=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t,ci(i*3+t+7));let a=new wi(r);return a.colorSpace=s?gi:yn,a.anisotropy=8,n&&(a.wrapS=a.wrapT=Ei,a.repeat.set(n[0],n[1])),a},ge=i=>new un(i)});var Th,E0=Zn(()=>{Th=["gIB/fn19fHx8e3t7e3p6fH5+fn5/f355dHJzc3FwcHN2eXuFkJicnZ2foaCem5eUkIh5b2lmY2NjZWZnaW1zeHyFjZCPi4V8dGxkX19gYWBgYmZrdomUnaGioqKioaCfn5+fnZqUioB/g4iMjIiIiYN5dnh/hHZnYFxXVFRXXWdqY15fYWRkY2RmaWhnbY6krrO2t7e2tLGuq6afjWlbVlVXW15hZWtucXl/hYN6a2JcVVJPTElJS01TW2Z9maWpq66xtLWzraWel46JiZWgpKOgn52goJ2XlpSBbF5WVFtiY2FXT0tJR0hLUFdibHiZqbG2ury9vLixppuPhn1mXFVSUFJVV15nd42Xm5qenZqSg21gV1BNTU5PUVdifZqjp6usra6srKqpqKioqKiin5iTi3ZnW1VPT1JYYWRiXFtaWVhYXWNpbXGKmqWtsbS0s66oop2amJOAbmJZVlRTU1VWWVpaXWFwiJWZlIptYlxdYGFgXl5jcYiZpayzt7i4t7W0sa6popl8Z11aXWuNmpqGaV1ZVlVWV1lYVVJWYoWiqaysq6WXgWxwgo6Ib2JaWlxjbHqKg3JmYmVvf392al9XUU1KSkxOU1dcaYylsLe6ubi1s6+sp6KekY2OmqSqq6ahmo55b3J9kpeTjI2UnKaqq6mggWFaV1ZXVlRRT0xLTE1QU1VVVlRTVFliZm5mXFdSUlNYXGJweZOhqa6ytbe4t7WxrqupqKuxtri4s66ppaCck46KfGlhZn+gq62rpZ2LZlhQTExKSEVEQ0VJTVVgaG1rZmFhYV1bVU9NT09SWWFzkJqeo6eqqqypo5+UjpOhrK+uqJ2WmJuhqq+ys7Gtr7a8v8DAu7SpgmRZWVdRTUZERERITlRXXF1XVlRSVVdYVVJQTE5PUVdeaGdlZGFocX+Jk5qan6KmrrW6u7q3sq6rqKeop6CcnqGmrrW5u7m1rqeYe2peVk9IQ0BBQkNEQ0JER0pOVV5qfo2KhndoYFtWVFVWWWOAoK64vsHCvratpJV9c2xwfo+ZqLbAx8rKyMXBua6ei2tYSj85NjU3Oj5DSEtKSk1WZYCGaVtVUEtJSEdHR0ZFRUdLU153nquzuLy/w8fIyMfFwsLCwcC+uKyWbGJphJGSlpKPmqizuLu5sqFoUUdEQT89Ojc0NTc6PkFER0pLTVFXWlxZUEtMT1JUVVllj6extbi9wMDCxcfJycS5sKyoqKyur7O0sre/xsrNzMjEvrKghGFRRjw1MC4vMTQ4Ojs6Oz9ETFJTUUtEPz07Ozs5NjY5PUFKXZu0v8TGyc3Q0tPT0tHPzMnIysrJxrytpqSbmaKnqKWYjaa2vb+9taeDVEU+OjY0MS4sLCwtLzE0Oj9AQEJFS1BOSUdCPTo5OT1DSE5fmrK/xsrO09fY19bU0tDNy8rKxrZ0Vldhe5WfrLSysLfAxcfEuqdlSDw3MzAuLCknJykrLjI4QEhMT1VmjZWFZFNJQj08QEdNVGmhs73Dyc7S1NXU0tDOzMzMzMzJv6iIiJWmr66tsK6kqrjCx8e+qGtMPjo4NDEvKygoKywvNDk/RUdGSlBTVlZRSUE8OTc4O0BDSFSGp7K6wsnO0M/OzMvJycjIyce7m2Vtj6Gssbe8vr7ByM7R0c3FvLKDT0dBOzYwLCstLzM6Q0hMUVFVZHdxY1NEOTMwMTM1Nzk+RlFhpbzGy87Pzs3LysrLycfEu6ynppKLqrnBx8rM0NTV09LRzci7a0I4Mi0qKSorKywuMjU3O0FDQT88OTUzMS8tKysrLC0wNT1HY66/yM3Oz8/Pzs3Nzc3Jv7azsrW9xczS1tfa3N3d3t3Z1c2+h0Y4MS8tLCwsLTA0OD5FSUdDPTg1Mi8tKignJicoKy4yNjpDXqm4wMfKyMbIzM3OzMW5tK+dnrjFzdTY2dze39/f3tnUzLROPDMvLy4tLi8vMTY7P0RGRUA5Mi4sKignJiYmJicpKzA3P0iHtLi8wcHDys7Q0MzBt7iytMXP09fb3d7h4+Tk4+Dd18y5a0Y7NzUzMC8vMDM4PUFEQzs0MC0pKCclJCMjIyQkJiovNUFbeJqusrW/xsnMy7+uqZ2VuMnQ1tze3+Hj5OXk4t/a0LprQjQwMC0rKywsLjM4P0RCPTcwLCknJSQjIiIjIyUoLTNDYZqzvby9xsnIzMzBt7q0sMPO09ng4uPm5+fn5+Xi3dTEoUY1Ly0sKywtLzAzNzs7OjcwKicmIyIiIiEhISIkKCwzPURQc3eQt8HAxsm7j56nnbfL0tjd4OHj5efn5+Xi3dTDoEk4NDMwLS4vLzM5PT9CQTkyLiwqKSopJyYmJSYqLTA0PUZISmKnr7nFwZdemXpqvc3Q19/g4OTn5+fo5eHc1MShUUA6NzQyMS8vNDg4Ojw3MjAuLCwsKyknJyYmJiouMTU7Oz5Rna+9w7WTlV9HXrrCytfc3eDk5ufo6ebi3tXCl1E+NzQwLCsrKistMDI0Mi4sLCwsKyooJyYkJCUoKy0xNjg/W628x8m9qa2vrcDN09ng4uLm6enq6+nl4dvPvJ1OPjo1MC0qKSkqLC8wLy0qKSkpKCgoJyUkJCUmKSsuMDM9TFiqw72IfKeesMbO1N3j5Obp6uvr6+nm4trPvnZFOTMxLyonJycoKiwsKiglJCQjIiMhICEhISMnKiwuMjc/RlyurGBbcl+Xw87U3uTm5+rs7O3t7Onm4drNu6xqSERDOTIyMjA0ODQtKickIiEhHx4eHh4eICEiJScnKTA3QVZURElcWmi2xs/Z4OPm6uzs7u7t6+jk39jOwq5eSEE6NTY7PT49NzEvLCgmJiMgHx4dHB0eHh8hISEkKCsyNjIuMTY7SZ6+z9rg5Ofq6+zt7Oro5uHZ08q4h19SRkRHSU1bWkhAPDUvLComJCQjIiQlJSUnJyUmKSkrMDAqKjAzOFK1xtTf4+Xo6+zs7Ovn5ODYzLybTkA/QkNEUGlnZmhNPTo4MCooJyUlJyYkJSclIiMlJCUpKCUlKSwvOmK4y9fe4eTo6urq6ujk4d3UycGxUkJBOjY6Qkl4t7OamVg4MDEuJiAbFRIRERERFRshMJ/O2uTq7Ozt7enk4NrTzs7NzM3Ozc3R1tzf39vPeC0hHBcUFBQVFxsgKT+7zM7R0sulPjEsLTQ/R02WvsjQ3OXo6OXeyk00KiMfISEhJjFBs9Xf4ODg28+8TS0lJyorMkFKXbzN1d/m5+LXriwfHRsYFxkbHSU2ntLg5ubk4NnJaDElIiMoMTtDU7TM2OLp6+jhyzYiHxwaGBkaHSIvXc/g5ujn4tzSuEArJCMnMDg6RIvD1+Pp6+rl0zskHxwYFxcXGB4mOsTd5ebl49vOrjcmISAiJiwyNUi91+Tr7u3p3bUyJiEeGhkZHCAoQs3f5unp5d/VujgmIB0cISUmKzVOxd7o6uro22MtJR0ZGBcVFx0iL7zd5Ofq5+HbzE8vJyIgJS8wM1PB1OPr7u7s5cw5KyMcGBcWFhohK5TX4ubn5uHZzE4sJCAdHyQoKTBNxNvn7O3r5M8+KCEbFxUVFRgeKVbV4+jp6ebh1r07KSMgICUqLDNTwtnn7e7t6txbLCUdFxUVFBUbIzbK4Obo6efh2cc7JiEeGx4kJic3sM3f6+7t6+K8LSUgGBUUExQYHyqm3OXo6ejl3tOnLiQhHiAlKS01j87c6O7v7unXQygkHhcUFBQWGyQ80ePn6Onn4djEPSUiIR8jKysvRr/V4evv7uzkuSokIhoVFBQUGCAqfN3n6Onq5t7VtTEiISEgKDAqMnPH1+Ps7+3p3D0iIBwWExMSExceKbLf5ufo6OPb0GIqICEhISozLDexzdvn7/Hu6t09JCMeGBQUExMXHyzB4ujp6unk3dOMKyEhIiEpMiw3ts7d6fDx7urcNyIgGxYTEhERFh4rxOPp6erp49vRViceHR4eJzYuOsLU4Orw8u7s3jIgIBoVExIQERceKcjl6enq6ePe1lQoIBwdHik3MD/B0N/p7/Hv7N00IB4ZFRIPDxATGSOj3+fo6Ojk4NaOLyAcHyAmNjQ+vNLf5+/z8u7klickHxkTEREQEhkiXt7n5+jq5+HbwDUiHR8eIzIuM6TK2eTt8/Lu5bYtJSAaExAQEBEVH0/b5ujo6unm38tJJh4hHyAsLzFJvdfi7PPz7+fGKyMgGhIPDg0OEhoy0+Tn5+jo5eDOQyYdHh0dJikuSLjU4e309PDr0zInJBwTERAODhMbO9jn6urr6ufk118qIB4cHiUkKlPD1ODt9PTx69EvJyMaEg8PDg0QGDjX5+rp6+vp5NRVKx8dGxshIyY+xdjh7fX08ezULykmGREQDw0NEBc02Ojq6evs6ubVTSofHRwaHiElNbTV4e319PHr0DArJRgREA4MDA8XMtjo6efr7Onm1lAsIB0dHR4gJTi51uPv9fXx6sgzMSYaEg8ODQwPGUfe6urn6+3q5dJILSEeHRsgJCY4w9rl8Pb08eixKiwiFxEODAsMDxld4uvq6Ovs6uXMMygfHBwbHyQrS8jb6fP29PDlUyorHRURDQsLCw8dxObs7Ors7erkyTQmHBscGyAlK5PT3en09/Xw4TUmKxsSDgwLCgsPH9Pp7Ovr7u7r47YtJxwaHRwgJi6e1uLs9Pj17t0xJCkcEg0LCgoLECLY6+zq6u3u7OSuKCUdGh0eICMvvNXh7vX39e7VLSooGRINCgoKChEq3Ovs6ujt7+vhvyofGxwdHSIlLLfW4e/2+PTt1CcoNBsQDQsJCQsQJ+Ds6unp7fDt4JgrIRscGxojKCms2N/t9/n17dQpJS8eEg0JCAkKDyXe7Ovp6ezw8Oa4JyIfHR4dHyMvttHd7PX59u7aNiInIhUMCQkICA4j2Orr7Orr8PDq0DIkHhwdHiMlKYvT3Onz+Pfx4j0hJyAVDwsIBwkMFbrp6unq6+/x7NlQLyEdIB4gKzVFxNzn8Pb28erJISAiFg8NCQcICxAv4ejq7Orr8PDju0wpHB4fHyo/S7fY4er1+PTu4TIbIiARDAwIBgkOFqjp6ubr7ezw79dQRCQbISAdMLywyd/j7ff48+vQIxofGA8MCgYHCQ4h1+nr6+rp7/Pq01IpISIhHB4wscvV2+Tx9/jx5ccjGB0VDAsJBgYKDyTi7enr7evv8unGOSkiIx8YIFzAzN3i5vL59/DmvB0WFhENCgcFBwoRN+Xt7u7t7fHy5GI1KR4gHhcjwcrJ4+rr9Pn17uq+FBEXEAkJBwQGDRc35PDw7+3u8vHhUSwhGhwcGiWbydfm6+71+Pbx6VwUEhYRCgcFBAYLFj3i7/Hu7fDy8ee8KiEbGBkbIkTI2eft7vT49/LsxhYRFhEJBwYEBQoSLt7t8O/u7/Px6c0sIB4ZFhgbLtTg4+7y8vf69OjgNw4OEgoFBgUEBxAf0uvt8PPx8PTv0TwyHxYWFhglxN/j6fH09fj48uS9GAsODgcEBAQFCxQq5PDv8fPw8fTrwjooGhgXFB6O19/o7vL19/n27Ng7EQkNDAUDBAQGDx9l6PLy8vLx8/LkkTEgFxcXFiG44Ojq7/X3+Pj159A6DgcLCgQDBAMEEi+q6fTy8fTz8vHmWighGBUXGiKt4ens8vb19vn26NlSDwYKCwUDAwMFDhxm5e7w8/Pw8vLlwmQpGx0dGSKu3ejs7/P08/X069eKFggJDQkFBQUGDBo02evu7+/s7fDr1EksIR4eHydR1eft7vH08/Hz8OTMJg4ICwsIBQUGCREfrOPr7e7s6u/w5sQ6Jx8jJiMrr9zp7u7w9PPw7+/ieSAOBwoLBgQGBwgTMaTe7u/u8fHu7ufBNzEjHiIfIaTi6Orv8fLy8vLu33AgDwgICQcFBQYJECC34erv8/Lv7+/o1qkvIB4fIChN1efs7O/08vDz8eBoKRIJCgoGBQUGBw0bSdvo7fDx8PLx6tvENiMiHxskUcfd6u7w8/Px8vPq104VCAkLCAQEBQUJEy3M5O7y8/Lx8vHozkksHhodIipZ2ebr7vL09PLw7+WwIBAKCAgHBQQFBw0bO9Pp7/Dy8vDu7eO+QTMkHyEnPM7j6u3v8fPy8PDr0zUeDwcHCQgFBAYJEB490+jv8PDw7+/t5LcvNTopJC08vePt7e3x8/Hu7erdQBoOBwYKCQQEBwgKGpHM5PHx7vHx7e7qyjQ6LiMpLS3H5+vt8vHy9PLs7OdSGRAIBQgJBQMFBgkVMsrm7u7x9PLu7+zaXjkxKiYmNMHe6e/y8vPz8e/t5sQgEQoGBQYHBQQGCQwYrdzm7/Lw8PDu7OjYXj41KzFIpdTn7vDx8vPz7+rn3kYcEAgEBggGBAQHCg4aZN/p7fDw8PDv7efYr1VPOzqTxdTl7vHy8/Lv7erk3agdEAkFBQgIBAQHCAsaUM7k7u/v8O/t7enZu6tPPE+qxNvn7fDy8/Ly7+fi3r0kEwoFBQcHBQQGCQsSKr7c6e/v7/Du6unl17NaaKGrutLi6u/z8/Hw8e/n3th/HhAJBQUHBwQEBgkMEyjC3+nt7/Lx7evr59m8ZEtLZLfT4ujs8vTy7/Du5+HbSRgQCgUEBgYDBAcJChMqvuPu7+/09O7p7Oraw5c6PLLI0ODp7fH08u7v7uTY2bgbDgoGBAYHBQQHCwwQI8Pd6vDw8PLx7ezr4s/KyKijxczW4+ru7+3o6Ori2NnHJBUPCAUHCQYEBgkKDRkqquPu7u7x8vDu7uzk3NXHwc/U0drm6uvs6+Xj5uHQxbgpFA0IBgcIBgUGCg0PFyq84u3v7vDy8O7v7ufd2dfOzdba4Obp6ero4+Hh1ratmyYTDAgGCQsHBAYLDhEaKYzh6+vt8fHt7e/u6OHY0tng3dnh6Onn6eni29rLQDlAJRUPCQcIDQsFBQsSFBolOtLn6urt8O7r6+3t593c4ePh3+Hm6urm4+HZyLNAKSkoGhELCAgMDwoGCA8WGB0uvN/o6Oju8O3q7O/s5uDh5OXk4uPn6efk4NrKl0QuIiIgFw8KCAgNDgkHChIZGyI5zeTq5+nv8Ovq7+7q5uLh5ujj3+Xq6Ofm39HDpzwpISAgFg0JCAgNDgkHChMaGyE90+Tn5Obu7+rq7ezp5+Lf5url4Ofr6ufn4dfPvT0oIB8hGA0JCAgMEAsGCRMbGx4yx93k4+Xr7uvp6+7s5uDj6uvm4ubr7erl4dzTu0IqHx4iGQ4KCQgKEA0HCBEZGR4ug9Xj5OTq7+zo6+/t6OPk6uvn4+bs7enm5N/TuTwpIyAfGRALCQgKEA8ICA4XGhwkPdDi4+Lo7u3q6+7u6uPj6uvo5OXp6+ro5N/YwTwuKB8cHRUMCQgJDQ8JBwsVGhofMcXg5eTn7e7r6+7u6uXk6Orp5uXo7O3p5uPczGE1KSEeHhYNCQgICw8LCAoSGRodKq7b5OTk6ezr6uvr6ubi5Onq6Obp7O3r6ebf1cJILyUgHhkRDAkICQ4OCQgNFRkbIznK4OTh5Orr6enr6+jj4ufq6uno6u3t6ufh2MqVNSchIB0TDQoJCQ0PCggMExcYHzK62+Lh4+rt6ujq6+rm4uTo6uro6Ovs6+nj2suOOSwjICAYDgoJCQsPDAgJERgYGymm2eTk4+jt7evp6uro4+Hl6enn6Ovr6urn3s22UTYqJCEZEAwKCAkODgkIDhUXHCg/zuTm4+fs7Orq6eno497i5+fm6Ovr6uno49rJaD8zKSQcEQwKCQgMDgkHDBQWGCVNyt/l5Oft7ejn6uzp4drh6Ojk5ert7Oro5N/Tp0A0KSIdFA4LCAgLDgsIChEXHCU3v9/m5Ofs7Ojp6ejo5t7c5ujj4+rt6+no5t/TpzwyKyMcFA4LCggKDg0JChAWGyc7ptrm5uXq7Orq7Orn5uHe4+fk4efr6+nn5eDVskM4LCMgGRENCggJDQ8KCQ0VGyM1ZtHk6Ofq7evp6+vp5+Ha3+bl3N/o6ujm5N7TxJo+LCUhHBUPCwkJDQ8MCQwTGiEuVs7h5+fq7ezp6evq59/X2uLj397j5+jo5eLdzZ9TOSUfIBsRDAoICg8PCgoQGx8lP8Tb5ejp7O3r6uvq6OXd2ODm493j6Ojo6OTf3dJQMCofGBsbEQoICAkNDwsJDhkiKTdg0+ju6+nr7e3v7uni4eHi5OPg4eTm5uXf1tXRTyYiIBgVGBcPCgkICg0PDAsRHi0yQMvm7/Du7/Pz8vLx7Ojo5+Lj5uHZ3+Xf0MrNvTojGxkYFRISEQ0LCQgJDQ8NDhYgJTjM4env8fHy9PTy8e/r6efk4+Ti3Nzg4NjLtkAoIR0XEREVFA4KCAkLDg4LDRYjKS9l2erv8PDy8/Py8vHu7Ojm6evm3uDk49/WvWxLLBwYFBARFRMNCggHCxIPCg4cKS9cy9vq8fDu8fPy8PDv7erm5err4dTa4dzKkD8yJx0XEw8NERUSDgsJCRAYEQsRJTc0VM/i7PDv8PP08vLy8O/u6eXr7OLS2NvOoUIvJyEYFBQRDA0UFxEPDQsNGB0TEB1BZqvS4ejt8PHy8vLz8/Hw7+zl5enjz8LLvDspIh8cFxMRERAPERQTEhEODhMdHBYaL4C60N7l6u7x8fLz8/Ly8vDt6ejo5dzQyr5LMSkiGhcWEhAQEA4OEhUTEhUVFBgiJiYzXr3U4OPl6+/v7/Hx8PHx7uzs6eHa29OtRzwuJSEcFxUUEhERExMTEhIUGR4iISAjMUtaer/R2uLl5ebr7u7u7+/u7u3r6OTf2tjRrD88MyQcGxkVFRYUERMWFhUXGxsbICgvNEBLRlS/z83K0tvf4OHh5Ons6+jo7Ovo5uXi3tvUvE9HOCYeHhsXFRcXFBITFhgaGxsfIyMjLEqeiYGZjqzH0M/S2drZ4Ofo5unt7uzr6uno6OTb1tXJbkI3KiIgHRkYGBYTExQVFhcbHx4cHyYqLTlaYlWRrqu90NTPzdjg4+Pk5+np6enp6Ono493c29G7dUQzKyUfGxoYFxgYFRUZHBsaHSAjKzEsKjVITF25xcHDzdLT1tve3+Dh4uXp6ujm5+rp5+Xj3trUxXxHOSsiHhwZGBcXFhUUExUXGBkdISIjJikuO1FYXKTD0NLJwNDe4NvX2+Dl5+Xj5+vr5uPk5OTi3NDFv4w3KyUhISIeFxYYGhkbHR0cHiAhJTE2MDVMVUZRkqG8z9DH0NvXw8rd39fX4OLe2djb4OLe1tTa2MRxobNSMSkqKSQfHiEjIyAcHCMrJiEjKzAzNjIvSMGuOD/F087My8PI2N3Xz9PX19XT1Nzg29Pa4+HTzNTX08y6WktHMSMiKCslIB4dHR8hJCcmJCYqJyMnNEFGT0MxNLDOwZ7I2trMvc3c4NvR0tve2tba3t3Y1djb1ca9w7xWOzY0MjAqJCMiHh0jLCghISQlKjg5LjBDRz1ty8qrrcvR0NPX1tbY08nM19rV0dLU0tHR0tHNyMjEajk+X0QsJiglIicvLSMfICUtNjkzLzA0OT5GU1VMWauwocDV1sKbx9bW1NbW0MjDv8fU1sq3vMTCxMnDqWxqYGJtTz4+PzQtMj08My4rLTc9NDJFaz4vMkulpVRBS5yXV6vLzb26yczDvcbQ1tbOvr7IysbHycO4usTFqklPtb1bPUZPOC4xNTM2PTYsKSorMDs7MDE6OTE1SH2geUI9qMy+RlbIz8jIzMfDyMvO1dnQq5/Hz8i/wcjJwre4vqZHWMfObiwsVsBlLScyRD0wLzc8NCsoMEdMPD95kkVFrcS8dEhFc8PLwZVSWLHKz8vGx8W+vL/Cy9PQuW2pubKzup1DRajBvHA5MEC+xl40NUNQRjo3PUdBNzc/QTs7R2uKTjkzOEqSr61tRkNlvse6fKXGy8Czv8bCvcHGyMi6XV3Bz8q2Y0RCmcfGoEhDRUdGQD9IU1BVdV5COjg3Qqy+ZTg3QkdNWE9HYLKuamNyV1arva9to729rK/Dx7JYp8vQwGBZs8TAo26rt55WcayiXFBPUl5gTUtymVNIUk9BRF1fTFRmST5Pp5xPRk+ZuLFRRGGljZW2s19LV2yYtryqY3abYUtRn7euW1KpuoxEULG6q2pLSqvGukY+frq6vL+nQjtcvcK0XUM/S6G1plpQU05Rl7e1mmFUTFOfuLabUkpXimNQlcHAXz9Hc6KimYGRomVDRJy9s2ZTWoGhk1lZm6JhW6Oyo2JaaKGwpm6Ss69ZSFehrqmTZGWGkZOXa1FaqqpSRm+wn2F9nW5UUVJXiKSNZY2dZFNwrrKqo41dXpGTWleesptQSVF1r7qygFdOSVWvvKlcYpGEdo9yWWSira+uckVHoLisgG1cUmOelnafq5ZdYo6MZmCEpqRkU2+pomNZZoaVlnVojqB4WGSfoXhmbnV5g3hlYGh5i454ZnOgpYJcZ5iTZmeWo5+ZgGBgk6SalaObXFiYq3hLSmGmrp5YTFJtlY1nW2egq5tlZZCcl5efpaedY1RrqqtyVVdhfaOomHRxX1BUj6SUcWZaWo2nnX2GjHaDnZ+Sh395iJCBh6KmjWFcYICrr3lRWWpaVXafj2pmaJGro1lSnLSpb2d8j5N6YGihqp2EeGRWVWSYqKNuWmJuZGWCiHWUqaaFYltch6ytj2d2dF5egZaPj5F4aneBamydqaGMemtiao6NdIKXhF5YYnmQlZSXnJVsYXGUj21gYXWWiF9dg52am6CUbnCFc2iAnqSno39cYISTkJiZeF1XXG6MiXBnYVpYXmmGnqKZk5uZgo2ho5yfnWxXXHSSoKqrqKikiGZudV1PSkdHT2F5ipGLhZmilnaPop6LkaCmp6KMbpCoq6OaiWRaYXd3Y1pYWFlcXVxjgpJ+dZOgn5mPcmyUpJpxc5KPcm11jqCkk3GCkGdWXImhoZFqY3CFgYmWjm5tfnJmb4qIgJCYkYV2ZV5njJF6c4KDdXaJlJmdm5GGg3x6kJ2UbWd4hXNxhIqAe3puZmdudHZzbW15hXt1f42OiIKEj5eXkpOUjXlycG51iYp1b3qJiISAf4aMhXBnZ218jI6Lj457bGtwd4eTlZGNgnJwe4WGiYRwbYGMenOIkYd3eYCIj4x6doaLfnV3ent8eHmHj4V1eYB3cnqHh4SCe3d8goCCiId9e4B+fIeOiX9/hYV/e3h3eXp4eH2CgoOFgXl6hYqGfHZ1eX9/e3yBg4WGf3d8i4t+eoSGgoGDfHl/hH97e3t4d3h8hIiEfYGIhoGBhIOAf3t4eoCDgHx7f4J+eXyGiIF8f4ODgH5+gYJ+e32Bfnt7fH+DhoSBgYJ/fH2AgIB/fXx/gX59f4F/foGDgX5/gIGBgYGBgH9/f39+foCAfn6BgoB+f3+AgYB+fX+AgICBf36AgYCAgH9+f4GAgICAf39/f39/gIB/f39/f4CAf4CAf3+AgICAgH9/f4CAgICAf39/f39/f4CAgH9/f4CAgH9/gH9/f39/f4A=","f4CBgoSGhoaFg4KAfnx8fHx9gYaLj5KUlJSTkY6KhXx3dHFwcXJ0d3h+hIWDfXdzcXFycHFydnd4d3x+hX95b2plYV5bW11iaXuUoKmvs7a2t7azrqWSaFpSTEpIR0dJTVRgg5ylqq6wrqqghmRXUEtIRUNDRUpRXnWVoaqwtLW2tbKvq6eioJ+anqSrr7GzsrCvr6uimIpoWlNQTU1QVVdca46boKSioJyae2FUTEZCQEA/QkVLVnaqt7/DxcfGxL+4rJdkU0pGREVHSUxSXoOhrK+vq6aZdFxQSEI/Pj5AQ0pSX3ihsLa6u7q3tbKupp2LdGx3k6Orsra4ury8vLu5trGropSCdGhdVlRWW1tZUElEQj87ODY1Njk+RVKCrrzDx8rLysjDvK+PVEY/Ojg4Oj5FTmObrre9vr25s6mRXUxEPz08PD1BSFNsm6qzuby9vLq2sa+tqqempqqwtbi6vb/AwMC+u7i2rppnVk1JRUI/PDw8PT09PT5ARExaeqO0vcLGyMjGwr2ynF1KQTw6Ojs+RVFspLS7vsC/u7Olc1JGPzw5ODg5PEJJWY2rt77CxMXFw764s66onZGRnKewtrm7v8LCwL24sKODXk9GPzs5ODc2NTc5PkRMWo2qt73Avry2rI9bS0I9PD1AQ0pZi6q1vL6/vr26tKZ7WE5KSUhGRUdMUFVeaoecqK2yt7q8u7u7vL2+vb29vby8uri0rqOXeFlIPzo3NTMxMTI2O0RSlLbCx8rLysfCu6pjST85NjU2ODtDUYauur/Cw8K/uKh2VUg/OTY1Njg7QElcnrK8w8nMzc3MysbCvLOsq6yqpJuXlotwZF1ZWFhYXnCYpa60ubm0p3JQQjo2MzIyMzU5PkRLV4ytt7q6uLe2tK6fd2ZdUUZCQkhSaI6ZpK2xsbCxsbGytbq+wsXKztDR0c/MyMKzckg8NjMwLy4vMTM3O0JOXGFlanJzaFpUUk9IQT4+P0RMX52zur6/wL+/urSvsbO0t7zBxsvNzcvHwLR6Sz85NjU2ODk6PEJIVmJnbI+epqCCZF9WS0I+PDw/Rk5el6exuby7ura0tLi7vsDFyc3OzczLycO6qWJMQjkzMDAxMzU5QE9hf56nmXJUQjgzMC4tLzI3PUNKXJqxusLFyMzQ0tTX2dra2tnX1M/GvaxiRz85OTs8PT9ETFBTU09IRDszLywpKCcnKCotMDQ4P0hOU2amusPJz9PX29zd3t7c2tbQx7ydVk5WWWGHo6+5uK+keU5DOC8qJyUjIiMlKCosLCwuMDI2PEiYvMjP1dre3+Dg397b1tDHvru7t7a5wcXFxcXBurBkQDUvKSUiICAiIyQkJCQlJigqLjZEZbLCzdTa3d7e393a1Mu/ur2/wMLGy87R09HQzcW0g0Y3MColJCMkJicnJygoKCkrMDdIgrLBy9HV2Nrc3drVzsG2s7Wxq7C9xMjLy8jGv6hTPzUvKSUiIiMlJSYoKSorKywvND9SpL3K09ja3eDh39zXz8vMycbFx8vQ0tPU1NDHuIpFODEqJSQkJCQlJicoJyUmKSorLzM+lsHL0NXa3t3Z1M3FwbR6Z5muvcTIzdHSz8i8pFY/MiwpKCgoKS0xMjIwLS4xMzU8TarFz9fd4eTl4+He187IuGBZa2CAtsTIy8zKwatQOS8oJCEfHh4fIiMiIyUjIyUmKC01QojA0Nje4uPi4d7VzszAqK+3t7/M0tXX2dnW0MayYUAyLCkoJicpKigpKignJygqLzZJq8XQ19zf397d18m7s3RSV3CVtMXP09XW1NHKuFg/NiwoJiYmJywtKyssKigpKy4zP2a8zdXa3+Hf3drSxLujSUFFTmi0xcrQ1NXQxrZbPDAoJCEiIyMkJScnKSclJygsLzdKscvV3OHk5eXk39fPyKpYcZSfuMjP0tbZ18/Gp0Y2LSUjIyIiJSYlJSYlIyIkJCUrNEWwydXd4uPk5eTd19THrbG1r7jN09TY2trX08yyW0MzLSwpJystKikqKCMjIiEjJiw0SrPK1t3g4ODd1cjCpUZFTERGrbu+yc/OycaqUUA2LigpJiUnLCwqLSolIyMjJCouOozJ093j5ufo5+Hb1c25ZnBhhKbDysvT1tbRycCXPjIvJyMlKCUnKionJSUjISElKC9ErM7a4eXp6ujn5d7TzLdHPkA/PG62tb/PzsfDvmk9NzEmIiEhICEiIyMiIB8fHh0hJys8wdTa4ujq6uzs6ebi2cSiWjxCV3WfvcXFxszNx8GvT0EyLCUiHxwdHRwcHx4bGxwdHCAmLkC50drg5urr7ezr6ufj3NPIwbWzt7/AwMnKycrMx7KFRzktJyIfHBoYGBgYGh0bGRscHB4mLka91t3i6Ozu7+/v7uzo4dfPx7WttLC0vb25vcLBtaZHNCslIBsZGBcVFhYXGRwbGRoaGx0jKjqp0N3j6O3v8PHy8O/s59/VzsO6vL7AwsXAwsS/v7NONiolHRoYFhQVFRMUFxkVFRcWFRkgIiyh0Nri6u7w8fPz8fDt6N/Y0srBx8nJzM7OzczMy8FSOCwjHRoYFBMTExITFRYWFRUWFxsgJz3F2eLp7fDz9PT08/Hs5uDXzMzMzM3R19XT2NnUzspxLCYiGBQUEQ8QERAQEhIQEBEREhYcIjW/1t/n7O/y8/Px8Ozj29bKw9DV09vg3d7j4t3b18FPOyYdGxgUExQTExUTEA8QDg4RFhkjVszY5O3w8vT19PPv6uTaz8/T0dPa3dvc3+Df3dPAmzclHxsVEhISDw4QEAwKCwwLDRIXHTfO3eXt8vT29vb08enj3dHK09bW3OLi4+bo5+Tf1shcLyQdFxQTEhAQEQ8LCwsKCg0SFiBJyNjm7fDz9fTz8Ori28y9zNHO1t/f4efp6Obm4te+Ri0gGhgVERESEQ4LCgoJCAoOERgvpL/d6+7v8/Tx7eri1szHyc7T3ubn6O7w7ezt6NzVyDwmIhwVExQUEQ0KCQgICAoNEBkrVsbg7fHz9fXy7uvk18/LytDW2uDl6ezu7ezr5tzMkzIlHBUSEhEQDgsICAgHBwoNEBo0ktPo8PP29/Xz8ezg1c+taMnU1eHq7O/x8O7s59vMiSseGBIPDw8OCwcGBgUEBgkLESQ7seXx9Pj5+Pb18Obezpu4w7nR4ebq7/Dw8vHs6OHJSSwcFRQRDw4KBgYFBAQGCAgQHSVJ4u7y9vj49vTw6NzOvLW8ydji6e7x8/T08/Ht5dBcLhsTEQ4LCgkFBAQEBAYKDBMmSsbk7/P2+Pf18unazaI9UbfB1uXs8fX29fb29PDlXBkMBgQDAwMFBwgLEB2L3ebq7Ozp4tjPvVJCPDu83d/SrzgsLCYhNs3a4OXk6vT49/by5cs8GhEPDAsOERIePFW4tCEUGRcNDRcdIFDU3+74+ff08ezftTEkHx0fHyfD5+zq6N07HhkSDRAXGRsrU83p8vPx7ufVWSsfGBUVFRciptXd5eBgIRsVERMWGilKpdnt9Pf49fHt4LQ8IhQUGRUUJ8HT4eXDIBsbEw4QFBcdLa/d7/b39/Xy6t/DMB8aFxUVGiuSz9zYPh4bGRQUFhcdNMfe6fH2+PXu6OC6LiAXERAUGBspyODezkYjHR8bExMbJz/K3+vz9vXy7OTf10EdGBYVFx8sTtfp4jYfKyESERYTFis/Rd3x9fTz8evj2ck0GRYYExEdSb3Y4tMzJCAZFhcaHiIyxd7q9Pj28u/q381FIRcTEBAUJbbS0dDCLhoWFhUUFhskNsnn8PT29fDs6+TALx4VERIXJKXb39a/QyAUFhoVFB0kJ8Lo7vP39vLv7eO+NSESDREYHTPY2T8qJRMMEhUODxkhKtLs8/f5+ff08uvbWSITEBYdI2nWuSkdFA4RFBERFhwpvOXy+Pr5+Pf07+GhIxUQERMXKrFKJRsTDhEVEhAVGyE42O31+Pn39fTx6MUrGxUUFBYltXIfExAQExYSERosOkbS7/n6+ff29vTrxCshGhUSEx5AORsPDA0TFA8PGCMsSNTs9vr59vT29ezIOCgaFhgYH2yqGw0NEBISExQYJEFjye34+vj39/Xy69UwHRcUExUfODEYDw0OEBIRFB0nMGXc7/f5+Pf29vPqzTsnGBITGSEzOB0PDA8VFBETHigvUNju9/n49fb29OzXTSseFxUYJTwrFg4LDRIVERAYKDNE0Ov2+Pf19PX07txcLyEZFxsoMiUVDQoMExYREhwqOMHi7vb5+Pb19fTv3UgoIBgUGCg/KBMLCAsTFxEPGSs3k9zu9vn49fT19fHiSyIdGxkYHjVIHgsGCRMbFA8TIUXJ3ez2+fj19PPz8eWSJRoTExsnMDgoEQcHER0XEhUeLLne7PX6+fXy8/Ty5r8xHxUSFB0wUi4SBwYNFhUQFB8wTc7o9fr6+PPz9PLp0kAjFxISFiNRbBwKBwsXHRMPGDGVxd7v+Pv48/Dz8+zWPycdFRAQHE3CNxMIBxAjGg8RHjN71Oj0+fr38fDz8+rOMSQgFxATIYnJKgwFCBUgFg8UK7nM2+74+/r07/Dz8eI8IiEcEw8RIba7HAkFCRoiEw8YOsbR3O34+/rw6PD0799FHh4qHhEUO9W/HQsGCh0tEwwWRMDG3O33+/ny6+7y8OA4Hh0dFxIXNsqiHAoGCx4nEw0UNMrN1+v3+/rw5u7z7txGHxwkHhMUQ+HXJA4IChs+Gw0RJ5bB0uX0+vny5+nv7uK1Jx8jHRETNNfSOBQJCBEqJxIOGUDA0eHv+Pv36+Pt8u3UMiIhIhoSFDzd1igNBgkgqR8NDR+4z87f8vr68eHo8vHltSglLSMUEB7N4MQaCgcQQEUUDBMuvsfR6fb69+nf7vTv3EUlKDMeDw8m2NtDEwgHFbs2DwwaQ67D2ez3+vXk3vD17tE9Nz0tGBAVNNfbShMJCReqPBINGkqyvtru9/nz4uDx9evBODMwJhcPEzHQ1EwTBwgZsTARDhs/nsLc7ff59OPk9Pfrhz64XykZEBMz1s83FwoIEkRDEwsVM1KE2Oz2+PPm5fL262k3xIsfExASJL25Nh8OBwsmsRwMECVWvN7s9Pj37+ry9vLaZMTFLhkSERyvzVAmEQcIGqkjDQwaQa3T5/H3+PHn7vb15T82xKAeEQ4VOMdiKxcKBxJENRIMFTi50OPv9vn16uv19+7FSczIKRYRER6GbDAmEgcIHr0iDQ0fb8ze5+/2+PHn7vXy4o6gwTUcFRESIl9KLhkKBxJwUBQMF0jDzODt9Pfz6uz19uq2YNXKIxUSERcuPzMnEgcJJNAoDQ4lxczS4e729+/l7/f03lXJ2UwbEw8QHURGMh4NCBGkyBsNFEHS0drp8vbz7e309e3PttnPJBMRERUkODovFwoKHctGEw4dtczN4e7z9PHs8PX05LDN20UYFBUSFSM9hzMRBwtE4SwMDTDXzc7l7/P07+nw9vHNRNjcKxMTFBMZKkJGHwwHErrFFwwWpM221+vx8/Hq6vP16KjC4MweFBYVFB42fjkVCAoi1UcRDibT09Hh7PL08Ojt9fPesNrhVxoWFhQYJz5IKhEIDDPdOA8QMdTZ3+Xo7/Tx6+/z7dbO4tsoFRYWExglNDQfDggPa9wmDhRD0trj5unw8u7s8fLnytPjzx8TExESGicxMBgKCBjWzRgQHq3U3uPl6/Hx7O7y8ODQ4uVLFhQXFBIXKVo0EggLLN1NEhEv1tnW3urx8u/s8PTw39Lj4TMVFhcSEBgzbSMOCRBB2DsUFDjd4Nng6+/w8PHx7+jh5OXKIRcYFxIRFi95IAwJFbvTKhMXTt/h2Nvn7/Hw7+/u6OTl3lYiGxYREBEYKTYbDAsbyccjGCa81Nrg4uTr7+7t8O7i2OLjsx0XGBQQERkuNBoNDBzM0CUXKNDd2Nbb5e7w7Ojt8Onc29ujJB0aEg0QIDcrGREQHLjTOh8sxtXW3ePk5unr7O3s5d/f27wqHBgVEhIZJy0gFBAZdNNMIyqy1dzd2t7o7evo6ero5N/SYi4jGxMQERkkKiMXExxPxpA8PEKu2ODa1d/o6unn4+Hj49y0LSMfGRMTFx4mKB4WGCmdxLtBLk3Z4dfP3ejq6eTg4ubk1YU9MyQYFBUYGh8sMCEYGzfW2ocpONHf28zJ3enr49rf5ePayqw9Jx4bGRYYIC0uJiAdJIfWyjw4utXX087W4+nl3Nvj5d/No006KR4XFhkgKDEzKiEjO8TMskVKwNPPwMbX4OPi39zf4dzQukUsJCEbFxcdKUA9JyAqkMe+aUZWvszIvcHO2uDg29fZ29nRqjMnJiMcGBsiKCs4STovOaS+vL2yXW3AycjN1dja3d7b2tnSyLM8JiMkIBodKTxISEI7PXPJ0sVPTsDMwrzHzdPc3tXO2d7Ts6ynNiMhJCIeISk0SHxKN0vGzblypL/HwGVNwNfWy8fQ19jTxbGcSC8lISAgIiQsPlxWW6/Cy9LQtE2ixsF/RkJ9zdXEbMfc2b1jjEgwKichICUpJi+xzcCzydDLy9DKmEE9QEZVXVBZvNDU0M/PybaiVTEmKS8rKDE8PWnLymKS1Ni6S6a9pmVKMzW0zaZBv9rXw73Jx7iURDMzPDwzMj5MV67HxJybx8yuTGyhSTg5PUOgv6uQy9rUvr3MyrVdPC4vPT4wMENjXHCvuLm6rlpLSj81MjM0OEVZdZacq8LOzsXAxL6aX5uoYkdFTmB/clt/v8vCZ0hbj1xHPjYyN0pTRkqct7fAzM7JyMrFuritUURVWT88X5xLQmSpiFlWUViWYzs2S4lEMjRCS0VETm+quL7Cx8rLx7+6wse8cl+jq5aElIhnaImemV5NUl9MP0FKRD5AREZktKtPV7zIwr/GycfDu62qsa6giVJARaa9pUI3P4axZj8/UVpMQjk5WLqjPj6cvLu4r6LA0cyDWsTNuFBSnrKbOiswXK5KNjtbqqNTRFKkn1RIS1JXU05am4VMTqC2trSxs8PKvmOew7pNSJ+wn5yLVF2srGNaZE5JlbefU1+ZhVlNSVeosqKgtLepdmJxnZtsfqqfVVuno11oo4RWaoJORlyGUEFARnq5rkQ8cr2wUk2YvsOuUWXAxI5FZL7AoFFZmJ6QlpmTpa90R1a7wZNKVYVwVEQ+T7GvSkKdvqhJRoW9vnNBT7a5XUVZrKteR0tspJ5sU0lNmreqUUyPsqZYSk9xoYBYZKWnbFl9p6F3lLCuaVFemquyqmVisr2hS05/n52UXE+SvblgSWm0uaVRSpi7rFBUp6liVF95pLKjT0mTtJZQYquYSkVUY11ooK2rlllPZKqqbmWmrGVLUm94ZV9pqLqwVEuNqWVSlbavX1BxratxXYutsaNoXHCUdVlcj6WaYlVZbZedinWQmoBhXm6ZoXRUXZ6OTUlkmGZVYpGXkYFpbJmfaVmGqIZOUJSrkltcg5+aalpsqa+aaXyZjXB8mKKloY93ipZ7YGicqaSNb4elqIlieJ+dlJOFbX6ZknFtcm9wjp2WbmNkYV9ti42TnZR0jZ6CWVluh3ZkXFlZYHOFamJ6mpaAeHx6c3aTn5NreJuUaGFpeo+WjnZufJeXbmOEmn1gZX6Ni42ap6mhjnl5jpeHaHCZn45mXmiNlYRtanF5cmp3mp+WiIqTmJN0ZWyLj3VnbIOKcmJhcZOXh3NzdHN5g4aNkIFwdX50cYCLhH2Hi4aBhHpqaHWCfIiVj3p6hIaKjIWEioR+jJKPk5JzZ32Xjm9qcH2LjHttbXqBcG2GkHpzj5eLend3hIp3b32IfX+HfXRzbWp4kZKNhnhvaGRqipJ5aWtxfot/bW5/hoKChoeKjpOTjoqQjndudnlxcXd1dnt2c3p8cniJiYGIi4KGlJiRg4GJjYp9c3N7ipCQjoZ3c3V1c3qIiYaJjYV6eoKFf3p6fnt6hpCQhYKLi31yc3yGhnt4gIqHeXNxd4J9c3mLjX12f4qLhHh6iIt/d32NkIt7d32Eh4F2doSKf3qDhX55dHF1fXl1eX59e3x4foaAdXaDiYiBeoCCfXt+fHh+gXh2god/fICBfnx9foF9fH99eXuBgn16dnd7e3uAhIF9h4yKh4eEg4WIhIB/g4eGgX+Egn98fX+DhYSDg398fH5+eXh9gYODgIGChIWGgoB/g4SHhYSCf3t+goN+foKBf36BgH19eXl9goB9fHt7f4B8en1/fHp9gYF7ent+fn17fIKDf31+f3+CgX9/goJ+gYaDfn2AgYGBgH6AgX59foB/e3t8foB+fX6BgoB/gYKCgoKAgIGCgH+AgX9+foCCg4F/gIGCgYGBf35/f35+fn5+fn5/f4CAgH9/gIGBgH9/f39/f4CAf3+AgYKCgYKCgoKBgoKBgH9/gH9/fX1+fn5+fn9/gICAgICAgICAgICAf4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+AgICAgICAgICAgICAgH9/f39/f39/f4CAf4CAgICAgICAgIA=","f39/fn59e3l3dHFvbW1wdX6KlJuhpKanpqSgl4duYlpVUU9PUFJWXWd7laGorK2sqaSbhWdbVFBOTk9SWmmQpbC2u76/wL+9urWvp5l8aGBbW11fZG9/jpien52blH9pXVNMR0RCQUFCREhMUVdhc5Kfo6Slp6ahlntlXFZQTU5TWmaGoK22vL6+vbivl1pJQDs6PEJPhLPByc7Q0M7LxbqcUD82MC0rKywvNDpGYaq7w8bIx8S+tKNjS0E7ODc5PEFMbrDBytDU1tbV09DMxr2vflJHQkBAREtUY5astLi5uLOql2NQRkA8OTY0NDQ1NztASVZxnauxtLa4uLWtm2ROQzw3NThBWKzCzdPW2NjW0szAnEc4MS0qKSosLzU+TGqmt7/Dw8K+tJlZSD03MzIwMDI3QFSrws3T19ra2tnX0svBrmVLQj4+QUdTgrG+xsvOz83JxLeKT0I6NTIwLSopKCcnKS87XLvL09bZ2tnVzsGQQDEqJSMjJCcsNEN4uMbMz8/NycW8ql5GOzQwLSssLzQ+S22vwMrP09TU09LQzMfAtqmQaWFlh6m4wMPGyczP0dHPyLlnPzIsKiorLzZBXbDAx8vNzcrDtW5DNS4pJiUnKSsuMjlCVZ61vMDCwb25spxUQDYxLi4wMzlEYa2+yM/U1tfW09DNycK4qXxUTE1VY562vry1s7rI0tfUxpZIPjg0MS4tLjM7TrDI0NLT09PQy8ChSDkyLSspKSkrLjE1O0RXk6isr7GxrZxdRjkxLSoqLC4yOEFQmb3L0tXW1tXV1NPPy8jEvLSxsbG0trSwt8HIy87Qzse3cEQ4NDQ1NjpBSVadusTIysjDt4pKOzQwLSooKCgpKywvMzc8QUpfk6Gik2FOR0NAPj5AQURIUXKwwcnMztHU19nZ2djW087Kx8TAu7CdiZiotcDGxr+rX0U6NjY5PUNISUxYkK22urq0nVI/NjIwLi0tLjA0ODw/REpQVVxlaWVbUktISEZDQUFCREZITVh1orG8w8jMz9DR0tLRz83LycfGxcPAvr/BxcjIw7WOUUI7ODpDVIKms77FycnGwLefTzwzLywqKiorKywuLzE0NztCT2JtZFhPSUVBPDk3NjU2OD9Mi7S/w8jN0tTW19fX19bU0tHPzMjFw8C/wMLExMCuWUM7NjM1O0dXcp2tuMDEw72waUI0LCknJygqKywtLzI2Pk2HsLq8ubKnmHJbUElFQkBBQ0lTcqWyub/Fy9DS0tLS0M3Iw8C/vbinbV1haIOip39NPjcyMTQ7S569x8vP09bW1dLMwJlFNi8tLS8yNDY5Oz9FT1+AiWpTR0JBPjo3NTMwLSsrLC4xNTpFXqW7x87T19nZ2NfW1NLQzcjFxMXGycnDtZteTUlNYKW8x8zMzdDS0s/Kv55HMykkISAhISEiIyUoKzI6Q0xSUkxISUlISUpGQj88Ojk7Q1B3s8PM09jb3d/f397c29jUz8rCubWzs7e1lEY4NTMxMjY/Vqi5vsTM0dLQy8CWQjEoJCIiIyQnKi4yNz9Qpbi6u7isjmFVSkJAPjgyMC0sLTE2PEh/tMHKz9LV2Nna2trZ19TQy8XExMPDwbJYPzc1NTdAU6fCzdLV2d3e3drTxZo/LSQgHh0dHR8hJCkwOEeRsLa4tKd4U0U+ODMvKygmJicqLzdIj7bEzdTY2tzd3t/f3drY1tXRzszKyse1TDYwLzAyN0F1wM7U2Nzg4N7a0L9iOiwjHx0bGxwdHyImLDVAU4uvvsC8uK14UUQ6Mi0pJiUlJiovNkeFt8fQ1tve4OHi4+Lg393a19TRzMChPywlJCQmKzRJts7Y3eHl5ubj3dO+TzEkHhoYFxcYGhwfIykzQFWovMXJyMS8p2dINy0mIiEgICEjKDFFrMPQ2uDj5ebn5uXl497a2NXQxYg0JSEhISQpNmXD1N3i5urr6ufh18RSLiIdGRYWFhYYGx8kKTE/VKzBx8nKycS1hkk4MCkjHx0bGx0hKTVUuc/b4eXm6Orq6efj3drXz8OdPSkgHR0eIis7osvY4OXq7Ozr6OLXxFEwIx0ZFhUVFRYZHSInLztIqcfO0NDPzcStVDgtKCMfHBoZGRskMkmmx9bf5Ojq6+zt6+bg3NjUzrlBKR4ZGhwfJTBcyNfg5uvv8PDt6OHWvj8nHBYTERAQEhQZHyUuPXvC0djd3NjUy7VVNikkHxwZFxYWFxwmM0yzzdvj6ezt7u/u6uXh3dfLkDEgFxUWFxshLE3I2uPp7vHy8e/q4dW6OyQaFRIQDw8RFBgdIys7lMTS2t3d2tbNvYo+LyggGhYTFBYZHCEpUc/g5+ru8fLx7+3r5+LWUiEYFxcWFhkfLZDR4Orw8/Pz8e3o49muMCEZFBEQDw8SFBcbICc1YcTR1dbW1dDAUz03Kh8YExESFRgYGyVEydzl6e7x8vDu7uzp5NQ9IBwbGBcaHylFxNfj7fL09PPw7Oji16kxIRcSDw8PEBETFRgdJDBSxNPTz83Jv5RHOCofGBUTFBYYGyAtTsba4+nu8fHv7O3s6uXYUyYeHh4fJCw5sdTf6O7z9PPx7ejj3cg8JBoVEhAPDhATFRUXGh8mNmO5xMXAvrqUPCwlHxoZGBYWGiErOXPJ2+Xr7Ovs7u/w7ufavUMxLCssLjZQvNDe6O/y8/Hu6uXh2cE6JBwWExAQERITExITFh0mMThATHiqrZNIMSgkIR4bGhwgJzNGosrZ4ubn5+jr7e3r49GGRUhHPz9MncXW4env8/Tz8O3o4tnBPCQaExAPEBESEhMUFhsiKTE8QTgzNz85LSUfHBsbGRgaHyk1SJHC1+Po6+zr6urs7uzk020zLjQ6O0Wtzdrj6vD09vXy7ujh2MQ6IhkTDw4ODxASFBUYGx8jKDI8QEA0KSUkIB0bGhkXFhgcJTVWtM7b5Orr6urt7+/s5tV6SoWfgq7Ezdjk6+/z9vb08e3o49zMOiAZEw8ODw8PEBESExYbHyMpLSwpJSIfHBobGhgWFxkdJTVYuNHe4uTn6Ort8O/r5Ni/mrnBusDN1Nvl7fL19/f18/Ds5dzGPCIXEg4NDw8ODxESExYYGx4kLCslIyEdGxoaGBUUFBYbKDpCVcLZ4ubo6ert8PDt6OHQtbzJycjO0dnl7vL09vf39fHt597NQiMWEA4NDAwNDxEREhUYGiEoKy4uKCIcGhsaFxYUExUYHCMxXMbS2+Lm6e7x8vHs4tPIz9PNxszT2uTt8/b4+Pf18/Hs5dhvIxYSDw4NDAwNDxASFRgaHCAnKisqIRgXGBgYFxUUExYcIi6XwsfW4OTo7vLy8Ozjy7rU29fU1NTd6fH19/n59/Xz7+ri0DcdFREODQwMDA0PEBIVGhseJSsvMicbFxgaGhgVExIUGBojSri0xNPd5uzx8vHu5tC/1d3c1svM2+jv9Pf5+fj29PHt59pTIhcSDgwMDQ0NDQ4QFBoeHR8lLS4lHRgXGRkXFRQTExUZIzuIn6rC2OTq7/Ly7+bSx9jg4d3U0d3p8fX4+vr49vXy7unaPh0UEA0LDAwLDA0OERcZGRsgJCcpIxkWGBgXFxYTERMVGCI9TkGPy9nl7/Pz8vDp1tTh5ODe2dfi7fL2+fr6+PXz8e3nyyscFRANDA0MCwsMDhIWFRMVGh4hHxkVFRgaGhkWExQZHR8nNUJWvc/b5+/z8/Hq39ng5+fk4d7k7vP2+Pr6+fbz8Ovm2TUaFBEODQwMCwwOEBIVFhMTFhocHRkUERMXGhoYFhUZHiMsPVGaxdTa4uzx8vLu5NTY5ern5eTl6/L2+Pn6+vfz8Ozj1V4gFBEPDQ0MCwsMEBQVExISExYZGhcTEhQVGBsaGBgdIiEkNEtqucjL1ubu8fDt5dnd6Ozr6ert8PT3+fr7+vfz8OzkzDQcEw8ODQ0NDAwNEhgaFxMSExUWFRMRDxARExYXFhgdIiMlMVa2x9LX3eft8PHv6NvV4enp5ubq8PT3+Pr7+/n28+/o10YfFBAODQwLCwoMERYXFRQTFBUXFhQSERIUFxYUFRkfIB0cIjFIX67O3eXr7vDw7OLd5Ovs6ejt8vX3+fv8/Pr28/Dq2kAeFRANDAsLCwsLDxUYFhIREhMUExEPDhATExMSEhYcHxwcIzNGnMjY4urt7/Hy7+bf5erq6Ons8fX4+fv8/Pv49vPs4LslFRAODAoKCQkKDRETEhIREBATFBIPDhATFRQRERUbHhsbIS5EosLS3+nu8PHx7+ji5+zs6ent8vX4+vv8/Pv49fPt4LImFQ4NDQwKCQkJCxATEhAQEA8RFhUPDRAVFhQREBMcIBsZIjVFnc7a4erv8fHy8evi5Ozu6+nr8fb4+fr7/Pv49fLu47skFRAODQsKCQkJCg4SEhAPDw8SFRURDg8VGRYREBQaHRsbIi03V8nZ3uTs8PLx7+vk4+nu7erq7vP3+fr7/Pv59/Tw6ddDHRIPDw4LCQoKCg0SExAQERAPExYSDg4RFBUTDxAYIh4aITM6P8Lb3+Hn7fDx8u7m4eXq7ezq6+/09/n6+/v6+PXy7OPHKxcQDg4NCggICgwQEhERFRYRDhMbFg4NERcWEQ8THycfGyZcuLfL2d/m7O7v8PLu5N/m7Ozq6uvv8/b5+vv6+fj18OnhwiQUEA8NDAoICAoOEREQERQUEA4SGBQNCxEXFRARFyAjICAqR7vIztXe5+3u7vDy7+Xb5O3u6+nt8fT3+fv7+/r49vHq4LwkFRAODAsKCQkKDhISERETFBEODhMTDQoOFRYREBQcIiQkJzFHjL/U3+Pn6+7v8PDr5OTq7+/v7/D09/r7+/v6+Pby7uXJKRgSDw0LCwsJCQsQFBIQEBITDwwNEhIMCg0UFBERFh8lIyErUaqrzN/k5Onv8fDw7+3o5urv8PDu7/T4+vv7+/r39PHr4J4hFBAODQwKCQgKDhERDw4QFBELCg8TDwoLERYUERMbKCsjIzWivsvY4OXq7/Hx8fHv7ezr7O/w8PHy9vn7+/n4+Pfy6Nu2KRkSDgwMDAoJCg4SExAODxQWEAsNEhALCw8TEhISFRwoKSQpTsDJ1d/l6u3v8PDx8O7u7u7t7vHz9PX3+fr6+Pb18uzfujEfFhANDAwMDA4REhERExMQDQwLCgkJCAkLDg8RFxwhMFdQQarS19ff5urs7e3u8PHy8vLx8vP19/n6+vr6+fj28unUQiEXEg4KCQkKCwsMDQwMCwoJCQgHCAoLCw0SGBwhKTlUdafF0dPY4urs7fD09fTy8fLz8/Px8fP19/n5+ff39vPs3qklFxEMCQgHBgYHCQsMCwoKDA0LCQgKDQ0MDRMcIig8ts7X3eLn6+vq7fHy8fP19PHw7unm7PDt6Orx9vf4+Pj49vLs5dc5GA8LCQcHBgYGBQYJDQ4NDA4SFBQRDQ0TFxEMER4kISlZx9Xg5ebp6+rq7u/u7fDy8vLx7unn6Ojo5+Tl6u/y9fj49/Tz8u7kyigVDw0MCgkICAkKCwwRFBEODQ8REQwJCxEPCgsVHBcZJjtTyNjX1d/k4uDj5+rt7err8PLv6+zx8/T09Pb4+fr6+fj39O/k064vGA8MDQwLCgoJCQwODg0MDAwNDAkIDA8LCAsTFxYYI0TEzczU4OXk5Obp6+ro6u7v7u7r5uXu9PTx8fX4+fr5+Pj28Obc0Z8mFAwKDA0MCwkJCQwPDgwMDQ4ODQkJDRMPCgsVHx0dLKLL09bZ4Obn5eTm6u3t6+ns7u7t7Ono7vT18vP3+fr5+ff28+7k0l0pGxMPDQ4OCwoLDxIPCwoNDgwIBwcJCQgICQwODhEYHSMwR0VKwdnf4OPo7e/u7vDz9PP09vb29/n6+vr6+vn49/Tw59eoOS0kGRIPEBMTEA0ODgwKCQgHBgYGBgYHCAkLDhIWGiMwQXvG197h4uXo6uzu8PLz8/T2+Pn6+vn4+fv7+PXz8ezl3LosHBUPCwkHBgUEBAQEBAQFBgYHCAoLDxESFR0nME7E0dni5+fq8PLy8/b39/n7+/r6+/v6+vn49fTz7+nl4NBSMiYaEg4MCQYFBAQFBgUFCAwRFBgbIi02LyYjIiEeGRkeIyAdJDQ+T8bW09DU1dvp7+jW4/P18Ozx8/Lw7+vl3dLDnjIiJDc1JSlXwsvY3tvTzcPG2+PcztPh6e7x8e/u6+bk4tQ1GxMQEBMRDAkICQ0SEAoHCAwPDAYEBgwNCAcLEBMZJC04u9vi5OXm6Ozu7ezv8vTz8/X4+fr5+vr7+/v7+/v6+vj28+/q38MzHhYSDgsKCgoKCQkKCgsKCAcIBwYFBgYFBggICg4TFhklNTI6wdTS1d/j4eXr6+rs8PL09fb3+fv8/Pz8+/r59/Lq3sk3HRQRDw0MDQ0NDAwNDg0LCgoLCwkJDA4PERQZHycxPU57scfT19rh5unr7vDx8vPz8vP19vX19vf5+vn49/f08OrgpyYcFQ8KCAgICAgICQoKCQkJCQgHBgcIBwcJCw4SGiElNMDX3ODj5ebr7/Dv7+/w8vPy8fHz9PX19vj5+vr6+vr59vLs48w+IhUOCwkIBwcHCAkKCQgKDAsIBwgICAkKCwwPExslKzOF0Nrd3+Di6O3v7u7w8fPz8/P08/Lz9vf39/j5+vr5+Pfz7ebdwCsYDwoIBwYEBQYGBgcHBwgLDAkICgwMCwwOEBQaICgzSLnQ1tja3d/i5ens7e3u8PHx8fLy8vLz8/X29/j4+fn4+Pf07+jdylImGBIQDgwMDQ0NDg0LCgsKCAYFBQUFBQUFBwkNEhcdLZbK1Nvg4uXn6Ors7O3w8/Py9Pb3+Pn5+fr7+/v7+vj39fHr4McwHBUQDQoIBwcHCAcHBwcGBwcGBgYHCAkKDBAYIi1CsdDe5Obn6evs7e7v8PDw7u/x8e/t7vDx8vP09fb39/b19PHr4ck4IRYQCwkHBgYGCAkKCgoKDBAQCwkKDQ4NDhATGSIrQLfIz9vj5uTj5Ofs7+7t7/Ly8vLy8/Tz8O7x9PTz8vL09fTy7+zm3MpiLh4VEAwKCgoJCAkMDQoJCg0NCQcHCAkICAgLDhEWHys1UcfY3+Df4Obr7Ozt7/Hy8vLy9PTz8/T19vf39/j4+Pb19PHq381UKR0XEg0LDA0NDAwNDAsMDAoICAgHBwcICQsOEhgiKzm/19rZ3N/h5efm5urt7Ozu7+7v8fHw8vT19vf49/f39vTx7OLPjS0bExANCwoKCgoMDAsKCwsKCQgHCAkJCgsOEhcgM2O7z93m6enn6Ovu7+/u7/Dx8fDw8fDv8PHy8vP19vb29fX08evgy0EkGBAMCQgGBgYHCAkJCQgKDQwJBwgJCgoLDREWHSpTwc7c5urq6uvs7e/v8PLy8fDz9fTy8vLx8vPy8vT08/P09PPw7OLTyVsjFRANCgoJBwYHCQsKCQcIDA4LBwcJCwwMDQ8TGCQ8VGTF3eXl4uDj6e3r6ezw8O/x8/Ly8/Px8PHz9PT09PT29vTy8Ozl3MlAJhwUDgwMCwkICQsNCwkICw4MCAcICQoJCQsOEBUgLzI9xt3h4ODg5Ons6+ru8PDw8vLy8/Tz8vP19fX29/f39vX08u/n3cw9IRoWEAwKCQoLCwoKCgoKCwoIBwcICAgICgsOERYgMkJlzt7g4OXo6Ojs7u/w8fHy8/Py8fPz8vP09PT19fb29fPx7urhzUEkGhUQDAoJCQkKCgoKCgoKCwsJCAgJCgoLDA8UGh8pQbbQ3OPl5efr7O7v8fLy8/P09PPy8vHw7/Dx8fLz8/T09PPx7ebczVAkFxIOCwoJCAYHCQoLCwoJCg0OCggJCgwNDQ0RGCAoOKLJ2OPo6Ojq6+zv8vHw8vTz8vLz8/Px7uvr7vDx8O7u8fPy8e7o39TBNx8XFBAMCgkJCQkLCgsMDQsLDQ0KCAkKCgkKDA4TGR4mS8rS2uTo5ubr6+js8fHu8fTz8vT19PP08u/w9PX08/T09PX18ezo4ctGKh0VEQ4KCQoKCQkMDQsKCgsMCggGBgcICAcJDREVGyk8Ysfb4eLk5eTn7O3t7vHz8/P09PT09PPz8/T19fX19vb29PHu6OHTUiYaFBANCwoICAoMDAsKCQoNDAgGBwgJCQgJDBAVGR4oPrnS2dvd4ebp6uru8fHy9PX09Pb19PPz8/T19fT09vf29fTx7Ojfy0AkGRIPDAsKCQkKDAwLCQoLDAsIBgcJCggICg0RFRsgKDicytbX09rk5+bp7O3v8/Py8/X08/Ly8PDy9PPz9PT09vb08O3o3MVGKRwUDw0LCwsKCgwNDQwLCwwMCggICAkJCgsNEBMYICw9ZsDS19rf4+Tn6uzu8fLz9PX19fTz8vLx8vP08/P19vf29fPw7ObYujoiGBMQDQ0MCgoMDQ4MCwsLCwsJBwcICQkKCwwPExkdIitDtMrR1Nnf4+bp7O3w8vPy8/X08vHv7/Dy8fDx8/T19vb08u/q4NKoLhwUEA4ODQwKCgwODQwMDAsLCgkJCQkICQwODxAUGiEyTE+j0d7g4eTo7O/w8PL19vX29/Xz8vLw8PHx7+/y9fX29vXy8O3l2LwwHRYSDw0MCwoKCwwMDAwLCgoLCgkICQoJCgwODxMZHSEwXLLI1tvd4+fo6evt8PHy8/P09fTy7+7t7u/t6uru8fLy8vLw7enhzUsqHRUQDg4NCwsKCwwODQsLDQ0MCwoKCgsMCwwQFBYZIi1EvtLa3+Lj5ens7Ozu8PH09fT09/f18u/s7fDw6eLp8PLy8vPy8vDp3dKjKBoUDwwMDAsKCwwMDA0ODAwMDAwMCwsLDA4ODRAUGBsiL2HK1tzh5eXk5ujo6Onr7vDx8vT19PLw7ejm6Ofh3ODl6e3v8PDw7ujg0n0sHRMODAwLCwsNDQ4PDxASEg4NDxMSDw0NEBYWEREYJCszVMDX5erq6uvt7e7v7u3u8PLz9PP09fTx7ejl5+fh1tfh5+vt7u3t7OfezUUiFhENCwoKCgoMDQ0NDhEREA4ODw8QEA4MDRARERETFh4tQZnK2uPo6+vq6uvt7u7u7O7x8/Py8/Px7enl4+Pj3tfY4ejr7Ovr6uffzV4rHBURDgwMDAwNDhAREhQVFBMTFBQTEhISExMTFBcaHiIqQrzR2uLn6urq7O7v7+3t7/Hy8vPz8vLx7+rm4+De29fY3eLl5+np5+PcykUoHBQPDQsKCgoLDA4PEA8RExMQEBEREBAQEBEVFxUWHCMsQq/H1+Pn6ezu7ezt7+7u7u7t7/Ly8fHx7+vn4d7f4NnLzNvk5ubn5+fk28A+KRwTDgwLCgoLCwwOERMUFBQVFxgVExQYGRgXFxcaISMeIC+r0Nri6e/z9fb29fT19fLu7ezr6+ro5ujp5d3Sw7rExJNCSK3K1tvc3N7bzGU0JRsUDwwLCwwMDA4SFRcZHB4eHRsbGxkYGBgYGBkZGRkZGh0jKzdky9/p7vDz9vf49/b08vHv6uXk4NnW1tTPyszT1MqzpqRgVZina1leV2OzvqdQR0AzKiUjIiAcGhwhIyIiJy0tLS4uKyopIx4eHhoWFRYWFRQVGB0hJzedy9vk6Ozv8PHx8fHv7ezp5uLe3t7d2NLR1NbW1M7Aq5hbQj5LVEhKcqSvwsvGurKURDQsJSAdHBsaGxsbGx0gIiIfHh4dHBoYGBcVFBUXFxYWFhgjNDIuX9jj5+rt8PP08/Ly8e/t6ubi4uPh4OHf3uDi4NzZ19TNt1ZWsb6qVWi4xMTBv7/Bt1U5Mi4nIiAeHBscHBsaGxwbGRgXFhUUEhISEhERExYXGBgZHi9MPji12+Lk5uru8fLx8vLy8O/u6+jn5uPj4+He3+Dd2dbT0MeZOzAxNzozLC45REVJXINxUT40LysmIh8dHBwcGhoaHB0dGxsbGxoZGRgXGBgZGRodICIkKTNMssfT3ubq7e/x8/T09PTz8vHu7Ovo5OHg3tvZ1tLQzsm/tJlLNzAxNjcxLS80NzY2NzczLikmJCMgHRsbHBwcHB0dHh4dHR0bGRkYFhUVFRUWGBocISUnLkKows7W2+Hn6uzt7/Hx8fHw7+7s6ujm4+Hg39zY19fU0NDMwbOlWz43ODk4NTQ4QktMTVqImHJPPzg1LygjISEfHRwdHR0eHh8fICAgHx4dHBwcHBwdHh8iJCcvRKrDz9nh5urs7e/w8PDv7uzr6eXh3tvX1NLOyMfJx8K/vrewrWhAODo7NzMxLzE3Ozg4QE5NQz87NTEuKiQhIB8dHBwcGxsbGxscGxsbGxobGxsbHSAiJCcrNVW8ytLb4+nr7e/x8vLy8vHw7+3r5+Ti39za1tDP09LNyMS/wMCnQzg5OjItKykrMzQyNj9PVEpGQD06MComIiEfHBsaGhsaGhsaGxsaGxoZGhoaGxsdHiElJy5GnL/O2eLm6Ovt7vDw8PDv7u3r6+jl5OHf3tvY09DT0ce7raKhUzcvLy8qJiUlJigpKi40Oz89QUZBQDkwLSomJCAeHh0dHBscHR4fHR4hIiMjIiUmJyoqLDA1SIetxdLb4eTo6+3v8PDw8O/v7u3r6ejm5ODc2tnV0czGvbKvp1tCOjcwKysnIyQkIiMkJSgqLTAxNTYzLy8uKCUkIR8eHBwcGhocGxwdHR4fISIiIyUoKSotLjE3PUigwMfQ2+Dj5+nr7e7u7+/u7ezs6ufm5OHe2tfU0M7Gvr+0sLV0UFhWSTgyMy8tLyknKzAxLzI9P0VhT0VPRz46NS8pJyYiHyAeHBwcHBwdHhweIiIgJScnKywuMjU+RUecvcXP1tzg4+bo6ezs7O3s6+vp6Ofj4N3a2M3AwrupoZdeRVutVEdOQEFAMjAsKSwpJignKDA0MzVAUVRWU1FYSD4+NCsqJyMhHx0dGxwdHBwfISElJiYqLS8xMzU3PUpXmrnG0Nbc4ePm6err7e3t7ezr6unn4+Hf2tTS0Mi5vsS/tKy3v7Snn1tIPjs6LigqLCopKissNkM/QkpWpYxTUD48PC0mJCEfHRoZGRkZGBoaGx4eICIiJykkKC4sMDQ1Q1+xxs7W2+Dk5+nq6uzt6+vr6efl5OPf2trZ1tXQzNPUzcrNzsrEwKtWTUU7MywrKywwKygxNDZDPTg+Rk48MDAtKysiHR4gHxoYHBsbHhwcHyQnJSYuLjFAPjlCXK+1u8rQ1dvd3+Lk5ebn6ejn5+fm5ePj4d7d3NjV1dPPycbIxby2rquvYkJFRDQuMzMqKzEuKi8zLysxOy4pMTApKSckIyUjHh4hHx0eHx8dICUhIiksLjI2PERZj3ekwMvLydLY2Nve3N/i4+Pi4+Xk5OTi4eLj39rc3NjV08/Nzc3Fsr7EsZifXktTVj01PT41NDU0MjU3MCwxMywoKiooJyYkIyMiIiEgICEiIiIkJikqLTI0N0BET2uHqLG2wsXFycvQ1NTW2Nnd3dze39/f3t/d29vY1dXRysfKzMK4xMbCvrSzt65sSEx8VD08QD40MDMyLSopKikmJSYmJycmKS0rJyozMisrMjIvNTo0OFabUU+ywr/Ey83Q1djW1drd2tfZ3dzW1trZ1dLW19LP0M/NycS8sa2neVVFPT48NTAwMjAsLCsrKyspKSstKyosLi8uLS4yNTc2Nz5KUEhKhbCro6qxucTIv77N0szJ0NHLytHPycrMyMjOzMDEz83AwcnEsrW+rllQXmRNQT09QEI/ODIyOjoxLTE2MjAzNTQ2Nzc3ODxBRUhITmBjaKWuo6zAxb28yMzKzM3Ly9DU0s7NztHSzcfM0MzJzc3DwszJubW3gVenqkM4SU84Mjc3MjAvLCwtKygpKScoKykmKSwrKSsuLzEyMzhAQ0Vco52guMC/wsfKzM/OzdHV1dTW1tXW2NfU1tbSz9LRy8rNyMHAvq6otadQSFhcSUFBQD9AQDw3NTk+OjU0Nzk6Ozk6P0VEQEJJUVBLTWaRY1dsjm+Ep51haJuAW2eSem2Vlmdsoqmbh4qOjpOOal9ynJBeXY6elJGUlKe0r5ilta+jtLurlK2zpaawm1+ds5lZeaaSanxvW2F1aVpVVFZZVlFRU1NXX1dQW35/coCDkKqyqaO1vLextru6uLe4vL26t7q7t7a6tq2usqd0aIKJY05FR0xIPzs7PD06NjU4OTc3OTg4Oz88Oj5FR0ZGSlNwjHKMrbe4uby9v8TGxcTGyMjJx8XGycjFwsLCwL24tLW1rph5gHhdUExNS0VCQUA+PkBCQUFBQURIR0NGU1lPTFl4iYaHkaWxsqustbm6u7m1ucC+tLK8vrauq6agoppmW2VmVU1OUE5IQ0JFRkE+P0JCQUJERkhIR0hPVlhZXm+Zo56aqLO1s7S1trm8ura3vL69ubi5u7q2sq+sq6ecg4GHaltaX1xTTUxPUEtJTVBMTllaUFNlYVZhhWtll553jK2vpamysrK3tbG2u7ausLKvsK6ajaelaGKPbFFUX1FKUVFGRU5NREJEQ0RFQkBESEdHS01OVV1cY4aLg56ppaGrsK2tsrOysbO3uratsbq6srG0s7GyraetqXRnoZ9WTV5pWVhaUVJvcFBPaXtfX2phXG2DbW2DfHucpJuWpa6rpqqwsa6rra+uraymoKSkkXeOjmNaZGtbU1FQUFFPS0pKSUlKR0NGTElFR0pISlNTS05ibVxbbIiWnpqSo7Cvp6qxsrK2ta2vuLm0sra2s7S2sqyvsamco6mij4yTinVwbGdobGddWFpiYVdUWV9dWFhbX2RhW2B4fWhrho2Mmp2MiJ+ilZSgnJWeoY6BnqSUgJCQh5KQb2h2bVtaYl1VVlpUUFRWVFNWWVpXVFVdZ19WVl1rdWRbZ5aXeomgoZqhp6Wor62kqbCspKyzq5+nramoqqWboaijlpidlIeGe29sZ2ZoZFxbY2piXV5eYGxqWlptfGNcZ3FobIV5a4SZkoeVm5KLmqCalJSNjJmckYCDio2Og25tgoZtY2JjZGllW1ddZGFbWFhbYmRfXmNmZGZta2p5hnh3f4aUnZyUlZ2hoaSknp+np6KjpaGeoqSfnaGgk42Zm5GLi4mIiYJ0cXRuaGxvaWRkZWdqaWVnb2xnbnRsbHmCeHJ4gYCIkImBkJaPiYyQkZGVk4ODkYyBh4J0eYR1aW16cmdobGZla2liYWRmZWVmZGJlamtnZ2xwcXV3dXeCi42JjZSVk5aXlpmdnZqanp6YmaCfmZmamZeXlZOSlJKKiYmCgoR6dnp5cGtvdHBrbnFsaW1vbGxycG1ydnFudHt7ent8fIWHf4SNjIaJi4qJiouJhoqMh4WIhICDg316enp3dnd2c3V1cXF0cnBxcW9vcnRzcnN1eHl2d3+AenuCgoCEh4aHiYmJjI2LioyOjIqNjYqKjIuJiYqJhoaHhIKFg35/gn99fn17e319e3p7e3p6e3p7fHx7e3x+f319f4B/f39/gICAgYGBgICBgoGBgYGBgYCAgICAf3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/","f3+AgH6AgX9/goB+fn5/goB8goJ3eomAcn2KenqPiHKDkX55kIt7kJeLkZ2UhZeYen2ReGqDfWBjeWhcZWxfZHZmYHuJanaWiY6loX6apotyo6R7lKeSbZqbZWOEaltjaFxYWltdX2BpcmhoiIlsfZ2dnaenoaeqoJynooOWpZFul5JdaJxyWouXV1RxZldwkGVunIttj3tcbJNrY4uLb4aNaGeLkXZnZ29nW2FvYGGbnmdyn4RklaB/j6innJ+ilGptmZZhaJ59VnGZWlyop3WfrZORq5tuoqV3nrCXZp6aWWSebFeFmFtZimNLVHlaTl1dSk1mVUpjiVNXnYten61vZq6ymZ2vp4qhraKarK2WnquNZKKlZ5e0oGirr2d2q4VdpKhia6KGXmZlXWNiYWdZT11tVVNkW1iKeFBXelVLXmJPW5NgUm+YamaRjnOVpZ+Zp6ufmaCUjqSgbpiuoJWztJumtqyesrSnq7GmoaFoXHVkV3d9Ul6iXkhcZkVHZlNFWXVLSWdcSFNsUE6YoFVcqJ5nn6hzjq6bZ6SrhZqumo+0taCquK6dsLOWeaemgJqrj2CZoFpbll1KbJpRVaJlTJWdRkymXEJqoElOp3xNapBWX3xTT2lmWmRkcaSZaqWuhJOtk5G4tZKwupiWt6RdrbeJn721n7a4dmusk1BppmNWoJ1RVnRHPExWQkdmUEqDZUFET0FAUVBIXoxnj55kaJZgWqCedKy1oa2+tJm0u6mnurmyur62s7y6rKy0qY6krZhtkpRjZpyGUleMX0pcj01GiIpCR5RRPFWTQD6OZjxKl0k+X2xFS2lQSWNmTVV8eH2cmJqsq52qtamNrruzrrzAtrW/vK60u7GsvL2urbitbHGAX2F5cn6Sa2iKWklUWkpQclNKanZSXGNKS1lKSGNfUHeWVmGGTUp8aFKXqXCZrX1lk1tUoJhVmLFqYaZqTYSRS1ipdVamrmqUtaNqq7SanbSrmrO2mJKunWSZn2R6ppV6mXphe2hQV21bWoOBX2R+dnCSoI54q7OAd7iwYrPBblW7pz9muk9Ku6M/a69BPolWQmyUSU9jUFdoTleXW1eldlSsrFB6sE9MrV8/mbdWbbp7UbaySl+2kVestIaVtq1aYaiUW56ucoawd0pxmk9Wp3lYp6xij7WgZbG3aGq1oVGsvm1gvKhHlbJIUr2PQqq1QEWoSjuBnEJQqWBTm3VTeKGdo5KNr6p7rrJZY7R4SZupUm6xYlSuo01bc0xQa0tHiYlRkKpSWbifRpm9i2S0g0ulqUdTpFxlr2BTtqxZub9Vdb9gQamtRl21Zkl9nVBHbq5tVrO0UpXBa0OvrkJbs0lEs6hOp7hyqMGulbu7nKWtaFuPXkhWh1RQnKWQs7ucZKCaYF1YV2tgVWRVSHKrY3O2rqC6tmmQrI+ClVNIUFJTWluUsqFxqp1Qc6tUR5CMRUVPREJUb2aNrbi7rmOQtINKepNAQGZGNUdqSWrAuKbAxbq5tHiMrG1LS0M9R0tCTIB9p8C8scbKtLHChT5jdTk9WT4+rqtav8zAyNLItcC2SkJEOjQyNjo3Qba/rs3YzMTSxVeutjUvOioiKTEqNbjJytfc1M7U18q+sUsuJiEaGiAnMaHP0tvk5N/h4djPwjUaFhYTEhkjKlXV4ubs8PHt6OHOMBsTDQwPEhIYML3V5vDz9Pj27N/RKRIQDAcKDw4SIz/G6e/v9vn39PLbMC0XCQkKCAsPDhZR1eby8vT6+/bv6GUfGgwFBgkJCQ4WJtbv8fD3+/r39eYuKiMKBAgJBwwTDyDg7u7w9vr6+PXthCouDgQHCQYKFA8V2e3q8fb2+fv27N46HRQJBAcJCAwVFy3o8e3x+fn4+PXdODkZCAYIBgcOEhMv3Ovy8/P4+vfz7r0hHxAGBggHChQYHr3n7/P09Pj59e7gLBsXCwUHCgkPGhsm5PHt8Pj49vf04D8wGgsHCAgIDRQYJdbs7+/1+ff29ulSPSUMBwkIBwwTEx/T5+vx9ff5+PXt2DoeEAgGBwcLERUfud/r8/T1+Pr17uZBFRUOBQYLCgoaJCPd8u7v+fn19vXeOjMWCQgIBwkOFBgs3Ozv8fb59/b06LAuHAwHBwgIDBQaIc/r7e72+ff29uqxPx8NBwgICAwSGCG16O/u8/j49vXxzisnEggGCAkKERofRuXv8PL2+Pf28dgwIhYKBgcJChAaHTPh8O7w9vf29vPcNS4XCggIBwoRFho72+nw8vL2+Pby6rkkHBAIBggKDRUdJ8Hn7/Hy9Pf39O3aKhkWCwYHCwoPISQt5fPu7/f39PXz1ikuGAoICAcJERcaMd7v8PD0+Pb19OY4Jx0MBwgICA8ZGSra6e309fT3+PPo0ioVEAoGBgoMEB0sVuTy8fH3+PX08tUlIRYJBwgJCxEbID/f7vHx8/f39PHkOiAaDQcICgsQGh8n0ezv7/L39/Xy6rMgHBEIBwkKDRggIpHm7O/09fX29u7VOB0RDAgHCQ0RFyY8z+zy8PP49/Tz6TkgHw4HCAkIDxkYItDn7vP09Pj58+nYKRYSCwYGCg0QGSRO4e/z9PX3+Pbt2D8bEQwIBQcOERQopdLr9PPy9/f08uc2HRgNBwcICREZHDza5vD18vL49+7p1x4UFQoFCA0NEyYsWeXw8fL09fb069hDGhEOCQYKEBIZPKTI6vPv8Pb18fDoORoZDwgJCgwRGyM4zuPu8vHy9vXu59MiFRUNBwkOERUjOa3g7vDv8vb08OvWKxwWDQgJDA4VHiiW3+nu8fLz9fPq2l0eEw8KCAsQEhgwudPn8fLy9ffy7Oe9GRMRCQcLDQ0WMTy56fHw8vb28u/oXhsWDwgHCQsOGSo90Ory8/T3+PXw5rcdFA8IBgkMDRUtQc3t8/H1+ffz8OMxGRQLBgYJCg0ZK0De8fLy9/n28/DbKBsSCAUICgoQHi6w5vLy9Pj59fLrxh8XDgcFCQoLFCc60e7z8vX6+PPv5TcaFQsGBwsLDh03X+Hy9PL2+fbv6NEcERAJBAcMDA8qZLXq9vLz+fnx7OQwFBMMBQYLDA8jSIPl9fX0+Pr18OqwGBQPBwUJCwwXMDrS8PTy9vr38ezVHRMQCAUICwsSJjjE7PT09vn59O7gLRUQCgUGCQsPHjas5vP09fn59fDoUhgSCwYGCgsOHj6I5fT19fr69vHstxkUDQUFCQoLFy1P3/H09Pj69vDpvBsSCwYFBwkLFCVB3/H09fn69/Ltzh4VDgYFCAoKFC1F2/L29fn7+PLv2R8UDwcFCAoKEygx1fH09Pn79/Pw1B0XEAYFCAkJEiUpyvD08/j79/Lv1x8VDwcFCAkJESEsye708/j69/Lw3CIYEQgGCQsKEyk00O/09Pj69/Lu2iUXEAgGCQoLFCMw0+3x8/j59vLszyMXDgcHCQoMFSIy1uzx9Pj59vLqySQXDggHCQoMFiM42+7w9Pj59fLsySYaDggICgoNGCU63e/x8/j59vLryyYZDwgHCQoMFSU82O3y8/f59vHr0CQXDwgHCgoLFSUx0e7y8vf69vHs0yMXEAgHCQsLEiQ80ezz9Pf5+PLr2CwXDwkGCAoMESA5y+rz9Pf5+PPt3jAYEQkGCAoLEB8zxuny8/f5+PTv4j4bEQkGBwkLDhkwxOPw9fb4+fbv5L0cEAwHBggLDBMwt9rv9fX4+vfv69QdEw8HBQkLChIsT9Lv9PT3+vfx7dolFxAIBQgJChEgOdDs8/P2+vj08OU2GRMKBQcKCg4cMqrk8fP1+Pn18Oq/HBUNBwYJCgwVKnDZ7vT09/r38O3fJRQRCQUICwsPIUXB5/Pz9fn58+7oShkVDAYHCgoOGSd24u7x9Pj59vLryiIYDgcHCQoMFCE71urx9Pb5+PPv5DYYEwoGCAoKDhopoeLv8vT4+fbw68QdFg4HBgoKCxUlPdXt8/P2+vjy7+QnFhQJBQgLCQ4gNJ/m8/P0+fr07+ybFhUNBQYKCgsYLD/c8PP0+Pr38u/ZHhgRBwUJCQkTIy7Q7fL09/n59fDlOBgTCgUGCQkNGSee5PH09vj69/Pt0iAVDgYFCAkKEyI82e3z9ff6+fXv5TcVEQkEBQkJDBgvtOTy9fX4+vfy7NAeFA4GBQgJCxMjTdzt8/b3+fn17uRAFhAKBQUJCwwXM8Lh8PX19/r48OnVHhIOBwUICwwRIlbX7PT19vn59O7kORYSCgUGCgsNGS204/D09fj59/HpziESDAcFBwoNEh+X3Ony9vf5+vbs4U8XDwkFBgkMDhgxyeXw9Pb4+vfw6cscEgwGBAgLChMoSNvv8/T4+vj0790sGhAHBQcIChEaKdXr7vT4+Pj48uC/KBAKCAYGCw4QH8re6PP29vj69OjeUBUNCgYGCg4PFj/Y4+729vb5+O7g0SIOCwkFBw0PECTS3+jz9/b3+fTk01kWCwkHBgkPERin4uXv9/f2+ffq28ocDQsIBQgNDhI21N/t9fb3+fjw4tEuEgsIBgYKDxAbvuDo8vf3+Pn16dlFFw4KBgYKDA4ZO8vl8fT3+fj28OB4IhIKBwcHCg8UJc/j6/X49/j58d/TNhELCgYGDA8PIczY5/X39fj58OHVOBMMCgcHCxESHKbd6PL39vb48+LFPBYNDAkHCxETHbHZ5fL29fb38eTUOhkSDQgIDA0RGy7D6PHx8/b18vDjSCkkFAsLCwoOGRsjzens7/Lx8fPv49CTJBkUDQoNEA8VJy5o5u3q7vPw7PDq0bdBHxYRCw0SEBMmJiff7uPr9u/m8e/NxNowFRYQCg8UERYhJl3g5Ofx8ent8OTU4dAeGh8QChEYEhgwKS3d7Ons8Ozq7efa1LcsIBYODhISFBseI4Hc5Ojr7O3s6OXh0aU2IBYTEhIUFx0eIa3g3eLw7uTr8NzE4cseICUTEBkZEhgmKDvc6OTl7uzi5enRlNJmGBocERIcFhIgOsLi3t/x8uPq8ti47NURGCoNCRcTCRQ7MGXl6+3y8/Lv6ebmxx4aFgsLEQ4KEysyzuzr6/b37/Dy4dbhJgsSEgYIEQkIMM014fTx8/n17/Lu4dMjDRAOBwcKCQwfN73p8PP5+PP19uni4x4JEBEGBQoKCxk3vuPv9fj29Pbz4+DgHgsSEwcHDgsKI5k42vDw8/j28fLs3t1TEA8WCwYMDQkWWzfG7u7w+Pfu8fHg3tIUDBkOBAoPCA50ekfr9PL3+fPv8ezfuxsOEA0GBgkJDCFNpeTy9Pj59fLz7uXaIQ0QDwYFCQkIGZOf3PL4+fn49vPw79UUDxQJAwcIBAokJjbp8/b6+fb39u/s0REPGAkCBwkEDDEsM+v29/n69/Xz8elAExUXCQQICQcPJSNz6u/0+Pb09vHr68YWFhoMBQcKCAsbMDXX8PT09fj38O/wzhkfJQ0GCgkEDS4aHOXv7ff49fb18O/UFh0lCwYKBwURMBkk5+rs+fjt9Pfp5eEYDzMaBggNBwoxKRPP8enw+PHs9fLk3EQYHx8LBQgJCBYtFjDw8/H4+PP19/LdLiQqEwcFBQUKGBoayPD2+fn29vn26tUmFR0SBQMFBwoUGCPV7fb59vX69+rt5BUWSg0CBwgEDBwUIeDu9Pf1+Prz7/PZFzBlCwMICQMJKBgR4/fv9Pz49Pj258EsHhcMBQQEBgsVGSDb8/X2+vj09vXjRiwaEA0HAwUICxknIuD39ff89/L49NeyKxcbEAUFCgoMHSwi3fj18fn59Pbx1qkoGSEOAwYNCQgZKBzM9vXt9/zz7/bqJR41GgkGBwYHEBcYJNXy9vL1+fX08ts+HxgvEgIHEwoNLRoa5/Xv7PX48+/y4DNOQx8TCQgPDgsVHRuP7e7k8fny6vLrp0RBLxcIChIICi8cEdry6e72+PXx9PHLU8wsFA8LCgsNFxkXrejm6/Pz8vPw3sa1IBcfDQQLDwgOHBMi5Ojk7vX18vDr29KvIiEaCgwWDQwgKCbM5+7w8/f17+/pyFIzIh0OBwwQCw8fIjPh7+/t8/j06+vjNiFiKQoHERQLDhkfJdbw6d/z+O/s8N6nvEcqFgkKGBQLEh8gWebr6fD29vDq6Ns/NGMlDgoTGQ4QPD4f2/Lh4fXz5ertzyw2OyAUDgwOExESHTCb3uvr7PPz6+vsyyxDMBoSDA4UEBMmJy/c6+zt8PTv4+zjIS7HGxIWDQwYGRQYNNHW5O/p6PTu2eHWKjRLIRQQERcXGCEiL9rp5OHu9O3n6+BASrEnFxYSDxMbFBU2usTm7Onu8e7s5NfGLSRXJg0OHBgRHSobP+zo2enw8PDj3ONaKsEpEhYXFhYPGCoZRea81/Ln4/Df1uaULq4kHSEQER4VEx0iSsnU6ung8PLg3OLGUUUwIxUTHBgTGyIth87g5Obv7uft6cvY0iQrPhYSHhgRFh4fIkzZ1dTq7OTp6tPF2aQjKigYGR8ZGB4gLra60+jo4+zw5Nrl4Ucvry4UGCcdFx4hIDG1yNTf4+jr39XgzjagOxgfIxQcJBMdkCY23bHH7uTS7ejI4uA8cKcfITUfFBosKR0vxkKv6eHG5urQ2uO/QEc3PiYUHTcbGEI+J8LcydTl5N3Y2t/RY76sJyw+HxkoKSQvNTViwtff1NHf2s3X0U1ToDkuJRofMScfLj00wd3Qxd3i29bc1o6g1KYnNzUdKkUfHT9FR8W6vNfS0+DOR9HaVTmsQicuQTMiIDJOMzi/x8bW2NPWz8fTylCaqzc8XSsfMaIyIzJ6YrnTzrXG2tiyr8tZQs1mIC5XMTk5JTNgQbS8Q9LiycPXsKnXyFBaQUZVMTE3JjG8QCx1wsLPzMXOyMTOqTyyxUM1RDctPVM2LzlIr8q+tNDVy8TAsLS6o15JP0A+NzY5ODpDXHhXpcrJvcjIlrnSu0Khozc6UD87QklZQTmZr2DGzVyh0MaUoLTEtkRLSTVGUTI9Zjc8sHFAYcXOvKjGuYrOxz1jv0xKajo/lU1CVEtDXrOtpcbDUL7Vejq6rEWmWTZKVkhgRT6UY0GfvqCSur2svsljQsfBOFm/RUWwY0NDVK5NRcizMq7Qb1KhUKu4R1ZrP6C9PDmIYlJVSHOsk7q5SaLMrlO8qEautUZPd1OqnTtovEJRxFNDxLdPrp5lvKFMfktHsFM5gppJoq1RcqeIsLWJpbeiqb2UR6K2T1KVRUilUUqqaFGqdFetnZ+6bWnBjkSrakGqmjxboEJZsFJbtGlTsqhetr+JkbmlWYaccmRhb2RQYJtpaI9dYZ+OaI2ipJWcq2tXpoxNjptPX3Rbn5lYmoxTrq1Hc752S6+0UlWvnEtanmBOVnmVVE6lmklqsGJjs6lmk66mfJyqYVKio0tMpKVWX6ZlT6WvZ52tYou1o3aan6uiVm6saFakpWFbfppoVH+mamOkmV2WsJVknZ9lY2txeFJRqZxGUXdVf6RUZKxtg7FpVq2nXWFnhJdWU5qCVHSVV1aBlJuhhYumjnusllilpU+UuFxNqKFWdpxkY6SsgmKgraCgqaeYeZ2mXVeso0tTm2hUbYNZVZewdE2QtJBlq6NVbqRaVKKXUVWFn4dRWaV0U5ufVGOik4N2apaUXV10gXZgZ5NsZ55yVp2oaYuqjY+wo2amsWxbl5SDmm5YbI+MbllomXuZqWZerKuLoZtqkaCRd19ilW9VYWxcaItgVW2glWlsioqKk4xzdISFh4RuaWpmg5pfVpKJVG+fZ26aaniqkmGaqZqChpOPepieZV2VnGxpenB0m6FzXpWrkF6LoH6Jo4Rej6N7YnJ6Y2B9j2FdkpNlco90d4+FiJGLk5Rxd5uHYW2IZl5uf3Bud3RtaXGOkH2Cj4yPmpuIdpGcgWqHi3CHl3tvgXhyhHt0hn93l5xycJyaeoCJdnqPiWxogI5rZX96aXuPe3WAjZGAepGKcYqSc3qWgW6MjGtyhm5qg3tlbox4Z3yUfnKOjHaJlIJyeoyOcGeAiW+AjWlumJF1io2ClJZ8g5OMiY+EdHmPknZrhI10eodtbI+Ma2x9gXV0g4J0eo6CcomQeniJhHyBfHl7gIN8dX2DeXmBfYaMdnGKjHl7hYB/hX97f4KEf3l/g3l6hoZ+e4GHhn9+g3+Bhn13gId+eoCBfICGf3d+h4B9hIB6goV6e4SAe4GBe4CEf32AgH+AgH5/f3+BgH9/gIF/f4CAf3+AgH9/gIB/f4B/f4CAf3+Af3+AgA=="]});var ad={};dg(ad,{ambient:()=>Dh,bark:()=>Rh,boing:()=>Ih,buzz:()=>Ds,chime:()=>tr,crunch:()=>jf,flap:()=>rd,lap:()=>Ch,muted:()=>fn,pant:()=>Zf,pour:()=>td,rustle:()=>er,scratch:()=>Ph,setMute:()=>Jf,shake:()=>$f,shutter:()=>nd,sniff:()=>Lh,snip:()=>id,snore:()=>ed,splash:()=>sd,step:()=>Qf,unlock:()=>yi});function yi(){try{if(!ne){ne=new(window.AudioContext||window.webkitAudioContext),ms=ne.createGain(),ms.gain.value=.7;let i=ne.createDynamicsCompressor();ms.connect(i),i.connect(ne.destination),Wo=ne.createBuffer(1,ne.sampleRate*2,ne.sampleRate);let t=Wo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}ne.state!=="running"&&ne.resume()}catch{}}function Jf(i){fn=i,ms&&(ms.gain.value=i?0:.7)}function Bn(i,t,e,n,s,r="bandpass",a=.004){let o=ne.createBufferSource();o.buffer=Wo,o.loop=!0;let l=ne.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=n;let c=ne.createGain();return T0(c,i,a,s,t),o.connect(l),l.connect(c),c.connect(ms),o.start(i,Math.random()),o.stop(i+t+.1),l}function Rh(i=1,t=!1){let e=[],n=.02;for(let s=0;s<i;s++){let r;do r=Math.random()*Th.length|0;while(r===w0);w0=r;let a=.97+Math.random()*.06,o=w_[r]/a;e.push([n,n+o,r,a]),n+=o+.07}if(ne&&!fn&&!t){Kf||(Kf=Th.map(s=>{let r=atob(s),a=ne.createBuffer(1,r.length,22050),o=a.getChannelData(0);for(let l=0;l<r.length;l++){let c=r.charCodeAt(l)/127.5-1;o[l]=Math.sign(c)*(Math.pow(256,Math.abs(c))-1)/255}return a}));for(let[s,,r,a]of e){let o=ne.createBufferSource(),l=ne.createGain();o.buffer=Kf[r],o.playbackRate.value=a,l.gain.value=1.05,o.connect(l),l.connect(ms),o.start(ne.currentTime+s)}}return e}function Qf(i=1){if(ne&&!fn){let t=ne.currentTime;Bn(t,.025,3600+Math.random()*1400,3,.05*i),Bn(t,.05,260,1,.1*i)}}function jf(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<3;t++)Bn(i+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function Ch(){if(ne&&!fn){let i=ne.currentTime;Bn(i,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,i+.07)}}function Zf(i){ne&&!fn&&Bn(ne.currentTime,.13,i?1700:1150,1.1,.05,"bandpass",.05)}function $f(i=1){if(ne&&!fn){let t=ne.currentTime;for(let e=0;e<13;e++)Bn(t+e*.085,.07,520+(e&1)*240,1.2,.22*i*(1-e/18),"bandpass",.02)}}function Ph(){ne&&!fn&&Bn(ne.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function td(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<42;t++)Bn(i+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function tr(){if(ne&&!fn){let i=ne.currentTime;[784,1047,1319].forEach((t,e)=>{let n=ne.createOscillator(),s=ne.createGain();n.type="sine",n.frequency.value=t,T0(s,i+e*.09,.01,.14,.5),n.connect(s),s.connect(ms),n.start(i+e*.09),n.stop(i+1)})}}function Ih(){ne&&!fn&&Bn(ne.currentTime,.12,300,1,.35)}function ed(i){ne&&!fn&&Bn(ne.currentTime,.9,i?210:330,1.6,.09,"bandpass",.45)}function nd(){ne&&!fn&&(Bn(ne.currentTime,.03,3e3,1,.3),Bn(ne.currentTime+.07,.04,2200,1,.25))}function er(){if(ne&&!fn)for(let i=0;i<6;i++)Bn(ne.currentTime+i*.06,.08,4200,1,.13,"bandpass",.02)}function Ds(i,t=0){if(!ne||!Ea&&!i)return;let e=ne.currentTime;if(!Ea){let n=ne.createGain();n.gain.value=0,n.connect(ms);let s=ne.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(n);let r=ne.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=ne.createOscillator();a.type="square",a.frequency.value=237;let o=ne.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=ne.createBufferSource();l.buffer=Wo,l.loop=!0;let c=ne.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=ne.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(n),r.start(),a.start(),l.start(),Ea={g:n,o:r,f:s}}Ea.g.gain.setTargetAtTime(i?.1:0,e,.04),Ea.o.frequency.setTargetAtTime(118-t*22,e,.05),Ea.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function id(){if(ne&&!fn){let i=ne.currentTime;Bn(i,.03,5200,5,.3),Bn(i+.055,.035,3700,6,.34)}}function Lh(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<4;t++)Bn(i+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function sd(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<5;t++)Bn(i+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,i+t*.03+.14)}}function rd(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<16;t++)Bn(i+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function Dh(i){if(!ne||!Ah&&!i)return;let t=ne.currentTime;if(!Ah){let e=ne.createGain();e.gain.value=0,e.connect(ms);let n=ne.createBufferSource();n.buffer=Wo,n.loop=!0,n.playbackRate.value=.5;let s=ne.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=ne.createGain();r.gain.value=.6;let a=ne.createOscillator(),o=ne.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(e),n.start(),a.start(),Ah={g:e}}Ah.g.gain.setTargetAtTime(i?.13:0,t,.6)}var ne,ms,Wo,fn,T0,Kf,w0,w_,Ea,Ah,A0=Zn(()=>{E0();fn=!1;T0=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};Kf=null,w0=-1,w_=Th.map(i=>atob(i).length/22050);Ea=null;Ah=null});var sS=fg(()=>{hs();Zm();Wf();x0();v0();b0();A0();Ps();var ue=i=>document.querySelector(i),Fh=Math.PI*2,Fe=(i=0,t=0,e=0)=>new X(i,t,e),nr=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ir=new URLSearchParams(location.search),vs=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,Wn={get(i,t){try{return JSON.parse(localStorage.getItem("sugar."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sugar."+i,JSON.stringify(t))}catch{}}},Us=ue("#c"),Nn;try{Nn=new ph({canvas:Us,antialias:!0,powerPreference:"high-performance"})}catch(i){throw ue("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",i}var Td={lite:{n:[5e4,7e4],seg:[4,5],dpr:1.5,sh:1024,min:.45,keep:.2},std:{n:[105e3,165e3],seg:[6,8],dpr:2,sh:2048,min:.4,keep:.06},ultra:{n:[19e4,28e4],seg:[8,9],dpr:2.5,sh:2048,min:.6,keep:.02}},pd=(()=>{let i=new URLSearchParams(location.search).get("dog");if(!i)try{i=JSON.parse(localStorage.getItem("sugar.model"))}catch{}return Td[i]?i:"std"})(),Ni=Td[pd],z0=Math.min(devicePixelRatio||1,Ni.dpr),Ur=1,Fr=z0;Nn.setPixelRatio(Fr);Nn.toneMapping=bo;Nn.toneMappingExposure=1.02;Nn.shadowMap.enabled=!0;Nn.shadowMap.type=Mr;var Hn=new dr;Hn.background=new ae(15327442);var T_=new ya(Nn);Hn.environment=T_.fromScene(new xh,.04).texture;Hn.environmentIntensity=.46;var We=new kn(38,1,.15,140),Xh=Fe(.62,.8,.46).normalize(),Qn=new Mo(16772306,2.15);Qn.castShadow=!0;Qn.shadow.mapSize.set(Ni.sh,Ni.sh);Object.assign(Qn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});Qn.shadow.bias=-.0012;Qn.shadow.normalBias=.035;Qn.shadow.radius=3;Hn.add(Qn,Qn.target);var md=new mo(15397631,13212266,.32);Hn.add(md);var A_={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},Br={},we=null,Ct=null,se;function R_(i){if(Br[i])return Br[i];let t=new Re;Hn.add(t);let e;return i==="groom"?e=_0(t):i==="walk"?e=S0(t):(e=y0(t),Object.assign(e,{root:t,treats:[],room:ps,light:A_,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),Br[i]=e}function Zo(){let i=innerWidth,t=innerHeight;Nn.setPixelRatio(Fr),Nn.setSize(i,t,!1),We.aspect=i/t,We.fov=i<t?46:36,We.updateProjectionMatrix()}addEventListener("resize",Zo);addEventListener("orientationchange",()=>setTimeout(Zo,250));Zo();var gd={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u6E05\u723D\u88DD\u6216\u8005\u5277\u6652"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u5C0D\u4F4F\u500B\u6D77\u5420"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},Ra=gd.home,C_={sugar:"Sugar",boy:"\u963F Boy"},hi="sugar",si={},qh={},rl=()=>hi==="sugar"?"boy":"sugar",$o=()=>C_[rl()],tl=i=>hi==="boy"?i+".boy":i,H0=(i,t)=>t==="boy"?i.replace(/ ?Sugar/g,"\u963F Boy"):i,Or=i=>H0(i,hi),ir=i=>H0(i,rl()),k0=i=>fe&&i!=="groom"?[...gd[i],["greet",ir("\u540C Sugar \u78B0\u9F3B")],["kiss",ir("\u540C Sugar \u4E92\u8214")],["catch",ir("\u8FFD\u5230 Sugar 3 \u6B21"),3]]:gd[i],gs={},Oh={},Hh=i=>we==="home"?i:i+"."+we;function Yh(){let i=Ra.filter(t=>(gs[t[0]]||0)>=(t[2]||1)).length;ue("#tn").textContent=i+"/"+Ra.length,ue("#tl").innerHTML=Ra.map(([t,e,n=1])=>{let s=Math.min(n,Math.floor(gs[t]||0));return`<li class="${s>=n?"ok":""}"><span>${e}</span><b>${s>=n?"\u5B8C\u6210":n>1?s+"/"+n:""}</b></li>`}).join("")}function $e(i,t){let e=Ra.find(r=>r[0]===i);if(!e)return;let n=e[2]||1;if(t!=null){let r=Oh[i]||(Oh[i]=[]);if(r.includes(t))return;r.push(t),Wn.set(Hh("sets"),Oh)}let s=gs[i]||0;s>=n||(gs[i]=s+1,Wn.set(Hh("prog"),gs),gs[i]>=n&&(dn("\u5B8C\u6210\uFF1A"+e[1]),tr()),(i!=="walk"||gs[i]%10===0||gs[i]>=n)&&Yh())}var R0;function dn(i){let t=ue("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(R0),R0=setTimeout(()=>t.classList.remove("on"),2300)}var ie=Fe(-13.4,.16,-11.4),O={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},Yt={yaw:.05,pitch:.1,dist:13,tgt:Fe(),drag:0,ty:2.5,boost:0},vn={x:0,y:0,run:!1,keys:{}},xd=200,G0=[],wa=[];{let i=1,t=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<xd;e++){let n=t()*Fh,s=e/xd,r=1.12*Math.sqrt(t())*(1-.35*s*s);G0.push([Math.cos(n)*r,.22+.62*s+.12*(1-r),Math.sin(n)*r,t()*6])}}var Xo=new _e,yd=new Gn,C0=new Kn;function kh(){if(we!=="home")return;let i=Math.floor(Ct.food.level*xd),t=0;for(let e=0;e<i;e++){let n=G0[e];Xo.compose(Fe(Ct.food.x+n[0],n[1]+.05,Ct.food.z+n[2]),yd.setFromEuler(C0.set(n[3],n[3]*2,0)),Fe(1,.72,1)),Ct.kib.setMatrixAt(t++,Xo)}for(let e of wa)Xo.compose(e.p,yd.setFromEuler(C0.set(e.a,e.a*1.3,0)),Fe(1,.72,1)),t<260&&Ct.kib.setMatrixAt(t++,Xo);Ct.kib.count=t,Ct.kib.instanceMatrix.needsUpdate=!0}var Ta=-1;function P_(){if(!(Ta>=0)){if(Ct.food.level>.8){dn("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}Ta=0,dn("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),td(),$e("call")}}function I_(i){if(we==="home"){if(Ta>=0){Ta+=i;let t=Ct.scoop,e=Ta,n=Rt(0,.45,e)*(1-Rt(2,2.6,e));if(t.visible=!0,t.position.set(Ct.food.x+Ft(9,1.5,n),Ft(13,4.4,n),Ct.food.z),t.rotation.z=1.95*Rt(.35,.75,e)*(1-Rt(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)wa.push({p:Fe(Ct.food.x+.25+(Math.random()-.5)*.6,3.9,Ct.food.z+(Math.random()-.5)*.6),v:Fe((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});Ct.food.level=Math.min(1,Ct.food.level+i*.85)}e>2.7&&(Ta=-1,t.visible=!1),kh()}if(wa.length){for(let t=wa.length-1;t>=0;t--){let e=wa[t];e.v.y-=60*i,e.p.addScaledVector(e.v,i),e.a+=i*9,e.p.y<.25+.6*Ct.food.level&&wa.splice(t,1)}kh()}}}var V0=new Xi(.13,.9,6,12),W0=new un({color:11821615,roughness:.7});function L_(i,t){i.open=!0,i.t=0,er(),$e("gift",t);let e=new Qt(V0,W0);e.castShadow=!0;let n=Math.atan2(ie.x-i.x,ie.z-i.z)+.5;e.position.set(i.x,i.base+i.h,i.z),Ct.root.add(e),Ct.treats.push({m:e,v:Fe(Math.sin(n)*4.6,11,Math.cos(n)*4.6),g:Ct.studio&&i.z<-8&&i.x<0?.16:0})}function D_(i,t,e){let n=new Qt(V0,W0);n.castShadow=!0,n.position.set(i,t,e),Ct.root.add(n);let s=O.yaw+(Math.random()-.5);Ct.treats.push({m:n,v:Fe(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:Ct.groundAt?Ct.groundAt(i,e):0})}var al=70,Ad=new ze,Ko=new Float32Array(al*3).fill(-50),vd=Array.from({length:al},()=>Fe()),qo=new Float32Array(al);Ad.setAttribute("position",new Oe(Ko,3));var Rd=new Za(Ad,new ca({color:14129830,size:.13,transparent:!0,opacity:.75}));Rd.frustumCulled=!1;Hn.add(Rd);var N_=0;function P0(i,t,e=14129830){Rd.material.color.setHex(e);let n=N_++%al;Ko.set([i.x,i.y,i.z],n*3),vd[n].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),qo[n]=.8}function U_(i){let t=0;for(let e=0;e<al;e++)if(qo[e]>0){t=1,qo[e]-=i,vd[e].y-=16*i;for(let n=0;n<3;n++)Ko[e*3+n]+=vd[e].getComponent(n)*i;(qo[e]<=0||Ko[e*3+1]<0)&&(Ko[e*3+1]=-50,qo[e]=0)}t&&(Ad.attributes.position.needsUpdate=!0)}var F_={sit:1,lie:1,sleep:1,beg:1,belly:1};function ln(i,t={}){if(!se||!O.playing)return;yi();let e=O.act;if(!(e&&e.n==="jump")){if(O.idle=0,O.auto=null,F_[i]&&i!=="belly"&&O.rest===i&&!e){O.rest=null;return}if(i==="sit"||i==="lie"||i==="sleep"||i==="beg"){O.act=null,O.rest=i,O.restT=0,fe&&fe.react(i),i==="beg"&&$e("beg");return}i==="bark"&&(Md=Rh(2,hi!=="sugar"),hi!=="sugar"&&!I0&&(I0=1,dn("\u963F Boy \u672A\u6709\u81EA\u5DF1\u5605\u53EB\u8072\u9304\u97F3\uFF0C\u6240\u4EE5\u7121\u8072")),K0.bark=Md[1][1]+.12,we==="walk"&&(Ct.scare(ie.x,ie.z,13,Ct.onScare),ie.x<-5&&$e("bark")),we==="home"&&(Ct.food.level<.8&&Math.hypot(ie.x-Ct.food.x,ie.z-Ct.food.z)<14||Ct.food.level<.12)&&P_()),fe&&fe.react(i),i==="shake"&&$f(),i==="jump"&&(O.rest=null),["roll","dig","eat","drink","treat","open"].includes(i)&&(O.rest=null),O.act={n:i,t:0,k:0,...t}}}var X0=0,q0=[["greet","\u78B0\u9F3B"],["kiss","\u4E92\u8214"],["chase","\u8FFD\u4F62"]];function Y0(i){if(!(!fe||Ct.fixed||!O.playing)){if(yi(),O.held&&Jh(),X0=(q0.findIndex(t=>t[0]===i)+1)%3,i==="chase"){O.act=null,O.rest=null,fe.chase(),dn(ir(vs?"\u63A8\u76E1\u6416\u687F\u5FEB\u8DD1\uFF0C\u8FFD Sugar":"\u64B3\u4F4F Shift \u5FEB\u8DD1\uFF0C\u8FFD Sugar"));return}Math.hypot(fe.pos.x-ie.x,fe.pos.z-ie.z)<8.5&&fe.clear()?(fe.hold(4),Cd(i)):fe.visit(i,!0)||dn(ir("\u884C\u958B\u5C11\u5C11\uFF0C\u7B49 Sugar \u904E\u5230\u569F"))}}function Cd(i,t=0){Lr(fe.pos.x,fe.pos.z,$s,()=>{let e=Math.hypot(fe.pos.x-ie.x,fe.pos.z-ie.z);if(Math.abs(e-$s)>.7&&t<3){fe.hold(4),Cd(i,t+1);return}if(Math.abs(e-$s)>1.4){fe.b.hold=0,t<4&&!fe.visit(i,!0,4)&&dn("\u884C\u958B\u5C11\u5C11\uFF0C\u5462\u5EA6\u592A\u8FEB");return}O.act={n:i,t:0,k:-1},fe.act(i),O.happy=1})}var Md=[],I0=0,K0={...ko,bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function Kh(){let i=Fe(Math.sin(O.yaw),0,Math.cos(O.yaw)),t=ie.x+i.x*2.2,e=ie.z+i.z*2.2,n=(a,o)=>Math.hypot(a-t,o-e);if(O.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+O.held.name,f:Jh};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};if(Ct.treats.forEach(a=>r(n(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>Lr(a.m.position.x,a.m.position.z,2.35,()=>ln("treat",{t0:a}))})),Ct.food.level>.03&&r(n(Ct.food.x,Ct.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>Lr(Ct.food.x,Ct.food.z,3.02,()=>ln("eat"))}),r(n(Ct.water.x,Ct.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>Lr(Ct.water.x,Ct.water.z,3.02,()=>ln("drink"))}),Ct.items.forEach(a=>r(n(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>Lr(a.x,a.z,2.3,()=>ln("grab",{it:a}))})),Ct.gifts.forEach((a,o)=>{a.open||r(n(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>ln("open",{g:a,i:o})})}),Ct.mounds.forEach(a=>{a.done||r(n(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>Lr(a.x,a.z,2.2,()=>ln("dig",{md:a}))})}),Ct.sniff.forEach((a,o)=>r(n(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>Lr(a.x,a.z,a.r+2.5,()=>ln("sniff",{sn:a,i:o}))})),fe&&!Ct.fixed&&fe.b.flee<=0){let a=q0[X0];r(n(fe.pos.x,fe.pos.z)-.4,3.6,{l:a[1],d:a[1]+`\uFF08${$o()}\uFF09`,f:()=>Y0(a[0])})}return s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>ln("lick")}}function Lr(i,t,e,n){O.rest=null,O.act=null;let s=Math.atan2(i-ie.x,t-ie.z);O.auto={x:i-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:i,fz:t,cb:n,t:0}}function Jh(){let i=O.held;if(!i)return;O.held=null,i.held=!1,Ct.root.attach(i.o);let t=i.o.getWorldPosition(Fe());i.x=t.x,i.z=t.z,i.cy=t.y,i.vy=0,i.vx=Math.sin(O.yaw)*2,i.vz=Math.cos(O.yaw)*2;let e=Ct.bed;Math.hypot(i.x-e.x,i.z-e.z)<e.r+.6&&(i.x=e.x+(i.x-e.x)*.4,i.z=e.z+(i.z-e.z)*.4,i.vx=i.vz=0,$e("bed",i.name),dn(i.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var J0=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],Gh=i=>{O.outfit=i,se.outfit(i),ue("#wn").textContent=J0[i]};function Pd(i){O.want=i,O.outfit=i,se.outfit(i),ue("#wn").textContent=J0[i],Wn.set(tl("outfit"),i),i&&O.playing&&$e("wear",i),i===1&&O.playing&&$e("vest")}var O_=()=>{let i=se.off;for(let t in i)i[t]=0},Jt=(i,t)=>{se.off[i]=(se.off[i]||0)+t},L0={HL:0,FL:.25,HR:.5,FR:.75},B_={HL:0,FL:.5,HR:.5,FR:1},zn=0,D0=0,od=Fe(),Aa=Fe(),Nr=0,Vh=Fe();function z_(i){if(Ct.fixed){O.speed=0,O.vyaw=0;return}let t=vn.x,e=vn.y,n=vn.keys;(n.KeyA||n.ArrowLeft)&&(t-=1),(n.KeyD||n.ArrowRight)&&(t+=1),(n.KeyW||n.ArrowUp)&&(e+=1),(n.KeyS||n.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(vn.run||n.ShiftLeft||n.ShiftRight),a=null,o=0;if(s>.12&&O.playing)O.idle=0,O.auto=null,O.act&&O.act.n!=="jump"&&O.act.n!=="bark"&&O.act.n!=="lick"&&(O.act=null),O.rest&&O.rest!=="beg"&&(O.rest=null),O.rest==="beg"&&(O.rest=null),a=Yt.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Ft(2.6,7.6,s);else if(O.auto){let l=O.auto,c=Math.hypot(l.x-ie.x,l.z-ie.z);l.t+=i;let h=Math.atan2(l.fx-ie.x,l.fz-ie.z);if(c<.22||l.t>2.2){O.speed=He(O.speed,0,14,i);let d=nr(h-O.yaw);O.yaw+=d*Math.min(1,i*9),Math.abs(d)<.08&&(O.auto=null,l.cb());return}if(a=Math.atan2(l.x-ie.x,l.z-ie.z),Math.abs(nr(a-h))>1.9&&c<2.2){O.yaw+=nr(h-O.yaw)*Math.min(1,i*7);let d=3*i;ie.x+=Math.sin(a)*d,ie.z+=Math.cos(a)*d,O.speed=He(O.speed,-3,8,i);return}o=Math.min(6,2+c*3)}if(a!=null){let l=nr(a-O.yaw),c=r?5.5:7.5;O.vyaw=He(O.vyaw,$t(l*8,-c,c),14,i),O.yaw+=O.vyaw*i,o*=Ft(.25,1,Rt(-.2,.75,Math.cos(l)))}else O.vyaw=He(O.vyaw,0,12,i);O.speed=He(O.speed,o,o>O.speed?5:9,i),Math.abs(O.speed)<.03&&(O.speed=0),ie.x+=Math.sin(O.yaw)*O.speed*i,ie.z+=Math.cos(O.yaw)*O.speed*i}function Q0(i,t){for(let e of[1,-1]){let n=i.x+Math.sin(t)*e,s=i.z+Math.cos(t)*e,r=.95,a=0,o=0;for(let h of Ct.col)if(h.r){let u=n-h.x,d=s-h.z,f=Math.hypot(u,d),g=r+h.r;f<g&&f>1e-4&&(a+=u/f*(g-f),o+=d/f*(g-f))}else{let u=$t(n,h.x0,h.x1),d=$t(s,h.z0,h.z1),f=n-u,g=s-d,M=Math.hypot(f,g);M<r&&(M>1e-4?(a+=f/M*(r-M),o+=g/M*(r-M)):o+=h.z1-s+r)}if(Ct.lim){let h=Ct.lim;a+=$t(n+a,h.x0,h.x1)-(n+a),o+=$t(s+o,h.z0,h.z1)-(s+o),i.x+=a,i.z+=o;continue}let l=ps.x-1.7,c=ps.z-1.7;a+=$t(n+a,-l,l)-(n+a),o+=$t(s+o,-c,c)-(s+o),n+a<-5.6&&n+a>-22.4&&s+o<-17.2&&(o+=-17.2-(s+o)),i.x+=a,i.z+=o}}var H_=(i,t,e=1.05)=>{if(Ct.lim?i<Ct.lim.x0||i>Ct.lim.x1||t<Ct.lim.z0||t>Ct.lim.z1:Math.abs(i)>ps.x-1.7||Math.abs(t)>ps.z-1.7||i<-5.6&&i>-22.4&&t<-17.2)return!1;for(let n of Ct.col)if(n.r?Math.hypot(i-n.x,t-n.z)<n.r+e:Math.hypot(i-$t(i,n.x0,n.x1),t-$t(t,n.z0,n.z1))<e)return!1;return!0},k_=()=>{Ct.fixed||Q0(ie,O.yaw)};function j0(i,t){if(Ct.groundAt)return Ct.groundAt(i,t);let e=Math.hypot(i-Ct.bed.x,t-Ct.bed.z),n=0;Math.abs(i+14)<5.6&&Math.abs(t+12)<3.6&&(n=.16);let s=Ct.rug;return Math.abs(i-s.x)<s.w/2&&Math.abs(t-s.z)<s.d/2&&(n=.16),Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2&&(n=.16),e<4.6&&(n=Ft(.78,0,Rt(2.3,4.6,e))+.95*Math.exp(-(((e-3.3)/.75)**2))),n}var Z0=()=>j0(ie.x,ie.z),G_=i=>Math.hypot(ie.x-Ct[i].x,ie.z-Ct[i].z);function V_(i){O_();let t=O.act,e=O.rest?Qe[O.rest]:ds,n=O.rest?6:9,s=O.speed,r=$t(Math.abs(s)/2.2),a=Rt(8,15,s),o=Ft(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Ft(.62,.42,a);if(O.gait=(O.gait+o*i*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let S=Math.min(2.25,Math.abs(s)*l/o);for(let x in L0){let y=(O.gait+Ft(L0[x],B_[x],Rt(4,9,s)))%1,D,_=0,H=0;if(y<l)D=.5-y/l,H=Ft(-.05,.35*(x[0]==="H"?1.2:1),Rt(.55,1,y/l));else{let V=(y-l)/(1-l);D=-.5+V*V*(3-2*V),_=Math.sin(Math.PI*Math.pow(V,.8))*Ft(.42,.85,a),H=Ft(.9,-.15,V)}Jt(x+"z",D*S*r+(x[0]==="F"?.12*a:0)),Jt(x+"y",_*r),Jt(x+"a",H*r)}let P=O.gait*Fh*2;Jt("y",(Math.sin(P)*Ft(.045,.12,a)-.1*a)*r),Jt("pitch",Math.sin(P*(a>.5?.5:1)+1)*Ft(.015,.055,a)*r),Jt("roll",Math.sin(O.gait*Fh)*.035*r*(1-a)),Jt("spineYaw",Math.sin(O.gait*Fh)*.05*r+$t(O.vyaw*.06,-.3,.3)),Jt("neck",Ft(.1,.28,a)*r+Math.sin(P+1)*.03*r),Jt("head",-.16*a*r),Jt("ear",(Math.sin(P+2)*.22+.12)*a),Jt("jaw",.32*a),Jt("tongue",.55*a);let w=Math.floor(O.gait*4);if(w!==D0&&(D0=w,Qf(Ft(.6,1,a)),O.playing)){$e("walk");for(let[x,y]of Ct.puddles.entries())if(Math.hypot(ie.x-y.x,ie.z-y.z)<y.r+.6){sd(),$e("puddle",x);let D=Math.min(1.6,.5+Math.abs(O.speed)*.08);for(let _=0;_<7;_++)P0(Fe(ie.x+(Math.random()-.5)*1.4,.1,ie.z+(Math.random()-.5)*1.6),Fe((Math.random()-.5)*D,0,(Math.random()-.5)*D),13624042);break}}}O.happy=He(O.happy,.35,.12,i);let c=O.happy+a*.4,h=Ft(8,17,$t(O.happy));O.rest==="sleep"&&(c=0),Jt("tail",.25*O.happy),Jt("tailYaw",Math.sin(zn*h)*c*.75),O.happy>.7&&Jt("spineYaw",Math.sin(zn*h)*.035*O.happy);let u=!t&&!O.held&&O.rest!=="sleep";if(O.pant=He(O.pant,u&&(O.rest==="sit"||O.happy>.75||O.warm>0)?1:0,3,i),O.warm=Math.max(0,(O.warm||0)+(a>.5?i*2:-i*.5)),O.warm=Math.min(O.warm,8),O.pant>.05){let S=Math.sin(zn*15);Jt("jaw",(.6+.06*S)*O.pant),Jt("tongue",(.62+.05*S)*O.pant),Jt("chest",.008*S*O.pant),O.playing&&Math.floor(zn*4.77)!==O.pi&&(O.pi=Math.floor(zn*4.77),O.pant>.6&&Zf(O.pi&1))}O.held&&(Jt("jaw",.42),Jt("head",-.1));let d=0,f=0;if(od.multiplyScalar(Math.exp(-7*i)),t){t.t+=i;let S=t.t,P=K0[t.n],w=Rt(0,.18,S)*(1-Rt(P-.2,P,S)),x=(y,D)=>{let _=Math.floor(S*y);_!==t.k&&(t.k=_,D(_))};if(t.n==="bark"){let y=0;for(let[D,_]of Md)S>D&&S<_&&(y=Math.pow(Math.sin(Math.PI*Math.pow((S-D)/(_-D),.8)),.7));Jt("jaw",y*.75),Jt("neck",-.16*y-.1*w),Jt("head",-.12*w),Jt("ear",.5*y),Jt("pitch",-.03*y),Jt("y",.05*y),O.happy=Math.max(O.happy,.7)}else if(ko[t.n])Xf(Jt,t.n,S,w,1),O.happy=1,x(1.3,()=>t.n==="greet"?Lh():Ch()),S>.3&&S<P-.3&&!(fe&&fe.b.act&&fe.b.act.n===t.n)?O.act=null:S>1.4&&!t.ok&&(t.ok=1,$e(t.n));else if(t.n==="shake"){let y=Math.sin(S*46),D=Math.sin(S*46-1.1),_=w*(1-S/P*.4);Jt("roll",D*.2*_),Jt("headRoll",y*.62*_),Jt("neckYaw",Math.sin(S*46-.4)*.16*_),Jt("ear",Math.abs(y)*1.1*_),Jt("spineYaw",D*.1*_),Jt("tailYaw",D*.8*_),Jt("lid",.8*w);let H=Math.cos(O.yaw),V=-Math.sin(O.yaw);od.set(H*y,.18,V*y).multiplyScalar(.75*_)}else if(t.n==="lick"){let y=S%1.2/1.2;Jt("jaw",.28*Math.sin(y*Math.PI)*w),Jt("lick",Math.sin(y*Math.PI)**1.5*w),Jt("tongue",.5*Math.sin(y*Math.PI)*w),Jt("head",-.06*w)}else if(t.n==="wash"){e=Qe.wash;let y=Math.sin(S*11);Jt("FRy",y*.2),Jt("FRz",Math.cos(S*11)*.1),Jt("head",.16*y),Jt("headRoll",.08*y),Jt("lid",.75*w),Jt("lick",Math.max(0,Math.sin(S*5.5))*.5),Jt("jaw",.1),n=7}else if(t.n==="roll"){if(e=S<.45?Qe.lie:S<P-.5?Qe.belly:Qe.lie,n=S<.45?9:7,e===Qe.belly){let y=Math.sin((S-.9)*7);Jt("roll",y*.42),Jt("spineYaw",Math.cos((S-.9)*7)*.24);for(let[D,_]of[["FL",0],["FR",2],["HL",1],["HR",3]])Jt(D+"y",Math.sin(S*8+_)*.22),Jt(D+"z",Math.cos(S*7+_)*.2);Jt("ear",-.4)}O.happy=1}else if(t.n==="dig"){e=Qe.dig;let y=S*17;Jt("FLz",.75+.55*Math.sin(y)),Jt("FLy",Math.max(0,Math.cos(y))*.5),Jt("FRz",.75-.55*Math.sin(y)),Jt("FRy",Math.max(0,-Math.cos(y))*.5),Jt("chest",.03*Math.sin(y)),Jt("roll",.03*Math.cos(y)),x(5.4,()=>{Ph();let _=Fe(ie.x+Math.sin(O.yaw)*1.6,ie.y+.1,ie.z+Math.cos(O.yaw)*1.6);if(N0()||t.md||we==="walk"&&ie.x>8)for(let H=0;H<4;H++)P0(_,Fe(-Math.sin(O.yaw),0,-Math.cos(O.yaw)),we==="walk"?7031860:void 0)});let D=t.md;D&&S>1.9&&!D.done&&(D.done=!0,D.o.scale.y=.1,D_(D.x,.5,D.z),$e("mound",Ct.mounds.indexOf(D)),tr(),O.happy=1)}else if(t.n==="sniff")e=Qe.eat,n=6,Jt("neck",-.42+.05*Math.sin(S*13)),Jt("head",-.05+.05*Math.sin(S*17)),Jt("headYaw",.16*Math.sin(S*2.6)),x(1.3,()=>Lh()),S>1.2&&t.sn&&($e("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,O.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=Qe.eat,n=8,S>.45){if(t.n==="drink"){let y=Math.max(0,Math.sin(S*20));Jt("jaw",.16+.1*y),Jt("tongue",.1+.32*y),Jt("head",.05*y),x(3.2,()=>Ch())}else{let y=Math.sin(S*21);Jt("jaw",.16+.16*y),Jt("head",.045*Math.sin(S*10.5)),Jt("neck",.05*Math.sin(S*5)),x(3.3,()=>jf())}if(t.n==="eat"){let y=Ct.food.level;Ct.food.level=y-i*.24<.07?0:y-i*.24,kh(),Ct.food.level<=.02&&y>.02&&($e("food"),dn("\u98DF\u6652\u5587\uFF0C\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"))}t.n==="treat"&&t.t0&&S>.9&&(Ct.root.remove(t.t0.m),Ct.treats.splice(Ct.treats.indexOf(t.t0),1),t.t0=null,$e("treat"),O.happy=1)}S>P&&(t.n==="drink"&&$e("water"),t.n!=="treat"&&(O.next="lick"))}else if(t.n==="open")Jt("neck",.5*w),Jt("head",.15*Math.sin(S*14)*w),Jt("FRy",.8*w),Jt("FRz",.7*w),S>.4&&!t.g.open&&L_(t.g,t.i),O.happy=1;else if(t.n==="grab"){if(e=Qe.eat,n=11,Jt("jaw",.5*Rt(.1,.3,S)),S>.42&&!O.held){let y=t.it;y.held=!0,O.held=y,se.B.jaw.attach(y.o),y.o.position.set(0,.14,.62),y.o.quaternion.identity(),y.name==="\u62D6\u978B"&&y.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(S<.16?Jt("y",-.55*Rt(0,.14,S)):(t.go||(t.go=1,O.jumpV=15.5),e=Qe.jump,n=16,O.jumpV-=46*i,O.jumpY+=O.jumpV*i,Jt("ear",-O.jumpV*.05),O.jumpY<=0&&(O.jumpY=0,O.act=null,Ih(),Jt("y",-.4),O.land=.22)));if(O.act&&S>P){let y=O.next;if(O.next=null,O.act=null,y&&ln(y),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let D={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||N0()?$e(D):we==="home"&&dn("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&we==="groom"&&Z_()}}}if(O.land>0&&(O.land-=i,Jt("y",-.35*Math.sin($t(O.land/.22)*Math.PI))),O.rest==="sleep"&&(O.restT=(O.restT||0)+i,Jt("y",Math.sin(zn*1.7)*.02),Jt("chest",Math.sin(zn*1.7)*.03),Math.floor(zn*1.7/Math.PI)!==O.sn&&(O.sn=Math.floor(zn*1.7/Math.PI),ed(O.sn&1)),O.restT>4&&G_("bed")<3&&$e("nap")),O.rest==="beg"&&(O.restT=(O.restT||0)+i,Jt("FLy",Math.sin(zn*7)*.12),Jt("FRy",-Math.sin(zn*7)*.12),Jt("roll",Math.sin(zn*2.3)*.03),O.restT>5&&(O.rest="sit")),Nr>0){Nr-=i;let S=Rt(0,.3,Nr);Jt("lid",.75*S),Jt("headRoll",.13*Math.sin(zn*3)*S),Jt("head",-.08*S),O.happy=1}let g=O.look;g.t-=i;let M=!t&&O.rest!=="sleep"&&Nr<=0&&!Dn&&Wh<=0;if(g.t<0){g.t=1.6+Math.random()*2.8;let S=Math.random();g.mode=fe&&S<.45?"boy":O.playing?S<.55?"cam":"rand":"cam",g.rx=(Math.random()-.5)*1.3,g.ry=(Math.random()-.5)*.3,g.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let p=0,m=0;if(M){if((g.mode==="cam"||g.mode==="boy"&&fe)&&r<.5){let S=se.world("head"),P=Fe().copy(g.mode==="boy"?fe.D.world("head"):We.position).sub(S),w=nr(Math.atan2(P.x,P.z)-O.yaw);Math.abs(w)<1.9&&(p=$t(w,-1.05,1.05),m=-$t(Math.atan2(P.y,Math.hypot(P.x,P.z)),-.5,.55)*.8)}else r<.5&&(p=g.rx,m=g.ry);Jt("headRoll",g.roll*(1-r)*(O.rest!=="beg"?1:0))}g.r=He(g.r||0,se.off.headRoll||0,t?40:6,i),se.off.headRoll=g.r,g.x=He(g.x,p,5,i),g.y=He(g.y,m,5,i),we==="walk"&&O.rest==="sit"&&O.playing&&ie.x<-5.5?(O.seaT=(O.seaT||0)+i,O.seaT>2.5&&$e("sea")):O.seaT=0,!t&&!O.rest&&O.speed===0&&!O.auto&&O.playing&&we!=="groom"&&(O.idle+=i,O.idle>7&&(O.rest="sit")),O.ground=He(O.ground,Z0(),14,i),ie.y=O.ground,se.root.position.set(ie.x,ie.y+O.jumpY,ie.z),se.root.rotation.y=O.yaw,se.to(e,n,i),se.solve(zn,i,g);let v=Fe().subVectors(se.root.position,Vh).divideScalar(Math.max(i,.004));Vh.copy(se.root.position);let C=se.furMat.uniforms;Aa.lerp(v,1-Math.exp(-9*i)),C.uSway.value.set(-Aa.x*.022+Math.sin(zn*1.3)*.012,-Aa.y*.02,-Aa.z*.022).add(od),C.uPet.value.w=He(C.uPet.value.w,Nr>.3?1:0,10,i)}var N0=()=>{let i=Ct.rug;return Math.abs(ie.x-i.x)<i.w/2&&Math.abs(ie.z-i.z)<i.d/2},ld=0;function W_(i){ld-=i;for(let t of Ct.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*i,t.cy+=t.vy*i;let o=U0(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=ie.x+Math.sin(O.yaw)*o,c=ie.z+Math.cos(O.yaw)*o,h=t.x-l,u=t.z-c,d=Math.hypot(h,u),f=1.35;if(d<f&&O.jumpY<1){t.x=l+h/d*f,t.z=c+u/d*f;let g=Math.max(5,Math.abs(O.speed)*1.55);ld<0&&Math.abs(O.speed)>1&&(t.vx=h/d*g+Math.sin(O.yaw)*g*.5,t.vz=u/d*g+Math.cos(O.yaw)*g*.5,ld=.5,Ih(),$e("ball"),O.happy=1,g>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of Ct.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=$t(t.x,o.x0,o.x1),c=$t(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,d=t.z-c,f=Math.hypot(u,d);if(f<h&&f>1e-4){let g=u/f,M=d/f;t.x=l+g*h,t.z=c+M*h;let p=t.vx*g+t.vz*M;p<0&&(t.vx-=1.6*p*g,t.vz-=1.6*p*M)}}}if(Ct.lim){let o=Ct.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let d=$t(t[l],h,u);d!==t[l]&&(t[l]=d,t[c]*=-.6)}}let e=(Ct.lim?300:ps.x)-.5-t.r,n=Ct.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:ps.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>n&&(t.z=Math.sign(t.z)*n,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*i);t.x+=t.vx*i,t.z+=t.vz*i,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(yd.setFromAxisAngle(Fe(t.vz/s,0,-t.vx/s),s*i/t.r));let a=U0(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of Ct.treats)t.v&&(t.v.y-=42*i,t.m.position.addScaledVector(t.v,i),t.m.rotation.x+=i*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of Ct.gifts)if(t.open&&t.t<1.2){t.t+=i;let e=t.t;t.lid.position.set(t.s*1.05*Rt(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*Rt(.05,.6,e)}}var U0=(i,t)=>{if(Ct.groundAt)return Ct.groundAt(i,t);if(Math.hypot(i-Ct.bed.x,t-Ct.bed.z)<2.4)return .8;let n=Ct.rug;return Math.abs(i-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2||Math.abs(i+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function X_(i){let t=O.speed>2&&Yt.drag<=0;if(Yt.drag-=i,t&&(vn.x||vn.y)){let u=nr(O.yaw+Math.PI-Yt.yaw);Math.abs(u)<2.5&&(Yt.yaw+=u*Math.min(1,i*.75))}let e=O.rest==="lie"||O.rest==="sleep"||O.act&&O.act.n==="roll"?1.35:O.rest==="sit"||!O.playing?2.45:2.6;Yt.ty=He(Yt.ty,e,4,i);let n=fe&&O.act&&ko[O.act.n]&&fe.b.act;if(Yt.two=He(Yt.two||0,n?1:0,4,i),!n)Yt.side=null;else if(Yt.drag<=0){if(Yt.side==null){let u=(ie.x+fe.pos.x)/2,d=(ie.z+fe.pos.z)/2,f=1e9;for(let g of[1.57,-1.57,1.1,-1.1,2.04,-2.04,.7,-.7,2.44,-2.44]){let M=O.yaw+g,p=Math.abs(nr(M-Yt.yaw))*.5+Math.abs(Math.abs(g)-1.57)*1.5;for(let m of[-1.6,0,1.6])for(let v=2;v<=12;v++){let C=Yt.dist*v/12,S=u+Math.sin(O.yaw)*m+Math.sin(M)*C,P=d+Math.cos(O.yaw)*m+Math.cos(M)*C,w=1.9+C*Math.sin(Yt.pitch);if(Math.abs(S)>Ct.room.x||Math.abs(P)>Ct.room.z){p+=.15;continue}if(Ct.col.some(x=>w<x.h&&(x.r?Math.hypot(S-x.x,P-x.z)<x.r+.3:S>x.x0-.3&&S<x.x1+.3&&P>x.z0-.3&&P<x.z1+.3))){p+=1.5;break}}p<f&&(f=p,Yt.side=M)}Yt.hi=f>1.5+.8}Yt.yaw+=nr(Yt.side-Yt.yaw)*Math.min(1,i*3.2)}let s=Yt.two*($s/2-.4);if(Yt.turn>.001){let u=Yt.turn*Math.min(1,i*6);Yt.yaw+=u,Yt.turn-=u}Yt.tgt.set(He(Yt.tgt.x,ie.x+Math.sin(O.yaw)*(.4+s),11,i),He(Yt.tgt.y,ie.y+Yt.ty+O.jumpY*.75,9,i),He(Yt.tgt.z,ie.z+Math.cos(O.yaw)*(.4+s),11,i));let r=Yt.dist*(We.aspect<1?1+.24*Yt.two:1),a=0,o=u=>{let d=Math.cos(u),f=Math.sin(Yt.yaw)*d,g=Math.sin(u),M=Math.cos(Yt.yaw)*d;for(let p=2;p<=14;p++){let m=r*p/14,v=Yt.tgt.x+f*m,C=Yt.tgt.y+g*m,S=Yt.tgt.z+M*m;if(Math.abs(v)>Ct.room.x||Math.abs(S)>Ct.room.z)break;for(let P of Ct.col)if(!(C>P.h||P.r<1&&P.h>5)&&(P.r?Math.hypot(v-P.x,S-P.z)<P.r+.35:v>P.x0-.4&&v<P.x1+.4&&S>P.z0-.4&&S<P.z1+.4))return!0}return!1};for(;O.playing&&a<1.1&&Yt.pitch+a<1.35&&o(Yt.pitch+a);)a+=.1;n&&Yt.hi&&(a=Math.max(a,.5)),Yt.ex=He(Yt.ex||0,a,5,i);let l=Math.min(1.4,Yt.pitch+Yt.ex),c=Math.cos(l),h=Fe(Math.sin(Yt.yaw)*c,Math.sin(l),Math.cos(Yt.yaw)*c);if(h.y<0&&(r=Math.min(r,(Yt.tgt.y-.35)/-h.y)),Yt.r=He(Yt.r??r,r,r<(Yt.r??r)?18:5,i),We.position.copy(Yt.tgt).addScaledVector(h,Yt.r),O.playing)We.lookAt(Yt.tgt.x,Yt.tgt.y+.15-(we==="groom"?Yt.r*(We.aspect<1?.085:.05):0),Yt.tgt.z);else{let u=We.aspect<1?0:Yt.r*.2,d=Fe(Math.cos(Yt.yaw),0,-Math.sin(Yt.yaw)),f=Yt.tgt.clone().addScaledVector(d,-u);f.y+=We.aspect<1?-Yt.r*.13:0,We.position.addScaledVector(d,-u),We.lookAt(f)}Ct.cut(We.position)}var _d=1;function q_(){let i=se.furMat.uniforms,t=Nn.domElement.height,e=2*Math.tan(We.fov*Math.PI/360)/t;i.uPx.value=e;let n=4.5/(Yt.r*e)/1500,s=$t(Ur*$t(n*1.25,.35,1),.22,1);if(se.fur.geometry.instanceCount=Math.floor(se.strands.count*s),i.uWide.value=Math.min(1.9,Math.pow(s,-.62))*_d,se.fur.visible=!0,i.uKeep.value=Ni.keep,fe){let r=fe.D,a=r.furMat.uniforms,o=Fe(fe.pos.x,fe.pos.y+2.2,fe.pos.z),l=Math.max(3,o.distanceTo(We.position)),c=4.5/(l*e)/1500,h=$t(Ur*$t(c*1.25,.25,1),.18,1)*.62,u=o.project(We),d=4/l;r.fur.visible=u.z<1&&Math.abs(u.x)<1+d*3/We.aspect&&Math.abs(u.y)<1+d*3,a.uPx.value=e,r.fur.geometry.instanceCount=Math.floor(r.strands.count*h),a.uWide.value=Math.min(2.4,Math.pow(h,-.62))*_d,a.uKeep.value=Ni.keep}}var cd=0,Nh=0,Bh=[],zh=!1,Jo=2;function Y_(i){if(document.hidden||i>.4)return;if(Jo>0){Jo-=i;return}if(cd++,Nh+=i,Nh<1.4)return;let t=Nh/cd*1e3;if(cd=Nh=0,window.__ms=t,!(zh||t<22)){if(Bh.push(t),Bh.length>=3&&t>Bh[0]*.88){Ur=1,Fr=z0,zh=!0,Zo();return}Ur>Ni.min+.05?Ur=Math.max(Ni.min,Ur-.2):Fr>1.25?(Fr=Math.max(1.25,Fr-.35),Zo()):zh=!0,Jo=.6}}var Qo=null;function K_(){if(!O.playing||we==="groom")return;let i=Kh();(!Qo||Qo.d!==i.d)&&(ue("#main b").textContent=i.l,ue("#main").setAttribute("aria-label",i.d)),Qo=i}function J_(){let i=26/Ni.sh,t=Math.round(ie.x/i)*i,e=Math.round(ie.z/i)*i;Qn.target.position.set(t,1,e),Qn.position.set(t,1,e).addScaledVector(Xh,34),Qn.target.updateMatrixWorld()}var hd=0,ud=0;function jo(i){zn+=i,z_(i),k_(),I_(i),V_(i),W_(i),U_(i),fe&&fe.update(i),Ct.update(i,ie.x,ie.z,Math.abs(O.speed)),j_(i),X_(i),ud-=i,ud<0&&(ud=.12,K_()),J_(),q_()}var Sd=!1;function $0(i){if(requestAnimationFrame($0),Sd||document.hidden)return;let t=Math.min(.05,(i-hd)/1e3||.016),e=(i-hd)/1e3;hd=i,jo(t),Nn.render(Hn,We),Y_(e)}var Q_={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},Li="clip",Dn=null,Wh=0,Dr=0,xs=0,vi=-1,bd=!1,Ns=null,Uh=0,fd=0;function j_(i){if(Wh-=i,we!=="groom")return;let t=Ct.tools[Li];if(vi>=0){vi+=i;let e=Ft(-2.8,3.1,$t(vi/2.8)),n=se.styleTo(e,bd);if(xs=1,Ds(!0,.6),n)for(let s=0;s<5;s++)Ct.shed(Fe((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Fe(0,1,0),O.yaw),Fe(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);vi>3&&(vi=-1,Ds(!1),$e("style"),tr(),dn(bd?"\u5277\u6652\u5587":"\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),O.happy=1)}if(Dn){se.pose();let e=Dn.x/innerWidth*2-1,n=1-(Dn.y-Dn.lift)/innerHeight*2;rr.setFromCamera(new zt(e,n),We);let s=se.pick(rr.ray.origin,rr.ray.direction,.22);if(Ns=s,Wh=1.2,s){Uh=.35;let r=Q_[Li],a;if(Li==="grow"?(a=se.trim(s,r.r,1,i*1.6),a.n&&($e("grow"),Dr-=i,Dr<0&&(Dr=.28,er()))):Li==="cut"?(Dr-=i,Dr<0&&(Dr=.17,a=se.trim(s,r.r,r.len),id())):(a=se.trim(s,r.r,r.len),Ds(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&Li!=="grow"){xs=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)Ct.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(xs=1)}else(Li==="clip"||Li==="shave")&&Ds(!0,0)}else vi<0&&Ds(!1);Uh-=i;for(let e in Ct.tools)Ct.tools[e].visible=e===Li&&Uh>0&&!!Ns;if(Ns&&Uh>0){let e=Fe(0,1,0),n=Ns.n;t.position.copy(Ns.p).addScaledVector(n,Li==="grow"?.16:.1);let s=Fe().copy(We.position).sub(Ns.p).normalize(),r=n.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Fe().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(Xo.makeBasis(o,r,a)),Li==="cut"){let l=.3*Math.abs(Math.sin(zn*18))*(Dn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else Dn&&Li!=="grow"&&(t.position.x+=Math.sin(zn*190)*.006)}if(fd-=i,fd<0&&xs){fd=.5;let e=se.trimmed();e.forEach((s,r)=>{s>.7&&$e("t"+r)});let n=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;ue("#pct").textContent=Math.round(n*100)+"%",n>.5&&$e("half"),!Dn&&vi<0&&(xs=0,tg())}}function Z_(){for(let i=0;i<24;i++)Ct.shed(Fe((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Fe(0,1,0),O.yaw),Fe((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function tg(){let i="",t=se.cut,e=!1;for(let n=0;n<t.length;n++)t[n]<255&&(e=!0);if(!e){Wn.set(tl("cut"),null);return}for(let n=0;n<t.length;n+=8192)i+=String.fromCharCode.apply(null,t.subarray(n,n+8192));Wn.set(tl("cut"),{n:t.length,d:btoa(i),s:se.furMat.uniforms.uSleek.value})}function eg(i,t){let e=Wn.get(t,null);if(e)try{let n=atob(e.d),s=Math.min(n.length,i.cut.length);for(let r=0;r<s;r++)i.cut[r]=n.charCodeAt(r);i.spreadCut(s),i.furMat.uniforms.uSleek.value=e.s?1:0,i.cutDirty()}catch{}}function Id(i){Li=i,Ns=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===i))}document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{yi(),Id(i.dataset.t),i.blur()}));var el={turn(){Yt.turn=(Yt.turn||0)+Math.PI/3},pose(){O.act=null,O.rest=O.rest==="sit"?null:"sit",Wh=0},shake(){ln("shake")},style(i=!1){vi<0&&((se.furMat.uniforms.uSleek.value||i)&&se.growAll(1),bd=i,se.furMat.uniforms.uSleek.value=i?1:0,O.act=null,O.rest=null,vi=0)},bare(){el.style(!0)},sweep(){Ct.litter()?(Ph(),er(),Ct.sweep(),$e("sweep"),dn("\u6383\u4E7E\u6DE8\u5587")):dn("\u672A\u6709\u788E\u6BDB")},regrow(){se.growAll(1),se.furMat.uniforms.uSleek.value=0,xs=1,tr(),dn("\u5572\u6BDB\u751F\u8FD4\u6652"),ue("#pct").textContent="0%"}};document.querySelectorAll("[data-u]").forEach(i=>i.addEventListener("click",()=>{Y0(i.dataset.u),i.blur()}));document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{yi(),el[i.dataset.g](),i.blur()}));var sr=ue("#joy"),ng=ue("#knob"),nl=null;function ig(i){let t=sr.getBoundingClientRect(),e=t.width/2,n=(i.clientX-t.left-e)/e,s=(i.clientY-t.top-e)/e,r=Math.hypot(n,s),a=Math.min(1,r/.82),o=r?n/r*a:0,l=r?s/r*a:0;vn.x=o,vn.y=-l,vn.run=a>.94,ng.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,sr.classList.toggle("run",vn.run)}sr.addEventListener("pointerdown",i=>{yi(),nl=i.pointerId,sr.setPointerCapture(nl),sr.classList.add("on"),ig(i),i.preventDefault()});sr.addEventListener("pointermove",i=>{i.pointerId===nl&&ig(i)});var $_=i=>{i.pointerId===nl&&(nl=null,vn.x=vn.y=0,vn.run=!1,ng.style.transform="",sr.classList.remove("on","run"))};for(let i of["pointerup","pointercancel","lostpointercapture"])sr.addEventListener(i,$_);var Di=new Map,il=0,Ca=0;Us.addEventListener("pointerdown",i=>{if(yi(),Us.setPointerCapture(i.pointerId),Di.set(i.pointerId,[i.clientX,i.clientY]),Di.size===1&&(il=0),we==="groom"&&O.playing&&Di.size===1&&vi<0){let t=i.pointerType==="touch"?34:0;se.pose(),rr.setFromCamera(new zt(i.clientX/innerWidth*2-1,1-(i.clientY-t)/innerHeight*2),We),se.pick(rr.ray.origin,rr.ray.direction,.22)&&(Dn={id:i.pointerId,x:i.clientX,y:i.clientY,lift:t},Dr=0)}if(Di.size>1&&(Dn=null),Di.size===2){let[t,e]=[...Di.values()];Ca=Math.hypot(t[0]-e[0],t[1]-e[1]),il=99}});Us.addEventListener("pointermove",i=>{let t=Di.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,Dn){Dn.id===i.pointerId&&(Dn.x=i.clientX,Dn.y=i.clientY);return}if(we==="groom"&&Di.size===2&&(Yt.yaw-=e*.0031,Yt.pitch=$t(Yt.pitch+n*.0022,-.12,1.25)),Di.size===1)il+=Math.abs(e)+Math.abs(n),il>7&&(Yt.yaw-=e*.0062,Yt.pitch=$t(Yt.pitch+n*.0045,-.12,1.25),Yt.drag=2.5);else if(Di.size===2){let[s,r]=[...Di.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Ca&&sg(Ca/a),Ca=a}});var sg=i=>{Yt.dist=$t(Yt.dist*i,5.4,24)},rg=i=>{if(Di.delete(i.pointerId)){if(Dn&&Dn.id===i.pointerId){Dn=null,Ca=0;return}Ca=0,i.type==="pointerup"&&il<=7&&O.playing&&we!=="groom"&&tS(i.clientX,i.clientY)}};Us.addEventListener("pointerup",rg);Us.addEventListener("pointercancel",rg);Us.addEventListener("wheel",i=>{sg(Math.exp($t(i.deltaY,-120,120)*.0012)),i.preventDefault()},{passive:!1});var rr=new So;function tS(i,t){rr.setFromCamera(new zt(i/innerWidth*2-1,1-t/innerHeight*2),We);let e=r=>(r.skins.forEach(a=>a.computeBoundingSphere()),rr.intersectObjects(r.skins,!1)[0]),n=e(se),s=fe&&e(fe.D);if(s&&(!n||s.distance<n.distance)){let r=fe.D.furMat.uniforms.uPet.value;r.set(s.point.x,s.point.y,s.point.z,r.w),fe.pet(),er()}else n&&(se.furMat.uniforms.uPet.value.set(n.point.x,n.point.y,n.point.z,se.furMat.uniforms.uPet.value.w),Nr=1.3,O.idle=0,O.rest==="sleep"&&(O.rest="lie"),$e("pet"),Math.random()<.3&&!O.act&&!O.held&&ln("lick"),er())}var F0={KeyE:()=>Kh().f(),Space:()=>ln("jump"),KeyG:()=>ln("bark"),KeyL:()=>ln("lick"),KeyR:()=>ln("sit"),KeyP:()=>ln("lie"),KeyX:()=>ln("sleep"),KeyC:()=>ln("wash"),KeyT:()=>ln("shake"),KeyZ:()=>ln("roll"),KeyF:()=>ln("dig"),KeyV:()=>ln("beg"),KeyB:()=>Pd((O.outfit+1)%4),KeyK:()=>Dd(),KeyM:()=>Ld()};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(O.playing&&we==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[i.code];t?Id(t):i.code==="KeyR"?el.pose():i.code==="KeyT"?el.shake():i.code==="KeyK"?Dd():i.code==="KeyM"&&Ld();return}if(!O.playing){i.code==="Enter"&&se&&document.activeElement===document.body&&Qh();return}vn.keys[i.code]=1,!i.repeat&&F0[i.code]&&!(i.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&F0[i.code](),/Space|Arrow/.test(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{delete vn.keys[i.code]});addEventListener("blur",()=>{vn.keys={}});for(let i of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.target.closest("#tasks,#shot,.sheet")||i.preventDefault()},{passive:!1});var O0=0;document.addEventListener("touchend",i=>{let t=Date.now();t-O0<320&&!i.target.closest("button,a,.sheet")&&i.preventDefault(),O0=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("click",()=>{ln(i.dataset.a),i.blur()}));ue("#main").addEventListener("click",()=>{Kh().f(),ue("#main").blur()});ue("#wear").addEventListener("click",()=>{er(),Pd((O.outfit+1)%4),ue("#wear").blur()});ue("#more").addEventListener("click",()=>{let i=document.body.classList.toggle("acts");ue("#more").setAttribute("aria-expanded",i),i&&(vs||innerHeight<600)&&ue("#tasks").classList.remove("open"),ue("#more").blur()});ue("#th").addEventListener("click",()=>{let i=ue("#tasks").classList.toggle("open");ue("#th").setAttribute("aria-expanded",i),i&&(vs||innerHeight<600)&&document.body.classList.remove("acts"),ue("#th").blur()});function Ld(){Jf(!fn),ue("#mute").setAttribute("aria-pressed",fn),ue("#mute").textContent=fn?"\u958B\u8072":"\u975C\u97F3"}ue("#mute").addEventListener("click",()=>{yi(),Ld(),ue("#mute").blur()});var ag=null;function Dd(){jo(1e-4),Nn.render(Hn,We),Us.toBlob(i=>{if(!i)return;ag=i;let t=ue("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(i),ue("#save").href=t.src,ue("#shot").classList.add("on")},"image/jpeg",.93),nd(),(we==="home"?Math.hypot(ie.x+14,ie.z+12)<6:we==="walk"||se.trimmed()[0]>.1)&&$e("photo")}ue("#photo").addEventListener("click",()=>{Dd(),ue("#photo").blur()});ue("#shut").addEventListener("click",()=>ue("#shot").classList.remove("on"));ue("#share").addEventListener("click",async()=>{try{let i=new File([ag],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[i]})?await navigator.share({files:[i]}):ue("#save").click()}catch{}});Us.addEventListener("webglcontextlost",i=>{i.preventDefault(),ue("#lost").classList.add("on")});function Qh(){yi(),O.playing||(hi==="sugar"?Rh(1):tr()),O.playing=!0,O.happy=1,document.body.classList.add("play"),Yt.dist=we==="groom"?We.aspect<1?13:11.5:We.aspect<1?15:13.5,Yt.pitch=we==="groom"?.16:.24,O.rest=we==="groom"?null:"sit",Dh(we==="walk"),we==="groom"?(Yt.yaw=O.yaw+.9,Gh(0),xs=1,dn(Or("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB"))):(Gh(O.want),we==="walk"&&dn(Or(vs?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857"))),!vs&&we!=="groom"&&document.body.classList.add("acts"),Yh(),document.activeElement?.blur()}ue("#go").addEventListener("click",()=>{se&&Qh()});var Yo={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]},fe=null,ys=!1,og=(i,t)=>g0(t,{W:()=>Ct,sugar:{pos:ie,st:O},cam:We,push:Q0,open:H_,ground:j0,S:ad,playing:()=>O.playing,viewYaw:()=>Yt.yaw,head:()=>se.world("head"),meet:Cd,caught(){O.happy=1,tr(),$e("catch"),dn(ir("\u8FFD\u5230 Sugar \u5587"))},away(){dn(ir("Sugar \u8DD1\u7529\u5497\uFF0C\u518D\u8FFD\u904E"))}});function Nd(){ue("#title h1").textContent=Or(Yo[we][0]),ue("#title p").textContent=Or(Yo[we][1]),ys||(ue("#go").textContent=Or(Yo[we][2])),document.title=Or(Yo[we][0])}function zr(){let i=!!fe;document.body.classList.toggle("two",i),we&&(Ra=k0(we),Yh(),Nd()),Br.groom&&(Br.groom.stool.visible=i);for(let t of["#pal","#boy"])ue(t).setAttribute("aria-pressed",i),ue(t).disabled=ys;document.querySelectorAll("[data-h]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.h===hi),t.disabled=ys}),ue("#pal").textContent=ys?"\u963F Boy \u569F\u7DCA\u2026":i?`${$o()} \u966A\u4F4F\u73A9`:ir("\u52A0 Sugar \u966A\u73A9"),ue("#pn").textContent=`${$o()} \u966A\u4F4F\u73A9`,ue("#boy").textContent=ys?"\u569F\u7DCA\u2026":i?"\u6536\u8D77":"\u52A0\u5165"}var sl=()=>{for(let i in si)si[i].group.visible=i===hi||!!fe},Ud=()=>{let i=rl();si[i]&&si[i].outfit(Wn.get(i==="boy"?"outfit.boy":"outfit",i==="boy"?0:3))};async function Fd(i){if(si.boy)return!0;ys=!0,zr();let t=performance.now(),e=async()=>{performance.now()-t>7&&(await new Promise(n=>setTimeout(n,0)),t=performance.now())};try{let n=await Vf({count:Math.round(+(Ir.get("n")||Ni.n[vs?0:1])),seg:Ni.seg[vs?0:1],coat:"boy",pause:e,progress:async s=>{i&&i(s),await new Promise(r=>setTimeout(r,i?0:16))}});return n.group.visible=!1,Hn.add(n.group),n.furMat.uniforms.uSun.value.copy(Xh),eg(n,"cut.boy"),Ct&&hg(n,Ct.light),si.boy=n,qh.boy=og("boy",n),ys=!1,!0}catch(n){return console.error(n),ys=!1,dn("\u963F Boy \u569F\u5514\u5230\uFF0C\u8ACB\u518D\u8A66"),zr(),!1}}var lg=()=>{Bh=[],zh=!1,Jo=2};async function Ed(i){if(!(ys||!se||i===!!fe)){if(i&&!await Fd()){Wn.set("boy",!1);return}if(Wn.set("boy",i),!i){fe=null,sl(),zr(),O.playing&&dn(`${$o()} \u8FD4\u53BB\u4F11\u606F`);return}fe=qh[rl()],Ud(),sl(),fe.enter(),zr(),lg(),O.playing&&dn(`${$o()} \u569F\u5497\uFF0C\u884C\u57CB\u53BB\u5C31\u53EF\u4EE5\u540C\u4F62\u73A9`)}}async function cg(i){if(ys||!se||i===hi||i==="boy"&&!await Fd())return;O.held&&Jh(),Dn=null,vi>=0&&(vi=-1,Ds(!1)),xs&&(tg(),xs=0),Ns=null;let t=fe,e=ie.x,n=ie.z,s=O.yaw;Wn.set("hero",i),hi=i,se=si[i],O.act=O.auto=null,O.jumpY=0,O.speed=0,O.rest=we==="groom"?null:"sit",Nr=0,t?(fe=qh[rl()],Ct.fixed?(fe.enter(),se.snap(Qe.stand)):(ie.set(t.pos.x,t.pos.y,t.pos.z),O.yaw=t.b.yaw,O.ground=ie.y,fe.place(e,n,s),fe.b.rest="sit",fe.b.restT=2),Ud()):se.snap(Qe[O.rest||"stand"]),Vh.copy(ie),Aa.set(0,0,0),O.want=Wn.get(tl("outfit"),i==="boy"?0:3),Gh(we==="groom"?0:O.want),sl(),xs=we==="groom"?1:0,Qo=null,zr(),lg(),O.playing&&dn(Or("\u800C\u5BB6\u4F60\u4FC2 Sugar"))}for(let i of["#pal","#boy"])ue(i).addEventListener("click",()=>{yi(),Ed(!fe),ue(i).blur()});document.querySelectorAll("[data-h]").forEach(i=>i.addEventListener("click",()=>{yi(),cg(i.dataset.h),i.blur()}));function eS(i){Hn.background=new ae(i.bg),Hn.fog=i.fog?new Ya(...i.fog):null,Hn.environmentIntensity=i.env,Qn.intensity=i.sunI,md.intensity=i.fog?.55:.32,md.groundColor.setHex(i.fog?8358506:13212266),We.far=i.far,We.updateProjectionMatrix();for(let t in si)hg(si[t],i)}function hg(i,t){let e=i.furMat.uniforms;e.uSunC.value.setRGB(...t.sun),e.uSky.value.setRGB(...t.sky),e.uGnd.value.setRGB(...t.gnd),e.uFill.value.setRGB(...t.fill)}function wd(i){if(Yo[i]||(i="home"),i!==we){O.held&&Jh(),we=i,Ct=R_(i);for(let t in Br)Br[t].root.visible=t===i;document.body.dataset.mode=i,eS(Ct.light),i==="home"&&!Ct.hung&&(Ct.hung=!0,kh(),iS()),Ct.onScare=()=>{rd(),O.happy=1,$e("bird")},ie.set(Ct.start.x,0,Ct.start.z),O.yaw=Ct.start.yaw,O.ground=ie.y=Z0(),O.speed=0,O.act=O.auto=null,O.jumpY=0,O.rest=i==="groom"?null:"sit",O.happy=.8,se.snap(Qe[O.rest||"stand"]),Vh.copy(ie),Aa.set(0,0,0),Yt.tgt.set(ie.x,ie.y+2.6,ie.z),Yt.yaw=O.yaw+(i==="groom"?.55:.12),Yt.pitch=.1,Yt.dist=We.aspect<1?14.5:12.5,Yt.ex=0,Yt.r=null,Dn=null,Ns=null,vi=-1,Qo=null,fe&&(fe.enter(),zr()),O.want!=null&&Gh(i==="groom"?0:O.want),Ra=k0(i),gs=Wn.get(Hh("prog"),{}),Oh=Wn.get(Hh("sets"),{}),Yh(),Nd(),document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===i)),Jo=2}}var jh=i=>{for(let t of["place","set"])ue("#"+t).classList.toggle("on",t===i);vn.x=vn.y=0,vn.run=!1,vn.keys={}},dd=!1;async function nS(i){if(jh(null),!se||dd||i===we)return;dd=!0;let t=O.playing;ue("#go").disabled=!0,ue("#go").textContent="\u53BB\u7DCA\u2026",t&&dn("\u53BB\u7DCA"+{home:"\u5C4B\u4F01",groom:"\u526A\u6BDB\u5E97",walk:"\u884C\u8857"}[i]+"\u2026"),await new Promise(e=>setTimeout(e,60)),Ds(!1),Dh(!1),document.body.classList.remove("acts"),ue("#tasks").classList.remove("open"),wd(i);try{history.replaceState(null,"",we==="home"?location.pathname+location.search:"#"+we)}catch{}ue("#go").disabled=!1,t&&Qh(),dd=!1}document.querySelectorAll("[data-m]").forEach(i=>i.addEventListener("click",()=>{yi(),nS(i.dataset.m),i.blur()}));document.querySelectorAll("[data-o]").forEach(i=>i.addEventListener("click",()=>{jh(i.dataset.o),i.blur()}));document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-x]"))&&jh(null)}));addEventListener("keydown",i=>{i.code==="Escape"&&jh(null)});document.querySelectorAll("[data-d]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.d===pd),i.addEventListener("click",()=>{if(i.dataset.d===pd)return;Wn.set("model",i.dataset.d),ue("#go").disabled=!0,ue("#go").textContent="\u63DB\u7DCA\u72D7\u4ED4\u2026";let t=new URL(location.href);t.searchParams.delete("dog"),history.replaceState(null,"",t),setTimeout(()=>location.reload(),60)})});function iS(){let i=se;se=si.sugar;for(let n in si)si[n].group.visible=n==="sugar";let t=new kn(17,4.2/5.2,.1,100),e=se.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([n,s,r,a],o)=>{se.outfit(n),se.snap({...Qe[s],jaw:.62,tongue:.62,headRoll:a*.6}),se.root.position.set(-14,.16,-12),se.root.rotation.y=r,se.solve(1,.016,{x:0,y:0}),Qn.target.position.set(-14,1,-12),Qn.position.copy(Qn.target.position).addScaledVector(Xh,34),Qn.target.updateMatrixWorld(),t.position.set(-13.2,4.3,5.5),t.lookAt(-14,s==="lie"?1.6:2.6,-12);let l=new ni(420,520,{samples:4,type:mi});e.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,Nn.setRenderTarget(l),Nn.render(Hn,t),Nn.setRenderTarget(null),Ct.frames[o].material.map=l.texture,Ct.frames[o].material.needsUpdate=!0}),se=i,sl(),hi!=="sugar"&&Ud()}var B0=()=>new Promise(i=>setTimeout(i,0));(async()=>{await B0();let i=+(Ir.get("n")||Ni.n[vs?0:1]);_d=Math.pow(i/Td.std.n[vs?0:1],-.55),se=await Vf({count:i,seg:Ni.seg[vs?0:1],progress:async t=>{ue("#bar i").style.width=t*100+"%",await B0()}}),Hn.add(se.group),se.furMat.uniforms.uSun.value.copy(Xh),eg(se,"cut"),si.sugar=se,qh.sugar=og("sugar",se),(Ir.get("hero")||Wn.get("hero","sugar"))==="boy"&&(ue("#go").textContent="\u963F Boy \u569F\u7DCA\u2026",await Fd(t=>{ue("#bar i").style.width=t*100+"%"})&&(hi="boy",se=si.boy,sl())),O.want=Ir.has("outfit")?+Ir.get("outfit"):Wn.get(tl("outfit"),hi==="boy"?0:3),wd(location.hash.slice(1)||"home"),jo(.016),Nn.render(Hn,We),ue("#bar").hidden=!0,ue("#go").disabled=!1,Nd(),window.__g={get boy(){return fe},setBoy:Ed,setHero:cg,get hero(){return hi},dogs:si,get D(){return se},get W(){return Ct},get mode(){return we},setMode:wd,setTool:Id,GA:el,st:O,view:Yt,pos:ie,act:ln,near:Kh,wear:Pd,input:vn,R:Nn,step:jo,start:Qh,get prog(){return gs},cam:We,scene:Hn,get q(){return Ur},get dpr(){return Fr},sim(t){Sd=!0;for(let e=0;e<t*60;e++)jo(1/60);Nn.render(Hn,We),Nn.getContext().finish()},live(){Sd=!1}},window.ready=1,requestAnimationFrame($0),zr(),(Ir.has("boy")?+Ir.get("boy"):Wn.get("boy",!1))&&Ed(!0)})().catch(i=>{ue("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(i)})});export default sS();
