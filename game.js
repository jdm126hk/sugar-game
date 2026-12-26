var dg=Object.defineProperty;var Zn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var pg=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},mg=(n,t)=>{for(var e in t)dg(n,e,{get:t[e],enumerable:!0})};function gg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function om(){let n=Wa("canvas");return n.style.display="block",n}function Xa(...n){let t="THREE."+n.shift();sa?sa("log",t,...n):console.log(t,...n)}function lm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xe(...n){n=lm(n);let t="THREE."+n.shift();if(sa)sa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Me(...n){n=lm(n);let t="THREE."+n.shift();if(sa)sa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function bi(...n){let t=n.join(" ");t in Bd||(Bd[t]=!0,xe(...n))}function cm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[t&255]+qn[t>>8&255]+"-"+qn[t>>16&15|64]+qn[t>>24&255]+"-"+qn[e&63|128]+qn[e>>8&255]+"-"+qn[e>>16&255]+qn[e>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function vg(n,t){return(n%t+t)%t}function $h(n,t,e){return(1-e)*n+e*t}function lh(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function um(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function fm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Mg(){let n={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ga]:{primaries:t,whitePoint:i,transfer:Va,toXYZ:Hd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:i,transfer:Je,toXYZ:Hd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}function ou(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function mu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ur.fromArray(n,r);let o=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Qd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Og(n,t,e,i,s,r,a,o){let l;if(t.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Js,o),l===null)return null;Al.copy(o),Al.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Al);return c<e.near||c>e.far?null:{distance:c,point:Al.clone(),object:n}}function Rl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Ml),n.getVertexAttribute("position",l,_l),n.getVertexAttribute("position",c,Sl);let h=Og(n,t,e,i,Ml,_l,Sl,np);if(h){let u=new X;Ka.getBarycoord(np,Ml,_l,Sl,u),s&&(n.getVertexAttribute("uv",o,bl),n.getVertexAttribute("uv",l,wl),n.getVertexAttribute("uv",c,El),h.uv=new zt().addScaledVector(bl,u.x).addScaledVector(wl,u.y).addScaledVector(El,u.z)),r&&(n.getVertexAttribute("uv1",o,bl),n.getVertexAttribute("uv1",l,wl),n.getVertexAttribute("uv1",c,El),h.uv1=new zt().addScaledVector(bl,u.x).addScaledVector(wl,u.y).addScaledVector(El,u.z)),a&&(n.getVertexAttribute("normal",o,$d),n.getVertexAttribute("normal",l,tp),n.getVertexAttribute("normal",c,ep),h.normal=new X().addScaledVector($d,u.x).addScaledVector(tp,u.y).addScaledVector(ep,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new X,materialIndex:0};Ka.getNormal(Ml,_l,Sl,p.normal),h.face=p,h.barycoord=u}return h}function fp(n,t,e,i,s,r,a){let o=Lu.distanceSqToPoint(n);if(o<e){let l=new X;Lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function pf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}function mp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function kg(n,t){let e=1-n;return e*e*t}function Gg(n,t){return 2*(1-n)*n*t}function Vg(n,t){return n*n*t}function za(n,t,e,i){return kg(n,t)+Gg(n,e)+Vg(n,i)}function Wg(n,t){let e=1-n;return e*e*e*t}function Xg(n,t){let e=1-n;return 3*e*e*n*t}function qg(n,t){return 3*(1-n)*n*n*t}function Yg(n,t){return n*n*n*t}function Ha(n,t,e,i,s){return Wg(n,t)+Xg(n,e)+qg(n,i)+Yg(n,s)}function Kg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=pm(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=$g(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let p=e;p<s;p+=e){let f=n[p],g=n[p+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return lo(r,a,e,o,l,c,0),a}function pm(n,t,e,i,s){let r;if(s===hx(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=gp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=gp(a/i|0,n[a],n[a+1],r);return r&&fa(r,r.next)&&(ho(r),r=r.next),r}function xr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fa(e,e.next)||hn(e.prev,e,e.next)===0)){if(ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&sx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Qg(n,i,s,r):Jg(n)){t.push(l.i,n.i,c.i),ho(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=jg(xr(n),t),lo(n,t,e,i,s,r,2)):a===2&&Zg(n,t,e,i,s,r):lo(xr(n),t,e,i,s,r,1);break}}}function Jg(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),p=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Ba(s,o,r,l,a,c,g.x,g.y)&&hn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,f=Math.min(o,l,c),g=Math.min(h,u,p),_=Math.max(o,l,c),d=Math.max(h,u,p),m=Du(f,g,t,e,i),v=Du(_,d,t,e,i),P=n.prevZ,S=n.nextZ;for(;P&&P.z>=m&&S&&S.z<=v;){if(P.x>=f&&P.x<=_&&P.y>=g&&P.y<=d&&P!==s&&P!==a&&Ba(o,h,l,u,c,p,P.x,P.y)&&hn(P.prev,P,P.next)>=0||(P=P.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Ba(o,h,l,u,c,p,S.x,S.y)&&hn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;P&&P.z>=m;){if(P.x>=f&&P.x<=_&&P.y>=g&&P.y<=d&&P!==s&&P!==a&&Ba(o,h,l,u,c,p,P.x,P.y)&&hn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&Ba(o,h,l,u,c,p,S.x,S.y)&&hn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function jg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!fa(i,s)&&gm(i,e,e.next,s)&&co(i,s)&&co(s,i)&&(t.push(i.i,e.i,s.i),ho(e),ho(e.next),e=n=s),e=e.next}while(e!==n);return xr(e)}function Zg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ox(a,o)){let l=xm(a,o);a=xr(a,a.next),l=xr(l,l.next),lo(a,t,e,i,s,r,0),lo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function $g(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=pm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ax(c))}s.sort(tx);for(let r=0;r<s.length;r++)e=ex(s[r],e);return e}function tx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ex(n,t){let e=nx(n,t);if(!e)return t;let i=xm(e,n);return xr(i,i.next),xr(e,e.next)}function nx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(fa(n,e))return e;do{if(fa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&mm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);co(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ix(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ix(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function sx(n,t,e,i){let s=n;do s.z===0&&(s.z=Du(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Du(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ax(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function mm(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Ba(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&mm(n,t,e,i,s,r,a,o)}function ox(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lx(n,t)&&(co(n,t)&&co(t,n)&&cx(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||fa(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fa(n,t){return n.x===t.x&&n.y===t.y}function gm(n,t,e,i){let s=Ul(hn(n,t,e)),r=Ul(hn(n,t,i)),a=Ul(hn(e,i,n)),o=Ul(hn(e,i,t));return!!(s!==r&&a!==o||s===0&&Nl(n,e,t)||r===0&&Nl(n,i,t)||a===0&&Nl(e,n,i)||o===0&&Nl(e,t,i))}function Nl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ul(n){return n>0?1:n<0?-1:0}function lx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function co(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function cx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function xm(n,t){let e=Nu(n.i,n.x,n.y),i=Nu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function gp(n,t,e,i){let s=Nu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hx(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function xp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function fx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function dx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vp(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Jn(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function vp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function px(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}function Zr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function ym(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function xx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function yx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=ym(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=xx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Mp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function _p(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function Ap(n,t){return n.distance-t.distance}function zu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zu(r[a],t,e,!0)}}function yf(n,t,e,i){let s=Ax(i);switch(e){case af:return n*t;case Rc:return n*t/s.components*s.byteLength;case Cc:return n*t/s.components*s.byteLength;case js:return n*t*2/s.components*s.byteLength;case Pc:return n*t*2/s.components*s.byteLength;case of:return n*t*3/s.components*s.byteLength;case Ai:return n*t*4/s.components*s.byteLength;case Ic:return n*t*4/s.components*s.byteLength;case To:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:case Uc:return Math.max(n,16)*Math.max(t,8)/4;case Lc:case Nc:return Math.max(n,8)*Math.max(t,8)/2;case Fc:case Oc:case zc:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Bc:case Po:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case nh:case ih:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case rh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Io:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ax(n){switch(n){case li:case ef:return{byteLength:1,components:1};case xa:case nf:case mi:return{byteLength:2,components:1};case Tc:case Ac:return{byteLength:2,components:4};case Ji:case Ec:case ci:return{byteLength:4,components:1};case sf:case rf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Rp,ku,Cp,_r,Pp,ma,Js,An,De,Sr,ga,Gu,Vu,Wu,Ip,br,Lp,Dp,Np,Up,Fp,Op,Bp,zp,Xu,qu,Hp,kp,Gp,Vp,Wp,Xp,qp,Yp,Kp,Gl,Vl,Wl,na,Xl,ql,Yl,Kl,bc,Jp,Qp,as,Yu,Ku,Ju,bo,Qu,ju,Zu,Au,jp,$u,Rs,Qs,wo,Eo,wi,_i,Jl,un,wc,tf,ti,Zp,wr,li,ef,nf,xa,Ec,Ji,ci,mi,Tc,Ac,Er,sf,rf,af,of,Ai,ns,os,Rc,Cc,js,Pc,Ic,To,Ao,Ro,Co,Lc,Dc,Nc,Uc,Fc,Oc,Bc,zc,Hc,Po,kc,Gc,Vc,Wc,Xc,qc,Yc,Kc,Jc,Qc,jc,Zc,$c,th,eh,nh,ih,sh,rh,ah,Io,oh,ka,Ql,Hl,Ru,Cu,Pu,Iu,$p,Lo,tm,gi,yn,Ga,Va,Je,kl,em,nm,im,sm,lf,rm,am,cf,hf,uf,ff,df,Si,ia,xg,Bd,sa,hm,is,qn,Zh,jl,vf,zt,Gn,Mf,X,tu,zd,_f,be,eu,Hd,kd,Ne,kr,Zl,_g,ra,Sg,iu,ei,Sf,Be,$l,ni,qa,tc,Sc,_e,Gr,Oi,bg,wg,Bs,cl,ui,Gd,Vd,Kn,aa,Eg,Wd,Vr,_s,hl,Pa,Tg,Ag,Xd,qd,Yd,Kd,Rg,Wr,su,ru,au,mn,Re,Cg,oa,dm,Bi,cr,ae,Yn,Ya,pr,zi,Ss,lu,bs,Xr,qr,Jd,cu,hu,uu,fu,du,pu,Ka,Gi,ws,Hi,ul,Yr,Kr,Jr,zs,Hs,hr,Ia,fl,dl,ur,Pg,Mn,pl,Ig,Oe,mr,Ja,ye,Lg,La,gu,Vi,Dg,Mi,xu,Qr,fi,Da,$i,ml,gl,ze,ec,$n,Wi,yu,Ng,Ug,ki,Fg,ss,Es,vu,xl,yl,gr,ii,jd,fr,vl,Zd,Ml,_l,Sl,$d,tp,ep,bl,wl,El,Mu,Tl,np,Al,Qt,Na,ip,sp,rp,Ua,Cl,_u,ap,Su,Qa,la,ca,op,Bg,ja,Gs,jr,lp,Pl,cp,zg,Fa,Oa,oi,dr,Hg,Il,Vs,hp,nc,ha,up,Lu,Ll,Dl,Za,$a,Ei,As,to,eo,Bn,Xi,qi,Ue,Ws,di,ua,ic,dp,pp,bu,wu,Eu,Yi,no,sc,io,rc,so,ro,ao,ac,oc,oo,Ki,Uu,es,uo,ux,yr,Ye,vr,nn,Xs,rs,hh,mx,gx,Ti,lc,fn,Tn,fo,cc,hc,qs,uc,fc,dc,pc,pi,Ys,mc,gc,xc,po,Ks,yc,vc,vm,Mc,da,mo,Tu,Sp,bp,go,Ol,Bl,ts,xo,ks,wp,Ep,kn,Fu,yo,vo,Ou,Mo,_o,Mr,$r,ta,pa,_c,gf,vx,xf,Mx,_x,Sx,bx,wx,Ex,Tx,zl,Bu,ln,lS,Tp,So,bf,Hu,wf=Zn(()=>{Rp=0,ku=1,Cp=2,_r=1,Pp=2,ma=3,Js=0,An=1,De=2,Sr=0,ga=1,Gu=2,Vu=3,Wu=4,Ip=5,br=100,Lp=101,Dp=102,Np=103,Up=104,Fp=200,Op=201,Bp=202,zp=203,Xu=204,qu=205,Hp=206,kp=207,Gp=208,Vp=209,Wp=210,Xp=211,qp=212,Yp=213,Kp=214,Gl=0,Vl=1,Wl=2,na=3,Xl=4,ql=5,Yl=6,Kl=7,bc=0,Jp=1,Qp=2,as=0,Yu=1,Ku=2,Ju=3,bo=4,Qu=5,ju=6,Zu=7,Au="attached",jp="detached",$u=300,Rs=301,Qs=302,wo=303,Eo=304,wi=1e3,_i=1001,Jl=1002,un=1003,wc=1004,tf=1005,ti=1006,Zp=1007,wr=1008,li=1009,ef=1010,nf=1011,xa=1012,Ec=1013,Ji=1014,ci=1015,mi=1016,Tc=1017,Ac=1018,Er=1020,sf=35902,rf=35899,af=1021,of=1022,Ai=1023,ns=1026,os=1027,Rc=1028,Cc=1029,js=1030,Pc=1031,Ic=1033,To=33776,Ao=33777,Ro=33778,Co=33779,Lc=35840,Dc=35841,Nc=35842,Uc=35843,Fc=36196,Oc=37492,Bc=37496,zc=37488,Hc=37489,Po=37490,kc=37491,Gc=37808,Vc=37809,Wc=37810,Xc=37811,qc=37812,Yc=37813,Kc=37814,Jc=37815,Qc=37816,jc=37817,Zc=37818,$c=37819,th=37820,eh=37821,nh=36492,ih=36494,sh=36495,rh=36283,ah=36284,Io=36285,oh=36286,ka=2300,Ql=2301,Hl=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402,$p=3200,Lo=0,tm=1,gi="",yn="srgb",Ga="srgb-linear",Va="linear",Je="srgb",kl=7680,em=519,nm=512,im=513,sm=514,lf=515,rm=516,am=517,cf=518,hf=519,uf=35044,ff=35048,df="300 es",Si=2e3,ia=2001;xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xg.Float16Array=Float16Array);Bd={},sa=null;hm={[Gl]:Gl,[Wl]:Yl,[Xl]:Xl,[na]:ql,[Vl]:Vl,[Yl]:Wl,[Kl]:Kl,[ql]:na},is=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=Math.PI/180,jl=180/Math.PI;vf=class vf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vf.prototype.isVector2=!0;zt=vf,Gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==p||c!==f||h!==g){let d=l*p+c*f+h*g+u*_;d<0&&(p=-p,f=-f,g=-g,_=-_,d=-d);let m=1-o;if(d<.9995){let v=Math.acos(d),P=Math.sin(v);m=Math.sin(m*v)/P,o=Math.sin(o*v)/P,l=l*m+p*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),p=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mf=class Mf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tu.copy(this).projectOnVector(t),this.sub(tu)}reflect(t){return this.sub(tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mf.prototype.isVector3=!0;X=Mf,tu=new X,zd=new Gn,_f=class _f{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],g=i[8],_=s[0],d=s[3],m=s[6],v=s[1],P=s[4],S=s[7],I=s[2],E=s[5],x=s[8];return r[0]=a*_+o*v+l*I,r[3]=a*d+o*P+l*E,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+u*I,r[4]=c*d+h*P+u*E,r[7]=c*m+h*S+u*x,r[2]=p*_+f*v+g*I,r[5]=p*d+f*P+g*E,r[8]=p*m+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+i*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eu.makeScale(t,e)),this}rotate(t){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eu.makeRotation(-t)),this}translate(t,e){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_f.prototype.isMatrix3=!0;be=_f,eu=new be,Hd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ne=Mg();Zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{kr===void 0&&(kr=Wa("canvas")),kr.width=t.width,kr.height=t.height;let s=kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=kr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ts(e[i]/255)*255):e[i]=Ts(e[i]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_g=0,ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nu(s[a].image)):r.push(nu(s[a]))}else r=nu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Sg=0,iu=new X,ei=class n extends is{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_i,s=_i,r=ti,a=wr,o=Ai,l=li,c=n.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Cs(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=$u;ei.DEFAULT_ANISOTROPY=1;Sf=class Sf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,S=(f+1)/2,I=(m+1)/2,E=(h+p)/4,x=(u+_)/4,y=(g+d)/4;return P>S&&P>I?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=E/i,r=x/i):S>I?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=y/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=x/r,s=y/r),this.set(i,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(u-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sf.prototype.isVector4=!0;Be=Sf,$l=class extends is{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ra(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends $l{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qa=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},tc=class extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Sc=class Sc{constructor(t,e,i,s,r,a,o,l,c,h,u,p,f,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,p,f,g,_,d)}set(t,e,i,s,r,a,o,l,c,h,u,p,f,g,_,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),a=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-_*u}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bg,t,wg)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Bs.crossVectors(i,ui),Bs.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Bs.crossVectors(i,ui)),Bs.normalize(),cl.crossVectors(ui,Bs),s[0]=Bs.x,s[4]=cl.x,s[8]=ui.x,s[1]=Bs.y,s[5]=cl.y,s[9]=ui.y,s[2]=Bs.z,s[6]=cl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],g=i[2],_=i[6],d=i[10],m=i[14],v=i[3],P=i[7],S=i[11],I=i[15],E=s[0],x=s[4],y=s[8],D=s[12],M=s[1],z=s[5],V=s[9],B=s[13],j=s[2],K=s[6],st=s[10],Z=s[14],ht=s[3],it=s[7],gt=s[11],Dt=s[15];return r[0]=a*E+o*M+l*j+c*ht,r[4]=a*x+o*z+l*K+c*it,r[8]=a*y+o*V+l*st+c*gt,r[12]=a*D+o*B+l*Z+c*Dt,r[1]=h*E+u*M+p*j+f*ht,r[5]=h*x+u*z+p*K+f*it,r[9]=h*y+u*V+p*st+f*gt,r[13]=h*D+u*B+p*Z+f*Dt,r[2]=g*E+_*M+d*j+m*ht,r[6]=g*x+_*z+d*K+m*it,r[10]=g*y+_*V+d*st+m*gt,r[14]=g*D+_*B+d*Z+m*Dt,r[3]=v*E+P*M+S*j+I*ht,r[7]=v*x+P*z+S*K+I*it,r[11]=v*y+P*V+S*st+I*gt,r[15]=v*D+P*B+S*Z+I*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],_=t[7],d=t[11],m=t[15],v=l*f-c*p,P=o*f-c*u,S=o*p-l*u,I=a*f-c*h,E=a*p-l*h,x=a*u-o*h;return e*(_*v-d*P+m*S)-i*(g*v-d*I+m*E)+s*(g*P-_*I+m*x)-r*(g*S-_*E+d*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],_=t[13],d=t[14],m=t[15],v=e*o-i*a,P=e*l-s*a,S=e*c-r*a,I=i*l-s*o,E=i*c-r*o,x=s*c-r*l,y=h*_-u*g,D=h*d-p*g,M=h*m-f*g,z=u*d-p*_,V=u*m-f*_,B=p*m-f*d,j=v*B-P*V+S*z+I*M-E*D+x*y;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/j;return t[0]=(o*B-l*V+c*z)*K,t[1]=(s*V-i*B-r*z)*K,t[2]=(_*x-d*E+m*I)*K,t[3]=(p*E-u*x-f*I)*K,t[4]=(l*M-a*B-c*D)*K,t[5]=(e*B-s*M+r*D)*K,t[6]=(d*S-g*x-m*P)*K,t[7]=(h*x-p*S+f*P)*K,t[8]=(a*V-o*M+c*y)*K,t[9]=(i*M-e*V-r*y)*K,t[10]=(g*E-_*S+m*v)*K,t[11]=(u*S-h*E-f*v)*K,t[12]=(o*D-a*z-l*y)*K,t[13]=(e*z-i*D+s*y)*K,t[14]=(_*P-g*I-d*v)*K,t[15]=(h*I-u*P+p*v)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,_=a*h,d=a*u,m=o*u,v=l*c,P=l*h,S=l*u,I=i.x,E=i.y,x=i.z;return s[0]=(1-(_+m))*I,s[1]=(f+S)*I,s[2]=(g-P)*I,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(p+m))*E,s[6]=(d+v)*E,s[7]=0,s[8]=(g+P)*x,s[9]=(d-v)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),l=Gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let c=1/a,h=1/o,u=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Si,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),p=(e+t)/(e-t),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Si)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ia)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Si,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),p=-(e+t)/(e-t),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Si)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ia)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Sc.prototype.isMatrix4=!0;_e=Sc,Gr=new X,Oi=new _e,bg=new X(0,0,0),wg=new X(1,1,1),Bs=new X,cl=new X,ui=new X,Gd=new _e,Vd=new Gn,Kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eg=0,Wd=new X,Vr=new Gn,_s=new _e,hl=new X,Pa=new X,Tg=new X,Ag=new Gn,Xd=new X(1,0,0),qd=new X(0,1,0),Yd=new X(0,0,1),Kd={type:"added"},Rg={type:"removed"},Wr={type:"childadded",child:null},su={type:"childremoved",child:null},ru=!0,au=!0,mn=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Kn,i=new Gn,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new be}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=ru,this.matrixWorldAutoUpdate=au,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(Pa,hl,this.up):_s.lookAt(hl,Pa,this.up),this.quaternion.setFromRotationMatrix(_s),s&&(_s.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(_s),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rg),su.child=t,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_s.multiply(t.parent.matrixWorld)),t.applyMatrix4(_s),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kd),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,Tg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Ag,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ru}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ru=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au=t}};mn.DEFAULT_UP=new X(0,1,0);Re=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,i),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},cr={h:0,s:0,l:0};ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=vg(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ou(a,r,t+1/3),this.g=ou(a,r,t),this.b=ou(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function i(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let i=dm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Ne.workingToColorSpace(Yn.copy(this),t),Math.round(Ce(Yn.r*255,0,255))*65536+Math.round(Ce(Yn.g*255,0,255))*256+Math.round(Ce(Yn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Yn.copy(this),e);let i=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=yn){Ne.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,i=Yn.g,s=Yn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(cr),Bi.s===0&&(Bi.h=cr.h),cr.s===0&&(cr.h=Bi.h);let i=$h(Bi.h,cr.h,e),s=$h(Bi.s,cr.s,e),r=$h(Bi.l,cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new ae;ae.NAMES=dm;Ya=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zi=new X,Ss=new X,lu=new X,bs=new X,Xr=new X,qr=new X,Jd=new X,cu=new X,hu=new X,uu=new X,fu=new Be,du=new Be,pu=new Be,Ka=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zi.subVectors(s,e),Ss.subVectors(i,e),lu.subVectors(t,e);let a=zi.dot(zi),o=zi.dot(Ss),l=zi.dot(lu),c=Ss.dot(Ss),h=Ss.dot(lu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(a,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return fu.setScalar(0),du.setScalar(0),pu.setScalar(0),fu.fromBufferAttribute(t,e),du.fromBufferAttribute(t,i),pu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fu,r.x),a.addScaledVector(du,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(t,e,i,s){return zi.subVectors(i,e),Ss.subVectors(t,e),zi.cross(Ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),zi.cross(Ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Xr.subVectors(s,i),qr.subVectors(r,i),cu.subVectors(t,i);let l=Xr.dot(cu),c=qr.dot(cu);if(l<=0&&c<=0)return e.copy(i);hu.subVectors(t,s);let h=Xr.dot(hu),u=qr.dot(hu);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Xr,a);uu.subVectors(t,r);let f=Xr.dot(uu),g=qr.dot(uu);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(qr,o);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return Jd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Jd,o);let m=1/(d+_+p);return a=_*m,o=p*m,e.copy(i).addScaledVector(Xr,a).addScaledVector(qr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(t.matrixWorld),this.expandByPoint(Hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ul.copy(i.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Hi),Hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ia),fl.subVectors(this.max,Ia),Yr.subVectors(t.a,Ia),Kr.subVectors(t.b,Ia),Jr.subVectors(t.c,Ia),!mu(Pg,Yr,Kr,Jr,fl)))return!1;zs.subVectors(Kr,Yr),Hs.subVectors(Jr,Kr),hr.subVectors(Yr,Jr);let e=[0,-zs.z,zs.y,0,-Hs.z,Hs.y,0,-hr.z,hr.y,zs.z,0,-zs.x,Hs.z,0,-Hs.x,hr.z,0,-hr.x,-zs.y,zs.x,0,-Hs.y,Hs.x,0,-hr.y,hr.x,0];return mu(e,Yr,Kr,Jr,fl)?(dl.crossVectors(zs,Hs),e=[dl.x,dl.y,dl.z],mu(e,Yr,Kr,Jr,fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ws=[new X,new X,new X,new X,new X,new X,new X,new X],Hi=new X,ul=new Gi,Yr=new X,Kr=new X,Jr=new X,zs=new X,Hs=new X,hr=new X,Ia=new X,fl=new X,dl=new X,ur=new X,Pg=[1,0,0,0,1,0,0,0,1];Mn=new X,pl=new zt,Ig=0,Oe=class extends is{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=uf,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=t!==void 0?ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):um(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fm(t,this.array)}},mr=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ja=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ye=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lg=new Gi,La=new X,gu=new X,Vi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(La,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(gu)),this.expandByPoint(La.copy(t.center).sub(gu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dg=0,Mi=new _e,xu=new mn,Qr=new X,fi=new Gi,Da=new Gi,$i=new X,ml=new X,gl=new X,ze=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gg(t)?Ja:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new be().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return xu.lookAt(t),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,fi.min),gl.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(ml.addVectors(fi.min,Da.min),gl.addVectors(fi.max,Da.max),fi.expandByPoint(ml),fi.expandByPoint(gl)):(fi.expandByPoint(Da.min),fi.expandByPoint(Da.max))}fi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$i.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$i.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(t,c),$i.add(Qr)),s=Math.max(s,i.distanceToSquared($i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Oe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new X,l[D]=new X;let h=new X,u=new X,p=new X,f=new zt,g=new zt,_=new zt,d=new X,m=new X;function v(D,M,z){c[D]=c[M]=c[z]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,M),p.fromBufferAttribute(i,z),f.fromBufferAttribute(r,D),g.fromBufferAttribute(r,M),_.fromBufferAttribute(r,z),u.sub(h),p.sub(h),g.sub(f),_.sub(f);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(V),m.copy(p).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(V),o[D].add(d),o[M].add(d),o[z].add(d),l[D].add(m),l[M].add(m),l[z].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let D=0,M=P.length;D<M;++D){let z=P[D],V=z.start,B=z.count;for(let j=V,K=Math.min(t.count,V+B);j<K;j+=3)v(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let S=new X,I=new X,E=new X,x=new X;function y(D){E.fromBufferAttribute(s,D),x.copy(E);let M=o[D];S.copy(M),S.sub(E.multiplyScalar(E.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),I.crossVectors(x,M);let V=I.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,V)}for(let D=0,M=i.count;D<M;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),_=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,d),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$i.fromBufferAttribute(t,e),$i.normalize(),t.setXYZ(e,$i.x,$i.y,$i.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)p[g++]=c[f++]}return new Oe(p,h,u)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};$n=new X,Wi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?ch(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):um(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fm(t,this.data.array)}},yu=new X,Ng=new X,Ug=new be,ki=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yu.subVectors(i,e).cross(Ng.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ug.getNormalMatrix(t),s=this.coplanarPoint(yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fg=0,ss=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ga,this.side=Js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=qu,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Es=new X,vu=new X,xl=new X,yl=new X,gr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vu.copy(t).add(e).multiplyScalar(.5),xl.copy(e).sub(t).normalize(),yl.copy(this.origin).sub(vu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xl),o=yl.dot(this.direction),l=-yl.dot(xl),c=yl.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vu).addScaledVector(xl,p),f}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,d=e.z-a.z,m=i.x-a.x,v=i.y-a.y,P=i.z-a.z,S=Math.abs(l),I=Math.abs(c),E=Math.abs(h),x,y,D,M,z,V,B,j,K,st,Z,ht;if(S>=I&&S>=E?(D=l,V=u,K=g,ht=m,l>=0?(x=c,y=h,M=p,z=f,B=_,j=d,st=v,Z=P):(x=h,y=c,M=f,z=p,B=d,j=_,st=P,Z=v)):I>=E?(D=c,V=p,K=_,ht=v,c>=0?(x=h,y=l,M=f,z=u,B=d,j=g,st=P,Z=m):(x=l,y=h,M=u,z=f,B=g,j=d,st=m,Z=P)):(D=h,V=f,K=d,ht=P,h>=0?(x=l,y=c,M=u,z=p,B=g,j=_,st=m,Z=v):(x=c,y=l,M=p,z=u,B=_,j=g,st=v,Z=m)),D===0)return null;let it=x/D,gt=y/D,Dt=1/D,yt=M-it*V,Pt=z-gt*V,R=B-it*K,k=j-gt*K,w=st-it*ht,L=Z-gt*ht,b=w*k-L*R,C=yt*L-Pt*w,$=R*Pt-k*yt;if(s){if(b<0||C<0||$<0)return null}else if((b<0||C<0||$<0)&&(b>0||C>0||$>0))return null;let tt=b+C+$;if(tt===0)return null;let ft=Dt*(b*V+C*K+$*ht);return(tt>0?ft<0:ft>0)?null:this.at(ft/tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new _e,fr=new gr,vl=new Vi,Zd=new X,Ml=new X,_l=new X,Sl=new X,$d=new X,tp=new X,ep=new X,bl=new zt,wl=new zt,El=new zt,Mu=new Be,Tl=new Be,np=new X,Al=new X,Qt=class extends mn{constructor(t=new ze,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Tl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Mu.fromBufferAttribute(a[c],e),o?Tl.addScaledVector(Mu,u):Tl.addScaledVector(Mu.sub(i),u))}i.add(Tl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(vl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(vl,Zd)===null||fr.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),fr.copy(t.ray).applyMatrix4(jd),!(i.boundingBox!==null&&fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],m=a[d.materialIndex],v=Math.max(d.start,f.start),P=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let S=v,I=P;S<I;S+=3){let E=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=Rl(this,m,t,i,c,h,u,E,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let d=g,m=_;d<m;d+=3){let v=o.getX(d),P=o.getX(d+1),S=o.getX(d+2);s=Rl(this,a,t,i,c,h,u,v,P,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],m=a[d.materialIndex],v=Math.max(d.start,f.start),P=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let S=v,I=P;S<I;S+=3){let E=S,x=S+1,y=S+2;s=Rl(this,m,t,i,c,h,u,E,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let d=g,m=_;d<m;d+=3){let v=d,P=d+1,S=d+2;s=Rl(this,a,t,i,c,h,u,v,P,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};Na=new Be,ip=new Be,sp=new Be,rp=new Be,Ua=new Be,Cl=new X,_u=new Vi,ap=new _e,Su=new gr,Qa=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Au,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Cl),this.boundingBox.expandByPoint(Cl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Cl),this.boundingSphere.expandByPoint(Cl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_u.copy(this.boundingSphere),_u.applyMatrix4(s),t.ray.intersectsSphere(_u)!==!1&&(ap.copy(s).invert(),Su.copy(t.ray).applyMatrix4(ap),!(this.boundingBox!==null&&Su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Su)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Ua.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Ua),i.x=Ua.x,i.y=Ua.y,i.z=Ua.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Au?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,t),sp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Na.copy(e),e.set(0,0,0,0)):(Na.set(e.x,e.y,e.z,1),e.set(0,0,0)),Na.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sp.getComponent(r);if(a!==0){let o=ip.getComponent(r);rp.copy(Na).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(rp,a)}}return e.isVector4&&(e.w=Na.w),e.applyMatrix4(this.bindMatrixInverse)}},la=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ca=class extends ei{constructor(t=null,e=1,i=1,s,r,a,o,l,c=un,h=un,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new _e,Bg=new _e,ja=class n{constructor(t=[],e=[]){this.uuid=Cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new _e;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Bg;op.multiplyMatrices(o,e[r]),op.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new ca(e,t,t,Ai,ci);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(xe("Skeleton: No bone found with UUID:",r),a=new la),this.bones.push(a),this.boneInverses.push(new _e().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Gs=class extends Oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new _e,lp=new _e,Pl=[],cp=new Gi,zg=new _e,Fa=new Qt,Oa=new Vi,oi=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),cp.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,jr),Oa.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),lp.multiplyMatrices(i,jr),Fa.matrixWorld=lp,Fa.raycast(t,Pl);for(let a=0,o=Pl.length;a<o;a++){let l=Pl[a];l.instanceId=r,l.object=this,e.push(l)}Pl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,Rc,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},dr=new Vi,Hg=new zt(.5,.5),Il=new X,Vs=class{constructor(t=new ki,e=new ki,i=new ki,s=new ki,r=new ki,a=new ki){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],_=r[9],d=r[10],m=r[11],v=r[12],P=r[13],S=r[14],I=r[15];if(s[0].setComponents(c-a,f-h,m-g,I-v).normalize(),s[1].setComponents(c+a,f+h,m+g,I+v).normalize(),s[2].setComponents(c+o,f+u,m+_,I+P).normalize(),s[3].setComponents(c-o,f-u,m-_,I-P).normalize(),i)s[4].setComponents(l,p,d,S).normalize(),s[5].setComponents(c-l,f-p,m-d,I-S).normalize();else if(s[4].setComponents(c-l,f-p,m-d,I-S).normalize(),e===Si)s[5].setComponents(c+l,f+p,m+d,I+S).normalize();else if(e===ia)s[5].setComponents(l,p,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=Hg.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Il.x=s.normal.x>0?t.max.x:t.min.x,Il.y=s.normal.y>0?t.max.y:t.min.y,Il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new _e,nc=class n{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vs),i[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},ha=class extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},up=new _e,Lu=new gr,Ll=new Vi,Dl=new X,Za=class extends mn{constructor(t=new ze,e=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;up.copy(s).invert(),Lu.copy(t.ray).applyMatrix4(up);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,_=f;g<_;g++){let d=c.getX(g);Dl.fromBufferAttribute(u,d),fp(Dl,d,l,s,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=p,_=f;g<_;g++)Dl.fromBufferAttribute(u,g),fp(Dl,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};$a=class extends ei{constructor(t=[],e=Rs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ei=class extends ei{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},As=class extends ei{constructor(t,e,i=Ji,s,r,a,o=un,l=un,c,h=ns,u=1){if(h!==ns&&h!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends As{constructor(t,e=Ji,i=Rs,s,r,a=un,o=un,l,c=ns){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class n extends ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function g(_,d,m,v,P,S,I,E,x,y,D){let M=S/x,z=I/y,V=S/2,B=I/2,j=E/2,K=x+1,st=y+1,Z=0,ht=0,it=new X;for(let gt=0;gt<st;gt++){let Dt=gt*z-B;for(let yt=0;yt<K;yt++){let Pt=yt*M-V;it[_]=Pt*v,it[d]=Dt*P,it[m]=j,c.push(it.x,it.y,it.z),it[_]=0,it[d]=0,it[m]=E>0?1:-1,h.push(it.x,it.y,it.z),u.push(yt/x),u.push(1-gt/y),Z+=1}}for(let gt=0;gt<y;gt++)for(let Dt=0;Dt<x;Dt++){let yt=p+Dt+K*gt,Pt=p+Dt+K*(gt+1),R=p+(Dt+1)+K*(gt+1),k=p+(Dt+1)+K*gt;l.push(yt,Pt,k),l.push(Pt,R,k),ht+=6}o.addGroup(f,ht,D),f+=ht,p+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xi=class n extends ze{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,g=i*2+r,_=s+1,d=new X,m=new X;for(let v=0;v<=g;v++){let P=0,S=0,I=0,E=0;if(v<=i){let D=v/i,M=D*Math.PI/2;S=-h-t*Math.cos(M),I=t*Math.sin(M),E=-t*Math.cos(M),P=D*u}else if(v<=i+r){let D=(v-i)/r;S=-h+D*e,I=t,E=0,P=u+D*p}else{let D=(v-i-r)/i,M=D*Math.PI/2;S=h+t*Math.sin(M),I=t*Math.cos(M),E=t*Math.sin(M),P=u+p+D*u}let x=Math.max(0,Math.min(1,P/f)),y=0;v===0?y=-.5/s:v===g&&(y=.5/s);for(let D=0;D<=s;D++){let M=D/s,z=M*Math.PI*2,V=Math.sin(z),B=Math.cos(z);m.x=-I*B,m.y=S,m.z=I*V,o.push(m.x,m.y,m.z),d.set(-I*B,E,I*V),d.normalize(),l.push(d.x,d.y,d.z),c.push(M+y,x)}if(v>0){let D=(v-1)*_;for(let M=0;M<s;M++){let z=D+M,V=D+M+1,B=v*_+M,j=v*_+M+1;a.push(z,V,B),a.push(V,j,B)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class n extends ze{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class n extends ze{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,_=[],d=i/2,m=0;v(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(f,2));function v(){let S=new X,I=new X,E=0,x=(e-t)/i;for(let y=0;y<=r;y++){let D=[],M=y/r,z=M*(e-t)+t;for(let V=0;V<=s;V++){let B=V/s,j=B*l+o,K=Math.sin(j),st=Math.cos(j);I.x=z*K,I.y=-M*i+d,I.z=z*st,u.push(I.x,I.y,I.z),S.set(K,x,st).normalize(),p.push(S.x,S.y,S.z),f.push(B,1-M),D.push(g++)}_.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let M=_[D][y],z=_[D+1][y],V=_[D+1][y+1],B=_[D][y+1];(t>0||D!==0)&&(h.push(M,z,B),E+=3),(e>0||D!==r-1)&&(h.push(z,V,B),E+=3)}c.addGroup(m,E,0),m+=E}function P(S){let I=g,E=new zt,x=new X,y=0,D=S===!0?t:e,M=S===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,d*M,0),p.push(0,M,0),f.push(.5,.5),g++;let z=g;for(let V=0;V<=s;V++){let j=V/s*l+o,K=Math.cos(j),st=Math.sin(j);x.x=D*st,x.y=d*M,x.z=D*K,u.push(x.x,x.y,x.z),p.push(0,M,0),E.x=K*.5+.5,E.y=st*.5*M+.5,f.push(E.x,E.y),g++}for(let V=0;V<s;V++){let B=I+V,j=z+V;S===!0?h.push(j,j+1,B):h.push(j+1,j,B),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ws=class n extends Ue{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new zt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],a=[],o=new X,l=new _e;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ua=class extends di{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new zt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends ua{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};dp=new X,pp=new X,bu=new pf,wu=new pf,Eu=new pf,Yi=class extends di{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pp.subVectors(s[0],s[1]).add(s[0]),c=pp);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),bu.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,_,d),wu.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,_,d),Eu.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,_,d)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),wu.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Eu.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(bu.calc(l),wu.calc(l),Eu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};no=class extends di{constructor(t=new zt,e=new zt,i=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ha(t,s.x,r.x,a.x,o.x),Ha(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends di{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ha(t,s.x,r.x,a.x,o.x),Ha(t,s.y,r.y,a.y,o.y),Ha(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends di{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends di{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends di{constructor(t=new zt,e=new zt,i=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends di{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y),za(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(mp(o,l.x,c.x,h.x,u.x),mp(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},ac=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:Yi,CubicBezierCurve:no,CubicBezierCurve3:sc,EllipseCurve:ua,LineCurve:io,LineCurve3:rc,QuadraticBezierCurve:so,QuadraticBezierCurve3:ro,SplineCurve:ao}),oc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ac[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ac[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},oo=class extends oc{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new io(this.currentPoint.clone(),new zt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new so(this.currentPoint.clone(),new zt(t,e),new zt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new no(this.currentPoint.clone(),new zt(t,e),new zt(i,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ao(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ua(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ki=class extends oo{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new oo().fromJSON(s))}return this}};Uu=class{static triangulate(t,e,i=2){return Kg(t,e,i)}},es=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];xp(t),yp(i,t);let a=t.length;e.forEach(xp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yp(i,e[l]);let o=Uu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};uo=class n extends ze{constructor(t=new Ki([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ux,P,S=!1,I,E,x,y;if(m){P=m.getSpacedPoints(h),S=!0,p=!1;let rt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,rt),E=new X,x=new X,y=new X}p||(d=0,f=0,g=0,_=0);let D=o.extractPoints(c),M=D.shape,z=D.holes;!es.isClockWise(M)&&(M=M.reverse());for(let rt=0,Tt=z.length;rt<Tt;rt++){let F=z[rt];es.isClockWise(F)&&(z[rt]=F.reverse())}function B(rt){let F=10000000000000001e-36,Q=rt[0];for(let H=1;H<=rt.length;H++){let et=H%rt.length,nt=rt[et],mt=nt.x-Q.x,pt=nt.y-Q.y,vt=mt*mt+pt*pt,U=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(Q.x),Math.abs(Q.y)),Vt=F*U*U;if(vt<=Vt){rt.splice(et,1),H--;continue}Q=nt}}B(M),z.forEach(B);let j=z.length,K=M;for(let rt=0;rt<j;rt++){let Tt=z[rt];M=M.concat(Tt)}function st(rt,Tt,F){return Tt||Me("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(Tt,F)}let Z=M.length;function ht(rt,Tt,F){let Q,H,et,nt=rt.x-Tt.x,mt=rt.y-Tt.y,pt=F.x-rt.x,vt=F.y-rt.y,U=nt*nt+mt*mt,Vt=nt*vt-mt*pt;if(Math.abs(Vt)>Number.EPSILON){let Ot=Math.sqrt(U),Nt=Math.sqrt(pt*pt+vt*vt),dt=Tt.x-mt/Ot,At=Tt.y+nt/Ot,Lt=F.x-vt/Nt,kt=F.y+pt/Nt,N=((Lt-dt)*vt-(kt-At)*pt)/(nt*vt-mt*pt);Q=dt+nt*N-rt.x,H=At+mt*N-rt.y;let T=Q*Q+H*H;if(T<=2)return new zt(Q,H);et=Math.sqrt(T/2)}else{let Ot=!1;nt>Number.EPSILON?pt>Number.EPSILON&&(Ot=!0):nt<-Number.EPSILON?pt<-Number.EPSILON&&(Ot=!0):Math.sign(mt)===Math.sign(vt)&&(Ot=!0),Ot?(Q=-mt,H=nt,et=Math.sqrt(U)):(Q=nt,H=mt,et=Math.sqrt(U/2))}return new zt(Q/et,H/et)}let it=[];for(let rt=0,Tt=K.length,F=Tt-1,Q=rt+1;rt<Tt;rt++,F++,Q++)F===Tt&&(F=0),Q===Tt&&(Q=0),it[rt]=ht(K[rt],K[F],K[Q]);let gt=[],Dt,yt=it.concat();for(let rt=0,Tt=j;rt<Tt;rt++){let F=z[rt];Dt=[];for(let Q=0,H=F.length,et=H-1,nt=Q+1;Q<H;Q++,et++,nt++)et===H&&(et=0),nt===H&&(nt=0),Dt[Q]=ht(F[Q],F[et],F[nt]);gt.push(Dt),yt=yt.concat(Dt)}let Pt;if(d===0)Pt=es.triangulateShape(K,z);else{let rt=[],Tt=[];for(let F=0;F<d;F++){let Q=F/d,H=f*Math.cos(Q*Math.PI/2),et=g*Math.sin(Q*Math.PI/2)+_;for(let nt=0,mt=K.length;nt<mt;nt++){let pt=st(K[nt],it[nt],et);C(pt.x,pt.y,-H),Q===0&&rt.push(pt)}for(let nt=0,mt=j;nt<mt;nt++){let pt=z[nt];Dt=gt[nt];let vt=[];for(let U=0,Vt=pt.length;U<Vt;U++){let Ot=st(pt[U],Dt[U],et);C(Ot.x,Ot.y,-H),Q===0&&vt.push(Ot)}Q===0&&Tt.push(vt)}}Pt=es.triangulateShape(rt,Tt)}let R=Pt.length,k=g+_;for(let rt=0;rt<Z;rt++){let Tt=p?st(M[rt],yt[rt],k):M[rt];S?(x.copy(I.normals[0]).multiplyScalar(Tt.x),E.copy(I.binormals[0]).multiplyScalar(Tt.y),y.copy(P[0]).add(x).add(E),C(y.x,y.y,y.z)):C(Tt.x,Tt.y,0)}for(let rt=1;rt<=h;rt++)for(let Tt=0;Tt<Z;Tt++){let F=p?st(M[Tt],yt[Tt],k):M[Tt];S?(x.copy(I.normals[rt]).multiplyScalar(F.x),E.copy(I.binormals[rt]).multiplyScalar(F.y),y.copy(P[rt]).add(x).add(E),C(y.x,y.y,y.z)):C(F.x,F.y,u/h*rt)}for(let rt=d-1;rt>=0;rt--){let Tt=rt/d,F=f*Math.cos(Tt*Math.PI/2),Q=g*Math.sin(Tt*Math.PI/2)+_;for(let H=0,et=K.length;H<et;H++){let nt=st(K[H],it[H],Q);C(nt.x,nt.y,u+F)}for(let H=0,et=z.length;H<et;H++){let nt=z[H];Dt=gt[H];for(let mt=0,pt=nt.length;mt<pt;mt++){let vt=st(nt[mt],Dt[mt],Q);S?C(vt.x,vt.y+P[h-1].y,P[h-1].x+F):C(vt.x,vt.y,u+F)}}}w(),L();function w(){let rt=s.length/3;if(p){let Tt=0,F=Z*Tt;for(let Q=0;Q<R;Q++){let H=Pt[Q];$(H[2]+F,H[1]+F,H[0]+F)}Tt=h+d*2,F=Z*Tt;for(let Q=0;Q<R;Q++){let H=Pt[Q];$(H[0]+F,H[1]+F,H[2]+F)}}else{for(let Tt=0;Tt<R;Tt++){let F=Pt[Tt];$(F[2],F[1],F[0])}for(let Tt=0;Tt<R;Tt++){let F=Pt[Tt];$(F[0]+Z*h,F[1]+Z*h,F[2]+Z*h)}}i.addGroup(rt,s.length/3-rt,0)}function L(){let rt=s.length/3,Tt=0;b(K,Tt),Tt+=K.length;for(let F=0,Q=z.length;F<Q;F++){let H=z[F];b(H,Tt),Tt+=H.length}i.addGroup(rt,s.length/3-rt,1)}function b(rt,Tt){let F=rt.length;for(;--F>=0;){let Q=F,H=F-1;H<0&&(H=rt.length-1);for(let et=0,nt=h+d*2;et<nt;et++){let mt=Z*et,pt=Z*(et+1),vt=Tt+Q+mt,U=Tt+H+mt,Vt=Tt+H+pt,Ot=Tt+Q+pt;tt(vt,U,Vt,Ot)}}}function C(rt,Tt,F){l.push(rt),l.push(Tt),l.push(F)}function $(rt,Tt,F){ft(rt),ft(Tt),ft(F);let Q=s.length/3,H=v.generateTopUV(i,s,Q-3,Q-2,Q-1);ot(H[0]),ot(H[1]),ot(H[2])}function tt(rt,Tt,F,Q){ft(rt),ft(Tt),ft(Q),ft(Tt),ft(F),ft(Q);let H=s.length/3,et=v.generateSideWallUV(i,s,H-6,H-3,H-2,H-1);ot(et[0]),ot(et[1]),ot(et[3]),ot(et[1]),ot(et[2]),ot(et[3])}function ft(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function ot(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ac[s.type]().fromJSON(s)),new n(i,t.options)}},ux={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,a),new zt(o,l),new zt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new zt(a,1-l),new zt(c,1-u),new zt(p,1-g),new zt(_,1-m)]:[new zt(o,1-l),new zt(h,1-u),new zt(f,1-g),new zt(d,1-m)]}};yr=class n extends ze{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new X,p=new zt,f=new X,g=new X,_=new X,d=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-d,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-d,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let P=i+v*h*s,S=Math.sin(P),I=Math.cos(P);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*I,a.push(u.x,u.y,u.z),p.x=v/e,p.y=E/(t.length-1),o.push(p.x,p.y);let x=l[3*E+0]*S,y=l[3*E+1],D=l[3*E+0]*I;c.push(x,y,D)}}for(let v=0;v<e;v++)for(let P=0;P<t.length-1;P++){let S=P+v*t.length,I=S,E=S+t.length,x=S+t.length+1,y=S+1;r.push(I,E,y),r.push(x,y,E)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ye=class n extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],_=[],d=[];for(let m=0;m<h;m++){let v=m*p-a;for(let P=0;P<c;P++){let S=P*u-r;g.push(S,-v,0),_.push(0,0,1),d.push(P/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let P=v+c*m,S=v+c*(m+1),I=v+1+c*(m+1),E=v+1+c*m;f.push(P,S,E),f.push(S,I,E)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},vr=class n extends ze{constructor(t=new Ki([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2));function c(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;es.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,m=g.length;d<m;d++){let v=g[d];es.isClockWise(v)===!0&&(g[d]=v.reverse())}let _=es.triangulateShape(f,g);for(let d=0,m=g.length;d<m;d++){let v=g[d];f=f.concat(v)}for(let d=0,m=f.length;d<m;d++){let v=f[d];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let d=0,m=_.length;d<m;d++){let v=_[d],P=v[0]+u,S=v[1]+u,I=v[2]+u;i.push(P,S,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return dx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};nn=class n extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new X,p=new X,f=[],g=[],_=[],d=[];for(let m=0;m<=i;m++){let v=[],P=m/i,S=a+P*o,I=t*Math.cos(S),E=Math.sqrt(t*t-I*I),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let D=y/e,M=s+D*r;u.x=-E*Math.cos(M),u.y=I,u.z=E*Math.sin(M),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),d.push(D+x,1-P),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let P=h[m][v+1],S=h[m][v],I=h[m+1][v],E=h[m+1][v+1];(m!==0||a>0)&&f.push(P,S,E),(m!==i-1||l<Math.PI)&&f.push(S,I,E)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xs=class n extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new X,f=new X,g=new X;for(let _=0;_<=i;_++){let d=a+_/i*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let d=1;d<=s;d++){let m=(s+1)*_+d-1,v=(s+1)*(_-1)+d-1,P=(s+1)*(_-1)+d,S=(s+1)*_+d;l.push(m,v,S),l.push(v,P,S)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rs=class n extends ze{constructor(t=new ro(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,l=new X,c=new zt,h=new X,u=[],p=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(f,2));function _(){for(let P=0;P<e;P++)d(P);d(r===!1?e:0),v(),m()}function d(P){h=t.getPointAt(P/e,h);let S=a.normals[P],I=a.binormals[P];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,y=Math.sin(x),D=-Math.cos(x);l.x=D*S.x+y*I.x,l.y=D*S.y+y*I.y,l.z=D*S.z+y*I.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let P=1;P<=e;P++)for(let S=1;S<=s;S++){let I=(s+1)*(P-1)+(S-1),E=(s+1)*P+(S-1),x=(s+1)*P+S,y=(s+1)*(P-1)+S;g.push(I,E,y),g.push(E,x,y)}}function v(){for(let P=0;P<=e;P++)for(let S=0;S<=s;S++)c.x=P/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ac[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};hh={clone:Tr,merge:Jn},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new be().fromArray(s.value);break;case"m4":this.uniforms[i].value=new _e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lc=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},fo=class extends ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=bc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cc=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,o=2*e-i;break;case Iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=t,l=2*i-e;break;case Iu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,d=_*g,m=-p*d+2*p*_-p*g,v=(1+p)*d+(-1.5-2*p)*_+(-.5+p)*g+1,P=(-1-f)*d+(1.5+f)*_+.5*g,S=f*d-f*_;for(let I=0;I!==o;++I)r[I]=m*a[h+I]+v*a[c+I]+P*a[l+I]+S*a[u+I];return r}},fc=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},dc=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends qs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*g;return r}let p=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],d=a[l+g],m=f*p+g*2,v=u[m],P=u[m+1],S=t*p+g*2,I=h[S],E=h[S+1],x=yx(i,e,v,I,s);r[g]=ym(x,_,P,E,d)}return r}};pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fl(t.settings)&&(i.settings={inTangents:Zr(t.settings.inTangents,Array),outTangents:Zr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return xe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fl(this.settings)&&(Mp(this.settings.inTangents,t),Mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fl(this.settings)&&(_p(this.settings.inTangents,t),_p(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&yg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,p=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[p+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,p=a*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Ql;Ys=class extends pi{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=ka;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;mc=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};mc.prototype.ValueTypeName="color";gc=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};gc.prototype.ValueTypeName="number";xc=class extends qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},po=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}};po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;Ks=class extends pi{constructor(t,e,i){super(t,e,i)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=ka;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;yc=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};yc.prototype.ValueTypeName="vector";vc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vm=new vc,Mc=class{constructor(t){this.manager=t!==void 0?t:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";da=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},mo=class extends da{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tu=new _e,Sp=new X,bp=new X,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Tu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ia||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ol=new X,Bl=new Gn,ts=new X,xo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ol,Bl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,ts.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ol,Bl,ts),ts.x===1&&ts.y===1&&ts.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,ts.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new X,wp=new zt,Ep=new zt,kn=class extends xo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jl*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,wp,Ep),e.subVectors(Ep,wp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fu=class extends go{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},yo=class extends da{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},vo=class extends xo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ou=class extends go{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_o=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Mr=class extends ec{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},$r=-90,ta=1,pa=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn($r,ta,t,e);s.layers=this.layers,this.add(s);let r=new kn($r,ta,t,e);r.layers=this.layers,this.add(r);let a=new kn($r,ta,t,e);a.layers=this.layers,this.add(a);let o=new kn($r,ta,t,e);o.layers=this.layers,this.add(o);let l=new kn($r,ta,t,e);l.layers=this.layers,this.add(l);let c=new kn($r,ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_c=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},gf="\\[\\]\\.:\\/",vx=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",Mx="[^"+gf.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",xf),Sx=/(WCOD+)?/.source.replace("WCOD",Mx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),Ex=new RegExp("^"+_x+Sx+bx+wx+"$"),Tx=["material","materials","bones","map"],zl=["__proto__","constructor","prototype"],Bu=class{constructor(t,e,i){let s=i||ln.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ln=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vx,"")}static parseTrackName(t){let e=Ex.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(zl.includes(i)||zl.includes(e.objectIndex)||zl.includes(s)||zl.includes(r)){Me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ln.Composite=Bu;ln.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ln.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ln.prototype.GetterByBindingType=[ln.prototype._getValue_direct,ln.prototype._getValue_array,ln.prototype._getValue_arrayElement,ln.prototype._getValue_toArray];ln.prototype.SetterByBindingTypeAndVersioning=[[ln.prototype._setValue_direct,ln.prototype._setValue_direct_setNeedsUpdate,ln.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_array,ln.prototype._setValue_array_setNeedsUpdate,ln.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_arrayElement,ln.prototype._setValue_arrayElement_setNeedsUpdate,ln.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ln.prototype._setValue_fromArray,ln.prototype._setValue_fromArray_setNeedsUpdate,ln.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lS=new Float32Array(1),Tp=new _e,So=class{constructor(t,e,i=0,s=1/0){this.ray=new gr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(t,e=!0,i=[]){return zu(t,this,i,e),i.sort(Ap),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zu(t[s],this,i,e);return i.sort(Ap),i}};bf=class bf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};bf.prototype.isMatrix2=!0;Hu=bf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function km(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Cx(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let u=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let g=1;g<p.length;g++){let _=p[f],d=p[g];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++f,p[f]=d)}p.length=f+1;for(let g=0,_=p.length;g<_;g++){let d=p[g];n.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function ph(n,t,e){return new Uo(n,{minFilter:wr,generateMipmaps:t,type:mi,colorSpace:Ga,depthBuffer:e})}function Ma(n,t,e){return new Ti({name:n,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:An,blending:Sr,depthTest:!1,depthWrite:!1})}function Mm(n){return Ma(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _m(n){return Ma(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function u1(){return Ma("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function d1(n,t,e,i,s,r){let a=new ae(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,g=null;function _(I){let E=I.isScene===!0?I.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Rs||x===Qs||x===wo||x===Eo)&&I.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=d(I):E=t.get(E)}return E}function d(I){let E=I.background,x=f.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(I,x));let y=I.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==y){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Af(n)),x.renderTarget=g.fromTexture(E,y,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(I){let E=!1,x=_(I);x===null?P(a,o):x&&x.isColor&&(P(x,1),E=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(I,E){let x=_(E);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new Bn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:Tr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f1.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gm),c.material.toneMapped=Ne.getTransfer(x.colorSpace)!==Je,(h!==x||u!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Ye(2,2),new Ti({name:"BackgroundMaterial",uniforms:Tr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:Js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(x.colorSpace)!==Je,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function P(I,E){I.getRGB(uh,mf(n)),e.buffers.color.setClear(uh.r,uh.g,uh.b,E,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(I,E=1){a.set(I),o=E,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,P(a,o)},render:m,addToRenderList:v,dispose:S}}function p1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(z,V,B,j,K){let st=!1,Z=u(z,j,B,V);r!==Z&&(r=Z,c(r.object)),st=f(z,j,B,K),st&&g(z,j,B,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,S(z,V,B,j),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function h(z){return n.deleteVertexArray(z)}function u(z,V,B,j){let K=j.wireframe===!0,st=i[V.id];st===void 0&&(st={},i[V.id]=st);let Z=z.isInstancedMesh===!0?z.id:0,ht=st[Z];ht===void 0&&(ht={},st[Z]=ht);let it=ht[B.id];it===void 0&&(it={},ht[B.id]=it);let gt=it[K];return gt===void 0&&(gt=p(l()),it[K]=gt),gt}function p(z){let V=[],B=[],j=[];for(let K=0;K<e;K++)V[K]=0,B[K]=0,j[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:B,attributeDivisors:j,object:z,attributes:{},index:null}}function f(z,V,B,j){let K=r.attributes,st=V.attributes,Z=0,ht=B.getAttributes();for(let it in ht)if(ht[it].location>=0){let Dt=K[it],yt=st[it];if(yt===void 0&&(it==="instanceMatrix"&&z.instanceMatrix&&(yt=z.instanceMatrix),it==="instanceColor"&&z.instanceColor&&(yt=z.instanceColor)),Dt===void 0||Dt.attribute!==yt||yt&&Dt.data!==yt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==j}function g(z,V,B,j){let K={},st=V.attributes,Z=0,ht=B.getAttributes();for(let it in ht)if(ht[it].location>=0){let Dt=st[it];Dt===void 0&&(it==="instanceMatrix"&&z.instanceMatrix&&(Dt=z.instanceMatrix),it==="instanceColor"&&z.instanceColor&&(Dt=z.instanceColor));let yt={};yt.attribute=Dt,Dt&&Dt.data&&(yt.data=Dt.data),K[it]=yt,Z++}r.attributes=K,r.attributesNum=Z,r.index=j}function _(){let z=r.newAttributes;for(let V=0,B=z.length;V<B;V++)z[V]=0}function d(z){m(z,0)}function m(z,V){let B=r.newAttributes,j=r.enabledAttributes,K=r.attributeDivisors;B[z]=1,j[z]===0&&(n.enableVertexAttribArray(z),j[z]=1),K[z]!==V&&(n.vertexAttribDivisor(z,V),K[z]=V)}function v(){let z=r.newAttributes,V=r.enabledAttributes;for(let B=0,j=V.length;B<j;B++)V[B]!==z[B]&&(n.disableVertexAttribArray(B),V[B]=0)}function P(z,V,B,j,K,st,Z){Z===!0?n.vertexAttribIPointer(z,V,B,K,st):n.vertexAttribPointer(z,V,B,j,K,st)}function S(z,V,B,j){_();let K=j.attributes,st=B.getAttributes(),Z=V.defaultAttributeValues;for(let ht in st){let it=st[ht];if(it.location>=0){let gt=K[ht];if(gt===void 0&&(ht==="instanceMatrix"&&z.instanceMatrix&&(gt=z.instanceMatrix),ht==="instanceColor"&&z.instanceColor&&(gt=z.instanceColor)),gt!==void 0){let Dt=gt.normalized,yt=gt.itemSize,Pt=t.get(gt);if(Pt===void 0)continue;let R=Pt.buffer,k=Pt.type,w=Pt.bytesPerElement,L=k===n.INT||k===n.UNSIGNED_INT||gt.gpuType===Ec;if(gt.isInterleavedBufferAttribute){let b=gt.data,C=b.isInterleavedBuffer===!0?b.stride:b.itemSize,$=gt.offset;if(b.isInstancedInterleavedBuffer||b.isInstancedBufferAttribute){for(let tt=0;tt<it.locationSize;tt++)m(it.location+tt,b.meshPerAttribute);z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let tt=0;tt<it.locationSize;tt++)d(it.location+tt);n.bindBuffer(n.ARRAY_BUFFER,R);for(let tt=0;tt<it.locationSize;tt++)P(it.location+tt,yt/it.locationSize,k,Dt,C*w,($+yt/it.locationSize*tt)*w,L)}else{if(gt.isInstancedBufferAttribute){for(let b=0;b<it.locationSize;b++)m(it.location+b,gt.meshPerAttribute);z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let b=0;b<it.locationSize;b++)d(it.location+b);n.bindBuffer(n.ARRAY_BUFFER,R);for(let b=0;b<it.locationSize;b++)P(it.location+b,yt/it.locationSize,k,Dt,yt*w,yt/it.locationSize*b*w,L)}}else if(Z!==void 0){let Dt=Z[ht];if(Dt!==void 0)switch(Dt.length){case 2:n.vertexAttrib2fv(it.location,Dt);break;case 3:n.vertexAttrib3fv(it.location,Dt);break;case 4:n.vertexAttrib4fv(it.location,Dt);break;default:n.vertexAttrib1fv(it.location,Dt)}}}}v()}function I(){D();for(let z in i){let V=i[z];for(let B in V){let j=V[B];for(let K in j){let st=j[K];for(let Z in st)h(st[Z].object),delete st[Z];delete j[K]}}delete i[z]}}function E(z){if(i[z.id]===void 0)return;let V=i[z.id];for(let B in V){let j=V[B];for(let K in j){let st=j[K];for(let Z in st)h(st[Z].object),delete st[Z];delete j[K]}}delete i[z.id]}function x(z){for(let V in i){let B=i[V];for(let j in B){let K=B[j];if(K[z.id]===void 0)continue;let st=K[z.id];for(let Z in st)h(st[Z].object),delete st[Z];delete K[z.id]}}}function y(z){for(let V in i){let B=i[V],j=z.isInstancedMesh===!0?z.id:0,K=B[j];if(K!==void 0){for(let st in K){let Z=K[st];for(let ht in Z)h(Z[ht].object),delete Z[ht];delete K[st]}delete B[j],Object.keys(B).length===0&&delete i[V]}}}function D(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function m1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==li&&x!==ci&&!y&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),d=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:P,maxFragmentUniforms:S,maxSamples:I,samples:E}}function x1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ki,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let v=r?0:i,P=v*4,S=m.clippingState||null;l.value=S,S=h(g,p,P,f);for(let I=0;I!==P;++I)S[I]=e[I];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let m=f+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let P=0,S=f;P!==_;++P,S+=4)a.copy(u[P]).applyMatrix4(v,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function b1(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function w1(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wm}},`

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
	`)}function E1(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v1}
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
	`)}function T1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===wo||f===Eo)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new Uo(g.height);return _.fromEquirectangularTexture(n,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===wo||f===Eo,_=f===Rs||f===Qs;if(g||_){let d=e.get(p),m=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return i===null&&(i=new va(n)),d=g?i.fromEquirectangular(p,d):i.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let v=p.image;return g&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new va(n)),d=g?i.fromEquirectangular(p):i.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,f){return f===wo?p.mapping=Rs:f===Eo&&(p.mapping=Qs),p}function l(p){let f=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function A1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&bi("WebGLRenderer: "+i+" extension not supported."),s}}}function R1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],n.ARRAY_BUFFER)}function u(g){let _=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=_!==null?_.count:d.count-1,P=d.count>=65535?Ja:mr,S=new P(Math.ceil(v/3)*6,1),I=S.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,D=0;y<v;y+=3){let M=x[y+0],z=x[y+1],V=x[y+2];I[D++]=M,I[D++]=z,I[D++]=z,I[D++]=V,I[D++]=V,I[D++]=M}}else{m=d.version;for(let x=0,y=0;x<v;x+=3){let D=x+0,M=x+1,z=x+2;I[y++]=D,I[y++]=M,I[y++]=M,I[y++]=z,I[y++]=z,I[y++]=D}}S.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,S)}function p(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function C1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,f){f!==0&&(n.drawElementsInstanced(i,p,r,u*a,f),e.update(p,i,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,f);let _=0;for(let d=0;d<f;d++)_+=p[d];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function P1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function I1(n,t,e){let i=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==u){let D=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],P=0;f===!0&&(P=1),g===!0&&(P=2),_===!0&&(P=3);let S=o.attributes.position.count*P,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*I*4*u),x=new qa(E,S,I,u);x.type=ci,x.needsUpdate=!0;let y=P*4;for(let M=0;M<u;M++){let z=d[M],V=m[M],B=v[M],j=S*I*4*M;for(let K=0;K<z.count;K++){let st=K*y;f===!0&&(s.fromBufferAttribute(z,K),E[j+st+0]=s.x,E[j+st+1]=s.y,E[j+st+2]=s.z,E[j+st+3]=0),g===!0&&(s.fromBufferAttribute(V,K),E[j+st+4]=s.x,E[j+st+5]=s.y,E[j+st+6]=s.z,E[j+st+7]=0),_===!0&&(s.fromBufferAttribute(B,K),E[j+st+8]=s.x,E[j+st+9]=s.y,E[j+st+10]=s.z,E[j+st+11]=B.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new zt(S,I)},i.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function L1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function N1(n,t,e,i,s,r){let a=new ni(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let u=new lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Qt(h,u),f=new vo(-1,1,1,-1,0,1),g=null,_=null,d=!1,m,v=null,P=[],S=!1,I=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let y=0;y<P.length;y++){let D=P[y];D.setSize&&D.setSize(E,x)}},this.setEffects=function(E){P=E,S=P.length>0&&P[0].isRenderPass===!0;let x=a.width,y=a.height;P.length>0&&o===null&&(o=new ni(x,y,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new ni(x,y,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&P.some(M=>M.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new As(x,y),r===!0&&(c.format=os,c.type=Er)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let M=0;M<P.length;M++){let z=P[M];z.setSize&&z.setSize(x,y),D&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(E,x){if(d||E.toneMapping===as&&P.length===0)return!1;if(v=x,x!==null){let y=x.width,D=x.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=as,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=m,d=!0;let x=performance.now(),y=(x-I)/1e3;I=x;let D=a,M=o;for(let z=0;z<P.length;z++){let V=P[z];V.enabled!==!1&&(V.render(E,M,D,y),V.needsSwap!==!1&&(D=M,M=M===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,u.defines={},Ne.getTransfer(g)===Je&&(u.defines.SRGB_TRANSFER="");let z=D1[_];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(v),E.render(p,f),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function _a(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wm[s];if(r===void 0&&(r=new Float32Array(s),wm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Rn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=Em[t];e===void 0&&(e=new Int32Array(t),Em[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function U1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2fv(this.addr,t),Cn(e,t)}}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;n.uniform3fv(this.addr,t),Cn(e,t)}}function B1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4fv(this.addr,t),Cn(e,t)}}function z1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Rm.set(i),n.uniformMatrix2fv(this.addr,!1,Rm),Cn(e,i)}}function H1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Am.set(i),n.uniformMatrix3fv(this.addr,!1,Am),Cn(e,i)}}function k1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Rn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,i))return;Tm.set(i),n.uniformMatrix4fv(this.addr,!1,Tm),Cn(e,i)}}function G1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function V1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2iv(this.addr,t),Cn(e,t)}}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3iv(this.addr,t),Cn(e,t)}}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4iv(this.addr,t),Cn(e,t)}}function q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;n.uniform2uiv(this.addr,t),Cn(e,t)}}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;n.uniform3uiv(this.addr,t),Cn(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;n.uniform4uiv(this.addr,t),Cn(e,t)}}function xh(n){return n.version===0&&(n.compareFunction=hf,n.needsUpdate=!0),n}function Q1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(qm):r=Xm,e.setTexture2D(t||r,s)}function j1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Jm,s)}function Z1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(Ym):r=Qm,e.setTextureCube(t||r,s)}function $1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Km,s)}function tM(n){switch(n){case 5126:return U1;case 35664:return F1;case 35665:return O1;case 35666:return B1;case 35674:return z1;case 35675:return H1;case 35676:return k1;case 5124:case 35670:return G1;case 35667:case 35671:return V1;case 35668:case 35672:return W1;case 35669:case 35673:return X1;case 5125:return q1;case 36294:return Y1;case 36295:return K1;case 36296:return J1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return $1}}function eM(n,t){n.uniform1fv(this.addr,t)}function nM(n,t){let e=_a(t,this.size,2);n.uniform2fv(this.addr,e)}function iM(n,t){let e=_a(t,this.size,3);n.uniform3fv(this.addr,e)}function sM(n,t){let e=_a(t,this.size,4);n.uniform4fv(this.addr,e)}function rM(n,t){let e=_a(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function aM(n,t){let e=_a(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function oM(n,t){let e=_a(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lM(n,t){n.uniform1iv(this.addr,t)}function cM(n,t){n.uniform2iv(this.addr,t)}function hM(n,t){n.uniform3iv(this.addr,t)}function uM(n,t){n.uniform4iv(this.addr,t)}function fM(n,t){n.uniform1uiv(this.addr,t)}function dM(n,t){n.uniform2uiv(this.addr,t)}function pM(n,t){n.uniform3uiv(this.addr,t)}function mM(n,t){n.uniform4uiv(this.addr,t)}function gM(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xh(qm):a=Xm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function xM(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jm,r[a])}function yM(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xh(Ym):a=Qm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vM(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Rn(i,r)||(n.uniform1iv(this.addr,r),Cn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Km,r[a])}function MM(n){switch(n){case 5126:return eM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return aM;case 35676:return oM;case 5124:case 35670:return lM;case 35667:case 35671:return cM;case 35668:case 35672:return hM;case 35669:case 35673:return uM;case 5125:return fM;case 36294:return dM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return vM}}function Cm(n,t){n.seq.push(t),n.map[t.id]=t}function _M(n,t,e){let i=n.name,s=i.length;for(Ef.lastIndex=0;;){let r=Ef.exec(i),a=Ef.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cm(e,c===void 0?new Rf(o,n,t):new Cf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Pf(o),Cm(e,u)),e=u}}}function Pm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function wM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function EM(n){Ne._getMatrix(Im,Ne.workingColorSpace,n);let t=`mat3( ${Im.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case Va:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wM(n.getShaderSource(t),o)}else return r}function TM(n,t){let e=EM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function RM(n,t){let e=AM[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function CM(){Ne.getLuminanceCoefficients(fh);let n=fh.x.toFixed(4),t=fh.y.toFixed(4),e=fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function IM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function LM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function No(n){return n!==""}function Dm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function If(n){return n.replace(DM,NM)}function NM(n,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}function Um(n){return n.replace(UM,FM)}function FM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function BM(n){return OM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function HM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function GM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kM[n.combine]||"ENVMAP_BLENDING_NONE"}function VM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=BM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=HM(e),u=GM(e),p=PM(e),f=IM(r),g=s.createProgram(),_,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(No).join(`
`),d.length>0&&(d+=`
`)):(_=[Fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),d=[Fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?Pe.tonemapping_pars_fragment:"",e.toneMapping!==as?RM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,TM("linearToOutputTexel",e.outputColorSpace),CM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),a=If(a),a=Dm(a,e),a=Nm(a,e),o=If(o),o=Dm(o,e),o=Nm(o,e),a=Um(a),o=Um(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+_+a,P=m+d+o,S=Pm(s,s.VERTEX_SHADER,v),I=Pm(s,s.FRAGMENT_SHADER,P);s.attachShader(g,S),s.attachShader(g,I),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(M){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(I)||"",j=z.trim(),K=V.trim(),st=B.trim(),Z=!0,ht=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,I);else{let it=Lm(s,S,"vertex"),gt=Lm(s,I,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+j+`
`+it+`
`+gt)}else j!==""?xe("WebGLProgram: Program Info Log:",j):(K===""||st==="")&&(ht=!1);ht&&(M.diagnostics={runnable:Z,programLog:j,vertexShader:{log:K,prefix:_},fragmentShader:{log:st,prefix:d}})}s.deleteShader(S),s.deleteShader(I),x=new ya(s,g),y=LM(s,g)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,SM)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=I,this}function XM(n){return n===js||n===Po||n===Io}function qM(n,t,e,i,s,r){let a=new aa,o=new Lf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,D,M,z,V){let B=M.fog,j=z.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,st=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||K,st),ht=p[x.type],it=i.precision;x.precision!==null&&(it=i.getMaxPrecision(x.precision),it!==x.precision&&xe("WebGLProgram.getParameters:",x.precision,"not supported, using",it,"instead."));let gt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Dt=gt!==void 0?gt.length:0,yt=0;j.morphAttributes.position!==void 0&&(yt=1),j.morphAttributes.normal!==void 0&&(yt=2),j.morphAttributes.color!==void 0&&(yt=3);let Pt,R,k,w;if(ht){let It=cs[ht];Pt=It.vertexShader,R=It.fragmentShader}else{Pt=x.vertexShader,R=x.fragmentShader;let It=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,It,re),k=It.id,w=re.id}let L=n.getRenderTarget(),b=n.state.buffers.depth.getReversed(),C=z.isInstancedMesh===!0,$=z.isBatchedMesh===!0,tt=!!x.map,ft=!!x.matcap,ot=!!Z,rt=ot&&Z.isPMREMTexture===!0,Tt=!!x.aoMap,F=!!x.lightMap,Q=!!x.bumpMap&&x.wireframe===!1,H=!!x.normalMap,et=!!x.displacementMap,nt=!!x.emissiveMap,mt=!!x.metalnessMap,pt=!!x.roughnessMap,vt=x.anisotropy>0,U=x.clearcoat>0,Vt=x.diffuseRoughness>0,Ot=x.dispersion>0,Nt=x.retroreflectivity>0,dt=x.iridescence>0,At=x.sheen>0,Lt=x.transmission>0,kt=vt&&!!x.anisotropyMap,N=U&&!!x.clearcoatMap,T=U&&!!x.clearcoatNormalMap,at=U&&!!x.clearcoatRoughnessMap,Ut=Vt&&!!x.diffuseRoughnessMap,bt=dt&&!!x.iridescenceMap,Xt=dt&&!!x.iridescenceThicknessMap,Jt=At&&!!x.sheenColorMap,St=At&&!!x.sheenRoughnessMap,wt=!!x.specularMap,qt=!!x.specularColorMap,oe=!!x.specularIntensityMap,W=Lt&&!!x.transmissionMap,Mt=Lt&&!!x.thicknessMap,Ft=!!x.gradientMap,Ht=!!x.alphaMap,G=x.alphaTest>0,q=!!x.alphaHash,ut=!!x.extensions,Y=as;x.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Y=n.toneMapping);let _t=rt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,Et={shaderID:ht,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:R,defines:x.defines,customVertexShaderID:k,customFragmentShaderID:w,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:it,batching:$,batchingColor:$&&z._colorsTexture!==null,instancing:C,instancingColor:C&&z.instanceColor!==null,instancingMorph:C&&z.morphTexture!==null,outputColorSpace:L===null?n.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:tt,matcap:ft,envMap:ot,envMapMode:ot&&Z.mapping,envMapPMREM:rt,envMapMaxLod:rt?_t.length-1:null,envMapSize:rt?_t[0].width:null,aoMap:Tt,lightMap:F,bumpMap:Q,normalMap:H,displacementMap:et,emissiveMap:nt,normalMapObjectSpace:H&&x.normalMapType===tm,normalMapTangentSpace:H&&x.normalMapType===Lo,packedNormalMap:H&&x.normalMapType===Lo&&XM(x.normalMap.format),metalnessMap:mt,roughnessMap:pt,anisotropy:vt,anisotropyMap:kt,clearcoat:U,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:at,diffuseRoughness:Vt,diffuseRoughnessMap:Ut,dispersion:Ot,retroreflection:Nt,iridescence:dt,iridescenceMap:bt,iridescenceThicknessMap:Xt,sheen:At,sheenColorMap:Jt,sheenRoughnessMap:St,specularMap:wt,specularColorMap:qt,specularIntensityMap:oe,transmission:Lt,transmissionMap:W,thicknessMap:Mt,gradientMap:Ft,opaque:x.transparent===!1&&x.blending===ga&&x.alphaToCoverage===!1,alphaMap:Ht,alphaTest:G,alphaHash:q,combine:x.combine,mapUv:tt&&f(x.map.channel),aoMapUv:Tt&&f(x.aoMap.channel),lightMapUv:F&&f(x.lightMap.channel),bumpMapUv:Q&&f(x.bumpMap.channel),normalMapUv:H&&f(x.normalMap.channel),displacementMapUv:et&&f(x.displacementMap.channel),emissiveMapUv:nt&&f(x.emissiveMap.channel),metalnessMapUv:mt&&f(x.metalnessMap.channel),roughnessMapUv:pt&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:N&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ut&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:bt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:St&&f(x.sheenRoughnessMap.channel),specularMapUv:wt&&f(x.specularMap.channel),specularColorMapUv:qt&&f(x.specularColorMap.channel),specularIntensityMapUv:oe&&f(x.specularIntensityMap.channel),transmissionMapUv:W&&f(x.transmissionMap.channel),thicknessMapUv:Mt&&f(x.thicknessMap.channel),alphaMapUv:Ht&&f(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(H||vt),vertexNormals:!!j.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!j.attributes.uv&&(tt||Ht),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||j.attributes.normal===void 0&&H===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:b,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:yt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Y,decodeVideoTexture:tt&&x.map.isVideoTexture===!0&&Ne.getTransfer(x.map.colorSpace)===Je,decodeVideoTextureEmissive:nt&&x.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(x.emissiveMap.colorSpace)===Je,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===De,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ut&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&x.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(d(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function d(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=p[x.type],D;if(y){let M=cs[y];D=hh.clone(M.uniforms)}else D=x.uniforms;return D}function P(x,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new VM(n,y,x,s),c.push(D),h.set(y,D)),D}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:P,releaseProgram:S,releaseShaderCache:I,programs:c,dispose:E}}function YM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function KM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Om(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Bm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,g,_,d,m){let v=n[t];return v===void 0?(v={id:p.id,object:p,geometry:f,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:d,group:m},n[t]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=g,v.materialVariant=a(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=d,v.group=m),t++,v}function l(p,f,g,_,d,m,v){v.reversedDepth===!0&&(d=-d);let P=o(p,f,g,_,d,m);g.transmission>0?i.push(P):g.transparent===!0?s.push(P):e.push(P)}function c(p,f,g,_,d,m){let v=o(p,f,g,_,d,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(p,f){e.length>1&&e.sort(p||KM),i.length>1&&i.sort(f||Om),s.length>1&&s.sort(f||Om)}function u(){for(let p=t,f=n.length;p<f;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function JM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Bm,n.set(i,[a])):s>=r.length?(a=new Bm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function QM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ae};break;case"SpotLight":e={position:new X,direction:new X,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function jM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function $M(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function t_(n){let t=new QM,e=jM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new _e,a=new _e;function o(c){let h=0,u=0,p=0,f=0,g=0,_=0,d=0,m=0,v=0,P=0,S=0,I=0,E=0,x=0,y=0,D=0;c.sort($M);for(let z=0,V=c.length;z<V;z++){let B=c[z],j=B.color,K=B.intensity,st=B.distance,Z=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===js?Z=B.shadow.map.texture:Z=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=j.r*K,u+=j.g*K,p+=j.b*K;else if(B.isSunLight){let ht=t.get(B);if(ht.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let it=B.shadow,gt=e.get(B);gt.shadowIntensity=it.intensity,gt.shadowBias=it.bias,gt.shadowNormalBias=it.normalBias,gt.shadowRadius=it.radius,gt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[g]=gt,i.sunShadowMap[g]=Z;let Dt=it.getViewportCount();for(let yt=0;yt<Dt;yt++)i.sunShadowMatrix[_+yt]=it.getMatrix(yt),i.sunShadowCascade[_+yt]=it._cascadeData[yt];_+=Dt,g++}i.sun[f]=ht,f++}else if(B.isDirectionalLight){let ht=t.get(B);if(ht.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let it=B.shadow,gt=e.get(B);gt.shadowIntensity=it.intensity,gt.shadowBias=it.bias,gt.shadowNormalBias=it.normalBias,gt.shadowRadius=it.radius,gt.shadowMapSize=it.mapSize,i.directionalShadow[d]=gt,i.directionalShadowMap[d]=Z,i.directionalShadowMatrix[d]=B.shadow.matrix,I++}i.directional[d]=ht,d++}else if(B.isSpotLight){let ht=t.get(B);ht.position.setFromMatrixPosition(B.matrixWorld),ht.color.copy(j).multiplyScalar(K),ht.distance=st,ht.coneCos=Math.cos(B.angle),ht.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ht.decay=B.decay,i.spot[v]=ht;let it=B.shadow;if(B.map&&(i.spotLightMap[y]=B.map,y++,it.updateMatrices(B),B.castShadow&&D++),i.spotLightMatrix[v]=it.matrix,B.castShadow){let gt=e.get(B);gt.shadowIntensity=it.intensity,gt.shadowBias=it.bias,gt.shadowNormalBias=it.normalBias,gt.shadowRadius=it.radius,gt.shadowMapSize=it.mapSize,i.spotShadow[v]=gt,i.spotShadowMap[v]=Z,x++}v++}else if(B.isRectAreaLight){let ht=t.get(B);ht.color.copy(j).multiplyScalar(K),ht.halfWidth.set(B.width*.5,0,0),ht.halfHeight.set(0,B.height*.5,0),i.rectArea[P]=ht,P++}else if(B.isPointLight){let ht=t.get(B);if(ht.color.copy(B.color).multiplyScalar(B.intensity),ht.distance=B.distance,ht.decay=B.decay,B.castShadow){let it=B.shadow,gt=e.get(B);gt.shadowIntensity=it.intensity,gt.shadowBias=it.bias,gt.shadowNormalBias=it.normalBias,gt.shadowRadius=it.radius,gt.shadowMapSize=it.mapSize,gt.shadowCameraNear=it.camera.near,gt.shadowCameraFar=it.camera.far,i.pointShadow[m]=gt,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=B.shadow.matrix,E++}i.point[m]=ht,m++}else if(B.isHemisphereLight){let ht=t.get(B);ht.skyColor.copy(B.color).multiplyScalar(K),ht.groundColor.copy(B.groundColor).multiplyScalar(K),i.hemi[S]=ht,S++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Zt.LTC_FLOAT_1,i.rectAreaLTC2=Zt.LTC_FLOAT_2):(i.rectAreaLTC1=Zt.LTC_HALF_1,i.rectAreaLTC2=Zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=p;let M=i.hash;(M.sunLength!==f||M.directionalLength!==d||M.pointLength!==m||M.spotLength!==v||M.rectAreaLength!==P||M.hemiLength!==S||M.numSunShadows!==g||M.numDirectionalShadows!==I||M.numPointShadows!==E||M.numSpotShadows!==x||M.numSpotMaps!==y)&&(i.sun.length=f,i.directional.length=d,i.spot.length=v,i.rectArea.length=P,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-D,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=D,M.sunLength=f,M.directionalLength=d,M.pointLength=m,M.spotLength=v,M.rectAreaLength=P,M.hemiLength=S,M.numSunShadows=g,M.numDirectionalShadows=I,M.numPointShadows=E,M.numSpotShadows=x,M.numSpotMaps=y,i.version=ZM++)}function l(c,h){let u=0,p=0,f=0,g=0,_=0,d=0,m=h.matrixWorldInverse;for(let v=0,P=c.length;v<P;v++){let S=c[v];if(S.isSunLight){let I=i.sun[u];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let I=i.directional[p];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),p++}else if(S.isSpotLight){let I=i.spot[g];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let I=i.rectArea[_];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let I=i.point[f];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let I=i.hemi[d];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:i}}function zm(n){let t=new t_(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zm(n),t.set(s,[o])):r>=a.length?(o=new zm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function a_(n,t,e){let i=new Vs,s=new zt,r=new zt,a=new Be,o=new cc,l=new hc,c={},h=e.maxTextureSize,u={[Js]:An,[An]:Js,[De]:De},p=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let m=this.type;this.render=function(E,x,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;this.type===Pp&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let D=n.getRenderTarget(),M=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Sr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(K=>K.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,K=E.length;j<K;j++){let st=E[j],Z=st.shadow;if(Z===void 0){xe("WebGLShadowMap:",st,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ht=Z.getFrameExtents();s.multiply(ht),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,Z.mapSize.y=r.y));let it=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=it,Z.map===null||B===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===ma){if(st.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ni(s.x,s.y,{format:js,type:mi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),Z.map.texture.name=st.name+".shadowMap",Z.map.depthTexture=new As(s.x,s.y,ci),Z.map.depthTexture.name=st.name+".shadowMapDepth",Z.map.depthTexture.format=ns,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=un,Z.map.depthTexture.magFilter=un}else st.isPointLight?(Z.map=new Uo(s.x),Z.map.depthTexture=new to(s.x,Ji)):(Z.map=new ni(s.x,s.y),Z.map.depthTexture=new As(s.x,s.y,Ji)),Z.map.depthTexture.name=st.name+".shadowMap",Z.map.depthTexture.format=ns,this.type===_r?(Z.map.depthTexture.compareFunction=it?cf:lf,Z.map.depthTexture.minFilter=ti,Z.map.depthTexture.magFilter=ti):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=un,Z.map.depthTexture.magFilter=un);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let gt=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();st.isPointLight!==!0&&Z.updateMatrices(st,y);let Dt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:y.layers;for(let yt=0;yt<gt;yt++){let Pt=Z.getCamera(yt);if(st.isPointLight){let R=Z.camera,k=Z.matrix,w=st.distance||R.far;w!==R.far&&(R.far=w,R.updateProjectionMatrix()),Do.setFromMatrixPosition(st.matrixWorld),R.position.copy(Do),Tf.copy(R.position),Tf.add(s_[yt]),R.up.copy(r_[yt]),R.lookAt(Tf),R.updateMatrixWorld(),k.makeTranslation(-Do.x,-Do.y,-Do.z),Hm.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Hm,R.coordinateSystem,R.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(Z.map),n.clear());let R=Z.getViewport(yt);a.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),V.viewport(a)}i=Z.getFrustum(yt),S(x,y,Pt,st,Dt,this.type)}Z.isPointLightShadow!==!0&&this.type===ma&&v(Z,y),Z.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(D,M,z)};function v(E,x){let y=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new ni(s.x,s.y,{format:js,type:mi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,y,p,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,y,f,_,null)}function P(E,x,y,D){let M=null,z=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(z!==void 0)M=z;else if(M=y.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=M.uuid,B=x.uuid,j=c[V];j===void 0&&(j={},c[V]=j);let K=j[B];K===void 0&&(K=M.clone(),j[B]=K,x.addEventListener("dispose",I)),M=K}if(M.visible=x.visible,M.wireframe=x.wireframe,D===ma?M.side=x.shadowSide!==null?x.shadowSide:x.side:M.side=x.shadowSide!==null?x.shadowSide:u[x.side],M.alphaMap=x.alphaMap,M.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,M.map=x.map,M.clipShadows=x.clipShadows,M.clippingPlanes=x.clippingPlanes,M.clipIntersection=x.clipIntersection,M.displacementMap=x.displacementMap,M.displacementScale=x.displacementScale,M.displacementBias=x.displacementBias,M.wireframeLinewidth=x.wireframeLinewidth,M.linewidth=x.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=n.properties.get(M);V.light=y}return M}function S(E,x,y,D,M,z){if(E.visible===!1)return;if(E.layers.test(M)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&z===ma)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let j=t.update(E),K=E.material;if(Array.isArray(K)){let st=j.groups;for(let Z=0,ht=st.length;Z<ht;Z++){let it=st[Z],gt=K[it.materialIndex];if(gt&&gt.visible){let Dt=P(E,gt,D,z);E.onBeforeShadow(n,E,x,y,j,Dt,it),n.renderBufferDirect(y,null,j,Dt,E,it),E.onAfterShadow(n,E,x,y,j,Dt,it)}}}else if(K.visible){let st=P(E,K,D,z);E.onBeforeShadow(n,E,x,y,j,st,null),n.renderBufferDirect(y,null,j,st,E,null),E.onAfterShadow(n,E,x,y,j,st,null)}}let B=E.children;for(let j=0,K=B.length;j<K;j++)S(B[j],x,y,D,M,z)}function I(E){E.target.removeEventListener("dispose",I);for(let y in c){let D=c[y],M=E.target.uuid;M in D&&(D[M].dispose(),delete D[M])}}}function o_(n,t){function e(){let W=!1,Mt=new Be,Ft=null,Ht=new Be(0,0,0,0);return{setMask:function(G){Ft!==G&&!W&&(n.colorMask(G,G,G,G),Ft=G)},setLocked:function(G){W=G},setClear:function(G,q,ut,Y,_t){_t===!0&&(G*=Y,q*=Y,ut*=Y),Mt.set(G,q,ut,Y),Ht.equals(Mt)===!1&&(n.clearColor(G,q,ut,Y),Ht.copy(Mt))},reset:function(){W=!1,Ft=null,Ht.set(-1,0,0,0)}}}function i(){let W=!1,Mt=!1,Ft=null,Ht=null,G=null;return{setReversed:function(q){if(Mt!==q){let ut=t.get("EXT_clip_control");q?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),Mt=q;let Y=G;G=null,this.setClear(Y)}},getReversed:function(){return Mt},setTest:function(q){q?b(n.DEPTH_TEST):C(n.DEPTH_TEST)},setMask:function(q){Ft!==q&&!W&&(n.depthMask(q),Ft=q)},setFunc:function(q){if(Mt&&(q=hm[q]),Ht!==q){switch(q){case Gl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case na:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ht=q}},setLocked:function(q){W=q},setClear:function(q){G!==q&&(G=q,Mt&&(q=1-q),n.clearDepth(q))},reset:function(){W=!1,Ft=null,Ht=null,G=null,Mt=!1}}}function s(){let W=!1,Mt=null,Ft=null,Ht=null,G=null,q=null,ut=null,Y=null,_t=null;return{setTest:function(Et){W||(Et?b(n.STENCIL_TEST):C(n.STENCIL_TEST))},setMask:function(Et){Mt!==Et&&!W&&(n.stencilMask(Et),Mt=Et)},setFunc:function(Et,It,re){(Ft!==Et||Ht!==It||G!==re)&&(n.stencilFunc(Et,It,re),Ft=Et,Ht=It,G=re)},setOp:function(Et,It,re){(q!==Et||ut!==It||Y!==re)&&(n.stencilOp(Et,It,re),q=Et,ut=It,Y=re)},setLocked:function(Et){W=Et},setClear:function(Et){_t!==Et&&(n.clearStencil(Et),_t=Et)},reset:function(){W=!1,Mt=null,Ft=null,Ht=null,G=null,q=null,ut=null,Y=null,_t=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,g=[],_=null,d=!1,m=null,v=null,P=null,S=null,I=null,E=null,x=null,y=new ae(0,0,0),D=0,M=!1,z=null,V=null,B=null,j=null,K=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ht=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(it)[1]),Z=ht>=1):it.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Z=ht>=2);let gt=null,Dt={},yt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),R=new Be().fromArray(yt),k=new Be().fromArray(Pt);function w(W,Mt,Ft,Ht){let G=new Uint8Array(4),q=n.createTexture();n.bindTexture(W,q),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ut=0;ut<Ft;ut++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(Mt+ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return q}let L={};L[n.TEXTURE_2D]=w(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=w(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=w(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=w(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),b(n.DEPTH_TEST),a.setFunc(na),H(!1),et(ku),b(n.CULL_FACE),F(Sr);function b(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function C(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function $(W,Mt){return W===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===Mt&&p[n.READ_FRAMEBUFFER]===Mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Mt),p[n.DRAW_FRAMEBUFFER]=Mt,p[n.READ_FRAMEBUFFER]=Mt,!0):p[W]===Mt?!1:(n.bindFramebuffer(W,Mt),p[W]=Mt,!0)}function tt(W){return W===n.FRAMEBUFFER&&(W=n.DRAW_FRAMEBUFFER),p[W]||null}function ft(W,Mt){let Ft=g,Ht=!1;if(W){Ft=f.get(Mt),Ft===void 0&&(Ft=[],f.set(Mt,Ft));let G=W.textures;if(Ft.length!==G.length||Ft[0]!==n.COLOR_ATTACHMENT0){for(let q=0,ut=G.length;q<ut;q++)Ft[q]=n.COLOR_ATTACHMENT0+q;Ft.length=G.length,Ht=!0}}else Ft[0]!==n.BACK&&(Ft[0]=n.BACK,Ht=!0);Ht&&n.drawBuffers(Ft)}function ot(W){return _!==W?(n.useProgram(W),_=W,!0):!1}let rt={[br]:n.FUNC_ADD,[Lp]:n.FUNC_SUBTRACT,[Dp]:n.FUNC_REVERSE_SUBTRACT};rt[Np]=n.MIN,rt[Up]=n.MAX;let Tt={[Fp]:n.ZERO,[Op]:n.ONE,[Bp]:n.SRC_COLOR,[Xu]:n.SRC_ALPHA,[Wp]:n.SRC_ALPHA_SATURATE,[Gp]:n.DST_COLOR,[Hp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[qu]:n.ONE_MINUS_SRC_ALPHA,[Vp]:n.ONE_MINUS_DST_COLOR,[kp]:n.ONE_MINUS_DST_ALPHA,[Xp]:n.CONSTANT_COLOR,[qp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[Kp]:n.ONE_MINUS_CONSTANT_ALPHA};function F(W,Mt,Ft,Ht,G,q,ut,Y,_t,Et){if(W===Sr){d===!0&&(C(n.BLEND),d=!1);return}if(d===!1&&(b(n.BLEND),d=!0),W!==Ip){if(W!==m||Et!==M){if((v!==br||I!==br)&&(n.blendEquation(n.FUNC_ADD),v=br,I=br),Et)switch(W){case ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gu:n.blendFunc(n.ONE,n.ONE);break;case Vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Me("WebGLState: Invalid blending: ",W);break}else switch(W){case ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vu:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",W);break}P=null,S=null,E=null,x=null,y.set(0,0,0),D=0,m=W,M=Et}return}G=G||Mt,q=q||Ft,ut=ut||Ht,(Mt!==v||G!==I)&&(n.blendEquationSeparate(rt[Mt],rt[G]),v=Mt,I=G),(Ft!==P||Ht!==S||q!==E||ut!==x)&&(n.blendFuncSeparate(Tt[Ft],Tt[Ht],Tt[q],Tt[ut]),P=Ft,S=Ht,E=q,x=ut),(Y.equals(y)===!1||_t!==D)&&(n.blendColor(Y.r,Y.g,Y.b,_t),y.copy(Y),D=_t),m=W,M=!1}function Q(W,Mt){W.side===De?C(n.CULL_FACE):b(n.CULL_FACE);let Ft=W.side===An;Mt&&(Ft=!Ft),H(Ft),W.blending===ga&&W.transparent===!1?F(Sr):F(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ht=W.stencilWrite;o.setTest(Ht),Ht&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),mt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?b(n.SAMPLE_ALPHA_TO_COVERAGE):C(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(W){z!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),z=W)}function et(W){W!==Rp?(b(n.CULL_FACE),W!==V&&(W===ku?n.cullFace(n.BACK):W===Cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):C(n.CULL_FACE),V=W}function nt(W){W!==B&&(Z&&n.lineWidth(W),B=W)}function mt(W,Mt,Ft){W?(b(n.POLYGON_OFFSET_FILL),(j!==Mt||K!==Ft)&&(j=Mt,K=Ft,a.getReversed()&&(Mt=-Mt,Ft=-Ft),n.polygonOffset(Mt,Ft))):C(n.POLYGON_OFFSET_FILL)}function pt(W){W?b(n.SCISSOR_TEST):C(n.SCISSOR_TEST)}function vt(W){W===void 0&&(W=n.TEXTURE0+st-1),gt!==W&&(n.activeTexture(W),gt=W)}function U(W,Mt,Ft){Ft===void 0&&(gt===null?Ft=n.TEXTURE0+st-1:Ft=gt);let Ht=Dt[Ft];Ht===void 0&&(Ht={type:void 0,texture:void 0},Dt[Ft]=Ht),(Ht.type!==W||Ht.texture!==Mt)&&(gt!==Ft&&(n.activeTexture(Ft),gt=Ft),n.bindTexture(W,Mt||L[W]),Ht.type=W,Ht.texture=Mt)}function Vt(){let W=Dt[gt];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function Nt(){try{n.compressedTexImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function dt(){try{n.texSubImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function At(){try{n.texSubImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function N(){try{n.texStorage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function T(){try{n.texStorage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function at(){try{n.texImage2D(...arguments)}catch(W){Me("WebGLState:",W)}}function Ut(){try{n.texImage3D(...arguments)}catch(W){Me("WebGLState:",W)}}function bt(W){return u[W]!==void 0?u[W]:n.getParameter(W)}function Xt(W,Mt){u[W]!==Mt&&(n.pixelStorei(W,Mt),u[W]=Mt)}function Jt(W){R.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),R.copy(W))}function St(W){k.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),k.copy(W))}function wt(W,Mt){let Ft=c.get(Mt);Ft===void 0&&(Ft=new WeakMap,c.set(Mt,Ft));let Ht=Ft.get(W);Ht===void 0&&(Ht=n.getUniformBlockIndex(Mt,W.name),n.uniformBlockBinding(Mt,Ht,Ht),Ft.set(W,Ht))}function qt(W,Mt,Ft){let G=c.get(Mt).get(W);l[G]!==Ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,Ft),l[G]=Ft)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},gt=null,Dt={},p={},l={},f=new WeakMap,g=[],_=null,d=!1,m=null,v=null,P=null,S=null,I=null,E=null,x=null,y=new ae(0,0,0),D=0,M=!1,z=null,V=null,B=null,j=null,K=null,R.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:b,disable:C,bindFramebuffer:$,getBoundFramebuffer:tt,drawBuffers:ft,useProgram:ot,setBlending:F,setMaterial:Q,setFlipSided:H,setCullFace:et,setLineWidth:nt,setPolygonOffset:mt,setScissorTest:pt,activeTexture:vt,bindTexture:U,unbindTexture:Vt,compressedTexImage2D:Ot,compressedTexImage3D:Nt,texImage2D:at,texImage3D:Ut,pixelStorei:Xt,getParameter:bt,updateUBOMapping:wt,uniformBlockBinding:qt,texStorage2D:N,texStorage3D:T,texSubImage2D:dt,texSubImage3D:At,compressedTexSubImage2D:Lt,compressedTexSubImage3D:kt,scissor:Jt,viewport:St,reset:oe}}function l_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set,p,f=new WeakMap,g=new Set,_=new FinalizationRegistry(N=>g.delete(N)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,T){return d?new OffscreenCanvas(N,T):Wa("canvas")}function v(N,T,at){let Ut=1,bt=kt(N);if((bt.width>at||bt.height>at)&&(Ut=at/Math.max(bt.width,bt.height)),Ut<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Xt=Math.floor(Ut*bt.width),Jt=Math.floor(Ut*bt.height);p===void 0&&(p=m(Xt,Jt));let St=T?m(Xt,Jt):p;return St.width=Xt,St.height=Jt,St.getContext("2d").drawImage(N,0,0,Xt,Jt),xe("WebGLRenderer: Texture has been resized from ("+bt.width+"x"+bt.height+") to ("+Xt+"x"+Jt+")."),St}else return"data"in N&&xe("WebGLRenderer: Image in DataTexture is too big ("+bt.width+"x"+bt.height+")."),N;return N}function P(N){return N.type===ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){n.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(N,T,at,Ut,bt,Xt=!1){if(N!==null){if(n[N]!==void 0)return n[N];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Jt;Ut&&(Jt=t.get("EXT_texture_norm16"),Jt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let St=T;if(T===n.RED&&(at===n.FLOAT&&(St=n.R32F),at===n.HALF_FLOAT&&(St=n.R16F),at===n.UNSIGNED_BYTE&&(St=n.R8),at===n.UNSIGNED_SHORT&&Jt&&(St=Jt.R16_EXT),at===n.SHORT&&Jt&&(St=Jt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(at===n.UNSIGNED_BYTE&&(St=n.R8UI),at===n.UNSIGNED_SHORT&&(St=n.R16UI),at===n.UNSIGNED_INT&&(St=n.R32UI),at===n.BYTE&&(St=n.R8I),at===n.SHORT&&(St=n.R16I),at===n.INT&&(St=n.R32I)),T===n.RG&&(at===n.FLOAT&&(St=n.RG32F),at===n.HALF_FLOAT&&(St=n.RG16F),at===n.UNSIGNED_BYTE&&(St=n.RG8),at===n.UNSIGNED_SHORT&&Jt&&(St=Jt.RG16_EXT),at===n.SHORT&&Jt&&(St=Jt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(at===n.UNSIGNED_BYTE&&(St=n.RG8UI),at===n.UNSIGNED_SHORT&&(St=n.RG16UI),at===n.UNSIGNED_INT&&(St=n.RG32UI),at===n.BYTE&&(St=n.RG8I),at===n.SHORT&&(St=n.RG16I),at===n.INT&&(St=n.RG32I)),T===n.RGB_INTEGER&&(at===n.UNSIGNED_BYTE&&(St=n.RGB8UI),at===n.UNSIGNED_SHORT&&(St=n.RGB16UI),at===n.UNSIGNED_INT&&(St=n.RGB32UI),at===n.BYTE&&(St=n.RGB8I),at===n.SHORT&&(St=n.RGB16I),at===n.INT&&(St=n.RGB32I)),T===n.RGBA_INTEGER&&(at===n.UNSIGNED_BYTE&&(St=n.RGBA8UI),at===n.UNSIGNED_SHORT&&(St=n.RGBA16UI),at===n.UNSIGNED_INT&&(St=n.RGBA32UI),at===n.BYTE&&(St=n.RGBA8I),at===n.SHORT&&(St=n.RGBA16I),at===n.INT&&(St=n.RGBA32I)),T===n.RGB&&(at===n.UNSIGNED_SHORT&&Jt&&(St=Jt.RGB16_EXT),at===n.SHORT&&Jt&&(St=Jt.RGB16_SNORM_EXT),at===n.UNSIGNED_INT_5_9_9_9_REV&&(St=n.RGB9_E5),at===n.UNSIGNED_INT_10F_11F_11F_REV&&(St=n.R11F_G11F_B10F)),T===n.RGBA){let wt=Xt?Va:Ne.getTransfer(bt);at===n.FLOAT&&(St=n.RGBA32F),at===n.HALF_FLOAT&&(St=n.RGBA16F),at===n.UNSIGNED_BYTE&&(St=wt===Je?n.SRGB8_ALPHA8:n.RGBA8),at===n.UNSIGNED_SHORT&&Jt&&(St=Jt.RGBA16_EXT),at===n.SHORT&&Jt&&(St=Jt.RGBA16_SNORM_EXT),at===n.UNSIGNED_SHORT_4_4_4_4&&(St=n.RGBA4),at===n.UNSIGNED_SHORT_5_5_5_1&&(St=n.RGB5_A1)}return(St===n.R16F||St===n.R32F||St===n.RG16F||St===n.RG32F||St===n.RGBA16F||St===n.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function x(N,T){let at;return N?T===null||T===Ji||T===Er?at=n.DEPTH24_STENCIL8:T===ci?at=n.DEPTH32F_STENCIL8:T===xa&&(at=n.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Er?at=n.DEPTH_COMPONENT24:T===ci?at=n.DEPTH_COMPONENT32F:T===xa&&(at=n.DEPTH_COMPONENT16),at}function y(N,T){return P(N)===!0||N.isFramebufferTexture&&N.minFilter!==un&&N.minFilter!==ti?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function D(N){let T=new WeakRef(N);i.get(N).__ref=T,g.add(T),_.register(N,T,T)}function M(N){let T=i.get(N).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function z(N){B(N.target)}function V(N){j(N.target)}function B(N){N.removeEventListener("dispose",z),M(N),st(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function j(N){N.removeEventListener("dispose",V),M(N),ht(N)}function K(){for(let N of g){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?j(T):B(T))}g.clear(),u.clear()}function st(N){let T=i.get(N);if(T.__webglInit===void 0)return;let at=N.source,Ut=f.get(at);if(Ut){let bt=Ut[T.__cacheKey];bt.usedTimes--,bt.usedTimes===0&&Z(N),Object.keys(Ut).length===0&&f.delete(at)}i.remove(N)}function Z(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let at=N.source,Ut=f.get(at);delete Ut[T.__cacheKey],a.memory.textures--}function ht(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let at=N.depthTexture;if(at&&at.renderTarget===N&&B(at),N.isWebGLCubeRenderTarget)for(let bt=0;bt<6;bt++){if(Array.isArray(T.__webglFramebuffer[bt]))for(let Xt=0;Xt<T.__webglFramebuffer[bt].length;Xt++)n.deleteFramebuffer(T.__webglFramebuffer[bt][Xt]);else n.deleteFramebuffer(T.__webglFramebuffer[bt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[bt])}else{if(Array.isArray(T.__webglFramebuffer))for(let bt=0;bt<T.__webglFramebuffer.length;bt++)n.deleteFramebuffer(T.__webglFramebuffer[bt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let bt=0;bt<T.__webglColorRenderbuffer.length;bt++)T.__webglColorRenderbuffer[bt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[bt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Ut=N.textures;for(let bt=0,Xt=Ut.length;bt<Xt;bt++){let Jt=i.get(Ut[bt]);Jt.__webglTexture&&(n.deleteTexture(Jt.__webglTexture),a.memory.textures--),i.remove(Ut[bt])}i.remove(N)}let it=0;function gt(){it=0}function Dt(){return it}function yt(N){it=N}function Pt(){let N=it;return N>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,N}function R(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function k(N,T){let at=i.get(N);if(N.isVideoTexture&&At(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&at.__version!==N.version){let Ut=N.image;if(Ut===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Ut.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{F(at,N,T);return}}else N.isExternalTexture&&(at.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,at.__webglTexture,n.TEXTURE0+T)}function w(N,T){let at=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){F(at,N,T);return}else N.isExternalTexture&&(at.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,at.__webglTexture,n.TEXTURE0+T)}function L(N,T){let at=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&at.__version!==N.version){F(at,N,T);return}e.bindTexture(n.TEXTURE_3D,at.__webglTexture,n.TEXTURE0+T)}function b(N,T){let at=i.get(N);if(N.version>0&&at.__version!==N.version){Q(at,N,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture,n.TEXTURE0+T)}let C={[wi]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},$={[un]:n.NEAREST,[wc]:n.NEAREST_MIPMAP_NEAREST,[tf]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Zp]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},tt={[nm]:n.NEVER,[hf]:n.ALWAYS,[im]:n.LESS,[lf]:n.LEQUAL,[sm]:n.EQUAL,[cf]:n.GEQUAL,[rm]:n.GREATER,[am]:n.NOTEQUAL};function ft(N,T){let at=T.magFilter,Ut=T.minFilter;if(T.type===ci&&T.format!==ns&&T.format!==os&&t.has("OES_texture_float_linear")===!1&&((at!==un||Ut!==un&&Ut!==wc)&&bi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=un,Ut=Ut!==un&&Ut!==ti&&T.mipmaps.length>0?wc:un),n.texParameteri(N,n.TEXTURE_WRAP_S,C[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,C[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,C[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,$[at]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,$[Ut]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,tt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==tf&&T.minFilter!==wr||T.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let bt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,bt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ot(N,T){let at=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",z),D(T));let Ut=T.source,bt=f.get(Ut);bt===void 0&&(bt={},f.set(Ut,bt));let Xt=R(T);if(Xt!==N.__cacheKey){bt[Xt]===void 0&&(bt[Xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,at=!0),bt[Xt].usedTimes++;let Jt=bt[N.__cacheKey];Jt!==void 0&&(bt[N.__cacheKey].usedTimes--,Jt.usedTimes===0&&Z(T)),N.__cacheKey=Xt,N.__webglTexture=bt[Xt].texture}return at}function rt(N,T,at){return Math.floor(Math.floor(N/at)/T)}function Tt(N,T,at,Ut){let Xt=N.updateRanges;if(Xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,at,Ut,T.data);else{Xt.sort((oe,W)=>oe.start-W.start);let Jt=0;for(let oe=1;oe<Xt.length;oe++){let W=Xt[Jt],Mt=Xt[oe],Ft=W.start+W.count,Ht=rt(Mt.start,T.width,4),G=rt(W.start,T.width,4);Mt.start<=Ft+1&&Ht===G&&rt(Mt.start+Mt.count-1,T.width,4)===Ht?W.count=Math.max(W.count,Mt.start+Mt.count-W.start):(++Jt,Xt[Jt]=Mt)}Xt.length=Jt+1;let St=e.getParameter(n.UNPACK_ROW_LENGTH),wt=e.getParameter(n.UNPACK_SKIP_PIXELS),qt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let oe=0,W=Xt.length;oe<W;oe++){let Mt=Xt[oe],Ft=Math.floor(Mt.start/4),Ht=Math.ceil(Mt.count/4),G=Ft%T.width,q=Math.floor(Ft/T.width),ut=Ht,Y=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,G),e.pixelStorei(n.UNPACK_SKIP_ROWS,q),e.texSubImage2D(n.TEXTURE_2D,0,G,q,ut,Y,at,Ut,T.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,St),e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt)}}function F(N,T,at){let Ut=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ut=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ut=n.TEXTURE_3D);let bt=ot(N,T),Xt=T.source;e.bindTexture(Ut,N.__webglTexture,n.TEXTURE0+at);let Jt=i.get(Xt);if(Xt.version!==Jt.__version||bt===!0){if(e.activeTexture(n.TEXTURE0+at),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Y=Ne.getPrimaries(Ne.workingColorSpace),_t=T.colorSpace===gi?null:Ne.getPrimaries(T.colorSpace),Et=T.colorSpace===gi||Y===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let wt=v(T.image,!1,s.maxTextureSize);wt=Lt(T,wt);let qt=r.convert(T.format,T.colorSpace),oe=r.convert(T.type),W=E(T.internalFormat,qt,oe,T.normalized,T.colorSpace,T.isVideoTexture);ft(Ut,T);let Mt,Ft=T.mipmaps,Ht=T.isVideoTexture!==!0,G=Jt.__version===void 0||bt===!0,q=Xt.dataReady,ut=y(T,wt);if(T.isDepthTexture)W=x(T.format===os,T.type),G&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,W,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,W,wt.width,wt.height,0,qt,oe,null));else if(T.isDataTexture)if(Ft.length>0){Ht&&G&&e.texStorage2D(n.TEXTURE_2D,ut,W,Ft[0].width,Ft[0].height);for(let Y=0,_t=Ft.length;Y<_t;Y++)Mt=Ft[Y],Ht?q&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,qt,oe,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,W,Mt.width,Mt.height,0,qt,oe,Mt.data);T.generateMipmaps=!1}else Ht?(G&&e.texStorage2D(n.TEXTURE_2D,ut,W,wt.width,wt.height),q&&Tt(T,wt,qt,oe)):e.texImage2D(n.TEXTURE_2D,0,W,wt.width,wt.height,0,qt,oe,wt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ht&&G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,W,Ft[0].width,Ft[0].height,wt.depth);for(let Y=0,_t=Ft.length;Y<_t;Y++)if(Mt=Ft[Y],T.format!==Ai)if(qt!==null)if(Ht){if(q)if(T.layerUpdates.size>0){let Et=yf(Mt.width,Mt.height,T.format,T.type);for(let It of T.layerUpdates){let re=Mt.data.subarray(It*Et/Mt.data.BYTES_PER_ELEMENT,(It+1)*Et/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,It,Mt.width,Mt.height,1,qt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,wt.depth,qt,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,W,Mt.width,Mt.height,wt.depth,0,Mt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?q&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,wt.depth,qt,oe,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,W,Mt.width,Mt.height,wt.depth,0,qt,oe,Mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ht&&G&&e.texStorage2D(n.TEXTURE_2D,ut,W,Ft[0].width,Ft[0].height);for(let Y=0,_t=Ft.length;Y<_t;Y++)Mt=Ft[Y],T.format!==Ai?qt!==null?Ht?q&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,qt,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,W,Mt.width,Mt.height,0,Mt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?q&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,qt,oe,Mt.data):e.texImage2D(n.TEXTURE_2D,Y,W,Mt.width,Mt.height,0,qt,oe,Mt.data)}else if(T.isDataArrayTexture)if(Ht){if(G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,W,wt.width,wt.height,wt.depth),q)if(T.layerUpdates.size>0){let Y=yf(wt.width,wt.height,T.format,T.type);for(let _t of T.layerUpdates){let Et=wt.data.subarray(_t*Y/wt.data.BYTES_PER_ELEMENT,(_t+1)*Y/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,wt.width,wt.height,1,qt,oe,Et)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,qt,oe,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,W,wt.width,wt.height,wt.depth,0,qt,oe,wt.data);else if(T.isData3DTexture)Ht?(G&&e.texStorage3D(n.TEXTURE_3D,ut,W,wt.width,wt.height,wt.depth),q&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,qt,oe,wt.data)):e.texImage3D(n.TEXTURE_3D,0,W,wt.width,wt.height,wt.depth,0,qt,oe,wt.data);else if(T.isFramebufferTexture){if(G)if(Ht)e.texStorage2D(n.TEXTURE_2D,ut,W,wt.width,wt.height);else{let Y=wt.width,_t=wt.height;for(let Et=0;Et<ut;Et++)e.texImage2D(n.TEXTURE_2D,Et,W,Y,_t,0,qt,oe,null),Y>>=1,_t>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Y=n.canvas;if(Y.getAttribute("content")!=="drawable"&&Y.setAttribute("content","drawable"),wt.hasAttribute("drawable")||wt.setAttribute("drawable",""),wt.parentNode!==Y){Y.appendChild(wt),u.add(T),Y.onpaint=re=>{let ee=re.changedElements;for(let de of u)ee.includes(de.image)&&(de.needsUpdate=!0)},Y.requestPaint();return}let _t;try{_t=Y.getElementImageDefaultSize(wt)}catch(re){if(re.name!=="InvalidStateError")throw re;Y.requestPaint();return}let Et=Math.ceil(_t.width),It=Math.ceil(_t.height);if(Et===0||It===0)return;(G||N.__width!==Et||N.__height!==It)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Et,It,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=Et,N.__height=It),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,wt,{width:Et,height:It}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Ht&&G){let Y=kt(Ft[0]);e.texStorage2D(n.TEXTURE_2D,ut,W,Y.width,Y.height)}for(let Y=0,_t=Ft.length;Y<_t;Y++)Mt=Ft[Y],Ht?q&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,qt,oe,Mt):e.texImage2D(n.TEXTURE_2D,Y,W,qt,oe,Mt);T.generateMipmaps=!1}else if(Ht){if(G){let Y=kt(wt);e.texStorage2D(n.TEXTURE_2D,ut,W,Y.width,Y.height)}q&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,qt,oe,wt)}else e.texImage2D(n.TEXTURE_2D,0,W,qt,oe,wt);P(T)&&T.mipmapsAutoUpdate===!0&&S(Ut),Jt.__version=Xt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Q(N,T,at){if(T.image.length!==6)return;let Ut=ot(N,T),bt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+at);let Xt=i.get(bt);if(bt.version!==Xt.__version||Ut===!0){e.activeTexture(n.TEXTURE0+at);let Jt=Ne.getPrimaries(Ne.workingColorSpace),St=T.colorSpace===gi?null:Ne.getPrimaries(T.colorSpace),wt=T.colorSpace===gi||Jt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,W=[];for(let It=0;It<6;It++)!qt&&!oe?W[It]=v(T.image[It],!0,s.maxCubemapSize):W[It]=oe?T.image[It].image:T.image[It],W[It]=Lt(T,W[It]);let Mt=W[0],Ft=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),G=E(T.internalFormat,Ft,Ht,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,ut=Xt.__version===void 0||Ut===!0,Y=bt.dataReady,_t=y(T,Mt);ft(n.TEXTURE_CUBE_MAP,T);let Et;if(T.isDepthTexture){if(G=x(T.format===os,T.type),ut)if(q)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,Mt.width,Mt.height);else for(let It=0;It<6;It++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,G,Mt.width,Mt.height,0,Ft,Ht,null)}else if(qt){q&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,G,Mt.width,Mt.height);for(let It=0;It<6;It++){Et=W[It].mipmaps;for(let re=0;re<Et.length;re++){let ee=Et[re];T.format!==Ai?Ft!==null?q?Y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re,0,0,ee.width,ee.height,Ft,ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re,G,ee.width,ee.height,0,ee.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re,0,0,ee.width,ee.height,Ft,Ht,ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re,G,ee.width,ee.height,0,Ft,Ht,ee.data)}}}else{if(Et=T.mipmaps,q&&ut){Et.length>0&&_t++;let It=kt(W[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,G,It.width,It.height)}for(let It=0;It<6;It++)if(oe){q?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,W[It].width,W[It].height,Ft,Ht,W[It].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,G,W[It].width,W[It].height,0,Ft,Ht,W[It].data);for(let re=0;re<Et.length;re++){let de=Et[re].image[It].image;q?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re+1,0,0,de.width,de.height,Ft,Ht,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re+1,G,de.width,de.height,0,Ft,Ht,de.data)}}else{q?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,Ft,Ht,W[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,G,Ft,Ht,W[It]);for(let re=0;re<Et.length;re++){let ee=Et[re];q?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re+1,0,0,Ft,Ht,ee.image[It]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+It,re+1,G,Ft,Ht,ee.image[It])}}}P(T)&&T.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Xt.__version=bt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function H(N,T,at,Ut,bt,Xt){let Jt=r.convert(at.format,at.colorSpace),St=r.convert(at.type),wt=E(at.internalFormat,Jt,St,at.normalized,at.colorSpace),qt=i.get(T),oe=i.get(at);if(oe.__renderTarget=T,!qt.__hasExternalTextures){let W=Math.max(1,T.width>>Xt),Mt=Math.max(1,T.height>>Xt);bt===n.TEXTURE_3D||bt===n.TEXTURE_2D_ARRAY?e.texImage3D(bt,Xt,wt,W,Mt,T.depth,0,Jt,St,null):e.texImage2D(bt,Xt,wt,W,Mt,0,Jt,St,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),dt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,bt,oe.__webglTexture,0,Nt(T)):(bt===n.TEXTURE_2D||bt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&bt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ut,bt,oe.__webglTexture,Xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(N,T,at){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let Ut=T.depthTexture,bt=Ut&&Ut.isDepthTexture?Ut.type:null,Xt=x(T.stencilBuffer,bt),Jt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(T),Xt,T.width,T.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(T),Xt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Jt,n.RENDERBUFFER,N)}else{let Ut=T.textures;for(let bt=0;bt<Ut.length;bt++){let Xt=Ut[bt],Jt=r.convert(Xt.format,Xt.colorSpace),St=r.convert(Xt.type),wt=E(Xt.internalFormat,Jt,St,Xt.normalized,Xt.colorSpace);dt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(T),wt,T.width,T.height):at?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(T),wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(N,T,at){let Ut=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let bt=i.get(T.depthTexture);bt.__renderTarget=T;let Xt=Ut?T.depthTexture.image[0]:T.depthTexture.image;(!bt.__webglTexture||Xt.width!==T.width||Xt.height!==T.height)&&(Xt.width=T.width,Xt.height=T.height,T.depthTexture.needsUpdate=!0),Ut?b(T.depthTexture,0):k(T.depthTexture,0);let Jt=bt.__webglTexture,St=Nt(T),wt=Ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+at:n.TEXTURE_2D,qt=T.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ns)dt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,qt,wt,Jt,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,qt,wt,Jt,0);else if(T.depthTexture.format===os)dt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,qt,wt,Jt,0,St):n.framebufferTexture2D(n.FRAMEBUFFER,qt,wt,Jt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(N){let T=i.get(N),at=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let Ut=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ut){let bt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ut.removeEventListener("dispose",bt)};Ut.addEventListener("dispose",bt),T.__depthDisposeCallback=bt}T.__boundDepthTexture=Ut}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(at)for(let Ut=0;Ut<6;Ut++)nt(T.__webglFramebuffer[Ut],N,Ut);else N.texture.mipmaps.length>0?nt(T.__webglFramebuffer[0],N,0):nt(T.__webglFramebuffer,N,0);else if(at){T.__webglDepthbuffer=[];for(let Ut=0;Ut<6;Ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Ut]),T.__webglDepthbuffer[Ut]===void 0)T.__webglDepthbuffer[Ut]=n.createRenderbuffer(),et(T.__webglDepthbuffer[Ut],N,!1);else{let bt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xt=T.__webglDepthbuffer[Ut];n.bindRenderbuffer(n.RENDERBUFFER,Xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Xt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),et(T.__webglDepthbuffer,N,!1);else{let bt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Xt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,Xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(N,T,at){let Ut=i.get(N);T!==void 0&&H(Ut.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),at!==void 0&&mt(N)}function vt(N){let T=N.texture,at=i.get(N),Ut=i.get(T);N.addEventListener("dispose",V),D(N);let bt=N.textures,Xt=N.isWebGLCubeRenderTarget===!0,Jt=bt.length>1;if(Jt||(Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture()),Ut.__version=T.version,a.memory.textures++),Xt){at.__webglFramebuffer=[];for(let St=0;St<6;St++)if(T.mipmaps.length>0){at.__webglFramebuffer[St]=[];for(let wt=0;wt<T.mipmaps.length;wt++)at.__webglFramebuffer[St][wt]=n.createFramebuffer()}else at.__webglFramebuffer[St]=n.createFramebuffer()}else{if(T.mipmaps.length>0){at.__webglFramebuffer=[];for(let St=0;St<T.mipmaps.length;St++)at.__webglFramebuffer[St]=n.createFramebuffer()}else at.__webglFramebuffer=n.createFramebuffer();if(Jt)for(let St=0,wt=bt.length;St<wt;St++){let qt=i.get(bt[St]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&dt(N)===!1){at.__webglMultisampledFramebuffer=n.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let St=0;St<bt.length;St++){let wt=bt[St];at.__webglColorRenderbuffer[St]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,at.__webglColorRenderbuffer[St]);let qt=r.convert(wt.format,wt.colorSpace),oe=r.convert(wt.type),W=E(wt.internalFormat,qt,oe,wt.normalized,wt.colorSpace,N.isXRRenderTarget===!0),Mt=Nt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,W,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,at.__webglColorRenderbuffer[St])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(at.__webglDepthRenderbuffer=n.createRenderbuffer(),et(at.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Xt){e.bindTexture(n.TEXTURE_CUBE_MAP,Ut.__webglTexture),ft(n.TEXTURE_CUBE_MAP,T);for(let St=0;St<6;St++)if(T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)H(at.__webglFramebuffer[St][wt],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,wt);else H(at.__webglFramebuffer[St],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);P(T)?S(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Jt){for(let St=0,wt=bt.length;St<wt;St++){let qt=bt[St],oe=i.get(qt),W=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(W=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(W,oe.__webglTexture),ft(W,qt),H(at.__webglFramebuffer,N,qt,n.COLOR_ATTACHMENT0+St,W,0),P(qt)&&S(W)}e.unbindTexture()}else{let St=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(St=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,Ut.__webglTexture),ft(St,T),T.mipmaps.length>0)for(let wt=0;wt<T.mipmaps.length;wt++)H(at.__webglFramebuffer[wt],N,T,n.COLOR_ATTACHMENT0,St,wt);else H(at.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,St,0);P(T)?S(St):T.mipmaps.length>0&&n.texParameteri(St,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&mt(N)}function U(N){let T=N.textures;for(let at=0,Ut=T.length;at<Ut;at++){let bt=T[at];if(P(bt)&&bt.mipmapsAutoUpdate===!0){let Xt=I(N),Jt=i.get(bt).__webglTexture;e.bindTexture(Xt,Jt),S(Xt),e.unbindTexture()}}}let Vt=[];function Ot(N){if(N.samples>0){if(dt(N)===!1){let T=N.textures,at=N.width,Ut=N.height,bt=n.COLOR_BUFFER_BIT,Xt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Jt=i.get(N),St=T.length>1;if(St)for(let qt=0;qt<T.length;qt++)e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let qt=0;qt<T.length;qt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(bt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(bt|=n.STENCIL_BUFFER_BIT)),St){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[qt]);let oe=i.get(T[qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,at,Ut,0,0,at,Ut,bt,n.NEAREST),l===!0&&(Vt.length=0,Vt.push(n.COLOR_ATTACHMENT0+qt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Vt.push(Xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),St)for(let qt=0;qt<T.length;qt++){e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[qt]);let oe=i.get(T[qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,oe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Nt(N){return Math.min(s.maxSamples,N.samples)}function dt(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function At(N){let T=a.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function Lt(N,T){let at=N.colorSpace,Ut=N.format,bt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||at!==Ga&&at!==gi&&(Ne.getTransfer(at)===Je?(Ut!==Ai||bt!==li)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",at)),T}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=gt,this.getTextureUnits=Dt,this.setTextureUnits=yt,this.setTexture2D=k,this.setTexture2DArray=w,this.setTexture3D=L,this.setTextureCube=b,this.rebindTextures=pt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=dt,this.dispose=K}function c_(n,t){function e(i,s=gi){let r,a=Ne.getTransfer(s);if(i===li)return n.UNSIGNED_BYTE;if(i===Tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ef)return n.BYTE;if(i===nf)return n.SHORT;if(i===xa)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===af)return n.ALPHA;if(i===of)return n.RGB;if(i===Ai)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===Rc)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===js)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Ic)return n.RGBA_INTEGER;if(i===To||i===Ao||i===Ro||i===Co)if(a===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Nc||i===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Oc||i===Bc||i===zc||i===Hc||i===Po||i===kc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fc||i===Oc)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zc)return r.COMPRESSED_R11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Po)return r.COMPRESSED_RG11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Kc||i===Jc||i===Qc||i===jc||i===Zc||i===$c||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$c)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===eh)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===nh)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rh||i===ah||i===Io||i===oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function d_(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,mf(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,P,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,S)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,v,P):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===An&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===An&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),P=v.envMap,S=v.envMapRotation;P&&(d.envMap.value=P,d.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(S)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(jm),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,P){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=P*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function p_(n,t,e,i){let s={},r={};function a(v,P){let S=P.program;i.uniformBlockBinding(v,S,s[v.id])}function o(v,P){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",d));let I=P.program;i.updateUBOMapping(v,I);let E=t.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let P=n.createBuffer(),S=v.__size,I=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,S,I),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(v){let P=s[v.id],S=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let E=0,x=S.length;E<x;E++){let y=S[E];if(Array.isArray(y))for(let D=0,M=y.length;D<M;D++)h(y[D],E,D,I);else h(y,E,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,P,S,I){if(p(v,P,S,I)===!0){let E=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){let M=x[D],z=_(M,!0);u(M,v.__data,y),y+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,v.__data)}}function u(v,P,S){typeof v=="number"||typeof v=="boolean"?P[S]=v:v.isMatrix3?(P[S]=v.elements[0],P[S+1]=v.elements[1],P[S+2]=v.elements[2],P[S+3]=0,P[S+4]=v.elements[3],P[S+5]=v.elements[4],P[S+6]=v.elements[5],P[S+7]=0,P[S+8]=v.elements[6],P[S+9]=v.elements[7],P[S+10]=v.elements[8],P[S+11]=0):ArrayBuffer.isView(v)?P.set(v.subarray(0,P.length-S),S):v.toArray(P,S)}function p(v,P,S,I){let E=v.value,x=P+"_"+S;if(Array.isArray(E)){I[x]===void 0&&(I[x]=[]);let y=I[x],D=!1;for(let M=0;M<E.length;M++)f(E[M],y,M)===!0&&(D=!0);return D}return f(E,I,x)}function f(v,P,S){if(P[S]===void 0)return typeof v=="number"||typeof v=="boolean"?P[S]=v:ArrayBuffer.isView(v)?P[S]=v.slice():P[S]=v.clone(),!0;{let I=P[S];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return P[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function g(v){let P=v.uniforms,S=0,I=16;for(let x=0,y=P.length;x<y;x++){let D=Array.isArray(P[x])?P[x]:[P[x]];for(let M=0,z=D.length;M<z;M++){let V=D[M],B=Array.isArray(V.value)?V.value:[V.value],j=Array.isArray(P[x])||Array.isArray(V.value),K=S;for(let Z=0,ht=B.length;Z<ht;Z++){let it=B[Z],gt=_(it,j),Dt=S%I,yt=Dt%gt.boundary,Pt=Dt+yt;S+=yt,Pt!==0&&I-Pt<gt.storage&&(S+=I-Pt),Z===0&&(K=S),S+=gt.storage}let st=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new st((S-K)/Float32Array.BYTES_PER_ELEMENT),V.__offset=K}}let E=S%I;return E>0&&(S+=I-E),v.__size=S,v.__cache={},this}function _(v,P){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",v),P===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(v){let P=v.target;P.removeEventListener("dispose",d),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function g_(){return ls===null&&(ls=new ca(m_,16,16,js,mi),ls.name="DFG_LUT",ls.minFilter=ti,ls.magFilter=ti,ls.wrapS=_i,ls.wrapT=_i,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Kx,Jx,Qx,jx,Zx,$x,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,My,_y,Sy,by,wy,Ey,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,Hy,ky,Gy,Vy,Wy,Xy,qy,Yy,Ky,Jy,Qy,jy,Zy,$y,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,Mv,_v,Sv,bv,wv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,Hv,kv,Gv,Vv,Wv,Xv,qv,Yv,Kv,Jv,Qv,jv,Zv,$v,t1,e1,n1,i1,s1,r1,a1,o1,l1,Pe,Uo,dh,c1,Sm,h1,Af,Zt,cs,uh,f1,Gm,bm,y1,v1,Vm,Wm,M1,_1,S1,va,D1,Xm,qm,Ym,Km,Jm,Qm,wm,Em,Tm,Am,Rm,Rf,Cf,Pf,Ef,ya,SM,bM,Im,AM,fh,DM,UM,OM,zM,kM,WM,Lf,Df,ZM,n_,i_,s_,r_,Hm,Do,Tf,h_,u_,Nf,Uf,f_,jm,m_,ls,mh,hs=Zn(()=>{wf();wf();Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ix=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,My=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_y=`#ifdef USE_ANISOTROPY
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ay=`uniform sampler2D dfgLUT;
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
}`,Ry=`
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,Hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`#ifdef USE_MORPHTARGETS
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
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform float backgroundBlurriness;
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`#include <common>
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
}`,Fv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,Qv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,t1=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,n1=`#define TOON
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
}`,i1=`uniform float size;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,l1=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Px,alphahash_pars_fragment:Ix,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:zx,begin_vertex:Hx,beginnormal_vertex:kx,bsdfs:Gx,iridescence_fragment:Vx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Kx,color_fragment:Jx,color_pars_fragment:Qx,color_pars_vertex:jx,color_vertex:Zx,common:$x,defaultnormal_vertex:ty,displacementmap_pars_vertex:ey,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:sy,colorspace_fragment:ry,colorspace_pars_fragment:ay,envmap_fragment:oy,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:hy,envmap_physical_pars_fragment:_y,envmap_vertex:uy,fog_vertex:fy,fog_pars_vertex:dy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:xy,lights_lambert_fragment:yy,lights_lambert_pars_fragment:vy,lights_pars_begin:My,lights_toon_fragment:Sy,lights_toon_pars_fragment:by,lights_phong_fragment:wy,lights_phong_pars_fragment:Ey,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ry,lights_fragment_maps:Cy,lights_fragment_end:Py,lightprobes_pars_fragment:Iy,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Uy,map_fragment:Fy,map_pars_fragment:Oy,map_particle_fragment:By,map_particle_pars_fragment:zy,metalnessmap_fragment:Hy,metalnessmap_pars_fragment:ky,morphinstance_vertex:Gy,morphcolor_vertex:Vy,morphnormal_vertex:Wy,morphtarget_pars_vertex:Xy,morphtarget_vertex:qy,normal_fragment_begin:Yy,normal_fragment_maps:Ky,normal_pars_fragment:Jy,normal_pars_vertex:Qy,normal_vertex:jy,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:ev,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:fv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:yv,specularmap_fragment:vv,specularmap_pars_fragment:Mv,tonemapping_fragment:_v,tonemapping_pars_fragment:Sv,transmission_fragment:bv,transmission_pars_fragment:wv,uv_pars_fragment:Ev,uv_pars_vertex:Tv,uv_vertex:Av,worldpos_vertex:Rv,background_vert:Cv,background_frag:Pv,backgroundCube_vert:Iv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Uv,depth_frag:Fv,distance_vert:Ov,distance_frag:Bv,equirect_vert:zv,equirect_frag:Hv,linedashed_vert:kv,linedashed_frag:Gv,meshbasic_vert:Vv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Kv,meshnormal_vert:Jv,meshnormal_frag:Qv,meshphong_vert:jv,meshphong_frag:Zv,meshphysical_vert:$v,meshphysical_frag:t1,meshtoon_vert:e1,meshtoon_frag:n1,points_vert:i1,points_frag:s1,shadow_vert:r1,shadow_frag:a1,sprite_vert:o1,sprite_frag:l1},Uo=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Sr});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===wr&&(e.minFilter=ti),new pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},dh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pa(1,10,null),this._boxMesh=new Qt(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rs||t.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};c1=256,Sm=256,h1=512,Af=class{constructor(t){this._cubeMapGenerator=new dh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(lh(6/r),16),c1),o=Math.min(2*a,Sm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ph(a,!1,!1),i.texture.minFilter=ti);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u1());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===Qs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lh(s),Sm),h1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ph(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Zt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},cs={basic:{uniforms:Jn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Jn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Jn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Jn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Jn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Jn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Jn([Zt.points,Zt.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Jn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Jn([Zt.common,Zt.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Jn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Jn([Zt.sprite,Zt.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:Jn([Zt.common,Zt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:Jn([Zt.lights,Zt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};cs.physical={uniforms:Jn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};uh={r:0,b:0,g:0},f1=new _e,Gm=new be;Gm.set(-1,0,0,0,1,0,0,0,1);bm=256,y1=3,v1=20,Vm=256,Wm=16,M1=3,_1=new X,S1=new ae,va=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=_1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(S1));let d=new pa(i,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bm,lh(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===Qs?this._setSize(t.image.length===0?bm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ph(t,!1,!1),i=Math.log2(t)-y1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ph(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b1(),this._integrationMaterial=w1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-M1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};D1={[Yu]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[ju]:"AGX_TONE_MAPPING",[Zu]:"NEUTRAL_TONE_MAPPING",[Qu]:"CUSTOM_TONE_MAPPING"};Xm=new ei,qm=new As(1,1),Ym=new to(1),Km=new qa,Jm=new tc,Qm=new $a,wm=[],Em=[],Tm=new Float32Array(16),Am=new Float32Array(9),Rm=new Float32Array(4);Rf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tM(e.type)}},Cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=MM(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ef=/(\w+)(\])?(\[|\.)?/g;ya=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);_M(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};SM=37297,bM=0;Im=new be;AM={[Yu]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[bo]:"ACESFilmic",[ju]:"AgX",[Zu]:"Neutral",[Qu]:"Custom"};fh=new X;DM=/^[ \t]*#include +<([\w\d./]+)>/gm;UM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;OM={[_r]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};zM={[Qs]:"ENVMAP_MODE_REFRACTION"};kM={[bc]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};WM=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Df(t),e.set(t,i)),i}},Df=class{constructor(t){this.id=WM++,this.code=t,this.usedTimes=0}};ZM=0;n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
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
}`,s_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],r_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Hm=new _e,Do=new X,Tf=new X;h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ti({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends is{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,_=typeof XRWebGLBinding<"u",d=new Nf,m={},v=e.getContextAttributes(),P=null,S=null,I=[],E=[],x=new zt,y=null,D=null,M=new kn;M.viewport=new Be;let z=new kn;z.viewport=new Be;let V=[M,z],B=new _c,j=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let k=I[R];return k===void 0&&(k=new oa,I[R]=k),k.getTargetRaySpace()},this.getControllerGrip=function(R){let k=I[R];return k===void 0&&(k=new oa,I[R]=k),k.getGripSpace()},this.getHand=function(R){let k=I[R];return k===void 0&&(k=new oa,I[R]=k),k.getHandSpace()};function st(R){let k=E.indexOf(R.inputSource);if(k===-1)return;let w=I[k];w!==void 0&&(w.update(R.inputSource,R.frame,c||a),w.dispatchEvent({type:R.type,data:R.inputSource}))}function Z(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ht);for(let R=0;R<I.length;R++){let k=E[R];k!==null&&(E[R]=null,I[R].disconnect(k))}j=null,K=null,d.reset();for(let R in m)delete m[R];if(t.setRenderTarget(P),f=null,p=null,u=null,s=null,S=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),D!==null){let R=D.camera;R.fov=D.fov,R.zoom=D.zoom,R.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,i.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,i.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let w=null,L=null,b=null;v.depth&&(b=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w=v.stencil?os:ns,L=v.stencil?Er:Ji);let C={colorFormat:e.RGBA8,depthFormat:b,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(C),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new ni(p.textureWidth,p.textureHeight,{format:Ai,type:li,depthTexture:new As(p.textureWidth,p.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let w={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,w),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ni(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:li,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ht(R){for(let k=0;k<R.removed.length;k++){let w=R.removed[k],L=E.indexOf(w);L>=0&&(E[L]=null,I[L].disconnect(w))}for(let k=0;k<R.added.length;k++){let w=R.added[k],L=E.indexOf(w);if(L===-1){for(let C=0;C<I.length;C++)if(C>=E.length){E.push(w),L=C;break}else if(E[C]===null){E[C]=w,L=C;break}if(L===-1)break}let b=I[L];b&&b.connect(w)}}function it(R,k){k===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(k.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let k=R.near,w=R.far;d.texture!==null&&(d.depthNear>0&&(k=d.depthNear),d.depthFar>0&&(w=d.depthFar)),B.near=z.near=M.near=k,B.far=z.far=M.far=w,(j!==B.near||K!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,K=B.far),B.layers.mask=R.layers.mask|6,M.layers.mask=B.layers.mask&-5,z.layers.mask=B.layers.mask&-3;let L=R.parent,b=B.cameras;it(B,L);for(let C=0;C<b.length;C++)it(b[C],L);B.projectionMatrix.copy(M.projectionMatrix),B.projectionMatrixInverse.copy(M.projectionMatrixInverse),D===null&&R.isPerspectiveCamera&&(D={camera:R,fov:R.fov,zoom:R.zoom}),gt(R,B,L)};function gt(R,k,w){w===null?R.matrix.copy(k.matrixWorld):(R.matrix.copy(w.matrixWorld),R.matrix.invert(),R.matrix.multiply(k.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(k.projectionMatrix),R.projectionMatrixInverse.copy(k.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=jl*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(R){l=R,p!==null&&(p.fixedFoveation=R),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=R)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(B)},this.getCameraTexture=function(R){return m[R]};let Dt=null;function yt(R,k){if(h=k.getViewerPose(c||a),g=k,h!==null){let w=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let L=!1;w.length!==B.cameras.length&&(B.cameras.length=0,L=!0);for(let tt=0;tt<w.length;tt++){let ft=w[tt],ot=null;if(f!==null)ot=f.getViewport(ft);else{let Tt=u.getViewSubImage(p,ft);ot=Tt.viewport,tt===0&&(t.setRenderTargetTextures(S,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(S))}let rt=V[tt];rt===void 0&&(rt=new kn,rt.layers.enable(tt),rt.viewport=new Be,V[tt]=rt),rt.matrix.fromArray(ft.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ft.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ot.x,ot.y,ot.width,ot.height),tt===0&&(B.matrix.copy(rt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),L===!0&&B.cameras.push(rt)}let b=s.enabledFeatures;if(b&&b.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let tt=u.getDepthInformation(w[0]);tt&&tt.isValid&&tt.texture&&d.init(tt,s.renderState)}if(b&&b.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let tt=0;tt<w.length;tt++){let ft=w[tt].camera;if(ft){let ot=m[ft];ot||(ot=new eo,m[ft]=ot);let rt=u.getCameraImage(ft);ot.sourceTexture=rt}}}}for(let w=0;w<I.length;w++){let L=E[w],b=I[w];L!==null&&b!==void 0&&b.update(L,k,c||a)}Dt&&Dt(R,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),g=null}let Pt=new km;Pt.setAnimationLoop(yt),this.setAnimationLoop=function(R){Dt=R},this.dispose=function(){}}},f_=new _e,jm=new be;jm.set(-1,0,0,0,1,0,0,0,1);m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;mh=class{constructor(t={}){let{canvas:e=om(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=li}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,d=new Set([Ic,Pc,Cc]),m=new Set([li,Ji,xa,Er,Tc,Ac]),v=new Uint32Array(4),P=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,E=null,x=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=as,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,z=!1,V=null,B=null,j=null,K=null;this._outputColorSpace=yn;let st=0,Z=0,ht=null,it=-1,gt=null,Dt=new Be,yt=new Be,Pt=null,R=new ae(0),k=0,w=e.width,L=e.height,b=1,C=null,$=null,tt=new Be(0,0,w,L),ft=new Be(0,0,w,L),ot=!1,rt=new Vs,Tt=new nc,F=!1,Q=!1,H=new _e,et=new X,nt=new Be,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function vt(){return ht===null?b:1}let U=i;function Vt(A,J){return e.getContext(A,J)}let Ot,Nt,dt,At,Lt,kt,N,T,at,Ut,bt,Xt,Jt,St,wt,qt,oe,W,Mt,Ft,Ht,G,q;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",It,!1),U===null){let J="webgl2";if(U=Vt(J,A),U===null)throw Vt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(A){throw e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Me("WebGLRenderer: "+A.message),A}function ut(){Ot=new A1(U),Ot.init(),Ht=new c_(U,Ot),Nt=new g1(U,Ot,t,Ht),dt=new o_(U,Ot),Nt.reversedDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),B=U.createFramebuffer(),j=U.createFramebuffer(),K=U.createFramebuffer(),At=new P1(U),Lt=new YM,kt=new l_(U,Ot,dt,Lt,Nt,Ht,At),N=new T1(M),T=new Cx(U),G=new p1(U,T),at=new R1(U,T,At,G),Ut=new L1(U,at,T,G,At),W=new I1(U,Nt,kt),wt=new x1(Lt),bt=new qM(M,N,Ot,Nt,G,wt),Xt=new d_(M,Lt),Jt=new JM,St=new e_(Ot),oe=new d1(M,N,dt,Ut,g,l),qt=new a_(M,Ut,Nt),q=new p_(U,At,Nt,dt),Mt=new m1(U,Ot,At),Ft=new C1(U,Ot,At),At.programs=bt.programs,M.capabilities=Nt,M.extensions=Ot,M.properties=Lt,M.renderLists=Jt,M.shadowMap=qt,M.state=dt,M.info=At}_!==li&&(D=new N1(_,e.width,e.height,o,s,r));let Y=new Uf(M,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(A){A===void 0||A===b||(b=A,this.setSize(w,L,!1))},this.getSize=function(A){return A.set(w,L)},this.setSize=function(A,J,xt=!0){if(Y.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}w=A,L=J,e.width=Math.floor(A*b),e.height=Math.floor(J*b),xt===!0&&(e.style.width=A+"px",e.style.height=J+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(w*b,L*b).floor()},this.setDrawingBufferSize=function(A,J,xt){w=A,L=J,b=xt,e.width=Math.floor(A*xt),e.height=Math.floor(J*xt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,A,J)},this.setEffects=function(A){if(_===li){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let J=0;J<A.length;J++)if(A[J].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Dt)},this.getViewport=function(A){return A.copy(tt)},this.setViewport=function(A,J,xt,lt){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,J,xt,lt),dt.viewport(Dt.copy(tt).multiplyScalar(vt()).round())},this.getScissor=function(A){return A.copy(ft)},this.setScissor=function(A,J,xt,lt){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,J,xt,lt),dt.scissor(yt.copy(ft).multiplyScalar(vt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){dt.setScissorTest(ot=A)},this.setOpaqueSort=function(A){C=A},this.setTransparentSort=function(A){$=A},this.getClearColor=function(A){return A.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,xt=!0){let lt=0;if(A){let ct=!1;if(ht!==null){let Gt=ht.texture.format;ct=d.has(Gt)}if(ct){let Gt=ht.texture.type,ne=m.has(Gt),Wt=oe.getClearColor(),jt=oe.getClearAlpha(),pe=Wt.r,ve=Wt.g,Le=Wt.b;ne?(v[0]=pe,v[1]=ve,v[2]=Le,v[3]=jt,U.clearBufferuiv(U.COLOR,0,v)):(P[0]=pe,P[1]=ve,P[2]=Le,P[3]=jt,U.clearBufferiv(U.COLOR,0,P))}else lt|=U.COLOR_BUFFER_BIT}J&&(lt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),xt&&(lt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&U.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",It,!1),D!==null&&D.dispose(),oe.dispose(),Jt.dispose(),St.dispose(),kt.dispose(),Lt.dispose(),N.dispose(),Ut.dispose(),at.dispose(),G.dispose(),q.dispose(),bt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",je),Y.removeEventListener("sessionend",we),Se.stop()};function _t(A){A.preventDefault(),Xa("WebGLRenderer: Context Lost."),z=!0}function Et(){Xa("WebGLRenderer: Context Restored."),z=!1;let A=At.autoReset,J=qt.enabled,xt=qt.autoUpdate,lt=qt.needsUpdate,ct=qt.type;ut(),At.autoReset=A,qt.enabled=J,qt.autoUpdate=xt,qt.needsUpdate=lt,qt.type=ct}function It(A){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let J=A.target;J.removeEventListener("dispose",re),ee(J)}function ee(A){de(A),Lt.remove(A)}function de(A){let J=Lt.get(A).programs;J!==void 0&&(J.forEach(function(xt){bt.releaseProgram(xt)}),(A.isShaderMaterial||A.isNodeMaterial)&&bt.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,xt,lt,ct,Gt){J===null&&(J=mt);let ne=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Wt=Ms(A,J,xt,lt,ct);dt.setMaterial(lt,ne);let jt=xt.index,pe=1;if(lt.wireframe===!0){if(jt=at.getWireframeAttribute(xt),jt===void 0)return;pe=2}let ve=xt.drawRange,Le=xt.attributes.position,he=ve.start*pe,Ae=(ve.start+ve.count)*pe;Gt!==null&&(he=Math.max(he,Gt.start*pe),Ae=Math.min(Ae,(Gt.start+Gt.count)*pe)),jt!==null?(he=Math.max(he,0),Ae=Math.min(Ae,jt.count)):Le!=null&&(he=Math.max(he,0),Ae=Math.min(Ae,Le.count));let en=Ae-he;if(en<0||en===1/0)return;G.setup(ct,lt,Wt,xt,jt);let Xe,Ke=Mt;if(jt!==null&&(Xe=T.get(jt),Ke=Ft,Ke.setIndex(Xe)),ct.isMesh)lt.wireframe===!0?(dt.setLineWidth(lt.wireframeLinewidth*vt()),Ke.setMode(U.LINES)):Ke.setMode(U.TRIANGLES);else if(ct.isLine){let wn=lt.linewidth;wn===void 0&&(wn=1),dt.setLineWidth(wn*vt()),ct.isLineSegments?Ke.setMode(U.LINES):ct.isLineLoop?Ke.setMode(U.LINE_LOOP):Ke.setMode(U.LINE_STRIP)}else ct.isPoints?Ke.setMode(U.POINTS):ct.isSprite&&Ke.setMode(U.TRIANGLES);if(ct.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Ke.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let wn=ct._multiDrawStarts,le=ct._multiDrawCounts,Fn=ct._multiDrawCount,qe=jt?T.get(jt).bytesPerElement:1,or=Lt.get(lt).currentProgram.getUniforms();for(let Xn=0;Xn<Fn;Xn++)or.setValue(U,"_gl_DrawID",Xn),Ke.render(wn[Xn]/qe,le[Xn])}else if(ct.isInstancedMesh)Ke.renderInstances(he,en,ct.count);else if(xt.isInstancedBufferGeometry){let wn=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,le=Math.min(xt.instanceCount,wn);Ke.renderInstances(he,en,le)}else Ke.render(he,en)};function Te(A,J,xt,lt){V!==null&&A.isNodeMaterial&&V.setObject(lt,A),F===!0&&wt.setState(A,xt,!1),A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,bn(A,J,lt),A.side=Js,A.needsUpdate=!0,bn(A,J,lt),A.side=De):bn(A,J,lt)}this.compile=function(A,J,xt=null){xt===null&&(xt=A),V!==null&&V.renderStart(A,J,xt),E=St.get(xt),E.init(J),y.push(E),xt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(J.layers)&&(E.pushLight(ct),ct.castShadow&&E.pushShadow(ct))}),A!==xt&&A.traverseVisible(function(ct){ct.isLight&&ct.layers.test(J.layers)&&(E.pushLight(ct),ct.castShadow&&E.pushShadow(ct))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),Q=this.localClippingEnabled,F=wt.init(this.clippingPlanes,Q),F===!0&&wt.setGlobalState(this.clippingPlanes,J),V!==null&&qt.render(E.state.shadowsArray,xt,J);let lt=new Set;return A.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Gt=ct.material;if(Gt)if(Array.isArray(Gt))for(let ne=0;ne<Gt.length;ne++){let Wt=Gt[ne];Te(Wt,xt,J,ct),lt.add(Wt)}else Te(Gt,xt,J,ct),lt.add(Gt)}),E=y.pop(),V!==null&&V.renderEnd(),lt},this.compileAsync=function(A,J,xt=null){let lt=this.compile(A,J,xt);return new Promise(ct=>{function Gt(){if(lt.forEach(function(ne){let jt=Lt.get(ne).currentProgram;(jt===void 0||jt.isReady())&&lt.delete(ne)}),lt.size===0){ct(A);return}setTimeout(Gt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ke=null;function rn(A){ke&&ke(A)}function je(){Se.stop()}function we(){Se.start()}let Se=new km;Se.setAnimationLoop(rn),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(A){ke=A,Y.setAnimationLoop(A),A===null?Se.stop():Se.start()},Y.addEventListener("sessionstart",je),Y.addEventListener("sessionend",we),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(A,J);let xt=Y.enabled===!0&&Y.isPresenting===!0,lt=D!==null&&(ht===null||xt)&&D.begin(M,ht);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(J),J=Y.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,J,ht),E=St.get(A,y.length),E.init(J),E.state.textureUnits=kt.getTextureUnits(),y.push(E),H.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Tt.setFromArrayCamera(J):rt.setFromProjectionMatrix(H,Si,J.reversedDepth),Q=this.localClippingEnabled,F=wt.init(this.clippingPlanes,Q),I=Jt.get(A,x.length),I.init(),x.push(I),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let ne=M.xr.getDepthSensingMesh();ne!==null&&Ie(ne,J,-1/0,M.sortObjects)}Ie(A,J,0,M.sortObjects),I.finish(),V!==null&&V.updateLights(E.state.lightsArray),M.sortObjects===!0&&I.sort(C,$),pt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,pt&&oe.addToRenderList(I,A),this.info.autoReset===!0&&this.info.reset(),F===!0&&wt.beginShadows();let ct=E.state.shadowsArray;if(qt.render(ct,A,J),F===!0&&wt.endShadows(),(lt&&D.hasRenderPass())===!1){let ne=I.opaque,Wt=I.transmissive;if(E.setupLights(),J.isArrayCamera){let jt=J.cameras;if(Wt.length>0)for(let pe=0,ve=jt.length;pe<ve;pe++){let Le=jt[pe];tn(ne,Wt,A,Le)}pt&&oe.render(A);for(let pe=0,ve=jt.length;pe<ve;pe++){let Le=jt[pe];an(I,A,Le,Le.viewport)}}else Wt.length>0&&tn(ne,Wt,A,J),pt&&oe.render(A),an(I,A,J)}ht!==null&&Z===0&&(kt.updateMultisampleRenderTarget(ht),kt.updateRenderTargetMipmap(ht)),lt&&D.end(M),A.isScene===!0&&A.onAfterRender(M,A,J),G.resetDefaultState(),it=-1,gt=null,y.pop(),y.length>0?(E=y[y.length-1],kt.setTextureUnits(E.state.textureUnits),F===!0&&wt.setGlobalState(M.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,V!==null&&V.renderEnd()};function Ie(A,J,xt,lt){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)xt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let ne=J.isArrayCamera?Tt:rt;if(!A.frustumCulled||A.intersectsFrustum(ne)){lt&&nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);let Wt=Ut.update(A),jt=A.material;jt.visible&&I.push(A,Wt,jt,xt,nt.z,null,J)}}else if(A.isMesh||A.isLine||A.isPoints){let ne=J.isArrayCamera?Tt:rt;if(!A.frustumCulled||A.intersectsFrustum(ne)){let Wt=Ut.update(A),jt=A.material;if(lt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nt.copy(A.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),nt.copy(Wt.boundingSphere.center)),nt.applyMatrix4(A.matrixWorld).applyMatrix4(H)),Array.isArray(jt)){let pe=Wt.groups;for(let ve=0,Le=pe.length;ve<Le;ve++){let he=pe[ve],Ae=jt[he.materialIndex];Ae&&Ae.visible&&I.push(A,Wt,Ae,xt,nt.z,he,J)}}else jt.visible&&I.push(A,Wt,jt,xt,nt.z,null,J)}}}let Gt=A.children;for(let ne=0,Wt=Gt.length;ne<Wt;ne++)Ie(Gt[ne],J,xt,lt)}function an(A,J,xt,lt){let{opaque:ct,transmissive:Gt,transparent:ne}=A;E.setupLightsView(xt),F===!0&&wt.setGlobalState(M.clippingPlanes,xt),lt&&dt.viewport(Dt.copy(lt)),ct.length>0&&xn(ct,J,xt),Gt.length>0&&xn(Gt,J,xt),ne.length>0&&xn(ne,J,xt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function tn(A,J,xt,lt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[lt.id]===void 0){let he=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[lt.id]=new ni(1,1,{generateMipmaps:!0,type:he?mi:li,minFilter:wr,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Gt=E.state.transmissionRenderTarget[lt.id],ne=lt.viewport||Dt;Gt.setSize(ne.z*M.transmissionResolutionScale,ne.w*M.transmissionResolutionScale);let Wt=M.getRenderTarget(),jt=M.getActiveCubeFace(),pe=M.getActiveMipmapLevel();M.setRenderTarget(Gt),M.getClearColor(R),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),pt&&oe.render(xt);let ve=M.toneMapping;M.toneMapping=as;let Le=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),E.setupLightsView(lt),F===!0&&wt.setGlobalState(M.clippingPlanes,lt),xn(A,xt,lt),kt.updateMultisampleRenderTarget(Gt),kt.updateRenderTargetMipmap(Gt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ae=0,en=J.length;Ae<en;Ae++){let Xe=J[Ae],{object:Ke,geometry:wn,material:le,group:Fn}=Xe;if(le.side===De&&Ke.layers.test(lt.layers)){let qe=le.side;le.side=An,le.needsUpdate=!0,Ve(Ke,xt,lt,wn,le,Fn),le.side=qe,le.needsUpdate=!0,he=!0}}he===!0&&(kt.updateMultisampleRenderTarget(Gt),kt.updateRenderTargetMipmap(Gt))}M.setRenderTarget(Wt,jt,pe),M.setClearColor(R,k),Le!==void 0&&(lt.viewport=Le),M.toneMapping=ve}function xn(A,J,xt){let lt=J.isScene===!0?J.overrideMaterial:null;for(let ct=0,Gt=A.length;ct<Gt;ct++){let ne=A[ct],{object:Wt,geometry:jt,group:pe}=ne,ve=ne.material;ve.allowOverride===!0&&lt!==null&&(ve=lt),Wt.layers.test(xt.layers)&&Ve(Wt,J,xt,jt,ve,pe)}}function Ve(A,J,xt,lt,ct,Gt){V!==null&&ct.isNodeMaterial&&V.setObject(A,ct),A.onBeforeRender(M,J,xt,lt,ct,Gt),A.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ct.onBeforeRender(M,J,xt,lt,A,Gt),ct.transparent===!0&&ct.side===De&&ct.forceSinglePass===!1?(ct.side=An,ct.needsUpdate=!0,M.renderBufferDirect(xt,J,lt,ct,A,Gt),ct.side=Js,ct.needsUpdate=!0,M.renderBufferDirect(xt,J,lt,ct,A,Gt),ct.side=De):M.renderBufferDirect(xt,J,lt,ct,A,Gt),A.onAfterRender(M,J,xt,lt,ct,Gt)}function Sn(A){let J=0;for(let xt of A)xt.texture!==null&&J++;return J}function bn(A,J,xt){J.isScene!==!0&&(J=mt);let lt=Lt.get(A),ct=E.state.lights,Gt=E.state.shadowsArray,ne=ct.state.version,Wt=bt.getParameters(A,ct.state,Gt,J,xt,E.state.lightProbeGridArray),jt=bt.getProgramCacheKey(Wt),pe=lt.programs;lt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?J.environment:null,lt.fog=J.fog;let ve=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;lt.envMap=N.get(A.envMap||lt.environment,ve),lt.envMapRotation=lt.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,pe===void 0&&(A.addEventListener("dispose",re),pe=new Map,lt.programs=pe,lt.programVariants=new Map);let Le=pe.get(jt);if(Le!==void 0){if(lt.currentProgram===Le&&lt.lightsStateVersion===ne)return jn(A,Wt),Le}else Wt.uniforms=bt.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,xt,Wt),A.onBeforeCompile(Wt,M),Le=bt.acquireProgram(Wt,jt),pe.set(jt,Le),lt.uniforms=Wt.uniforms;let he=lt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(he.clippingPlanes=wt.uniform),jn(A,Wt),lt.needsLights=ji(A),lt.lightsStateVersion=ne,lt.needsLights&&(he.ambientLightColor.value=ct.state.ambient,he.sunLights.value=ct.state.sun,he.sunLightShadows.value=ct.state.sunShadow,he.directionalLights.value=ct.state.directional,he.directionalLightShadows.value=ct.state.directionalShadow,he.spotLights.value=ct.state.spot,he.spotLightShadows.value=ct.state.spotShadow,he.rectAreaLights.value=ct.state.rectArea,he.ltc_1.value=ct.state.rectAreaLTC1,he.ltc_2.value=ct.state.rectAreaLTC2,he.pointLights.value=ct.state.point,he.pointLightShadows.value=ct.state.pointShadow,he.hemisphereLights.value=ct.state.hemi,he.sunShadowMatrix.value=ct.state.sunShadowMatrix,he.sunShadowCascade.value=ct.state.sunShadowCascade,he.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,he.spotLightMatrix.value=ct.state.spotLightMatrix,he.spotLightMap.value=ct.state.spotLightMap,he.pointShadowMatrix.value=ct.state.pointShadowMatrix),lt.numLightProbeGrids=Sn(E.state.lightProbeGridArray),lt.currentProgram=Le,lt.uniformsList=null,Le}function pn(A,J,xt,lt,ct){let Gt=Lt.get(A),ne=Gt.currentProgram.id+","+lt+","+ct,Wt=Gt.programVariants.get(ne);return Wt===void 0?(Wt=bn(A,J,xt),Gt.programVariants.set(ne,Wt)):(Gt.currentProgram=Wt,Gt.uniformsList=null,Gt.outputColorSpace=lt,Gt.toneMapping=ct),Wt}function ai(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=ya.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function jn(A,J){let xt=Lt.get(A);xt.outputColorSpace=J.outputColorSpace,xt.batching=J.batching,xt.batchingColor=J.batchingColor,xt.instancing=J.instancing,xt.instancingColor=J.instancingColor,xt.instancingMorph=J.instancingMorph,xt.skinning=J.skinning,xt.morphTargets=J.morphTargets,xt.morphNormals=J.morphNormals,xt.morphColors=J.morphColors,xt.morphTargetsCount=J.morphTargetsCount,xt.numClippingPlanes=J.numClippingPlanes,xt.numIntersection=J.numClipIntersection,xt.vertexAlphas=J.vertexAlphas,xt.vertexTangents=J.vertexTangents,xt.toneMapping=J.toneMapping}function Ms(A,J,xt,lt,ct){J.isScene!==!0&&(J=mt),kt.resetTextureUnits();let Gt=J.fog,ne=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?J.environment:null,Wt=ht===null?M.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ne.workingColorSpace,jt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,pe=N.get(lt.envMap||ne,jt),ve=lt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,Le=!!xt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),he=!!xt.morphAttributes.position,Ae=!!xt.morphAttributes.normal,en=!!xt.morphAttributes.color,Xe=as;lt.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Xe=M.toneMapping);let Ke=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,wn=Ke!==void 0?Ke.length:0,le=Lt.get(lt),Fn=E.state.lights;if(F===!0&&(Q===!0||A!==gt)){let on=A===gt&&lt.id===it;wt.setState(lt,A,on)}let qe=!1,or=!1;lt.version===le.__version?le.needsLights&&le.lightsStateVersion!==Fn.state.version||ct.isBatchedMesh&&le.batching===!1||!ct.isBatchedMesh&&le.batching===!0||ct.isBatchedMesh&&le.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&le.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&le.instancing===!1||!ct.isInstancedMesh&&le.instancing===!0||ct.isSkinnedMesh&&le.skinning===!1||!ct.isSkinnedMesh&&le.skinning===!0||ct.isInstancedMesh&&le.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&le.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&le.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&le.instancingMorph===!1&&ct.morphTexture!==null||le.envMap!==pe||lt.fog===!0&&le.fog!==Gt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==wt.numPlanes||le.numIntersection!==wt.numIntersection)||le.vertexAlphas!==ve||le.vertexTangents!==Le||le.morphTargets!==he||le.morphNormals!==Ae||le.morphColors!==en||le.morphTargetsCount!==wn||le.numLightProbeGrids!==Sn(E.state.lightProbeGridArray)?qe=!0:(le.outputColorSpace!==Wt||le.toneMapping!==Xe)&&(or=!0):(qe=!0,le.__version=lt.version);let Xn=le.currentProgram;(qe===!0||or===!0)&&(Xn=or===!0?pn(lt,J,ct,Wt,Xe):bn(lt,J,ct),V&&lt.isNodeMaterial&&V.onUpdateProgram(lt,Xn,le));let ll=!1,Os=!1,lr=!1,Ge=Xn.getUniforms(),On=le.uniforms;if(dt.useProgram(Xn.program)&&(ll=!0,Os=!0,lr=!0),lt.id!==it&&(it=lt.id,Os=!0),ll||gt!==A){dt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ge.setValue(U,"projectionMatrix",A.projectionMatrix),Ge.setValue(U,"viewMatrix",A.matrixWorldInverse);let En=Ge.map.cameraPosition;En!==void 0&&En.setValue(U,et.setFromMatrixPosition(A.matrixWorld)),Nt.logarithmicDepthBuffer&&Ge.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ge.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),gt!==A&&(gt=A,Os=!0,lr=!0)}if(le.needsLights&&(Fn.state.sunShadowMap.length>0&&Ge.setValue(U,"sunShadowMap",Fn.state.sunShadowMap,kt),Fn.state.directionalShadowMap.length>0&&Ge.setValue(U,"directionalShadowMap",Fn.state.directionalShadowMap,kt),Fn.state.spotShadowMap.length>0&&Ge.setValue(U,"spotShadowMap",Fn.state.spotShadowMap,kt),Fn.state.pointShadowMap.length>0&&Ge.setValue(U,"pointShadowMap",Fn.state.pointShadowMap,kt)),ct.isSkinnedMesh){Ge.setOptional(U,ct,"bindMatrix"),Ge.setOptional(U,ct,"bindMatrixInverse");let on=ct.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Ge.setValue(U,"boneTexture",on.boneTexture,kt))}ct.isBatchedMesh&&(Ge.setOptional(U,ct,"batchingTexture"),Ge.setValue(U,"batchingTexture",ct._matricesTexture,kt),Ge.setOptional(U,ct,"batchingIdTexture"),Ge.setValue(U,"batchingIdTexture",ct._indirectTexture,kt),Ge.setOptional(U,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Ge.setValue(U,"batchingColorTexture",ct._colorsTexture,kt));let Fi=xt.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&W.update(ct,xt,Xn),(Os||le.receiveShadow!==ct.receiveShadow)&&(le.receiveShadow=ct.receiveShadow,Ge.setValue(U,"receiveShadow",ct.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&J.environment!==null&&(On.envMapIntensity.value=J.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=g_()),Os){if(Ge.setValue(U,"toneMappingExposure",M.toneMappingExposure),le.needsLights&&Fs(On,lr),Gt&&lt.fog===!0&&Xt.refreshFogUniforms(On,Gt),Xt.refreshMaterialUniforms(On,lt,b,L,E.state.transmissionRenderTarget[A.id]),le.needsLights&&le.numLightProbeGrids>0){let on=S,En=0;for(let Zi of E.state.lightProbeGridArray)Zi.texture!==null&&(on.textures[En]=Zi.texture,on.min[En]=Zi.boundingBox.min,on.max[En]=Zi.boundingBox.max,on.resolution[En]=Zi.resolution,on.intensity[En]=Zi.intensity,En++);for(let Zi in on)on[Zi].length=En;On.probesSH.value=on.textures,On.probesMin.value=on.min,On.probesMax.value=on.max,On.probesResolution.value=on.resolution,On.probesIntensity.value=on.intensity}ya.upload(U,ai(le),On,kt)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ya.upload(U,ai(le),On,kt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ge.setValue(U,"center",ct.center),Ge.setValue(U,"modelViewMatrix",ct.modelViewMatrix),Ge.setValue(U,"normalMatrix",ct.normalMatrix),Ge.setValue(U,"modelMatrix",ct.matrixWorld),lt.uniformsGroups!==void 0){let on=lt.uniformsGroups;for(let En=0,Zi=on.length;En<Zi;En++){let Od=on[En];q.update(Od,Xn),q.bind(Od,Xn)}}return Xn}function Fs(A,J){A.ambientLightColor.needsUpdate=J,A.sunLights.needsUpdate=J,A.sunLightShadows.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function ji(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(A,J,xt){let lt=Lt.get(A);lt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=J,Lt.get(A.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:xt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){let xt=Lt.get(A);xt.__webglFramebuffer=J,xt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,xt=0){ht=A,st=J,Z=xt;let lt=null,ct=!1,Gt=!1;if(A){let Wt=Lt.get(A);if(Wt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(U.FRAMEBUFFER,Wt.__webglFramebuffer),Dt.copy(A.viewport),yt.copy(A.scissor),Pt=A.scissorTest,dt.viewport(Dt),dt.scissor(yt),dt.setScissorTest(Pt),it=-1;return}else if(Wt.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(Wt.__hasExternalTextures)kt.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ve=A.depthTexture;if(Wt.__boundDepthTexture!==ve){if(ve!==null&&Lt.has(ve)&&(A.width!==ve.image.width||A.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let jt=A.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Gt=!0);let pe=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(pe[J])?lt=pe[J][xt]:lt=pe[J],ct=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?lt=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(pe)?lt=pe[xt]:lt=pe,Dt.copy(A.viewport),yt.copy(A.scissor),Pt=A.scissorTest}else Dt.copy(tt).multiplyScalar(b).round(),yt.copy(ft).multiplyScalar(b).round(),Pt=ot;if(xt!==0&&(lt=B),dt.bindFramebuffer(U.FRAMEBUFFER,lt)&&dt.drawBuffers(A,lt),dt.viewport(Dt),dt.scissor(yt),dt.setScissorTest(Pt),ct){let Wt=Lt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+J,Wt.__webglTexture,xt)}else if(Gt){let Wt=J;for(let jt=0;jt<A.textures.length;jt++){let pe=Lt.get(A.textures[jt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+jt,pe.__webglTexture,xt,Wt)}}else if(A!==null&&xt!==0){let Wt=Lt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wt.__webglTexture,xt)}it=-1};function Ui(A){let J=Lt.get(A);return(J.__readFormat!==A.format||J.__readType!==A.type)&&(J.__readFormat=A.format,J.__readType=A.type,J.__formatReadable=Nt.textureFormatReadable(A.format),J.__typeReadable=Nt.textureTypeReadable(A.type)),J}this.readRenderTargetPixels=function(A,J,xt,lt,ct,Gt,ne,Wt=0){if(!(A&&A.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ne!==void 0&&(jt=jt[ne]),Array.isArray(jt)&&(jt=jt[0]),jt){let pe=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,jt);try{let ve=A.textures[Wt],Le=ve.format,he=ve.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Wt);let Ae=Ui(ve);if(Ae.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-lt&&xt>=0&&xt<=A.height-ct&&U.readPixels(J,xt,lt,ct,Ht.convert(Le),Ht.convert(he),Gt)}finally{dt.bindFramebuffer(U.READ_FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(A,J,xt,lt,ct,Gt,ne,Wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ne!==void 0&&(jt=jt[ne]),Array.isArray(jt)&&(jt=jt[0]),jt)if(J>=0&&J<=A.width-lt&&xt>=0&&xt<=A.height-ct){let pe=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,jt);let ve=A.textures[Wt],Le=ve.format,he=ve.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Wt);let Ae=Ui(ve);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,en),U.bufferData(U.PIXEL_PACK_BUFFER,Gt.byteLength,U.STREAM_READ),U.readPixels(J,xt,lt,ct,Ht.convert(Le),Ht.convert(he),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(U.READ_FRAMEBUFFER,pe);let Xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await cm(U,Xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,en),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(en),U.deleteSync(Xe),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,xt=0){let lt=Math.pow(2,-xt),ct=Math.floor(A.image.width*lt),Gt=Math.floor(A.image.height*lt),ne=J!==null?J.x:0,Wt=J!==null?J.y:0;kt.setTexture2D(A,0),dt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,xt,0,0,ne,Wt,ct,Gt),dt.unbindTexture()},this.copyTextureToTexture=function(A,J,xt=null,lt=null,ct=0,Gt=0){let ne,Wt,jt,pe,ve,Le,he,Ae,en,Xe=A.isCompressedTexture?A.mipmaps[Gt]:A.image;if(xt!==null)ne=xt.max.x-xt.min.x,Wt=xt.max.y-xt.min.y,jt=xt.isBox3?xt.max.z-xt.min.z:1,pe=xt.min.x,ve=xt.min.y,Le=xt.isBox3?xt.min.z:0;else{let Ge=Math.pow(2,-ct);ne=Math.floor(A.width*Ge),Wt=Math.floor(A.height*Ge),A.isDataArrayTexture?jt=Xe.depth:A.isData3DTexture?jt=Math.floor(Xe.depth*Ge):jt=1,pe=0,ve=0,Le=0}lt!==null?(he=lt.x,Ae=lt.y,en=lt.z):(he=0,Ae=0,en=0);let Ke=Ht.convert(J.format),wn=Ht.convert(J.type),le;J.isData3DTexture?(kt.setTexture3D(J,0),le=U.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(kt.setTexture2DArray(J,0),le=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(J,0),le=U.TEXTURE_2D),dt.activeTexture(U.TEXTURE0),dt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,J.flipY),dt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),dt.pixelStorei(U.UNPACK_ALIGNMENT,J.unpackAlignment);let Fn=dt.getParameter(U.UNPACK_ROW_LENGTH),qe=dt.getParameter(U.UNPACK_IMAGE_HEIGHT),or=dt.getParameter(U.UNPACK_SKIP_PIXELS),Xn=dt.getParameter(U.UNPACK_SKIP_ROWS),ll=dt.getParameter(U.UNPACK_SKIP_IMAGES);dt.pixelStorei(U.UNPACK_ROW_LENGTH,Xe.width),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe.height),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,pe),dt.pixelStorei(U.UNPACK_SKIP_ROWS,ve),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,Le);let Os=A.isDataArrayTexture||A.isData3DTexture,lr=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let Ge=Lt.get(A),On=Lt.get(J),Fi=Lt.get(Ge.__renderTarget),on=Lt.get(On.__renderTarget);dt.bindFramebuffer(U.READ_FRAMEBUFFER,Fi.__webglFramebuffer),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,on.__webglFramebuffer);for(let En=0;En<jt;En++)Os&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,ct,Le+En),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(J).__webglTexture,Gt,en+En)),U.blitFramebuffer(pe,ve,pe+ne,ve+Wt,he,Ae,he+ne,Ae+Wt,U.DEPTH_BUFFER_BIT,U.NEAREST);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ct!==0||A.isRenderTargetTexture||Lt.has(A)){let Ge=Lt.get(A),On=Lt.get(J);dt.bindFramebuffer(U.READ_FRAMEBUFFER,j),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,K);for(let Fi=0;Fi<jt;Fi++)Os?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.__webglTexture,ct,Le+Fi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ge.__webglTexture,ct),lr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,On.__webglTexture,Gt,en+Fi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,On.__webglTexture,Gt),ct!==0?U.blitFramebuffer(pe,ve,pe+ne,ve+Wt,he,Ae,he+ne,Ae+Wt,U.COLOR_BUFFER_BIT,U.NEAREST):lr?U.copyTexSubImage3D(le,Gt,he,Ae,en+Fi,pe,ve,ne,Wt):U.copyTexSubImage2D(le,Gt,he,Ae,pe,ve,ne,Wt);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else lr?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(le,Gt,he,Ae,en,ne,Wt,jt,Ke,wn,Xe.data):J.isCompressedArrayTexture?U.compressedTexSubImage3D(le,Gt,he,Ae,en,Xe.width,Xe.height,jt,Ke,Xe.data):U.texSubImage3D(le,Gt,he,Ae,en,ne,Wt,jt,Ke,wn,Xe):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Gt,he,Ae,ne,Wt,Ke,wn,Xe.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Gt,he,Ae,Xe.width,Xe.height,Ke,Xe.data):U.texSubImage2D(U.TEXTURE_2D,Gt,he,Ae,ne,Wt,Ke,wn,Xe);dt.pixelStorei(U.UNPACK_ROW_LENGTH,Fn),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,or),dt.pixelStorei(U.UNPACK_SKIP_ROWS,Xn),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,ll),Gt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&U.generateMipmap(le),dt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),dt.unbindTexture()},this.resetState=function(){st=0,Z=0,ht=null,dt.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}});function Sa(n){return new fo({color:0,emissive:16777215,emissiveIntensity:n})}var yh,Zm=Zn(()=>{hs();yh=class extends pr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Bn;t.deleteAttribute("uv");let e=new fn({side:An}),i=new fn,s=new yo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new oi(t,i,6),o=new mn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qt(t,Sa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qt(t,Sa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qt(t,Sa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qt(t,Sa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Qt(t,Sa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Qt(t,Sa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function hi(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ba(n,t,e){let i=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,i=Math.imul(i,2246822507),((i^i>>>13)>>>0)/4294967296}function us(n,t,e){let i=Math.floor(n),s=Math.floor(t),r=Math.floor(e),a=n-i,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,p)=>ba(i+h,s+u,r+p);return Bt(Bt(Bt(c(0,0,0),c(1,0,0),a),Bt(c(0,1,0),c(1,1,0),a),o),Bt(Bt(c(0,0,1),c(1,0,1),a),Bt(c(0,1,1),c(1,1,1),a),o),l)}function Pn(n){return[16,8,0].map(t=>{let e=(n>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function wa(n,t,e,i){let s=[0,1,2].map(d=>Math.ceil((e[d]-t[d])/i)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let d=0;d<o;d++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=n(t[0]+v*i,t[1]+m*i,t[2]+d*i);let h=(d,m,v)=>d+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),p=[],f=[],g=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let d=0;d<o-1;d++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let P=[],S=0;for(let D=0;D<8;D++){let M=l[h(v+(D&1),m+(D>>1&1),d+(D>>2))];P.push(M),M<0&&(S|=1<<D)}if(S===0||S===255)continue;let I=0,E=0,x=0,y=0;for(let[D,M]of g){if(P[D]<0==P[M]<0)continue;let z=P[D]/(P[D]-P[M]);I+=Bt(D&1,M&1,z),E+=Bt(D>>1&1,M>>1&1,z),x+=Bt(D>>2,M>>2,z),y++}u[h(v,m,d)]=p.length/3,p.push(t[0]+(v+I/y)*i,t[1]+(m+E/y)*i,t[2]+(d+x/y)*i)}let _=(d,m,v,P,S)=>{d<0||m<0||v<0||P<0||(S?f.push(d,m,v,d,v,P):f.push(d,v,m,d,P,v))};for(let d=1;d<o-1;d++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let P=l[h(v,m,d)]<0;P!==l[h(v+1,m,d)]<0&&_(u[h(v,m-1,d-1)],u[h(v,m,d-1)],u[h(v,m,d)],u[h(v,m-1,d)],P),P!==l[h(v,m+1,d)]<0&&_(u[h(v-1,m,d-1)],u[h(v-1,m,d)],u[h(v,m,d)],u[h(v,m,d-1)],P),P!==l[h(v,m,d+1)]<0&&_(u[h(v-1,m-1,d)],u[h(v,m-1,d)],u[h(v,m,d)],u[h(v-1,m,d)],P)}return{P:new Float32Array(p),I:new Uint32Array(f)}}var $t,Bt,Ct,He,me,Ps=Zn(()=>{$t=(n,t=0,e=1)=>n<t?t:n>e?e:n,Bt=(n,t,e)=>n+(t-n)*e,Ct=(n,t,e)=>{let i=$t((e-n)/(t-n));return i*i*(3-2*i)},He=(n,t,e,i)=>Bt(n,t,1-Math.exp(-e*i));me=(n,t,e)=>[Bt(n[0],t[0],e),Bt(n[1],t[1],e),Bt(n[2],t[2],e)]});function $m(n,t,e,i){let s=t/n.sx,r=n.a,a=n.b,o=r[0]/n.sx,l=a[0]/n.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],p=s-o,f=e-r[1],g=i-r[2],_=$t((p*c+f*h+g*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(p-c*_,f-h*_,g-u*_)-Bt(n.ra,n.rb,_)}function Of(n){return(t,e,i)=>{let s=9;for(let r of n){let a=$m(r,t,e,i),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function Cr(n,t,e,i,s=.02){let r=n(t+s,e,i)-n(t-s,e,i),a=n(t,e+s,i)-n(t,e-s,i),o=n(t,e,i+s)-n(t,e,i-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function Bo(n,t,e,i,s=.07){let r=new Map,a=9,o=n.map(h=>{let u=$m(h,t,e,i);return a=Math.min(a,u),u});n.forEach((h,u)=>{let p=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,p))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function e0(n,t,e){let i=vh(Ff,n),s=vh(Ff,Math.min(1,n+.02)),r=vh(Ff,Math.max(0,n-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,g)=>f-a[g]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=vh(x_,n)*t,p=-.1*t*t*(1-n*.4);return{p:[(i[0]+h[0]*u+l[0]*p)*e,i[1]+h[1]*u+l[1]*p,i[2]+h[2]*u+l[2]*p],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var Mh,Ri,Ci,Qi,Rr,gn,Fo,Oo,_h,Bf,t0,Sh,Ff,x_,vh,bh=Zn(()=>{Ps();Mh=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],Ri=Object.fromEntries(Mh.map((n,t)=>[n[0],t])),Ci=Object.fromEntries(Mh.map(n=>[n[0],[n[2],n[3],n[4]]])),Qi=[.272,4.05,2.045],Rr=[0,3.73,2.6],gn=(n,t,e,i,s,r={})=>({bone:Ri[n],a:t,b:e,ra:i,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),Fo=[gn("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),gn("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),gn("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),gn("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),gn("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),gn("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),gn("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),gn("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),gn("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),gn("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),gn("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),gn("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[n,t]of[[1,"L"],[-1,"R"]]){let e=i=>[i[0]*n,i[1],i[2]];Fo.push(gn("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),gn("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),gn("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),gn("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),gn("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),gn("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),gn("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),gn("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),gn("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}Oo=[gn("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];_h=Fo.filter(n=>n.g==="t"),Bf=Of(Fo),t0=Of(Oo),Sh=Of([..._h]);Ff=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],x_=[.17,.24,.27,.25,.17,.05],vh=(n,t)=>{let e=n.length-1,i=$t(t)*e,s=Math.min(e-1,Math.floor(i)),r=i-s,a=p=>n[$t(p,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(p,f,g,_)=>.5*(2*f+(g-p)*r+(2*p-5*f+4*g-_)*r*r+(3*f-p-3*g+_)*r*r*r);return Array.isArray(o)?o.map((p,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function Hf(n,t,e){let i=Math.abs(n),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*Ct(.24,.46,i)*(1-.25*Ct(.7,1.1,e)),a=Math.min(s,e+1-.42*$t(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*$t(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*$t(2.7-t),r(.6));return[a,o,l]}function zf(n,t,e,i,s,r){let a=Math.abs(n),o=n<0?-1:1,l=us(n*3+9,t*3,e*3),c=us(n*7,t*7+5,e*7),h;if(s==="ear"){let{u:yt,v:Pt,inner:R,t:k,w}=r,L=Math.abs(Pt),b=Ct(.62,1,yt),C=Ct(.62,1,L);return h={dark:ce.char,light:ce.silver,mix:$t(.16+.25*l+.35*C+.25*b),len:.17+.07*C+.045*b,dir:[k[0]+w[0]*Pt*.7,k[1]+w[1]*Pt*.7-.25,k[2]+w[2]*Pt*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:me(ce.silver,ce.cream,.35*b+.4*C),tipm:.25+.35*Math.max(b,C)},In&&(h.mix=$t(.24+.34*l+.3*C+.15*b),h.len*=1.5,h.amp=.045,h.freq=1.3,h.tipc=ce.silver),R&&(h.light=ce.cream,h.mix=.55,h.len*=.8,h.dens=1.7),yt<.14&&(h.len*=.6+2.5*yt),h}if(s==="jaw"){let yt=Ct(1.9,2.35,e);h={dark:ce.tan,light:ce.white,mix:.55+.35*l,len:.155+.045*yt,dir:[o*.28*a*4,-1,.1+.25*yt],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:ce.cream,tipm:.4};let Pt=In?1.35*Ct(3.3,3.48,t)*Ct(1.85,2.25,e):Ct(3.38,3.52,t)*Ct(2,2.35,e);h.dark=me(h.dark,ce.rust,.55*Pt),h.light=me(h.light,ce.peach,.45*Pt),i[1]>.45&&(h.dens=0);let R=Ct(2.28,2.42,e)*Ct(.24,.12,a)*Ct(3.28,3.4,t);return h.len*=1-.66*R,h.lift*=1-.6*R,h.dir=me(h.dir,[o*a*3,-1,0],R),h}let u=Ct(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),p=Ct(2.15,1.35,t),f=Ct(.5,.15,t),g=Ct(-.35,-.8,i[1])*Ct(1.35,1.75,t)*Ct(.7,.2,a),_=e>-.4,d={dark:me(ce.ink,ce.umber,.45),light:me(ce.grey,ce.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[n*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:ce.silver,tipm:.22};In&&(d.dark=me(ce.ink,ce.char,.35),d.light=me(ce.grey,ce.silver,.35),d.mix=.08+.32*l+.14*c,d.len=.27,d.amp=.046,d.freq=1.3,d.tipm=.26);let m=Ct(.55,1,e)*Ct(3.5,2.3,t);if(e>.55&&(d.dir=[n*.5,-1,-.35*(1-m)],d.len=In?.29:.25,d.mix+=(In?.02:.1)*m),In){let yt=wh(t+(c-.5)*.22,2.36,.21)*Ct(.75,1.05,e)*Ct(.85,.6,a);d.dark=me(d.dark,me(ce.tan,ce.grey,.35),.85*yt),d.light=me(d.light,ce.cream,yt),d.mix=Bt(d.mix,.5,yt),d.tipc=me(d.tipc,ce.cream,yt)}else{let yt=Ct(2.8,1.9,t);d.mix+=.18*yt,d.dark=me(d.dark,ce.brown,.6*yt)}let v={dark:me(ce.tan,ce.peach,f*.6+.25*l),light:me(ce.cream,ce.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(_?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:ce.cream,tipm:.35};if(In){let yt=Ct(.75,.2,t);v.dark=me(ce.tan,me(ce.rust,ce.brown,.3),yt*.8),v.light=me(ce.white,me(ce.peach,ce.rust,.25),.06+yt*.72),v.mix=.42+.4*c,v.len=.29-.06*f,v.amp=.056}let P=$t(p*1+(l-.5)*.35*Ct(0,.5,p)*Ct(1,.5,p)),S=(yt,Pt,R)=>({...Pt,dark:me(yt.dark,Pt.dark,R),light:me(yt.light,Pt.light,R),mix:Bt(yt.mix,Pt.mix,R),len:Bt(yt.len,Pt.len,R),dir:Pi(me(Pi(yt.dir),Pi(Pt.dir),R)),lift:Bt(yt.lift,Pt.lift,R),amp:Bt(yt.amp,Pt.amp,R),freq:Bt(yt.freq,Pt.freq,R),dens:Bt(yt.dens,Pt.dens,R),clump:R<.5?yt.clump:Pt.clump,cl:Bt(yt.cl,Pt.cl,R),wid:Bt(yt.wid,Pt.wid,R),tipc:me(yt.tipc,Pt.tipc,R),tipm:Bt(yt.tipm,Pt.tipm,R)});if(h=P<=0?d:S(d,v,P),g>0&&(h={...h,dark:me(h.dark,me(ce.umber,ce.pink,.35),g*.6),len:h.len*(1-.35*g),dens:h.dens*(1-.4*g)}),t<.12&&i[1]<-.5&&(h.dens=0),u<=0)return h;let I=a-Qi[0],E=t-Qi[1],x=e-Qi[2],y=Math.hypot(I,E,x),D=Ct(1.55,1.95,e),M={dark:ce.char,light:ce.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:ce.silver,tipm:.35};In&&(M.light=me(ce.silver,ce.cream,.22),M.mix=.4+.36*l+.12*c,M.len=.25,M.amp=.034,M.freq=1.1);let z=Ct(.3,.5,a)*Ct(4.35,4.05,t);M.dir=Pi(me(M.dir,[o*.35,-1,-.12],z)),M.len=Bt(M.len,.25,z);let V=$t(Math.max(Ct(.36,.17,Math.hypot(I*.85,(E+.03)*1.15,x*.7)),Ct(.26,.12,a)*Ct(4.34,4.2,t)*D*Ct(3.7,3.8,t),.8*Ct(3.86,3.96,t)*Ct(4.2,4.08,t)*Ct(.75,.45,a)*D));M.dark=me(M.dark,ce.ink,V*(In?.8:1)),M.light=me(M.light,me(ce.char,ce.grey,.25),V),M.mix=Bt(M.mix,.3+.3*c,V),M.tipm*=1-.75*V,V>.3&&(M.dir=Pi(me(M.dir,[o*Bt(.1,.95,Ct(.2,.42,a)),Bt(.3,-.45,Ct(.2,.42,a)),-.35],V)),M.len=Bt(M.len,.18,V),M.lift=Bt(M.lift,.42,V));let B=In?Ct(1.9,2.1,e)*Ct(.3,.16,a)*Ct(3.7,3.8,t):Ct(2.12,2.36,e)*Ct(.24,.1,a)*Ct(3.78,3.88,t);B>0&&(M.dir=Pi(me(M.dir,[o*.85,.32,-.25],B)),M.dark=me(M.dark,In?ce.ink:ce.umber,B),M.light=me(M.light,In?ce.char:me(ce.char,ce.brown,.5),B),M.len=Bt(M.len,.15,B));let j=t-(4.265+.07*Ct(.1,.45,a)),K=$t((In?.95:1.25)*wh(j,.02,In?.105:.08)*Ct(.055,.13,a)*Ct(.6,.42,a)*Ct(1.68,1.86,e));M.dark=me(M.dark,me(ce.grey,ce.tan,.6),K),M.light=me(M.light,me(ce.silver,ce.cream,.7),K),M.mix=Bt(M.mix,.36+.4*c,K),M.tipc=me(M.tipc,ce.cream,K),K>.15&&(M.dir=Pi(me(M.dir,[o*(.55+.9*a),.75-.6*Ct(.25,.55,a),.25],K)),M.len=Bt(M.len,.25,K),M.lift=Bt(M.lift,.5,K),M.dens*=1+.5*K);let st=.55*wh(a,.2,.13)*Ct(4.28,4.4,t)*Ct(1.45,1.8,e);M.dark=me(M.dark,ce.grey,st),M.light=me(M.light,ce.cream,st);let Z=3.8-.08*Ct(.32,.12,a)-.02*Ct(.28,.6,a)-.02*Ct(2.2,2.45,e),ht=Ct(Z+.045,Z-.05,t+(c-.5)*.1)*Ct(1.38,1.72,e);if(M.dark=me(M.dark,me(ce.tan,ce.cream,.35),ht),M.light=me(M.light,ce.white,ht),M.mix=Bt(M.mix,.36+.4*l,ht),M.tipc=me(M.tipc,ce.cream,ht),ht>0){let yt=Ct(2.02,2.3,e);M.dir=Pi(me(M.dir,[o*(.18+.42*yt),-1,.02+.18*yt],ht)),M.len=Bt(M.len,.215,ht),M.lift=Bt(M.lift,.4,ht),M.amp=Bt(M.amp,.03,ht)}let it=$t((In?1.15:1)*wh(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*(In?.7:.9)),0,In?.29:.2))*(.6+.6*c)*(In?.72*Ct(3.8,3.62,t+(c-.5)*.1):1);M.dark=me(M.dark,ce.rust,$t(it)),M.light=me(M.light,me(ce.rust,ce.peach,.6),$t(it*.9)),M.tipm*=1-.7*$t(it);let gt=Ct(2.12,2.32,e)*Ct(.26,.12,a)*Ct(3.74,3.6,t);M.dir=Pi(me(M.dir,[o*(1.15+1.2*a),-1,.08],gt)),M.len*=1-.5*gt*Ct(.17,.05,a),M.lift=Bt(M.lift,.3,gt),M.dens*=1+.9*gt,M.wid=Bt(M.wid,.4,gt),gt>.4&&(M.clump=.06,M.cl=.35);let Dt=Math.hypot(n/1.25,t-Rr[1],e-Rr[2]);if(M.len*=Bt(.22,1,Ct(.12,.26,y))*(1-.55*Ct(.02,.1,E)*Ct(.3,.2,E)*Ct(.22,.1,Math.abs(I))*Ct(1.8,1.95,e))*Bt(Bt(.35,.62,gt),1,Ct(.17,.34,Dt)),(y<.115||Dt<.118)&&(M.dens=0),y<.34){let yt=Ct(.34,.18,y);M.dir=Pi(me(M.dir,[o*I/y,E/y,-.2],yt))}return e>1.9&&i[1]<-.72&&a<.15&&e<2.5&&(M.dens=0),u>=1?M:S(h,M,u)}function i0(){let n=[],t=(e,i,s,r,a,o)=>{let l=wa(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),p=new Float32Array(c*4);for(let f=0;f<c;f++){let g=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(Cr(e,...g),f*3);let _=Bo(i,...g);u.set(_.i,f*4),p.set(_.w,f*4)}n.push({...l,N:h,SI:u,SW:p,kind:o})};t(Bf,Fo,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(t0,Oo,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=Ri[e>0?"earL":"earR"],p=Ri[e>0?"earL2":"earR2"];for(let _ of[1,-1])for(let d=0;d<=16;d++)for(let m=0;m<=10;m++){let v=d/16,P=m/10*2-1,S=e0(v,P,e),I=_*.022*(1-P*P*.8);r.push(...S.p.map((D,M)=>D+S.n[M]*I)),a.push(...S.n.map(D=>D*_)),o.push({u:v,v:P,inner:_<0,t:S.t,w:S.w});let E=Ri.head,x=Ct(0,.16,v),y=Ct(.32,.62,v);l.push(E,u,p,0),c.push(1-x,x*(1-y),x*y,0)}let f=11,g=17*f;for(let _=0;_<2;_++)for(let d=0;d<16;d++)for(let m=0;m<10;m++){let v=_*g+d*f+m;_===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}n.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return n}async function s0(n,t,e=7,i){let s=hi(e),r=[],a=0;for(let f of n){let{P:g,I:_,N:d}=f;f.dens=new Float32Array(g.length/3),f.ao=new Float32Array(g.length/3);for(let m=0;m<f.dens.length;m++){let v=[g[m*3],g[m*3+1],g[m*3+2]],P=[d[m*3],d[m*3+1],d[m*3+2]];f.dens[m]=zf(...v,P,f.kind,f.X&&f.X[m]).dens,f.ao[m]=f.kind==="ear"?f.X[m].inner?.9:1:v_(v,P),i&&m%700===0&&await i()}for(let m=0;m<_.length;m+=3){let v=_[m]*3,P=_[m+1]*3,S=_[m+2]*3,I=[g[P]-g[v],g[P+1]-g[v+1],g[P+2]-g[v+2]],E=[g[S]-g[v],g[S+1]-g[v+1],g[S+2]-g[v+2]],x=.5*Math.hypot(I[1]*E[2]-I[2]*E[1],I[2]*E[0]-I[0]*E[2],I[0]*E[1]-I[1]*E[0]),y=(f.dens[_[m]]+f.dens[_[m+1]]+f.dens[_[m+2]])/3;a+=x*y,r.push([a,f,m])}}let o=new Float32Array(t*12),l=new Uint8Array(t*8),c=new Int8Array(t*4),h=new Uint8Array(t*8),u=0,p=0;for(;u<t&&p++<t*2;){i&&p%500===0&&await i();let f=s()*a,g=0,_=r.length-1;for(;g<_;){let At=g+_>>1;r[At][0]<f?g=At+1:_=At}let[,d,m]=r[g],v=d.I[m],P=d.I[m+1],S=d.I[m+2],I=s(),E=s();I+E>1&&(I=1-I,E=1-E);let x=1-I-E,y=(At,Lt,kt)=>At[v*Lt+kt]*x+At[P*Lt+kt]*I+At[S*Lt+kt]*E,D=[y(d.P,3,0),y(d.P,3,1),y(d.P,3,2)],M=Pi([y(d.N,3,0),y(d.N,3,1),y(d.N,3,2)]),z=d.X&&{u:d.X[v].u*x+d.X[P].u*I+d.X[S].u*E,v:d.X[v].v*x+d.X[P].v*I+d.X[S].v*E,inner:d.X[v].inner,t:d.X[v].t,w:d.X[v].w},V=zf(...D,M,d.kind,z);if(V.dens<=0)continue;let B=V.clump,j=Math.floor(D[0]/B),K=Math.floor(D[1]/B),st=Math.floor(D[2]/B),Z=9,ht=D,it=.5;for(let At=-1;At<2;At++)for(let Lt=-1;Lt<2;Lt++)for(let kt=-1;kt<2;kt++){let N=j+At,T=K+Lt,at=st+kt,Ut=[(N+ba(N,T,at))*B,(T+ba(N+71,T,at))*B,(at+ba(N,T+37,at))*B],bt=(Ut[0]-D[0])**2+(Ut[1]-D[1])**2+(Ut[2]-D[2])**2;bt<Z&&(Z=bt,ht=Ut,it=ba(N+5,T+11,at+3))}let gt=it*7.13%1,Dt=it*13.7%1,yt=it*29.3%1,Pt=V.dir,R=Pt[0]*M[0]+Pt[1]*M[1]+Pt[2]*M[2];{let At=Math.hypot(...Pt);Pt=Pt.map((kt,N)=>(kt-M[N]*Math.min(R,0))/At);let Lt=Math.hypot(...Pt);Lt<.35&&(Pt=Pt.map(kt=>kt/(Lt+1e-6)*.35))}let k=[M[1]*Pt[2]-M[2]*Pt[1],M[2]*Pt[0]-M[0]*Pt[2],M[0]*Pt[1]-M[1]*Pt[0]],w=(gt-.5)*(d.kind==="body"&&D[1]<3.4?.72:.9)+(s()-.5)*.38,L=Math.cos(w),b=Math.sin(w);Pt=[0,1,2].map(At=>Pt[At]*L+k[At]*b);let C=s()<.05,$=$t(V.lift+(Dt-.5)*.3+(s()-.5)*.22+(C?.25:0),.08,1),tt=V.len*(.72+.35*yt+.3*s())*(C?1.2:1),ft=Math.sqrt(1-$*$*.8),ot=C?.15:V.cl*(.75+.4*s()),rt=[0,1,2].map(At=>ht[At]-D[At]),Tt=rt[0]*M[0]+rt[1]*M[1]+rt[2]*M[2];rt=rt.map((At,Lt)=>At-M[Lt]*Tt);let F=[0,1,2].map(At=>(M[At]*($*.75+.18)+Pt[At]*.3)*tt),Q=[0,1,2].map(At=>(Pt[At]*ft+M[At]*$*.62)*tt+rt[At]*ot),H=$t(V.mix+(it-.5)*(d.kind==="body"&&D[1]<3.4?.26:.42)+(s()-.5)*.66),et=.86+.28*s(),nt=me(V.dark,V.light,Ct(.15,.85,H)).map(At=>At*et),mt=me(nt,V.tipc,V.tipm*(.3+.9*s())*(H>.25?1:.45));o.set([D[0],D[1],D[2],s()],u*12),o.set([...F,.0062*V.wid*(.75+.5*s())],u*12+4),o.set([...Q,V.amp*(.6+.7*Dt)],u*12+8);let pt=At=>Math.round(255*Math.sqrt($t(At)));l.set([...nt.map(pt),Math.round(255*$t(y(d.ao,1,0)*(1.05-.55*Math.sqrt(Z)/B))),...mt.map(pt),Math.round(255*((it*5.3+s()*.1)%1))],u*8);let vt=d.kind==="body"?Sh(...D):9,U=0;vt<.1&&Hf(...D).forEach((At,Lt)=>{At>0&&(U|=1<<Lt)}),d.kind==="body"&&y_(...D)>0&&D[2]>-2.05&&(U|=4);let Vt=z&&z.inner?Pi([M[0]+Math.sign(D[0])*.9,M[1]+.9,M[2]*.4]):M;c.set([...Vt.map(At=>Math.round(At*127)),U],u*4);let Ot=new Map;for(let[At,Lt]of[[v,x],[P,I],[S,E]])for(let kt=0;kt<4;kt++){let N=d.SW[At*4+kt]*Lt;N>0&&Ot.set(d.SI[At*4+kt],(Ot.get(d.SI[At*4+kt])||0)+N)}let Nt=[...Ot].sort((At,Lt)=>Lt[1]-At[1]).slice(0,4),dt=Nt.reduce((At,Lt)=>At+Lt[1],0);Nt.forEach(([At,Lt],kt)=>{h[u*8+kt]=At,h[u*8+4+kt]=Math.round(255*Lt/dt)}),o[u*12+3]=o[u*12+3]*.999+Math.round(V.freq*4),u++}return{F:o,K:l,NN:c,BB:h,count:u,cut:new Uint8Array(t).fill(255)}}function r0(n){let t=n.P.length/3,e=new Float32Array(t*3);for(let i=0;i<t;i++){let s=[n.P[i*3],n.P[i*3+1],n.P[i*3+2]],r=[n.N[i*3],n.N[i*3+1],n.N[i*3+2]],a=zf(...s,r,n.kind,n.X&&n.X[i]),o=me(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*n.ao[i]));n.kind==="jaw"&&r[1]>.35&&(o=Pn(r[1]>.8?3808286:1051660)),n.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=Pn(s[1]<3.52?1182989:3810330)),n.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=Pn(2757911)),s[1]<.12&&r[1]<-.5&&(o=Pn(1709588)),Math.hypot(Math.abs(s[0])-Qi[0],s[1]-Qi[1],s[2]-Qi[2])<.17&&(o=Pn(854538)),Math.hypot(s[0]/1.3,s[1]-Rr[1]+.03,s[2]-Rr[2])<.2&&(o=Pn(1839888)),e.set(o,i*3)}return e}var ce,Pi,wh,y_,In,n0,v_,kf=Zn(()=>{Ps();bh();ce={ink:Pn(2762277),char:Pn(4538430),grey:Pn(8025458),silver:Pn(10722195),cream:Pn(14470071),white:Pn(15458257),tan:Pn(12755082),peach:Pn(12421740),rust:Pn(10706991),brown:Pn(5521455),umber:Pn(3812644),pink:Pn(12159616)},Pi=n=>{let t=Math.hypot(...n)||1;return[n[0]/t,n[1]/t,n[2]/t]},wh=(n,t,e)=>Math.exp(-(((n-t)/e)**2));y_=(n,t,e)=>e<-.8&&t>2?1:-1,In=0,n0=n=>{In=n==="boy"?1:0};v_=(n,t)=>{let e=1;for(let[i,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=Bf(n[0]+t[0]*i,n[1]+t[1]*i,n[2]+t[2]*i);e*=1-s*$t((i-r)/i*1)}return e}});function a0(n,t){let e=new _o,i=[],s=[];for(let c=0;c<=t;c++)if(i.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new ye(i,3)),e.setIndex(s);let r=new Mr(n.F,12),a=new Mr(n.K,8),o=new Mr(n.BB,8);e.setAttribute("aRoot",new Wi(r,4,0)),e.setAttribute("aCtrl",new Wi(r,4,4)),e.setAttribute("aTip",new Wi(r,4,8)),e.setAttribute("aC0",new Wi(a,4,0,!0)),e.setAttribute("aC1",new Wi(a,4,4,!0)),e.setAttribute("aN",new Gs(n.NN,4,!1)),e.setAttribute("aBi",new Wi(o,4,0)),e.setAttribute("aBw",new Wi(o,4,4,!0));let l=new Gs(n.cut,1,!0);return l.setUsage(ff),e.setAttribute("aCut",l),e.instanceCount=n.count,e}function o0(n){return new Ti({lights:!0,side:De,uniforms:hh.merge([Zt.lights,{uB:{value:Array.from({length:n},()=>new _e)},uOutfit:{value:0},uSway:{value:new X},uKeep:{value:0},uSleek:{value:0},uShort:{value:1.4},uWide:{value:1},uPx:{value:.001},uSun:{value:new X(.5,.8,.4)},uSunC:{value:new ae(3,2.8,2.5)},uSky:{value:new ae(.8,.85,.9)},uGnd:{value:new ae(.45,.36,.28)},uFill:{value:new ae(.3,.35,.4)},uWet:{value:0},uPet:{value:new Be(0,0,0,0)}}]),vertexShader:`
#include <common>
#include <shadowmap_pars_vertex>
attribute vec4 aRoot,aCtrl,aTip,aC0,aC1,aN,aBi,aBw;attribute float aCut;
uniform mat4 uB[${n}];uniform int uOutfit;uniform vec3 uSway,uSun;uniform float uSleek,uKeep,uShort,uWide,uPx;uniform vec4 uPet;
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
}`})}var l0=Zn(()=>{hs()});function Eh(n,t,e=6,i=3){let s=new Re,r=(o,l,c=22)=>{let h=[],u=[],p=[];for(let _=0;_<=c;_++){let d=_/c,m=o(d),v=o(Math.min(1,d+.01)),P=o(Math.max(0,d-.01)),S=new X().subVectors(v.p,P.p).normalize(),I=v.w||new X(0,0,1),E=l*(m.k??1);for(let x=0;x<5;x++){let y=x/4*2-1,D=m.p.clone().addScaledVector(m.w,y*E*.5);if(D.addScaledVector(new X().crossVectors(S,m.w),(1-y*y)*l*.07),h.push(D.x,D.y,D.z),u.push(d,x/4),_<c&&x<4){let M=_*5+x;p.push(M,M+5,M+1,M+1,M+5,M+6)}}}let f=new ze;f.setAttribute("position",new ye(h,3)),f.setAttribute("uv",new ye(u,2)),f.setIndex(p),f.computeVertexNormals();let g=new Qt(f,t);g.castShadow=g.receiveShadow=!0,s.add(g)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=n*(.85+.12*Math.sin(o*2.4)),h=n*(.34+.1*Math.sin(o*1.7+1)),u=new X(Math.cos(l),0,Math.sin(l)),p=new X(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let g=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(g,.75)).add(new X(0,h*g*(Math.sin(f*Math.PI*2)*.9+.95)*.62+n*.04,0)),w:p,k:.36+.64*Math.min(1,g*1.6)}},n*.6,30)}for(let o=0;o<i;o++){let l=o/i*Math.PI*2+1.1,c=new X(Math.cos(l),0,Math.sin(l)),h=new X(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(n*1.25*u).add(new X(0,n*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),n*.5)}let a=new Qt(new nn(n*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=n*.13,s.add(a),s}function u0(n,t,e="SUGAR"){let s=(y,D,M)=>Sh(y,D,M)-.135,r=wa(s,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),a=r.P.length/3,o=new Float32Array(a*3),l=new Uint16Array(a*4),c=new Float32Array(a*4),h=[0,1,2].map(()=>new Float32Array(a));for(let y=0;y<a;y++){let D=[r.P[y*3],r.P[y*3+1],r.P[y*3+2]];o.set(Cr(s,...D,.04),y*3);let M=Bo(_h,...D,.14);l.set(M.i,y*4),c.set(M.w,y*4),Hf(...D).forEach((z,V)=>h[V][y]=z-.01)}let u=(y,D,M,z)=>{let V=new ze;V.setAttribute("position",new Oe(r.P,3)),V.setAttribute("normal",new Oe(o,3)),V.setAttribute("skinIndex",new Oe(l,4)),V.setAttribute("skinWeight",new Oe(c,4)),V.setAttribute("aD",new Oe(h[y],1));let B=[];for(let Z=0;Z<r.I.length;Z+=3)Math.max(h[y][r.I[Z]],h[y][r.I[Z+1]],h[y][r.I[Z+2]])>-.02&&B.push(r.I[Z],r.I[Z+1],r.I[Z+2]);V.setIndex(B);let j=new fn({roughness:z,side:De,envMapIntensity:.7}),K=y===0?b_(e):null;j.onBeforeCompile=Z=>{Z.uniforms.tP={value:D},K&&(Z.uniforms.tL={value:K}),Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(K?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${y===0?"1.5":y===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${y===0?"1.5":y===1?".62":".70"}${y===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${M}
    ${K?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},j.customProgramCacheKey=()=>"cloth"+y;let st=n(V,j);return st.castShadow=st.receiveShadow=!0,st},p=[0,1,2].map(()=>new Re);p[0].add(u(0,M_(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),p[1].add(u(1,__(),"pc=vD<.03?vec3(.02):pc;",.9)),p[2].add(u(2,c0(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let f=new fn({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:De,depthWrite:!0,envMapIntensity:.9}),g=S_(),_=new fn({map:g,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:De}),d=(y,D,M,z,V,B=.14)=>{let j=[],K=[],st=[],Z=[],ht=[];for(let Dt=0;Dt<=y;Dt++)for(let yt=0;yt<=D;yt++){let Pt=M(Dt/y,yt/D);j.push(...Pt.p),K.push(...z(Dt/y,yt/D));let R=Bo(_h,...Pt.b,B);if(Z.push(...R.i),ht.push(...R.w),Dt<y&&yt<D){let k=Dt*(D+1)+yt;st.push(k,k+D+1,k+1,k+1,k+D+1,k+D+2)}}let it=new ze;it.setAttribute("position",new ye(j,3)),it.setAttribute("uv",new ye(K,2)),it.setAttribute("skinIndex",new mr(Z,4)),it.setAttribute("skinWeight",new ye(ht,4)),it.setIndex(st),it.computeVertexNormals();let gt=n(it,V);return gt.castShadow=gt.receiveShadow=!0,gt},m=(y,D,M)=>{let z=1.5;for(let V=0;V<40;V++){let B=s(z,y,D)-.01;if(B<.004)break;z-=Math.max(.01,B*.8)}return[Math.max(z,.05)*M,y,D]};for(let y of[1,-1])for(let D of[0,1]){let M=D?.3:.4;p[2].add(d(150,5,(z,V)=>{let B=Bt(-.75,3.75,z),j=.63,K=m(2.02+1.18*j*Math.sin(B),.56+j*Math.cos(B),y),st=Cr(s,...K,.04),Z=[0,Math.sin(B),Math.cos(B)],ht=Math.sin(Math.PI*z)**.5,it=Math.sin(z*62+D*1.7)*.075*V+Math.sin(z*27+D)*.05*V,gt=M*ht*V;return{b:K,p:K.map((Dt,yt)=>Dt+st[yt]*(gt*.85+it*.35+.005)-Z[yt]*gt*(.1+D*.22)+(yt===0?0:(yt===1?Math.cos(B):-Math.sin(B))*it)-(yt===1?gt*V*.25:0))}},(z,V)=>[z*9,1-V],f))}let v=(y,D)=>{let M=.4,z=[Math.sin(D),Math.cos(D)];for(let V=0;V<30;V++){let B=s(z[0]*M,2.6+z[1]*M,y);if(B>-.004)break;M-=B*.8}return M};p[2].add(d(96,4,(y,D)=>{let M=y*Math.PI*2,z=[0,.72,.69],V=[1,0,0],B=[0,.69,-.72],j=[0,3.02,.98],K=.3,st=[0,1,2].map(ht=>V[ht]*Math.sin(M)+B[ht]*Math.cos(M));for(let ht=0;ht<30;ht++){let it=s(j[0]+st[0]*K,j[1]+st[1]*K,j[2]+st[2]*K);if(it>-.004)break;K-=it*.8}let Z=j.map((ht,it)=>ht+st[it]*K);return{b:Z,p:Z.map((ht,it)=>ht+st[it]*(.045+.13*D+.018*D*Math.sin(y*70))-z[it]*(.34*D-.1))}},(y,D)=>[y*3.4,1-D],_));let P=(y,D,M,z,V,B)=>d(170,12,(j,K)=>{let st=Bt(-2.2,2.2,j),Z=V-D*K,ht=Math.max(Z,-1.55),it=Math.max(v(ht,st),.8)+y*K*(1.1-.35*Math.cos(st))+.03,gt=Math.sin(st*17+B)*.055*K+Math.sin(st*29+B*2)*.03*K,Dt=.34*K*K*(.6+.4*Math.cos(st));return{b:[Math.sin(st)*.7,2.6+Math.cos(st)*.7,ht],p:[Math.sin(st)*(it+gt),2.6+Math.cos(st)*(it+gt)-Dt,Z-gt*.3]}},(j,K)=>[j*z[0],K*z[1]],M,.2),S=new fn({map:c0(),roughness:.8,side:De});p[2].add(P(.2,1.22,S,[2.6,.7],-.74,0),P(.3,1.42,f,[1,1],-.72,1.3),P(.1,.17,_,[5,-1],-.66,.6));let I=new Tn({color:15044518,roughness:.34,sheen:.6,sheenColor:new ae(1,.8,.85),side:De}),E=Eh(.5,I,4,2),x=v(-.72,0);return E.rotation.x=-.45,E.position.set(0,2.6+x+.1-2.68,-.72+.62),E.userData.bone="spine",p[2].userData.bow=E,p}var zo,h0,M_,__,c0,S_,b_,Gf=Zn(()=>{hs();Ps();bh();kf();zo=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ei(i);return s.colorSpace=yn,s.wrapS=s.wrapT=wi,s.anisotropy=4,s},h0=(n,t,e,i,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])i+o>-r&&i+o<t+r&&s+l>-r&&s+l<e+r&&(n.save(),n.translate(i+o,s+l),a(n),n.restore())},M_=()=>zo(256,256,(n,t,e)=>{n.fillStyle="#dfa3aa",n.fillRect(0,0,t,e);let i=hi(3);for(let s=0;s<900;s++)n.fillStyle=`rgba(${i()<.5?255:150},${i()<.5?205:90},${i()<.5?210:100},.07)`,n.fillRect(i()*t,i()*e,14*i(),2);n.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)n.beginPath(),n.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),n.fill()}),__=()=>zo(1024,1024,(n,t,e)=>{n.fillStyle="#17161a",n.fillRect(0,0,t,e);let i=hi(11);n.globalAlpha=.08;for(let a=0;a<4e3;a++)n.fillStyle=i()<.5?"#fff":"#000",n.fillRect(i()*t,i()*e,3,1);n.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[i()*t,i()*e,46+34*i()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=i()*7;h0(n,t,e,a,o,l,h=>{h.rotate(c);for(let p=0;p<11;p++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),c0=()=>zo(1024,1024,(n,t,e)=>{n.fillStyle="#ebe4e0",n.fillRect(0,0,t,e),n.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)n.beginPath(),n.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),n.fill();let i=(s,r,a,o,l,c,h)=>h0(n,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let p=0;p<=240;p++){let f=p/240*Math.PI*2,g=1+.055*Math.sin(f*18);u.lineTo(100*g*Math.sin(f),132*g*Math.cos(f))}u.stroke();for(let p of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(p*50,-180,p*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let p=-3;p<4;p++)u.beginPath(),u.moveTo(p*12,16),u.lineTo(p*9.5,70),u.stroke();u.fillStyle=l;for(let[p,f,g]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(p,f,g,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});i(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),i(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),i(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),i(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),S_=()=>zo(512,128,(n,t,e)=>{n.clearRect(0,0,t,e),n.fillStyle="rgba(250,250,248,.38)",n.fillRect(0,0,t,e-14),n.strokeStyle="rgba(255,255,255,.95)",n.fillStyle="rgba(255,255,255,.95)",n.lineWidth=4;for(let i=0;i<8;i++){let s=i*64+32;n.beginPath(),n.arc(s,e-16,30,0,Math.PI),n.stroke();for(let r=0;r<6;r++)n.beginPath(),n.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),n.fill();n.beginPath(),n.arc(s,52,4,0,7),n.fill(),n.beginPath(),n.moveTo(s-32,20),n.quadraticCurveTo(s,34,s+32,20),n.stroke()}n.strokeStyle="rgba(255,255,255,.35)",n.lineWidth=1;for(let i=-20;i<80;i++)n.beginPath(),n.moveTo(i*8,0),n.lineTo(i*8+e,e),n.moveTo(i*8+e,0),n.lineTo(i*8,e),n.stroke()}),b_=n=>{let t=zo(512,256,(e,i,s)=>{e.clearRect(0,0,i,s),e.font='900 132px "Arial Black",Impact,sans-serif',e.textAlign="center",e.textBaseline="middle",e.lineWidth=16,e.lineJoin="round",e.strokeStyle="#fff",e.strokeText(n,i/2,s/2,490),e.fillStyle="#17151a",e.fillText(n,i/2,s/2,490)});return t.wrapS=t.wrapT=_i,t}});async function Vf({count:n=9e4,seg:t=6,progress:e=async()=>{},coat:i="sugar",pause:s}={}){let r=new Re,a=[],o={};Mh.forEach(([G,q],ut)=>{let Y=new la;Y.name=G,a.push(Y),o[G]=Y;let _t=Ci[G];if(q){let Et=Ci[q];Y.position.set(_t[0]-Et[0],_t[1]-Et[1],_t[2]-Et[2]),o[q].add(Y)}else r.add(Y)});let l=Object.fromEntries(Object.entries(o).map(([G,q])=>[G,q.position.clone()]));r.updateMatrixWorld(!0);let c=new ja(a);await e(.08);let h=(p0||(p0=i0())).map(G=>({...G}));await e(.3);let u=new Re;u.add(r);let p=(G,q)=>{let ut=new Qa(G,q);return ut.bind(c,new _e),ut.frustumCulled=!1,u.add(ut),ut},f=new fn({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34),n0(i);let g=await s0(h,n,i==="boy"?23:7,s);await e(.8);let _=h.map(G=>{let q=new ze;q.setAttribute("position",new Oe(G.P,3)),q.setAttribute("normal",new Oe(G.N,3)),q.setAttribute("color",new Oe(r0(G),3)),q.setAttribute("skinIndex",new Oe(G.SI,4)),q.setAttribute("skinWeight",new Oe(G.SW,4)),q.setIndex(new Oe(G.I,1));let ut=p(q,f);return ut.castShadow=!0,ut.receiveShadow=!0,ut}),d=o0(a.length),m=new Qt(a0(g,t),d);m.frustumCulled=!1,m.receiveShadow=!0,u.add(m);let v=(G,q,ut,Y,_t)=>(Math.hypot((G-Y[0])/_t[0],(q-Y[1])/_t[1],(ut-Y[2])/_t[2])-1)*Math.min(..._t),P=(G,q,ut)=>{let Y=Math.max(ut-Math.abs(G-q),0);return Math.min(G,q)-Y*Y/(4*ut)},S=(G,q,ut)=>{let Y=Math.abs(G),_t=v(G,q,ut,[0,.015,0],[.15,.105,.13]);return _t=P(_t,v(Y,q,ut,[.078,-.012,.045],[.078,.078,.085]),.03),_t=P(_t,v(G,q,ut,[0,-.065,.045],[.055,.06,.065]),.05),_t=Math.max(_t,-v(Y,q,ut,[.082,-.012,.125],[.034,.03,.06])),_t=Math.max(_t,-v(Y,q,ut,[.128,-.035,.09],[.05,.014,.05])),_t=Math.max(_t,-v(G,q,ut,[0,-.05,.135],[.007,.08,.035])),_t+.0016*(us(G*90,q*90,ut*90)-.5)},I=wa(S,[-.19,-.19,-.17],[.19,.16,.19],.0085),E=new Float32Array(I.P.length),x=new Float32Array(I.P.length);for(let G=0;G<I.P.length;G+=3){let q=I.P[G],ut=I.P[G+1],Y=I.P[G+2];E.set(Cr(S,q,ut,Y,.004),G);let Et=1-.9*Math.max(Ct(.045,.02,Math.hypot(Math.abs(q)-.082,ut+.012))*Ct(.13,.09,Y),Ct(.02,0,Math.abs(ut+.035))*Ct(.1,.13,Math.abs(q)));x.set([.007*Et,.0062*Et,.0062*Et],G)}let y=new ze;y.setAttribute("position",new Oe(I.P,3)),y.setAttribute("normal",new Oe(E,3)),y.setAttribute("color",new Oe(x,3)),y.setIndex(new Oe(I.I,1));let D=new Qt(y,new Tn({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));D.position.copy(Pr(Rr,Ci.head)).add(Ln(0,-.005,.02)),D.rotation.x=-.12,o.head.add(D);let M=document.createElement("canvas");M.width=M.height=256;{let G=M.getContext("2d");G.fillStyle="#0a0605",G.fillRect(0,0,256,256);let q=G.createRadialGradient(128,128,10,128,128,58);q.addColorStop(0,"#020101"),q.addColorStop(.42,"#030202"),q.addColorStop(.5,"#241107"),q.addColorStop(.82,"#331808"),q.addColorStop(1,"#0b0604"),G.fillStyle=q,G.beginPath(),G.arc(128,128,58,0,7),G.fill()}let z=new Ei(M);z.colorSpace=yn;let V=new Tn({map:z,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),B=new nn(.104,28,20);{let G=B.attributes.position,q=B.attributes.uv;for(let ut=0;ut<G.count;ut++)q.setXY(ut,G.getZ(ut)>0?.5+G.getX(ut)/.208*.98:.02,G.getZ(ut)>0?.5+G.getY(ut)/.208*.98:.02)}let j=[],K=[];for(let G of[1,-1]){let q=new Qt(B,V);q.position.copy(Pr([Qi[0]*G,Qi[1],Qi[2]],Ci.head)),o.head.add(q),j.push(q);let ut=new fn({color:328708,roughness:1,envMapIntensity:.1,side:De}),Y=new Qt(new nn(.113,20,10,0,Math.PI*2,0,Math.PI*.5),ut),_t=new Qt(new nn(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),ut);for(let Et of[Y,_t])Et.position.copy(q.position),Et.rotation.order="YXZ",Et.rotation.y=.32*G,o.head.add(Et);K.push([Y,_t])}let st=new ii({color:new ae(2.2,2.3,2.4),toneMapped:!0});j.forEach((G,q)=>{let ut=q?-1:1,Y=new Qt(new qi(.019,12),st),_t=Ln(-.1+.08*ut,.27,.95).normalize();Y.position.copy(G.position).addScaledVector(_t,.1052),Y.quaternion.setFromUnitVectors(w_,_t),o.head.add(Y),G.userData.glint=Y});let Z=new fn({color:1837579,roughness:.6}),ht=new Tn({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),it=new fn({color:13616032,roughness:.4}),gt=new Qt(new nn(1,18,12),Z);gt.scale.set(.17,.1,.34),gt.position.copy(Pr([0,3.545,2.1],Ci.head)),o.head.add(gt);let Dt=(G,q,ut,Y,_t,Et,It,re,ee)=>{let de=[],Te=Math.cos(Et),ke=Math.sin(Et),rn=(we,Se)=>{let Ie=Bt(ut,Y,we);de.push(Pr([Ie*_t*Te*Math.cos(Se),Bt(G[1],q[1],we)+Ie*ke,Bt(G[2],q[2],we)+Ie*Te*Math.sin(Se)],Ci[ee]))};for(let we=0;we<5;we++)rn(Bt(It,1,we/5),0);for(let we=0;we<=8;we++)rn(1,Math.PI*we/8);for(let we=4;we>=0;we--)rn(Bt(It,1,we/5),Math.PI);let je=new Qt(new rs(new Yi(de),64,re,8),ht);return je.castShadow=!0,o[ee].add(je),je},yt=Oo[0];Dt(yt.a,yt.b,yt.ra,yt.rb,yt.sx,.62,.12,.026,"jaw"),Dt([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let G=0;G<6;G++){let q=(G-2.5)/2.5,ut=Math.abs(q)===1,Y=new Qt(new nn(1,8,6),it);Y.scale.set(ut?.015:.012,ut?.03:.016,.011),Y.position.copy(Pr([q*(ut?.108:.085),ut?3.572:3.574,2.425-.05*q*q],Ci.jaw)),o.jaw.add(Y)}for(let G of[1,-1]){let q=new Qt(new Ws(.017,.07,8),it);q.rotation.x=Math.PI,q.position.copy(Pr([G*.115,3.485,2.44],Ci.head)),o.head.add(q)}let Pt=40,R=14,k=(R+1)*2,w=new ze;{let G=(Pt+1)*k,q=new Float32Array(G*3),ut=new Float32Array(G*2),Y=[];for(let _t=0;_t<=Pt;_t++)for(let Et=0;Et<k;Et++){let It=_t/Pt,re=Et<=R,ee=(re?Et:k-1-Et)/R*2-1,de=_t*k+Et,Te=1-.42*Math.exp(-ee*ee*110)*(1-Ct(.86,1,It)),ke=Bt(.5,1,Ct(.12,.55,It)),rn=1+.07*Math.sin(It*31+ee*7)*Math.sin(ee*19-It*11),je=1+.1*Ct(.6,1,Math.abs(ee)),we=Te*ke*rn*je*(re?1:.8);if(q.set([.5*we,.15*we*Bt(.85,1.05,It),.19*we],de*3),ut.set([ee*.5+.5,It*3],de*2),_t<Pt){let Se=_t*k+(Et+1)%k;Y.push(de,de+k,Se,Se,de+k,Se+k)}}w.setAttribute("position",new Oe(new Float32Array(G*3),3)),w.setAttribute("color",new Oe(q,3)),w.setAttribute("uv",new Oe(ut,2)),w.setIndex(Y)}let L=document.createElement("canvas");L.width=L.height=128;{let G=L.getContext("2d");G.fillStyle="#777",G.fillRect(0,0,128,128);for(let q=0;q<1500;q++){let ut=90+Math.random()*110|0;G.fillStyle=`rgba(${ut},${ut},${ut},.5)`,G.beginPath(),G.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),G.fill()}}let b=new Ei(L);b.wrapS=b.wrapT=wi;let C=new Qt(w,new Tn({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:b,bumpScale:.6,side:De}));o.jaw.add(C),C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1;function $(G,q,ut){let Y=w.attributes.position,_t=Bt(.36+.72*G,1.3,q),Et=3.6-Ci.jaw[1],It=2.02-Ci.jaw[2],re=0,ee=de=>1-Math.pow(1-de/Pt,1.7);for(let de=0;de<=Pt;de++){let Te=ee(de),ke=Te*_t,rn=Bt(-.02,-1.4,Ct(.38,.6,ke)*Ct(.05,.45,G))+.16*Ct(.72,1,Te)*G,je=.02+1.75*Ct(.62,.9,ke)+.75*Ct(1,1.3,ke);re=Bt(rn,je,q);let we=Math.cos(re),Se=Math.sin(re),Ie=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Te-.76)/.24),2.1))),an=Bt(.112,.158,Ct(.25,.72,Te))*Ie+.002,tn=Bt(.034,.024,Te)*(.25+.75*Ie),xn=q*.13*Ct(.55,1,Te);for(let Sn=0;Sn<k;Sn++){let bn=Sn<=R,pn=(bn?Sn:k-1-Sn)/R*2-1,ai=Math.sqrt(Math.max(0,1-pn*pn*pn*pn)),jn=bn?tn*ai*(1-.75*Math.exp(-pn*pn*55))+.022*pn*pn*(1-q)*Te:-tn*ai+.022*pn*pn*(1-q)*Te,Ms=Math.sin(ut*9+Te*4)*.006*G*Te;Y.setXYZ(de*k+Sn,pn*an+xn,Et+jn*we,It-jn*Se+Ms)}let Ve=_t*(ee(de+1<Pt?de+1:Pt)-Te);Et+=Se*Ve,It+=we*Ve}Y.needsUpdate=!0,w.computeVertexNormals()}await e(.86);let tt=u0(p,null,i==="boy"?"BOY":"SUGAR");tt.forEach(G=>u.add(G));let ft=tt[2].userData.bow;o.spine.add(ft),await e(.96);let ot={...ds},rt={},Tt=f0(),F=f0(),Q=Ln(),H=Ln(),et=Ln(),nt=new _e,mt=2,pt=0,vt=(G,q=0,ut=0,Y=0)=>G.quaternion.setFromEuler(U.set(q,ut,Y,"YXZ")),U=new Kn;function Vt(G){let q=Th[G],ut=G[1]==="L"?1:-1,Y=o[q.u],_t=o[q.l],Et=o[q.p],It=o[q.par],re=ot[G+"a"]+(rt[G+"a"]||0),ee=ut*ot[G+"x"]+(rt[G+"x"]||0),de=ot[G+"y"]+(rt[G+"y"]||0),Te=ot[G+"z"]+(rt[G+"z"]||0),ke=Q.copy(Pr(Ci[q.p],q.sole)).applyAxisAngle(d0,re).add(H.set(ee,Math.max(de,0),Te));nt.copy(r.matrixWorld).invert().multiply(It.matrixWorld);let rn=Tt.setFromRotationMatrix(nt),je=nt.clone().invert(),we=ke.clone().applyMatrix4(je),Se=l[q.u],Ie=we.clone().sub(Se),an=l[q.l].length(),tn=l[q.p].length(),xn=$t(Ie.length(),Math.abs(an-tn)+.05,(an+tn)*.995);Ie.normalize();let Ve=Ln(0,0,q.kn).applyQuaternion(rn.clone().invert());G[0]==="H"?Ve.add(Ln(ut*.25,0,0)):Ve.add(Ln(ut*.1,0,0));let Sn=Ve.sub(Ie.clone().multiplyScalar(Ve.dot(Ie))).normalize(),bn=$t((an*an+xn*xn-tn*tn)/(2*an*xn),-1,1),pn=Math.sqrt(1-bn*bn),ai=Ie.clone().multiplyScalar(bn).addScaledVector(Sn,pn),jn=Ie.clone().multiplyScalar(xn).addScaledVector(ai,-an).normalize(),Ms=l[q.l].clone().normalize(),Fs=Ln(0,0,1),ji=(xt,lt)=>{let ct=xt.clone().normalize(),Gt=ct.clone().cross(lt).normalize(),ne=Gt.clone().cross(ct);return new Gn().setFromRotationMatrix(nt.makeBasis(Gt,ct,ne))},Ui=Sn.clone().multiplyScalar(q.kn);Math.abs(ai.dot(Ui))>.98&&Ui.add(Ln(0,.2,0));let A=ji(ai,Ui).multiply(ji(Ms,Fs).invert());Y.quaternion.copy(A);let J=ji(jn,Ui).multiply(ji(l[q.p].clone().normalize(),Fs).invert());_t.quaternion.copy(A).invert().multiply(J),Et.quaternion.copy(rn).multiply(J).invert().multiply(F.setFromAxisAngle(d0,re))}function Ot(G,q,ut){let Y=ee=>ot[ee]+(rt[ee]||0);o.hips.position.set(Y("x"),Y("y"),Y("z")),vt(o.hips,Y("pitch"),Y("yaw"),Y("roll"));let _t=Math.sin(G*2.1)*.012*Y("breath");vt(o.spine,Y("spine")+_t*.4,Y("spineYaw")*.5,0),vt(o.chest,Y("chest")-_t*.4,Y("spineYaw")*.5,0),o.chest.scale.setScalar(1+_t*.7),vt(o.neck,Y("neck")*.62,Y("neckYaw")*.5+ut.x*.45,0),vt(o.head,Y("neck")*.38+Y("head")+ut.y,Y("neckYaw")*.5+Y("headYaw")+ut.x*.55,Y("headRoll")),vt(o.jaw,$t(Y("jaw"),0,.85)*.95);for(let[ee,de]of[[1,"L"],[-1,"R"]])vt(o["ear"+de],0,0,ee*Y("ear")*.5+(de==="R"?Y("earR"):0)),vt(o["ear"+de+"2"],Y("ear")*-.12,0,ee*Y("ear")*.8);vt(o.tail,-Y("tail")*.7,Y("tailYaw"),0),vt(o.tail2,-Y("tail")*.3,Y("tailYaw")*.8,0),r.updateMatrixWorld(!0);for(let ee in Th)Vt(ee);r.updateMatrixWorld(!0),c.update(),mt-=q,mt<0&&(mt=2+Math.random()*4,pt=1),pt=Math.max(0,pt-q*6.5);let Et=Math.max($t(Y("lid")),Math.sin($t(pt)*Math.PI));K.forEach(([ee,de])=>{ee.rotation.x=Bt(-1.28,.62,Et)-0,de.rotation.x=Bt(.8,.45,Et)}),j.forEach(ee=>ee.userData.glint.visible=Et<.55),$($t(Y("tongue")),$t(Y("lick")),G);let It=d.uniforms.uB.value,re=c.boneMatrices;for(let ee=0;ee<It.length;ee++)It[ee].fromArray(re,ee*16)}let Nt=g,dt=Nt.count,At=.22,Lt=new Map,kt=(G,q,ut)=>(G+64)*16384+(q+64)*128+(ut+64),N=new Uint8Array(dt),T=new Set([Ri.earL,Ri.earL2,Ri.earR,Ri.earR2]);for(let G=0;G<dt;G++){let q=Nt.F[G*12],ut=Nt.F[G*12+1],Y=Nt.F[G*12+2],_t=kt(Math.floor(q/At),Math.floor(ut/At),Math.floor(Y/At)),Et=Lt.get(_t);Et||Lt.set(_t,Et=[]),Et.push(G);let It=Nt.BB[G*8];N[G]=T.has(It)?3:It===Ri.head||It===Ri.jaw?2:ut<1.62?1:0}let at=m.geometry.attributes.aCut,Ut=h.map(G=>new Float32Array(G.P.length)),bt=()=>{at.needsUpdate=!0};function Xt(){let G=c.boneMatrices;h.forEach((q,ut)=>{let Y=Ut[ut],_t=q.P;for(let Et=0,It=_t.length/3;Et<It;Et++){let re=_t[Et*3],ee=_t[Et*3+1],de=_t[Et*3+2],Te=0,ke=0,rn=0;for(let je=0;je<4;je++){let we=q.SW[Et*4+je];if(!we)continue;let Se=q.SI[Et*4+je]*16;Te+=we*(G[Se]*re+G[Se+4]*ee+G[Se+8]*de+G[Se+12]),ke+=we*(G[Se+1]*re+G[Se+5]*ee+G[Se+9]*de+G[Se+13]),rn+=we*(G[Se+2]*re+G[Se+6]*ee+G[Se+10]*de+G[Se+14])}Y[Et*3]=Te,Y[Et*3+1]=ke,Y[Et*3+2]=rn}})}function Jt(G,q,ut=0){let Y=1e9,_t=null,Et=1e9,It=null;if(h.forEach((we,Se)=>{let Ie=Ut[Se],an=we.I;for(let tn=0;tn<an.length;tn+=3){let xn=an[tn]*3,Ve=an[tn+1]*3,Sn=an[tn+2]*3,bn=Ie[xn],pn=Ie[xn+1],ai=Ie[xn+2],jn=Ie[Ve]-bn,Ms=Ie[Ve+1]-pn,Fs=Ie[Ve+2]-ai,ji=Ie[Sn]-bn,Ui=Ie[Sn+1]-pn,A=Ie[Sn+2]-ai,J=q.y*A-q.z*Ui,xt=q.z*ji-q.x*A,lt=q.x*Ui-q.y*ji,ct=jn*J+Ms*xt+Fs*lt,Gt=G.x-bn,ne=G.y-pn,Wt=G.z-ai;if(ut){let Xe=-(Gt*q.x+ne*q.y+Wt*q.z),Ke=Gt+q.x*Xe,wn=ne+q.y*Xe,le=Wt+q.z*Xe,Fn=Ke*Ke+wn*wn+le*le;Fn<Et&&(Et=Fn,It={q:Se,t:tn,u:0,v:0,s:Xe})}if(Math.abs(ct)<1e-9)continue;let jt=1/ct,pe=(Gt*J+ne*xt+Wt*lt)*jt;if(pe<0||pe>1)continue;let ve=ne*Fs-Wt*Ms,Le=Wt*jn-Gt*Fs,he=Gt*Ms-ne*jn,Ae=(q.x*ve+q.y*Le+q.z*he)*jt;if(Ae<0||pe+Ae>1)continue;let en=(ji*ve+Ui*Le+A*he)*jt;en>0&&en<Y&&(Y=en,_t={q:Se,t:tn,u:pe,v:Ae,s:en})}}),!_t&&ut&&Et<ut*ut&&(_t=It),!_t)return null;let re=h[_t.q],ee=Ut[_t.q],de=[0,1,2].map(we=>re.I[_t.t+we]*3),Te=[1-_t.u-_t.v,_t.u,_t.v],ke=we=>Ln(...[0,1,2].map(Se=>de.reduce((Ie,an,tn)=>Ie+we[an+Se]*Te[tn],0))),rn=Ln(ee[de[0]],ee[de[0]+1],ee[de[0]+2]),je=Ln(ee[de[1]],ee[de[1]+1],ee[de[1]+2]).sub(rn).cross(Ln(ee[de[2]],ee[de[2]+1],ee[de[2]+2]).sub(rn)).normalize();return je.dot(q)>0&&je.negate(),{p:ke(ee),n:je,b:ke(re.P),bn:ke(re.N).normalize(),ear:re.kind==="ear"}}function St(G,q,ut,Y=0){let{b:_t,bn:Et}=G,It=Math.ceil(q/At),re=Math.floor(_t.x/At),ee=Math.floor(_t.y/At),de=Math.floor(_t.z/At),Te=Nt.cut,ke=0,rn=0,je=0,we=0,Se=0;for(let Ie=-It;Ie<=It;Ie++)for(let an=-It;an<=It;an++)for(let tn=-It;tn<=It;tn++){let xn=Lt.get(kt(re+Ie,ee+an,de+tn));if(xn)for(let Ve of xn){let Sn=Nt.F[Ve*12]-_t.x,bn=Nt.F[Ve*12+1]-_t.y,pn=Nt.F[Ve*12+2]-_t.z;if(!(Math.sqrt(Sn*Sn+bn*bn+pn*pn)>q*(.82+.18*(Ve*7919%97)/97))&&!(!G.ear&&Nt.NN[Ve*4]*Et.x+Nt.NN[Ve*4+1]*Et.y+Nt.NN[Ve*4+2]*Et.z<-20))if(Y)Te[Ve]<255&&(Te[Ve]=Math.min(255,Te[Ve]+Y*255),ke++);else{let jn=255*ut*(.93+.14*(Ve*104729%101)/101);Te[Ve]>jn+1&&(rn+=(Te[Ve]-jn)/255,Te[Ve]=jn,ke++,je+=Nt.K[Ve*8],we+=Nt.K[Ve*8+1],Se+=Nt.K[Ve*8+2])}}}return ke&&bt(),{n:ke,am:rn,c:ke?[je/ke/255,we/ke/255,Se/ke/255].map(Ie=>Ie*Ie):null}}function wt(G){let q=Math.abs(Nt.F[G*12]),ut=Nt.F[G*12+1],Y=Nt.F[G*12+2],_t=N[G];return _t===3?.24:_t===2?ut>4.18&&ut<4.4&&Y>1.68&&q>.1&&q<.56?.34:Y>1.95&&ut<3.85?.2+.16*Ct(1.95,2.25,Y):.22:_t===1?Bt(.42,.27,Ct(.35,1.62,ut)):.22}function qt(G){let q=Math.abs(Nt.F[G*12]),ut=Nt.F[G*12+1],Y=Nt.F[G*12+2],_t=N[G];return _t===3?.26:_t===2?ut>4.12&&ut<4.4&&Y>1.72&&q>.08&&q<.6?.42:Y>1.95&&ut<3.85?.34:.2:_t===1?Bt(.5,.26,Ct(.8,1.7,ut)):.17}function oe(G,q){let ut=q?wt:qt,Y=0,_t=Nt.cut;for(let Et=0;Et<dt;Et++)if(Nt.F[Et*12+2]<G){let It=255*ut(Et)*(.93+.14*(Et*104729%101)/101);_t[Et]>It+1&&(_t[Et]=It,Y++)}return Y&&bt(),Y}function W(G){let q=0,ut=Nt.cut;for(let Y=0;Y<dt;Y++)ut[Y]<255&&(ut[Y]=Math.min(255,ut[Y]+G*255),q++);return q&&bt(),q}function Mt(){let G=[0,0,0,0],q=[0,0,0,0];for(let ut=0;ut<dt;ut+=5)q[N[ut]]++,Nt.cut[ut]<190&&G[N[ut]]++;return G.map((ut,Y)=>ut/Math.max(1,q[Y]))}function Ft(G){for(let q=G;q<dt;q++){let ut=Nt.F[q*12],Y=Nt.F[q*12+1],_t=Nt.F[q*12+2],Et=Math.floor(ut/At),It=Math.floor(Y/At),re=Math.floor(_t/At),ee=1e9,de=-1;for(let Te=0;Te<2&&de<0;Te++)for(let ke=-Te;ke<=Te;ke++)for(let rn=-Te;rn<=Te;rn++)for(let je=-Te;je<=Te;je++){let we=Lt.get(kt(Et+ke,It+rn,re+je));if(we)for(let Se of we){if(Se>=G)break;let Ie=Nt.F[Se*12]-ut,an=Nt.F[Se*12+1]-Y,tn=Nt.F[Se*12+2]-_t,xn=Ie*Ie+an*an+tn*tn;xn<ee&&(ee=xn,de=Se)}}de>=0&&(Nt.cut[q]=Nt.cut[de])}bt()}let Ht={spreadCut:Ft,pose:Xt,pick:Jt,trim:St,styleTo:oe,growAll:W,trimmed:Mt,cut:Nt.cut,cutDirty:bt,group:u,root:r,B:o,cur:ot,off:rt,skel:c,fur:m,furMat:d,skins:_,clothes:tt,eyes:j,solve:Ot,strands:g,to(G,q,ut){for(let Y in ds){let _t=G[Y]??ds[Y];ot[Y]=He(ot[Y],_t,q,ut)}},snap(G){Object.assign(ot,ds,G)},outfit(G){d.uniforms.uOutfit.value=G,tt.forEach((q,ut)=>q.visible=ut+1===G),ft.visible=G===3},world(G,q=Ln()){return q.setFromMatrixPosition(o[G].matrixWorld)}};if(i==="boy"){r.scale.setScalar(1.05);for(let G of["earL","earR"])o[G].scale.setScalar(1.14)}return Ht.outfit(0),Ht.solve(0,.016,{x:0,y:0}),Ht}var Ln,f0,d0,wE,w_,Pr,ds,fs,Qe,Th,p0,Wf=Zn(()=>{hs();Ps();bh();kf();l0();Gf();Ln=(n=0,t=0,e=0)=>new X(n,t,e),f0=()=>new Gn,d0=Ln(1,0,0),wE=Ln(0,1,0),w_=Ln(0,0,1),Pr=(n,t)=>Ln(n[0]-t[0],n[1]-t[1],n[2]-t[2]),ds={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},fs=n=>({...ds,...n}),Qe={stand:ds,sit:fs({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:fs({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:fs({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:fs({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:fs({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:fs({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:fs({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:fs({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:fs({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:fs({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},Th={};for(let n of["L","R"])Th["F"+n]={u:"f"+n+"u",l:"f"+n+"l",p:"f"+n+"p",par:"chest",sole:[n==="L"?.52:-.52,0,.66],kn:-1},Th["H"+n]={u:"h"+n+"u",l:"h"+n+"l",p:"h"+n+"p",par:"hips",sole:[n==="L"?.52:-.52,0,-1.52],kn:1};p0=null});function Xf(n,t,e,i,s){if(t==="greet")n("neck",(.16+.05*Math.sin(e*12+s))*i),n("head",.04*Math.sin(e*15+s)*i),n("neckYaw",s*.1*Math.sin(e*2.4)*i),n("headRoll",s*.16*Math.sin(e*2.4)*i),n("ear",.12*i);else{let r=Math.floor(e/.8)%2===(s>0?0:1),a=e%.8/.8,o=r?Math.sin(a*Math.PI):0;n("neck",.12*i),n("jaw",(.06+.24*o)*i),n("lick",Math.pow(o,1.4)*i),n("tongue",.6*o*i),n("head",(-.1*o+(r?0:.05))*i),n("headRoll",s*(r?.1:.2)*i),n("lid",r?0:.8*i)}}function g0(n,t){let e=t.S,i=t.sugar.pos,s=t.sugar.st,r=Ir(),a={yaw:0,speed:0,vyaw:0,gait:0,act:null,rest:null,restT:0,goal:null,plan:1,stuck:0,steer:0,steerT:0,ground:0,happy:.5,pet:0,pant:0,jy:0,hold:0,flee:0,fleeT:0,echo:null,hist:[]},o={x:0,y:0,r:0,t:0,mode:"sugar",rx:0,ry:0,roll:0},l=-99,c=Math.random()*9,h=0,u=0,p=Ir(),f=Ir(),g=Ir(),_=Ir(),d=()=>Math.hypot(i.x-r.x,i.z-r.z),m=w=>{let L=d();return $t(1-(L-5)/16)*w},v=(w,L,b)=>(_.set(w,0,L),t.push(_,b),Math.hypot(_.x-w,_.z-L)),P=(w,L)=>v(w,L,0)<.05&&v(w,L,Math.PI/2)<.05,S=(w,L,b,C)=>{let $=Math.hypot(b-w,C-L),tt=Math.ceil($/.7);for(let ft=1;ft<tt;ft++)if(!t.open(w+(b-w)*ft/tt,L+(C-L)*ft/tt,.98))return!1;return!0};function I(w,L){let $=Math.round((r.x+w)/2),tt=Math.round((r.z+L)/2),ft=(vt,U)=>vt*61+U,ot=vt=>$t(Math.round(vt-$)+30,0,60),rt=vt=>$t(Math.round(vt-tt)+30,0,60),Tt=new Int32Array(3721).fill(-1),F=ft(ot(w),rt(L)),Q=ft(ot(r.x),rt(r.z)),H=[F];Tt[F]=F;let et=F,nt=1e9;for(let vt=0;vt<H.length;vt++){let U=H[vt],Vt=U/61|0,Ot=U%61,Nt=Math.hypot(Vt+$-30-r.x,Ot+tt-30-r.z);if(Nt<nt&&S(r.x,r.z,Vt+$-30,Ot+tt-30)&&(nt=Nt,et=U),U===Q||nt<1.5)break;for(let[dt,At]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let Lt=Vt+dt,kt=Ot+At;if(Lt<0||kt<0||Lt>=61||kt>=61)continue;let N=ft(Lt,kt);Tt[N]>=0||!t.open(Lt+$-30,kt+tt-30)||(Tt[N]=U,H.push(N))}}if(nt>3)return null;let mt=et,pt=mt;for(let vt=0;vt<60&&Tt[mt]!==mt&&(mt=Tt[mt],S(r.x,r.z,(mt/61|0)+$-30,mt%61+tt-30));vt++)pt=mt;return[(pt/61|0)+$-30,pt%61+tt-30]}function E(w){a.act={n:w,t:0,k:-1},w==="shake"&&m(1)>.2&&e.shake(m(.6)),w==="bow"&&t.voice&&t.playing()&&m(1)>.3&&c-l>10&&(l=c,a.bk=e.bark(1))}let x=()=>Math.abs(s.speed)<.5&&!s.act&&!s.auto&&!s.held&&(!s.rest||s.rest==="sit"),y=(w,L,b={})=>{a.goal={x:w,z:L,t:0,stop:.5,...b},a.rest=null,a.act=null,a.stuck=0};function D(w,L){let b=t.viewYaw()+Math.PI;for(let C=0;C<30;C++){let $=C<18?t.cam.aspect<1?1.05:1.5:2.3,tt=b+_n(-$,$),ft=_n(w,L),ot=i.x+Math.sin(tt)*ft,rt=i.z+Math.cos(tt)*ft;if(P(ot,rt)&&S(i.x,i.z,ot,rt))return[ot,rt]}for(let C=0;C<24;C++){let $=Math.random()*Ho,tt=_n(w,L+4),ft=i.x+Math.sin($)*tt,ot=i.z+Math.cos($)*tt;if(P(ft,ot)&&!M(ft,ot)&&Math.hypot(ft-r.x,ot-r.z)>1.5&&(S(r.x,r.z,ft,ot)||I(ft,ot)))return[ft,ot]}return null}let M=(w,L)=>{let b=w-i.x,C=L-i.z;return Math.abs(Zs(Math.atan2(b,C)-t.viewYaw()))<.75&&Math.hypot(b,C)>1.5};function z(w,L,b=0){for(let C of[0,.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.7]){let $=s.yaw+C,tt=i.x+Math.sin($)*$s,ft=i.z+Math.cos($)*$s;if(!(!L&&Math.abs(C)>1.5||!P(tt,ft)||!S(i.x,i.z,tt,ft)))return a.flee=0,y(tt,ft,{face:()=>i,run:L,stop:.45,cb:()=>{(L||x())&&(a.hold=4,t.meet(w,b))}}),!0}return!1}let V=w=>{a.hold=w,a.goal=a.act=a.rest=a.echo=null,a.flee=0};function B(){a.goal=a.rest=a.echo=null,a.hold=0,E("bow"),a.act.t=1.1,a.flee=30,a.fleeT=0}function j(){let w=-1e9,L=null;for(let b=0;b<20;b++){let C=Math.random()*Ho,$=_n(6,11),tt=r.x+Math.sin(C)*$,ft=r.z+Math.cos(C)*$;if(!P(tt,ft)||!S(r.x,r.z,tt,ft))continue;let ot=Math.min(15,Math.hypot(tt-i.x,ft-i.z))-(M(tt,ft)?4:0)-4*Math.max(0,Math.cos(C-Math.atan2(i.x-r.x,i.z-r.z)));ot>w&&(w=ot,L=[tt,ft])}L&&y(...L,{run:!0,stop:1})}let K={bark:["bow","hop"],jump:["hop"],roll:["roll"],shake:["shake"],dig:["dig"],lick:["lick"],wash:["wash"],sit:["sit"],lie:["lie"],sleep:["sleep"],beg:["sit"]};function st(w){if(!K[w]||t.W().fixed||a.flee>0||a.hold>0||d()>12||w!=="bark"&&w!=="sleep"&&Math.random()<.2)return;let L=K[w];a.echo={n:L[Math.random()*L.length|0],t:_n(.35,.8)}}let Z=()=>{a.rest=s.rest==="sleep"?"sleep":Math.random()<.65?"sit":"lie",a.restT=_n(3,6.5)};function ht(){let w=["sniff","sniff","shake","lick","wash","roll","dig","bow","hop"].filter(b=>!a.hist.includes(b)),L=w[Math.random()*w.length|0];a.hist.push(L),a.hist.length>3&&a.hist.shift(),E(L)}function it(){let w=t.W();if(w.fixed){if(Math.random()<.5)Z();else{let C=["lick","shake","wash","bow"][Math.random()*4|0];a.rest=null,E(C)}a.plan=_n(1,3);return}let L=d(),b=Math.random();if(L>9.5){gt();return}if(s.rest==="sleep"&&b<.7){Z();return}if(b<.26){let C=D(3.8,7.5);C&&y(...C,{cb:ht})}else if(b<.42)ht();else if(b<.6)Z();else{if(b<.78&&x()&&s.idle>1.5&&z(Math.random()<.6?"greet":"kiss"))return;if(b<.74&&Math.abs(s.speed)<1&&!s.act){let C=s.yaw+(Math.random()<.5?1:-1)*_n(.7,1.5),$=i.x+Math.sin(C)*4.1,tt=i.z+Math.cos(C)*4.1;P($,tt)&&y($,tt,{face:()=>i,cb:()=>E(Math.random()<.55?"sniff":"bow")})}else if(b<.9){let C=w.items.find($=>$.roll&&!$.held);C&&Math.hypot(C.x-i.x,C.z-i.z)<15&&y(C.x,C.z,{ball:C,run:Math.random()<.6,stop:2.1})}else{let C=w.water;if(C&&Math.hypot(C.x-r.x,C.z-r.z)<16&&Math.hypot(C.x-i.x,C.z-i.z)>4.5){let $=Math.atan2(r.x-C.x,r.z-C.z);y(C.x+Math.sin($)*3.02,C.z+Math.cos($)*3.02,{face:()=>C,stop:.25,cb:()=>E("drink")})}}}a.plan=_n(.3,1.6)}function gt(){a.act=null;let w=Math.random()<.5?1:-1;y(i.x,i.z,{follow:1,side:w,stop:.9})}function Dt(w){let L=a.goal,b=null,C=0,$=d();if(!t.W().fixed&&$>13&&a.flee<=0&&!(L&&L.follow)&&a.act?.n!=="hop"&&gt(),a.goal){let ot=a.goal;if(ot.t+=w,ot.follow){let Q=t.viewYaw()+Math.PI+ot.side*.8;ot.x=i.x+Math.sin(Q)*4.4,ot.z=i.z+Math.cos(Q)*4.4}if(ot.ball&&(ot.x=ot.ball.x,ot.z=ot.ball.z,ot.ball.held)){a.goal=null;return}let rt=Math.hypot(ot.x-r.x,ot.z-r.z);if(rt<ot.stop||ot.follow&&$<5.2&&Math.abs(s.speed)<1&&!M(r.x,r.z)){if(a.speed=He(a.speed,0,12,w),ot.ball){let H=ot.ball,et=_n(7,14),nt=Math.atan2(H.x-r.x,H.z-r.z)+_n(-.4,.4);H.vx=Math.sin(nt)*et,H.vz=Math.cos(nt)*et,m(1)>.1&&e.boing(),a.happy=1,a.goal=null,a.plan=_n(.1,.5),Math.random()<.6&&y(H.x,H.z,{ball:H,run:!0,stop:2.1});return}let Q=0;if(ot.face){let H=ot.face();Q=Zs(Math.atan2(H.x-r.x,H.z-r.z)-a.yaw),a.yaw+=Q*Math.min(1,w*8)}Math.abs(Q)<.12&&(a.goal=null,a.plan=ot.follow?_n(.4,1.6):_n(.6,2),ot.cb&&ot.cb());return}if(ot.t>(ot.follow?1e9:9)||a.stuck>1.3){a.goal=null,a.plan=.2,a.stuck=0;return}ot.rt=(ot.rt||0)-w,ot.rt<=0&&(ot.rt=.45,ot.w=S(r.x,r.z,ot.x,ot.z)?null:I(ot.x,ot.z));let Tt=ot.w?ot.w[0]:ot.x,F=ot.w?ot.w[1]:ot.z;if(ot.w&&Math.hypot(Tt-r.x,F-r.z)<1&&(ot.rt=0),b=Math.atan2(Tt-r.x,F-r.z),a.steerT-=w,a.steerT<0){a.steerT=.12;let Q=1e9,H=0;for(let et of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9]){let nt=b+et,mt=Math.sin(nt),pt=Math.cos(nt),vt=Math.abs(et)*.55+Math.abs(et-a.steer)*.25;rt>1.7&&(vt+=v(r.x+mt*1.5,r.z+pt*1.5,nt)*4),rt>3.4&&(vt+=v(r.x+mt*3.1,r.z+pt*3.1,nt)*2);let U=r.x+mt*2-i.x,Vt=r.z+pt*2-i.z,Ot=Math.hypot(U,Vt);Ot<2.7&&rt>1.5&&(vt+=(2.7-Ot)*1.5),M(r.x+mt*2,r.z+pt*2)&&rt>2&&(vt+=.7),vt<Q&&(Q=vt,H=et)}a.steer=H}b+=a.steer,C=ot.follow?$t(Math.max(rt*1.25,Math.abs(s.speed)*(rt>2.2?1.12:.9)),2.6,21):Math.min(ot.run?a.flee>0?13.5:11:5.2,1.8+rt*2.4)}if(b!=null){let ot=Zs(b-a.yaw),rt=C>9?5.5:6.5;a.vyaw=He(a.vyaw,$t(ot*7,-rt,rt),13,w),a.yaw+=a.vyaw*w,C*=Bt(.22,1,Ct(-.2,.75,Math.cos(ot)))}else a.vyaw=He(a.vyaw,0,12,w);a.speed=He(a.speed,C,C>a.speed?5:9,w),Math.abs(a.speed)<.03&&(a.speed=0);let tt=r.x,ft=r.z;if(r.x+=Math.sin(a.yaw)*a.speed*w,r.z+=Math.cos(a.yaw)*a.speed*w,!t.W().fixed){if(t.push(r,a.yaw),s.jumpY<1.5)for(let ot=0;ot<2;ot++)for(let rt of[1.05,-1.05])for(let Tt of[1.05,-1.05]){let F=r.x+Math.sin(a.yaw)*rt-i.x-Math.sin(s.yaw)*Tt,Q=r.z+Math.cos(a.yaw)*rt-i.z-Math.cos(s.yaw)*Tt,H=Math.hypot(F,Q);if(H<2.15&&H>1e-4){let et=Math.min(2.15-H,14*w);r.x+=F/H*et,r.z+=Q/H*et}}t.push(r,a.yaw)}if(a.act&&a.act.n==="bow"&&$<6.6&&!t.W().fixed&&Math.abs(Zs(Math.atan2(i.x-r.x,i.z-r.z)-a.yaw))<1.2&&(r.x-=Math.sin(a.yaw)*7*w,r.z-=Math.cos(a.yaw)*7*w,t.push(r,a.yaw)),a.goal&&a.speed>1){let ot=Math.hypot(r.x-tt,r.z-ft);a.stuck=ot<a.speed*w*.3?a.stuck+w:Math.max(0,a.stuck-w)}if(a.lost=$>15&&a.flee<=0?(a.lost||0)+w:0,($>34||a.lost>9)&&!t.W().fixed){a.lost=0;let ot=D(9,12);ot&&Math.abs(Zs(Math.atan2(ot[0]-i.x,ot[1]-i.z)-t.viewYaw()))<1.4&&yt(...ot)}}function yt(w,L,b){r.x=w,r.z=L,a.ground=r.y=t.ground(w,L),a.yaw=b??Math.atan2(i.x-w,i.z-L),a.speed=0,a.goal=a.act=a.echo=null,a.hold=a.flee=0,a.jy=0,p.copy(r),f.set(0,0,0)}function Pt(){let w=t.W();if(a.rest="sit",a.restT=_n(2.5,4),a.plan=1,w.fixed)yt(w.pal.x,w.pal.z);else{let L=s.yaw,b=[.62,-.62,.95,-.95,.3,-.3,1.4,-1.4].map(C=>{let $=t.viewYaw()+Math.PI+C;return[i.x+Math.sin($)*4.6,i.z+Math.cos($)*4.6]}).find(C=>P(...C)&&S(i.x,i.z,...C))||D(4,8)||[i.x+4,i.z];yt(...b,L)}n.snap(Qe.sit)}function R(w){let L=n.off,b=(U,Vt)=>{L[U]=(L[U]||0)+Vt};for(let U in L)L[U]=0;let C=a.act,$=a.speed/1.05,tt=$t(Math.abs($)/2.2),ft=Ct(8,15,$),ot=a.rest?Qe[a.rest]:ds,rt=a.rest?5:9,Tt=Bt(1.15+Math.min(Math.abs($),8)*.13,3.35,ft),F=Bt(.62,.42,ft);if(a.gait=(a.gait+Tt*w*(tt>0?1:0))%1,tt>0){let U=Math.min(2.25,Math.abs($)*F/Tt);for(let Nt in m0){let dt=(a.gait+Bt(m0[Nt],E_[Nt],Ct(4,9,$)))%1,At,Lt=0,kt;if(dt<F)At=.5-dt/F,kt=Bt(-.05,.35*(Nt[0]==="H"?1.2:1),Ct(.55,1,dt/F));else{let N=(dt-F)/(1-F);At=-.5+N*N*(3-2*N),Lt=Math.sin(Math.PI*Math.pow(N,.8))*Bt(.42,.85,ft),kt=Bt(.9,-.15,N)}b(Nt+"z",At*U*tt+(Nt[0]==="F"?.12*ft:0)),b(Nt+"y",Lt*tt),b(Nt+"a",kt*tt)}let Vt=a.gait*Ho*2;b("y",(Math.sin(Vt)*Bt(.045,.12,ft)-.1*ft)*tt),b("pitch",Math.sin(Vt*(ft>.5?.5:1)+1)*Bt(.015,.055,ft)*tt),b("roll",Math.sin(a.gait*Ho)*.035*tt*(1-ft)),b("spineYaw",Math.sin(a.gait*Ho)*.05*tt+$t(a.vyaw*.06,-.3,.3)),b("neck",Bt(.12,.28,ft)*tt+Math.sin(Vt+1)*.03*tt),b("head",-.16*ft*tt),b("ear",(Math.sin(Vt+2)*.22+.12)*ft),b("jaw",.32*ft),b("tongue",.55*ft);let Ot=Math.floor(a.gait*4);if(Ot!==h){h=Ot;let Nt=m(Bt(.35,.6,ft));Nt>.05&&e.step(Nt)}}a.happy=He(a.happy,.4,.12,w);let Q=a.rest==="sleep",H=Q?0:a.happy+ft*.4,et=Bt(8,16,$t(a.happy));if(b("tail",.25*a.happy),b("tailYaw",Math.sin(c*et)*H*.75),a.happy>.7&&b("spineYaw",Math.sin(c*et)*.035*a.happy),a.pant=He(a.pant,!C&&!Q&&(a.rest==="sit"||a.happy>.75)?1:0,3,w),a.pant>.05){let U=Math.sin(c*14);b("jaw",(.55+.06*U)*a.pant),b("tongue",(.58+.05*U)*a.pant),b("chest",.008*U*a.pant)}if(g.multiplyScalar(Math.exp(-7*w)),a.jy=0,C){C.t+=w;let U=C.t,Vt=T_[C.n],Ot=Ct(0,.18,U)*(1-Ct(Vt-.2,Vt,U)),Nt=(dt,At)=>{let Lt=Math.floor(U*dt);Lt!==C.k&&(C.k=Lt,m(1)>.3&&At())};if(C.n==="shake"){let dt=Math.sin(U*44),At=Math.sin(U*44-1.1),Lt=Ot*(1-U/Vt*.4);b("roll",At*.2*Lt),b("headRoll",dt*.62*Lt),b("neckYaw",Math.sin(U*44-.4)*.16*Lt),b("ear",Math.abs(dt)*1.1*Lt),b("spineYaw",At*.1*Lt),b("tailYaw",At*.8*Lt),b("lid",.8*Ot),g.set(Math.cos(a.yaw)*dt,.18,-Math.sin(a.yaw)*dt).multiplyScalar(.75*Lt)}else if(C.n==="lick"){let dt=U%1/1;b("jaw",.28*Math.sin(dt*Math.PI)*Ot),b("lick",Math.sin(dt*Math.PI)**1.5*Ot),b("tongue",.5*Math.sin(dt*Math.PI)*Ot),b("head",-.06*Ot)}else if(C.n==="wash"){ot=Qe.wash,rt=7;let dt=Math.sin(U*11);b("FRy",dt*.2),b("FRz",Math.cos(U*11)*.1),b("head",.16*dt),b("headRoll",.08*dt),b("lid",.75*Ot),b("lick",Math.max(0,Math.sin(U*5.5))*.5),b("jaw",.1)}else if(C.n==="roll"){if(ot=U<.45?Qe.lie:U<Vt-.5?Qe.belly:Qe.lie,rt=U<.45?9:7,ot===Qe.belly){let dt=Math.sin((U-.9)*7);b("roll",dt*.42),b("spineYaw",Math.cos((U-.9)*7)*.24);for(let[At,Lt]of[["FL",0],["FR",2],["HL",1],["HR",3]])b(At+"y",Math.sin(U*8+Lt)*.22),b(At+"z",Math.cos(U*7+Lt)*.2);b("ear",-.4)}a.happy=1}else if(C.n==="dig"){ot=Qe.dig;let dt=U*17;b("FLz",.75+.55*Math.sin(dt)),b("FLy",Math.max(0,Math.cos(dt))*.5),b("FRz",.75-.55*Math.sin(dt)),b("FRy",Math.max(0,-Math.cos(dt))*.5),b("chest",.03*Math.sin(dt)),b("roll",.03*Math.cos(dt)),Nt(5.4,()=>e.scratch())}else if(C.n==="sniff")ot=Qe.eat,rt=6,b("neck",-.36+.05*Math.sin(U*13)),b("head",.05*Math.sin(U*17)),b("headYaw",.2*Math.sin(U*2.6));else if(C.n==="drink"){if(ot=Qe.eat,rt=8,U>.45){let dt=Math.max(0,Math.sin(U*20));b("jaw",.16+.1*dt),b("tongue",.1+.32*dt),b("head",.05*dt),Nt(3.2,()=>e.lap())}}else if(C.n==="greet"||C.n==="kiss")Xf(b,C.n,U,Ot,-1),a.happy=1,Math.abs(d()-$s)>1.6&&(C.t=Vt+1);else if(C.n==="bow"){ot=Qe.play,rt=9,b("tailYaw",Math.sin(c*17)*.5),b("y",Math.abs(Math.sin(U*7))*.06),a.happy=1;let dt=a.bk&&(c-l-a.bk[0][0])/(a.bk[0][1]-a.bk[0][0]);if(dt>0&&dt<1){let At=Math.sin(Math.PI*Math.pow(dt,.8));b("jaw",At*.7),b("neck",-.16*At),b("ear",.5*At)}}else if(C.n==="hop"){let dt=$t((U-.14)/.5);U<.14?b("y",-.45*Ct(0,.12,U)):dt<1?(ot=Qe.jump,rt=16,a.jy=2.1*4*dt*(1-dt),b("ear",(dt-.5)*1.2)):b("y",-.3*(1-Ct(.64,.75,U))),a.happy=1}if(U>Vt){if(a.act=null,C.n==="drink")E("lick");else if(C.n==="greet"&&Math.random()<.6)E("bow");else if(C.n==="bow"&&a.flee<=0&&!t.W().fixed&&Math.random()<.6){let dt=D(5,8);dt&&y(...dt,{run:!0})}}}if(Q&&(b("y",Math.sin(c*1.6)*.02),b("chest",Math.sin(c*1.6)*.03)),a.pet>0){a.pet-=w;let U=Ct(0,.3,a.pet);b("lid",.75*U),b("headRoll",.13*Math.sin(c*3)*U),b("head",-.08*U),a.happy=1}if(o.t-=w,o.t<0){o.t=_n(1.4,3.8);let U=Math.random();o.mode=U<.55?"sugar":U<.75?"cam":"rand",o.rx=_n(-.7,.7),o.ry=_n(-.15,.15),o.roll=Math.random()<.3?Math.random()<.5?-.26:.26:0}let nt=0,mt=0;if(!C&&!Q&&a.pet<=0&&tt<.5){if(o.mode==="rand")nt=o.rx,mt=o.ry;else{let U=n.world("head",Ir()),Vt=o.mode==="cam"?t.cam.position:t.head(),Ot=Vt.x-U.x,Nt=Vt.z-U.z,dt=Zs(Math.atan2(Ot,Nt)-a.yaw);Math.abs(dt)<2&&(nt=$t(dt,-1.05,1.05),mt=-$t(Math.atan2(Vt.y-U.y,Math.hypot(Ot,Nt)),-.5,.6)*.8)}b("headRoll",o.roll*(1-tt))}o.r=He(o.r,L.headRoll||0,C?40:6,w),L.headRoll=o.r,o.x=He(o.x,nt,5,w),o.y=He(o.y,mt,5,w),a.ground=He(a.ground,t.ground(r.x,r.z),14,w),r.y=a.ground,n.root.position.set(r.x,r.y+a.jy,r.z),n.root.rotation.y=a.yaw,n.to(ot,rt,w),n.solve(c,w,o);let pt=Ir().subVectors(n.root.position,p).divideScalar(Math.max(w,.004));p.copy(n.root.position),pt.length()>60&&pt.set(0,0,0),f.lerp(pt,1-Math.exp(-9*w));let vt=n.furMat.uniforms;vt.uSway.value.set(-f.x*.022+Math.sin(c*1.2+2)*.012,-f.y*.02,-f.z*.022).add(g),vt.uPet.value.w=He(vt.uPet.value.w,a.pet>.3?1:0,10,w)}function k(w){if(c+=w,a.echo&&(a.echo.t-=w)<0){let L=a.echo.n;a.echo=null,a.goal=null;let b=Zs(Math.atan2(i.x-r.x,i.z-r.z)-a.yaw);L==="sit"||L==="lie"||L==="sleep"?(a.act=null,a.rest=L,a.restT=_n(4,7)):(a.rest=null,E(L),Math.abs(b)>.5&&(a.turn=.5))}if(a.hold>0&&(a.hold-=w,a.turn=.1,a.act&&(a.hold=0)),a.turn>0&&(a.turn-=w,a.yaw+=Zs(Math.atan2(i.x-r.x,i.z-r.z)-a.yaw)*Math.min(1,w*8)),a.flee>0&&!a.act){a.flee-=w,a.fleeT-=w;let L=d();L<3.6&&a.flee<27?(a.flee=0,a.goal=null,a.hist=[],E("roll"),t.caught()):a.flee<=0?(a.goal=null,a.plan=.2,t.away()):L>13?(a.goal=null,a.turn=.1):(!a.goal||L<6&&a.fleeT<0)&&(a.fleeT=.9,j())}if(a.rest&&(a.restT-=w,a.restT<0&&!(a.rest==="sleep"&&s.rest==="sleep")&&(a.rest=null,a.plan=_n(.2,.8))),!a.goal&&!a.act&&!a.rest&&a.pet<=0&&a.hold<=0&&a.flee<=0&&(a.plan-=w,a.plan<0&&(t.playing()?it():Z())),!t.W().fixed&&t.playing()&&!a.goal&&a.pet<=0&&a.hold<=0&&a.flee<=0&&!(a.act&&ko[a.act.n])&&d()<11&&M(r.x,r.z)){if(a.way=(a.way||0)+w,a.way>.7){a.way=0;let L=D(4,6.5);L&&y(...L,{run:!0})}}else a.way=0;Dt(w),(a.goal||a.speed>1)&&(a.rest=null),R(w)}return{D:n,pos:r,b:a,enter:Pt,place:yt,update:k,act:E,clear:()=>S(i.x,i.z,r.x,r.z),visit:z,hold:V,chase:B,react:st,pet(){a.pet=1.4,a.goal=null,a.rest==="sleep"&&(a.rest="lie")}}}var Ho,Ir,Zs,_n,m0,E_,T_,ko,$s,x0=Zn(()=>{hs();Wf();Ps();Ho=Math.PI*2,Ir=(n=0,t=0,e=0)=>new X(n,t,e),Zs=n=>Math.atan2(Math.sin(n),Math.cos(n)),_n=(n,t)=>n+Math.random()*(t-n),m0={HL:0,FL:.25,HR:.5,FR:.75},E_={HL:0,FL:.5,HR:.5,FR:1},T_={shake:1.35,lick:2,wash:3.2,roll:3.6,dig:2.4,drink:2.8,sniff:1.9,bow:2.2,hop:.75,greet:2.6,kiss:3.2},ko={greet:2.6,kiss:3.2},$s=5.15});function Ii(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Go.copy(t),Go[i]=0,Go.normalize();let c=.5*a/(a+o),h=1-Go.angleTo(n)/l;return Math.sign(Go[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Go,Is,qf=Zn(()=>{hs();Go=new X;Is=class n extends Bn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new X,c=new X,h=new X(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new X,d=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=Ii(_,c,"z","y",r,i),f[v+1]=1-Ii(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Ii(_,c,"z","y",r,i),f[v+1]=1-Ii(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Ii(_,c,"x","z",r,t),f[v+1]=Ii(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-Ii(_,c,"x","z",r,t),f[v+1]=1-Ii(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-Ii(_,c,"x","y",r,t),f[v+1]=1-Ii(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Ii(_,c,"x","y",r,t),f[v+1]=1-Ii(_,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}}});function y0(n){let t=[],e={col:t,gifts:[],items:[]},i=(F,Q,H,et,nt,mt={})=>{let pt=new Qt(F,Q);return pt.position.set(H,et,nt),pt.castShadow=mt.cast!==!1,pt.receiveShadow=!0,mt.ry&&(pt.rotation.y=mt.ry),(mt.p||n).add(pt),pt},s=(F,Q,H,et,nt,mt,pt,vt={})=>i(vt.r?new Is(F,Q,H,4,vt.r):new Bn(F,Q,H),et,nt,mt,pt,vt),r=xi(128,128,F=>{let Q=F.createRadialGradient(64,64,6,64,64,64);Q.addColorStop(0,"rgba(0,0,0,.62)"),Q.addColorStop(.55,"rgba(0,0,0,.32)"),Q.addColorStop(1,"rgba(0,0,0,0)"),F.fillStyle=Q,F.fillRect(0,0,128,128)}),a=(F,Q,H,et,nt=.7,mt=.02)=>{let pt=new Qt(new Ye(H,et),new ii({map:r,transparent:!0,opacity:nt,depthWrite:!1,color:1707270}));return pt.rotation.x=-Math.PI/2,pt.position.set(F,mt,Q),pt.renderOrder=1,n.add(pt),pt};e.blob=a;let o=(F,Q,H,et,nt)=>{let pt=Q/4,vt=5;for(let U=0;U<4;U++)for(let Vt=0;Vt<4;Vt++)for(let Ot=0;Ot<vt;Ot++){F.save(),F.translate(U*pt+pt/2,Vt*pt+pt/2),U+Vt&1&&F.rotate(Math.PI/2);let Nt=-pt/2+Ot*pt/vt,dt=et(),At=nt?70+et()*25:0;F.fillStyle=nt?`rgb(${At+70},${At+70},${At+70})`:`hsl(${26+dt*6},${56+et()*12}%,${40+et()*13}%)`,F.fillRect(-pt/2,Nt,pt,pt/vt),F.globalAlpha=nt?.25:.16;for(let Lt=0;Lt<26;Lt++){F.strokeStyle=et()<.6?"#4a2408":"#ffd79a",F.lineWidth=.6+et()*1.6,F.beginPath();let kt=Nt+et()*pt/vt,N=(et()-.5)*7;F.moveTo(-pt/2,kt),F.bezierCurveTo(-pt/6,kt+N,pt/6,kt-N,pt/2,kt+(et()-.5)*4),F.save(),F.stroke(),F.restore()}F.globalAlpha=1,F.fillStyle=nt?"#ddd":"rgba(50,22,6,.75)",F.fillRect(-pt/2,Nt,pt,1.6),F.fillRect(-pt/2,-pt/2,1.6,pt),F.restore()}},l=xi(1024,1024,(F,Q,H,et)=>o(F,Q,H,et,!1),[5.2,4]),c=Yf(xi(512,512,(F,Q,H,et)=>o(F,Q,H,et,!0),[5.2,4])),h=i(new Ye(ps.x*2,ps.z*2),Ze({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=xi(512,512,(F,Q,H,et)=>{F.fillStyle="#e6dbc9",F.fillRect(0,0,Q,H);for(let nt=0;nt<9e3;nt++)F.fillStyle=`rgba(${et()<.5?"255,250,240":"150,130,105"},.05)`,F.fillRect(et()*Q,et()*H,3,3)},[6,3]),p=Ze({map:u,roughness:.95}),f=Ze({color:16052198,roughness:.55}),g=26,_=(F,Q,H,et)=>{let nt=i(new Ye(F,g),p,Q,g/2,H,{cast:!1});nt.rotation.y=et;let mt=new Re;mt.position.set(Q,0,H),mt.rotation.y=et,n.add(mt),s(F,1.5,.35,f,0,.75,.17,{p:mt,cast:!1}),s(F,.35,.25,f,0,8.6,.12,{p:mt,cast:!1});for(let pt=0;pt<F/5-1;pt++){let vt=-F/2+5*(pt+.5)+F%5/2;s(3.9,.12,.12,f,vt,7.6,.06,{p:mt,cast:!1}),s(3.9,.12,.12,f,vt,2.4,.06,{p:mt,cast:!1}),s(.12,5.2,.12,f,vt-1.95,5,.06,{p:mt,cast:!1}),s(.12,5.2,.12,f,vt+1.95,5,.06,{p:mt,cast:!1})}return mt},d=[_(52,0,-20,0)],m=[_(40,26,0,-Math.PI/2)],v=[_(40,-26,0,Math.PI/2)],P=[_(52,0,20,Math.PI)];e.cut=F=>{let Q=(H,et)=>H.forEach(nt=>nt.visible=et);Q(d,F.z>-19.9),Q(P,F.z<19.9),Q(m,F.x<25.8),Q(v,F.x>-25.8)};let S=i(new Ye(52,40),Ze({color:16183784,roughness:1}),0,g,0,{cast:!1});S.rotation.x=Math.PI/2;let I=xi(512,512,(F,Q,H,et)=>{let nt=F.createLinearGradient(0,0,0,H);nt.addColorStop(0,"#bfe3f7"),nt.addColorStop(.5,"#f3f8f2"),nt.addColorStop(.62,"#b9d3a0"),nt.addColorStop(1,"#6f9a5a"),F.fillStyle=nt,F.fillRect(0,0,Q,H);for(let vt=0;vt<130;vt++)F.fillStyle=`hsla(${80+et()*40},${22+et()*20}%,${45+et()*35}%,.55)`,F.beginPath(),F.arc(et()*Q,H*(.52+.5*et()),12+et()*34,0,7),F.fill();for(let vt=0;vt<26;vt++)F.fillStyle="rgba(255,255,230,.35)",F.beginPath(),F.arc(et()*Q,H*(.35+.5*et()),5+et()*14,0,7),F.fill();let mt=document.createElement("canvas");mt.width=mt.height=22;let pt=mt.getContext("2d");pt.imageSmoothingQuality="high",pt.drawImage(F.canvas,0,0,22,22),F.imageSmoothingEnabled=!0,F.imageSmoothingQuality="high",F.drawImage(mt,0,0,Q,H)}),E=new Re;E.position.set(25.9,14,2),E.rotation.y=-Math.PI/2,n.add(E),m.push(E),i(new Ye(17,14),new ii({map:I,color:new ae(1.7,1.65,1.55)}),0,0,.02,{p:E,cast:!1});for(let[F,Q,H,et]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(H,et,.6,f,F,Q,.2,{p:E,cast:!1});let x=Ze({color:15326411,roughness:1,side:De});for(let F of[-1,1]){let Q=new Ye(5.6,21,60,1),H=Q.attributes.position;for(let et=0;et<H.count;et++)H.setZ(et,.9+.38*Math.sin(H.getX(et)*6.2)+.15*Math.sin(H.getX(et)*13));Q.computeVertexNormals(),i(Q,x,F*10.6,-2.8,.1,{p:E,cast:!1})}let y=i(new Ue(.16,.16,29,10),Ze({color:9071173,roughness:.5}),0,8.1,1,{p:E});y.rotation.z=Math.PI/2;let D=xi(512,512,(F,Q,H,et)=>{let nt=F.createRadialGradient(Q*.45,H*.35,20,Q/2,H/2,Q*.75);nt.addColorStop(0,"#7fcfc8"),nt.addColorStop(1,"#43aaa3"),F.fillStyle=nt,F.fillRect(0,0,Q,H)});{let F=[],Q=[],H=[];for(let vt=0;vt<=40;vt++){let U=vt/40,Vt=Math.min(1,Math.max(0,(U-.3)/.3))*Math.PI/2,Ot=4,Nt,dt;U<.3?(Nt=.03,dt=Bt(4.4,-3,U/.3)):U<.6?(Nt=.03+Ot*(1-Math.cos(Vt)),dt=-3-Ot*Math.sin(Vt)):(Nt=.03+Ot+(U-.6)/.4*13,dt=-7);for(let At of[-1,1])F.push(At*8.6,Nt,dt),Q.push(At*.5+.5,U);if(vt<40){let At=vt*2;H.push(At,At+1,At+2,At+2,At+1,At+3)}}let mt=new ze;mt.setAttribute("position",new ye(F,3)),mt.setAttribute("uv",new ye(Q,2)),mt.setIndex(H),mt.computeVertexNormals();let pt=i(mt,Ze({map:D,roughness:.95,side:De}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},d.push(pt)}let M=(F,Q)=>[xi(512,512,(H,et,nt,mt)=>{H.fillStyle=F,H.fillRect(0,0,et,nt);for(let pt=0;pt<32;pt++)for(let vt=0;vt<32;vt++){let U=vt*16+(pt&1?8:0),Vt=pt*16+8,Ot=H.createRadialGradient(U,Vt,1,U,Vt,10);Ot.addColorStop(0,Q),Ot.addColorStop(1,"rgba(0,0,0,.10)"),H.fillStyle=Ot,H.beginPath(),H.arc(U,Vt,10,0,7),H.fill()}for(let pt=0;pt<16e3;pt++){H.strokeStyle=mt()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",H.beginPath();let vt=mt()*et,U=mt()*nt;H.moveTo(vt,U),H.lineTo(vt+mt()*6-3,U+mt()*6-3),H.stroke()}},[3,2]),Yf(xi(256,256,(H,et,nt)=>{H.fillStyle="#000",H.fillRect(0,0,et,nt);for(let mt=0;mt<16;mt++)for(let pt=0;pt<17;pt++){let vt=pt*16+(mt&1?8:0),U=mt*16+8,Vt=H.createRadialGradient(vt,U,1,vt,U,9);Vt.addColorStop(0,"#fff"),Vt.addColorStop(1,"#000"),H.fillStyle=Vt,H.beginPath(),H.arc(vt,U,9,0,7),H.fill()}},[6,4]))],z=(F,Q)=>{let H=et=>(nt,mt,pt,vt)=>{nt.fillStyle=et?"#333":F,nt.fillRect(0,0,mt,pt),nt.lineCap="round";for(let U=0;U<15e3;U++){let Vt=vt()*mt,Ot=vt()*pt,Nt=Math.sin(Vt*.02)*1.2+Math.cos(Ot*.023)*1.4+(vt()-.5)*1.6,dt=7+vt()*12,At=vt();nt.globalAlpha=.55,nt.strokeStyle=et?`rgb(${60+At*195|0},${60+At*195|0},${60+At*195|0})`:At<.45?"rgba(70,20,32,.55)":At<.8?F:Q,nt.lineWidth=1.4+vt()*1.6;for(let Lt of[-mt,0,mt])for(let kt of[-pt,0,pt])Vt+Lt<-20||Vt+Lt>mt+20||Ot+kt<-20||Ot+kt>pt+20||(nt.beginPath(),nt.moveTo(Vt+Lt,Ot+kt),nt.quadraticCurveTo(Vt+Lt+Math.cos(Nt)*dt*.6,Ot+kt+Math.sin(Nt)*dt*.6,Vt+Lt+Math.cos(Nt+.5)*dt,Ot+kt+Math.sin(Nt+.5)*dt),nt.stroke())}nt.globalAlpha=1};return[xi(512,512,H(!1),[3,2]),Yf(xi(512,512,H(!0),[3,2]))]},V=(F,Q,H,et,nt,mt=0,pt=!1)=>{let[vt,U]=(pt?z:M)(...nt),Vt=s(F,.16,Q,Ze({map:vt,bumpMap:U,bumpScale:pt?1.2:2,roughness:1,envMapIntensity:.4}),H,.08,et,{r:.07,ry:mt});return a(H,et,F*1.12,Q*1.14,.5,.015),Vt};V(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,V(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let B=Ze({color:3127728,roughness:.45,envMapIntensity:.7}),j=new Tn({color:14277858,roughness:.36,sheen:.25,sheenColor:new ae(1,1,1),side:De,envMapIntensity:1});e.satin=j;let K=(F,Q,H,et,nt,mt=0,pt=!0)=>{let vt=new Re;vt.position.set(F,mt,Q),vt.rotation.y=nt,n.add(vt);let U={p:vt};s(H,et,H,B,0,et/2,0,{...U,r:.04});let Vt=H*.17;s(H+.02,et+.005,Vt,j,0,et/2,0,U),s(Vt,et+.005,H+.02,j,0,et/2,0,U);let Ot=new Re;Ot.position.y=et,vt.add(Ot);let Nt=Math.min(.5,et*.26);s(H+.1,Nt,H+.1,B,0,-Nt/2+.03,0,{p:Ot,r:.04}),s(H+.125,Nt+.01,Vt,j,0,-Nt/2+.032,0,{p:Ot}),s(Vt,Nt+.01,H+.125,j,0,-Nt/2+.032,0,{p:Ot});let dt=Eh(H*.4,j,6,3);dt.position.y=.05,Ot.add(dt);let At=Eh(H*.34,j,6,3);At.rotation.x=Math.PI/2,At.position.set(0,et*.45,H/2+.03),vt.add(At),mt<.3&&a(F,Q,H*1.7,H*1.7,.75,e.matY+.01);let Lt={g:vt,lid:Ot,x:F,z:Q,s:H,h:et,r:H*.68,open:!1,t:0,base:mt};return mt<.3&&t.push({x:F,z:Q,r:H*.66,h:et+mt+.6}),pt&&e.gifts.push(Lt),Lt};K(-10.4,-13.2,3.3,3,-.28,.16),K(-10.6,-13.4,2,2,.2,3.16,!1),K(-17.6,-11.4,2.1,1.9,.32,.16),K(-18,-15,2.8,3.4,.5,.16),K(8.6,-15.6,2.2,1.8,.6,0);let st=xi(1024,512,(F,Q,H,et)=>{F.fillStyle="#d9ae78",F.fillRect(0,0,Q,H);for(let pt=0;pt<500;pt++)F.fillStyle="rgba(245,222,180,.13)",F.beginPath(),F.arc(et()*Q,et()*H,30*et(),0,7),F.fill();let nt=[],mt=0;for(;mt++<9e3&&nt.length<430;){let pt=[et()*Q,et()*H,11+et()*7];nt.every(vt=>Math.hypot(pt[0]-vt[0],pt[1]-vt[1])>pt[2]+vt[2]+5)&&nt.push(pt)}for(let[pt,vt,U]of nt){F.fillStyle="#a8692f",F.beginPath(),F.ellipse(pt,vt,U*.75,U*.62,et()*3,0,7),F.fill(),F.strokeStyle="#22140c",F.lineWidth=5.5,F.lineCap="round";let Vt=et()*7;for(let Ot=0;Ot<3;Ot++){let Nt=1+et()*.7;F.beginPath(),F.arc(pt+et()*2,vt+et()*2,U*.88,Vt,Vt+Nt),F.stroke(),Vt+=Nt+.5+et()*.4}}},[3,1]),Z=16,ht=-11.5,it=new Re;it.position.set(Z,0,ht),n.add(it);let gt=Ze({map:st,roughness:.85}),Dt=new Xs(3.3,1.05,22,64);{let F=Dt.attributes.position;for(let Q=0;Q<F.count;Q++){let H=F.getX(Q),et=F.getY(Q),nt=Math.atan2(et,H),mt=1-.42*Math.exp(-((((nt+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),pt=1+.03*Math.sin(nt*9);F.setZ(Q,F.getZ(Q)*.95*pt*(F.getZ(Q)>0?mt:1))}Dt.computeVertexNormals()}let yt=i(Dt,gt,0,.82,0,{p:it});yt.rotation.x=-Math.PI/2;let Pt=i(new nn(3.1,40,16),Ze({color:13482136,roughness:1}),0,.32,0,{p:it});Pt.scale.y=.16,a(Z,ht,12,12,.85),e.bed={x:Z,z:ht,r:4.2,in:2.2};let R=xi(256,256,(F,Q,H,et)=>{F.fillStyle="#8f9aa3",F.fillRect(0,0,Q,H);for(let nt=0;nt<Q;nt+=3)for(let mt=0;mt<H;mt+=3)F.fillStyle=`rgba(${et()<.5?"255,255,255":"30,35,45"},${et()*.16})`,F.fillRect(nt,mt,3,2)},[4,2]),k=Ze({map:R,roughness:1,envMapIntensity:.4}),w=new Re;w.position.set(1,0,-16.4),n.add(w),d.push(w),s(15,2.2,6,k,0,1.9,0,{p:w,r:.4}),s(15,5,1.9,k,0,4.6,-2.2,{p:w,r:.7});for(let F of[-1,1])s(1.9,3.9,6.2,k,F*7.4,2.7,0,{p:w,r:.7}),s(6.3,1.5,4.9,k,F*3.2,3.5,.5,{p:w,r:.55});s(3,3,1.1,Ze({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:w,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,gt,4.4,5.2,-.6,{p:w,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let C=Ze({color:11104575,roughness:.6}),$=new Re;$.position.set(-24.3,0,6),$.rotation.y=Math.PI/2,n.add($),v.push($);for(let F of[.3,4,7.7,11.4])s(11,.35,3,C,0,F,0,{p:$});for(let F of[-5.4,5.4])s(.35,11.4,3,C,F,5.7,0,{p:$});{let F=hi(4),Q=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let H of[.5,4.2,7.9]){let et=-5;for(;et<3.3;)if(F()<.7){let nt=.35+F()*.45,mt=2+F()*1;s(nt,mt,2,Ze({color:Q[F()*7|0],roughness:.8}),et+nt/2,H+mt/2,.1,{p:$}),et+=nt+.04}else s(1.6,1.5,1.6,Ze({color:Q[F()*7|0],roughness:.7}),et+1.6/2+.2,H+.75,0,{p:$,r:.12}),et+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let F=new Re;F.position.set(-22,0,16.2),n.add(F),i(new Ue(1.7,1.3,2.8,28),Ze({color:15789026,roughness:.5}),0,1.4,0,{p:F}),i(new Ue(1.55,1.55,.1,24),Ze({color:3811870,roughness:1}),0,2.72,0,{p:F});let Q=Ze({color:4158272,roughness:.5,side:De}),H=hi(9);for(let et=0;et<26;et++){let nt=new Ye(1.5,7+H()*4,4,12),mt=nt.attributes.position,pt=nt.parameters.height,vt=.5+H()*1.1;for(let Vt=0;Vt<mt.count;Vt++){let Ot=mt.getY(Vt)/pt+.5,Nt=mt.getX(Vt);mt.setXYZ(Vt,Nt*Math.sin(Math.PI*Math.min(1,Ot*.93+.05))**.7,Ot*pt*Math.cos(vt*Ot*.8),Ot*Ot*pt*.5*vt+Math.abs(Nt)*.25)}nt.computeVertexNormals();let U=i(nt,Q,0,2.6,0,{p:F});U.rotation.y=et*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let tt=(F,Q,H,et)=>{let nt=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(pt=>new zt(...pt)),mt=i(new yr(nt,48),new Tn({color:H,roughness:.25,clearcoat:.8,side:De}),F,.05,Q);return a(F,Q,4.6,4.6,.9),t.push({x:F,z:Q,r:1.05,h:1}),mt};tt(20.6,7.2,15311022),tt(20.6,11.4,6277055);let ft=i(new qi(1.24,40),new Tn({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});ft.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:ft,level:1},e.food={x:20.6,z:7.2,level:.55},V(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let ot=new oi(new nn(.13,7,5),Ze({color:10116910,roughness:.9}),260);ot.castShadow=ot.receiveShadow=!0,ot.frustumCulled=!1,n.add(ot),e.kib=ot,e.frames=[-5.5,1,7.5].map((F,Q)=>{d.push(s(5,6,.3,Q===1?Ze({color:5753795,roughness:.5}):f,F,14.5,-19.8,{cast:!1}));let H=i(new Ye(4.2,5.2),new ii({color:16777215}),F,14.5,-19.62,{cast:!1});return d.push(H),H});let rt=(F,Q,H,et,nt,mt={})=>{Q.traverse(vt=>{vt.isMesh&&(vt.castShadow=vt.receiveShadow=!0)}),Q.position.set(H,mt.y0??nt,et),n.add(Q);let pt={name:F,o:Q,x:H,z:et,y:mt.y0??nt,r:nt,vx:0,vz:0,vy:0,held:!1,sh:a(H,et,nt*3.2,nt*3.2,.75,.17),...mt};return e.items.push(pt),pt},Tt=xi(256,128,(F,Q,H)=>{F.fillStyle="#d9e24a",F.fillRect(0,0,Q,H);let et=hi(2);for(let nt=0;nt<9e3;nt++){F.strokeStyle=`rgba(${et()<.5?"255,255,190":"120,130,20"},.3)`,F.beginPath();let mt=et()*Q,pt=et()*H;F.moveTo(mt,pt),F.lineTo(mt+et()*4-2,pt+et()*4-2),F.stroke()}F.strokeStyle="#fbfbf2",F.lineWidth=5,F.beginPath();for(let nt=0;nt<=Q;nt++)F.lineTo(nt,H/2+Math.sin(nt/Q*Math.PI*4)*30);F.stroke()});rt("\u6CE2\u6CE2",new Qt(new nn(.55,32,22),Ze({map:Tt,roughness:1})),4,6,.55,{roll:!0});{let F=new Re,Q=Ze({color:15040402,roughness:.75}),H=new Ki;H.moveTo(0,-1.25),H.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),H.bezierCurveTo(.66,.7,.5,1.3,0,1.3),H.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),H.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let et=new Qt(new uo(H,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),Q);et.rotation.x=-Math.PI/2,F.add(et);let nt=new Qt(new Xs(.52,.11,10,26,Math.PI),Ze({color:16117486,roughness:.7}));nt.scale.set(1,.9,2.6),nt.position.set(0,.12,-.35),F.add(nt),F.rotation.y=.7,rt("\u62D6\u978B",F,-8,11,.5,{y0:.08})}{let F=new Re,Q=Ze({color:15787212,roughness:.7}),H=new Qt(new Xi(.17,1.1,8,16),Q);H.rotation.z=Math.PI/2,F.add(H);for(let et of[-.65,.65])for(let nt of[-.15,.15]){let mt=new Qt(new nn(.23,16,12),Q);mt.position.set(et,0,nt),F.add(mt)}rt("\u9AA8\u982D",F,10,13,.24)}{let F=new Re,Q=[5753795,15986662,15044518];for(let H=0;H<3;H++){let et=[];for(let nt=0;nt<=40;nt++){let mt=nt/40,pt=mt*22+H*2.09;et.push(new X((mt-.5)*2.4,.12*Math.cos(pt),.12*Math.sin(pt)))}F.add(new Qt(new rs(new Yi(et),90,.105,7),Ze({color:Q[H],roughness:1})))}for(let H of[-.9,.9]){let et=new Qt(new nn(.3,14,12),Ze({color:15986662,roughness:1}));et.position.x=H,F.add(et)}F.rotation.y=-.5,rt("\u7E69\u7D50",F,-3,1,.28,{y0:.42})}{let F=new Re,Q=new Qt(new Ue(.85,.72,1.5,26,1,!0),Ze({color:16118508,roughness:.3,side:De}));F.add(Q);let H=new Qt(new qi(.72,26),Q.material);H.rotation.x=Math.PI/2,H.position.y=-.75,F.add(H);let et=new Qt(new Xi(.17,2,6,12),Q.material);et.rotation.z=Math.PI/2,et.position.set(1.9,.4,0),F.add(et),F.traverse(nt=>{nt.isMesh&&(nt.castShadow=!0)}),F.visible=!1,n.add(F),e.scoop=F}return e}var xi,Ze,Yf,ps,v0=Zn(()=>{hs();qf();Gf();Ps();xi=(n,t,e,i)=>{let s=document.createElement("canvas");s.width=n,s.height=t,e(s.getContext("2d"),n,t,hi(n+t+5));let r=new Ei(s);return r.colorSpace=yn,r.anisotropy=8,i&&(r.wrapS=r.wrapT=wi,r.repeat.set(i[0],i[1])),r},Ze=n=>new fn(n),Yf=n=>(n.colorSpace=gi,n),ps={x:26,z:20}});function M0(n){let t={x:999,z:999},e=new oi(new ze,ge({}),1);e.count=0,e.visible=!1;let i={root:n,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new Re,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,p,f={})=>{let g=new Qt(l,c);return g.position.set(h,u,p),g.castShadow=f.cast!==!1,g.receiveShadow=!0,f.ry&&(g.rotation.y=f.ry),(f.p||n).add(g),g},r=(l,c,h,u,p,f,g,_={})=>s(_.r?new Is(l,c,h,4,_.r):new Bn(l,c,h),u,p,f,g,_),a=Vn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:i,add:s,box:r,blob:(l,c,h,u,p=.6,f=.02)=>{let g=new Qt(new Ye(h,u),new ii({map:a,transparent:!0,opacity:p,depthWrite:!1,color:1182728}));return g.rotation.x=-Math.PI/2,g.position.set(l,f,c),g.renderOrder=1,n.add(g),g}}}function _0(n){let{W:t,add:e,box:i,blob:s}=M0(n),r=-8.5,a=hi(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=(w,L)=>Math.hypot(w-t.pal.x,L-t.pal.z)<1?t.pal.y:0,t.floor=r,t.pal={x:-8.5,z:-2.5,y:.5};{let w=t.stool=new Re;w.position.set(t.pal.x,0,t.pal.z),w.visible=!1,n.add(w);let L=t.pal.y;e(new Ue(2.5,2.5,.7,40),ge({color:14256792,roughness:.6}),0,L-.38,0,{p:w}),e(new Ue(2.55,2.55,.14,40),ge({color:15986148,roughness:.5}),0,L-.76,0,{p:w}),e(new Ue(.34,.34,L-.8-r,20),ge({color:12173507,roughness:.3,metalness:.8}),0,(L-.8+r)/2,0,{p:w}),e(new Ue(1.9,2.1,.3,36),ge({color:12173507,roughness:.35,metalness:.8}),0,r+.15,0,{p:w})}t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=Vn(512,512,(w,L,b,C)=>{for(let $=0;$<4;$++)for(let tt=0;tt<4;tt++){let ft=$+tt&1;w.fillStyle=ft?"#d9ded9":"#8fb7b1",w.fillRect($*128,tt*128,128,128);for(let ot=0;ot<160;ot++)w.fillStyle=`rgba(${C()<.5?"255,255,255":"60,80,80"},.05)`,w.fillRect($*128+C()*124,tt*128+C()*124,4,3)}w.fillStyle="rgba(60,75,72,.5)";for(let $=0;$<4;$++)w.fillRect($*128,0,2,b),w.fillRect(0,$*128,L,2)},[4,3.2]),l=e(new Ye(38,30),ge({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=Vn(512,512,(w,L,b,C)=>{w.fillStyle="#c4cdca",w.fillRect(0,0,L,b);for(let $=0;$<8;$++)for(let tt=-1;tt<5;tt++){let ft=92+C()*3;w.fillStyle=`hsl(165,${9+C()*4}%,${ft}%)`,w.fillRect(tt*128+($&1?64:0)+2,$*64+2,124,60),w.fillStyle="rgba(255,255,255,.5)",w.fillRect(tt*128+($&1?64:0)+5,$*64+5,118,3)}},[5,3]),h=ge({map:c,roughness:.22,envMapIntensity:.6}),u=ge({color:15983580,roughness:.95}),p=ge({color:16184300,roughness:.5}),f=24,g=[[],[],[],[]],_=(w,L,b,C,$)=>{let tt=new Re;tt.position.set(L,r,b),tt.rotation.y=C,n.add(tt),g[$].push(tt);let ft=e(new Ye(w,13),h,0,6.5,0,{p:tt,cast:!1}),ot=e(new Ye(w,f-13),u,0,13+(f-13)/2,0,{p:tt,cast:!1});return i(w,.35,.4,p,0,13,.15,{p:tt,cast:!1}),i(w,1,.3,p,0,.5,.12,{p:tt,cast:!1}),tt},d=_(38,0,-15,0,0),m=_(30,19,0,-Math.PI/2,1),v=_(38,0,15,Math.PI,2),P=_(30,-19,0,Math.PI/2,3),S=e(new Ye(38,30),ge({color:16316144,roughness:1}),0,r+f,0,{cast:!1});S.rotation.x=Math.PI/2,t.cut=w=>{let L=(b,C)=>g[b].forEach($=>$.visible=C);L(0,w.z>-14.8),L(1,w.x<18.8),L(2,w.z<14.8),L(3,w.x>-18.8),S.visible=w.y<r+f-.2};let I=Vn(256,256,(w,L,b)=>{let C=w.createLinearGradient(0,0,0,b);C.addColorStop(0,"#cfe9f6"),C.addColorStop(.7,"#f6faf6"),C.addColorStop(1,"#cfe0c4"),w.fillStyle=C,w.fillRect(0,0,L,b)});e(new Ye(13,11),new ii({map:I,color:new ae(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[w,L,b,C]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])i(b,C,.5,p,w,L,.2,{p:m,cast:!1});let E=Vn(256,256,(w,L,b)=>{let C=w.createLinearGradient(0,0,L,b);C.addColorStop(0,"#dfeceb"),C.addColorStop(.45,"#b9cfcd"),C.addColorStop(.5,"#eef6f5"),C.addColorStop(1,"#a9c2c0"),w.fillStyle=C,w.fillRect(0,0,L,b)});i(10.6,9.6,.4,ge({color:15047334,roughness:.5}),-9,14.2,.2,{p:d,r:.15,cast:!1}),e(new Ye(9.8,8.8),ge({map:E,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p:d,cast:!1});let x=ge({color:13146726,roughness:.6}),y=[15047334,7588033,15784360,16118250,10469274,13215695],D=[16118250,9424327,15775680];for(let w of[11.2,15.4]){i(15,.4,2.6,x,8.6,w,1.4,{p:d});let L=1.8;for(;L<15.2;)if(a()<.36&&L<13){let b=ge({color:D[a()*3|0],roughness:1});for(let C=0;C<3;C++){let $=e(new Ue(.62,.62,2,20),b,L+.7+(C===2?.65:C*1.3),w+.82+(C===2?1.1:0),1.4,{p:d});$.rotation.x=Math.PI/2}L+=2.9}else{let b=1.5+a()*1.1,C=.38+a()*.14,$=y[a()*6|0];e(new Ue(C,C,b,18),ge({color:$,roughness:.35}),L+C,w+.2+b/2,1.4,{p:d}),e(new Ue(C*.4,C*.5,.42,12),p,L+C,w+.4+b,1.4,{p:d}),e(new Ue(C*1.01,C*1.01,b*.45,18),p,L+C,w+.2+b*.48,1.4,{p:d}),L+=C*2+.35}}i(16,6.4,4.4,ge({color:9356735,roughness:.6}),8.4,3.2,2.4,{p:d,r:.12}),i(16.5,.45,4.8,p,8.4,6.6,2.5,{p:d,r:.1});for(let w=0;w<4;w++)i(3.6,5.2,.12,ge({color:10671053,roughness:.55}),2.4+w*4,3.1,4.65,{p:d,r:.05}),i(1,.14,.2,x,2.4+w*4,5.1,4.8,{p:d});let M=Vn(256,256,w=>{w.fillStyle="#fbf6ee",w.fillRect(0,0,256,256),w.fillStyle="#d8808f",w.beginPath(),w.ellipse(128,158,46,38,0,0,7),w.fill();for(let[L,b]of[[66,108],[104,74],[152,74],[190,108]])w.beginPath(),w.ellipse(L,b,19,26,(L-128)*.006,0,7),w.fill()});for(let[w,L]of[[-6,P],[6,P],[0,v]])i(5,5,.3,x,w,15.5,.15,{p:L,cast:!1}),e(new Ye(4.3,4.3),ge({map:M,roughness:.9}),w,15.5,.32,{p:L,cast:!1});let z=ge({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),V=Vn(256,256,(w,L,b)=>{w.fillStyle="#34383a",w.fillRect(0,0,L,b);for(let C=0;C<16;C++)for(let $=0;$<16;$++)w.fillStyle=C+$&1?"#3f4446":"#2c3032",w.beginPath(),w.arc(C*16+8,$*16+8,5,0,7),w.fill()},[7,5]);i(9.7,.5,6.9,z,0,-.36,0,{r:.18}),i(9.4,.16,6.6,ge({map:V,bumpMap:V,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new Ue(.7,.85,7,24),z,0,-4.2,0),e(new Ue(3.2,3.5,.5,40),ge({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new Ue(.13,.13,8.4,14),z,-4.35,4,-2.9);{let w=e(new Ue(.11,.11,3,14),z,-2.95,8.15,-2.9);w.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let B=new Re;B.position.set(9.5,r,-3.5),B.rotation.y=-.35,n.add(B);for(let w of[2.2,5,7.6])i(4.6,.2,3.2,p,0,w,0,{p:B,r:.08});for(let w of[-2.1,2.1])for(let L of[-1.4,1.4])e(new Ue(.09,.09,7.4,10),z,w,3.9,L,{p:B});for(let w=0;w<5;w++)e(new Ue(.32,.32,1.4,16),ge({color:y[w],roughness:.35}),-1.7+w*.85,8.4,-.7,{p:B});i(1.8,.12,.5,ge({color:15047334,roughness:.5}),-.6,7.8,.8,{p:B,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let j=Vn(64,64,(w,L,b,C)=>{w.lineCap="round";for(let $=0;$<34;$++){let tt=170+C()*85|0;w.strokeStyle=`rgb(${tt},${tt},${tt})`,w.lineWidth=1.5+C();let ft=16+C()*32,ot=(C()-.5)*26;w.beginPath(),w.moveTo(6+C()*10,ft),w.quadraticCurveTo(32,ft+ot,48+C()*12,ft+ot*.3),w.stroke()}}),K=700,st=new oi(new Ye(.27,.27),ge({map:j,alphaTest:.4,side:De,roughness:1}),K);st.frustumCulled=!1,st.receiveShadow=!0,st.count=K;let Z=Array.from({length:K},()=>null),ht=new _e,it=new Gn,gt=new Kn,Dt=new _e().makeScale(0,0,0),yt=new ae;for(let w=0;w<K;w++)st.setMatrixAt(w,Dt),st.setColorAt(w,yt);n.add(st);let Pt=0;t.shed=(w,L,b)=>{let C=Pt++%K;Z[C]={p:w.clone(),v:Ls(L.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,L.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},st.setColorAt(C,yt.setRGB(b[0]*.62,b[1]*.6,b[2]*.57)),st.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let w=0;w<K;w++)Z[w]=null,st.setMatrixAt(w,Dt);st.instanceMatrix.needsUpdate=!0},t.litter=()=>Z.reduce((w,L)=>w+(L?1:0),0),t.update=w=>{let L=!1;for(let b=0;b<K;b++){let C=Z[b];if(!C||!C.on)continue;L=!0,C.v.y-=16*w,C.v.multiplyScalar(Math.exp(-2.6*w)),C.p.addScaledVector(C.v,w),C.a+=w*4,C.b+=w*3;let $=Math.abs(C.p.x)<t.table.x&&Math.abs(C.p.z)<t.table.z&&C.p.y>-.4?.035:r+.04;C.p.y<$&&(C.p.y=$+b%9*.004,C.a=-Math.PI/2,C.on=!1),ht.compose(C.p,it.setFromEuler(gt.set(C.a,C.on?C.b:0,C.b)),Ls(C.s,C.s,C.s)),st.setMatrixAt(b,ht)}L&&(st.instanceMatrix.needsUpdate=!0)};let R={},k=()=>{let w=new Re;return w.visible=!1,n.add(w),w};{let w=k();for(let L of[1,-1]){let b=new Re,C=new Qt(new Ws(.075,1.5,4),z);C.scale.z=.4,C.position.y=-.1,C.rotation.x=Math.PI,b.add(C);let $=new Qt(new Ue(.05,.05,.9,8),z);$.position.set(L*.12,1,0),$.rotation.z=-L*.25,b.add($);let tt=new Qt(new Xs(.24,.06,10,24),ge({color:15044512,roughness:.4}));tt.position.set(L*.34,1.62,0),b.add(tt),w.add(b),w["h"+L]=b}R.cut=w}for(let[w,L]of[["clip",5750197],["shave",15044512]]){let b=k(),C=new Qt(new Is(.62,2.1,.5,5,.2),ge({color:L,roughness:.35}));C.position.y=1.35,b.add(C);let $=new Qt(new Is(.7,.34,.34,3,.06),z);$.position.y=.24,b.add($);for(let ft=0;ft<9;ft++){let ot=new Qt(new Bn(.035,.2,.1),z);ot.position.set(-.28+ft*.07,.05,0),b.add(ot)}let tt=new Qt(new Bn(.16,.4,.06),p);tt.position.set(0,1.6,.25),b.add(tt),R[w]=b}{let w=k(),L=ge({color:13146726,roughness:.5}),b=new Qt(new Is(1.1,.18,.6,4,.08),L);b.position.y=.32,w.add(b);let C=new Qt(new Xi(.12,1.3,6,12),L);C.position.set(1.2,.36,0),C.rotation.z=Math.PI/2,w.add(C);let $=new Ue(.012,.012,.26,5);for(let tt=0;tt<9;tt++)for(let ft=0;ft<4;ft++){let ot=new Qt($,z);ot.position.set(-.44+tt*.11,.12,-.2+ft*.13),w.add(ot)}R.grow=w}for(let w in R)R[w].traverse(L=>{L.isMesh&&(L.castShadow=!0)});return t.tools=R,t}function S0(n){let{W:t,add:e,box:i,blob:s}=M0(n),r=hi(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=R=>.26*$t((R-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=Vn(1024,512,(R,k,w,L)=>{let b=R.createLinearGradient(0,0,0,w);b.addColorStop(0,"#5f9fd0"),b.addColorStop(.32,"#9cc8e4"),b.addColorStop(.49,"#dcebf0"),b.addColorStop(1,"#dcebf0"),R.fillStyle=b,R.fillRect(0,0,k,w);for(let C=0;C<26;C++){let $=L()*k,tt=w*(.14+L()*.28),ft=30+L()*70;for(let ot=0;ot<26;ot++){let rt=$+(L()-.5)*ft*3,Tt=tt+(L()-.6)*ft*.5,F=ft*(.15+L()*.4),Q=R.createRadialGradient(rt,Tt,0,rt,Tt,F);Q.addColorStop(0,"rgba(255,255,255,.16)"),Q.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=Q;for(let H of[-k,0,k])R.save(),R.translate(H,0),R.fillRect(rt-F,Tt-F,F*2,F*2),R.restore()}}}),o=new Qt(new nn(420,40,24),new ii({map:a,side:An,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,n.add(o),t.sky=o;let l=Vn(512,512,(R,k,w,L)=>{R.fillStyle="#808080",R.fillRect(0,0,k,w);for(let b=0;b<1500;b++){let C=L()*k,$=L()*w,tt=12+L()*40,ft=L()<.5?255:0;R.strokeStyle=`rgba(${ft},${ft},${ft},.10)`,R.lineWidth=1+L()*3;for(let ot of[-k,0,k])R.beginPath(),R.moveTo(C+ot,$),R.quadraticCurveTo(C+ot+tt/2,$-3-L()*4,C+ot+tt,$),R.stroke()}},[46,46],!0),c=e(new Ye(700,900),ge({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[R,k,w,L,b]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let C=new nn(1,40,18,0,Vo,0,Math.PI/2),$=C.attributes.position;for(let ft=0;ft<$.count;ft++){let ot=$.getX(ft),rt=$.getZ(ft),Tt=$.getY(ft);$.setY(ft,Tt*(.55+.75*us(ot*2.6+R,3,rt*2.6)))}C.computeVertexNormals(),e(C,ge({color:b,roughness:1,envMapIntensity:.3}),R,-17,k,{cast:!1}).scale.set(w*.55,L,w)}let h=R=>(k,w,L,b)=>{k.fillStyle=R?"#777":"#77797c",k.fillRect(0,0,w,L);for(let C=0;C<60;C++){let $=b()*w,tt=b()*L,ft=40+b()*120,ot=k.createRadialGradient($,tt,0,$,tt,ft);ot.addColorStop(0,b()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),ot.addColorStop(1,"rgba(0,0,0,0)"),k.fillStyle=ot;for(let rt of[-w,0,w])for(let Tt of[-L,0,L])k.save(),k.translate(rt,Tt),k.fillRect($-ft,tt-ft,ft*2,ft*2),k.restore()}for(let C=0;C<52e3;C++){let $=R?b()*255|0:40+b()*150|0;k.fillStyle=`rgba(${$},${$},${$+3},${R?.5:.42})`;let tt=1+b()*2.2;k.fillRect(b()*w,b()*L,tt,tt)}},u=e(new Ye(16,280),ge({map:Vn(1024,1024,h(!1),[1.6,28]),bumpMap:Vn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let p=ge({color:13214268,roughness:.9});for(let R of[-6.9,-6.5,6.9,6.5]){let k=e(new Ye(.16,280),p,R,.012,0,{cast:!1});k.rotation.x=-Math.PI/2}let f=new ii({color:2763565,transparent:!0,opacity:.5});for(let R=0;R<9;R++){let k=[],w=-6+r()*12,L=-55+R*13;for(let C=0;C<9;C++)k.push(Ls(w,.013,L)),w+=(r()-.5)*1.5,L+=r()*1.3;let b=new Qt(new rs(new Yi(k),40,.022,3),f);b.scale.y=.1,b.position.y=.012,n.add(b)}let g=Vn(256,256,(R,k,w,L)=>{R.fillStyle="#b5b3ab",R.fillRect(0,0,k,w);for(let b=0;b<9e3;b++){let C=90+L()*150|0;R.fillStyle=`rgba(${C},${C},${C-6},.16)`,R.fillRect(L()*k,L()*w,2,2)}for(let b=0;b<14;b++)R.fillStyle="rgba(60,66,52,.07)",R.fillRect(L()*k,0,6+L()*20,w)},[40,1]),_=ge({map:g,roughness:.95});i(.5,.3,280,_,7.95,.13,0),i(2,.3,280,_,-9.6,.13,0);let d=Vn(512,512,(R,k,w,L)=>{R.fillStyle="#5f7a3c",R.fillRect(0,0,k,w);for(let b=0;b<14e3;b++){let C=L()*k,$=L()*w,tt=5+L()*12,ft=L()*7;R.strokeStyle=`hsla(${70+L()*34},${28+L()*28}%,${20+L()*32}%,.55)`,R.lineWidth=1+L(),R.beginPath(),R.moveTo(C,$),R.lineTo(C+Math.cos(ft)*tt,$+Math.sin(ft)*tt),R.stroke()}},[2,56]),m=ge({map:d,roughness:1,envMapIntensity:.3}),v=e(new Ye(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let P=Vn(512,256,(R,k,w,L)=>{R.fillStyle="#6d6a62",R.fillRect(0,0,k,w);for(let b=0;b<5;b++){let C=-L()*50;for(;C<k;){let $=44+L()*56,tt=52+L()*20;R.fillStyle=`hsl(${36+L()*18},${6+L()*7}%,${tt}%)`,R.beginPath(),R.roundRect(C+2,b*51+2,$-4,47,9),R.fill(),R.fillStyle="rgba(255,255,255,.10)",R.fillRect(C+6,b*51+5,$-12,4),C+=$}}for(let b=0;b<5e3;b++)R.fillStyle=`rgba(${L()<.5?"40,44,34":"230,228,215"},.10)`,R.fillRect(L()*k,L()*w,3,3)},[28,1]);i(.9,2.7,280,ge({map:P,bumpMap:P,bumpScale:3,roughness:1}),14.4,1.5,0);{let R=new Ye(80,280,40,90),k=R.attributes.position;for(let b=0;b<k.count;b++){let C=k.getX(b)+40,$=k.getY(b);k.setZ(b,Math.pow(C,.92)*.62+(us(C*.09,1,$*.06)-.5)*9*$t(C/10)+(us(C*.4,5,$*.4)-.5)*1.4)}R.computeVertexNormals();let w=d.clone();w.repeat.set(12,42);let L=e(R,ge({map:w,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});L.rotation.x=-Math.PI/2}{let R=e(new Ye(26,280),m,-21,-7.6,0,{cast:!1});R.rotation.set(-Math.PI/2,-.68,0,"YXZ"),R.rotation.order="ZYX",R.rotation.set(-Math.PI/2,-.68,0)}{let k=new oi(new Bn(.26,2.5,.42),ge({roughness:.7}),290),w=new _e,L=new ae;for(let C=0;C<290;C++)w.makeTranslation(-10,1.5,-138+C*.95),k.setMatrixAt(C,w),k.setColorAt(C,L.setHex(C&1?2500650:15855592));k.castShadow=k.receiveShadow=!0,k.frustumCulled=!1,n.add(k);let b=ge({color:15329247,roughness:.75});i(.42,.34,280,b,-10,2.85,0),i(.34,.22,280,b,-10,.55,0)}let S=Vn(256,256,(R,k,w,L)=>{for(let b=0;b<105;b++){let C=L()*7,$=Math.sqrt(L())*96,tt=128+Math.cos(C)*$,ft=128+Math.sin(C)*$;R.save(),R.translate(tt,ft),R.rotate(L()*7),R.fillStyle=`hsl(${78+L()*34},${30+L()*26}%,${20+L()*32}%)`,R.beginPath(),R.moveTo(-17,0),R.quadraticCurveTo(0,-10,17,0),R.quadraticCurveTo(0,10,-17,0),R.fill(),R.strokeStyle="rgba(225,235,180,.35)",R.lineWidth=1,R.beginPath(),R.moveTo(-15,0),R.lineTo(15,0),R.stroke(),R.restore()}}),I=[],E=[],x=(R,k,w,L)=>{let b=R>14?3+(R-14.8)*.55:.26,C=e(new Ue(.22*L,.42*L,w,10),ge({color:6968386,roughness:1}),R,b+w/2,k);C.rotation.z=(r()-.5)*.1;for(let $=0;$<4;$++)I.push([R+(r()-.5)*3.4*L,b+w+(r()-.2)*2*L,k+(r()-.5)*3.4*L,2.7*L,2.1*L,2.7*L,64]);R<14&&(t.col.push({x:R,z:k,r:.5*L,h:b+w}),t.sniff.push({x:R,z:k,r:.5*L,n:"\u5927\u6A39"}),s(R,k,5*L,5*L,.5,.29))};x(11.6,-30,7,1.1),x(11.4,2.5,6.5,1),x(11.8,44,7.4,1.15);for(let R=0;R<20;R++)x(20+r()*26,-120+R*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let R=-134;R<136;R+=5.2)I.push([15.8+r()*2,3.4+r()*.8,R+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let R=-130;R<130;R+=7.5)I.push([-13.6-r()*2,-1.7,R+r()*3,2.2,1.5+r()*.6,3,30]);for(let R of[1,-1])for(let k=0;k<7;k++)I.push([-7+k*3.1,1.3,R*(66+r()*2),2.4,2.2+r(),2,40]);{let R=I.reduce((C,$)=>C+$[6],0),k=new oi(new Ye(2,2),ge({map:S,alphaTest:.45,side:De,roughness:.9,envMapIntensity:.35}),R),w=new mn,L=new ae,b=0;for(let[C,$,tt,ft,ot,rt,Tt]of I)for(let F=0;F<Tt;F++){let Q=r()*2-1,H=r()*Vo,et=Math.sqrt(1-Q*Q),nt=Ls(et*Math.cos(H),Q,et*Math.sin(H)),mt=.72+.3*r();w.position.set(C+nt.x*ft*mt,$+nt.y*ot*mt,tt+nt.z*rt*mt),w.lookAt(w.position.x+nt.x+(r()-.5)*.9,w.position.y+nt.y+.35+(r()-.5)*.9,w.position.z+nt.z+(r()-.5)*.9),w.rotateZ(r()*7),w.scale.setScalar(.75+r()*.55),w.updateMatrix(),k.setMatrixAt(b,w.matrix);let pt=.62+.38*(Q*.5+.5)+r()*.16;k.setColorAt(b++,L.setRGB(pt*(.94+r()*.14),pt,pt*.9))}k.castShadow=k.receiveShadow=!0,k.frustumCulled=!1,n.add(k)}{let R=new ze;R.setAttribute("position",new ye([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),R.setAttribute("normal",new ye([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),R.setIndex([0,1,2,1,3,2,2,3,4]);let k=7e3,w=new oi(R,ge({side:De,roughness:.9,envMapIntensity:.3}),k),L=new mn,b=new ae;for(let C=0;C<k;C++){let $=C%7===0;L.position.set($?-10.75-r()*.9:8.35+r()*5.5,$?-.15:.24,-62+r()*124),L.rotation.set(0,r()*7,(r()-.5)*.4),L.scale.set(1,.28+r()*r()*.75,1),L.updateMatrix(),w.setMatrixAt(C,L.matrix),b.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),w.setColorAt(C,b)}w.receiveShadow=!0,w.frustumCulled=!1,n.add(w)}{let R=new qi(.16,6);R.scale(1,.55,1);let k=new oi(R,ge({side:De,roughness:1}),240),w=new mn,L=new ae;for(let b=0;b<240;b++)w.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),w.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),w.scale.setScalar(.6+r()*.9),w.updateMatrix(),k.setMatrixAt(b,w.matrix),k.setColorAt(b,L.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));k.castShadow=k.receiveShadow=!0,k.frustumCulled=!1,n.add(k)}let y=ge({color:10134438,roughness:.45,metalness:.6});for(let R of[-46,-22,16,34,52]){e(new Ue(.16,.24,17,14),y,8.9,8.6,R);let k=e(new Ue(.1,.12,3.6,10),y,7.3,17,R);k.rotation.z=Math.PI/2-.12,i(1.3,.22,.5,ge({color:15263970,roughness:.4}),5.4,17.2,R,{r:.08}),e(new Ue(.42,.46,1.5,14),y,8.9,1,R),t.col.push({x:8.9,z:R,r:.5,h:17}),t.sniff.push({x:8.9,z:R,r:.5,n:"\u71C8\u67F1"}),s(8.9,R,2.4,2.4,.6,.29)}{let R=ge({color:12069162,roughness:.45}),k=new Re;k.position.set(9,.26,-10),n.add(k),e(new Ue(.55,.62,1.9,20),R,0,.95,0,{p:k}),e(new nn(.56,20,12,0,Vo,0,Math.PI/2),R,0,1.9,0,{p:k}),e(new Ue(.75,.75,.2,20),R,0,.1,0,{p:k});for(let w of[-1,1]){let L=e(new Ue(.24,.24,.4,14),R,w*.65,1.35,0,{p:k});L.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let R=ge({color:9396024,roughness:.7}),k=ge({color:3488059,roughness:.5,metalness:.4}),w=new Re;w.position.set(11.4,.26,-19),w.rotation.y=-Math.PI/2,n.add(w);for(let L=0;L<4;L++)i(6.4,.16,.46,R,0,1.75,-.75+L*.54,{p:w,r:.04});for(let L=0;L<3;L++){let b=i(6.4,.46,.14,R,0,2.35+L*.58,-1.05-L*.12,{p:w,r:.04});b.rotation.x=-.2}for(let L of[-2.7,2.7])i(.2,1.7,.2,k,L,.85,.8,{p:w}),i(.2,3.6,.2,k,L,1.8,-1.05,{p:w}).rotation.x=-.1,i(.2,.16,2,k,L,1.62,-.1,{p:w});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let R of[1,-1])for(let k=0;k<5;k++){let w=ge({color:k&1?15789798:14246188,roughness:.6});i(3,2.4,1,w,-6.4+k*3.2,1.2,R*58.5,{r:.25})}{let R=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(w=>new zt(...w));e(new yr(R,40),new Tn({color:15044512,roughness:.3,clearcoat:.6,side:De}),4.8,.02,10);let k=e(new qi(1.24,36),new Tn({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});k.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[R,k,w]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let L=new Ki,b=r()*9;for(let $=0;$<=40;$++){let tt=$/40*Vo,ft=w*(1+.16*Math.sin(tt*3+b)+.1*Math.sin(tt*5+b*2));$?L.lineTo(Math.cos(tt)*ft*1.25,Math.sin(tt)*ft):L.moveTo(Math.cos(tt)*ft*1.25,Math.sin(tt)*ft)}let C=e(new vr(L,24),new Tn({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),R,.016,k,{cast:!1});C.rotation.x=-Math.PI/2,t.puddles.push({x:R,z:k,r:w*1.05})}let D=ge({color:6112048,roughness:1});for(let[R,k]of[[10.9,-39],[10.6,25],[11,10]]){let w=new nn(1,26,12,0,Vo,0,Math.PI/2),L=w.attributes.position;for(let C=0;C<L.count;C++){let $=.8+.4*us(L.getX(C)*4+R,L.getY(C)*4,L.getZ(C)*4+k);L.setXYZ(C,L.getX(C)*$,L.getY(C)*$,L.getZ(C)*$)}w.computeVertexNormals();let b=e(w,D,R,.24,k);b.scale.set(1.15,.34,1.15),t.mounds.push({x:R,z:k,o:b,done:!1})}let M=(R,k,w,L,b,C={})=>{k.traverse($=>{$.isMesh&&($.castShadow=$.receiveShadow=!0)}),n.add(k),t.items.push({name:R,o:k,x:w,z:L,y:C.y0??b,r:b,vx:0,vz:0,vy:0,held:!1,sh:s(w,L,b*3.2,b*3.2,.7,.03),...C})},z=Vn(256,128,(R,k,w,L)=>{R.fillStyle="#d9e24a",R.fillRect(0,0,k,w);for(let b=0;b<9e3;b++){R.strokeStyle=`rgba(${L()<.5?"255,255,190":"120,130,20"},.3)`,R.beginPath();let C=L()*k,$=L()*w;R.moveTo(C,$),R.lineTo(C+L()*4-2,$+L()*4-2),R.stroke()}R.strokeStyle="#fbfbf2",R.lineWidth=5,R.beginPath();for(let b=0;b<=k;b++)R.lineTo(b,w/2+Math.sin(b/k*Math.PI*4)*30);R.stroke()});M("\u6CE2\u6CE2",new Qt(new nn(.55,30,20),ge({map:z,roughness:1})),2.5,-3,.55,{roll:!0});{let R=new Re,k=ge({color:8018750,roughness:1}),w=new Qt(new rs(new Yi([Ls(-1.5,0,0),Ls(-.5,.08,.1),Ls(.5,-.02,-.05),Ls(1.5,.1,.12)]),24,.11,7),k);R.add(w);let L=new Qt(new Ue(.04,.07,.7,6),k);L.position.set(.6,.22,.2),L.rotation.set(.7,0,-.5),R.add(L),M("\u6A39\u679D",R,-5.2,-24,.3,{y0:.12})}let V=ge({color:8226708,roughness:.75}),B=new Tn({color:4942438,roughness:.4,sheen:1,sheenColor:new ae(.4,.2,.5)}),j=ge({color:10134704,roughness:.8,side:De}),K=ge({color:3883080,roughness:.8,side:De}),st=ge({color:13068378,roughness:.7}),Z=ge({color:14186794,roughness:.3}),ht=new Ki;ht.moveTo(0,.3),ht.quadraticCurveTo(.6,.42,1.25,.05),ht.quadraticCurveTo(.9,-.2,.5,-.34),ht.quadraticCurveTo(.2,-.4,0,-.36);let it=new vr(ht,10);it.rotateX(-Math.PI/2);let gt=[],Dt=(R,k,w)=>{let L=new Re,b=new Qt(new nn(.42,20,14),V);b.scale.set(.78,.82,1.35),b.position.y=.62,b.rotation.x=-.18,L.add(b);let C=new Re;C.position.set(0,.86,.42);let $=new Qt(new Xi(.17,.26,6,12),B);$.position.y=.1,$.rotation.x=.25,C.add($);let tt=new Qt(new nn(.17,16,12),V);tt.position.set(0,.38,.08),C.add(tt);let ft=new Qt(new Ws(.045,.2,8),K);ft.rotation.x=Math.PI/2,ft.position.set(0,.36,.31),C.add(ft);for(let Tt of[1,-1]){let F=new Qt(new nn(.03,8,6),Z);F.position.set(Tt*.14,.41,.15),C.add(F)}L.add(C);let ot=new Qt(new Bn(.4,.05,.62),K);ot.position.set(0,.55,-.72),ot.rotation.x=.12,L.add(ot);let rt=[];for(let Tt of[1,-1]){let F=new Re;F.position.set(Tt*.26,.78,.05);let Q=new Qt(it,j);Q.scale.x=Tt,F.add(Q),L.add(F),rt.push(F);let H=new Qt(new nn(.36,14,10),j);H.scale.set(.28,.62,1.25),H.position.set(Tt*.29,.66,-.08),L.add(H),(rt.fold||(rt.fold=[])).push(H);let et=new Qt(new Ue(.03,.03,.34,6),st);et.position.set(Tt*.12,.17,.05),L.add(et)}L.traverse(Tt=>{Tt.isMesh&&(Tt.castShadow=!0)}),L.scale.setScalar(.92),n.add(L),gt.push({g:L,h:C,ws:rt,f:w,x:R,z:k,y:0,a:r()*7,t:r()*3,m:0,v:Ls()})};[[1,-8],[-4,14],[2,-44]].forEach(([R,k],w)=>{for(let L=0;L<6;L++)Dt(R+(r()-.5)*5,k+(r()-.5)*5,w)}),t.scare=(R,k,w,L)=>{let b=new Set;for(let C of gt)C.m===0&&Math.hypot(C.x-R,C.z-k)<w&&b.add(C.f);if(b.size){for(let C of gt)if(b.has(C.f)&&C.m===0){C.m=1,C.t=-Math.random()*.25;let $=Math.atan2(C.x-R,C.z-k)+(Math.random()-.5)*.9;C.v.set(Math.sin($)*8,8+Math.random()*3,Math.cos($)*8)}L&&L()}};let yt=[];for(let R=0;R<4;R++){let k=new Re,w=new Ki;w.moveTo(0,0),w.bezierCurveTo(.1,.35,.42,.38,.4,.12),w.bezierCurveTo(.38,0,.2,-.02,.24,-.12),w.bezierCurveTo(.22,-.3,.04,-.22,0,0);let L=ge({color:[15913034,16777215,15766090,9422054][R],side:De,roughness:.8}),b=new vr(w,8);b.rotateX(-Math.PI/2);let C=[1,-1].map($=>{let tt=new Qt(b,L);return tt.scale.x=$,k.add(tt),tt});n.add(k),yt.push({g:k,w:C,x:10+r()*2,z:-40+R*26,p:r()*9})}let Pt=0;return t.update=(R,k,w,L)=>{Pt+=R,l.offset.set(Pt*.004,Pt*.006),o.position.set(k*.6,0,w),t.scare(k,w,L>9?6.5:L>1?3.4:2.2,t.onScare);for(let b of gt){b.t+=R;let C=b.g;if(b.m===0)b.t>1.4&&(b.t=-Math.random()*1.6,b.act=Math.random()<.55?"p":"w",b.a+=(Math.random()-.5)*2.2),b.t>0&&b.act==="w"?(b.x+=Math.sin(b.a)*R*1.1,b.z+=Math.cos(b.a)*R*1.1,b.x=$t(b.x,-7.5,6.5),b.h.position.z=.42+.07*Math.sin(b.t*18),b.h.rotation.x=0):b.h.rotation.x=b.act==="p"&&b.t>0?Math.max(0,Math.sin(b.t*9))*1.5:0,b.y=0,C.rotation.set(0,b.a,0);else if(b.m===1&&b.t>0){if(b.x+=b.v.x*R,b.z+=b.v.z*R,b.y+=b.v.y*R,b.v.y=Math.max(b.v.y-3*R,1.5),b.a=Math.atan2(b.v.x,b.v.z),C.rotation.set(-.35,b.a,0),b.t>5){if(b.m=2,b.t=0,gt.find(ft=>ft.f===b.f)===b){let ft;do ft=-48+Math.random()*96;while(Math.abs(ft-w)<22);b.lead=[(Math.random()-.5)*8,ft]}let tt=gt.find(ft=>ft.f===b.f).lead||[0,w>0?-30:30];b.tx=$t(tt[0]+(Math.random()-.5)*5,-7,6),b.tz=tt[1]+(Math.random()-.5)*5,b.x=b.tx-14,b.z=b.tz-10,b.y=16}}else if(b.m===2){let tt=$t(b.t/2.6);b.x=Bt(b.tx-14,b.tx,tt),b.z=Bt(b.tz-10,b.tz,tt),b.y=16*(1-tt)*(1-tt),C.rotation.set(.1-.3*tt,Math.atan2(14,10),0),tt>=1&&(b.m=0,b.t=0,b.a=Math.atan2(14,10))}let $=b.m>0&&(b.m!==1||b.t>0);b.ws.forEach((tt,ft)=>{tt.visible=$,tt.rotation.z=(ft?-1:1)*Math.sin(Pt*(b.m===1?34:24)+b.x)*1.05}),b.ws.fold.forEach(tt=>tt.visible=!$),C.position.set(b.x,b.y+(b.y<.3?t.groundAt(b.x):0),b.z)}for(let b of yt){let C=Pt*.5+b.p;b.g.position.set(b.x+Math.sin(C*1.3)*3,1.9+Math.sin(C*2.7)*.7+Math.sin(Pt*9+b.p)*.12,b.z+Math.sin(C*.8)*7),b.g.rotation.y=C*1.3,b.w.forEach(($,tt)=>$.rotation.z=(tt?-1:1)*(.25+Math.abs(Math.sin(Pt*11+b.p))*1.1))}},t}var Ls,Vo,Vn,ge,b0=Zn(()=>{hs();qf();Ps();Ls=(n=0,t=0,e=0)=>new X(n,t,e),Vo=Math.PI*2,Vn=(n,t,e,i,s)=>{let r=document.createElement("canvas");r.width=n,r.height=t,e(r.getContext("2d"),n,t,hi(n*3+t+7));let a=new Ei(r);return a.colorSpace=s?gi:yn,a.anisotropy=8,i&&(a.wrapS=a.wrapT=wi,a.repeat.set(i[0],i[1])),a},ge=n=>new fn(n)});var Ah,w0=Zn(()=>{Ah=["gIB/fn19fHx8e3t7e3p6fH5+fn5/f355dHJzc3FwcHN2eXuFkJicnZ2foaCem5eUkIh5b2lmY2NjZWZnaW1zeHyFjZCPi4V8dGxkX19gYWBgYmZrdomUnaGioqKioaCfn5+fnZqUioB/g4iMjIiIiYN5dnh/hHZnYFxXVFRXXWdqY15fYWRkY2RmaWhnbY6krrO2t7e2tLGuq6afjWlbVlVXW15hZWtucXl/hYN6a2JcVVJPTElJS01TW2Z9maWpq66xtLWzraWel46JiZWgpKOgn52goJ2XlpSBbF5WVFtiY2FXT0tJR0hLUFdibHiZqbG2ury9vLixppuPhn1mXFVSUFJVV15nd42Xm5qenZqSg21gV1BNTU5PUVdifZqjp6usra6srKqpqKioqKiin5iTi3ZnW1VPT1JYYWRiXFtaWVhYXWNpbXGKmqWtsbS0s66oop2amJOAbmJZVlRTU1VWWVpaXWFwiJWZlIptYlxdYGFgXl5jcYiZpayzt7i4t7W0sa6popl8Z11aXWuNmpqGaV1ZVlVWV1lYVVJWYoWiqaysq6WXgWxwgo6Ib2JaWlxjbHqKg3JmYmVvf392al9XUU1KSkxOU1dcaYylsLe6ubi1s6+sp6KekY2OmqSqq6ahmo55b3J9kpeTjI2UnKaqq6mggWFaV1ZXVlRRT0xLTE1QU1VVVlRTVFliZm5mXFdSUlNYXGJweZOhqa6ytbe4t7WxrqupqKuxtri4s66ppaCck46KfGlhZn+gq62rpZ2LZlhQTExKSEVEQ0VJTVVgaG1rZmFhYV1bVU9NT09SWWFzkJqeo6eqqqypo5+UjpOhrK+uqJ2WmJuhqq+ys7Gtr7a8v8DAu7SpgmRZWVdRTUZERERITlRXXF1XVlRSVVdYVVJQTE5PUVdeaGdlZGFocX+Jk5qan6KmrrW6u7q3sq6rqKeop6CcnqGmrrW5u7m1rqeYe2peVk9IQ0BBQkNEQ0JER0pOVV5qfo2KhndoYFtWVFVWWWOAoK64vsHCvratpJV9c2xwfo+ZqLbAx8rKyMXBua6ei2tYSj85NjU3Oj5DSEtKSk1WZYCGaVtVUEtJSEdHR0ZFRUdLU153nquzuLy/w8fIyMfFwsLCwcC+uKyWbGJphJGSlpKPmqizuLu5sqFoUUdEQT89Ojc0NTc6PkFER0pLTVFXWlxZUEtMT1JUVVllj6extbi9wMDCxcfJycS5sKyoqKyur7O0sre/xsrNzMjEvrKghGFRRjw1MC4vMTQ4Ojs6Oz9ETFJTUUtEPz07Ozs5NjY5PUFKXZu0v8TGyc3Q0tPT0tHPzMnIysrJxrytpqSbmaKnqKWYjaa2vb+9taeDVEU+OjY0MS4sLCwtLzE0Oj9AQEJFS1BOSUdCPTo5OT1DSE5fmrK/xsrO09fY19bU0tDNy8rKxrZ0Vldhe5WfrLSysLfAxcfEuqdlSDw3MzAuLCknJykrLjI4QEhMT1VmjZWFZFNJQj08QEdNVGmhs73Dyc7S1NXU0tDOzMzMzMzJv6iIiJWmr66tsK6kqrjCx8e+qGtMPjo4NDEvKygoKywvNDk/RUdGSlBTVlZRSUE8OTc4O0BDSFSGp7K6wsnO0M/OzMvJycjIyce7m2Vtj6Gssbe8vr7ByM7R0c3FvLKDT0dBOzYwLCstLzM6Q0hMUVFVZHdxY1NEOTMwMTM1Nzk+RlFhpbzGy87Pzs3LysrLycfEu6ynppKLqrnBx8rM0NTV09LRzci7a0I4Mi0qKSorKywuMjU3O0FDQT88OTUzMS8tKysrLC0wNT1HY66/yM3Oz8/Pzs3Nzc3Jv7azsrW9xczS1tfa3N3d3t3Z1c2+h0Y4MS8tLCwsLTA0OD5FSUdDPTg1Mi8tKignJicoKy4yNjpDXqm4wMfKyMbIzM3OzMW5tK+dnrjFzdTY2dze39/f3tnUzLROPDMvLy4tLi8vMTY7P0RGRUA5Mi4sKignJiYmJicpKzA3P0iHtLi8wcHDys7Q0MzBt7iytMXP09fb3d7h4+Tk4+Dd18y5a0Y7NzUzMC8vMDM4PUFEQzs0MC0pKCclJCMjIyQkJiovNUFbeJqusrW/xsnMy7+uqZ2VuMnQ1tze3+Hj5OXk4t/a0LprQjQwMC0rKywsLjM4P0RCPTcwLCknJSQjIiIjIyUoLTNDYZqzvby9xsnIzMzBt7q0sMPO09ng4uPm5+fn5+Xi3dTEoUY1Ly0sKywtLzAzNzs7OjcwKicmIyIiIiEhISIkKCwzPURQc3eQt8HAxsm7j56nnbfL0tjd4OHj5efn5+Xi3dTDoEk4NDMwLS4vLzM5PT9CQTkyLiwqKSopJyYmJSYqLTA0PUZISmKnr7nFwZdemXpqvc3Q19/g4OTn5+fo5eHc1MShUUA6NzQyMS8vNDg4Ojw3MjAuLCwsKyknJyYmJiouMTU7Oz5Rna+9w7WTlV9HXrrCytfc3eDk5ufo6ebi3tXCl1E+NzQwLCsrKistMDI0Mi4sLCwsKyooJyYkJCUoKy0xNjg/W628x8m9qa2vrcDN09ng4uLm6enq6+nl4dvPvJ1OPjo1MC0qKSkqLC8wLy0qKSkpKCgoJyUkJCUmKSsuMDM9TFiqw72IfKeesMbO1N3j5Obp6uvr6+nm4trPvnZFOTMxLyonJycoKiwsKiglJCQjIiMhICEhISMnKiwuMjc/RlyurGBbcl+Xw87U3uTm5+rs7O3t7Onm4drNu6xqSERDOTIyMjA0ODQtKickIiEhHx4eHh4eICEiJScnKTA3QVZURElcWmi2xs/Z4OPm6uzs7u7t6+jk39jOwq5eSEE6NTY7PT49NzEvLCgmJiMgHx4dHB0eHh8hISEkKCsyNjIuMTY7SZ6+z9rg5Ofq6+zt7Oro5uHZ08q4h19SRkRHSU1bWkhAPDUvLComJCQjIiQlJSUnJyUmKSkrMDAqKjAzOFK1xtTf4+Xo6+zs7Ovn5ODYzLybTkA/QkNEUGlnZmhNPTo4MCooJyUlJyYkJSclIiMlJCUpKCUlKSwvOmK4y9fe4eTo6urq6ujk4d3UycGxUkJBOjY6Qkl4t7OamVg4MDEuJiAbFRIRERERFRshMJ/O2uTq7Ozt7enk4NrTzs7NzM3Ozc3R1tzf39vPeC0hHBcUFBQVFxsgKT+7zM7R0sulPjEsLTQ/R02WvsjQ3OXo6OXeyk00KiMfISEhJjFBs9Xf4ODg28+8TS0lJyorMkFKXbzN1d/m5+LXriwfHRsYFxkbHSU2ntLg5ubk4NnJaDElIiMoMTtDU7TM2OLp6+jhyzYiHxwaGBkaHSIvXc/g5ujn4tzSuEArJCMnMDg6RIvD1+Pp6+rl0zskHxwYFxcXGB4mOsTd5ebl49vOrjcmISAiJiwyNUi91+Tr7u3p3bUyJiEeGhkZHCAoQs3f5unp5d/VujgmIB0cISUmKzVOxd7o6uro22MtJR0ZGBcVFx0iL7zd5Ofq5+HbzE8vJyIgJS8wM1PB1OPr7u7s5cw5KyMcGBcWFhohK5TX4ubn5uHZzE4sJCAdHyQoKTBNxNvn7O3r5M8+KCEbFxUVFRgeKVbV4+jp6ebh1r07KSMgICUqLDNTwtnn7e7t6txbLCUdFxUVFBUbIzbK4Obo6efh2cc7JiEeGx4kJic3sM3f6+7t6+K8LSUgGBUUExQYHyqm3OXo6ejl3tOnLiQhHiAlKS01j87c6O7v7unXQygkHhcUFBQWGyQ80ePn6Onn4djEPSUiIR8jKysvRr/V4evv7uzkuSokIhoVFBQUGCAqfN3n6Onq5t7VtTEiISEgKDAqMnPH1+Ps7+3p3D0iIBwWExMSExceKbLf5ufo6OPb0GIqICEhISozLDexzdvn7/Hu6t09JCMeGBQUExMXHyzB4ujp6unk3dOMKyEhIiEpMiw3ts7d6fDx7urcNyIgGxYTEhERFh4rxOPp6erp49vRViceHR4eJzYuOsLU4Orw8u7s3jIgIBoVExIQERceKcjl6enq6ePe1lQoIBwdHik3MD/B0N/p7/Hv7N00IB4ZFRIPDxATGSOj3+fo6Ojk4NaOLyAcHyAmNjQ+vNLf5+/z8u7klickHxkTEREQEhkiXt7n5+jq5+HbwDUiHR8eIzIuM6TK2eTt8/Lu5bYtJSAaExAQEBEVH0/b5ujo6unm38tJJh4hHyAsLzFJvdfi7PPz7+fGKyMgGhIPDg0OEhoy0+Tn5+jo5eDOQyYdHh0dJikuSLjU4e309PDr0zInJBwTERAODhMbO9jn6urr6ufk118qIB4cHiUkKlPD1ODt9PTx69EvJyMaEg8PDg0QGDjX5+rp6+vp5NRVKx8dGxshIyY+xdjh7fX08ezULykmGREQDw0NEBc02Ojq6evs6ubVTSofHRwaHiElNbTV4e319PHr0DArJRgREA4MDA8XMtjo6efr7Onm1lAsIB0dHR4gJTi51uPv9fXx6sgzMSYaEg8ODQwPGUfe6urn6+3q5dJILSEeHRsgJCY4w9rl8Pb08eixKiwiFxEODAsMDxld4uvq6Ovs6uXMMygfHBwbHyQrS8jb6fP29PDlUyorHRURDQsLCw8dxObs7Ors7erkyTQmHBscGyAlK5PT3en09/Xw4TUmKxsSDgwLCgsPH9Pp7Ovr7u7r47YtJxwaHRwgJi6e1uLs9Pj17t0xJCkcEg0LCgoLECLY6+zq6u3u7OSuKCUdGh0eICMvvNXh7vX39e7VLSooGRINCgoKChEq3Ovs6ujt7+vhvyofGxwdHSIlLLfW4e/2+PTt1CcoNBsQDQsJCQsQJ+Ds6unp7fDt4JgrIRscGxojKCms2N/t9/n17dQpJS8eEg0JCAkKDyXe7Ovp6ezw8Oa4JyIfHR4dHyMvttHd7PX59u7aNiInIhUMCQkICA4j2Orr7Orr8PDq0DIkHhwdHiMlKYvT3Onz+Pfx4j0hJyAVDwsIBwkMFbrp6unq6+/x7NlQLyEdIB4gKzVFxNzn8Pb28erJISAiFg8NCQcICxAv4ejq7Orr8PDju0wpHB4fHyo/S7fY4er1+PTu4TIbIiARDAwIBgkOFqjp6ubr7ezw79dQRCQbISAdMLywyd/j7ff48+vQIxofGA8MCgYHCQ4h1+nr6+rp7/Pq01IpISIhHB4wscvV2+Tx9/jx5ccjGB0VDAsJBgYKDyTi7enr7evv8unGOSkiIx8YIFzAzN3i5vL59/DmvB0WFhENCgcFBwoRN+Xt7u7t7fHy5GI1KR4gHhcjwcrJ4+rr9Pn17uq+FBEXEAkJBwQGDRc35PDw7+3u8vHhUSwhGhwcGiWbydfm6+71+Pbx6VwUEhYRCgcFBAYLFj3i7/Hu7fDy8ee8KiEbGBkbIkTI2eft7vT49/LsxhYRFhEJBwYEBQoSLt7t8O/u7/Px6c0sIB4ZFhgbLtTg4+7y8vf69OjgNw4OEgoFBgUEBxAf0uvt8PPx8PTv0TwyHxYWFhglxN/j6fH09fj48uS9GAsODgcEBAQFCxQq5PDv8fPw8fTrwjooGhgXFB6O19/o7vL19/n27Ng7EQkNDAUDBAQGDx9l6PLy8vLx8/LkkTEgFxcXFiG44Ojq7/X3+Pj159A6DgcLCgQDBAMEEi+q6fTy8fTz8vHmWighGBUXGiKt4ens8vb19vn26NlSDwYKCwUDAwMFDhxm5e7w8/Pw8vLlwmQpGx0dGSKu3ejs7/P08/X069eKFggJDQkFBQUGDBo02evu7+/s7fDr1EksIR4eHydR1eft7vH08/Hz8OTMJg4ICwsIBQUGCREfrOPr7e7s6u/w5sQ6Jx8jJiMrr9zp7u7w9PPw7+/ieSAOBwoLBgQGBwgTMaTe7u/u8fHu7ufBNzEjHiIfIaTi6Orv8fLy8vLu33AgDwgICQcFBQYJECC34erv8/Lv7+/o1qkvIB4fIChN1efs7O/08vDz8eBoKRIJCgoGBQUGBw0bSdvo7fDx8PLx6tvENiMiHxskUcfd6u7w8/Px8vPq104VCAkLCAQEBQUJEy3M5O7y8/Lx8vHozkksHhodIipZ2ebr7vL09PLw7+WwIBAKCAgHBQQFBw0bO9Pp7/Dy8vDu7eO+QTMkHyEnPM7j6u3v8fPy8PDr0zUeDwcHCQgFBAYJEB490+jv8PDw7+/t5LcvNTopJC08vePt7e3x8/Hu7erdQBoOBwYKCQQEBwgKGpHM5PHx7vHx7e7qyjQ6LiMpLS3H5+vt8vHy9PLs7OdSGRAIBQgJBQMFBgkVMsrm7u7x9PLu7+zaXjkxKiYmNMHe6e/y8vPz8e/t5sQgEQoGBQYHBQQGCQwYrdzm7/Lw8PDu7OjYXj41KzFIpdTn7vDx8vPz7+rn3kYcEAgEBggGBAQHCg4aZN/p7fDw8PDv7efYr1VPOzqTxdTl7vHy8/Lv7erk3agdEAkFBQgIBAQHCAsaUM7k7u/v8O/t7enZu6tPPE+qxNvn7fDy8/Ly7+fi3r0kEwoFBQcHBQQGCQsSKr7c6e/v7/Du6unl17NaaKGrutLi6u/z8/Hw8e/n3th/HhAJBQUHBwQEBgkMEyjC3+nt7/Lx7evr59m8ZEtLZLfT4ujs8vTy7/Du5+HbSRgQCgUEBgYDBAcJChMqvuPu7+/09O7p7Oraw5c6PLLI0ODp7fH08u7v7uTY2bgbDgoGBAYHBQQHCwwQI8Pd6vDw8PLx7ezr4s/KyKijxczW4+ru7+3o6Ori2NnHJBUPCAUHCQYEBgkKDRkqquPu7u7x8vDu7uzk3NXHwc/U0drm6uvs6+Xj5uHQxbgpFA0IBgcIBgUGCg0PFyq84u3v7vDy8O7v7ufd2dfOzdba4Obp6ero4+Hh1ratmyYTDAgGCQsHBAYLDhEaKYzh6+vt8fHt7e/u6OHY0tng3dnh6Onn6eni29rLQDlAJRUPCQcIDQsFBQsSFBolOtLn6urt8O7r6+3t593c4ePh3+Hm6urm4+HZyLNAKSkoGhELCAgMDwoGCA8WGB0uvN/o6Oju8O3q7O/s5uDh5OXk4uPn6efk4NrKl0QuIiIgFw8KCAgNDgkHChIZGyI5zeTq5+nv8Ovq7+7q5uLh5ujj3+Xq6Ofm39HDpzwpISAgFg0JCAgNDgkHChMaGyE90+Tn5Obu7+rq7ezp5+Lf5url4Ofr6ufn4dfPvT0oIB8hGA0JCAgMEAsGCRMbGx4yx93k4+Xr7uvp6+7s5uDj6uvm4ubr7erl4dzTu0IqHx4iGQ4KCQgKEA0HCBEZGR4ug9Xj5OTq7+zo6+/t6OPk6uvn4+bs7enm5N/TuTwpIyAfGRALCQgKEA8ICA4XGhwkPdDi4+Lo7u3q6+7u6uPj6uvo5OXp6+ro5N/YwTwuKB8cHRUMCQgJDQ8JBwsVGhofMcXg5eTn7e7r6+7u6uXk6Orp5uXo7O3p5uPczGE1KSEeHhYNCQgICw8LCAoSGRodKq7b5OTk6ezr6uvr6ubi5Onq6Obp7O3r6ebf1cJILyUgHhkRDAkICQ4OCQgNFRkbIznK4OTh5Orr6enr6+jj4ufq6uno6u3t6ufh2MqVNSchIB0TDQoJCQ0PCggMExcYHzK62+Lh4+rt6ujq6+rm4uTo6uro6Ovs6+nj2suOOSwjICAYDgoJCQsPDAgJERgYGymm2eTk4+jt7evp6uro4+Hl6enn6Ovr6urn3s22UTYqJCEZEAwKCAkODgkIDhUXHCg/zuTm4+fs7Orq6eno497i5+fm6Ovr6uno49rJaD8zKSQcEQwKCQgMDgkHDBQWGCVNyt/l5Oft7ejn6uzp4drh6Ojk5ert7Oro5N/Tp0A0KSIdFA4LCAgLDgsIChEXHCU3v9/m5Ofs7Ojp6ejo5t7c5ujj4+rt6+no5t/TpzwyKyMcFA4LCggKDg0JChAWGyc7ptrm5uXq7Orq7Orn5uHe4+fk4efr6+nn5eDVskM4LCMgGRENCggJDQ8KCQ0VGyM1ZtHk6Ofq7evp6+vp5+Ha3+bl3N/o6ujm5N7TxJo+LCUhHBUPCwkJDQ8MCQwTGiEuVs7h5+fq7ezp6evq59/X2uLj397j5+jo5eLdzZ9TOSUfIBsRDAoICg8PCgoQGx8lP8Tb5ejp7O3r6uvq6OXd2ODm493j6Ojo6OTf3dJQMCofGBsbEQoICAkNDwsJDhkiKTdg0+ju6+nr7e3v7uni4eHi5OPg4eTm5uXf1tXRTyYiIBgVGBcPCgkICg0PDAsRHi0yQMvm7/Du7/Pz8vLx7Ojo5+Lj5uHZ3+Xf0MrNvTojGxkYFRISEQ0LCQgJDQ8NDhYgJTjM4env8fHy9PTy8e/r6efk4+Ti3Nzg4NjLtkAoIR0XEREVFA4KCAkLDg4LDRYjKS9l2erv8PDy8/Py8vHu7Ojm6evm3uDk49/WvWxLLBwYFBARFRMNCggHCxIPCg4cKS9cy9vq8fDu8fPy8PDv7erm5err4dTa4dzKkD8yJx0XEw8NERUSDgsJCRAYEQsRJTc0VM/i7PDv8PP08vLy8O/u6eXr7OLS2NvOoUIvJyEYFBQRDA0UFxEPDQsNGB0TEB1BZqvS4ejt8PHy8vLz8/Hw7+zl5enjz8LLvDspIh8cFxMRERAPERQTEhEODhMdHBYaL4C60N7l6u7x8fLz8/Ly8vDt6ejo5dzQyr5LMSkiGhcWEhAQEA4OEhUTEhUVFBgiJiYzXr3U4OPl6+/v7/Hx8PHx7uzs6eHa29OtRzwuJSEcFxUUEhERExMTEhIUGR4iISAjMUtaer/R2uLl5ebr7u7u7+/u7u3r6OTf2tjRrD88MyQcGxkVFRYUERMWFhUXGxsbICgvNEBLRlS/z83K0tvf4OHh5Ons6+jo7Ovo5uXi3tvUvE9HOCYeHhsXFRcXFBITFhgaGxsfIyMjLEqeiYGZjqzH0M/S2drZ4Ofo5unt7uzr6uno6OTb1tXJbkI3KiIgHRkYGBYTExQVFhcbHx4cHyYqLTlaYlWRrqu90NTPzdjg4+Pk5+np6enp6Ono493c29G7dUQzKyUfGxoYFxgYFRUZHBsaHSAjKzEsKjVITF25xcHDzdLT1tve3+Dh4uXp6ujm5+rp5+Xj3trUxXxHOSsiHhwZGBcXFhUUExUXGBkdISIjJikuO1FYXKTD0NLJwNDe4NvX2+Dl5+Xj5+vr5uPk5OTi3NDFv4w3KyUhISIeFxYYGhkbHR0cHiAhJTE2MDVMVUZRkqG8z9DH0NvXw8rd39fX4OLe2djb4OLe1tTa2MRxobNSMSkqKSQfHiEjIyAcHCMrJiEjKzAzNjIvSMGuOD/F087My8PI2N3Xz9PX19XT1Nzg29Pa4+HTzNTX08y6WktHMSMiKCslIB4dHR8hJCcmJCYqJyMnNEFGT0MxNLDOwZ7I2trMvc3c4NvR0tve2tba3t3Y1djb1ca9w7xWOzY0MjAqJCMiHh0jLCghISQlKjg5LjBDRz1ty8qrrcvR0NPX1tbY08nM19rV0dLU0tHR0tHNyMjEajk+X0QsJiglIicvLSMfICUtNjkzLzA0OT5GU1VMWauwocDV1sKbx9bW1NbW0MjDv8fU1sq3vMTCxMnDqWxqYGJtTz4+PzQtMj08My4rLTc9NDJFaz4vMkulpVRBS5yXV6vLzb26yczDvcbQ1tbOvr7IysbHycO4usTFqklPtb1bPUZPOC4xNTM2PTYsKSorMDs7MDE6OTE1SH2geUI9qMy+RlbIz8jIzMfDyMvO1dnQq5/Hz8i/wcjJwre4vqZHWMfObiwsVsBlLScyRD0wLzc8NCsoMEdMPD95kkVFrcS8dEhFc8PLwZVSWLHKz8vGx8W+vL/Cy9PQuW2pubKzup1DRajBvHA5MEC+xl40NUNQRjo3PUdBNzc/QTs7R2uKTjkzOEqSr61tRkNlvse6fKXGy8Czv8bCvcHGyMi6XV3Bz8q2Y0RCmcfGoEhDRUdGQD9IU1BVdV5COjg3Qqy+ZTg3QkdNWE9HYLKuamNyV1arva9to729rK/Dx7JYp8vQwGBZs8TAo26rt55WcayiXFBPUl5gTUtymVNIUk9BRF1fTFRmST5Pp5xPRk+ZuLFRRGGljZW2s19LV2yYtryqY3abYUtRn7euW1KpuoxEULG6q2pLSqvGukY+frq6vL+nQjtcvcK0XUM/S6G1plpQU05Rl7e1mmFUTFOfuLabUkpXimNQlcHAXz9Hc6KimYGRomVDRJy9s2ZTWoGhk1lZm6JhW6Oyo2JaaKGwpm6Ss69ZSFehrqmTZGWGkZOXa1FaqqpSRm+wn2F9nW5UUVJXiKSNZY2dZFNwrrKqo41dXpGTWleesptQSVF1r7qygFdOSVWvvKlcYpGEdo9yWWSira+uckVHoLisgG1cUmOelnafq5ZdYo6MZmCEpqRkU2+pomNZZoaVlnVojqB4WGSfoXhmbnV5g3hlYGh5i454ZnOgpYJcZ5iTZmeWo5+ZgGBgk6SalaObXFiYq3hLSmGmrp5YTFJtlY1nW2egq5tlZZCcl5efpaedY1RrqqtyVVdhfaOomHRxX1BUj6SUcWZaWo2nnX2GjHaDnZ+Sh395iJCBh6KmjWFcYICrr3lRWWpaVXafj2pmaJGro1lSnLSpb2d8j5N6YGihqp2EeGRWVWSYqKNuWmJuZGWCiHWUqaaFYltch6ytj2d2dF5egZaPj5F4aneBamydqaGMemtiao6NdIKXhF5YYnmQlZSXnJVsYXGUj21gYXWWiF9dg52am6CUbnCFc2iAnqSno39cYISTkJiZeF1XXG6MiXBnYVpYXmmGnqKZk5uZgo2ho5yfnWxXXHSSoKqrqKikiGZudV1PSkdHT2F5ipGLhZmilnaPop6LkaCmp6KMbpCoq6OaiWRaYXd3Y1pYWFlcXVxjgpJ+dZOgn5mPcmyUpJpxc5KPcm11jqCkk3GCkGdWXImhoZFqY3CFgYmWjm5tfnJmb4qIgJCYkYV2ZV5njJF6c4KDdXaJlJmdm5GGg3x6kJ2UbWd4hXNxhIqAe3puZmdudHZzbW15hXt1f42OiIKEj5eXkpOUjXlycG51iYp1b3qJiISAf4aMhXBnZ218jI6Lj457bGtwd4eTlZGNgnJwe4WGiYRwbYGMenOIkYd3eYCIj4x6doaLfnV3ent8eHmHj4V1eYB3cnqHh4SCe3d8goCCiId9e4B+fIeOiX9/hYV/e3h3eXp4eH2CgoOFgXl6hYqGfHZ1eX9/e3yBg4WGf3d8i4t+eoSGgoGDfHl/hH97e3t4d3h8hIiEfYGIhoGBhIOAf3t4eoCDgHx7f4J+eXyGiIF8f4ODgH5+gYJ+e32Bfnt7fH+DhoSBgYJ/fH2AgIB/fXx/gX59f4F/foGDgX5/gIGBgYGBgH9/f39+foCAfn6BgoB+f3+AgYB+fX+AgICBf36AgYCAgH9+f4GAgICAf39/f39/gIB/f39/f4CAf4CAf3+AgICAgH9/f4CAgICAf39/f39/f4CAgH9/f4CAgH9/gH9/f39/f4A=","f4CBgoSGhoaFg4KAfnx8fHx9gYaLj5KUlJSTkY6KhXx3dHFwcXJ0d3h+hIWDfXdzcXFycHFydnd4d3x+hX95b2plYV5bW11iaXuUoKmvs7a2t7azrqWSaFpSTEpIR0dJTVRgg5ylqq6wrqqghmRXUEtIRUNDRUpRXnWVoaqwtLW2tbKvq6eioJ+anqSrr7GzsrCvr6uimIpoWlNQTU1QVVdca46boKSioJyae2FUTEZCQEA/QkVLVnaqt7/DxcfGxL+4rJdkU0pGREVHSUxSXoOhrK+vq6aZdFxQSEI/Pj5AQ0pSX3ihsLa6u7q3tbKupp2LdGx3k6Orsra4ury8vLu5trGropSCdGhdVlRWW1tZUElEQj87ODY1Njk+RVKCrrzDx8rLysjDvK+PVEY/Ojg4Oj5FTmObrre9vr25s6mRXUxEPz08PD1BSFNsm6qzuby9vLq2sa+tqqempqqwtbi6vb/AwMC+u7i2rppnVk1JRUI/PDw8PT09PT5ARExaeqO0vcLGyMjGwr2ynF1KQTw6Ojs+RVFspLS7vsC/u7Olc1JGPzw5ODg5PEJJWY2rt77CxMXFw764s66onZGRnKewtrm7v8LCwL24sKODXk9GPzs5ODc2NTc5PkRMWo2qt73Avry2rI9bS0I9PD1AQ0pZi6q1vL6/vr26tKZ7WE5KSUhGRUdMUFVeaoecqK2yt7q8u7u7vL2+vb29vby8uri0rqOXeFlIPzo3NTMxMTI2O0RSlLbCx8rLysfCu6pjST85NjU2ODtDUYauur/Cw8K/uKh2VUg/OTY1Njg7QElcnrK8w8nMzc3MysbCvLOsq6yqpJuXlotwZF1ZWFhYXnCYpa60ubm0p3JQQjo2MzIyMzU5PkRLV4ytt7q6uLe2tK6fd2ZdUUZCQkhSaI6ZpK2xsbCxsbGytbq+wsXKztDR0c/MyMKzckg8NjMwLy4vMTM3O0JOXGFlanJzaFpUUk9IQT4+P0RMX52zur6/wL+/urSvsbO0t7zBxsvNzcvHwLR6Sz85NjU2ODk6PEJIVmJnbI+epqCCZF9WS0I+PDw/Rk5el6exuby7ura0tLi7vsDFyc3OzczLycO6qWJMQjkzMDAxMzU5QE9hf56nmXJUQjgzMC4tLzI3PUNKXJqxusLFyMzQ0tTX2dra2tnX1M/GvaxiRz85OTs8PT9ETFBTU09IRDszLywpKCcnKCotMDQ4P0hOU2amusPJz9PX29zd3t7c2tbQx7ydVk5WWWGHo6+5uK+keU5DOC8qJyUjIiMlKCosLCwuMDI2PEiYvMjP1dre3+Dg397b1tDHvru7t7a5wcXFxcXBurBkQDUvKSUiICAiIyQkJCQlJigqLjZEZbLCzdTa3d7e393a1Mu/ur2/wMLGy87R09HQzcW0g0Y3MColJCMkJicnJygoKCkrMDdIgrLBy9HV2Nrc3drVzsG2s7Wxq7C9xMjLy8jGv6hTPzUvKSUiIiMlJSYoKSorKywvND9SpL3K09ja3eDh39zXz8vMycbFx8vQ0tPU1NDHuIpFODEqJSQkJCQlJicoJyUmKSorLzM+lsHL0NXa3t3Z1M3FwbR6Z5muvcTIzdHSz8i8pFY/MiwpKCgoKS0xMjIwLS4xMzU8TarFz9fd4eTl4+He187IuGBZa2CAtsTIy8zKwatQOS8oJCEfHh4fIiMiIyUjIyUmKC01QojA0Nje4uPi4d7VzszAqK+3t7/M0tXX2dnW0MayYUAyLCkoJicpKigpKignJygqLzZJq8XQ19zf397d18m7s3RSV3CVtMXP09XW1NHKuFg/NiwoJiYmJywtKyssKigpKy4zP2a8zdXa3+Hf3drSxLujSUFFTmi0xcrQ1NXQxrZbPDAoJCEiIyMkJScnKSclJygsLzdKscvV3OHk5eXk39fPyKpYcZSfuMjP0tbZ18/Gp0Y2LSUjIyIiJSYlJSYlIyIkJCUrNEWwydXd4uPk5eTd19THrbG1r7jN09TY2trX08yyW0MzLSwpJystKikqKCMjIiEjJiw0SrPK1t3g4ODd1cjCpUZFTERGrbu+yc/OycaqUUA2LigpJiUnLCwqLSolIyMjJCouOozJ093j5ufo5+Hb1c25ZnBhhKbDysvT1tbRycCXPjIvJyMlKCUnKionJSUjISElKC9ErM7a4eXp6ujn5d7TzLdHPkA/PG62tb/PzsfDvmk9NzEmIiEhICEiIyMiIB8fHh0hJys8wdTa4ujq6uzs6ebi2cSiWjxCV3WfvcXFxszNx8GvT0EyLCUiHxwdHRwcHx4bGxwdHCAmLkC50drg5urr7ezr6ufj3NPIwbWzt7/AwMnKycrMx7KFRzktJyIfHBoYGBgYGh0bGRscHB4mLka91t3i6Ozu7+/v7uzo4dfPx7WttLC0vb25vcLBtaZHNCslIBsZGBcVFhYXGRwbGRoaGx0jKjqp0N3j6O3v8PHy8O/s59/VzsO6vL7AwsXAwsS/v7NONiolHRoYFhQVFRMUFxkVFRcWFRkgIiyh0Nri6u7w8fPz8fDt6N/Y0srBx8nJzM7OzczMy8FSOCwjHRoYFBMTExITFRYWFRUWFxsgJz3F2eLp7fDz9PT08/Hs5uDXzMzMzM3R19XT2NnUzspxLCYiGBQUEQ8QERAQEhIQEBEREhYcIjW/1t/n7O/y8/Px8Ozj29bKw9DV09vg3d7j4t3b18FPOyYdGxgUExQTExUTEA8QDg4RFhkjVszY5O3w8vT19PPv6uTaz8/T0dPa3dvc3+Df3dPAmzclHxsVEhISDw4QEAwKCwwLDRIXHTfO3eXt8vT29vb08enj3dHK09bW3OLi4+bo5+Tf1shcLyQdFxQTEhAQEQ8LCwsKCg0SFiBJyNjm7fDz9fTz8Ori28y9zNHO1t/f4efp6Obm4te+Ri0gGhgVERESEQ4LCgoJCAoOERgvpL/d6+7v8/Tx7eri1szHyc7T3ubn6O7w7ezt6NzVyDwmIhwVExQUEQ0KCQgICAoNEBkrVsbg7fHz9fXy7uvk18/LytDW2uDl6ezu7ezr5tzMkzIlHBUSEhEQDgsICAgHBwoNEBo0ktPo8PP29/Xz8ezg1c+taMnU1eHq7O/x8O7s59vMiSseGBIPDw8OCwcGBgUEBgkLESQ7seXx9Pj5+Pb18Obezpu4w7nR4ebq7/Dw8vHs6OHJSSwcFRQRDw4KBgYFBAQGCAgQHSVJ4u7y9vj49vTw6NzOvLW8ydji6e7x8/T08/Ht5dBcLhsTEQ4LCgkFBAQEBAYKDBMmSsbk7/P2+Pf18unazaI9UbfB1uXs8fX29fb29PDlXBkMBgQDAwMFBwgLEB2L3ebq7Ozp4tjPvVJCPDu83d/SrzgsLCYhNs3a4OXk6vT49/by5cs8GhEPDAsOERIePFW4tCEUGRcNDRcdIFDU3+74+ff08ezftTEkHx0fHyfD5+zq6N07HhkSDRAXGRsrU83p8vPx7ufVWSsfGBUVFRciptXd5eBgIRsVERMWGilKpdnt9Pf49fHt4LQ8IhQUGRUUJ8HT4eXDIBsbEw4QFBcdLa/d7/b39/Xy6t/DMB8aFxUVGiuSz9zYPh4bGRQUFhcdNMfe6fH2+PXu6OC6LiAXERAUGBspyODezkYjHR8bExMbJz/K3+vz9vXy7OTf10EdGBYVFx8sTtfp4jYfKyESERYTFis/Rd3x9fTz8evj2ck0GRYYExEdSb3Y4tMzJCAZFhcaHiIyxd7q9Pj28u/q381FIRcTEBAUJbbS0dDCLhoWFhUUFhskNsnn8PT29fDs6+TALx4VERIXJKXb39a/QyAUFhoVFB0kJ8Lo7vP39vLv7eO+NSESDREYHTPY2T8qJRMMEhUODxkhKtLs8/f5+ff08uvbWSITEBYdI2nWuSkdFA4RFBERFhwpvOXy+Pr5+Pf07+GhIxUQERMXKrFKJRsTDhEVEhAVGyE42O31+Pn39fTx6MUrGxUUFBYltXIfExAQExYSERosOkbS7/n6+ff29vTrxCshGhUSEx5AORsPDA0TFA8PGCMsSNTs9vr59vT29ezIOCgaFhgYH2yqGw0NEBISExQYJEFjye34+vj39/Xy69UwHRcUExUfODEYDw0OEBIRFB0nMGXc7/f5+Pf29vPqzTsnGBITGSEzOB0PDA8VFBETHigvUNju9/n49fb29OzXTSseFxUYJTwrFg4LDRIVERAYKDNE0Ov2+Pf19PX07txcLyEZFxsoMiUVDQoMExYREhwqOMHi7vb5+Pb19fTv3UgoIBgUGCg/KBMLCAsTFxEPGSs3k9zu9vn49fT19fHiSyIdGxkYHjVIHgsGCRMbFA8TIUXJ3ez2+fj19PPz8eWSJRoTExsnMDgoEQcHER0XEhUeLLne7PX6+fXy8/Ty5r8xHxUSFB0wUi4SBwYNFhUQFB8wTc7o9fr6+PPz9PLp0kAjFxISFiNRbBwKBwsXHRMPGDGVxd7v+Pv48/Dz8+zWPycdFRAQHE3CNxMIBxAjGg8RHjN71Oj0+fr38fDz8+rOMSQgFxATIYnJKgwFCBUgFg8UK7nM2+74+/r07/Dz8eI8IiEcEw8RIba7HAkFCRoiEw8YOsbR3O34+/rw6PD0799FHh4qHhEUO9W/HQsGCh0tEwwWRMDG3O33+/ny6+7y8OA4Hh0dFxIXNsqiHAoGCx4nEw0UNMrN1+v3+/rw5u7z7txGHxwkHhMUQ+HXJA4IChs+Gw0RJ5bB0uX0+vny5+nv7uK1Jx8jHRETNNfSOBQJCBEqJxIOGUDA0eHv+Pv36+Pt8u3UMiIhIhoSFDzd1igNBgkgqR8NDR+4z87f8vr68eHo8vHltSglLSMUEB7N4MQaCgcQQEUUDBMuvsfR6fb69+nf7vTv3EUlKDMeDw8m2NtDEwgHFbs2DwwaQ67D2ez3+vXk3vD17tE9Nz0tGBAVNNfbShMJCReqPBINGkqyvtru9/nz4uDx9evBODMwJhcPEzHQ1EwTBwgZsTARDhs/nsLc7ff59OPk9Pfrhz64XykZEBMz1s83FwoIEkRDEwsVM1KE2Oz2+PPm5fL262k3xIsfExASJL25Nh8OBwsmsRwMECVWvN7s9Pj37+ry9vLaZMTFLhkSERyvzVAmEQcIGqkjDQwaQa3T5/H3+PHn7vb15T82xKAeEQ4VOMdiKxcKBxJENRIMFTi50OPv9vn16uv19+7FSczIKRYRER6GbDAmEgcIHr0iDQ0fb8ze5+/2+PHn7vXy4o6gwTUcFRESIl9KLhkKBxJwUBQMF0jDzODt9Pfz6uz19uq2YNXKIxUSERcuPzMnEgcJJNAoDQ4lxczS4e729+/l7/f03lXJ2UwbEw8QHURGMh4NCBGkyBsNFEHS0drp8vbz7e309e3PttnPJBMRERUkODovFwoKHctGEw4dtczN4e7z9PHs8PX05LDN20UYFBUSFSM9hzMRBwtE4SwMDTDXzc7l7/P07+nw9vHNRNjcKxMTFBMZKkJGHwwHErrFFwwWpM221+vx8/Hq6vP16KjC4MweFBYVFB42fjkVCAoi1UcRDibT09Hh7PL08Ojt9fPesNrhVxoWFhQYJz5IKhEIDDPdOA8QMdTZ3+Xo7/Tx6+/z7dbO4tsoFRYWExglNDQfDggPa9wmDhRD0trj5unw8u7s8fLnytPjzx8TExESGicxMBgKCBjWzRgQHq3U3uPl6/Hx7O7y8ODQ4uVLFhQXFBIXKVo0EggLLN1NEhEv1tnW3urx8u/s8PTw39Lj4TMVFhcSEBgzbSMOCRBB2DsUFDjd4Nng6+/w8PHx7+jh5OXKIRcYFxIRFi95IAwJFbvTKhMXTt/h2Nvn7/Hw7+/u6OTl3lYiGxYREBEYKTYbDAsbyccjGCa81Nrg4uTr7+7t8O7i2OLjsx0XGBQQERkuNBoNDBzM0CUXKNDd2Nbb5e7w7Ojt8Onc29ujJB0aEg0QIDcrGREQHLjTOh8sxtXW3ePk5unr7O3s5d/f27wqHBgVEhIZJy0gFBAZdNNMIyqy1dzd2t7o7evo6ero5N/SYi4jGxMQERkkKiMXExxPxpA8PEKu2ODa1d/o6unn4+Hj49y0LSMfGRMTFx4mKB4WGCmdxLtBLk3Z4dfP3ejq6eTg4ubk1YU9MyQYFBUYGh8sMCEYGzfW2ocpONHf28zJ3enr49rf5ePayqw9Jx4bGRYYIC0uJiAdJIfWyjw4utXX087W4+nl3Nvj5d/No006KR4XFhkgKDEzKiEjO8TMskVKwNPPwMbX4OPi39zf4dzQukUsJCEbFxcdKUA9JyAqkMe+aUZWvszIvcHO2uDg29fZ29nRqjMnJiMcGBsiKCs4STovOaS+vL2yXW3AycjN1dja3d7b2tnSyLM8JiMkIBodKTxISEI7PXPJ0sVPTsDMwrzHzdPc3tXO2d7Ts6ynNiMhJCIeISk0SHxKN0vGzblypL/HwGVNwNfWy8fQ19jTxbGcSC8lISAgIiQsPlxWW6/Cy9LQtE2ixsF/RkJ9zdXEbMfc2b1jjEgwKichICUpJi+xzcCzydDLy9DKmEE9QEZVXVBZvNDU0M/PybaiVTEmKS8rKDE8PWnLymKS1Ni6S6a9pmVKMzW0zaZBv9rXw73Jx7iURDMzPDwzMj5MV67HxJybx8yuTGyhSTg5PUOgv6uQy9rUvr3MyrVdPC4vPT4wMENjXHCvuLm6rlpLSj81MjM0OEVZdZacq8LOzsXAxL6aX5uoYkdFTmB/clt/v8vCZ0hbj1xHPjYyN0pTRkqct7fAzM7JyMrFuritUURVWT88X5xLQmSpiFlWUViWYzs2S4lEMjRCS0VETm+quL7Cx8rLx7+6wse8cl+jq5aElIhnaImemV5NUl9MP0FKRD5AREZktKtPV7zIwr/GycfDu62qsa6giVJARaa9pUI3P4axZj8/UVpMQjk5WLqjPj6cvLu4r6LA0cyDWsTNuFBSnrKbOiswXK5KNjtbqqNTRFKkn1RIS1JXU05am4VMTqC2trSxs8PKvmOew7pNSJ+wn5yLVF2srGNaZE5JlbefU1+ZhVlNSVeosqKgtLepdmJxnZtsfqqfVVuno11oo4RWaoJORlyGUEFARnq5rkQ8cr2wUk2YvsOuUWXAxI5FZL7AoFFZmJ6QlpmTpa90R1a7wZNKVYVwVEQ+T7GvSkKdvqhJRoW9vnNBT7a5XUVZrKteR0tspJ5sU0lNmreqUUyPsqZYSk9xoYBYZKWnbFl9p6F3lLCuaVFemquyqmVisr2hS05/n52UXE+SvblgSWm0uaVRSpi7rFBUp6liVF95pLKjT0mTtJZQYquYSkVUY11ooK2rlllPZKqqbmWmrGVLUm94ZV9pqLqwVEuNqWVSlbavX1BxratxXYutsaNoXHCUdVlcj6WaYlVZbZedinWQmoBhXm6ZoXRUXZ6OTUlkmGZVYpGXkYFpbJmfaVmGqIZOUJSrkltcg5+aalpsqa+aaXyZjXB8mKKloY93ipZ7YGicqaSNb4elqIlieJ+dlJOFbX6ZknFtcm9wjp2WbmNkYV9ti42TnZR0jZ6CWVluh3ZkXFlZYHOFamJ6mpaAeHx6c3aTn5NreJuUaGFpeo+WjnZufJeXbmOEmn1gZX6Ni42ap6mhjnl5jpeHaHCZn45mXmiNlYRtanF5cmp3mp+WiIqTmJN0ZWyLj3VnbIOKcmJhcZOXh3NzdHN5g4aNkIFwdX50cYCLhH2Hi4aBhHpqaHWCfIiVj3p6hIaKjIWEioR+jJKPk5JzZ32Xjm9qcH2LjHttbXqBcG2GkHpzj5eLend3hIp3b32IfX+HfXRzbWp4kZKNhnhvaGRqipJ5aWtxfot/bW5/hoKChoeKjpOTjoqQjndudnlxcXd1dnt2c3p8cniJiYGIi4KGlJiRg4GJjYp9c3N7ipCQjoZ3c3V1c3qIiYaJjYV6eoKFf3p6fnt6hpCQhYKLi31yc3yGhnt4gIqHeXNxd4J9c3mLjX12f4qLhHh6iIt/d32NkIt7d32Eh4F2doSKf3qDhX55dHF1fXl1eX59e3x4foaAdXaDiYiBeoCCfXt+fHh+gXh2god/fICBfnx9foF9fH99eXuBgn16dnd7e3uAhIF9h4yKh4eEg4WIhIB/g4eGgX+Egn98fX+DhYSDg398fH5+eXh9gYODgIGChIWGgoB/g4SHhYSCf3t+goN+foKBf36BgH19eXl9goB9fHt7f4B8en1/fHp9gYF7ent+fn17fIKDf31+f3+CgX9/goJ+gYaDfn2AgYGBgH6AgX59foB/e3t8foB+fX6BgoB/gYKCgoKAgIGCgH+AgX9+foCCg4F/gIGCgYGBf35/f35+fn5+fn5/f4CAgH9/gIGBgH9/f39/f4CAf3+AgYKCgYKCgoKBgoKBgH9/gH9/fX1+fn5+fn9/gICAgICAgICAgICAf4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+AgICAgICAgICAgICAgH9/f39/f39/f4CAf4CAgICAgICAgIA=","f39/fn59e3l3dHFvbW1wdX6KlJuhpKanpqSgl4duYlpVUU9PUFJWXWd7laGorK2sqaSbhWdbVFBOTk9SWmmQpbC2u76/wL+9urWvp5l8aGBbW11fZG9/jpien52blH9pXVNMR0RCQUFCREhMUVdhc5Kfo6Slp6ahlntlXFZQTU5TWmaGoK22vL6+vbivl1pJQDs6PEJPhLPByc7Q0M7LxbqcUD82MC0rKywvNDpGYaq7w8bIx8S+tKNjS0E7ODc5PEFMbrDBytDU1tbV09DMxr2vflJHQkBAREtUY5astLi5uLOql2NQRkA8OTY0NDQ1NztASVZxnauxtLa4uLWtm2ROQzw3NThBWKzCzdPW2NjW0szAnEc4MS0qKSosLzU+TGqmt7/Dw8K+tJlZSD03MzIwMDI3QFSrws3T19ra2tnX0svBrmVLQj4+QUdTgrG+xsvOz83JxLeKT0I6NTIwLSopKCcnKS87XLvL09bZ2tnVzsGQQDEqJSMjJCcsNEN4uMbMz8/NycW8ql5GOzQwLSssLzQ+S22vwMrP09TU09LQzMfAtqmQaWFlh6m4wMPGyczP0dHPyLlnPzIsKiorLzZBXbDAx8vNzcrDtW5DNS4pJiUnKSsuMjlCVZ61vMDCwb25spxUQDYxLi4wMzlEYa2+yM/U1tfW09DNycK4qXxUTE1VY562vry1s7rI0tfUxpZIPjg0MS4tLjM7TrDI0NLT09PQy8ChSDkyLSspKSkrLjE1O0RXk6isr7GxrZxdRjkxLSoqLC4yOEFQmb3L0tXW1tXV1NPPy8jEvLSxsbG0trSwt8HIy87Qzse3cEQ4NDQ1NjpBSVadusTIysjDt4pKOzQwLSooKCgpKywvMzc8QUpfk6Gik2FOR0NAPj5AQURIUXKwwcnMztHU19nZ2djW087Kx8TAu7CdiZiotcDGxr+rX0U6NjY5PUNISUxYkK22urq0nVI/NjIwLi0tLjA0ODw/REpQVVxlaWVbUktISEZDQUFCREZITVh1orG8w8jMz9DR0tLRz83LycfGxcPAvr/BxcjIw7WOUUI7ODpDVIKms77FycnGwLefTzwzLywqKiorKywuLzE0NztCT2JtZFhPSUVBPDk3NjU2OD9Mi7S/w8jN0tTW19fX19bU0tHPzMjFw8C/wMLExMCuWUM7NjM1O0dXcp2tuMDEw72waUI0LCknJygqKywtLzI2Pk2HsLq8ubKnmHJbUElFQkBBQ0lTcqWyub/Fy9DS0tLS0M3Iw8C/vbinbV1haIOip39NPjcyMTQ7S569x8vP09bW1dLMwJlFNi8tLS8yNDY5Oz9FT1+AiWpTR0JBPjo3NTMwLSsrLC4xNTpFXqW7x87T19nZ2NfW1NLQzcjFxMXGycnDtZteTUlNYKW8x8zMzdDS0s/Kv55HMykkISAhISEiIyUoKzI6Q0xSUkxISUlISUpGQj88Ojk7Q1B3s8PM09jb3d/f397c29jUz8rCubWzs7e1lEY4NTMxMjY/Vqi5vsTM0dLQy8CWQjEoJCIiIyQnKi4yNz9Qpbi6u7isjmFVSkJAPjgyMC0sLTE2PEh/tMHKz9LV2Nna2trZ19TQy8XExMPDwbJYPzc1NTdAU6fCzdLV2d3e3drTxZo/LSQgHh0dHR8hJCkwOEeRsLa4tKd4U0U+ODMvKygmJicqLzdIj7bEzdTY2tzd3t/f3drY1tXRzszKyse1TDYwLzAyN0F1wM7U2Nzg4N7a0L9iOiwjHx0bGxwdHyImLDVAU4uvvsC8uK14UUQ6Mi0pJiUlJiovNkeFt8fQ1tve4OHi4+Lg393a19TRzMChPywlJCQmKzRJts7Y3eHl5ubj3dO+TzEkHhoYFxcYGhwfIykzQFWovMXJyMS8p2dINy0mIiEgICEjKDFFrMPQ2uDj5ebn5uXl497a2NXQxYg0JSEhISQpNmXD1N3i5urr6ufh18RSLiIdGRYWFhYYGx8kKTE/VKzBx8nKycS1hkk4MCkjHx0bGx0hKTVUuc/b4eXm6Orq6efj3drXz8OdPSkgHR0eIis7osvY4OXq7Ozr6OLXxFEwIx0ZFhUVFRYZHSInLztIqcfO0NDPzcStVDgtKCMfHBoZGRskMkmmx9bf5Ojq6+zt6+bg3NjUzrlBKR4ZGhwfJTBcyNfg5uvv8PDt6OHWvj8nHBYTERAQEhQZHyUuPXvC0djd3NjUy7VVNikkHxwZFxYWFxwmM0yzzdvj6ezt7u/u6uXh3dfLkDEgFxUWFxshLE3I2uPp7vHy8e/q4dW6OyQaFRIQDw8RFBgdIys7lMTS2t3d2tbNvYo+LyggGhYTFBYZHCEpUc/g5+ru8fLx7+3r5+LWUiEYFxcWFhkfLZDR4Orw8/Pz8e3o49muMCEZFBEQDw8SFBcbICc1YcTR1dbW1dDAUz03Kh8YExESFRgYGyVEydzl6e7x8vDu7uzp5NQ9IBwbGBcaHylFxNfj7fL09PPw7Oji16kxIRcSDw8PEBETFRgdJDBSxNPTz83Jv5RHOCofGBUTFBYYGyAtTsba4+nu8fHv7O3s6uXYUyYeHh4fJCw5sdTf6O7z9PPx7ejj3cg8JBoVEhAPDhATFRUXGh8mNmO5xMXAvrqUPCwlHxoZGBYWGiErOXPJ2+Xr7Ovs7u/w7ufavUMxLCssLjZQvNDe6O/y8/Hu6uXh2cE6JBwWExAQERITExITFh0mMThATHiqrZNIMSgkIR4bGhwgJzNGosrZ4ubn5+jr7e3r49GGRUhHPz9MncXW4env8/Tz8O3o4tnBPCQaExAPEBESEhMUFhsiKTE8QTgzNz85LSUfHBsbGRgaHyk1SJHC1+Po6+zr6urs7uzk020zLjQ6O0Wtzdrj6vD09vXy7ujh2MQ6IhkTDw4ODxASFBUYGx8jKDI8QEA0KSUkIB0bGhkXFhgcJTVWtM7b5Orr6urt7+/s5tV6SoWfgq7Ezdjk6+/z9vb08e3o49zMOiAZEw8ODw8PEBESExYbHyMpLSwpJSIfHBobGhgWFxkdJTVYuNHe4uTn6Ort8O/r5Ni/mrnBusDN1Nvl7fL19/f18/Ds5dzGPCIXEg4NDw8ODxESExYYGx4kLCslIyEdGxoaGBUUFBYbKDpCVcLZ4ubo6ert8PDt6OHQtbzJycjO0dnl7vL09vf39fHt597NQiMWEA4NDAwNDxEREhUYGiEoKy4uKCIcGhsaFxYUExUYHCMxXMbS2+Lm6e7x8vHs4tPIz9PNxszT2uTt8/b4+Pf18/Hs5dhvIxYSDw4NDAwNDxASFRgaHCAnKisqIRgXGBgYFxUUExYcIi6XwsfW4OTo7vLy8Ozjy7rU29fU1NTd6fH19/n59/Xz7+ri0DcdFREODQwMDA0PEBIVGhseJSsvMicbFxgaGhgVExIUGBojSri0xNPd5uzx8vHu5tC/1d3c1svM2+jv9Pf5+fj29PHt59pTIhcSDgwMDQ0NDQ4QFBoeHR8lLS4lHRgXGRkXFRQTExUZIzuIn6rC2OTq7/Ly7+bSx9jg4d3U0d3p8fX4+vr49vXy7unaPh0UEA0LDAwLDA0OERcZGRsgJCcpIxkWGBgXFxYTERMVGCI9TkGPy9nl7/Pz8vDp1tTh5ODe2dfi7fL2+fr6+PXz8e3nyyscFRANDA0MCwsMDhIWFRMVGh4hHxkVFRgaGhkWExQZHR8nNUJWvc/b5+/z8/Hq39ng5+fk4d7k7vP2+Pr6+fbz8Ovm2TUaFBEODQwMCwwOEBIVFhMTFhocHRkUERMXGhoYFhUZHiMsPVGaxdTa4uzx8vLu5NTY5ern5eTl6/L2+Pn6+vfz8Ozj1V4gFBEPDQ0MCwsMEBQVExISExYZGhcTEhQVGBsaGBgdIiEkNEtqucjL1ubu8fDt5dnd6Ozr6ert8PT3+fr7+vfz8OzkzDQcEw8ODQ0NDAwNEhgaFxMSExUWFRMRDxARExYXFhgdIiMlMVa2x9LX3eft8PHv6NvV4enp5ubq8PT3+Pr7+/n28+/o10YfFBAODQwLCwoMERYXFRQTFBUXFhQSERIUFxYUFRkfIB0cIjFIX67O3eXr7vDw7OLd5Ovs6ejt8vX3+fv8/Pr28/Dq2kAeFRANDAsLCwsLDxUYFhIREhMUExEPDhATExMSEhYcHxwcIzNGnMjY4urt7/Hy7+bf5erq6Ons8fX4+fv8/Pv49vPs4LslFRAODAoKCQkKDRETEhIREBATFBIPDhATFRQRERUbHhsbIS5EosLS3+nu8PHx7+ji5+zs6ent8vX4+vv8/Pv49fPt4LImFQ4NDQwKCQkJCxATEhAQEA8RFhUPDRAVFhQREBMcIBsZIjVFnc7a4erv8fHy8evi5Ozu6+nr8fb4+fr7/Pv49fLu47skFRAODQsKCQkJCg4SEhAPDw8SFRURDg8VGRYREBQaHRsbIi03V8nZ3uTs8PLx7+vk4+nu7erq7vP3+fr7/Pv59/Tw6ddDHRIPDw4LCQoKCg0SExAQERAPExYSDg4RFBUTDxAYIh4aITM6P8Lb3+Hn7fDx8u7m4eXq7ezq6+/09/n6+/v6+PXy7OPHKxcQDg4NCggICgwQEhERFRYRDhMbFg4NERcWEQ8THycfGyZcuLfL2d/m7O7v8PLu5N/m7Ozq6uvv8/b5+vv6+fj18OnhwiQUEA8NDAoICAoOEREQERQUEA4SGBQNCxEXFRARFyAjICAqR7vIztXe5+3u7vDy7+Xb5O3u6+nt8fT3+fv7+/r49vHq4LwkFRAODAsKCQkKDhISERETFBEODhMTDQoOFRYREBQcIiQkJzFHjL/U3+Pn6+7v8PDr5OTq7+/v7/D09/r7+/v6+Pby7uXJKRgSDw0LCwsJCQsQFBIQEBITDwwNEhIMCg0UFBERFh8lIyErUaqrzN/k5Onv8fDw7+3o5urv8PDu7/T4+vv7+/r39PHr4J4hFBAODQwKCQgKDhERDw4QFBELCg8TDwoLERYUERMbKCsjIzWivsvY4OXq7/Hx8fHv7ezr7O/w8PHy9vn7+/n4+Pfy6Nu2KRkSDgwMDAoJCg4SExAODxQWEAsNEhALCw8TEhISFRwoKSQpTsDJ1d/l6u3v8PDx8O7u7u7t7vHz9PX3+fr6+Pb18uzfujEfFhANDAwMDA4REhERExMQDQwLCgkJCAkLDg8RFxwhMFdQQarS19ff5urs7e3u8PHy8vLx8vP19/n6+vr6+fj28unUQiEXEg4KCQkKCwsMDQwMCwoJCQgHCAoLCw0SGBwhKTlUdafF0dPY4urs7fD09fTy8fLz8/Px8fP19/n5+ff39vPs3qklFxEMCQgHBgYHCQsMCwoKDA0LCQgKDQ0MDRMcIig8ts7X3eLn6+vq7fHy8fP19PHw7unm7PDt6Orx9vf4+Pj49vLs5dc5GA8LCQcHBgYGBQYJDQ4NDA4SFBQRDQ0TFxEMER4kISlZx9Xg5ebp6+rq7u/u7fDy8vLx7unn6Ojo5+Tl6u/y9fj49/Tz8u7kyigVDw0MCgkICAkKCwwRFBEODQ8REQwJCxEPCgsVHBcZJjtTyNjX1d/k4uDj5+rt7err8PLv6+zx8/T09Pb4+fr6+fj39O/k064vGA8MDQwLCgoJCQwODg0MDAwNDAkIDA8LCAsTFxYYI0TEzczU4OXk5Obp6+ro6u7v7u7r5uXu9PTx8fX4+fr5+Pj28Obc0Z8mFAwKDA0MCwkJCQwPDgwMDQ4ODQkJDRMPCgsVHx0dLKLL09bZ4Obn5eTm6u3t6+ns7u7t7Ono7vT18vP3+fr5+ff28+7k0l0pGxMPDQ4OCwoLDxIPCwoNDgwIBwcJCQgICQwODhEYHSMwR0VKwdnf4OPo7e/u7vDz9PP09vb29/n6+vr6+vn49/Tw59eoOS0kGRIPEBMTEA0ODgwKCQgHBgYGBgYHCAkLDhIWGiMwQXvG197h4uXo6uzu8PLz8/T2+Pn6+vn4+fv7+PXz8ezl3LosHBUPCwkHBgUEBAQEBAQFBgYHCAoLDxESFR0nME7E0dni5+fq8PLy8/b39/n7+/r6+/v6+vn49fTz7+nl4NBSMiYaEg4MCQYFBAQFBgUFCAwRFBgbIi02LyYjIiEeGRkeIyAdJDQ+T8bW09DU1dvp7+jW4/P18Ozx8/Lw7+vl3dLDnjIiJDc1JSlXwsvY3tvTzcPG2+PcztPh6e7x8e/u6+bk4tQ1GxMQEBMRDAkICQ0SEAoHCAwPDAYEBgwNCAcLEBMZJC04u9vi5OXm6Ozu7ezv8vTz8/X4+fr5+vr7+/v7+/v6+vj28+/q38MzHhYSDgsKCgoKCQkKCgsKCAcIBwYFBgYFBggICg4TFhklNTI6wdTS1d/j4eXr6+rs8PL09fb3+fv8/Pz8+/r59/Lq3sk3HRQRDw0MDQ0NDAwNDg0LCgoLCwkJDA4PERQZHycxPU57scfT19rh5unr7vDx8vPz8vP19vX19vf5+vn49/f08OrgpyYcFQ8KCAgICAgICQoKCQkJCQgHBgcIBwcJCw4SGiElNMDX3ODj5ebr7/Dv7+/w8vPy8fHz9PX19vj5+vr6+vr59vLs48w+IhUOCwkIBwcHCAkKCQgKDAsIBwgICAkKCwwPExslKzOF0Nrd3+Di6O3v7u7w8fPz8/P08/Lz9vf39/j5+vr5+Pfz7ebdwCsYDwoIBwYEBQYGBgcHBwgLDAkICgwMCwwOEBQaICgzSLnQ1tja3d/i5ens7e3u8PHx8fLy8vLz8/X29/j4+fn4+Pf07+jdylImGBIQDgwMDQ0NDg0LCgsKCAYFBQUFBQUFBwkNEhcdLZbK1Nvg4uXn6Ors7O3w8/Py9Pb3+Pn5+fr7+/v7+vj39fHr4McwHBUQDQoIBwcHCAcHBwcGBwcGBgYHCAkKDBAYIi1CsdDe5Obn6evs7e7v8PDw7u/x8e/t7vDx8vP09fb39/b19PHr4ck4IRYQCwkHBgYGCAkKCgoKDBAQCwkKDQ4NDhATGSIrQLfIz9vj5uTj5Ofs7+7t7/Ly8vLy8/Tz8O7x9PTz8vL09fTy7+zm3MpiLh4VEAwKCgoJCAkMDQoJCg0NCQcHCAkICAgLDhEWHys1UcfY3+Df4Obr7Ozt7/Hy8vLy9PTz8/T19vf39/j4+Pb19PHq381UKR0XEg0LDA0NDAwNDAsMDAoICAgHBwcICQsOEhgiKzm/19rZ3N/h5efm5urt7Ozu7+7v8fHw8vT19vf49/f39vTx7OLPjS0bExANCwoKCgoMDAsKCwsKCQgHCAkJCgsOEhcgM2O7z93m6enn6Ovu7+/u7/Dx8fDw8fDv8PHy8vP19vb29fX08evgy0EkGBAMCQgGBgYHCAkJCQgKDQwJBwgJCgoLDREWHSpTwc7c5urq6uvs7e/v8PLy8fDz9fTy8vLx8vPy8vT08/P09PPw7OLTyVsjFRANCgoJBwYHCQsKCQcIDA4LBwcJCwwMDQ8TGCQ8VGTF3eXl4uDj6e3r6ezw8O/x8/Ly8/Px8PHz9PT09PT29vTy8Ozl3MlAJhwUDgwMCwkICQsNCwkICw4MCAcICQoJCQsOEBUgLzI9xt3h4ODg5Ons6+ru8PDw8vLy8/Tz8vP19fX29/f39vX08u/n3cw9IRoWEAwKCQoLCwoKCgoKCwoIBwcICAgICgsOERYgMkJlzt7g4OXo6Ojs7u/w8fHy8/Py8fPz8vP09PT19fb29fPx7urhzUEkGhUQDAoJCQkKCgoKCgoKCwsJCAgJCgoLDA8UGh8pQbbQ3OPl5efr7O7v8fLy8/P09PPy8vHw7/Dx8fLz8/T09PPx7ebczVAkFxIOCwoJCAYHCQoLCwoJCg0OCggJCgwNDQ0RGCAoOKLJ2OPo6Ojq6+zv8vHw8vTz8vLz8/Px7uvr7vDx8O7u8fPy8e7o39TBNx8XFBAMCgkJCQkLCgsMDQsLDQ0KCAkKCgkKDA4TGR4mS8rS2uTo5ubr6+js8fHu8fTz8vT19PP08u/w9PX08/T09PX18ezo4ctGKh0VEQ4KCQoKCQkMDQsKCgsMCggGBgcICAcJDREVGyk8Ysfb4eLk5eTn7O3t7vHz8/P09PT09PPz8/T19fX19vb29PHu6OHTUiYaFBANCwoICAoMDAsKCQoNDAgGBwgJCQgJDBAVGR4oPrnS2dvd4ebp6uru8fHy9PX09Pb19PPz8/T19fT09vf29fTx7Ojfy0AkGRIPDAsKCQkKDAwLCQoLDAsIBgcJCggICg0RFRsgKDicytbX09rk5+bp7O3v8/Py8/X08/Ly8PDy9PPz9PT09vb08O3o3MVGKRwUDw0LCwsKCgwNDQwLCwwMCggICAkJCgsNEBMYICw9ZsDS19rf4+Tn6uzu8fLz9PX19fTz8vLx8vP08/P19vf29fPw7ObYujoiGBMQDQ0MCgoMDQ4MCwsLCwsJBwcICQkKCwwPExkdIitDtMrR1Nnf4+bp7O3w8vPy8/X08vHv7/Dy8fDx8/T19vb08u/q4NKoLhwUEA4ODQwKCgwODQwMDAsLCgkJCQkICQwODxAUGiEyTE+j0d7g4eTo7O/w8PL19vX29/Xz8vLw8PHx7+/y9fX29vXy8O3l2LwwHRYSDw0MCwoKCwwMDAwLCgoLCgkICQoJCgwODxMZHSEwXLLI1tvd4+fo6evt8PHy8/P09fTy7+7t7u/t6uru8fLy8vLw7enhzUsqHRUQDg4NCwsKCwwODQsLDQ0MCwoKCgsMCwwQFBYZIi1EvtLa3+Lj5ens7Ozu8PH09fT09/f18u/s7fDw6eLp8PLy8vPy8vDp3dKjKBoUDwwMDAsKCwwMDA0ODAwMDAwMCwsLDA4ODRAUGBsiL2HK1tzh5eXk5ujo6Onr7vDx8vT19PLw7ejm6Ofh3ODl6e3v8PDw7ujg0n0sHRMODAwLCwsNDQ4PDxASEg4NDxMSDw0NEBYWEREYJCszVMDX5erq6uvt7e7v7u3u8PLz9PP09fTx7ejl5+fh1tfh5+vt7u3t7OfezUUiFhENCwoKCgoMDQ0NDhEREA4ODw8QEA4MDRARERETFh4tQZnK2uPo6+vq6uvt7u7u7O7x8/Py8/Px7enl4+Pj3tfY4ejr7Ovr6uffzV4rHBURDgwMDAwNDhAREhQVFBMTFBQTEhISExMTFBcaHiIqQrzR2uLn6urq7O7v7+3t7/Hy8vPz8vLx7+rm4+De29fY3eLl5+np5+PcykUoHBQPDQsKCgoLDA4PEA8RExMQEBEREBAQEBEVFxUWHCMsQq/H1+Pn6ezu7ezt7+7u7u7t7/Ly8fHx7+vn4d7f4NnLzNvk5ubn5+fk28A+KRwTDgwLCgoLCwwOERMUFBQVFxgVExQYGRgXFxcaISMeIC+r0Nri6e/z9fb29fT19fLu7ezr6+ro5ujp5d3Sw7rExJNCSK3K1tvc3N7bzGU0JRsUDwwLCwwMDA4SFRcZHB4eHRsbGxkYGBgYGBkZGRkZGh0jKzdky9/p7vDz9vf49/b08vHv6uXk4NnW1tTPyszT1MqzpqRgVZina1leV2OzvqdQR0AzKiUjIiAcGhwhIyIiJy0tLS4uKyopIx4eHhoWFRYWFRQVGB0hJzedy9vk6Ozv8PHx8fHv7ezp5uLe3t7d2NLR1NbW1M7Aq5hbQj5LVEhKcqSvwsvGurKURDQsJSAdHBsaGxsbGx0gIiIfHh4dHBoYGBcVFBUXFxYWFhgjNDIuX9jj5+rt8PP08/Ly8e/t6ubi4uPh4OHf3uDi4NzZ19TNt1ZWsb6qVWi4xMTBv7/Bt1U5Mi4nIiAeHBscHBsaGxwbGRgXFhUUEhISEhERExYXGBgZHi9MPji12+Lk5uru8fLx8vLy8O/u6+jn5uPj4+He3+Dd2dbT0MeZOzAxNzozLC45REVJXINxUT40LysmIh8dHBwcGhoaHB0dGxsbGxoZGRgXGBgZGRodICIkKTNMssfT3ubq7e/x8/T09PTz8vHu7Ovo5OHg3tvZ1tLQzsm/tJlLNzAxNjcxLS80NzY2NzczLikmJCMgHRsbHBwcHB0dHh4dHR0bGRkYFhUVFRUWGBocISUnLkKows7W2+Hn6uzt7/Hx8fHw7+7s6ujm4+Hg39zY19fU0NDMwbOlWz43ODk4NTQ4QktMTVqImHJPPzg1LygjISEfHRwdHR0eHh8fICAgHx4dHBwcHBwdHh8iJCcvRKrDz9nh5urs7e/w8PDv7uzr6eXh3tvX1NLOyMfJx8K/vrewrWhAODo7NzMxLzE3Ozg4QE5NQz87NTEuKiQhIB8dHBwcGxsbGxscGxsbGxobGxsbHSAiJCcrNVW8ytLb4+nr7e/x8vLy8vHw7+3r5+Ti39za1tDP09LNyMS/wMCnQzg5OjItKykrMzQyNj9PVEpGQD06MComIiEfHBsaGhsaGhsaGxsaGxoZGhoaGxsdHiElJy5GnL/O2eLm6Ovt7vDw8PDv7u3r6+jl5OHf3tvY09DT0ce7raKhUzcvLy8qJiUlJigpKi40Oz89QUZBQDkwLSomJCAeHh0dHBscHR4fHR4hIiMjIiUmJyoqLDA1SIetxdLb4eTo6+3v8PDw8O/v7u3r6ejm5ODc2tnV0czGvbKvp1tCOjcwKysnIyQkIiMkJSgqLTAxNTYzLy8uKCUkIR8eHBwcGhocGxwdHR4fISIiIyUoKSotLjE3PUigwMfQ2+Dj5+nr7e7u7+/u7ezs6ufm5OHe2tfU0M7Gvr+0sLV0UFhWSTgyMy8tLyknKzAxLzI9P0VhT0VPRz46NS8pJyYiHyAeHBwcHBwdHhweIiIgJScnKywuMjU+RUecvcXP1tzg4+bo6ezs7O3s6+vp6Ofj4N3a2M3AwrupoZdeRVutVEdOQEFAMjAsKSwpJignKDA0MzVAUVRWU1FYSD4+NCsqJyMhHx0dGxwdHBwfISElJiYqLS8xMzU3PUpXmrnG0Nbc4ePm6err7e3t7ezr6unn4+Hf2tTS0Mi5vsS/tKy3v7Snn1tIPjs6LigqLCopKissNkM/QkpWpYxTUD48PC0mJCEfHRoZGRkZGBoaGx4eICIiJykkKC4sMDQ1Q1+xxs7W2+Dk5+nq6uzt6+vr6efl5OPf2trZ1tXQzNPUzcrNzsrEwKtWTUU7MywrKywwKygxNDZDPTg+Rk48MDAtKysiHR4gHxoYHBsbHhwcHyQnJSYuLjFAPjlCXK+1u8rQ1dvd3+Lk5ebn6ejn5+fm5ePj4d7d3NjV1dPPycbIxby2rquvYkJFRDQuMzMqKzEuKi8zLysxOy4pMTApKSckIyUjHh4hHx0eHx8dICUhIiksLjI2PERZj3ekwMvLydLY2Nve3N/i4+Pi4+Xk5OTi4eLj39rc3NjV08/Nzc3Fsr7EsZifXktTVj01PT41NDU0MjU3MCwxMywoKiooJyYkIyMiIiEgICEiIiIkJikqLTI0N0BET2uHqLG2wsXFycvQ1NTW2Nnd3dze39/f3t/d29vY1dXRysfKzMK4xMbCvrSzt65sSEx8VD08QD40MDMyLSopKikmJSYmJycmKS0rJyozMisrMjIvNTo0OFabUU+ywr/Ey83Q1djW1drd2tfZ3dzW1trZ1dLW19LP0M/NycS8sa2neVVFPT48NTAwMjAsLCsrKyspKSstKyosLi8uLS4yNTc2Nz5KUEhKhbCro6qxucTIv77N0szJ0NHLytHPycrMyMjOzMDEz83AwcnEsrW+rllQXmRNQT09QEI/ODIyOjoxLTE2MjAzNTQ2Nzc3ODxBRUhITmBjaKWuo6zAxb28yMzKzM3Ly9DU0s7NztHSzcfM0MzJzc3DwszJubW3gVenqkM4SU84Mjc3MjAvLCwtKygpKScoKykmKSwrKSsuLzEyMzhAQ0Vco52guMC/wsfKzM/OzdHV1dTW1tXW2NfU1tbSz9LRy8rNyMHAvq6otadQSFhcSUFBQD9AQDw3NTk+OjU0Nzk6Ozk6P0VEQEJJUVBLTWaRY1dsjm+Ep51haJuAW2eSem2Vlmdsoqmbh4qOjpOOal9ynJBeXY6elJGUlKe0r5ilta+jtLurlK2zpaawm1+ds5lZeaaSanxvW2F1aVpVVFZZVlFRU1NXX1dQW35/coCDkKqyqaO1vLextru6uLe4vL26t7q7t7a6tq2usqd0aIKJY05FR0xIPzs7PD06NjU4OTc3OTg4Oz88Oj5FR0ZGSlNwjHKMrbe4uby9v8TGxcTGyMjJx8XGycjFwsLCwL24tLW1rph5gHhdUExNS0VCQUA+PkBCQUFBQURIR0NGU1lPTFl4iYaHkaWxsqustbm6u7m1ucC+tLK8vrauq6agoppmW2VmVU1OUE5IQ0JFRkE+P0JCQUJERkhIR0hPVlhZXm+Zo56aqLO1s7S1trm8ura3vL69ubi5u7q2sq+sq6ecg4GHaltaX1xTTUxPUEtJTVBMTllaUFNlYVZhhWtll553jK2vpamysrK3tbG2u7ausLKvsK6ajaelaGKPbFFUX1FKUVFGRU5NREJEQ0RFQkBESEdHS01OVV1cY4aLg56ppaGrsK2tsrOysbO3uratsbq6srG0s7GyraetqXRnoZ9WTV5pWVhaUVJvcFBPaXtfX2phXG2DbW2DfHucpJuWpa6rpqqwsa6rra+uraymoKSkkXeOjmNaZGtbU1FQUFFPS0pKSUlKR0NGTElFR0pISlNTS05ibVxbbIiWnpqSo7Cvp6qxsrK2ta2vuLm0sra2s7S2sqyvsamco6mij4yTinVwbGdobGddWFpiYVdUWV9dWFhbX2RhW2B4fWhrho2Mmp2MiJ+ilZSgnJWeoY6BnqSUgJCQh5KQb2h2bVtaYl1VVlpUUFRWVFNWWVpXVFVdZ19WVl1rdWRbZ5aXeomgoZqhp6Wor62kqbCspKyzq5+nramoqqWboaijlpidlIeGe29sZ2ZoZFxbY2piXV5eYGxqWlptfGNcZ3FobIV5a4SZkoeVm5KLmqCalJSNjJmckYCDio2Og25tgoZtY2JjZGllW1ddZGFbWFhbYmRfXmNmZGZta2p5hnh3f4aUnZyUlZ2hoaSknp+np6KjpaGeoqSfnaGgk42Zm5GLi4mIiYJ0cXRuaGxvaWRkZWdqaWVnb2xnbnRsbHmCeHJ4gYCIkImBkJaPiYyQkZGVk4ODkYyBh4J0eYR1aW16cmdobGZla2liYWRmZWVmZGJlamtnZ2xwcXV3dXeCi42JjZSVk5aXlpmdnZqanp6YmaCfmZmamZeXlZOSlJKKiYmCgoR6dnp5cGtvdHBrbnFsaW1vbGxycG1ydnFudHt7ent8fIWHf4SNjIaJi4qJiouJhoqMh4WIhICDg316enp3dnd2c3V1cXF0cnBxcW9vcnRzcnN1eHl2d3+AenuCgoCEh4aHiYmJjI2LioyOjIqNjYqKjIuJiYqJhoaHhIKFg35/gn99fn17e319e3p7e3p6e3p7fHx7e3x+f319f4B/f39/gICAgYGBgICBgoGBgYGBgYCAgICAf3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/","f3+AgH6AgX9/goB+fn5/goB8goJ3eomAcn2KenqPiHKDkX55kIt7kJeLkZ2UhZeYen2ReGqDfWBjeWhcZWxfZHZmYHuJanaWiY6loX6apotyo6R7lKeSbZqbZWOEaltjaFxYWltdX2BpcmhoiIlsfZ2dnaenoaeqoJynooOWpZFul5JdaJxyWouXV1RxZldwkGVunIttj3tcbJNrY4uLb4aNaGeLkXZnZ29nW2FvYGGbnmdyn4RklaB/j6innJ+ilGptmZZhaJ59VnGZWlyop3WfrZORq5tuoqV3nrCXZp6aWWSebFeFmFtZimNLVHlaTl1dSk1mVUpjiVNXnYten61vZq6ymZ2vp4qhraKarK2WnquNZKKlZ5e0oGirr2d2q4VdpKhia6KGXmZlXWNiYWdZT11tVVNkW1iKeFBXelVLXmJPW5NgUm+YamaRjnOVpZ+Zp6ufmaCUjqSgbpiuoJWztJumtqyesrSnq7GmoaFoXHVkV3d9Ul6iXkhcZkVHZlNFWXVLSWdcSFNsUE6YoFVcqJ5nn6hzjq6bZ6SrhZqumo+0taCquK6dsLOWeaemgJqrj2CZoFpbll1KbJpRVaJlTJWdRkymXEJqoElOp3xNapBWX3xTT2lmWmRkcaSZaqWuhJOtk5G4tZKwupiWt6RdrbeJn721n7a4dmusk1BppmNWoJ1RVnRHPExWQkdmUEqDZUFET0FAUVBIXoxnj55kaJZgWqCedKy1oa2+tJm0u6mnurmyur62s7y6rKy0qY6krZhtkpRjZpyGUleMX0pcj01GiIpCR5RRPFWTQD6OZjxKl0k+X2xFS2lQSWNmTVV8eH2cmJqsq52qtamNrruzrrzAtrW/vK60u7GsvL2urbitbHGAX2F5cn6Sa2iKWklUWkpQclNKanZSXGNKS1lKSGNfUHeWVmGGTUp8aFKXqXCZrX1lk1tUoJhVmLFqYaZqTYSRS1ipdVamrmqUtaNqq7SanbSrmrO2mJKunWSZn2R6ppV6mXphe2hQV21bWoOBX2R+dnCSoI54q7OAd7iwYrPBblW7pz9muk9Ku6M/a69BPolWQmyUSU9jUFdoTleXW1eldlSsrFB6sE9MrV8/mbdWbbp7UbaySl+2kVestIaVtq1aYaiUW56ucoawd0pxmk9Wp3lYp6xij7WgZbG3aGq1oVGsvm1gvKhHlbJIUr2PQqq1QEWoSjuBnEJQqWBTm3VTeKGdo5KNr6p7rrJZY7R4SZupUm6xYlSuo01bc0xQa0tHiYlRkKpSWbifRpm9i2S0g0ulqUdTpFxlr2BTtqxZub9Vdb9gQamtRl21Zkl9nVBHbq5tVrO0UpXBa0OvrkJbs0lEs6hOp7hyqMGulbu7nKWtaFuPXkhWh1RQnKWQs7ucZKCaYF1YV2tgVWRVSHKrY3O2rqC6tmmQrI+ClVNIUFJTWluUsqFxqp1Qc6tUR5CMRUVPREJUb2aNrbi7rmOQtINKepNAQGZGNUdqSWrAuKbAxbq5tHiMrG1LS0M9R0tCTIB9p8C8scbKtLHChT5jdTk9WT4+rqtav8zAyNLItcC2SkJEOjQyNjo3Qba/rs3YzMTSxVeutjUvOioiKTEqNbjJytfc1M7U18q+sUsuJiEaGiAnMaHP0tvk5N/h4djPwjUaFhYTEhkjKlXV4ubs8PHt6OHOMBsTDQwPEhIYML3V5vDz9Pj27N/RKRIQDAcKDw4SIz/G6e/v9vn39PLbMC0XCQkKCAsPDhZR1eby8vT6+/bv6GUfGgwFBgkJCQ4WJtbv8fD3+/r39eYuKiMKBAgJBwwTDyDg7u7w9vr6+PXthCouDgQHCQYKFA8V2e3q8fb2+fv27N46HRQJBAcJCAwVFy3o8e3x+fn4+PXdODkZCAYIBgcOEhMv3Ovy8/P4+vfz7r0hHxAGBggHChQYHr3n7/P09Pj59e7gLBsXCwUHCgkPGhsm5PHt8Pj49vf04D8wGgsHCAgIDRQYJdbs7+/1+ff29ulSPSUMBwkIBwwTEx/T5+vx9ff5+PXt2DoeEAgGBwcLERUfud/r8/T1+Pr17uZBFRUOBQYLCgoaJCPd8u7v+fn19vXeOjMWCQgIBwkOFBgs3Ozv8fb59/b06LAuHAwHBwgIDBQaIc/r7e72+ff29uqxPx8NBwgICAwSGCG16O/u8/j49vXxzisnEggGCAkKERofRuXv8PL2+Pf28dgwIhYKBgcJChAaHTPh8O7w9vf29vPcNS4XCggIBwoRFho72+nw8vL2+Pby6rkkHBAIBggKDRUdJ8Hn7/Hy9Pf39O3aKhkWCwYHCwoPISQt5fPu7/f39PXz1ikuGAoICAcJERcaMd7v8PD0+Pb19OY4Jx0MBwgICA8ZGSra6e309fT3+PPo0ioVEAoGBgoMEB0sVuTy8fH3+PX08tUlIRYJBwgJCxEbID/f7vHx8/f39PHkOiAaDQcICgsQGh8n0ezv7/L39/Xy6rMgHBEIBwkKDRggIpHm7O/09fX29u7VOB0RDAgHCQ0RFyY8z+zy8PP49/Tz6TkgHw4HCAkIDxkYItDn7vP09Pj58+nYKRYSCwYGCg0QGSRO4e/z9PX3+Pbt2D8bEQwIBQcOERQopdLr9PPy9/f08uc2HRgNBwcICREZHDza5vD18vL49+7p1x4UFQoFCA0NEyYsWeXw8fL09fb069hDGhEOCQYKEBIZPKTI6vPv8Pb18fDoORoZDwgJCgwRGyM4zuPu8vHy9vXu59MiFRUNBwkOERUjOa3g7vDv8vb08OvWKxwWDQgJDA4VHiiW3+nu8fLz9fPq2l0eEw8KCAsQEhgwudPn8fLy9ffy7Oe9GRMRCQcLDQ0WMTy56fHw8vb28u/oXhsWDwgHCQsOGSo90Ory8/T3+PXw5rcdFA8IBgkMDRUtQc3t8/H1+ffz8OMxGRQLBgYJCg0ZK0De8fLy9/n28/DbKBsSCAUICgoQHi6w5vLy9Pj59fLrxh8XDgcFCQoLFCc60e7z8vX6+PPv5TcaFQsGBwsLDh03X+Hy9PL2+fbv6NEcERAJBAcMDA8qZLXq9vLz+fnx7OQwFBMMBQYLDA8jSIPl9fX0+Pr18OqwGBQPBwUJCwwXMDrS8PTy9vr38ezVHRMQCAUICwsSJjjE7PT09vn59O7gLRUQCgUGCQsPHjas5vP09fn59fDoUhgSCwYGCgsOHj6I5fT19fr69vHstxkUDQUFCQoLFy1P3/H09Pj69vDpvBsSCwYFBwkLFCVB3/H09fn69/Ltzh4VDgYFCAoKFC1F2/L29fn7+PLv2R8UDwcFCAoKEygx1fH09Pn79/Pw1B0XEAYFCAkJEiUpyvD08/j79/Lv1x8VDwcFCAkJESEsye708/j69/Lw3CIYEQgGCQsKEyk00O/09Pj69/Lu2iUXEAgGCQoLFCMw0+3x8/j59vLszyMXDgcHCQoMFSIy1uzx9Pj59vLqySQXDggHCQoMFiM42+7w9Pj59fLsySYaDggICgoNGCU63e/x8/j59vLryyYZDwgHCQoMFSU82O3y8/f59vHr0CQXDwgHCgoLFSUx0e7y8vf69vHs0yMXEAgHCQsLEiQ80ezz9Pf5+PLr2CwXDwkGCAoMESA5y+rz9Pf5+PPt3jAYEQkGCAoLEB8zxuny8/f5+PTv4j4bEQkGBwkLDhkwxOPw9fb4+fbv5L0cEAwHBggLDBMwt9rv9fX4+vfv69QdEw8HBQkLChIsT9Lv9PT3+vfx7dolFxAIBQgJChEgOdDs8/P2+vj08OU2GRMKBQcKCg4cMqrk8fP1+Pn18Oq/HBUNBwYJCgwVKnDZ7vT09/r38O3fJRQRCQUICwsPIUXB5/Pz9fn58+7oShkVDAYHCgoOGSd24u7x9Pj59vLryiIYDgcHCQoMFCE71urx9Pb5+PPv5DYYEwoGCAoKDhopoeLv8vT4+fbw68QdFg4HBgoKCxUlPdXt8/P2+vjy7+QnFhQJBQgLCQ4gNJ/m8/P0+fr07+ybFhUNBQYKCgsYLD/c8PP0+Pr38u/ZHhgRBwUJCQkTIy7Q7fL09/n59fDlOBgTCgUGCQkNGSee5PH09vj69/Pt0iAVDgYFCAkKEyI82e3z9ff6+fXv5TcVEQkEBQkJDBgvtOTy9fX4+vfy7NAeFA4GBQgJCxMjTdzt8/b3+fn17uRAFhAKBQUJCwwXM8Lh8PX19/r48OnVHhIOBwUICwwRIlbX7PT19vn59O7kORYSCgUGCgsNGS204/D09fj59/HpziESDAcFBwoNEh+X3Ony9vf5+vbs4U8XDwkFBgkMDhgxyeXw9Pb4+vfw6cscEgwGBAgLChMoSNvv8/T4+vj0790sGhAHBQcIChEaKdXr7vT4+Pj48uC/KBAKCAYGCw4QH8re6PP29vj69OjeUBUNCgYGCg4PFj/Y4+729vb5+O7g0SIOCwkFBw0PECTS3+jz9/b3+fTk01kWCwkHBgkPERin4uXv9/f2+ffq28ocDQsIBQgNDhI21N/t9fb3+fjw4tEuEgsIBgYKDxAbvuDo8vf3+Pn16dlFFw4KBgYKDA4ZO8vl8fT3+fj28OB4IhIKBwcHCg8UJc/j6/X49/j58d/TNhELCgYGDA8PIczY5/X39fj58OHVOBMMCgcHCxESHKbd6PL39vb48+LFPBYNDAkHCxETHbHZ5fL29fb38eTUOhkSDQgIDA0RGy7D6PHx8/b18vDjSCkkFAsLCwoOGRsjzens7/Lx8fPv49CTJBkUDQoNEA8VJy5o5u3q7vPw7PDq0bdBHxYRCw0SEBMmJiff7uPr9u/m8e/NxNowFRYQCg8UERYhJl3g5Ofx8ent8OTU4dAeGh8QChEYEhgwKS3d7Ons8Ozq7efa1LcsIBYODhISFBseI4Hc5Ojr7O3s6OXh0aU2IBYTEhIUFx0eIa3g3eLw7uTr8NzE4cseICUTEBkZEhgmKDvc6OTl7uzi5enRlNJmGBocERIcFhIgOsLi3t/x8uPq8ti47NURGCoNCRcTCRQ7MGXl6+3y8/Lv6ebmxx4aFgsLEQ4KEysyzuzr6/b37/Dy4dbhJgsSEgYIEQkIMM014fTx8/n17/Lu4dMjDRAOBwcKCQwfN73p8PP5+PP19uni4x4JEBEGBQoKCxk3vuPv9fj29Pbz4+DgHgsSEwcHDgsKI5k42vDw8/j28fLs3t1TEA8WCwYMDQkWWzfG7u7w+Pfu8fHg3tIUDBkOBAoPCA50ekfr9PL3+fPv8ezfuxsOEA0GBgkJDCFNpeTy9Pj59fLz7uXaIQ0QDwYFCQkIGZOf3PL4+fn49vPw79UUDxQJAwcIBAokJjbp8/b6+fb39u/s0REPGAkCBwkEDDEsM+v29/n69/Xz8elAExUXCQQICQcPJSNz6u/0+Pb09vHr68YWFhoMBQcKCAsbMDXX8PT09fj38O/wzhkfJQ0GCgkEDS4aHOXv7ff49fb18O/UFh0lCwYKBwURMBkk5+rs+fjt9Pfp5eEYDzMaBggNBwoxKRPP8enw+PHs9fLk3EQYHx8LBQgJCBYtFjDw8/H4+PP19/LdLiQqEwcFBQUKGBoayPD2+fn29vn26tUmFR0SBQMFBwoUGCPV7fb59vX69+rt5BUWSg0CBwgEDBwUIeDu9Pf1+Prz7/PZFzBlCwMICQMJKBgR4/fv9Pz49Pj258EsHhcMBQQEBgsVGSDb8/X2+vj09vXjRiwaEA0HAwUICxknIuD39ff89/L49NeyKxcbEAUFCgoMHSwi3fj18fn59Pbx1qkoGSEOAwYNCQgZKBzM9vXt9/zz7/bqJR41GgkGBwYHEBcYJNXy9vL1+fX08ts+HxgvEgIHEwoNLRoa5/Xv7PX48+/y4DNOQx8TCQgPDgsVHRuP7e7k8fny6vLrp0RBLxcIChIICi8cEdry6e72+PXx9PHLU8wsFA8LCgsNFxkXrejm6/Pz8vPw3sa1IBcfDQQLDwgOHBMi5Ojk7vX18vDr29KvIiEaCgwWDQwgKCbM5+7w8/f17+/pyFIzIh0OBwwQCw8fIjPh7+/t8/j06+vjNiFiKQoHERQLDhkfJdbw6d/z+O/s8N6nvEcqFgkKGBQLEh8gWebr6fD29vDq6Ns/NGMlDgoTGQ4QPD4f2/Lh4fXz5ertzyw2OyAUDgwOExESHTCb3uvr7PPz6+vsyyxDMBoSDA4UEBMmJy/c6+zt8PTv4+zjIS7HGxIWDQwYGRQYNNHW5O/p6PTu2eHWKjRLIRQQERcXGCEiL9rp5OHu9O3n6+BASrEnFxYSDxMbFBU2usTm7Onu8e7s5NfGLSRXJg0OHBgRHSobP+zo2enw8PDj3ONaKsEpEhYXFhYPGCoZRea81/Ln4/Df1uaULq4kHSEQER4VEx0iSsnU6ung8PLg3OLGUUUwIxUTHBgTGyIth87g5Obv7uft6cvY0iQrPhYSHhgRFh4fIkzZ1dTq7OTp6tPF2aQjKigYGR8ZGB4gLra60+jo4+zw5Nrl4Ucvry4UGCcdFx4hIDG1yNTf4+jr39XgzjagOxgfIxQcJBMdkCY23bHH7uTS7ejI4uA8cKcfITUfFBosKR0vxkKv6eHG5urQ2uO/QEc3PiYUHTcbGEI+J8LcydTl5N3Y2t/RY76sJyw+HxkoKSQvNTViwtff1NHf2s3X0U1ToDkuJRofMScfLj00wd3Qxd3i29bc1o6g1KYnNzUdKkUfHT9FR8W6vNfS0+DOR9HaVTmsQicuQTMiIDJOMzi/x8bW2NPWz8fTylCaqzc8XSsfMaIyIzJ6YrnTzrXG2tiyr8tZQs1mIC5XMTk5JTNgQbS8Q9LiycPXsKnXyFBaQUZVMTE3JjG8QCx1wsLPzMXOyMTOqTyyxUM1RDctPVM2LzlIr8q+tNDVy8TAsLS6o15JP0A+NzY5ODpDXHhXpcrJvcjIlrnSu0Khozc6UD87QklZQTmZr2DGzVyh0MaUoLTEtkRLSTVGUTI9Zjc8sHFAYcXOvKjGuYrOxz1jv0xKajo/lU1CVEtDXrOtpcbDUL7Vejq6rEWmWTZKVkhgRT6UY0GfvqCSur2svsljQsfBOFm/RUWwY0NDVK5NRcizMq7Qb1KhUKu4R1ZrP6C9PDmIYlJVSHOsk7q5SaLMrlO8qEautUZPd1OqnTtovEJRxFNDxLdPrp5lvKFMfktHsFM5gppJoq1RcqeIsLWJpbeiqb2UR6K2T1KVRUilUUqqaFGqdFetnZ+6bWnBjkSrakGqmjxboEJZsFJbtGlTsqhetr+JkbmlWYaccmRhb2RQYJtpaI9dYZ+OaI2ipJWcq2tXpoxNjptPX3Rbn5lYmoxTrq1Hc752S6+0UlWvnEtanmBOVnmVVE6lmklqsGJjs6lmk66mfJyqYVKio0tMpKVWX6ZlT6WvZ52tYou1o3aan6uiVm6saFakpWFbfppoVH+mamOkmV2WsJVknZ9lY2txeFJRqZxGUXdVf6RUZKxtg7FpVq2nXWFnhJdWU5qCVHSVV1aBlJuhhYumjnusllilpU+UuFxNqKFWdpxkY6SsgmKgraCgqaeYeZ2mXVeso0tTm2hUbYNZVZewdE2QtJBlq6NVbqRaVKKXUVWFn4dRWaV0U5ufVGOik4N2apaUXV10gXZgZ5NsZ55yVp2oaYuqjY+wo2amsWxbl5SDmm5YbI+MbllomXuZqWZerKuLoZtqkaCRd19ilW9VYWxcaItgVW2glWlsioqKk4xzdISFh4RuaWpmg5pfVpKJVG+fZ26aaniqkmGaqZqChpOPepieZV2VnGxpenB0m6FzXpWrkF6LoH6Jo4Rej6N7YnJ6Y2B9j2FdkpNlco90d4+FiJGLk5Rxd5uHYW2IZl5uf3Bud3RtaXGOkH2Cj4yPmpuIdpGcgWqHi3CHl3tvgXhyhHt0hn93l5xycJyaeoCJdnqPiWxogI5rZX96aXuPe3WAjZGAepGKcYqSc3qWgW6MjGtyhm5qg3tlbox4Z3yUfnKOjHaJlIJyeoyOcGeAiW+AjWlumJF1io2ClJZ8g5OMiY+EdHmPknZrhI10eodtbI+Ma2x9gXV0g4J0eo6CcomQeniJhHyBfHl7gIN8dX2DeXmBfYaMdnGKjHl7hYB/hX97f4KEf3l/g3l6hoZ+e4GHhn9+g3+Bhn13gId+eoCBfICGf3d+h4B9hIB6goV6e4SAe4GBe4CEf32AgH+AgH5/f3+BgH9/gIF/f4CAf3+AgH9/gIB/f4B/f4CAf3+Af3+AgA=="]});var ad={};mg(ad,{ambient:()=>Dh,bark:()=>Ch,boing:()=>Xo,buzz:()=>Ds,chime:()=>tr,crunch:()=>jf,flap:()=>rd,lap:()=>Ph,muted:()=>dn,pant:()=>Zf,pour:()=>td,rustle:()=>er,scratch:()=>Ih,setMute:()=>Jf,shake:()=>$f,shutter:()=>nd,sniff:()=>Lh,snip:()=>id,snore:()=>ed,splash:()=>sd,step:()=>Qf,unlock:()=>yi});function yi(){try{if(!ie){ie=new(window.AudioContext||window.webkitAudioContext),ms=ie.createGain(),ms.gain.value=.7;let n=ie.createDynamicsCompressor();ms.connect(n),n.connect(ie.destination),Wo=ie.createBuffer(1,ie.sampleRate*2,ie.sampleRate);let t=Wo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}ie.state!=="running"&&ie.resume()}catch{}}function Jf(n){dn=n,ms&&(ms.gain.value=n?0:.7)}function zn(n,t,e,i,s,r="bandpass",a=.004){let o=ie.createBufferSource();o.buffer=Wo,o.loop=!0;let l=ie.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=i;let c=ie.createGain();return T0(c,n,a,s,t),o.connect(l),l.connect(c),c.connect(ms),o.start(n,Math.random()),o.stop(n+t+.1),l}function Ch(n=1,t=!1){let e=[],i=.02;for(let s=0;s<n;s++){let r;do r=Math.random()*Ah.length|0;while(r===E0);E0=r;let a=.97+Math.random()*.06,o=A_[r]/a;e.push([i,i+o,r,a]),i+=o+.07}if(ie&&!dn&&!t){Kf||(Kf=Ah.map(s=>{let r=atob(s),a=ie.createBuffer(1,r.length,22050),o=a.getChannelData(0);for(let l=0;l<r.length;l++){let c=r.charCodeAt(l)/127.5-1;o[l]=Math.sign(c)*(Math.pow(256,Math.abs(c))-1)/255}return a}));for(let[s,,r,a]of e){let o=ie.createBufferSource(),l=ie.createGain();o.buffer=Kf[r],o.playbackRate.value=a,l.gain.value=1.05,o.connect(l),l.connect(ms),o.start(ie.currentTime+s)}}return e}function Qf(n=1){if(ie&&!dn){let t=ie.currentTime;zn(t,.025,3600+Math.random()*1400,3,.05*n),zn(t,.05,260,1,.1*n)}}function jf(){if(ie&&!dn){let n=ie.currentTime;for(let t=0;t<3;t++)zn(n+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function Ph(){if(ie&&!dn){let n=ie.currentTime;zn(n,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,n+.07)}}function Zf(n){ie&&!dn&&zn(ie.currentTime,.13,n?1700:1150,1.1,.05,"bandpass",.05)}function $f(n=1){if(ie&&!dn){let t=ie.currentTime;for(let e=0;e<13;e++)zn(t+e*.085,.07,520+(e&1)*240,1.2,.22*n*(1-e/18),"bandpass",.02)}}function Ih(){ie&&!dn&&zn(ie.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function td(){if(ie&&!dn){let n=ie.currentTime;for(let t=0;t<42;t++)zn(n+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function tr(){if(ie&&!dn){let n=ie.currentTime;[784,1047,1319].forEach((t,e)=>{let i=ie.createOscillator(),s=ie.createGain();i.type="sine",i.frequency.value=t,T0(s,n+e*.09,.01,.14,.5),i.connect(s),s.connect(ms),i.start(n+e*.09),i.stop(n+1)})}}function Xo(){ie&&!dn&&zn(ie.currentTime,.12,300,1,.35)}function ed(n){ie&&!dn&&zn(ie.currentTime,.9,n?210:330,1.6,.09,"bandpass",.45)}function nd(){ie&&!dn&&(zn(ie.currentTime,.03,3e3,1,.3),zn(ie.currentTime+.07,.04,2200,1,.25))}function er(){if(ie&&!dn)for(let n=0;n<6;n++)zn(ie.currentTime+n*.06,.08,4200,1,.13,"bandpass",.02)}function Ds(n,t=0){if(!ie||!Ea&&!n)return;let e=ie.currentTime;if(!Ea){let i=ie.createGain();i.gain.value=0,i.connect(ms);let s=ie.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(i);let r=ie.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=ie.createOscillator();a.type="square",a.frequency.value=237;let o=ie.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=ie.createBufferSource();l.buffer=Wo,l.loop=!0;let c=ie.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=ie.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(i),r.start(),a.start(),l.start(),Ea={g:i,o:r,f:s}}Ea.g.gain.setTargetAtTime(n?.1:0,e,.04),Ea.o.frequency.setTargetAtTime(118-t*22,e,.05),Ea.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function id(){if(ie&&!dn){let n=ie.currentTime;zn(n,.03,5200,5,.3),zn(n+.055,.035,3700,6,.34)}}function Lh(){if(ie&&!dn){let n=ie.currentTime;for(let t=0;t<4;t++)zn(n+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function sd(){if(ie&&!dn){let n=ie.currentTime;for(let t=0;t<5;t++)zn(n+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,n+t*.03+.14)}}function rd(){if(ie&&!dn){let n=ie.currentTime;for(let t=0;t<16;t++)zn(n+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function Dh(n){if(!ie||!Rh&&!n)return;let t=ie.currentTime;if(!Rh){let e=ie.createGain();e.gain.value=0,e.connect(ms);let i=ie.createBufferSource();i.buffer=Wo,i.loop=!0,i.playbackRate.value=.5;let s=ie.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=ie.createGain();r.gain.value=.6;let a=ie.createOscillator(),o=ie.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),i.connect(s),s.connect(r),r.connect(e),i.start(),a.start(),Rh={g:e}}Rh.g.gain.setTargetAtTime(n?.13:0,t,.6)}var ie,ms,Wo,dn,T0,Kf,E0,A_,Ea,Rh,A0=Zn(()=>{w0();dn=!1;T0=(n,t,e,i,s)=>{n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};Kf=null,E0=-1,A_=Ah.map(n=>atob(n).length/22050);Ea=null;Rh=null});var aS=pg(()=>{hs();Zm();Wf();x0();v0();b0();A0();Ps();var ue=n=>document.querySelector(n),Fh=Math.PI*2,Fe=(n=0,t=0,e=0)=>new X(n,t,e),ir=n=>Math.atan2(Math.sin(n),Math.cos(n)),Lr=new URLSearchParams(location.search),vs=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,Wn={get(n,t){try{return JSON.parse(localStorage.getItem("sugar."+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("sugar."+n,JSON.stringify(t))}catch{}}},Us=ue("#c"),Un;try{Un=new mh({canvas:Us,antialias:!0,powerPreference:"high-performance"})}catch(n){throw ue("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",n}var Td={lite:{n:[5e4,7e4],seg:[4,5],dpr:1.5,sh:1024,min:.45,keep:.2},std:{n:[105e3,165e3],seg:[6,8],dpr:2,sh:2048,min:.4,keep:.06},ultra:{n:[19e4,28e4],seg:[8,9],dpr:2.5,sh:2048,min:.6,keep:.02}},pd=(()=>{let n=new URLSearchParams(location.search).get("dog");if(!n)try{n=JSON.parse(localStorage.getItem("sugar.model"))}catch{}return Td[n]?n:"std"})(),Ni=Td[pd],z0=Math.min(devicePixelRatio||1,Ni.dpr),Ur=1,Fr=z0;Un.setPixelRatio(Fr);Un.toneMapping=bo;Un.toneMappingExposure=1.02;Un.shadowMap.enabled=!0;Un.shadowMap.type=_r;var Hn=new pr;Hn.background=new ae(15327442);var R_=new va(Un);Hn.environment=R_.fromScene(new yh,.04).texture;Hn.environmentIntensity=.46;var We=new kn(38,1,.15,140),Xh=Fe(.62,.8,.46).normalize(),Qn=new Mo(16772306,2.15);Qn.castShadow=!0;Qn.shadow.mapSize.set(Ni.sh,Ni.sh);Object.assign(Qn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});Qn.shadow.bias=-.0012;Qn.shadow.normalBias=.035;Qn.shadow.radius=3;Hn.add(Qn,Qn.target);var md=new mo(15397631,13212266,.32);Hn.add(md);var C_={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},zr={},Ee=null,Rt=null,se;function P_(n){if(zr[n])return zr[n];let t=new Re;Hn.add(t);let e;return n==="groom"?e=_0(t):n==="walk"?e=S0(t):(e=y0(t),Object.assign(e,{root:t,treats:[],room:ps,light:C_,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),zr[n]=e}function $o(){let n=innerWidth,t=innerHeight;Un.setPixelRatio(Fr),Un.setSize(n,t,!1),We.aspect=n/t,We.fov=n<t?46:36,We.updateProjectionMatrix()}addEventListener("resize",$o);addEventListener("orientationchange",()=>setTimeout($o,250));$o();var gd={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u98DF\u6652\u4E4B\u5F8C\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u6E05\u723D\u88DD\u6216\u8005\u5277\u6652"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u55BA\u6D77\u908A\u53EB\u4EBA\u540C\u4F62\u73A9"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},Ra=gd.home,I_={sugar:"Sugar",boy:"\u963F Boy"},si="sugar",ri={},qh={},al=()=>si==="sugar"?"boy":"sugar",tl=()=>I_[al()],el=n=>si==="boy"?n+".boy":n,H0=(n,t)=>t==="boy"?n.replace(/ ?Sugar/g,"\u963F Boy"):n,Or=n=>H0(n,si),sr=n=>H0(n,al()),k0=n=>fe&&n!=="groom"?[...gd[n],["greet",sr("\u540C Sugar \u78B0\u9F3B")],["kiss",sr("\u540C Sugar \u4E92\u8214")],["catch",sr("\u8FFD\u5230 Sugar 3 \u6B21"),3]]:gd[n],gs={},Oh={},Hh=n=>Ee==="home"?n:n+"."+Ee;function Yh(){let n=Ra.filter(t=>(gs[t[0]]||0)>=(t[2]||1)).length;ue("#tn").textContent=n+"/"+Ra.length,ue("#tl").innerHTML=Ra.map(([t,e,i=1])=>{let s=Math.min(i,Math.floor(gs[t]||0));return`<li class="${s>=i?"ok":""}"><span>${e}</span><b>${s>=i?"\u5B8C\u6210":i>1?s+"/"+i:""}</b></li>`}).join("")}function $e(n,t){let e=Ra.find(r=>r[0]===n);if(!e)return;let i=e[2]||1;if(t!=null){let r=Oh[n]||(Oh[n]=[]);if(r.includes(t))return;r.push(t),Wn.set(Hh("sets"),Oh)}let s=gs[n]||0;s>=i||(gs[n]=s+1,Wn.set(Hh("prog"),gs),gs[n]>=i&&(cn("\u5B8C\u6210\uFF1A"+e[1]),tr()),(n!=="walk"||gs[n]%10===0||gs[n]>=i)&&Yh())}var R0;function cn(n){let t=ue("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(R0),R0=setTimeout(()=>t.classList.remove("on"),2300)}var te=Fe(-13.4,.16,-11.4),O={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},Kt={yaw:.05,pitch:.1,dist:13,tgt:Fe(),drag:0,ty:2.5,boost:0},vn={x:0,y:0,run:!1,keys:{}},xd=200,G0=[],Ta=[];{let n=1,t=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<xd;e++){let i=t()*Fh,s=e/xd,r=1.12*Math.sqrt(t())*(1-.35*s*s);G0.push([Math.cos(i)*r,.22+.62*s+.12*(1-r),Math.sin(i)*r,t()*6])}}var qo=new _e,yd=new Gn,C0=new Kn;function kh(){if(Ee!=="home")return;let n=Math.floor(Rt.food.level*xd),t=0;for(let e=0;e<n;e++){let i=G0[e];qo.compose(Fe(Rt.food.x+i[0],i[1]+.05,Rt.food.z+i[2]),yd.setFromEuler(C0.set(i[3],i[3]*2,0)),Fe(1,.72,1)),Rt.kib.setMatrixAt(t++,qo)}for(let e of Ta)qo.compose(e.p,yd.setFromEuler(C0.set(e.a,e.a*1.3,0)),Fe(1,.72,1)),t<260&&Rt.kib.setMatrixAt(t++,qo);Rt.kib.count=t,Rt.kib.instanceMatrix.needsUpdate=!0}var Br=-1;function L_(){if(!(Br>=0)){if(Rt.food.level>.8){cn("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}Br=0,cn("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),td(),$e("call")}}function D_(n){if(Ee==="home"){if(Br>=0){Br+=n;let t=Rt.scoop,e=Br,i=Ct(0,.45,e)*(1-Ct(2,2.6,e));if(t.visible=!0,t.position.set(Rt.food.x+Bt(9,1.5,i),Bt(13,4.4,i),Rt.food.z),t.rotation.z=1.95*Ct(.35,.75,e)*(1-Ct(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)Ta.push({p:Fe(Rt.food.x+.25+(Math.random()-.5)*.6,3.9,Rt.food.z+(Math.random()-.5)*.6),v:Fe((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});Rt.food.level=Math.min(1,Rt.food.level+n*.85)}e>2.7&&(Br=-1,t.visible=!1),kh()}if(Ta.length){for(let t=Ta.length-1;t>=0;t--){let e=Ta[t];e.v.y-=60*n,e.p.addScaledVector(e.v,n),e.a+=n*9,e.p.y<.25+.6*Rt.food.level&&Ta.splice(t,1)}kh()}}}var V0=new Xi(.13,.9,6,12),W0=new fn({color:11821615,roughness:.7});function N_(n,t){n.open=!0,n.t=0,er(),$e("gift",t);let e=new Qt(V0,W0);e.castShadow=!0;let i=Math.atan2(te.x-n.x,te.z-n.z)+.5;e.position.set(n.x,n.base+n.h,n.z),Rt.root.add(e),Rt.treats.push({m:e,v:Fe(Math.sin(i)*4.6,11,Math.cos(i)*4.6),g:Rt.studio&&n.z<-8&&n.x<0?.16:0})}function U_(n,t,e){let i=new Qt(V0,W0);i.castShadow=!0,i.position.set(n,t,e),Rt.root.add(i);let s=O.yaw+(Math.random()-.5);Rt.treats.push({m:i,v:Fe(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:Rt.groundAt?Rt.groundAt(n,e):0})}var ol=70,Ad=new ze,Jo=new Float32Array(ol*3).fill(-50),vd=Array.from({length:ol},()=>Fe()),Yo=new Float32Array(ol);Ad.setAttribute("position",new Oe(Jo,3));var Rd=new Za(Ad,new ha({color:14129830,size:.13,transparent:!0,opacity:.75}));Rd.frustumCulled=!1;Hn.add(Rd);var F_=0;function P0(n,t,e=14129830){Rd.material.color.setHex(e);let i=F_++%ol;Jo.set([n.x,n.y,n.z],i*3),vd[i].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),Yo[i]=.8}function O_(n){let t=0;for(let e=0;e<ol;e++)if(Yo[e]>0){t=1,Yo[e]-=n,vd[e].y-=16*n;for(let i=0;i<3;i++)Jo[e*3+i]+=vd[e].getComponent(i)*n;(Yo[e]<=0||Jo[e*3+1]<0)&&(Jo[e*3+1]=-50,Yo[e]=0)}t&&(Ad.attributes.position.needsUpdate=!0)}var B_={sit:1,lie:1,sleep:1,beg:1,belly:1};function sn(n,t={}){if(!se||!O.playing)return;yi();let e=O.act;if(!(e&&e.n==="jump")){if(O.idle=0,O.auto=null,B_[n]&&n!=="belly"&&O.rest===n&&!e){O.rest=null;return}if(n==="sit"||n==="lie"||n==="sleep"||n==="beg"){O.act=null,O.rest=n,O.restT=0,fe&&fe.react(n),n==="beg"&&($e("beg"),Ee==="home"&&Rt.food.level<.8&&Math.hypot(te.x-Rt.food.x,te.z-Rt.food.z)<14&&L_());return}n==="bark"&&(Md=Ch(2,si!=="sugar"),si!=="sugar"&&!I0&&(I0=1,cn("\u963F Boy \u672A\u6709\u81EA\u5DF1\u5605\u53EB\u8072\u9304\u97F3\uFF0C\u6240\u4EE5\u7121\u8072")),K0.bark=Math.max(1.6,Md[1][1]+.2),O.askT=8,Ee==="walk"&&!t.self&&(Rt.scare(te.x,te.z,13,Rt.onScare),te.x<-5&&$e("bark"))),fe&&fe.react(n),n==="shake"&&$f(),n==="jump"&&(O.rest=null),["roll","dig","eat","drink","treat","open"].includes(n)&&(O.rest=null),O.act={n,t:0,k:0,...t}}}var X0=0,q0=[["greet","\u78B0\u9F3B"],["kiss","\u4E92\u8214"],["chase","\u8FFD\u4F62"]];function Y0(n){if(!(!fe||Rt.fixed||!O.playing)){if(yi(),O.held&&Jh(),X0=(q0.findIndex(t=>t[0]===n)+1)%3,n==="chase"){O.act=null,O.rest=null,fe.chase(),cn(sr(vs?"\u63A8\u76E1\u6416\u687F\u5FEB\u8DD1\uFF0C\u8FFD Sugar":"\u64B3\u4F4F Shift \u5FEB\u8DD1\uFF0C\u8FFD Sugar"));return}Math.hypot(fe.pos.x-te.x,fe.pos.z-te.z)<8.5&&fe.clear()?(fe.hold(4),Cd(n)):fe.visit(n,!0)||cn(sr("\u884C\u958B\u5C11\u5C11\uFF0C\u7B49 Sugar \u904E\u5230\u569F"))}}function Cd(n,t=0){Dr(fe.pos.x,fe.pos.z,$s,()=>{let e=Math.hypot(fe.pos.x-te.x,fe.pos.z-te.z);if(Math.abs(e-$s)>.7&&t<3){fe.hold(4),Cd(n,t+1);return}if(Math.abs(e-$s)>1.4){fe.b.hold=0,t<4&&!fe.visit(n,!0,4)&&cn("\u884C\u958B\u5C11\u5C11\uFF0C\u5462\u5EA6\u592A\u8FEB");return}O.act={n,t:0,k:-1},fe.act(n),O.happy=1})}var Md=[],I0=0,K0={...ko,bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function Kh(){let n=Fe(Math.sin(O.yaw),0,Math.cos(O.yaw)),t=te.x+n.x*2.2,e=te.z+n.z*2.2,i=(a,o)=>Math.hypot(a-t,o-e);if(O.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+O.held.name,f:Jh};if(O.askT>0&&J0())return{l:"\u966A\u4F62\u73A9",d:"\u62CB\u6CE2\u6CE2\u966A\u4F62\u73A9",f:z_};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};if(Rt.treats.forEach(a=>r(i(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>Dr(a.m.position.x,a.m.position.z,2.35,()=>sn("treat",{t0:a}))})),Rt.food.level>.03?r(i(Rt.food.x,Rt.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>Dr(Rt.food.x,Rt.food.z,3.02,()=>sn("eat"))}):Ee==="home"&&Br<0&&r(i(Rt.food.x,Rt.food.z)-.6,2.6,{l:"\u52A0\u7CE7",d:"\u53EB\u4E3B\u4EBA\u52A0\u7CE7",f:()=>sn("beg")}),r(i(Rt.water.x,Rt.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>Dr(Rt.water.x,Rt.water.z,3.02,()=>sn("drink"))}),Rt.items.forEach(a=>r(i(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>Dr(a.x,a.z,2.3,()=>sn("grab",{it:a}))})),Rt.gifts.forEach((a,o)=>{a.open||r(i(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>sn("open",{g:a,i:o})})}),Rt.mounds.forEach(a=>{a.done||r(i(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>Dr(a.x,a.z,2.2,()=>sn("dig",{md:a}))})}),Rt.sniff.forEach((a,o)=>r(i(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>Dr(a.x,a.z,a.r+2.5,()=>sn("sniff",{sn:a,i:o}))})),fe&&!Rt.fixed&&fe.b.flee<=0){let a=q0[X0];r(i(fe.pos.x,fe.pos.z)-.4,3.6,{l:a[1],d:a[1]+`\uFF08${tl()}\uFF09`,f:()=>Y0(a[0])})}return s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>sn("lick")}}var J0=()=>Rt.fixed?null:Rt.items.find(n=>n.roll&&!n.held);function z_(){let n=J0();if(!n)return;O.askT=0,O.lone=0,O.act=null,O.rest=null,O.happy=1;let t=O.yaw;for(let e of[0,.5,-.5,1,-1,1.6,-1.6,2.2,-2.2,3.1]){let i=O.yaw+e,s=!0;for(let r=2.5;r<9;r+=.8)if(!Z0(te.x+Math.sin(i)*r,te.z+Math.cos(i)*r,.7)){s=!1;break}if(s){t=i;break}}n.x=te.x+Math.sin(t)*2.6,n.z=te.z+Math.cos(t)*2.6,n.cy=te.y+3.6,n.vy=5,n.vx=Math.sin(t)*8,n.vz=Math.cos(t)*8,Xo(),cn("\u53BB\u8FFD\u6CE2\u6CE2")}function Dr(n,t,e,i){O.rest=null,O.act=null;let s=Math.atan2(n-te.x,t-te.z);O.auto={x:n-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:n,fz:t,cb:i,t:0}}function Jh(){let n=O.held;if(!n)return;O.held=null,n.held=!1,Rt.root.attach(n.o);let t=n.o.getWorldPosition(Fe());n.x=t.x,n.z=t.z,n.cy=t.y,n.vy=0,n.vx=Math.sin(O.yaw)*2,n.vz=Math.cos(O.yaw)*2;let e=Rt.bed;Math.hypot(n.x-e.x,n.z-e.z)<e.r+.6&&(n.x=e.x+(n.x-e.x)*.4,n.z=e.z+(n.z-e.z)*.4,n.vx=n.vz=0,$e("bed",n.name),cn(n.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var Q0=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],Gh=n=>{O.outfit=n,se.outfit(n),ue("#wn").textContent=Q0[n]};function Pd(n){O.want=n,O.outfit=n,se.outfit(n),ue("#wn").textContent=Q0[n],Wn.set(el("outfit"),n),n&&O.playing&&$e("wear",n),n===1&&O.playing&&$e("vest")}var H_=()=>{let n=se.off;for(let t in n)n[t]=0},Yt=(n,t)=>{se.off[n]=(se.off[n]||0)+t},L0={HL:0,FL:.25,HR:.5,FR:.75},k_={HL:0,FL:.5,HR:.5,FR:1},Dn=0,D0=0,od=Fe(),Aa=Fe(),nr=0,Vh=Fe();function G_(n){if(Rt.fixed){O.speed=0,O.vyaw=0;return}let t=vn.x,e=vn.y,i=vn.keys;(i.KeyA||i.ArrowLeft)&&(t-=1),(i.KeyD||i.ArrowRight)&&(t+=1),(i.KeyW||i.ArrowUp)&&(e+=1),(i.KeyS||i.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(vn.run||i.ShiftLeft||i.ShiftRight),a=null,o=0;if(s>.12&&O.playing)O.idle=0,O.auto=null,O.act&&O.act.n!=="jump"&&O.act.n!=="bark"&&O.act.n!=="lick"&&(O.act=null),O.rest&&O.rest!=="beg"&&(O.rest=null),O.rest==="beg"&&(O.rest=null),a=Kt.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Bt(2.6,7.6,s);else if(O.auto){let l=O.auto,c=Math.hypot(l.x-te.x,l.z-te.z);l.t+=n;let h=Math.atan2(l.fx-te.x,l.fz-te.z);if(c<.22||l.t>2.2){O.speed=He(O.speed,0,14,n);let p=ir(h-O.yaw);O.yaw+=p*Math.min(1,n*9),Math.abs(p)<.08&&(O.auto=null,l.cb());return}if(a=Math.atan2(l.x-te.x,l.z-te.z),Math.abs(ir(a-h))>1.9&&c<2.2){O.yaw+=ir(h-O.yaw)*Math.min(1,n*7);let p=3*n;te.x+=Math.sin(a)*p,te.z+=Math.cos(a)*p,O.speed=He(O.speed,-3,8,n);return}o=Math.min(6,2+c*3)}if(a!=null){let l=ir(a-O.yaw),c=r?5.5:7.5;O.vyaw=He(O.vyaw,$t(l*8,-c,c),14,n),O.yaw+=O.vyaw*n,o*=Bt(.25,1,Ct(-.2,.75,Math.cos(l)))}else O.vyaw=He(O.vyaw,0,12,n);O.speed=He(O.speed,o,o>O.speed?5:9,n),Math.abs(O.speed)<.03&&(O.speed=0),te.x+=Math.sin(O.yaw)*O.speed*n,te.z+=Math.cos(O.yaw)*O.speed*n}function j0(n,t){for(let e of[1,-1]){let i=n.x+Math.sin(t)*e,s=n.z+Math.cos(t)*e,r=.95,a=0,o=0;for(let h of Rt.col)if(h.r){let u=i-h.x,p=s-h.z,f=Math.hypot(u,p),g=r+h.r;f<g&&f>1e-4&&(a+=u/f*(g-f),o+=p/f*(g-f))}else{let u=$t(i,h.x0,h.x1),p=$t(s,h.z0,h.z1),f=i-u,g=s-p,_=Math.hypot(f,g);_<r&&(_>1e-4?(a+=f/_*(r-_),o+=g/_*(r-_)):o+=h.z1-s+r)}if(Rt.lim){let h=Rt.lim;a+=$t(i+a,h.x0,h.x1)-(i+a),o+=$t(s+o,h.z0,h.z1)-(s+o),n.x+=a,n.z+=o;continue}let l=ps.x-1.7,c=ps.z-1.7;a+=$t(i+a,-l,l)-(i+a),o+=$t(s+o,-c,c)-(s+o),i+a<-5.6&&i+a>-22.4&&s+o<-17.2&&(o+=-17.2-(s+o)),n.x+=a,n.z+=o}}var Z0=(n,t,e=1.05)=>{if(Rt.lim?n<Rt.lim.x0||n>Rt.lim.x1||t<Rt.lim.z0||t>Rt.lim.z1:Math.abs(n)>ps.x-1.7||Math.abs(t)>ps.z-1.7||n<-5.6&&n>-22.4&&t<-17.2)return!1;for(let i of Rt.col)if(i.r?Math.hypot(n-i.x,t-i.z)<i.r+e:Math.hypot(n-$t(n,i.x0,i.x1),t-$t(t,i.z0,i.z1))<e)return!1;return!0},V_=()=>{Rt.fixed||j0(te,O.yaw)};function $0(n,t){if(Rt.groundAt)return Rt.groundAt(n,t);let e=Math.hypot(n-Rt.bed.x,t-Rt.bed.z),i=0;Math.abs(n+14)<5.6&&Math.abs(t+12)<3.6&&(i=.16);let s=Rt.rug;return Math.abs(n-s.x)<s.w/2&&Math.abs(t-s.z)<s.d/2&&(i=.16),Math.abs(n-21)<3&&Math.abs(t-9.3)<5.2&&(i=.16),e<4.6&&(i=Bt(.78,0,Ct(2.3,4.6,e))+.95*Math.exp(-(((e-3.3)/.75)**2))),i}var tg=()=>$0(te.x,te.z),W_=n=>Math.hypot(te.x-Rt[n].x,te.z-Rt[n].z);function X_(n){H_();let t=O.act,e=O.rest?Qe[O.rest]:ds,i=O.rest?6:9,s=O.speed,r=$t(Math.abs(s)/2.2),a=Ct(8,15,s),o=Bt(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Bt(.62,.42,a);if(O.gait=(O.gait+o*n*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let S=Math.min(2.25,Math.abs(s)*l/o);for(let x in L0){let y=(O.gait+Bt(L0[x],k_[x],Ct(4,9,s)))%1,D,M=0,z=0;if(y<l)D=.5-y/l,z=Bt(-.05,.35*(x[0]==="H"?1.2:1),Ct(.55,1,y/l));else{let V=(y-l)/(1-l);D=-.5+V*V*(3-2*V),M=Math.sin(Math.PI*Math.pow(V,.8))*Bt(.42,.85,a),z=Bt(.9,-.15,V)}Yt(x+"z",D*S*r+(x[0]==="F"?.12*a:0)),Yt(x+"y",M*r),Yt(x+"a",z*r)}let I=O.gait*Fh*2;Yt("y",(Math.sin(I)*Bt(.045,.12,a)-.1*a)*r),Yt("pitch",Math.sin(I*(a>.5?.5:1)+1)*Bt(.015,.055,a)*r),Yt("roll",Math.sin(O.gait*Fh)*.035*r*(1-a)),Yt("spineYaw",Math.sin(O.gait*Fh)*.05*r+$t(O.vyaw*.06,-.3,.3)),Yt("neck",Bt(.1,.28,a)*r+Math.sin(I+1)*.03*r),Yt("head",-.16*a*r),Yt("ear",(Math.sin(I+2)*.22+.12)*a),Yt("jaw",.32*a),Yt("tongue",.55*a);let E=Math.floor(O.gait*4);if(E!==D0&&(D0=E,Qf(Bt(.6,1,a)),O.playing)){$e("walk");for(let[x,y]of Rt.puddles.entries())if(Math.hypot(te.x-y.x,te.z-y.z)<y.r+.6){sd(),$e("puddle",x);let D=Math.min(1.6,.5+Math.abs(O.speed)*.08);for(let M=0;M<7;M++)P0(Fe(te.x+(Math.random()-.5)*1.4,.1,te.z+(Math.random()-.5)*1.6),Fe((Math.random()-.5)*D,0,(Math.random()-.5)*D),13624042);break}}}O.happy=He(O.happy,.35,.12,n);let c=O.happy+a*.4,h=Bt(8,17,$t(O.happy));O.rest==="sleep"&&(c=0),Yt("tail",.25*O.happy),Yt("tailYaw",Math.sin(Dn*h)*c*.75),O.happy>.7&&Yt("spineYaw",Math.sin(Dn*h)*.035*O.happy);let u=!t&&!O.held&&O.rest!=="sleep";if(O.pant=He(O.pant,u&&(O.rest==="sit"||O.happy>.75||O.warm>0)?1:0,3,n),O.warm=Math.max(0,(O.warm||0)+(a>.5?n*2:-n*.5)),O.warm=Math.min(O.warm,8),O.pant>.05){let S=Math.sin(Dn*15);Yt("jaw",(.6+.06*S)*O.pant),Yt("tongue",(.62+.05*S)*O.pant),Yt("chest",.008*S*O.pant),O.playing&&Math.floor(Dn*4.77)!==O.pi&&(O.pi=Math.floor(Dn*4.77),O.pant>.6&&Zf(O.pi&1))}O.held&&(Yt("jaw",.42),Yt("head",-.1));let p=0,f=0;if(od.multiplyScalar(Math.exp(-7*n)),t){t.t+=n;let S=t.t,I=K0[t.n],E=Ct(0,.18,S)*(1-Ct(I-.2,I,S)),x=(y,D)=>{let M=Math.floor(S*y);M!==t.k&&(t.k=M,D(M))};if(t.n==="bark"){r<.3&&(e=Qe.play,i=9,Yt("tailYaw",Math.sin(Dn*17)*.5));let y=0;for(let[D,M]of Md)S>D&&S<M&&(y=Math.pow(Math.sin(Math.PI*Math.pow((S-D)/(M-D),.8)),.7));Yt("jaw",y*.75),Yt("neck",-.16*y-.1*E),Yt("head",-.12*E),Yt("ear",.5*y),Yt("pitch",-.03*y),Yt("y",.05*y),O.happy=Math.max(O.happy,.7)}else if(ko[t.n])Xf(Yt,t.n,S,E,1),O.happy=1,x(1.3,()=>t.n==="greet"?Lh():Ph()),S>.3&&S<I-.3&&!(fe&&fe.b.act&&fe.b.act.n===t.n)?O.act=null:S>1.4&&!t.ok&&(t.ok=1,$e(t.n));else if(t.n==="shake"){let y=Math.sin(S*46),D=Math.sin(S*46-1.1),M=E*(1-S/I*.4);Yt("roll",D*.2*M),Yt("headRoll",y*.62*M),Yt("neckYaw",Math.sin(S*46-.4)*.16*M),Yt("ear",Math.abs(y)*1.1*M),Yt("spineYaw",D*.1*M),Yt("tailYaw",D*.8*M),Yt("lid",.8*E);let z=Math.cos(O.yaw),V=-Math.sin(O.yaw);od.set(z*y,.18,V*y).multiplyScalar(.75*M)}else if(t.n==="lick"){let y=S%1.2/1.2;Yt("jaw",.28*Math.sin(y*Math.PI)*E),Yt("lick",Math.sin(y*Math.PI)**1.5*E),Yt("tongue",.5*Math.sin(y*Math.PI)*E),Yt("head",-.06*E)}else if(t.n==="wash"){e=Qe.wash;let y=Math.sin(S*11);Yt("FRy",y*.2),Yt("FRz",Math.cos(S*11)*.1),Yt("head",.16*y),Yt("headRoll",.08*y),Yt("lid",.75*E),Yt("lick",Math.max(0,Math.sin(S*5.5))*.5),Yt("jaw",.1),i=7}else if(t.n==="roll"){if(e=S<.45?Qe.lie:S<I-.5?Qe.belly:Qe.lie,i=S<.45?9:7,e===Qe.belly){let y=Math.sin((S-.9)*7);Yt("roll",y*.42),Yt("spineYaw",Math.cos((S-.9)*7)*.24);for(let[D,M]of[["FL",0],["FR",2],["HL",1],["HR",3]])Yt(D+"y",Math.sin(S*8+M)*.22),Yt(D+"z",Math.cos(S*7+M)*.2);Yt("ear",-.4)}O.happy=1}else if(t.n==="dig"){e=Qe.dig;let y=S*17;Yt("FLz",.75+.55*Math.sin(y)),Yt("FLy",Math.max(0,Math.cos(y))*.5),Yt("FRz",.75-.55*Math.sin(y)),Yt("FRy",Math.max(0,-Math.cos(y))*.5),Yt("chest",.03*Math.sin(y)),Yt("roll",.03*Math.cos(y)),x(5.4,()=>{Ih();let M=Fe(te.x+Math.sin(O.yaw)*1.6,te.y+.1,te.z+Math.cos(O.yaw)*1.6);if(N0()||t.md||Ee==="walk"&&te.x>8)for(let z=0;z<4;z++)P0(M,Fe(-Math.sin(O.yaw),0,-Math.cos(O.yaw)),Ee==="walk"?7031860:void 0)});let D=t.md;D&&S>1.9&&!D.done&&(D.done=!0,D.o.scale.y=.1,U_(D.x,.5,D.z),$e("mound",Rt.mounds.indexOf(D)),tr(),O.happy=1)}else if(t.n==="sniff")e=Qe.eat,i=6,Yt("neck",-.42+.05*Math.sin(S*13)),Yt("head",-.05+.05*Math.sin(S*17)),Yt("headYaw",.16*Math.sin(S*2.6)),x(1.3,()=>Lh()),S>1.2&&t.sn&&($e("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,O.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=Qe.eat,i=8,S>.45){if(t.n==="drink"){let y=Math.max(0,Math.sin(S*20));Yt("jaw",.16+.1*y),Yt("tongue",.1+.32*y),Yt("head",.05*y),x(3.2,()=>Ph())}else{let y=Math.sin(S*21);Yt("jaw",.16+.16*y),Yt("head",.045*Math.sin(S*10.5)),Yt("neck",.05*Math.sin(S*5)),x(3.3,()=>jf())}if(t.n==="eat"){let y=Rt.food.level;Rt.food.level=y-n*.24<.07?0:y-n*.24,kh(),Rt.food.level<=.02&&y>.02&&($e("food"),cn("\u98DF\u6652\u5587\uFF0C\u64B3\u300C\u52A0\u7CE7\u300D\u53EB\u4E3B\u4EBA"))}t.n==="treat"&&t.t0&&S>.9&&(Rt.root.remove(t.t0.m),Rt.treats.splice(Rt.treats.indexOf(t.t0),1),t.t0=null,$e("treat"),O.happy=1)}S>I&&(t.n==="drink"&&$e("water"),t.n!=="treat"&&(O.next="lick"))}else if(t.n==="open")Yt("neck",.5*E),Yt("head",.15*Math.sin(S*14)*E),Yt("FRy",.8*E),Yt("FRz",.7*E),S>.4&&!t.g.open&&N_(t.g,t.i),O.happy=1;else if(t.n==="grab"){if(e=Qe.eat,i=11,Yt("jaw",.5*Ct(.1,.3,S)),S>.42&&!O.held){let y=t.it;y.held=!0,O.held=y,se.B.jaw.attach(y.o),y.o.position.set(0,.14,.62),y.o.quaternion.identity(),y.name==="\u62D6\u978B"&&y.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(S<.16?Yt("y",-.55*Ct(0,.14,S)):(t.go||(t.go=1,O.jumpV=15.5),e=Qe.jump,i=16,O.jumpV-=46*n,O.jumpY+=O.jumpV*n,Yt("ear",-O.jumpV*.05),O.jumpY<=0&&(O.jumpY=0,O.act=null,Xo(),Yt("y",-.4),O.land=.22)));if(O.act&&S>I){let y=O.next;if(O.next=null,O.act=null,y&&sn(y),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let D={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||N0()?$e(D):Ee==="home"&&cn("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&Ee==="groom"&&tS()}}}if(O.land>0&&(O.land-=n,Yt("y",-.35*Math.sin($t(O.land/.22)*Math.PI))),O.rest==="sleep"&&(O.restT=(O.restT||0)+n,Yt("y",Math.sin(Dn*1.7)*.02),Yt("chest",Math.sin(Dn*1.7)*.03),Math.floor(Dn*1.7/Math.PI)!==O.sn&&(O.sn=Math.floor(Dn*1.7/Math.PI),ed(O.sn&1)),O.restT>4&&W_("bed")<3&&$e("nap")),O.rest==="beg"&&(O.restT=(O.restT||0)+n,Yt("FLy",Math.sin(Dn*7)*.12),Yt("FRy",-Math.sin(Dn*7)*.12),Yt("roll",Math.sin(Dn*2.3)*.03),O.restT>5&&(O.rest="sit")),nr>0){nr-=n;let S=Ct(0,.3,nr);Yt("lid",.75*S),Yt("headRoll",.13*Math.sin(Dn*3)*S),Yt("head",-.08*S),O.happy=1}let g=O.look;g.t-=n;let _=!t&&O.rest!=="sleep"&&nr<=0&&!Nn&&Wh<=0;if(g.t<0){g.t=1.6+Math.random()*2.8;let S=Math.random();g.mode=fe&&S<.45?"boy":O.playing?S<.55?"cam":"rand":"cam",g.rx=(Math.random()-.5)*1.3,g.ry=(Math.random()-.5)*.3,g.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let d=0,m=0;if(_){if((g.mode==="cam"||g.mode==="boy"&&fe)&&r<.5){let S=se.world("head"),I=Fe().copy(g.mode==="boy"?fe.D.world("head"):We.position).sub(S),E=ir(Math.atan2(I.x,I.z)-O.yaw);Math.abs(E)<1.9&&(d=$t(E,-1.05,1.05),m=-$t(Math.atan2(I.y,Math.hypot(I.x,I.z)),-.5,.55)*.8)}else r<.5&&(d=g.rx,m=g.ry);Yt("headRoll",g.roll*(1-r)*(O.rest!=="beg"?1:0))}g.r=He(g.r||0,se.off.headRoll||0,t?40:6,n),se.off.headRoll=g.r,g.x=He(g.x,d,5,n),g.y=He(g.y,m,5,n),Ee==="walk"&&O.rest==="sit"&&O.playing&&te.x<-5.5?(O.seaT=(O.seaT||0)+n,O.seaT>2.5&&$e("sea")):O.seaT=0,O.askT>0&&(O.askT-=n),Math.abs(O.speed)>.3?(O.lone=0,O.loneN=0):si==="sugar"&&O.playing&&!Rt.fixed&&!t&&!O.auto&&!O.held&&nr<=0&&(!O.rest||O.rest==="sit")&&!document.querySelector(".sheet.on,#shot.on")&&(O.lone=(O.lone||0)+n,O.lone>[9,25,45][Math.min(2,O.loneN||0)]&&(O.lone=0,O.loneN=(O.loneN||0)+1,sn("bark",{self:1}),cn("Sugar \u60F3\u4F60\u540C\u4F62\u73A9"))),!t&&!O.rest&&O.speed===0&&!O.auto&&O.playing&&Ee!=="groom"&&(O.idle+=n,O.idle>7&&(O.rest="sit")),O.ground=He(O.ground,tg(),14,n),te.y=O.ground,se.root.position.set(te.x,te.y+O.jumpY,te.z),se.root.rotation.y=O.yaw,se.to(e,i,n),se.solve(Dn,n,g);let v=Fe().subVectors(se.root.position,Vh).divideScalar(Math.max(n,.004));Vh.copy(se.root.position);let P=se.furMat.uniforms;Aa.lerp(v,1-Math.exp(-9*n)),P.uSway.value.set(-Aa.x*.022+Math.sin(Dn*1.3)*.012,-Aa.y*.02,-Aa.z*.022).add(od),P.uPet.value.w=He(P.uPet.value.w,nr>.3?1:0,10,n)}var N0=()=>{let n=Rt.rug;return Math.abs(te.x-n.x)<n.w/2&&Math.abs(te.z-n.z)<n.d/2},ld=0;function q_(n){ld-=n;for(let t of Rt.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*n,t.cy+=t.vy*n;let o=U0(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=te.x+Math.sin(O.yaw)*o,c=te.z+Math.cos(O.yaw)*o,h=t.x-l,u=t.z-c,p=Math.hypot(h,u),f=1.35;if(p<f&&O.jumpY<1){t.x=l+h/p*f,t.z=c+u/p*f;let g=Math.max(5,Math.abs(O.speed)*1.55);ld<0&&Math.abs(O.speed)>1&&(t.vx=h/p*g+Math.sin(O.yaw)*g*.5,t.vz=u/p*g+Math.cos(O.yaw)*g*.5,ld=.5,Xo(),$e("ball"),O.happy=1,g>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of Rt.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=$t(t.x,o.x0,o.x1),c=$t(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,p=t.z-c,f=Math.hypot(u,p);if(f<h&&f>1e-4){let g=u/f,_=p/f;t.x=l+g*h,t.z=c+_*h;let d=t.vx*g+t.vz*_;d<0&&(t.vx-=1.6*d*g,t.vz-=1.6*d*_)}}}if(Rt.lim){let o=Rt.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let p=$t(t[l],h,u);p!==t[l]&&(t[l]=p,t[c]*=-.6)}}let e=(Rt.lim?300:ps.x)-.5-t.r,i=Rt.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:ps.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>i&&(t.z=Math.sign(t.z)*i,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*n);t.x+=t.vx*n,t.z+=t.vz*n,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(yd.setFromAxisAngle(Fe(t.vz/s,0,-t.vx/s),s*n/t.r));let a=U0(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of Rt.treats)t.v&&(t.v.y-=42*n,t.m.position.addScaledVector(t.v,n),t.m.rotation.x+=n*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of Rt.gifts)if(t.open&&t.t<1.2){t.t+=n;let e=t.t;t.lid.position.set(t.s*1.05*Ct(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*Ct(.05,.6,e)}}var U0=(n,t)=>{if(Rt.groundAt)return Rt.groundAt(n,t);if(Math.hypot(n-Rt.bed.x,t-Rt.bed.z)<2.4)return .8;let i=Rt.rug;return Math.abs(n-i.x)<i.w/2&&Math.abs(t-i.z)<i.d/2||Math.abs(n+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(n-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function Y_(n){let t=O.speed>2&&Kt.drag<=0;if(Kt.drag-=n,t&&(vn.x||vn.y)){let u=ir(O.yaw+Math.PI-Kt.yaw);Math.abs(u)<2.5&&(Kt.yaw+=u*Math.min(1,n*.75))}let e=O.rest==="lie"||O.rest==="sleep"||O.act&&O.act.n==="roll"?1.35:O.rest==="sit"||!O.playing?2.45:2.6;Kt.ty=He(Kt.ty,e,4,n);let i=fe&&O.act&&ko[O.act.n]&&fe.b.act;if(Kt.two=He(Kt.two||0,i?1:0,4,n),!i)Kt.side=null;else if(Kt.drag<=0){if(Kt.side==null){let u=(te.x+fe.pos.x)/2,p=(te.z+fe.pos.z)/2,f=1e9;for(let g of[1.57,-1.57,1.1,-1.1,2.04,-2.04,.7,-.7,2.44,-2.44]){let _=O.yaw+g,d=Math.abs(ir(_-Kt.yaw))*.5+Math.abs(Math.abs(g)-1.57)*1.5;for(let m of[-1.6,0,1.6])for(let v=2;v<=12;v++){let P=Kt.dist*v/12,S=u+Math.sin(O.yaw)*m+Math.sin(_)*P,I=p+Math.cos(O.yaw)*m+Math.cos(_)*P,E=1.9+P*Math.sin(Kt.pitch);if(Math.abs(S)>Rt.room.x||Math.abs(I)>Rt.room.z){d+=.15;continue}if(Rt.col.some(x=>E<x.h&&(x.r?Math.hypot(S-x.x,I-x.z)<x.r+.3:S>x.x0-.3&&S<x.x1+.3&&I>x.z0-.3&&I<x.z1+.3))){d+=1.5;break}}d<f&&(f=d,Kt.side=_)}Kt.hi=f>1.5+.8}Kt.yaw+=ir(Kt.side-Kt.yaw)*Math.min(1,n*3.2)}let s=Kt.two*($s/2-.4);if(Kt.turn>.001){let u=Kt.turn*Math.min(1,n*6);Kt.yaw+=u,Kt.turn-=u}Kt.tgt.set(He(Kt.tgt.x,te.x+Math.sin(O.yaw)*(.4+s),11,n),He(Kt.tgt.y,te.y+Kt.ty+O.jumpY*.75,9,n),He(Kt.tgt.z,te.z+Math.cos(O.yaw)*(.4+s),11,n));let r=Kt.dist*(We.aspect<1?1+.24*Kt.two:1),a=0,o=u=>{let p=Math.cos(u),f=Math.sin(Kt.yaw)*p,g=Math.sin(u),_=Math.cos(Kt.yaw)*p;for(let d=2;d<=14;d++){let m=r*d/14,v=Kt.tgt.x+f*m,P=Kt.tgt.y+g*m,S=Kt.tgt.z+_*m;if(Math.abs(v)>Rt.room.x||Math.abs(S)>Rt.room.z)break;for(let I of Rt.col)if(!(P>I.h||I.r<1&&I.h>5)&&(I.r?Math.hypot(v-I.x,S-I.z)<I.r+.35:v>I.x0-.4&&v<I.x1+.4&&S>I.z0-.4&&S<I.z1+.4))return!0}return!1};for(;O.playing&&a<1.1&&Kt.pitch+a<1.35&&o(Kt.pitch+a);)a+=.1;i&&Kt.hi&&(a=Math.max(a,.5)),Kt.ex=He(Kt.ex||0,a,5,n);let l=Math.min(1.4,Kt.pitch+Kt.ex),c=Math.cos(l),h=Fe(Math.sin(Kt.yaw)*c,Math.sin(l),Math.cos(Kt.yaw)*c);if(h.y<0&&(r=Math.min(r,(Kt.tgt.y-.35)/-h.y)),Kt.r=He(Kt.r??r,r,r<(Kt.r??r)?18:5,n),We.position.copy(Kt.tgt).addScaledVector(h,Kt.r),O.playing)We.lookAt(Kt.tgt.x,Kt.tgt.y+.15-(Ee==="groom"?Kt.r*(We.aspect<1?.085:.05):0),Kt.tgt.z);else{let u=We.aspect<1?0:Kt.r*.2,p=Fe(Math.cos(Kt.yaw),0,-Math.sin(Kt.yaw)),f=Kt.tgt.clone().addScaledVector(p,-u);f.y+=We.aspect<1?-Kt.r*.13:0,We.position.addScaledVector(p,-u),We.lookAt(f)}Rt.cut(We.position)}var _d=1;function K_(){let n=se.furMat.uniforms,t=Un.domElement.height,e=2*Math.tan(We.fov*Math.PI/360)/t;n.uPx.value=e;let i=4.5/(Kt.r*e)/1500,s=$t(Ur*$t(i*1.25,.35,1),.22,1);if(se.fur.geometry.instanceCount=Math.floor(se.strands.count*s),n.uWide.value=Math.min(1.9,Math.pow(s,-.62))*_d,se.fur.visible=!0,n.uKeep.value=Ni.keep,fe){let r=fe.D,a=r.furMat.uniforms,o=Fe(fe.pos.x,fe.pos.y+2.2,fe.pos.z),l=Math.max(3,o.distanceTo(We.position)),c=4.5/(l*e)/1500,h=$t(Ur*$t(c*1.25,.25,1),.18,1)*.62,u=o.project(We),p=4/l;r.fur.visible=u.z<1&&Math.abs(u.x)<1+p*3/We.aspect&&Math.abs(u.y)<1+p*3,a.uPx.value=e,r.fur.geometry.instanceCount=Math.floor(r.strands.count*h),a.uWide.value=Math.min(2.4,Math.pow(h,-.62))*_d,a.uKeep.value=Ni.keep}}var cd=0,Nh=0,Bh=[],zh=!1,Qo=2;function J_(n){if(document.hidden||n>.4)return;if(Qo>0){Qo-=n;return}if(cd++,Nh+=n,Nh<1.4)return;let t=Nh/cd*1e3;if(cd=Nh=0,window.__ms=t,!(zh||t<22)){if(Bh.push(t),Bh.length>=3&&t>Bh[0]*.88){Ur=1,Fr=z0,zh=!0,$o();return}Ur>Ni.min+.05?Ur=Math.max(Ni.min,Ur-.2):Fr>1.25?(Fr=Math.max(1.25,Fr-.35),$o()):zh=!0,Qo=.6}}var jo=null;function Q_(){if(!O.playing||Ee==="groom")return;let n=Kh();(!jo||jo.d!==n.d)&&(ue("#main b").textContent=n.l,ue("#main").setAttribute("aria-label",n.d)),jo=n}function j_(){let n=26/Ni.sh,t=Math.round(te.x/n)*n,e=Math.round(te.z/n)*n;Qn.target.position.set(t,1,e),Qn.position.set(t,1,e).addScaledVector(Xh,34),Qn.target.updateMatrixWorld()}var hd=0,ud=0;function Zo(n){Dn+=n,G_(n),V_(),D_(n),X_(n),q_(n),O_(n),fe&&fe.update(n),Rt.update(n,te.x,te.z,Math.abs(O.speed)),$_(n),Y_(n),ud-=n,ud<0&&(ud=.12,Q_()),j_(),K_()}var Sd=!1;function eg(n){if(requestAnimationFrame(eg),Sd||document.hidden)return;let t=Math.min(.05,(n-hd)/1e3||.016),e=(n-hd)/1e3;hd=n,Zo(t),Un.render(Hn,We),J_(e)}var Z_={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},Li="clip",Nn=null,Wh=0,Nr=0,xs=0,vi=-1,bd=!1,Ns=null,Uh=0,fd=0;function $_(n){if(Wh-=n,Ee!=="groom")return;let t=Rt.tools[Li];if(vi>=0){vi+=n;let e=Bt(-2.8,3.1,$t(vi/2.8)),i=se.styleTo(e,bd);if(xs=1,Ds(!0,.6),i)for(let s=0;s<5;s++)Rt.shed(Fe((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Fe(0,1,0),O.yaw),Fe(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);vi>3&&(vi=-1,Ds(!1),$e("style"),tr(),cn(bd?"\u5277\u6652\u5587":"\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),O.happy=1)}if(Nn){se.pose();let e=Nn.x/innerWidth*2-1,i=1-(Nn.y-Nn.lift)/innerHeight*2;ar.setFromCamera(new zt(e,i),We);let s=se.pick(ar.ray.origin,ar.ray.direction,.22);if(Ns=s,Wh=1.2,s){Uh=.35;let r=Z_[Li],a;if(Li==="grow"?(a=se.trim(s,r.r,1,n*1.6),a.n&&($e("grow"),Nr-=n,Nr<0&&(Nr=.28,er()))):Li==="cut"?(Nr-=n,Nr<0&&(Nr=.17,a=se.trim(s,r.r,r.len),id())):(a=se.trim(s,r.r,r.len),Ds(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&Li!=="grow"){xs=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)Rt.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(xs=1)}else(Li==="clip"||Li==="shave")&&Ds(!0,0)}else vi<0&&Ds(!1);Uh-=n;for(let e in Rt.tools)Rt.tools[e].visible=e===Li&&Uh>0&&!!Ns;if(Ns&&Uh>0){let e=Fe(0,1,0),i=Ns.n;t.position.copy(Ns.p).addScaledVector(i,Li==="grow"?.16:.1);let s=Fe().copy(We.position).sub(Ns.p).normalize(),r=i.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Fe().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(qo.makeBasis(o,r,a)),Li==="cut"){let l=.3*Math.abs(Math.sin(Dn*18))*(Nn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else Nn&&Li!=="grow"&&(t.position.x+=Math.sin(Dn*190)*.006)}if(fd-=n,fd<0&&xs){fd=.5;let e=se.trimmed();e.forEach((s,r)=>{s>.7&&$e("t"+r)});let i=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;ue("#pct").textContent=Math.round(i*100)+"%",i>.5&&$e("half"),!Nn&&vi<0&&(xs=0,ng())}}function tS(){for(let n=0;n<24;n++)Rt.shed(Fe((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Fe(0,1,0),O.yaw),Fe((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function ng(){let n="",t=se.cut,e=!1;for(let i=0;i<t.length;i++)t[i]<255&&(e=!0);if(!e){Wn.set(el("cut"),null);return}for(let i=0;i<t.length;i+=8192)n+=String.fromCharCode.apply(null,t.subarray(i,i+8192));Wn.set(el("cut"),{n:t.length,d:btoa(n),s:se.furMat.uniforms.uSleek.value})}function ig(n,t){let e=Wn.get(t,null);if(e)try{let i=atob(e.d),s=Math.min(i.length,n.cut.length);for(let r=0;r<s;r++)n.cut[r]=i.charCodeAt(r);n.spreadCut(s),n.furMat.uniforms.uSleek.value=e.s?1:0,n.cutDirty()}catch{}}function Id(n){Li=n,Ns=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===n))}document.querySelectorAll("[data-t]").forEach(n=>n.addEventListener("click",()=>{yi(),Id(n.dataset.t),n.blur()}));var nl={turn(){Kt.turn=(Kt.turn||0)+Math.PI/3},pose(){O.act=null,O.rest=O.rest==="sit"?null:"sit",Wh=0},shake(){sn("shake")},style(n=!1){vi<0&&((se.furMat.uniforms.uSleek.value||n)&&se.growAll(1),bd=n,se.furMat.uniforms.uSleek.value=n?1:0,O.act=null,O.rest=null,vi=0)},bare(){nl.style(!0)},sweep(){Rt.litter()?(Ih(),er(),Rt.sweep(),$e("sweep"),cn("\u6383\u4E7E\u6DE8\u5587")):cn("\u672A\u6709\u788E\u6BDB")},regrow(){se.growAll(1),se.furMat.uniforms.uSleek.value=0,xs=1,tr(),cn("\u5572\u6BDB\u751F\u8FD4\u6652"),ue("#pct").textContent="0%"}};document.querySelectorAll("[data-u]").forEach(n=>n.addEventListener("click",()=>{Y0(n.dataset.u),n.blur()}));document.querySelectorAll("[data-g]").forEach(n=>n.addEventListener("click",()=>{yi(),nl[n.dataset.g](),n.blur()}));var rr=ue("#joy"),sg=ue("#knob"),il=null;function rg(n){let t=rr.getBoundingClientRect(),e=t.width/2,i=(n.clientX-t.left-e)/e,s=(n.clientY-t.top-e)/e,r=Math.hypot(i,s),a=Math.min(1,r/.82),o=r?i/r*a:0,l=r?s/r*a:0;vn.x=o,vn.y=-l,vn.run=a>.94,sg.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,rr.classList.toggle("run",vn.run)}rr.addEventListener("pointerdown",n=>{yi(),il=n.pointerId,rr.setPointerCapture(il),rr.classList.add("on"),rg(n),n.preventDefault()});rr.addEventListener("pointermove",n=>{n.pointerId===il&&rg(n)});var eS=n=>{n.pointerId===il&&(il=null,vn.x=vn.y=0,vn.run=!1,sg.style.transform="",rr.classList.remove("on","run"))};for(let n of["pointerup","pointercancel","lostpointercapture"])rr.addEventListener(n,eS);var Di=new Map,sl=0,Ca=0;Us.addEventListener("pointerdown",n=>{if(yi(),Us.setPointerCapture(n.pointerId),Di.set(n.pointerId,[n.clientX,n.clientY]),Di.size===1&&(sl=0),Ee==="groom"&&O.playing&&Di.size===1&&vi<0){let t=n.pointerType==="touch"?34:0;se.pose(),ar.setFromCamera(new zt(n.clientX/innerWidth*2-1,1-(n.clientY-t)/innerHeight*2),We),se.pick(ar.ray.origin,ar.ray.direction,.22)&&(Nn={id:n.pointerId,x:n.clientX,y:n.clientY,lift:t},Nr=0)}if(Di.size>1&&(Nn=null),Di.size===2){let[t,e]=[...Di.values()];Ca=Math.hypot(t[0]-e[0],t[1]-e[1]),sl=99}});Us.addEventListener("pointermove",n=>{let t=Di.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,Nn){Nn.id===n.pointerId&&(Nn.x=n.clientX,Nn.y=n.clientY);return}if(Ee==="groom"&&Di.size===2&&(Kt.yaw-=e*.0031,Kt.pitch=$t(Kt.pitch+i*.0022,-.12,1.25)),Di.size===1)sl+=Math.abs(e)+Math.abs(i),sl>7&&(Kt.yaw-=e*.0062,Kt.pitch=$t(Kt.pitch+i*.0045,-.12,1.25),Kt.drag=2.5);else if(Di.size===2){let[s,r]=[...Di.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Ca&&ag(Ca/a),Ca=a}});var ag=n=>{Kt.dist=$t(Kt.dist*n,5.4,24)},og=n=>{if(Di.delete(n.pointerId)){if(Nn&&Nn.id===n.pointerId){Nn=null,Ca=0;return}Ca=0,n.type==="pointerup"&&sl<=7&&O.playing&&Ee!=="groom"&&nS(n.clientX,n.clientY)}};Us.addEventListener("pointerup",og);Us.addEventListener("pointercancel",og);Us.addEventListener("wheel",n=>{ag(Math.exp($t(n.deltaY,-120,120)*.0012)),n.preventDefault()},{passive:!1});var ar=new So;function nS(n,t){ar.setFromCamera(new zt(n/innerWidth*2-1,1-t/innerHeight*2),We);let e=r=>(r.skins.forEach(a=>a.computeBoundingSphere()),ar.intersectObjects(r.skins,!1)[0]),i=e(se),s=fe&&e(fe.D);if(s&&(!i||s.distance<i.distance)){let r=fe.D.furMat.uniforms.uPet.value;r.set(s.point.x,s.point.y,s.point.z,r.w),fe.pet(),er()}else i&&(se.furMat.uniforms.uPet.value.set(i.point.x,i.point.y,i.point.z,se.furMat.uniforms.uPet.value.w),nr=1.3,O.idle=0,O.rest==="sleep"&&(O.rest="lie"),$e("pet"),Math.random()<.3&&!O.act&&!O.held&&sn("lick"),er())}var F0={KeyE:()=>Kh().f(),Space:()=>sn("jump"),KeyG:()=>sn("bark"),KeyL:()=>sn("lick"),KeyR:()=>sn("sit"),KeyP:()=>sn("lie"),KeyX:()=>sn("sleep"),KeyC:()=>sn("wash"),KeyT:()=>sn("shake"),KeyZ:()=>sn("roll"),KeyF:()=>sn("dig"),KeyV:()=>sn("beg"),KeyB:()=>Pd((O.outfit+1)%4),KeyK:()=>Dd(),KeyM:()=>Ld()};addEventListener("keydown",n=>{if(!(n.metaKey||n.ctrlKey||n.altKey)){if(O.playing&&Ee==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[n.code];t?Id(t):n.code==="KeyR"?nl.pose():n.code==="KeyT"?nl.shake():n.code==="KeyK"?Dd():n.code==="KeyM"&&Ld();return}if(!O.playing){n.code==="Enter"&&se&&document.activeElement===document.body&&Qh();return}vn.keys[n.code]=1,!n.repeat&&F0[n.code]&&!(n.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&F0[n.code](),/Space|Arrow/.test(n.code)&&n.preventDefault()}});addEventListener("keyup",n=>{delete vn.keys[n.code]});addEventListener("blur",()=>{vn.keys={}});for(let n of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(n,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",n=>{n.target.closest("#tasks,#shot,.sheet")||n.preventDefault()},{passive:!1});var O0=0;document.addEventListener("touchend",n=>{let t=Date.now();t-O0<320&&!n.target.closest("button,a,.sheet")&&n.preventDefault(),O0=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(n=>n.addEventListener("click",()=>{sn(n.dataset.a),n.blur()}));ue("#main").addEventListener("click",()=>{Kh().f(),ue("#main").blur()});ue("#wear").addEventListener("click",()=>{er(),Pd((O.outfit+1)%4),ue("#wear").blur()});ue("#more").addEventListener("click",()=>{let n=document.body.classList.toggle("acts");ue("#more").setAttribute("aria-expanded",n),n&&(vs||innerHeight<600)&&ue("#tasks").classList.remove("open"),ue("#more").blur()});ue("#th").addEventListener("click",()=>{let n=ue("#tasks").classList.toggle("open");ue("#th").setAttribute("aria-expanded",n),n&&(vs||innerHeight<600)&&document.body.classList.remove("acts"),ue("#th").blur()});function Ld(){Jf(!dn),ue("#mute").setAttribute("aria-pressed",dn),ue("#mute").textContent=dn?"\u958B\u8072":"\u975C\u97F3"}ue("#mute").addEventListener("click",()=>{yi(),Ld(),ue("#mute").blur()});var lg=null;function Dd(){Zo(1e-4),Un.render(Hn,We),Us.toBlob(n=>{if(!n)return;lg=n;let t=ue("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(n),ue("#save").href=t.src,ue("#shot").classList.add("on")},"image/jpeg",.93),nd(),(Ee==="home"?Math.hypot(te.x+14,te.z+12)<6:Ee==="walk"||se.trimmed()[0]>.1)&&$e("photo")}ue("#photo").addEventListener("click",()=>{Dd(),ue("#photo").blur()});ue("#shut").addEventListener("click",()=>ue("#shot").classList.remove("on"));ue("#share").addEventListener("click",async()=>{try{let n=new File([lg],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[n]})?await navigator.share({files:[n]}):ue("#save").click()}catch{}});Us.addEventListener("webglcontextlost",n=>{n.preventDefault(),ue("#lost").classList.add("on")});function Qh(){yi(),O.playing||(si==="sugar"?Ch(1):tr()),O.playing=!0,O.happy=1,document.body.classList.add("play"),Kt.dist=Ee==="groom"?We.aspect<1?13:11.5:We.aspect<1?15:13.5,Kt.pitch=Ee==="groom"?.16:.24,O.rest=Ee==="groom"?null:"sit",Dh(Ee==="walk"),Ee==="groom"?(Kt.yaw=O.yaw+.9,Gh(0),xs=1,cn(Or("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB"))):(Gh(O.want),Ee==="walk"&&cn(Or(vs?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857"))),!vs&&Ee!=="groom"&&document.body.classList.add("acts"),Yh(),document.activeElement?.blur()}ue("#go").addEventListener("click",()=>{se&&Qh()});var Ko={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]},fe=null,ys=!1,cg=(n,t)=>g0(t,{voice:n==="sugar",W:()=>Rt,sugar:{pos:te,st:O},cam:We,push:j0,open:Z0,ground:$0,S:ad,playing:()=>O.playing,viewYaw:()=>Kt.yaw,head:()=>se.world("head"),meet:Cd,caught(){O.happy=1,tr(),$e("catch"),cn(sr("\u8FFD\u5230 Sugar \u5587"))},away(){cn(sr("Sugar \u8DD1\u7529\u5497\uFF0C\u518D\u8FFD\u904E"))}});function Nd(){ue("#title h1").textContent=Or(Ko[Ee][0]),ue("#title p").textContent=Or(Ko[Ee][1]),ys||(ue("#go").textContent=Or(Ko[Ee][2])),document.title=Or(Ko[Ee][0])}function Hr(){let n=!!fe;document.body.classList.toggle("two",n),Ee&&(Ra=k0(Ee),Yh(),Nd()),zr.groom&&(zr.groom.stool.visible=n);for(let t of["#pal","#boy"])ue(t).setAttribute("aria-pressed",n),ue(t).disabled=ys;document.querySelectorAll("[data-h]").forEach(t=>{t.setAttribute("aria-pressed",t.dataset.h===si),t.disabled=ys}),ue("#pal").textContent=ys?"\u963F Boy \u569F\u7DCA\u2026":n?`${tl()} \u966A\u4F4F\u73A9`:sr("\u52A0 Sugar \u966A\u73A9"),ue("#pn").textContent=`${tl()} \u966A\u4F4F\u73A9`,ue("#boy").textContent=ys?"\u569F\u7DCA\u2026":n?"\u6536\u8D77":"\u52A0\u5165"}var rl=()=>{for(let n in ri)ri[n].group.visible=n===si||!!fe},Ud=()=>{let n=al();ri[n]&&ri[n].outfit(Wn.get(n==="boy"?"outfit.boy":"outfit",n==="boy"?0:3))};async function Fd(n){if(ri.boy)return!0;ys=!0,Hr();let t=performance.now(),e=async()=>{performance.now()-t>7&&(await new Promise(i=>setTimeout(i,0)),t=performance.now())};try{let i=await Vf({count:Math.round(+(Lr.get("n")||Ni.n[vs?0:1])),seg:Ni.seg[vs?0:1],coat:"boy",pause:e,progress:async s=>{n&&n(s),await new Promise(r=>setTimeout(r,n?0:16))}});return i.group.visible=!1,Hn.add(i.group),i.furMat.uniforms.uSun.value.copy(Xh),ig(i,"cut.boy"),Rt&&fg(i,Rt.light),ri.boy=i,qh.boy=cg("boy",i),ys=!1,!0}catch(i){return console.error(i),ys=!1,cn("\u963F Boy \u569F\u5514\u5230\uFF0C\u8ACB\u518D\u8A66"),Hr(),!1}}var hg=()=>{Bh=[],zh=!1,Qo=2};async function wd(n){if(!(ys||!se||n===!!fe)){if(n&&!await Fd()){Wn.set("boy",!1);return}if(Wn.set("boy",n),!n){fe=null,rl(),Hr(),O.playing&&cn(`${tl()} \u8FD4\u53BB\u4F11\u606F`);return}fe=qh[al()],Ud(),rl(),fe.enter(),Hr(),hg(),O.playing&&cn(`${tl()} \u569F\u5497\uFF0C\u884C\u57CB\u53BB\u5C31\u53EF\u4EE5\u540C\u4F62\u73A9`)}}async function ug(n){if(ys||!se||n===si||n==="boy"&&!await Fd())return;O.held&&Jh(),Nn=null,vi>=0&&(vi=-1,Ds(!1)),xs&&(ng(),xs=0),Ns=null;let t=fe,e=te.x,i=te.z,s=O.yaw;Wn.set("hero",n),si=n,se=ri[n],O.act=O.auto=null,O.jumpY=0,O.speed=0,O.rest=Ee==="groom"?null:"sit",nr=0,t?(fe=qh[al()],Rt.fixed?(fe.enter(),se.snap(Qe.stand)):(te.set(t.pos.x,t.pos.y,t.pos.z),O.yaw=t.b.yaw,O.ground=te.y,fe.place(e,i,s),fe.b.rest="sit",fe.b.restT=2),Ud()):se.snap(Qe[O.rest||"stand"]),Vh.copy(te),Aa.set(0,0,0),O.want=Wn.get(el("outfit"),n==="boy"?0:3),Gh(Ee==="groom"?0:O.want),rl(),xs=Ee==="groom"?1:0,jo=null,Hr(),hg(),O.playing&&cn(Or("\u800C\u5BB6\u4F60\u4FC2 Sugar"))}for(let n of["#pal","#boy"])ue(n).addEventListener("click",()=>{yi(),wd(!fe),ue(n).blur()});document.querySelectorAll("[data-h]").forEach(n=>n.addEventListener("click",()=>{yi(),ug(n.dataset.h),n.blur()}));function iS(n){Hn.background=new ae(n.bg),Hn.fog=n.fog?new Ya(...n.fog):null,Hn.environmentIntensity=n.env,Qn.intensity=n.sunI,md.intensity=n.fog?.55:.32,md.groundColor.setHex(n.fog?8358506:13212266),We.far=n.far,We.updateProjectionMatrix();for(let t in ri)fg(ri[t],n)}function fg(n,t){let e=n.furMat.uniforms;e.uSunC.value.setRGB(...t.sun),e.uSky.value.setRGB(...t.sky),e.uGnd.value.setRGB(...t.gnd),e.uFill.value.setRGB(...t.fill)}function Ed(n){if(Ko[n]||(n="home"),n!==Ee){O.held&&Jh(),Ee=n,Rt=P_(n);for(let t in zr)zr[t].root.visible=t===n;document.body.dataset.mode=n,iS(Rt.light),n==="home"&&!Rt.hung&&(Rt.hung=!0,kh(),rS()),Rt.onScare=()=>{rd(),O.happy=1,$e("bird")},te.set(Rt.start.x,0,Rt.start.z),O.yaw=Rt.start.yaw,O.ground=te.y=tg(),O.speed=0,O.act=O.auto=null,O.jumpY=0,O.rest=n==="groom"?null:"sit",O.happy=.8,se.snap(Qe[O.rest||"stand"]),Vh.copy(te),Aa.set(0,0,0),Kt.tgt.set(te.x,te.y+2.6,te.z),Kt.yaw=O.yaw+(n==="groom"?.55:.12),Kt.pitch=.1,Kt.dist=We.aspect<1?14.5:12.5,Kt.ex=0,Kt.r=null,Nn=null,Ns=null,vi=-1,jo=null,fe&&(fe.enter(),Hr()),O.want!=null&&Gh(n==="groom"?0:O.want),Ra=k0(n),gs=Wn.get(Hh("prog"),{}),Oh=Wn.get(Hh("sets"),{}),Yh(),Nd(),document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===n)),Qo=2}}var jh=n=>{for(let t of["place","set"])ue("#"+t).classList.toggle("on",t===n);vn.x=vn.y=0,vn.run=!1,vn.keys={}},dd=!1;async function sS(n){if(jh(null),!se||dd||n===Ee)return;dd=!0;let t=O.playing;ue("#go").disabled=!0,ue("#go").textContent="\u53BB\u7DCA\u2026",t&&cn("\u53BB\u7DCA"+{home:"\u5C4B\u4F01",groom:"\u526A\u6BDB\u5E97",walk:"\u884C\u8857"}[n]+"\u2026"),await new Promise(e=>setTimeout(e,60)),Ds(!1),Dh(!1),document.body.classList.remove("acts"),ue("#tasks").classList.remove("open"),Ed(n);try{history.replaceState(null,"",Ee==="home"?location.pathname+location.search:"#"+Ee)}catch{}ue("#go").disabled=!1,t&&Qh(),dd=!1}document.querySelectorAll("[data-m]").forEach(n=>n.addEventListener("click",()=>{yi(),sS(n.dataset.m),n.blur()}));document.querySelectorAll("[data-o]").forEach(n=>n.addEventListener("click",()=>{jh(n.dataset.o),n.blur()}));document.querySelectorAll(".sheet").forEach(n=>n.addEventListener("click",t=>{(t.target===n||t.target.closest("[data-x]"))&&jh(null)}));addEventListener("keydown",n=>{n.code==="Escape"&&jh(null)});document.querySelectorAll("[data-d]").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.d===pd),n.addEventListener("click",()=>{if(n.dataset.d===pd)return;Wn.set("model",n.dataset.d),ue("#go").disabled=!0,ue("#go").textContent="\u63DB\u7DCA\u72D7\u4ED4\u2026";let t=new URL(location.href);t.searchParams.delete("dog"),history.replaceState(null,"",t),setTimeout(()=>location.reload(),60)})});function rS(){let n=se;se=ri.sugar;for(let i in ri)ri[i].group.visible=i==="sugar";let t=new kn(17,4.2/5.2,.1,100),e=se.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([i,s,r,a],o)=>{se.outfit(i),se.snap({...Qe[s],jaw:.62,tongue:.62,headRoll:a*.6}),se.root.position.set(-14,.16,-12),se.root.rotation.y=r,se.solve(1,.016,{x:0,y:0}),Qn.target.position.set(-14,1,-12),Qn.position.copy(Qn.target.position).addScaledVector(Xh,34),Qn.target.updateMatrixWorld(),t.position.set(-13.2,4.3,5.5),t.lookAt(-14,s==="lie"?1.6:2.6,-12);let l=new ni(420,520,{samples:4,type:mi});e.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,Un.setRenderTarget(l),Un.render(Hn,t),Un.setRenderTarget(null),Rt.frames[o].material.map=l.texture,Rt.frames[o].material.needsUpdate=!0}),se=n,rl(),si!=="sugar"&&Ud()}var B0=()=>new Promise(n=>setTimeout(n,0));(async()=>{await B0();let n=+(Lr.get("n")||Ni.n[vs?0:1]);_d=Math.pow(n/Td.std.n[vs?0:1],-.55),se=await Vf({count:n,seg:Ni.seg[vs?0:1],progress:async t=>{ue("#bar i").style.width=t*100+"%",await B0()}}),Hn.add(se.group),se.furMat.uniforms.uSun.value.copy(Xh),ig(se,"cut"),ri.sugar=se,qh.sugar=cg("sugar",se),(Lr.get("hero")||Wn.get("hero","sugar"))==="boy"&&(ue("#go").textContent="\u963F Boy \u569F\u7DCA\u2026",await Fd(t=>{ue("#bar i").style.width=t*100+"%"})&&(si="boy",se=ri.boy,rl())),O.want=Lr.has("outfit")?+Lr.get("outfit"):Wn.get(el("outfit"),si==="boy"?0:3),Ed(location.hash.slice(1)||"home"),Zo(.016),Un.render(Hn,We),ue("#bar").hidden=!0,ue("#go").disabled=!1,Nd(),window.__g={get boy(){return fe},setBoy:wd,setHero:ug,get hero(){return si},dogs:ri,get D(){return se},get W(){return Rt},get mode(){return Ee},setMode:Ed,setTool:Id,GA:nl,st:O,view:Kt,pos:te,act:sn,near:Kh,wear:Pd,input:vn,R:Un,step:Zo,start:Qh,get prog(){return gs},cam:We,scene:Hn,get q(){return Ur},get dpr(){return Fr},sim(t){Sd=!0;for(let e=0;e<t*60;e++)Zo(1/60);Un.render(Hn,We),Un.getContext().finish()},live(){Sd=!1}},window.ready=1,requestAnimationFrame(eg),Hr(),(Lr.has("boy")?+Lr.get("boy"):Wn.get("boy",!1))&&wd(!0)})().catch(n=>{ue("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(n)})});export default aS();
