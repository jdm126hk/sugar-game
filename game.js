var z0=Object.defineProperty;var Qn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var H0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},k0=(i,t)=>{for(var e in t)z0(i,e,{get:t[e],enumerable:!0})};function G0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function W0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kp(){let i=Ba("canvas");return i.style.display="block",i}function za(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function Gp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ge(...i){i=Gp(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=Gp(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in yd||(yd[t]=!0,ge(...i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function X0(i,t){return(i%t+t)%t}function Fh(i,t,e){return(1-e)*i+e*t}function Qc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function q0(){let i={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fa]:{primaries:t,whitePoint:n,transfer:Oa,toXYZ:Md,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Ke,toXYZ:Md,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}function Wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){nr.fromArray(i,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),c=e.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Pd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ws()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function cg(i,t,e,n,s,r,a,o){let l;if(t.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vs,o),l===null)return null;ml.copy(o),ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ll),i.getVertexAttribute("position",l,cl),i.getVertexAttribute("position",c,hl);let h=cg(i,t,e,n,ll,cl,hl,Fd);if(h){let u=new J;Ga.getBarycoord(Fd,ll,cl,hl,u),s&&(i.getVertexAttribute("uv",o,ul),i.getVertexAttribute("uv",l,fl),i.getVertexAttribute("uv",c,dl),h.uv=new Ut().addScaledVector(ul,u.x).addScaledVector(fl,u.y).addScaledVector(dl,u.z)),r&&(i.getVertexAttribute("uv1",o,ul),i.getVertexAttribute("uv1",l,fl),i.getVertexAttribute("uv1",c,dl),h.uv1=new Ut().addScaledVector(ul,u.x).addScaledVector(fl,u.y).addScaledVector(dl,u.z)),a&&(i.getVertexAttribute("normal",o,Dd),i.getVertexAttribute("normal",l,Nd),i.getVertexAttribute("normal",c,Ud),h.normal=new J().addScaledVector(Dd,u.x).addScaledVector(Nd,u.y).addScaledVector(Ud,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new J,materialIndex:0};Ga.getNormal(ll,cl,hl,p.normal),h.face=p,h.barycoord=u}return h}function qd(i,t,e,n,s,r,a){let o=mu.distanceSqToPoint(i);if(o<e){let l=new J;mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Qu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Jd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function dg(i,t){let e=1-i;return e*e*t}function pg(i,t){return 2*(1-i)*i*t}function mg(i,t){return i*i*t}function Da(i,t,e,n){return dg(i,t)+pg(i,e)+mg(i,n)}function gg(i,t){let e=1-i;return e*e*e*t}function xg(i,t){let e=1-i;return 3*e*e*i*t}function yg(i,t){return 3*(1-i)*i*i*t}function vg(i,t){return i*i*i*t}function Na(i,t,e,n,s){return gg(i,t)+xg(i,e)+yg(i,n)+vg(i,s)}function Mg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=wg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<s;p+=e){let f=i[p],g=i[p+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return no(r,a,e,o,l,c,0),a}function Kp(i,t,e,n,s){let r;if(s===Fg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Qd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Qd(a/n|0,i[a],i[a+1],r);return r&&ta(r,r.next)&&(so(r),r=r.next),r}function lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ta(e,e.next)||ln(e.prev,e,e.next)===0)){if(so(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function no(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Pg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sg(i,n,s,r):_g(i)){t.push(l.i,i.i,c.i),so(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bg(lr(i),t),no(i,t,e,n,s,r,2)):a===2&&Eg(i,t,e,n,s,r):no(lr(i),t,e,n,s,r,1);break}}}function _g(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),p=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&La(s,o,r,l,a,c,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,f=Math.min(o,l,c),g=Math.min(h,u,p),_=Math.max(o,l,c),d=Math.max(h,u,p),m=gu(f,g,t,e,n),v=gu(_,d,t,e,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=m&&S&&S.z<=v;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=d&&A!==s&&A!==a&&La(o,h,l,u,c,p,A.x,A.y)&&ln(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&La(o,h,l,u,c,p,S.x,S.y)&&ln(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=m;){if(A.x>=f&&A.x<=_&&A.y>=g&&A.y<=d&&A!==s&&A!==a&&La(o,h,l,u,c,p,A.x,A.y)&&ln(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=d&&S!==s&&S!==a&&La(o,h,l,u,c,p,S.x,S.y)&&ln(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function bg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ta(n,s)&&Qp(n,e,e.next,s)&&io(n,s)&&io(s,n)&&(t.push(n.i,e.i,s.i),so(e),so(e.next),e=i=s),e=e.next}while(e!==i);return lr(e)}function Eg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dg(a,o)){let l=jp(a,o);a=lr(a,a.next),l=lr(l,l.next),no(a,t,e,n,s,r,0),no(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Kp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lg(c))}s.sort(Tg);for(let r=0;r<s.length;r++)e=Ag(s[r],e);return e}function Tg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ag(i,t){let e=Rg(i,t);if(!e)return t;let n=jp(e,i);return lr(n,n.next),lr(e,e.next)}function Rg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ta(i,e))return e;do{if(ta(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Jp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);io(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Cg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Cg(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function Pg(i,t,e,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ig(s)}function Ig(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Lg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function La(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Jp(i,t,e,n,s,r,a,o)}function Dg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ng(i,t)&&(io(i,t)&&io(t,i)&&Ug(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||ta(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ta(i,t){return i.x===t.x&&i.y===t.y}function Qp(i,t,e,n){let s=bl(ln(i,t,e)),r=bl(ln(i,t,n)),a=bl(ln(e,n,i)),o=bl(ln(e,n,t));return!!(s!==r&&a!==o||s===0&&Sl(i,e,t)||r===0&&Sl(i,n,t)||a===0&&Sl(e,i,n)||o===0&&Sl(e,t,n))}function Sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bl(i){return i>0?1:i<0?-1:0}function Ng(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function io(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function Ug(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function jp(i,t){let e=xu(i.i,i.x,i.y),n=xu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qd(i,t,e,n){let s=xu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function jd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Bg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function zg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ju(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}function Hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function El(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Zp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Zp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function tp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ep(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function op(i,t){return i.distance-t.distance}function Su(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Su(r[a],t,e,!0)}}function tf(i,t,e,n){let s=$g(n);switch(e){case Gu:return i*t;case gc:return i*t/s.components*s.byteLength;case xc:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case Vu:return i*t*3/s.components*s.byteLength;case bi:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case Mo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case bc:return Math.max(i,16)*Math.max(t,8)/4;case Mc:case Sc:return Math.max(i,8)*Math.max(t,8)/2;case Ec:case wc:case Ac:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:case Eo:case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(i){switch(i){case ri:case Bu:return{byteLength:1,components:1};case ra:case zu:case fi:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case Xi:case dc:case ai:return{byteLength:4,components:1};case Hu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var lp,Eu,cp,fr,hp,ia,Vs,En,Ie,dr,sa,wu,Tu,Au,up,pr,fp,dp,pp,mp,gp,xp,yp,vp,Ru,Cu,Mp,_p,Sp,bp,Ep,wp,Tp,Ap,Rp,Pl,Il,Ll,Wr,Dl,Nl,Ul,Fl,uc,Cp,Pp,is,Pu,Iu,Lu,xo,Du,Nu,Uu,hu,Ip,Fu,Es,Ws,yo,vo,Mi,xi,Ol,cn,fc,Ou,Zn,Lp,mr,ri,Bu,zu,ra,dc,Xi,ai,fi,pc,mc,gr,Hu,ku,Gu,Vu,bi,$i,ss,gc,xc,Xs,yc,vc,Mo,_o,So,bo,Mc,_c,Sc,bc,Ec,wc,Tc,Ac,Rc,Eo,Cc,Pc,Ic,Lc,Dc,Nc,Uc,Fc,Oc,Bc,zc,Hc,kc,Gc,Vc,Wc,Xc,qc,Yc,Kc,wo,Jc,Ua,Bl,Rl,uu,fu,du,pu,Dp,To,Np,di,xn,Fa,Oa,Ke,Cl,Up,Fp,Op,Bp,Wu,zp,Hp,Xu,qu,Yu,Ku,Ju,yi,Xr,V0,yd,qr,Wp,ts,Vn,Uh,zl,ef,Ut,Hn,nf,J,Oh,vd,sf,Se,Bh,Md,_d,Le,Cr,Hl,Y0,Yr,K0,Hh,$n,rf,Oe,kl,ti,Ha,Gl,hc,Me,Pr,Di,J0,Q0,Ls,jo,li,Sd,bd,Xn,Kr,j0,Ed,Ir,xs,Zo,Ea,Z0,$0,wd,Td,Ad,Rd,tg,Lr,kh,Gh,Vh,dn,Te,eg,Jr,Yp,Ni,tr,ie,Wn,ka,rr,Ui,ys,Xh,vs,Dr,Nr,Cd,qh,Yh,Kh,Jh,Qh,jh,Ga,Bi,Ms,Fi,$o,Ur,Fr,Or,Ds,Ns,er,wa,tl,el,nr,ng,yn,nl,ig,Fe,ar,Va,xe,sg,Ta,$h,zi,rg,gi,tu,Br,ci,Aa,Qi,il,sl,Be,Vl,jn,Hi,eu,ag,og,Oi,lg,es,_s,nu,rl,al,or,ei,Id,ir,ol,Ld,ll,cl,hl,Dd,Nd,Ud,ul,fl,dl,iu,pl,Fd,ml,Kt,Ra,Od,Bd,zd,Ca,xl,su,Hd,ru,Wa,Qr,jr,kd,hg,Xa,Fs,zr,Gd,yl,Vd,ug,Pa,Ia,si,sr,fg,vl,Os,Wd,Wl,Zr,Xd,mu,Ml,_l,qa,Ya,_i,bs,Ka,Ja,Un,ki,Gi,Ne,Bs,hi,$r,Xl,Yd,Kd,au,ou,lu,Vi,Qa,ql,ja,Yl,Za,$a,to,Kl,Jl,eo,Wi,yu,Zi,ro,Og,cr,qe,hr,$e,zs,ns,Zc,kg,Gg,Si,Ql,hn,bn,ao,jl,Zl,Hs,$l,tc,ec,nc,ui,ks,ic,sc,rc,oo,Gs,ac,oc,$p,lc,ea,lo,cu,np,ip,co,wl,Tl,ji,ho,Us,sp,rp,zn,vu,uo,fo,Mu,po,mo,ur,kr,Gr,na,cc,Zu,Xg,$u,qg,Yg,Kg,Jg,Qg,jg,Zg,Al,_u,an,N_,ap,go,af,bu,of=Qn(()=>{lp=0,Eu=1,cp=2,fr=1,hp=2,ia=3,Vs=0,En=1,Ie=2,dr=0,sa=1,wu=2,Tu=3,Au=4,up=5,pr=100,fp=101,dp=102,pp=103,mp=104,gp=200,xp=201,yp=202,vp=203,Ru=204,Cu=205,Mp=206,_p=207,Sp=208,bp=209,Ep=210,wp=211,Tp=212,Ap=213,Rp=214,Pl=0,Il=1,Ll=2,Wr=3,Dl=4,Nl=5,Ul=6,Fl=7,uc=0,Cp=1,Pp=2,is=0,Pu=1,Iu=2,Lu=3,xo=4,Du=5,Nu=6,Uu=7,hu="attached",Ip="detached",Fu=300,Es=301,Ws=302,yo=303,vo=304,Mi=1e3,xi=1001,Ol=1002,cn=1003,fc=1004,Ou=1005,Zn=1006,Lp=1007,mr=1008,ri=1009,Bu=1010,zu=1011,ra=1012,dc=1013,Xi=1014,ai=1015,fi=1016,pc=1017,mc=1018,gr=1020,Hu=35902,ku=35899,Gu=1021,Vu=1022,bi=1023,$i=1026,ss=1027,gc=1028,xc=1029,Xs=1030,yc=1031,vc=1033,Mo=33776,_o=33777,So=33778,bo=33779,Mc=35840,_c=35841,Sc=35842,bc=35843,Ec=36196,wc=37492,Tc=37496,Ac=37488,Rc=37489,Eo=37490,Cc=37491,Pc=37808,Ic=37809,Lc=37810,Dc=37811,Nc=37812,Uc=37813,Fc=37814,Oc=37815,Bc=37816,zc=37817,Hc=37818,kc=37819,Gc=37820,Vc=37821,Wc=36492,Xc=36494,qc=36495,Yc=36283,Kc=36284,wo=36285,Jc=36286,Ua=2300,Bl=2301,Rl=2302,uu=2303,fu=2400,du=2401,pu=2402,Dp=3200,To=0,Np=1,di="",xn="srgb",Fa="srgb-linear",Oa="linear",Ke="srgb",Cl=7680,Up=519,Fp=512,Op=513,Bp=514,Wu=515,zp=516,Hp=517,Xu=518,qu=519,Yu=35044,Ku=35048,Ju="300 es",yi=2e3,Xr=2001;V0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(V0.Float16Array=Float16Array);yd={},qr=null;Wp={[Pl]:Pl,[Ll]:Ul,[Dl]:Dl,[Wr]:Nl,[Il]:Il,[Ul]:Ll,[Fl]:Fl,[Nl]:Wr},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uh=Math.PI/180,zl=180/Math.PI;ef=class ef{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ef.prototype.isVector2=!0;Ut=ef,Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==p||c!==f||h!==g){let d=l*p+c*f+h*g+u*_;d<0&&(p=-p,f=-f,g=-g,_=-_,d=-d);let m=1-o;if(d<.9995){let v=Math.acos(d),A=Math.sin(v);m=Math.sin(m*v)/A,o=Math.sin(o*v)/A,l=l*m+p*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-o*f,t[e+2]=c*g+h*f+o*p-l*u,t[e+3]=h*g-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nf=class nf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nf.prototype.isVector3=!0;J=nf,Oh=new J,vd=new Hn,sf=class sf{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],_=s[0],d=s[3],m=s[6],v=s[1],A=s[4],S=s[7],P=s[2],b=s[5],x=s[8];return r[0]=a*_+o*v+l*P,r[3]=a*d+o*A+l*b,r[6]=a*m+o*S+l*x,r[1]=c*_+h*v+u*P,r[4]=c*d+h*A+u*b,r[7]=c*m+h*S+u*x,r[2]=p*_+f*v+g*P,r[5]=p*d+f*A+g*b,r[8]=p*m+f*S+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,g=e*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sf.prototype.isMatrix3=!0;Se=sf,Bh=new Se,Md=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Le=q0();Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Ba("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ss(e[n]/255)*255):e[n]=Ss(e[n]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Y0=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zh(s[a].image)):r.push(zh(s[a]))}else r=zh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};K0=0,Hh=new J,$n=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=Zn,a=mr,o=bi,l=ri,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=ws(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Fu;$n.DEFAULT_ANISOTROPY=1;rf=class rf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,S=(f+1)/2,P=(m+1)/2,b=(h+p)/4,x=(u+_)/4,y=(g+d)/4;return A>S&&A>P?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=x/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-g)*(d-g)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(d-g)/v,this.y=(u-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rf.prototype.isVector4=!0;Oe=rf,kl=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Gl=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},hc=class hc{constructor(t,e,n,s,r,a,o,l,c,h,u,p,f,g,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,f,g,_,d)}set(t,e,n,s,r,a,o,l,c,h,u,p,f,g,_,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=g,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pr.setFromMatrixColumn(t,0).length(),r=1/Pr.setFromMatrixColumn(t,1).length(),a=1/Pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,_=c*u;e[0]=p-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-p*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-_*u}else if(t.order==="XZY"){let p=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,Q0)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Ls.crossVectors(n,li),Ls.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Ls.crossVectors(n,li)),Ls.normalize(),jo.crossVectors(li,Ls),s[0]=Ls.x,s[4]=jo.x,s[8]=li.x,s[1]=Ls.y,s[5]=jo.y,s[9]=li.y,s[2]=Ls.z,s[6]=jo.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],_=n[6],d=n[10],m=n[14],v=n[3],A=n[7],S=n[11],P=n[15],b=s[0],x=s[4],y=s[8],I=s[12],M=s[1],O=s[5],X=s[9],k=s[13],Z=s[2],tt=s[6],G=s[10],K=s[14],B=s[3],q=s[7],rt=s[11],xt=s[15];return r[0]=a*b+o*M+l*Z+c*B,r[4]=a*x+o*O+l*tt+c*q,r[8]=a*y+o*X+l*G+c*rt,r[12]=a*I+o*k+l*K+c*xt,r[1]=h*b+u*M+p*Z+f*B,r[5]=h*x+u*O+p*tt+f*q,r[9]=h*y+u*X+p*G+f*rt,r[13]=h*I+u*k+p*K+f*xt,r[2]=g*b+_*M+d*Z+m*B,r[6]=g*x+_*O+d*tt+m*q,r[10]=g*y+_*X+d*G+m*rt,r[14]=g*I+_*k+d*K+m*xt,r[3]=v*b+A*M+S*Z+P*B,r[7]=v*x+A*O+S*tt+P*q,r[11]=v*y+A*X+S*G+P*rt,r[15]=v*I+A*k+S*K+P*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],_=t[7],d=t[11],m=t[15],v=l*f-c*p,A=o*f-c*u,S=o*p-l*u,P=a*f-c*h,b=a*p-l*h,x=a*u-o*h;return e*(_*v-d*A+m*S)-n*(g*v-d*P+m*b)+s*(g*A-_*P+m*x)-r*(g*S-_*b+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],_=t[13],d=t[14],m=t[15],v=e*o-n*a,A=e*l-s*a,S=e*c-r*a,P=n*l-s*o,b=n*c-r*o,x=s*c-r*l,y=h*_-u*g,I=h*d-p*g,M=h*m-f*g,O=u*d-p*_,X=u*m-f*_,k=p*m-f*d,Z=v*k-A*X+S*O+P*M-b*I+x*y;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let tt=1/Z;return t[0]=(o*k-l*X+c*O)*tt,t[1]=(s*X-n*k-r*O)*tt,t[2]=(_*x-d*b+m*P)*tt,t[3]=(p*b-u*x-f*P)*tt,t[4]=(l*M-a*k-c*I)*tt,t[5]=(e*k-s*M+r*I)*tt,t[6]=(d*S-g*x-m*A)*tt,t[7]=(h*x-p*S+f*A)*tt,t[8]=(a*X-o*M+c*y)*tt,t[9]=(n*M-e*X-r*y)*tt,t[10]=(g*b-_*S+m*v)*tt,t[11]=(u*S-h*b-f*v)*tt,t[12]=(o*I-a*O-l*y)*tt,t[13]=(e*O-n*I+s*y)*tt,t[14]=(_*A-g*P-d*v)*tt,t[15]=(h*P-u*A+p*v)*tt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,g=r*u,_=a*h,d=a*u,m=o*u,v=l*c,A=l*h,S=l*u,P=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*P,s[1]=(f+S)*P,s[2]=(g-A)*P,s[3]=0,s[4]=(f-S)*b,s[5]=(1-(p+m))*b,s[6]=(d+v)*b,s[7]=0,s[8]=(g+A)*x,s[9]=(d-v)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),l=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,h=1/o,u=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=yi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===yi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Xr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===yi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Xr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};hc.prototype.isMatrix4=!0;Me=hc,Pr=new J,Di=new Me,J0=new J(0,0,0),Q0=new J(1,1,1),Ls=new J,jo=new J,li=new J,Sd=new Me,bd=new Hn,Xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j0=0,Ed=new J,Ir=new Hn,xs=new Me,Zo=new J,Ea=new J,Z0=new J,$0=new Hn,wd=new J(1,0,0),Td=new J(0,1,0),Ad=new J(0,0,1),Rd={type:"added"},tg={type:"removed"},Lr={type:"childadded",child:null},kh={type:"childremoved",child:null},Gh=!0,Vh=!0,dn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new Xn,n=new Hn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Se}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Gh,this.matrixWorldAutoUpdate=Vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Td,t)}rotateZ(t){return this.rotateOnAxis(Ad,t)}translateOnAxis(t,e){return Ed.copy(t).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Td,t)}translateZ(t){return this.translateOnAxis(Ad,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zo.copy(t):Zo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Ea,Zo,this.up):xs.lookAt(Zo,Ea,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(xs),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tg),kh.child=t,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rd),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,Z0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh=t}};dn.DEFAULT_UP=new J(0,1,0);Te=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},eg={type:"move"},Jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},tr={h:0,s:0,l:0};ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=X0(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wh(a,r,t+1/3),this.g=Wh(a,r,t),this.b=Wh(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Yp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return Le.workingToColorSpace(Wn.copy(this),t),Math.round(Ae(Wn.r*255,0,255))*65536+Math.round(Ae(Wn.g*255,0,255))*256+Math.round(Ae(Wn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=xn){Le.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,s=Wn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(tr),Ni.s===0&&(Ni.h=tr.h),tr.s===0&&(tr.h=Ni.h);let n=Fh(Ni.h,tr.h,e),s=Fh(Ni.s,tr.s,e),r=Fh(Ni.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ie;ie.NAMES=Yp;ka=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new J,ys=new J,Xh=new J,vs=new J,Dr=new J,Nr=new J,Cd=new J,qh=new J,Yh=new J,Kh=new J,Jh=new Oe,Qh=new Oe,jh=new Oe,Ga=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ui.subVectors(s,e),ys.subVectors(n,e),Xh.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(ys),l=Ui.dot(Xh),c=ys.dot(ys),h=ys.dot(Xh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(a,vs.y),l.addScaledVector(o,vs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jh.setScalar(0),Qh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),jh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jh,r.x),a.addScaledVector(Qh,r.y),a.addScaledVector(jh,r.z),a}static isFrontFacing(t,e,n,s){return Ui.subVectors(n,e),ys.subVectors(t,e),Ui.cross(ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Ui.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Dr.subVectors(s,n),Nr.subVectors(r,n),qh.subVectors(t,n);let l=Dr.dot(qh),c=Nr.dot(qh);if(l<=0&&c<=0)return e.copy(n);Yh.subVectors(t,s);let h=Dr.dot(Yh),u=Nr.dot(Yh);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Dr,a);Kh.subVectors(t,r);let f=Dr.dot(Kh),g=Nr.dot(Kh);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Nr,o);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return Cd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Cd,o);let m=1/(d+_+p);return a=_*m,o=p*m,e.copy(n).addScaledVector(Dr,a).addScaledVector(Nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wa),tl.subVectors(this.max,wa),Ur.subVectors(t.a,wa),Fr.subVectors(t.b,wa),Or.subVectors(t.c,wa),!Zh(ng,Ur,Fr,Or,tl)))return!1;Ds.subVectors(Fr,Ur),Ns.subVectors(Or,Fr),er.subVectors(Ur,Or);let e=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-er.z,er.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,er.z,0,-er.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-er.y,er.x,0];return Zh(e,Ur,Fr,Or,tl)?(el.crossVectors(Ds,Ns),e=[el.x,el.y,el.z],Zh(e,Ur,Fr,Or,tl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new J,new J,new J,new J,new J,new J,new J,new J],Fi=new J,$o=new Bi,Ur=new J,Fr=new J,Or=new J,Ds=new J,Ns=new J,er=new J,wa=new J,tl=new J,el=new J,nr=new J,ng=[1,0,0,0,1,0,0,0,1];yn=new J,nl=new Ut,ig=0,Fe=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qp(t,this.array)}},ar=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Va=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},xe=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},sg=new Bi,Ta=new J,$h=new J,zi=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add($h)),this.expandByPoint(Ta.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rg=0,gi=new Me,tu=new dn,Br=new J,ci=new Bi,Aa=new Bi,Qi=new J,il=new J,sl=new J,Be=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(G0(t)?Va:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return tu.lookAt(t),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,ci.min),sl.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(il.addVectors(ci.min,Aa.min),sl.addVectors(ci.max,Aa.max),ci.expandByPoint(il),ci.expandByPoint(sl)):(ci.expandByPoint(Aa.min),ci.expandByPoint(Aa.max))}ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qi.fromBufferAttribute(o,c),l&&(Br.fromBufferAttribute(t,c),Qi.add(Br)),s=Math.max(s,n.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new J,l[I]=new J;let h=new J,u=new J,p=new J,f=new Ut,g=new Ut,_=new Ut,d=new J,m=new J;function v(I,M,O){c[I]=c[M]=c[O]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),p.fromBufferAttribute(n,O),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,M),_.fromBufferAttribute(r,O),u.sub(h),p.sub(h),g.sub(f),_.sub(f);let X=1/(g.x*_.y-_.x*g.y);isFinite(X)&&(d.copy(u).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(X),m.copy(p).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(X),o[I].add(d),o[M].add(d),o[O].add(d),l[I].add(m),l[M].add(m),l[O].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,M=A.length;I<M;++I){let O=A[I],X=O.start,k=O.count;for(let Z=X,tt=Math.min(t.count,X+k);Z<tt;Z+=3)v(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let S=new J,P=new J,b=new J,x=new J;function y(I){b.fromBufferAttribute(s,I),x.copy(b);let M=o[I];S.copy(M),S.sub(b.multiplyScalar(b.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),P.crossVectors(x,M);let X=P.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,X)}for(let I=0,M=n.count;I<M;++I)c[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,c=new J,h=new J,u=new J;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),_=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qi.fromBufferAttribute(t,e),Qi.normalize(),t.setXYZ(e,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)p[g++]=c[f++]}return new Fe(p,h,u)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};jn=new J,Hi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyMatrix4(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.applyNormalMatrix(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)jn.fromBufferAttribute(this,e),jn.transformDirection(t),this.setXYZ(e,jn.x,jn.y,jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qp(t,this.data.array)}},eu=new J,ag=new J,og=new Se,Oi=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eu.subVectors(n,e).cross(ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||og.getNormalMatrix(t),s=this.coplanarPoint(eu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lg=0,es=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=sa,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ru,this.blendDst=Cu,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_s=new J,nu=new J,rl=new J,al=new J,or=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nu.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),al.copy(this.origin).sub(nu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),l=-al.dot(rl),c=al.lengthSq(),h=Math.abs(1-a*a),u,p,f,g;if(h>0)if(u=a*l-o,p=a*o-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let _=1/h;u*=_,p*=_,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nu).addScaledVector(rl,p),f}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,d=e.z-a.z,m=n.x-a.x,v=n.y-a.y,A=n.z-a.z,S=Math.abs(l),P=Math.abs(c),b=Math.abs(h),x,y,I,M,O,X,k,Z,tt,G,K,B;if(S>=P&&S>=b?(I=l,X=u,tt=g,B=m,l>=0?(x=c,y=h,M=p,O=f,k=_,Z=d,G=v,K=A):(x=h,y=c,M=f,O=p,k=d,Z=_,G=A,K=v)):P>=b?(I=c,X=p,tt=_,B=v,c>=0?(x=h,y=l,M=f,O=u,k=d,Z=g,G=A,K=m):(x=l,y=h,M=u,O=f,k=g,Z=d,G=m,K=A)):(I=h,X=f,tt=d,B=A,h>=0?(x=l,y=c,M=u,O=p,k=g,Z=_,G=m,K=v):(x=c,y=l,M=p,O=u,k=_,Z=g,G=v,K=m)),I===0)return null;let q=x/I,rt=y/I,xt=1/I,mt=M-q*X,lt=O-rt*X,E=k-q*tt,H=Z-rt*tt,R=G-q*B,N=K-rt*B,C=R*H-N*E,U=mt*N-lt*R,ot=E*lt-H*mt;if(s){if(C<0||U<0||ot<0)return null}else if((C<0||U<0||ot<0)&&(C>0||U>0||ot>0))return null;let ut=C+U+ot;if(ut===0)return null;let Tt=xt*(C*X+U*tt+ot*B);return(ut>0?Tt<0:Tt>0)?null:this.at(Tt/ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ei=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Id=new Me,ir=new or,ol=new zi,Ld=new J,ll=new J,cl=new J,hl=new J,Dd=new J,Nd=new J,Ud=new J,ul=new Ut,fl=new Ut,dl=new Ut,iu=new Oe,pl=new Oe,Fd=new J,ml=new J,Kt=class extends dn{constructor(t=new Be,e=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(iu.fromBufferAttribute(a[c],e),o?pl.addScaledVector(iu,u):pl.addScaledVector(iu.sub(n),u))}n.add(pl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ol.copy(n.boundingSphere),ol.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(ol.containsPoint(ir.origin)===!1&&(ir.intersectSphere(ol,Ld)===null||ir.origin.distanceToSquared(Ld)>(t.far-t.near)**2))&&(Id.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Id),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],m=a[d.materialIndex],v=Math.max(d.start,f.start),A=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let S=v,P=A;S<P;S+=3){let b=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=gl(this,m,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let d=g,m=_;d<m;d+=3){let v=o.getX(d),A=o.getX(d+1),S=o.getX(d+2);s=gl(this,a,t,n,c,h,u,v,A,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let d=p[g],m=a[d.materialIndex],v=Math.max(d.start,f.start),A=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let S=v,P=A;S<P;S+=3){let b=S,x=S+1,y=S+2;s=gl(this,m,t,n,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let d=g,m=_;d<m;d+=3){let v=d,A=d+1,S=d+2;s=gl(this,a,t,n,c,h,u,v,A,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};Ra=new Oe,Od=new Oe,Bd=new Oe,zd=new Oe,Ca=new Oe,xl=new J,su=new zi,Hd=new Me,ru=new or,Wa=class extends Kt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hu,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xl),this.boundingSphere.expandByPoint(xl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(s),t.ray.intersectsSphere(su)!==!1&&(Hd.copy(s).invert(),ru.copy(t.ray).applyMatrix4(Hd),!(this.boundingBox!==null&&ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ru)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Ca.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Ca),n.x=Ca.x,n.y=Ca.y,n.z=Ca.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Oe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Od.fromBufferAttribute(s.attributes.skinIndex,t),Bd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ra.copy(e),e.set(0,0,0,0)):(Ra.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ra.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bd.getComponent(r);if(a!==0){let o=Od.getComponent(r);zd.copy(Ra).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(zd,a)}}return e.isVector4&&(e.w=Ra.w),e.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},jr=class extends $n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=cn,h=cn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kd=new Me,hg=new Me,Xa=class i{constructor(t=[],e=[]){this.uuid=ws(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:hg;kd.multiplyMatrices(o,e[r]),kd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new jr(e,t,t,bi,ai);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(ge("Skeleton: No bone found with UUID:",r),a=new Qr),this.bones.push(a),this.boneInverses.push(new Me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Fs=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Me,Gd=new Me,yl=[],Vd=new Bi,ug=new Me,Pa=new Kt,Ia=new zi,si=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Vd.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Ia.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Gd.multiplyMatrices(n,zr),Pa.matrixWorld=Gd,Pa.raycast(t,yl);for(let a=0,o=yl.length;a<o;a++){let l=yl[a];l.instanceId=r,l.object=this,e.push(l)}yl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,gc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new zi,fg=new Ut(.5,.5),vl=new J,Os=class{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],_=r[9],d=r[10],m=r[11],v=r[12],A=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,m-g,P-v).normalize(),s[1].setComponents(c+a,f+h,m+g,P+v).normalize(),s[2].setComponents(c+o,f+u,m+_,P+A).normalize(),s[3].setComponents(c-o,f-u,m-_,P-A).normalize(),n)s[4].setComponents(l,p,d,S).normalize(),s[5].setComponents(c-l,f-p,m-d,P-S).normalize();else if(s[4].setComponents(c-l,f-p,m-d,P-S).normalize(),e===yi)s[5].setComponents(c+l,f+p,m+d,P+S).normalize();else if(e===Xr)s[5].setComponents(l,p,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=fg.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new Me,Wl=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Zr=class extends es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xd=new Me,mu=new or,Ml=new zi,_l=new J,qa=class extends dn{constructor(t=new Be,e=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;Xd.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Xd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=p,_=f;g<_;g++){let d=c.getX(g);_l.fromBufferAttribute(u,d),qd(_l,d,l,s,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=p,_=f;g<_;g++)_l.fromBufferAttribute(u,g),qd(_l,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Ya=class extends $n{constructor(t=[],e=Es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends $n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bs=class extends $n{constructor(t,e,n=Xi,s,r,a,o=cn,l=cn,c,h=$i,u=1){if(h!==$i&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends bs{constructor(t,e=Xi,n=Es,s,r,a=cn,o=cn,l,c=$i){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Un=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function g(_,d,m,v,A,S,P,b,x,y,I){let M=S/x,O=P/y,X=S/2,k=P/2,Z=b/2,tt=x+1,G=y+1,K=0,B=0,q=new J;for(let rt=0;rt<G;rt++){let xt=rt*O-k;for(let mt=0;mt<tt;mt++){let lt=mt*M-X;q[_]=lt*v,q[d]=xt*A,q[m]=Z,c.push(q.x,q.y,q.z),q[_]=0,q[d]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(mt/x),u.push(1-rt/y),K+=1}}for(let rt=0;rt<y;rt++)for(let xt=0;xt<x;xt++){let mt=p+xt+tt*rt,lt=p+xt+tt*(rt+1),E=p+(xt+1)+tt*(rt+1),H=p+(xt+1)+tt*rt;l.push(mt,lt,H),l.push(lt,E,H),B+=6}o.addGroup(f,B,I),f+=B,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ki=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,g=n*2+r,_=s+1,d=new J,m=new J;for(let v=0;v<=g;v++){let A=0,S=0,P=0,b=0;if(v<=n){let I=v/n,M=I*Math.PI/2;S=-h-t*Math.cos(M),P=t*Math.sin(M),b=-t*Math.cos(M),A=I*u}else if(v<=n+r){let I=(v-n)/r;S=-h+I*e,P=t,b=0,A=u+I*p}else{let I=(v-n-r)/n,M=I*Math.PI/2;S=h+t*Math.sin(M),P=t*Math.cos(M),b=t*Math.sin(M),A=u+p+I*u}let x=Math.max(0,Math.min(1,A/f)),y=0;v===0?y=-.5/s:v===g&&(y=.5/s);for(let I=0;I<=s;I++){let M=I/s,O=M*Math.PI*2,X=Math.sin(O),k=Math.cos(O);m.x=-P*k,m.y=S,m.z=P*X,o.push(m.x,m.y,m.z),d.set(-P*k,b,P*X),d.normalize(),l.push(d.x,d.y,d.z),c.push(M+y,x)}if(v>0){let I=(v-1)*_;for(let M=0;M<s;M++){let O=I+M,X=I+M+1,k=v*_+M,Z=v*_+M+1;a.push(O,X,k),a.push(X,Z,k)}}}this.setIndex(a),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gi=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new J,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,_=[],d=n/2,m=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(f,2));function v(){let S=new J,P=new J,b=0,x=(e-t)/n;for(let y=0;y<=r;y++){let I=[],M=y/r,O=M*(e-t)+t;for(let X=0;X<=s;X++){let k=X/s,Z=k*l+o,tt=Math.sin(Z),G=Math.cos(Z);P.x=O*tt,P.y=-M*n+d,P.z=O*G,u.push(P.x,P.y,P.z),S.set(tt,x,G).normalize(),p.push(S.x,S.y,S.z),f.push(k,1-M),I.push(g++)}_.push(I)}for(let y=0;y<s;y++)for(let I=0;I<r;I++){let M=_[I][y],O=_[I+1][y],X=_[I+1][y+1],k=_[I][y+1];(t>0||I!==0)&&(h.push(M,O,k),b+=3),(e>0||I!==r-1)&&(h.push(O,X,k),b+=3)}c.addGroup(m,b,0),m+=b}function A(S){let P=g,b=new Ut,x=new J,y=0,I=S===!0?t:e,M=S===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,d*M,0),p.push(0,M,0),f.push(.5,.5),g++;let O=g;for(let X=0;X<=s;X++){let Z=X/s*l+o,tt=Math.cos(Z),G=Math.sin(Z);x.x=I*G,x.y=d*M,x.z=I*tt,u.push(x.x,x.y,x.z),p.push(0,M,0),b.x=tt*.5+.5,b.y=G*.5*M+.5,f.push(b.x,b.y),g++}for(let X=0;X<s;X++){let k=P+X,Z=O+X;S===!0?h.push(Z,Z+1,k):h.push(Z+1,Z,k),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bs=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ut:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],a=[],o=new J,l=new Me;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new J)}r[0]=new J,a[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xl=class extends $r{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Yd=new J,Kd=new J,au=new Qu,ou=new Qu,lu=new Qu,Vi=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kd.subVectors(s[0],s[1]).add(s[0]),c=Kd);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),d<1e-4&&(d=_),au.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,_,d),ou.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,_,d),lu.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,_,d)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ou.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),lu.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(au.calc(l),ou.calc(l),lu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Qa=class extends hi{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Na(t,s.x,r.x,a.x,o.x),Na(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ql=class extends hi{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Na(t,s.x,r.x,a.x,o.x),Na(t,s.y,r.y,a.y,o.y),Na(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ja=class extends hi{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends hi{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends hi{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends hi{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Da(t,s.x,r.x,a.x),Da(t,s.y,r.y,a.y),Da(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jd(o,l.x,c.x,h.x,u.x),Jd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},Kl=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:Vi,CubicBezierCurve:Qa,CubicBezierCurve3:ql,EllipseCurve:$r,LineCurve:ja,LineCurve3:Yl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:$a,SplineCurve:to}),Jl=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Kl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},eo=class extends Jl{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ja(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Za(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Qa(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new to(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new $r(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends eo{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new eo().fromJSON(s))}return this}};yu=class{static triangulate(t,e,n=2){return Mg(t,e,n)}},Zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jd(t),Zd(n,t);let a=t.length;e.forEach(jd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Zd(n,e[l]);let o=yu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ro=class i extends Be{constructor(t=new Wi([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Og,A,S=!1,P,b,x,y;if(m){A=m.getSpacedPoints(h),S=!0,p=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,nt),b=new J,x=new J,y=new J}p||(d=0,f=0,g=0,_=0);let I=o.extractPoints(c),M=I.shape,O=I.holes;!Zi.isClockWise(M)&&(M=M.reverse());for(let nt=0,bt=O.length;nt<bt;nt++){let D=O[nt];Zi.isClockWise(D)&&(O[nt]=D.reverse())}function k(nt){let D=10000000000000001e-36,et=nt[0];for(let F=1;F<=nt.length;F++){let it=F%nt.length,st=nt[it],gt=st.x-et.x,pt=st.y-et.y,Rt=gt*gt+pt*pt,V=Math.max(Math.abs(st.x),Math.abs(st.y),Math.abs(et.x),Math.abs(et.y)),oe=D*V*V;if(Rt<=oe){nt.splice(it,1),F--;continue}et=st}}k(M),O.forEach(k);let Z=O.length,tt=M;for(let nt=0;nt<Z;nt++){let bt=O[nt];M=M.concat(bt)}function G(nt,bt,D){return bt||ve("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(bt,D)}let K=M.length;function B(nt,bt,D){let et,F,it,st=nt.x-bt.x,gt=nt.y-bt.y,pt=D.x-nt.x,Rt=D.y-nt.y,V=st*st+gt*gt,oe=st*Rt-gt*pt;if(Math.abs(oe)>Number.EPSILON){let Yt=Math.sqrt(V),Ot=Math.sqrt(pt*pt+Rt*Rt),Pt=bt.x-gt/Yt,Lt=bt.y+st/Yt,Bt=D.x-Rt/Ot,Wt=D.y+pt/Ot,L=((Bt-Pt)*Rt-(Wt-Lt)*pt)/(st*Rt-gt*pt);et=Pt+st*L-nt.x,F=Lt+gt*L-nt.y;let w=et*et+F*F;if(w<=2)return new Ut(et,F);it=Math.sqrt(w/2)}else{let Yt=!1;st>Number.EPSILON?pt>Number.EPSILON&&(Yt=!0):st<-Number.EPSILON?pt<-Number.EPSILON&&(Yt=!0):Math.sign(gt)===Math.sign(Rt)&&(Yt=!0),Yt?(et=-gt,F=st,it=Math.sqrt(V)):(et=st,F=gt,it=Math.sqrt(V/2))}return new Ut(et/it,F/it)}let q=[];for(let nt=0,bt=tt.length,D=bt-1,et=nt+1;nt<bt;nt++,D++,et++)D===bt&&(D=0),et===bt&&(et=0),q[nt]=B(tt[nt],tt[D],tt[et]);let rt=[],xt,mt=q.concat();for(let nt=0,bt=Z;nt<bt;nt++){let D=O[nt];xt=[];for(let et=0,F=D.length,it=F-1,st=et+1;et<F;et++,it++,st++)it===F&&(it=0),st===F&&(st=0),xt[et]=B(D[et],D[it],D[st]);rt.push(xt),mt=mt.concat(xt)}let lt;if(d===0)lt=Zi.triangulateShape(tt,O);else{let nt=[],bt=[];for(let D=0;D<d;D++){let et=D/d,F=f*Math.cos(et*Math.PI/2),it=g*Math.sin(et*Math.PI/2)+_;for(let st=0,gt=tt.length;st<gt;st++){let pt=G(tt[st],q[st],it);U(pt.x,pt.y,-F),et===0&&nt.push(pt)}for(let st=0,gt=Z;st<gt;st++){let pt=O[st];xt=rt[st];let Rt=[];for(let V=0,oe=pt.length;V<oe;V++){let Yt=G(pt[V],xt[V],it);U(Yt.x,Yt.y,-F),et===0&&Rt.push(Yt)}et===0&&bt.push(Rt)}}lt=Zi.triangulateShape(nt,bt)}let E=lt.length,H=g+_;for(let nt=0;nt<K;nt++){let bt=p?G(M[nt],mt[nt],H):M[nt];S?(x.copy(P.normals[0]).multiplyScalar(bt.x),b.copy(P.binormals[0]).multiplyScalar(bt.y),y.copy(A[0]).add(x).add(b),U(y.x,y.y,y.z)):U(bt.x,bt.y,0)}for(let nt=1;nt<=h;nt++)for(let bt=0;bt<K;bt++){let D=p?G(M[bt],mt[bt],H):M[bt];S?(x.copy(P.normals[nt]).multiplyScalar(D.x),b.copy(P.binormals[nt]).multiplyScalar(D.y),y.copy(A[nt]).add(x).add(b),U(y.x,y.y,y.z)):U(D.x,D.y,u/h*nt)}for(let nt=d-1;nt>=0;nt--){let bt=nt/d,D=f*Math.cos(bt*Math.PI/2),et=g*Math.sin(bt*Math.PI/2)+_;for(let F=0,it=tt.length;F<it;F++){let st=G(tt[F],q[F],et);U(st.x,st.y,u+D)}for(let F=0,it=O.length;F<it;F++){let st=O[F];xt=rt[F];for(let gt=0,pt=st.length;gt<pt;gt++){let Rt=G(st[gt],xt[gt],et);S?U(Rt.x,Rt.y+A[h-1].y,A[h-1].x+D):U(Rt.x,Rt.y,u+D)}}}R(),N();function R(){let nt=s.length/3;if(p){let bt=0,D=K*bt;for(let et=0;et<E;et++){let F=lt[et];ot(F[2]+D,F[1]+D,F[0]+D)}bt=h+d*2,D=K*bt;for(let et=0;et<E;et++){let F=lt[et];ot(F[0]+D,F[1]+D,F[2]+D)}}else{for(let bt=0;bt<E;bt++){let D=lt[bt];ot(D[2],D[1],D[0])}for(let bt=0;bt<E;bt++){let D=lt[bt];ot(D[0]+K*h,D[1]+K*h,D[2]+K*h)}}n.addGroup(nt,s.length/3-nt,0)}function N(){let nt=s.length/3,bt=0;C(tt,bt),bt+=tt.length;for(let D=0,et=O.length;D<et;D++){let F=O[D];C(F,bt),bt+=F.length}n.addGroup(nt,s.length/3-nt,1)}function C(nt,bt){let D=nt.length;for(;--D>=0;){let et=D,F=D-1;F<0&&(F=nt.length-1);for(let it=0,st=h+d*2;it<st;it++){let gt=K*it,pt=K*(it+1),Rt=bt+et+gt,V=bt+F+gt,oe=bt+F+pt,Yt=bt+et+pt;ut(Rt,V,oe,Yt)}}}function U(nt,bt,D){l.push(nt),l.push(bt),l.push(D)}function ot(nt,bt,D){Tt(nt),Tt(bt),Tt(D);let et=s.length/3,F=v.generateTopUV(n,s,et-3,et-2,et-1);zt(F[0]),zt(F[1]),zt(F[2])}function ut(nt,bt,D,et){Tt(nt),Tt(bt),Tt(et),Tt(bt),Tt(D),Tt(et);let F=s.length/3,it=v.generateSideWallUV(n,s,F-6,F-3,F-2,F-1);zt(it[0]),zt(it[1]),zt(it[3]),zt(it[1]),zt(it[2]),zt(it[3])}function Tt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function zt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Kl[s.type]().fromJSON(s)),new i(n,t.options)}},Og={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ut(r,a),new Ut(o,l),new Ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ut(a,1-l),new Ut(c,1-u),new Ut(p,1-g),new Ut(_,1-m)]:[new Ut(o,1-l),new Ut(h,1-u),new Ut(f,1-g),new Ut(d,1-m)]}};cr=class i extends Be{constructor(t=[new Ut(0,-.5),new Ut(.5,0),new Ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new J,p=new Ut,f=new J,g=new J,_=new J,d=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-d,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-d,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=e;v++){let A=n+v*h*s,S=Math.sin(A),P=Math.cos(A);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*S,u.y=t[b].y,u.z=t[b].x*P,a.push(u.x,u.y,u.z),p.x=v/e,p.y=b/(t.length-1),o.push(p.x,p.y);let x=l[3*b+0]*S,y=l[3*b+1],I=l[3*b+0]*P;c.push(x,y,I)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let S=A+v*t.length,P=S,b=S+t.length,x=S+t.length+1,y=S+1;r.push(P,b,y),r.push(x,y,b)}this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("uv",new xe(o,2)),this.setAttribute("normal",new xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},qe=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],g=[],_=[],d=[];for(let m=0;m<h;m++){let v=m*p-a;for(let A=0;A<c;A++){let S=A*u-r;g.push(S,-v,0),_.push(0,0,1),d.push(A/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let A=v+c*m,S=v+c*(m+1),P=v+1+c*(m+1),b=v+1+c*m;f.push(A,S,b),f.push(S,P,b)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hr=class i extends Be{constructor(t=new Wi([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(r,3)),this.setAttribute("uv",new xe(a,2));function c(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;Zi.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,m=g.length;d<m;d++){let v=g[d];Zi.isClockWise(v)===!0&&(g[d]=v.reverse())}let _=Zi.triangulateShape(f,g);for(let d=0,m=g.length;d<m;d++){let v=g[d];f=f.concat(v)}for(let d=0,m=f.length;d<m;d++){let v=f[d];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let d=0,m=_.length;d<m;d++){let v=_[d],A=v[0]+u,S=v[1]+u,P=v[2]+u;n.push(A,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return zg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};$e=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new J,p=new J,f=[],g=[],_=[],d=[];for(let m=0;m<=n;m++){let v=[],A=m/n,S=a+A*o,P=t*Math.cos(S),b=Math.sqrt(t*t-P*P),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let I=y/e,M=s+I*r;u.x=-b*Math.cos(M),u.y=P,u.z=b*Math.sin(M),g.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),d.push(I+x,1-A),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let A=h[m][v+1],S=h[m][v],P=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&f.push(A,S,b),(m!==n-1||l<Math.PI)&&f.push(S,P,b)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},zs=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new J,f=new J,g=new J;for(let _=0;_<=n;_++){let d=a+_/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){let m=(s+1)*_+d-1,v=(s+1)*(_-1)+d-1,A=(s+1)*(_-1)+d,S=(s+1)*_+d;l.push(m,v,S),l.push(v,A,S)}this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ns=class i extends Be{constructor(t=new $a(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,l=new J,c=new Ut,h=new J,u=[],p=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(f,2));function _(){for(let A=0;A<e;A++)d(A);d(r===!1?e:0),v(),m()}function d(A){h=t.getPointAt(A/e,h);let S=a.normals[A],P=a.binormals[A];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,y=Math.sin(x),I=-Math.cos(x);l.x=I*S.x+y*P.x,l.y=I*S.y+y*P.y,l.z=I*S.z+y*P.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let S=1;S<=s;S++){let P=(s+1)*(A-1)+(S-1),b=(s+1)*A+(S-1),x=(s+1)*A+S,y=(s+1)*(A-1)+S;g.push(P,b,y),g.push(b,x,y)}}function v(){for(let A=0;A<=e;A++)for(let S=0;S<=s;S++)c.x=A/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Kl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Zc={clone:xr,merge:qn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ql=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hn=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bn=class extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ao=class extends es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jl=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zl=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends Hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case du:r=t,o=2*e-n;break;case pu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case du:a=t,l=2*n-e;break;case pu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,d=_*g,m=-p*d+2*p*_-p*g,v=(1+p)*d+(-1.5-2*p)*_+(-.5+p)*g+1,A=(-1-f)*d+(1.5+f)*_+.5*g,S=f*d-f*_;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+v*a[c+P]+A*a[l+P]+S*a[u+P];return r}},tc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},ec=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nc=class extends Hs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),_=1-g;for(let d=0;d!==o;++d)r[d]=a[c+d]*_+a[l+d]*g;return r}let p=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],d=a[l+g],m=f*p+g*2,v=u[m],A=u[m+1],S=t*p+g*2,P=h[S],b=h[S+1],x=Wg(n,e,v,P,s);r[g]=Zp(x,_,A,b,d)}return r}};ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),El(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ua:e=this.InterpolantFactoryMethodDiscrete;break;case Bl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ge("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;El(this.settings)&&(tp(this.settings.inTangents,t),tp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;El(this.settings)&&(ep(this.settings.inTangents,t),ep(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ve("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&W0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[p+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,El(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Bl;ks=class extends ui{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ua;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;ic=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};ic.prototype.ValueTypeName="color";sc=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="number";rc=class extends Hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},oo=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;Gs=class extends ui{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ua;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;ac=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="vector";oc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new oc,lc=class{constructor(t){this.manager=t!==void 0?t:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";ea=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lo=class extends ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},cu=new Me,np=new J,ip=new J,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;np.setFromMatrixPosition(t.matrixWorld),e.position.copy(np),ip.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ip),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wl=new J,Tl=new Hn,ji=new J,ho=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wl,Tl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wl,Tl,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,Tl,ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new J,sp=new Ut,rp=new Ut,zn=class extends ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(Uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,sp,rp),e.subVectors(rp,sp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vu=class extends co{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},uo=class extends ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},fo=class extends ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends co{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},mo=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ur=class extends Vl{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},kr=-90,Gr=1,na=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(kr,Gr,t,e);s.layers=this.layers,this.add(s);let r=new zn(kr,Gr,t,e);r.layers=this.layers,this.add(r);let a=new zn(kr,Gr,t,e);a.layers=this.layers,this.add(a);let o=new zn(kr,Gr,t,e);o.layers=this.layers,this.add(o);let l=new zn(kr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new zn(kr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cc=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Zu="\\[\\]\\.:\\/",Xg=new RegExp("["+Zu+"]","g"),$u="[^"+Zu+"]",qg="[^"+Zu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",$u),Kg=/(WCOD+)?/.source.replace("WCOD",qg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),jg=new RegExp("^"+Yg+Kg+Jg+Qg+"$"),Zg=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"],_u=class{constructor(t,e,n){let s=n||an.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},an=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(n)||Al.includes(e.objectIndex)||Al.includes(s)||Al.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=_u;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];N_=new Float32Array(1),ap=new Me,go=class{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ap.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ap),this}intersectObject(t,e=!0,n=[]){return Su(t,this,n,e),n.sort(op),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Su(t[s],this,n,e);return n.sort(op),n}};af=class af{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};af.prototype.isMatrix2=!0;bu=af;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function _m(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ex(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let g=1;g<p.length;g++){let _=p[f],d=p[g];d.start<=_.start+_.count+1?_.count=Math.max(_.count,d.start+d.count-_.start):(++f,p[f]=d)}p.length=f+1;for(let g=0,_=p.length;g<_;g++){let d=p[g];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function nh(i,t,e){return new Co(i,{minFilter:mr,generateMipmaps:t,type:fi,colorSpace:Fa,depthBuffer:e})}function la(i,t,e){return new Si({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:En,blending:dr,depthTest:!1,depthWrite:!1})}function tm(i){return la(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function em(i){return la(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ov(){return la("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function zv(i,t,e,n,s,r){let a=new ie(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,g=null;function _(P){let b=P.isScene===!0?P.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Es||x===Ws||x===yo||x===vo)&&P.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(P):b=t.get(b)}return b}function d(P){let b=P.background,x=f.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(P,x));let y=P.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==y){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new hf(i)),x.renderTarget=g.fromTexture(b,y,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function m(P){let b=!1,x=_(P);x===null?A(a,o):x&&x.isColor&&(A(x,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Kt(new Un(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:xr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,I,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sm),c.material.toneMapped=Le.getTransfer(x.colorSpace)!==Ke,(h!==x||u!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Kt(new qe(2,2),new Si({name:"BackgroundMaterial",uniforms:xr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Le.getTransfer(x.colorSpace)!==Ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function A(P,b){P.getRGB($c,ju(i)),e.buffers.color.setClear($c.r,$c.g,$c.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,b=1){a.set(P),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,A(a,o)},render:m,addToRenderList:v,dispose:S}}function Hv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(O,X,k,Z,tt){let G=!1,K=u(O,Z,k,X);r!==K&&(r=K,c(r.object)),G=f(O,Z,k,tt),G&&g(O,Z,k,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(O,X,k,Z),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,X,k,Z){let tt=Z.wireframe===!0,G=n[X.id];G===void 0&&(G={},n[X.id]=G);let K=O.isInstancedMesh===!0?O.id:0,B=G[K];B===void 0&&(B={},G[K]=B);let q=B[k.id];q===void 0&&(q={},B[k.id]=q);let rt=q[tt];return rt===void 0&&(rt=p(l()),q[tt]=rt),rt}function p(O){let X=[],k=[],Z=[];for(let tt=0;tt<e;tt++)X[tt]=0,k[tt]=0,Z[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:k,attributeDivisors:Z,object:O,attributes:{},index:null}}function f(O,X,k,Z){let tt=r.attributes,G=X.attributes,K=0,B=k.getAttributes();for(let q in B)if(B[q].location>=0){let xt=tt[q],mt=G[q];if(mt===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(mt=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(mt=O.instanceColor)),xt===void 0||xt.attribute!==mt||mt&&xt.data!==mt.data)return!0;K++}return r.attributesNum!==K||r.index!==Z}function g(O,X,k,Z){let tt={},G=X.attributes,K=0,B=k.getAttributes();for(let q in B)if(B[q].location>=0){let xt=G[q];xt===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(xt=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(xt=O.instanceColor));let mt={};mt.attribute=xt,xt&&xt.data&&(mt.data=xt.data),tt[q]=mt,K++}r.attributes=tt,r.attributesNum=K,r.index=Z}function _(){let O=r.newAttributes;for(let X=0,k=O.length;X<k;X++)O[X]=0}function d(O){m(O,0)}function m(O,X){let k=r.newAttributes,Z=r.enabledAttributes,tt=r.attributeDivisors;k[O]=1,Z[O]===0&&(i.enableVertexAttribArray(O),Z[O]=1),tt[O]!==X&&(i.vertexAttribDivisor(O,X),tt[O]=X)}function v(){let O=r.newAttributes,X=r.enabledAttributes;for(let k=0,Z=X.length;k<Z;k++)X[k]!==O[k]&&(i.disableVertexAttribArray(k),X[k]=0)}function A(O,X,k,Z,tt,G,K){K===!0?i.vertexAttribIPointer(O,X,k,tt,G):i.vertexAttribPointer(O,X,k,Z,tt,G)}function S(O,X,k,Z){_();let tt=Z.attributes,G=k.getAttributes(),K=X.defaultAttributeValues;for(let B in G){let q=G[B];if(q.location>=0){let rt=tt[B];if(rt===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(rt=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(rt=O.instanceColor)),rt!==void 0){let xt=rt.normalized,mt=rt.itemSize,lt=t.get(rt);if(lt===void 0)continue;let E=lt.buffer,H=lt.type,R=lt.bytesPerElement,N=H===i.INT||H===i.UNSIGNED_INT||rt.gpuType===dc;if(rt.isInterleavedBufferAttribute){let C=rt.data,U=C.isInterleavedBuffer===!0?C.stride:C.itemSize,ot=rt.offset;if(C.isInstancedInterleavedBuffer||C.isInstancedBufferAttribute){for(let ut=0;ut<q.locationSize;ut++)m(q.location+ut,C.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ut=0;ut<q.locationSize;ut++)d(q.location+ut);i.bindBuffer(i.ARRAY_BUFFER,E);for(let ut=0;ut<q.locationSize;ut++)A(q.location+ut,mt/q.locationSize,H,xt,U*R,(ot+mt/q.locationSize*ut)*R,N)}else{if(rt.isInstancedBufferAttribute){for(let C=0;C<q.locationSize;C++)m(q.location+C,rt.meshPerAttribute);O.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let C=0;C<q.locationSize;C++)d(q.location+C);i.bindBuffer(i.ARRAY_BUFFER,E);for(let C=0;C<q.locationSize;C++)A(q.location+C,mt/q.locationSize,H,xt,mt*R,mt/q.locationSize*C*R,N)}}else if(K!==void 0){let xt=K[B];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(q.location,xt);break;case 3:i.vertexAttrib3fv(q.location,xt);break;case 4:i.vertexAttrib4fv(q.location,xt);break;default:i.vertexAttrib1fv(q.location,xt)}}}}v()}function P(){I();for(let O in n){let X=n[O];for(let k in X){let Z=X[k];for(let tt in Z){let G=Z[tt];for(let K in G)h(G[K].object),delete G[K];delete Z[tt]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;let X=n[O.id];for(let k in X){let Z=X[k];for(let tt in Z){let G=Z[tt];for(let K in G)h(G[K].object),delete G[K];delete Z[tt]}}delete n[O.id]}function x(O){for(let X in n){let k=n[X];for(let Z in k){let tt=k[Z];if(tt[O.id]===void 0)continue;let G=tt[O.id];for(let K in G)h(G[K].object),delete G[K];delete tt[O.id]}}}function y(O){for(let X in n){let k=n[X],Z=O.isInstancedMesh===!0?O.id:0,tt=k[Z];if(tt!==void 0){for(let G in tt){let K=tt[G];for(let B in K)h(K[B].object),delete K[B];delete tt[G]}delete k[Z],Object.keys(k).length===0&&delete n[X]}}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:d,disableUnusedAttributes:v}}function kv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==bi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ri&&x!==ai&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:S,maxSamples:P,samples:b}}function Vv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Oi,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,_=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,A=v*4,S=m.clippingState||null;l.value=S,S=h(g,p,A,f);for(let P=0;P!==A;++P)S[P]=e[P];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let _=u!==null?u.length:0,d=null;if(_!==0){if(d=l.value,g!==!0||d===null){let m=f+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let A=0,S=f;A!==_;++A,S+=4)a.copy(u[A]).applyMatrix4(v,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function Jv(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function Qv(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Em}},`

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
	`)}function jv(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xv}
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
	`)}function Zv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===yo||f===vo)if(t.has(p)){let g=t.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new Co(g.height);return _.fromEquirectangularTexture(i,p),t.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===yo||f===vo,_=f===Es||f===Ws;if(g||_){let d=e.get(p),m=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new oa(i)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let v=p.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new oa(i)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,f){return f===yo?p.mapping=Es:f===vo&&(p.mapping=Ws),p}function l(p){let f=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function $v(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function t1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let d in _)t.update(_[d],i.ARRAY_BUFFER)}function u(g){let _=g.index,d=g.attributes.position,m=0;if(d===void 0)return;let v=_!==null?_.count:d.count-1,A=d.count>=65535?Va:ar,S=new A(Math.ceil(v/3)*6,1),P=S.array;if(_!==null){let x=_.array;m=_.version;for(let y=0,I=0;y<v;y+=3){let M=x[y+0],O=x[y+1],X=x[y+2];P[I++]=M,P[I++]=O,P[I++]=O,P[I++]=X,P[I++]=X,P[I++]=M}}else{m=d.version;for(let x=0,y=0;x<v;x+=3){let I=x+0,M=x+1,O=x+2;P[y++]=I,P[y++]=M,P[y++]=M,P[y++]=O,P[y++]=O,P[y++]=I}}S.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,S)}function p(g){let _=r.get(g);if(_){let d=g.index;d!==null&&_.version<d.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function e1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*a,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let _=0;for(let d=0;d<f;d++)_+=p[d];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function n1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i1(i,t,e){let n=new WeakMap,s=new Oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let S=o.attributes.position.count*A,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*P*4*u),x=new Ha(b,S,P,u);x.type=ai,x.needsUpdate=!0;let y=A*4;for(let M=0;M<u;M++){let O=d[M],X=m[M],k=v[M],Z=S*P*4*M;for(let tt=0;tt<O.count;tt++){let G=tt*y;f===!0&&(s.fromBufferAttribute(O,tt),b[Z+G+0]=s.x,b[Z+G+1]=s.y,b[Z+G+2]=s.z,b[Z+G+3]=0),g===!0&&(s.fromBufferAttribute(X,tt),b[Z+G+4]=s.x,b[Z+G+5]=s.y,b[Z+G+6]=s.z,b[Z+G+7]=0),_===!0&&(s.fromBufferAttribute(k,tt),b[Z+G+8]=s.x,b[Z+G+9]=s.y,b[Z+G+10]=s.z,b[Z+G+11]=k.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new Ut(S,P)},n.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function s1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function a1(i,t,e,n,s,r){let a=new ti(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Kt(h,u),f=new fo(-1,1,1,-1,0,1),g=null,_=null,d=!1,m,v=null,A=[],S=!1,P=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let y=0;y<A.length;y++){let I=A[y];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){A=b,S=A.length>0&&A[0].isRenderPass===!0;let x=a.width,y=a.height;A.length>0&&o===null&&(o=new ti(x,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new ti(x,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(M=>M.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new bs(x,y),r===!0&&(c.format=ss,c.type=gr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let M=0;M<A.length;M++){let O=A[M];O.setSize&&O.setSize(x,y),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(b,x){if(d||b.toneMapping===is&&A.length===0)return!1;if(v=x,x!==null){let y=x.width,I=x.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return S===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=is,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,d=!0;let x=performance.now(),y=(x-P)/1e3;P=x;let I=a,M=o;for(let O=0;O<A.length;O++){let X=A[O];X.enabled!==!1&&(X.render(b,M,I,y),X.needsSwap!==!1&&(I=M,M=M===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,u.defines={},Le.getTransfer(g)===Ke&&(u.defines.SRGB_TRANSFER="");let O=r1[_];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(v),b.render(p,f),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function ca(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sh(i,t){let e=rm[t];e===void 0&&(e=new Int32Array(t),rm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function o1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function c1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;lm.set(n),i.uniformMatrix2fv(this.addr,!1,lm),Tn(e,n)}}function f1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),Tn(e,n)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;am.set(n),i.uniformMatrix4fv(this.addr,!1,am),Tn(e,n)}}function p1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function rh(i){return i.version===0&&(i.compareFunction=qu,i.needsUpdate=!0),i}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rh(Tm):r=wm,e.setTexture2D(t||r,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cm,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rh(Am):r=Pm,e.setTextureCube(t||r,s)}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rm,s)}function T1(i){switch(i){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return v1;case 36295:return M1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return S1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return w1}}function A1(i,t){i.uniform1fv(this.addr,t)}function R1(i,t){let e=ca(t,this.size,2);i.uniform2fv(this.addr,e)}function C1(i,t){let e=ca(t,this.size,3);i.uniform3fv(this.addr,e)}function P1(i,t){let e=ca(t,this.size,4);i.uniform4fv(this.addr,e)}function I1(i,t){let e=ca(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L1(i,t){let e=ca(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D1(i,t){let e=ca(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N1(i,t){i.uniform1iv(this.addr,t)}function U1(i,t){i.uniform2iv(this.addr,t)}function F1(i,t){i.uniform3iv(this.addr,t)}function O1(i,t){i.uniform4iv(this.addr,t)}function B1(i,t){i.uniform1uiv(this.addr,t)}function z1(i,t){i.uniform2uiv(this.addr,t)}function H1(i,t){i.uniform3uiv(this.addr,t)}function k1(i,t){i.uniform4uiv(this.addr,t)}function G1(i,t,e){let n=this.cache,s=t.length,r=sh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rh(Tm):a=wm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function V1(i,t,e){let n=this.cache,s=t.length,r=sh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cm,r[a])}function W1(i,t,e){let n=this.cache,s=t.length,r=sh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rh(Am):a=Pm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X1(i,t,e){let n=this.cache,s=t.length,r=sh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rm,r[a])}function q1(i){switch(i){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return z1;case 36295:return H1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function cm(i,t){i.seq.push(t),i.map[t.id]=t}function Y1(i,t,e){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cm(e,c===void 0?new uf(o,i,t):new ff(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new df(o),cm(e,u)),e=u}}}function hm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Q1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function j1(i){Le._getMatrix(um,Le.workingColorSpace,i);let t=`mat3( ${um.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case Oa:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(t),o)}else return r}function Z1(i,t){let e=j1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function tM(i,t){let e=$1[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function eM(){Le.getLuminanceCoefficients(th);let i=th.x.toFixed(4),t=th.y.toFixed(4),e=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ro(i){return i!==""}function dm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function pf(i){return i.replace(rM,aM)}function aM(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pf(e)}function mm(i){return i.replace(oM,lM)}function lM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hM(i){return cM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function fM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function pM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dM[i.combine]||"ENVMAP_BLENDING_NONE"}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fM(e),u=pM(e),p=nM(e),f=iM(r),g=s.createProgram(),_,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ro).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ro).join(`
`),d.length>0&&(d+=`
`)):(_=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),d=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==is?"#define TONE_MAPPING":"",e.toneMapping!==is?Re.tonemapping_pars_fragment:"",e.toneMapping!==is?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Z1("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),a=pf(a),a=dm(a,e),a=pm(a,e),o=pf(o),o=dm(o,e),o=pm(o,e),a=mm(a),o=mm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",e.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+_+a,A=m+d+o,S=hm(s,s.VERTEX_SHADER,v),P=hm(s,s.FRAGMENT_SHADER,A);s.attachShader(g,S),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(M){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",X=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(P)||"",Z=O.trim(),tt=X.trim(),G=k.trim(),K=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,P);else{let q=fm(s,S,"vertex"),rt=fm(s,P,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+Z+`
`+q+`
`+rt)}else Z!==""?ge("WebGLProgram: Program Info Log:",Z):(tt===""||G==="")&&(B=!1);B&&(M.diagnostics={runnable:K,programLog:Z,vertexShader:{log:tt,prefix:_},fragmentShader:{log:G,prefix:d}})}s.deleteShader(S),s.deleteShader(P),x=new aa(s,g),y=sM(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,K1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}function xM(i){return i===Xs||i===Eo||i===wo}function yM(i,t,e,n,s,r){let a=new Kr,o=new mf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,y,I,M,O,X){let k=M.fog,Z=O.geometry,tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?M.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||tt,G),B=p[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&ge("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let rt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=rt!==void 0?rt.length:0,mt=0;Z.morphAttributes.position!==void 0&&(mt=1),Z.morphAttributes.normal!==void 0&&(mt=2),Z.morphAttributes.color!==void 0&&(mt=3);let lt,E,H,R;if(B){let At=as[B];lt=At.vertexShader,E=At.fragmentShader}else{lt=x.vertexShader,E=x.fragmentShader;let At=o.getVertexShaderStage(x),ne=o.getFragmentShaderStage(x);o.update(x,At,ne),H=At.id,R=ne.id}let N=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),U=O.isInstancedMesh===!0,ot=O.isBatchedMesh===!0,ut=!!x.map,Tt=!!x.matcap,zt=!!K,nt=zt&&K.isPMREMTexture===!0,bt=!!x.aoMap,D=!!x.lightMap,et=!!x.bumpMap&&x.wireframe===!1,F=!!x.normalMap,it=!!x.displacementMap,st=!!x.emissiveMap,gt=!!x.metalnessMap,pt=!!x.roughnessMap,Rt=x.anisotropy>0,V=x.clearcoat>0,oe=x.diffuseRoughness>0,Yt=x.dispersion>0,Ot=x.retroreflectivity>0,Pt=x.iridescence>0,Lt=x.sheen>0,Bt=x.transmission>0,Wt=Rt&&!!x.anisotropyMap,L=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,at=V&&!!x.clearcoatRoughnessMap,Ct=oe&&!!x.diffuseRoughnessMap,_t=Pt&&!!x.iridescenceMap,Gt=Pt&&!!x.iridescenceThicknessMap,Xt=Lt&&!!x.sheenColorMap,Mt=Lt&&!!x.sheenRoughnessMap,St=!!x.specularMap,Vt=!!x.specularColorMap,se=!!x.specularIntensityMap,Y=Bt&&!!x.transmissionMap,yt=Bt&&!!x.thicknessMap,Dt=!!x.gradientMap,Ft=!!x.alphaMap,W=x.alphaTest>0,Q=!!x.alphaHash,ft=!!x.extensions,j=is;x.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(j=i.toneMapping);let vt=nt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Et={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:E,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:R,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ot,batchingColor:ot&&O._colorsTexture!==null,instancing:U,instancingColor:U&&O.instanceColor!==null,instancingMorph:U&&O.morphTexture!==null,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ut,matcap:Tt,envMap:zt,envMapMode:zt&&K.mapping,envMapPMREM:nt,envMapMaxLod:nt?vt.length-1:null,envMapSize:nt?vt[0].width:null,aoMap:bt,lightMap:D,bumpMap:et,normalMap:F,displacementMap:it,emissiveMap:st,normalMapObjectSpace:F&&x.normalMapType===Np,normalMapTangentSpace:F&&x.normalMapType===To,packedNormalMap:F&&x.normalMapType===To&&xM(x.normalMap.format),metalnessMap:gt,roughnessMap:pt,anisotropy:Rt,anisotropyMap:Wt,clearcoat:V,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:at,diffuseRoughness:oe,diffuseRoughnessMap:Ct,dispersion:Yt,retroreflection:Ot,iridescence:Pt,iridescenceMap:_t,iridescenceThicknessMap:Gt,sheen:Lt,sheenColorMap:Xt,sheenRoughnessMap:Mt,specularMap:St,specularColorMap:Vt,specularIntensityMap:se,transmission:Bt,transmissionMap:Y,thicknessMap:yt,gradientMap:Dt,opaque:x.transparent===!1&&x.blending===sa&&x.alphaToCoverage===!1,alphaMap:Ft,alphaTest:W,alphaHash:Q,combine:x.combine,mapUv:ut&&f(x.map.channel),aoMapUv:bt&&f(x.aoMap.channel),lightMapUv:D&&f(x.lightMap.channel),bumpMapUv:et&&f(x.bumpMap.channel),normalMapUv:F&&f(x.normalMap.channel),displacementMapUv:it&&f(x.displacementMap.channel),emissiveMapUv:st&&f(x.emissiveMap.channel),metalnessMapUv:gt&&f(x.metalnessMap.channel),roughnessMapUv:pt&&f(x.roughnessMap.channel),anisotropyMapUv:Wt&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ct&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&f(x.sheenRoughnessMap.channel),specularMapUv:St&&f(x.specularMap.channel),specularColorMapUv:Vt&&f(x.specularColorMap.channel),specularIntensityMapUv:se&&f(x.specularIntensityMap.channel),transmissionMapUv:Y&&f(x.transmissionMap.channel),thicknessMapUv:yt&&f(x.thicknessMap.channel),alphaMapUv:Ft&&f(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(F||Rt),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(ut||Ft),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&F===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:C,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:mt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:j,decodeVideoTexture:ut&&x.map.isVideoTexture===!0&&Le.getTransfer(x.map.colorSpace)===Ke,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&Le.getTransfer(x.emissiveMap.colorSpace)===Ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ft&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&x.extensions.multiDraw===!0||ot)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(y,x),m(y,x)),y.push(x.customProgramCacheKey),y.join()}function d(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function m(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let y=p[x.type],I;if(y){let M=as[y];I=Zc.clone(M.uniforms)}else I=x.uniforms;return I}function A(x,y){let I=h.get(y);return I!==void 0?++I.usedTimes:(I=new mM(i,y,x,s),c.push(I),h.set(y,I)),I}function S(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:b}}function vM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function MM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ym(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,g,_,d,m){let v=i[t];return v===void 0?(v={id:p.id,object:p,geometry:f,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:d,group:m},i[t]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=g,v.materialVariant=a(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=d,v.group=m),t++,v}function l(p,f,g,_,d,m,v){v.reversedDepth===!0&&(d=-d);let A=o(p,f,g,_,d,m);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(p,f,g,_,d,m){let v=o(p,f,g,_,d,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(p,f){e.length>1&&e.sort(p||MM),n.length>1&&n.sort(f||xm),s.length>1&&s.sort(f||xm)}function u(){for(let p=t,f=i.length;p<f;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function _M(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ym,i.set(n,[a])):s>=r.length?(a=new ym,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new ie};break;case"SpotLight":e={position:new J,direction:new J,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function bM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function wM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function TM(i){let t=new SM,e=bM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Me,a=new Me;function o(c){let h=0,u=0,p=0,f=0,g=0,_=0,d=0,m=0,v=0,A=0,S=0,P=0,b=0,x=0,y=0,I=0;c.sort(wM);for(let O=0,X=c.length;O<X;O++){let k=c[O],Z=k.color,tt=k.intensity,G=k.distance,K=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Xs?K=k.shadow.map.texture:K=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=Z.r*tt,u+=Z.g*tt,p+=Z.b*tt;else if(k.isSunLight){let B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,rt=e.get(k);rt.shadowIntensity=q.intensity,rt.shadowBias=q.bias,rt.shadowNormalBias=q.normalBias,rt.shadowRadius=q.radius,rt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=rt,n.sunShadowMap[g]=K;let xt=q.getViewportCount();for(let mt=0;mt<xt;mt++)n.sunShadowMatrix[_+mt]=q.getMatrix(mt),n.sunShadowCascade[_+mt]=q._cascadeData[mt];_+=xt,g++}n.sun[f]=B,f++}else if(k.isDirectionalLight){let B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,rt=e.get(k);rt.shadowIntensity=q.intensity,rt.shadowBias=q.bias,rt.shadowNormalBias=q.normalBias,rt.shadowRadius=q.radius,rt.shadowMapSize=q.mapSize,n.directionalShadow[d]=rt,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=k.shadow.matrix,P++}n.directional[d]=B,d++}else if(k.isSpotLight){let B=t.get(k);B.position.setFromMatrixPosition(k.matrixWorld),B.color.copy(Z).multiplyScalar(tt),B.distance=G,B.coneCos=Math.cos(k.angle),B.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),B.decay=k.decay,n.spot[v]=B;let q=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,q.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[v]=q.matrix,k.castShadow){let rt=e.get(k);rt.shadowIntensity=q.intensity,rt.shadowBias=q.bias,rt.shadowNormalBias=q.normalBias,rt.shadowRadius=q.radius,rt.shadowMapSize=q.mapSize,n.spotShadow[v]=rt,n.spotShadowMap[v]=K,x++}v++}else if(k.isRectAreaLight){let B=t.get(k);B.color.copy(Z).multiplyScalar(tt),B.halfWidth.set(k.width*.5,0,0),B.halfHeight.set(0,k.height*.5,0),n.rectArea[A]=B,A++}else if(k.isPointLight){let B=t.get(k);if(B.color.copy(k.color).multiplyScalar(k.intensity),B.distance=k.distance,B.decay=k.decay,k.castShadow){let q=k.shadow,rt=e.get(k);rt.shadowIntensity=q.intensity,rt.shadowBias=q.bias,rt.shadowNormalBias=q.normalBias,rt.shadowRadius=q.radius,rt.shadowMapSize=q.mapSize,rt.shadowCameraNear=q.camera.near,rt.shadowCameraFar=q.camera.far,n.pointShadow[m]=rt,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=k.shadow.matrix,b++}n.point[m]=B,m++}else if(k.isHemisphereLight){let B=t.get(k);B.skyColor.copy(k.color).multiplyScalar(tt),B.groundColor.copy(k.groundColor).multiplyScalar(tt),n.hemi[S]=B,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Qt.LTC_FLOAT_1,n.rectAreaLTC2=Qt.LTC_FLOAT_2):(n.rectAreaLTC1=Qt.LTC_HALF_1,n.rectAreaLTC2=Qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let M=n.hash;(M.sunLength!==f||M.directionalLength!==d||M.pointLength!==m||M.spotLength!==v||M.rectAreaLength!==A||M.hemiLength!==S||M.numSunShadows!==g||M.numDirectionalShadows!==P||M.numPointShadows!==b||M.numSpotShadows!==x||M.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=d,n.spot.length=v,n.rectArea.length=A,n.point.length=m,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,M.sunLength=f,M.directionalLength=d,M.pointLength=m,M.spotLength=v,M.rectAreaLength=A,M.hemiLength=S,M.numSunShadows=g,M.numDirectionalShadows=P,M.numPointShadows=b,M.numSpotShadows=x,M.numSpotMaps=y,n.version=EM++)}function l(c,h){let u=0,p=0,f=0,g=0,_=0,d=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let S=c[v];if(S.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let P=n.directional[p];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),p++}else if(S.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let P=n.rectArea[_];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let P=n.hemi[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function vm(i){let t=new TM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function AM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vm(i),t.set(s,[o])):r>=a.length?(o=new vm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function LM(i,t,e){let n=new Os,s=new Ut,r=new Ut,a=new Oe,o=new jl,l=new Zl,c={},h=e.maxTextureSize,u={[Vs]:En,[En]:Vs,[Ie]:Ie},p=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fr;let m=this.type;this.render=function(b,x,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===hp&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fr);let I=i.getRenderTarget(),M=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(dr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(tt=>tt.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,tt=b.length;Z<tt;Z++){let G=b[Z],K=G.shadow;if(K===void 0){ge("WebGLShadowMap:",G,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let B=K.getFrameExtents();s.multiply(B),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,K.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=q,K.map===null||k===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ia){if(G.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new ti(s.x,s.y,{format:Xs,type:fi,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),K.map.texture.name=G.name+".shadowMap",K.map.depthTexture=new bs(s.x,s.y,ai),K.map.depthTexture.name=G.name+".shadowMapDepth",K.map.depthTexture.format=$i,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn}else G.isPointLight?(K.map=new Co(s.x),K.map.depthTexture=new Ka(s.x,Xi)):(K.map=new ti(s.x,s.y),K.map.depthTexture=new bs(s.x,s.y,Xi)),K.map.depthTexture.name=G.name+".shadowMap",K.map.depthTexture.format=$i,this.type===fr?(K.map.depthTexture.compareFunction=q?Xu:Wu,K.map.depthTexture.minFilter=Zn,K.map.depthTexture.magFilter=Zn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let rt=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();G.isPointLight!==!0&&K.updateMatrices(G,y);let xt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:y.layers;for(let mt=0;mt<rt;mt++){let lt=K.getCamera(mt);if(G.isPointLight){let E=K.camera,H=K.matrix,R=G.distance||E.far;R!==E.far&&(E.far=R,E.updateProjectionMatrix()),Ao.setFromMatrixPosition(G.matrixWorld),E.position.copy(Ao),cf.copy(E.position),cf.add(PM[mt]),E.up.copy(IM[mt]),E.lookAt(cf),E.updateMatrixWorld(),H.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Mm.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Mm,E.coordinateSystem,E.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(K.map),i.clear());let E=K.getViewport(mt);a.set(r.x*E.x,r.y*E.y,r.x*E.z,r.y*E.w),X.viewport(a)}n=K.getFrustum(mt),S(x,y,lt,G,xt,this.type)}K.isPointLightShadow!==!0&&this.type===ia&&v(K,y),K.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(I,M,O)};function v(b,x){let y=t.update(_);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ti(s.x,s.y,{format:Xs,type:fi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,y,p,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function A(b,x,y,I){let M=null,O=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)M=O;else if(M=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=M.uuid,k=x.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let tt=Z[k];tt===void 0&&(tt=M.clone(),Z[k]=tt,x.addEventListener("dispose",P)),M=tt}if(M.visible=x.visible,M.wireframe=x.wireframe,I===ia?M.side=x.shadowSide!==null?x.shadowSide:x.side:M.side=x.shadowSide!==null?x.shadowSide:u[x.side],M.alphaMap=x.alphaMap,M.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,M.map=x.map,M.clipShadows=x.clipShadows,M.clippingPlanes=x.clippingPlanes,M.clipIntersection=x.clipIntersection,M.displacementMap=x.displacementMap,M.displacementScale=x.displacementScale,M.displacementBias=x.displacementBias,M.wireframeLinewidth=x.wireframeLinewidth,M.linewidth=x.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let X=i.properties.get(M);X.light=y}return M}function S(b,x,y,I,M,O){if(b.visible===!1)return;if(b.layers.test(M)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===ia)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let Z=t.update(b),tt=b.material;if(Array.isArray(tt)){let G=Z.groups;for(let K=0,B=G.length;K<B;K++){let q=G[K],rt=tt[q.materialIndex];if(rt&&rt.visible){let xt=A(b,rt,I,O);b.onBeforeShadow(i,b,x,y,Z,xt,q),i.renderBufferDirect(y,null,Z,xt,b,q),b.onAfterShadow(i,b,x,y,Z,xt,q)}}}else if(tt.visible){let G=A(b,tt,I,O);b.onBeforeShadow(i,b,x,y,Z,G,null),i.renderBufferDirect(y,null,Z,G,b,null),b.onAfterShadow(i,b,x,y,Z,G,null)}}let k=b.children;for(let Z=0,tt=k.length;Z<tt;Z++)S(k[Z],x,y,I,M,O)}function P(b){b.target.removeEventListener("dispose",P);for(let y in c){let I=c[y],M=b.target.uuid;M in I&&(I[M].dispose(),delete I[M])}}}function DM(i,t){function e(){let Y=!1,yt=new Oe,Dt=null,Ft=new Oe(0,0,0,0);return{setMask:function(W){Dt!==W&&!Y&&(i.colorMask(W,W,W,W),Dt=W)},setLocked:function(W){Y=W},setClear:function(W,Q,ft,j,vt){vt===!0&&(W*=j,Q*=j,ft*=j),yt.set(W,Q,ft,j),Ft.equals(yt)===!1&&(i.clearColor(W,Q,ft,j),Ft.copy(yt))},reset:function(){Y=!1,Dt=null,Ft.set(-1,0,0,0)}}}function n(){let Y=!1,yt=!1,Dt=null,Ft=null,W=null;return{setReversed:function(Q){if(yt!==Q){let ft=t.get("EXT_clip_control");Q?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),yt=Q;let j=W;W=null,this.setClear(j)}},getReversed:function(){return yt},setTest:function(Q){Q?C(i.DEPTH_TEST):U(i.DEPTH_TEST)},setMask:function(Q){Dt!==Q&&!Y&&(i.depthMask(Q),Dt=Q)},setFunc:function(Q){if(yt&&(Q=Wp[Q]),Ft!==Q){switch(Q){case Pl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Q}},setLocked:function(Q){Y=Q},setClear:function(Q){W!==Q&&(W=Q,yt&&(Q=1-Q),i.clearDepth(Q))},reset:function(){Y=!1,Dt=null,Ft=null,W=null,yt=!1}}}function s(){let Y=!1,yt=null,Dt=null,Ft=null,W=null,Q=null,ft=null,j=null,vt=null;return{setTest:function(Et){Y||(Et?C(i.STENCIL_TEST):U(i.STENCIL_TEST))},setMask:function(Et){yt!==Et&&!Y&&(i.stencilMask(Et),yt=Et)},setFunc:function(Et,At,ne){(Dt!==Et||Ft!==At||W!==ne)&&(i.stencilFunc(Et,At,ne),Dt=Et,Ft=At,W=ne)},setOp:function(Et,At,ne){(Q!==Et||ft!==At||j!==ne)&&(i.stencilOp(Et,At,ne),Q=Et,ft=At,j=ne)},setLocked:function(Et){Y=Et},setClear:function(Et){vt!==Et&&(i.clearStencil(Et),vt=Et)},reset:function(){Y=!1,yt=null,Dt=null,Ft=null,W=null,Q=null,ft=null,j=null,vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,g=[],_=null,d=!1,m=null,v=null,A=null,S=null,P=null,b=null,x=null,y=new ie(0,0,0),I=0,M=!1,O=null,X=null,k=null,Z=null,tt=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,B=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=B>=2);let rt=null,xt={},mt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),E=new Oe().fromArray(mt),H=new Oe().fromArray(lt);function R(Y,yt,Dt,Ft){let W=new Uint8Array(4),Q=i.createTexture();i.bindTexture(Y,Q),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ft=0;ft<Dt;ft++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(yt+ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return Q}let N={};N[i.TEXTURE_2D]=R(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=R(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=R(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=R(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),C(i.DEPTH_TEST),a.setFunc(Wr),F(!1),it(Eu),C(i.CULL_FACE),D(dr);function C(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function U(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function ot(Y,yt){return Y===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===yt&&p[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),p[i.DRAW_FRAMEBUFFER]=yt,p[i.READ_FRAMEBUFFER]=yt,!0):p[Y]===yt?!1:(i.bindFramebuffer(Y,yt),p[Y]=yt,!0)}function ut(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),p[Y]||null}function Tt(Y,yt){let Dt=g,Ft=!1;if(Y){Dt=f.get(yt),Dt===void 0&&(Dt=[],f.set(yt,Dt));let W=Y.textures;if(Dt.length!==W.length||Dt[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,ft=W.length;Q<ft;Q++)Dt[Q]=i.COLOR_ATTACHMENT0+Q;Dt.length=W.length,Ft=!0}}else Dt[0]!==i.BACK&&(Dt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(Dt)}function zt(Y){return _!==Y?(i.useProgram(Y),_=Y,!0):!1}let nt={[pr]:i.FUNC_ADD,[fp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};nt[pp]=i.MIN,nt[mp]=i.MAX;let bt={[gp]:i.ZERO,[xp]:i.ONE,[yp]:i.SRC_COLOR,[Ru]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[Cu]:i.ONE_MINUS_SRC_ALPHA,[bp]:i.ONE_MINUS_DST_COLOR,[_p]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Tp]:i.ONE_MINUS_CONSTANT_COLOR,[Ap]:i.CONSTANT_ALPHA,[Rp]:i.ONE_MINUS_CONSTANT_ALPHA};function D(Y,yt,Dt,Ft,W,Q,ft,j,vt,Et){if(Y===dr){d===!0&&(U(i.BLEND),d=!1);return}if(d===!1&&(C(i.BLEND),d=!0),Y!==up){if(Y!==m||Et!==M){if((v!==pr||P!==pr)&&(i.blendEquation(i.FUNC_ADD),v=pr,P=pr),Et)switch(Y){case sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wu:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",Y);break}else switch(Y){case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tu:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Au:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",Y);break}A=null,S=null,b=null,x=null,y.set(0,0,0),I=0,m=Y,M=Et}return}W=W||yt,Q=Q||Dt,ft=ft||Ft,(yt!==v||W!==P)&&(i.blendEquationSeparate(nt[yt],nt[W]),v=yt,P=W),(Dt!==A||Ft!==S||Q!==b||ft!==x)&&(i.blendFuncSeparate(bt[Dt],bt[Ft],bt[Q],bt[ft]),A=Dt,S=Ft,b=Q,x=ft),(j.equals(y)===!1||vt!==I)&&(i.blendColor(j.r,j.g,j.b,vt),y.copy(j),I=vt),m=Y,M=!1}function et(Y,yt){Y.side===Ie?U(i.CULL_FACE):C(i.CULL_FACE);let Dt=Y.side===En;yt&&(Dt=!Dt),F(Dt),Y.blending===sa&&Y.transparent===!1?D(dr):D(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Ft=Y.stencilWrite;o.setTest(Ft),Ft&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),gt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):U(i.SAMPLE_ALPHA_TO_COVERAGE)}function F(Y){O!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),O=Y)}function it(Y){Y!==lp?(C(i.CULL_FACE),Y!==X&&(Y===Eu?i.cullFace(i.BACK):Y===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):U(i.CULL_FACE),X=Y}function st(Y){Y!==k&&(K&&i.lineWidth(Y),k=Y)}function gt(Y,yt,Dt){Y?(C(i.POLYGON_OFFSET_FILL),(Z!==yt||tt!==Dt)&&(Z=yt,tt=Dt,a.getReversed()&&(yt=-yt,Dt=-Dt),i.polygonOffset(yt,Dt))):U(i.POLYGON_OFFSET_FILL)}function pt(Y){Y?C(i.SCISSOR_TEST):U(i.SCISSOR_TEST)}function Rt(Y){Y===void 0&&(Y=i.TEXTURE0+G-1),rt!==Y&&(i.activeTexture(Y),rt=Y)}function V(Y,yt,Dt){Dt===void 0&&(rt===null?Dt=i.TEXTURE0+G-1:Dt=rt);let Ft=xt[Dt];Ft===void 0&&(Ft={type:void 0,texture:void 0},xt[Dt]=Ft),(Ft.type!==Y||Ft.texture!==yt)&&(rt!==Dt&&(i.activeTexture(Dt),rt=Dt),i.bindTexture(Y,yt||N[Y]),Ft.type=Y,Ft.texture=yt)}function oe(){let Y=xt[rt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function Ot(){try{i.compressedTexImage3D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function L(){try{i.texStorage2D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function w(){try{i.texStorage3D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function at(){try{i.texImage2D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function Ct(){try{i.texImage3D(...arguments)}catch(Y){ve("WebGLState:",Y)}}function _t(Y){return u[Y]!==void 0?u[Y]:i.getParameter(Y)}function Gt(Y,yt){u[Y]!==yt&&(i.pixelStorei(Y,yt),u[Y]=yt)}function Xt(Y){E.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),E.copy(Y))}function Mt(Y){H.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),H.copy(Y))}function St(Y,yt){let Dt=c.get(yt);Dt===void 0&&(Dt=new WeakMap,c.set(yt,Dt));let Ft=Dt.get(Y);Ft===void 0&&(Ft=i.getUniformBlockIndex(yt,Y.name),i.uniformBlockBinding(yt,Ft,Ft),Dt.set(Y,Ft))}function Vt(Y,yt,Dt){let W=c.get(yt).get(Y);l[W]!==Dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,W,Dt),l[W]=Dt)}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},rt=null,xt={},p={},l={},f=new WeakMap,g=[],_=null,d=!1,m=null,v=null,A=null,S=null,P=null,b=null,x=null,y=new ie(0,0,0),I=0,M=!1,O=null,X=null,k=null,Z=null,tt=null,E.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:C,disable:U,bindFramebuffer:ot,getBoundFramebuffer:ut,drawBuffers:Tt,useProgram:zt,setBlending:D,setMaterial:et,setFlipSided:F,setCullFace:it,setLineWidth:st,setPolygonOffset:gt,setScissorTest:pt,activeTexture:Rt,bindTexture:V,unbindTexture:oe,compressedTexImage2D:Yt,compressedTexImage3D:Ot,texImage2D:at,texImage3D:Ct,pixelStorei:Gt,getParameter:_t,updateUBOMapping:St,uniformBlockBinding:Vt,texStorage2D:L,texStorage3D:w,texSubImage2D:Pt,texSubImage3D:Lt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:Xt,viewport:Mt,reset:se}}function NM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u=new Set,p,f=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return d?new OffscreenCanvas(L,w):Ba("canvas")}function v(L,w,at){let Ct=1,_t=Wt(L);if((_t.width>at||_t.height>at)&&(Ct=at/Math.max(_t.width,_t.height)),Ct<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Gt=Math.floor(Ct*_t.width),Xt=Math.floor(Ct*_t.height);p===void 0&&(p=m(Gt,Xt));let Mt=w?m(Gt,Xt):p;return Mt.width=Gt,Mt.height=Xt,Mt.getContext("2d").drawImage(L,0,0,Gt,Xt),ge("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Gt+"x"+Xt+")."),Mt}else return"data"in L&&ge("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),L;return L}function A(L){return L.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){i.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,at,Ct,_t,Gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Xt;Ct&&(Xt=t.get("EXT_texture_norm16"),Xt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=w;if(w===i.RED&&(at===i.FLOAT&&(Mt=i.R32F),at===i.HALF_FLOAT&&(Mt=i.R16F),at===i.UNSIGNED_BYTE&&(Mt=i.R8),at===i.UNSIGNED_SHORT&&Xt&&(Mt=Xt.R16_EXT),at===i.SHORT&&Xt&&(Mt=Xt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(Mt=i.R8UI),at===i.UNSIGNED_SHORT&&(Mt=i.R16UI),at===i.UNSIGNED_INT&&(Mt=i.R32UI),at===i.BYTE&&(Mt=i.R8I),at===i.SHORT&&(Mt=i.R16I),at===i.INT&&(Mt=i.R32I)),w===i.RG&&(at===i.FLOAT&&(Mt=i.RG32F),at===i.HALF_FLOAT&&(Mt=i.RG16F),at===i.UNSIGNED_BYTE&&(Mt=i.RG8),at===i.UNSIGNED_SHORT&&Xt&&(Mt=Xt.RG16_EXT),at===i.SHORT&&Xt&&(Mt=Xt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),at===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),at===i.UNSIGNED_INT&&(Mt=i.RG32UI),at===i.BYTE&&(Mt=i.RG8I),at===i.SHORT&&(Mt=i.RG16I),at===i.INT&&(Mt=i.RG32I)),w===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),at===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),at===i.UNSIGNED_INT&&(Mt=i.RGB32UI),at===i.BYTE&&(Mt=i.RGB8I),at===i.SHORT&&(Mt=i.RGB16I),at===i.INT&&(Mt=i.RGB32I)),w===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),at===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),at===i.BYTE&&(Mt=i.RGBA8I),at===i.SHORT&&(Mt=i.RGBA16I),at===i.INT&&(Mt=i.RGBA32I)),w===i.RGB&&(at===i.UNSIGNED_SHORT&&Xt&&(Mt=Xt.RGB16_EXT),at===i.SHORT&&Xt&&(Mt=Xt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),w===i.RGBA){let St=Gt?Oa:Le.getTransfer(_t);at===i.FLOAT&&(Mt=i.RGBA32F),at===i.HALF_FLOAT&&(Mt=i.RGBA16F),at===i.UNSIGNED_BYTE&&(Mt=St===Ke?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Xt&&(Mt=Xt.RGBA16_EXT),at===i.SHORT&&Xt&&(Mt=Xt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function x(L,w){let at;return L?w===null||w===Xi||w===gr?at=i.DEPTH24_STENCIL8:w===ai?at=i.DEPTH32F_STENCIL8:w===ra&&(at=i.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xi||w===gr?at=i.DEPTH_COMPONENT24:w===ai?at=i.DEPTH_COMPONENT32F:w===ra&&(at=i.DEPTH_COMPONENT16),at}function y(L,w){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==cn&&L.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function I(L){let w=new WeakRef(L);n.get(L).__ref=w,g.add(w),_.register(L,w,w)}function M(L){let w=n.get(L).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function O(L){k(L.target)}function X(L){Z(L.target)}function k(L){L.removeEventListener("dispose",O),M(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function Z(L){L.removeEventListener("dispose",X),M(L),B(L)}function tt(){for(let L of g){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?Z(w):k(w))}g.clear(),u.clear()}function G(L){let w=n.get(L);if(w.__webglInit===void 0)return;let at=L.source,Ct=f.get(at);if(Ct){let _t=Ct[w.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&K(L),Object.keys(Ct).length===0&&f.delete(at)}n.remove(L)}function K(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let at=L.source,Ct=f.get(at);delete Ct[w.__cacheKey],a.memory.textures--}function B(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let at=L.depthTexture;if(at&&at.renderTarget===L&&k(at),L.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(w.__webglFramebuffer[_t]))for(let Gt=0;Gt<w.__webglFramebuffer[_t].length;Gt++)i.deleteFramebuffer(w.__webglFramebuffer[_t][Gt]);else i.deleteFramebuffer(w.__webglFramebuffer[_t]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[_t])}else{if(Array.isArray(w.__webglFramebuffer))for(let _t=0;_t<w.__webglFramebuffer.length;_t++)i.deleteFramebuffer(w.__webglFramebuffer[_t]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _t=0;_t<w.__webglColorRenderbuffer.length;_t++)w.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[_t]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Ct=L.textures;for(let _t=0,Gt=Ct.length;_t<Gt;_t++){let Xt=n.get(Ct[_t]);Xt.__webglTexture&&(i.deleteTexture(Xt.__webglTexture),a.memory.textures--),n.remove(Ct[_t])}n.remove(L)}let q=0;function rt(){q=0}function xt(){return q}function mt(L){q=L}function lt(){let L=q;return L>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function E(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function H(L,w){let at=n.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&at.__version!==L.version){let Ct=L.image;if(Ct===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Ct.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{D(at,L,w);return}}else L.isExternalTexture&&(at.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+w)}function R(L,w){let at=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){D(at,L,w);return}else L.isExternalTexture&&(at.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+w)}function N(L,w){let at=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){D(at,L,w);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+w)}function C(L,w){let at=n.get(L);if(L.version>0&&at.__version!==L.version){et(at,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+w)}let U={[Mi]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Ol]:i.MIRRORED_REPEAT},ot={[cn]:i.NEAREST,[fc]:i.NEAREST_MIPMAP_NEAREST,[Ou]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[Lp]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},ut={[Fp]:i.NEVER,[qu]:i.ALWAYS,[Op]:i.LESS,[Wu]:i.LEQUAL,[Bp]:i.EQUAL,[Xu]:i.GEQUAL,[zp]:i.GREATER,[Hp]:i.NOTEQUAL};function Tt(L,w){let at=w.magFilter,Ct=w.minFilter;if(w.type===ai&&w.format!==$i&&w.format!==ss&&t.has("OES_texture_float_linear")===!1&&((at!==cn||Ct!==cn&&Ct!==fc)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),at=cn,Ct=Ct!==cn&&Ct!==Zn&&w.mipmaps.length>0?fc:cn),i.texParameteri(L,i.TEXTURE_WRAP_S,U[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,U[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,U[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ot[at]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ot[Ct]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===cn||w.minFilter!==Ou&&w.minFilter!==mr||w.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let _t=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,_t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function zt(L,w){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",O),I(w));let Ct=w.source,_t=f.get(Ct);_t===void 0&&(_t={},f.set(Ct,_t));let Gt=E(w);if(Gt!==L.__cacheKey){_t[Gt]===void 0&&(_t[Gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),_t[Gt].usedTimes++;let Xt=_t[L.__cacheKey];Xt!==void 0&&(_t[L.__cacheKey].usedTimes--,Xt.usedTimes===0&&K(w)),L.__cacheKey=Gt,L.__webglTexture=_t[Gt].texture}return at}function nt(L,w,at){return Math.floor(Math.floor(L/at)/w)}function bt(L,w,at,Ct){let Gt=L.updateRanges;if(Gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,at,Ct,w.data);else{Gt.sort((se,Y)=>se.start-Y.start);let Xt=0;for(let se=1;se<Gt.length;se++){let Y=Gt[Xt],yt=Gt[se],Dt=Y.start+Y.count,Ft=nt(yt.start,w.width,4),W=nt(Y.start,w.width,4);yt.start<=Dt+1&&Ft===W&&nt(yt.start+yt.count-1,w.width,4)===Ft?Y.count=Math.max(Y.count,yt.start+yt.count-Y.start):(++Xt,Gt[Xt]=yt)}Gt.length=Xt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),St=e.getParameter(i.UNPACK_SKIP_PIXELS),Vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let se=0,Y=Gt.length;se<Y;se++){let yt=Gt[se],Dt=Math.floor(yt.start/4),Ft=Math.ceil(yt.count/4),W=Dt%w.width,Q=Math.floor(Dt/w.width),ft=Ft,j=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,W),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(i.TEXTURE_2D,0,W,Q,ft,j,at,Ct,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}function D(L,w,at){let Ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Ct=i.TEXTURE_3D);let _t=zt(L,w),Gt=w.source;e.bindTexture(Ct,L.__webglTexture,i.TEXTURE0+at);let Xt=n.get(Gt);if(Gt.version!==Xt.__version||_t===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let j=Le.getPrimaries(Le.workingColorSpace),vt=w.colorSpace===di?null:Le.getPrimaries(w.colorSpace),Et=w.colorSpace===di||j===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let St=v(w.image,!1,s.maxTextureSize);St=Bt(w,St);let Vt=r.convert(w.format,w.colorSpace),se=r.convert(w.type),Y=b(w.internalFormat,Vt,se,w.normalized,w.colorSpace,w.isVideoTexture);Tt(Ct,w);let yt,Dt=w.mipmaps,Ft=w.isVideoTexture!==!0,W=Xt.__version===void 0||_t===!0,Q=Gt.dataReady,ft=y(w,St);if(w.isDepthTexture)Y=x(w.format===ss,w.type),W&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Y,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,Y,St.width,St.height,0,Vt,se,null));else if(w.isDataTexture)if(Dt.length>0){Ft&&W&&e.texStorage2D(i.TEXTURE_2D,ft,Y,Dt[0].width,Dt[0].height);for(let j=0,vt=Dt.length;j<vt;j++)yt=Dt[j],Ft?Q&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,Vt,se,yt.data):e.texImage2D(i.TEXTURE_2D,j,Y,yt.width,yt.height,0,Vt,se,yt.data);w.generateMipmaps=!1}else Ft?(W&&e.texStorage2D(i.TEXTURE_2D,ft,Y,St.width,St.height),Q&&bt(w,St,Vt,se)):e.texImage2D(i.TEXTURE_2D,0,Y,St.width,St.height,0,Vt,se,St.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ft&&W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Y,Dt[0].width,Dt[0].height,St.depth);for(let j=0,vt=Dt.length;j<vt;j++)if(yt=Dt[j],w.format!==bi)if(Vt!==null)if(Ft){if(Q)if(w.layerUpdates.size>0){let Et=tf(yt.width,yt.height,w.format,w.type);for(let At of w.layerUpdates){let ne=yt.data.subarray(At*Et/yt.data.BYTES_PER_ELEMENT,(At+1)*Et/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,At,yt.width,yt.height,1,Vt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,St.depth,Vt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Y,yt.width,yt.height,St.depth,0,yt.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,St.depth,Vt,se,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Y,yt.width,yt.height,St.depth,0,Vt,se,yt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ft&&W&&e.texStorage2D(i.TEXTURE_2D,ft,Y,Dt[0].width,Dt[0].height);for(let j=0,vt=Dt.length;j<vt;j++)yt=Dt[j],w.format!==bi?Vt!==null?Ft?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,Vt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Y,yt.width,yt.height,0,yt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Q&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,Vt,se,yt.data):e.texImage2D(i.TEXTURE_2D,j,Y,yt.width,yt.height,0,Vt,se,yt.data)}else if(w.isDataArrayTexture)if(Ft){if(W&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Y,St.width,St.height,St.depth),Q)if(w.layerUpdates.size>0){let j=tf(St.width,St.height,w.format,w.type);for(let vt of w.layerUpdates){let Et=St.data.subarray(vt*j/St.data.BYTES_PER_ELEMENT,(vt+1)*j/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,St.width,St.height,1,Vt,se,Et)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Vt,se,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,St.width,St.height,St.depth,0,Vt,se,St.data);else if(w.isData3DTexture)Ft?(W&&e.texStorage3D(i.TEXTURE_3D,ft,Y,St.width,St.height,St.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Vt,se,St.data)):e.texImage3D(i.TEXTURE_3D,0,Y,St.width,St.height,St.depth,0,Vt,se,St.data);else if(w.isFramebufferTexture){if(W)if(Ft)e.texStorage2D(i.TEXTURE_2D,ft,Y,St.width,St.height);else{let j=St.width,vt=St.height;for(let Et=0;Et<ft;Et++)e.texImage2D(i.TEXTURE_2D,Et,Y,j,vt,0,Vt,se,null),j>>=1,vt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let j=i.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),St.hasAttribute("drawable")||St.setAttribute("drawable",""),St.parentNode!==j){j.appendChild(St),u.add(w),j.onpaint=ne=>{let Zt=ne.changedElements;for(let fe of u)Zt.includes(fe.image)&&(fe.needsUpdate=!0)},j.requestPaint();return}let vt;try{vt=j.getElementImageDefaultSize(St)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;j.requestPaint();return}let Et=Math.ceil(vt.width),At=Math.ceil(vt.height);if(Et===0||At===0)return;(W||L.__width!==Et||L.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,At,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Et,L.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,St,{width:Et,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Dt.length>0){if(Ft&&W){let j=Wt(Dt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Y,j.width,j.height)}for(let j=0,vt=Dt.length;j<vt;j++)yt=Dt[j],Ft?Q&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,Vt,se,yt):e.texImage2D(i.TEXTURE_2D,j,Y,Vt,se,yt);w.generateMipmaps=!1}else if(Ft){if(W){let j=Wt(St);e.texStorage2D(i.TEXTURE_2D,ft,Y,j.width,j.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Vt,se,St)}else e.texImage2D(i.TEXTURE_2D,0,Y,Vt,se,St);A(w)&&w.mipmapsAutoUpdate===!0&&S(Ct),Xt.__version=Gt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function et(L,w,at){if(w.image.length!==6)return;let Ct=zt(L,w),_t=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+at);let Gt=n.get(_t);if(_t.version!==Gt.__version||Ct===!0){e.activeTexture(i.TEXTURE0+at);let Xt=Le.getPrimaries(Le.workingColorSpace),Mt=w.colorSpace===di?null:Le.getPrimaries(w.colorSpace),St=w.colorSpace===di||Xt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Vt=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,Y=[];for(let At=0;At<6;At++)!Vt&&!se?Y[At]=v(w.image[At],!0,s.maxCubemapSize):Y[At]=se?w.image[At].image:w.image[At],Y[At]=Bt(w,Y[At]);let yt=Y[0],Dt=r.convert(w.format,w.colorSpace),Ft=r.convert(w.type),W=b(w.internalFormat,Dt,Ft,w.normalized,w.colorSpace),Q=w.isVideoTexture!==!0,ft=Gt.__version===void 0||Ct===!0,j=_t.dataReady,vt=y(w,yt);Tt(i.TEXTURE_CUBE_MAP,w);let Et;if(w.isDepthTexture){if(W=x(w.format===ss,w.type),ft)if(Q)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,W,yt.width,yt.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,W,yt.width,yt.height,0,Dt,Ft,null)}else if(Vt){Q&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,W,yt.width,yt.height);for(let At=0;At<6;At++){Et=Y[At].mipmaps;for(let ne=0;ne<Et.length;ne++){let Zt=Et[ne];w.format!==bi?Dt!==null?Q?j&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,0,0,Zt.width,Zt.height,Dt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,W,Zt.width,Zt.height,0,Zt.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,0,0,Zt.width,Zt.height,Dt,Ft,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne,W,Zt.width,Zt.height,0,Dt,Ft,Zt.data)}}}else{if(Et=w.mipmaps,Q&&ft){Et.length>0&&vt++;let At=Wt(Y[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,W,At.width,At.height)}for(let At=0;At<6;At++)if(se){Q?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Y[At].width,Y[At].height,Dt,Ft,Y[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,W,Y[At].width,Y[At].height,0,Dt,Ft,Y[At].data);for(let ne=0;ne<Et.length;ne++){let fe=Et[ne].image[At].image;Q?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,0,0,fe.width,fe.height,Dt,Ft,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,W,fe.width,fe.height,0,Dt,Ft,fe.data)}}else{Q?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Dt,Ft,Y[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,W,Dt,Ft,Y[At]);for(let ne=0;ne<Et.length;ne++){let Zt=Et[ne];Q?j&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,0,0,Dt,Ft,Zt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ne+1,W,Dt,Ft,Zt.image[At])}}}A(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Gt.__version=_t.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function F(L,w,at,Ct,_t,Gt){let Xt=r.convert(at.format,at.colorSpace),Mt=r.convert(at.type),St=b(at.internalFormat,Xt,Mt,at.normalized,at.colorSpace),Vt=n.get(w),se=n.get(at);if(se.__renderTarget=w,!Vt.__hasExternalTextures){let Y=Math.max(1,w.width>>Gt),yt=Math.max(1,w.height>>Gt);_t===i.TEXTURE_3D||_t===i.TEXTURE_2D_ARRAY?e.texImage3D(_t,Gt,St,Y,yt,w.depth,0,Xt,Mt,null):e.texImage2D(_t,Gt,St,Y,yt,0,Xt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,_t,se.__webglTexture,0,Ot(w)):(_t===i.TEXTURE_2D||_t>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ct,_t,se.__webglTexture,Gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(L,w,at){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let Ct=w.depthTexture,_t=Ct&&Ct.isDepthTexture?Ct.type:null,Gt=x(w.stencilBuffer,_t),Xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(w),Gt,w.width,w.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(w),Gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,L)}else{let Ct=w.textures;for(let _t=0;_t<Ct.length;_t++){let Gt=Ct[_t],Xt=r.convert(Gt.format,Gt.colorSpace),Mt=r.convert(Gt.type),St=b(Gt.internalFormat,Xt,Mt,Gt.normalized,Gt.colorSpace);Pt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot(w),St,w.width,w.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot(w),St,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,St,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(L,w,at){let Ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=n.get(w.depthTexture);_t.__renderTarget=w;let Gt=Ct?w.depthTexture.image[0]:w.depthTexture.image;(!_t.__webglTexture||Gt.width!==w.width||Gt.height!==w.height)&&(Gt.width=w.width,Gt.height=w.height,w.depthTexture.needsUpdate=!0),Ct?C(w.depthTexture,0):H(w.depthTexture,0);let Xt=_t.__webglTexture,Mt=Ot(w),St=Ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Vt=w.depthTexture.format===ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===$i)Pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,St,Xt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,St,Xt,0);else if(w.depthTexture.format===ss)Pt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Vt,St,Xt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,Vt,St,Xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(L){let w=n.get(L),at=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let Ct=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Ct){let _t=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Ct.removeEventListener("dispose",_t)};Ct.addEventListener("dispose",_t),w.__depthDisposeCallback=_t}w.__boundDepthTexture=Ct}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(at)for(let Ct=0;Ct<6;Ct++)st(w.__webglFramebuffer[Ct],L,Ct);else L.texture.mipmaps.length>0?st(w.__webglFramebuffer[0],L,0):st(w.__webglFramebuffer,L,0);else if(at){w.__webglDepthbuffer=[];for(let Ct=0;Ct<6;Ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Ct]),w.__webglDepthbuffer[Ct]===void 0)w.__webglDepthbuffer[Ct]=i.createRenderbuffer(),it(w.__webglDepthbuffer[Ct],L,!1);else{let _t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=w.__webglDepthbuffer[Ct];i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),it(w.__webglDepthbuffer,L,!1);else{let _t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,w,at){let Ct=n.get(L);w!==void 0&&F(Ct.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&gt(L)}function Rt(L){let w=L.texture,at=n.get(L),Ct=n.get(w);L.addEventListener("dispose",X),I(L);let _t=L.textures,Gt=L.isWebGLCubeRenderTarget===!0,Xt=_t.length>1;if(Xt||(Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture()),Ct.__version=w.version,a.memory.textures++),Gt){at.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(w.mipmaps.length>0){at.__webglFramebuffer[Mt]=[];for(let St=0;St<w.mipmaps.length;St++)at.__webglFramebuffer[Mt][St]=i.createFramebuffer()}else at.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){at.__webglFramebuffer=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)at.__webglFramebuffer[Mt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let Mt=0,St=_t.length;Mt<St;Mt++){let Vt=n.get(_t[Mt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Pt(L)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Mt=0;Mt<_t.length;Mt++){let St=_t[Mt];at.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[Mt]);let Vt=r.convert(St.format,St.colorSpace),se=r.convert(St.type),Y=b(St.internalFormat,Vt,se,St.normalized,St.colorSpace,L.isXRRenderTarget===!0),yt=Ot(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Y,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,at.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),it(at.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(i.TEXTURE_CUBE_MAP,Ct.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,w);for(let Mt=0;Mt<6;Mt++)if(w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)F(at.__webglFramebuffer[Mt][St],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,St);else F(at.__webglFramebuffer[Mt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);A(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Xt){for(let Mt=0,St=_t.length;Mt<St;Mt++){let Vt=_t[Mt],se=n.get(Vt),Y=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Y=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,se.__webglTexture),Tt(Y,Vt),F(at.__webglFramebuffer,L,Vt,i.COLOR_ATTACHMENT0+Mt,Y,0),A(Vt)&&S(Y)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Ct.__webglTexture),Tt(Mt,w),w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)F(at.__webglFramebuffer[St],L,w,i.COLOR_ATTACHMENT0,Mt,St);else F(at.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Mt,0);A(w)?S(Mt):w.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&gt(L)}function V(L){let w=L.textures;for(let at=0,Ct=w.length;at<Ct;at++){let _t=w[at];if(A(_t)&&_t.mipmapsAutoUpdate===!0){let Gt=P(L),Xt=n.get(_t).__webglTexture;e.bindTexture(Gt,Xt),S(Gt),e.unbindTexture()}}}let oe=[];function Yt(L){if(L.samples>0){if(Pt(L)===!1){let w=L.textures,at=L.width,Ct=L.height,_t=i.COLOR_BUFFER_BIT,Gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(L),Mt=w.length>1;if(Mt)for(let Vt=0;Vt<w.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let Vt=0;Vt<w.length;Vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_t|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_t|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Vt]);let se=n.get(w[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,at,Ct,0,0,at,Ct,_t,i.NEAREST),l===!0&&(oe.length=0,oe.push(i.COLOR_ATTACHMENT0+Vt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&oe.push(Gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Vt=0;Vt<w.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[Vt]);let se=n.get(w[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ot(L){return Math.min(s.maxSamples,L.samples)}function Pt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Lt(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Bt(L,w){let at=L.colorSpace,Ct=L.format,_t=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==Fa&&at!==di&&(Le.getTransfer(at)===Ke?(Ct!==bi||_t!==ri)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",at)),w}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=rt,this.getTextureUnits=xt,this.setTextureUnits=mt,this.setTexture2D=H,this.setTexture2DArray=R,this.setTexture3D=N,this.setTextureCube=C,this.rebindTextures=pt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=F,this.useMultisampledRTT=Pt,this.dispose=tt}function UM(i,t){function e(n,s=di){let r,a=Le.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return i.BYTE;if(n===zu)return i.SHORT;if(n===ra)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Gu)return i.ALPHA;if(n===Vu)return i.RGB;if(n===bi)return i.RGBA;if(n===$i)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===gc)return i.RED;if(n===xc)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===Mo||n===_o||n===So||n===bo)if(a===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===_c||n===Sc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Eo||n===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ec||n===wc)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ac)return r.COMPRESSED_R11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===kc||n===Gc||n===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vc)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Kc||n===wo||n===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function zM(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,ju(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,A,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,S)):m.isMeshMatcapMaterial?(r(d,m),g(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,v,A):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===En&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===En&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),A=v.envMap,S=v.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Im),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,A){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=A*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,t,e,n){let s={},r={};function a(v,A){let S=A.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,A){let S=s[v.id];S===void 0&&(g(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",d));let P=A.program;n.updateUBOMapping(v,P);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let A=i.createBuffer(),S=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],S=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,x=S.length;b<x;b++){let y=S[b];if(Array.isArray(y))for(let I=0,M=y.length;I<M;I++)h(y[I],b,I,P);else h(y,b,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,A,S,P){if(p(v,A,S,P)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){let M=x[I],O=_(M,!0);u(M,v.__data,y),y+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,A,S){typeof v=="number"||typeof v=="boolean"?A[S]=v:v.isMatrix3?(A[S]=v.elements[0],A[S+1]=v.elements[1],A[S+2]=v.elements[2],A[S+3]=0,A[S+4]=v.elements[3],A[S+5]=v.elements[4],A[S+6]=v.elements[5],A[S+7]=0,A[S+8]=v.elements[6],A[S+9]=v.elements[7],A[S+10]=v.elements[8],A[S+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-S),S):v.toArray(A,S)}function p(v,A,S,P){let b=v.value,x=A+"_"+S;if(Array.isArray(b)){P[x]===void 0&&(P[x]=[]);let y=P[x],I=!1;for(let M=0;M<b.length;M++)f(b[M],y,M)===!0&&(I=!0);return I}return f(b,P,x)}function f(v,A,S){if(A[S]===void 0)return typeof v=="number"||typeof v=="boolean"?A[S]=v:ArrayBuffer.isView(v)?A[S]=v.slice():A[S]=v.clone(),!0;{let P=A[S];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return A[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function g(v){let A=v.uniforms,S=0,P=16;for(let x=0,y=A.length;x<y;x++){let I=Array.isArray(A[x])?A[x]:[A[x]];for(let M=0,O=I.length;M<O;M++){let X=I[M],k=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(A[x])||Array.isArray(X.value),tt=S;for(let K=0,B=k.length;K<B;K++){let q=k[K],rt=_(q,Z),xt=S%P,mt=xt%rt.boundary,lt=xt+mt;S+=mt,lt!==0&&P-lt<rt.storage&&(S+=P-lt),K===0&&(tt=S),S+=rt.storage}let G=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new G((S-tt)/Float32Array.BYTES_PER_ELEMENT),X.__offset=tt}}let b=S%P;return b>0&&(S+=P-b),v.__size=S,v.__cache={},this}function _(v,A){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(v){let A=v.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function GM(){return rs===null&&(rs=new jr(kM,16,16,Xs,fi),rs.name="DFG_LUT",rs.minFilter=Zn,rs.magFilter=Zn,rs.wrapS=xi,rs.wrapT=xi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,yx,vx,Mx,_x,Sx,bx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Kx,Jx,Qx,jx,Zx,$x,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,My,_y,Sy,by,Ey,wy,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,Hy,ky,Gy,Vy,Wy,Xy,qy,Yy,Ky,Jy,Qy,jy,Zy,$y,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,Mv,_v,Sv,bv,Ev,wv,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Re,Co,eh,Uv,nm,Fv,hf,Qt,as,$c,Bv,Sm,im,Wv,Xv,bm,Em,qv,Yv,Kv,oa,r1,wm,Tm,Am,Rm,Cm,Pm,sm,rm,am,om,lm,uf,ff,df,lf,aa,K1,J1,um,$1,th,rM,oM,cM,uM,dM,gM,mf,gf,EM,RM,CM,PM,IM,Mm,Ao,cf,FM,OM,xf,yf,BM,Im,kM,rs,ih,os=Qn(()=>{of();of();nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yx=`#ifdef USE_ANISOTROPY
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,$x=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,my=`#if defined( USE_MORPHCOLORS )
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
#endif`,gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ey=`#ifdef USE_NORMALMAP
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
#endif`,wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ny=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform float backgroundBlurriness;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,cv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,pv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,yv=`#define LAMBERT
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
}`,vv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define TOON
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
}`,Rv=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Dv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ax,alphatest_pars_fragment:ox,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:fx,beginnormal_vertex:dx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:xx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:Mx,color_fragment:_x,color_pars_fragment:Sx,color_pars_vertex:bx,color_vertex:Ex,common:wx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Rx,emissivemap_fragment:Cx,emissivemap_pars_fragment:Px,colorspace_fragment:Ix,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Ux,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Yx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:zx,fog_fragment:Hx,fog_pars_fragment:kx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:Xx,lights_pars_begin:qx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Qx,lights_phong_pars_fragment:jx,lights_physical_fragment:Zx,lights_physical_pars_fragment:$x,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,lightprobes_pars_fragment:iy,logdepthbuf_fragment:sy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:oy,map_fragment:ly,map_pars_fragment:cy,map_particle_fragment:hy,map_particle_pars_fragment:uy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:dy,morphinstance_vertex:py,morphcolor_vertex:my,morphnormal_vertex:gy,morphtarget_pars_vertex:xy,morphtarget_vertex:yy,normal_fragment_begin:vy,normal_fragment_maps:My,normal_pars_fragment:_y,normal_pars_vertex:Sy,normal_vertex:by,normalmap_pars_fragment:Ey,clearcoat_normal_fragment_begin:wy,clearcoat_normal_fragment_maps:Ty,clearcoat_pars_fragment:Ay,iridescence_pars_fragment:Ry,opaque_fragment:Cy,packing:Py,premultiplied_alpha_fragment:Iy,project_vertex:Ly,dithering_fragment:Dy,dithering_pars_fragment:Ny,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:By,shadowmap_vertex:zy,shadowmask_pars_fragment:Hy,skinbase_vertex:ky,skinning_pars_vertex:Gy,skinning_vertex:Vy,skinnormal_vertex:Wy,specularmap_fragment:Xy,specularmap_pars_fragment:qy,tonemapping_fragment:Yy,tonemapping_pars_fragment:Ky,transmission_fragment:Jy,transmission_pars_fragment:Qy,uv_pars_fragment:jy,uv_pars_vertex:Zy,uv_vertex:$y,worldpos_vertex:tv,background_vert:ev,background_frag:nv,backgroundCube_vert:iv,backgroundCube_frag:sv,cube_vert:rv,cube_frag:av,depth_vert:ov,depth_frag:lv,distance_vert:cv,distance_frag:hv,equirect_vert:uv,equirect_frag:fv,linedashed_vert:dv,linedashed_frag:pv,meshbasic_vert:mv,meshbasic_frag:gv,meshlambert_vert:xv,meshlambert_frag:yv,meshmatcap_vert:vv,meshmatcap_frag:Mv,meshnormal_vert:_v,meshnormal_frag:Sv,meshphong_vert:bv,meshphong_frag:Ev,meshphysical_vert:wv,meshphysical_frag:Tv,meshtoon_vert:Av,meshtoon_frag:Rv,points_vert:Cv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Lv,sprite_vert:Dv,sprite_frag:Nv},Co=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:dr});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===mr&&(e.minFilter=Zn),new na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},eh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new na(1,10,null),this._boxMesh=new Kt(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Es||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Uv=256,nm=256,Fv=512,hf=class{constructor(t){this._cubeMapGenerator=new eh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qc(6/r),16),Uv),o=Math.min(2*a,nm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nh(a,!1,!1),n.texture.minFilter=Zn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ov());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Es||t.mapping===Ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qc(s),nm),Fv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Qt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},as={basic:{uniforms:qn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:qn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:qn([Qt.common,Qt.specularmap,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,Qt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:qn([Qt.common,Qt.envmap,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.roughnessmap,Qt.metalnessmap,Qt.fog,Qt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:qn([Qt.common,Qt.aomap,Qt.lightmap,Qt.emissivemap,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.gradientmap,Qt.fog,Qt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:qn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,Qt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:qn([Qt.points,Qt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:qn([Qt.common,Qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:qn([Qt.common,Qt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:qn([Qt.common,Qt.bumpmap,Qt.normalmap,Qt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:qn([Qt.sprite,Qt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:qn([Qt.common,Qt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:qn([Qt.lights,Qt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};as.physical={uniforms:qn([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};$c={r:0,b:0,g:0},Bv=new Me,Sm=new Se;Sm.set(-1,0,0,0,1,0,0,0,1);im=256,Wv=3,Xv=20,bm=256,Em=16,qv=3,Yv=new J,Kv=new ie,oa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Kv));let d=new na(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(im,Qc(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===Ws?this._setSize(t.image.length===0?im:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nh(t,!1,!1),n=Math.log2(t)-Wv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=Qv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Em);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};r1={[Pu]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Lu]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[Nu]:"AGX_TONE_MAPPING",[Uu]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};wm=new $n,Tm=new bs(1,1),Am=new Ka(1),Rm=new Ha,Cm=new Gl,Pm=new Ya,sm=[],rm=[],am=new Float32Array(16),om=new Float32Array(9),lm=new Float32Array(4);uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T1(e.type)}},ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q1(e.type)}},df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};K1=37297,J1=0;um=new Se;$1={[Pu]:"Linear",[Iu]:"Reinhard",[Lu]:"Cineon",[xo]:"ACESFilmic",[Nu]:"AgX",[Uu]:"Neutral",[Du]:"Custom"};th=new J;rM=/^[ \t]*#include +<([\w\d./]+)>/gm;oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cM={[fr]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};uM={[Ws]:"ENVMAP_MODE_REFRACTION"};dM={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Pp]:"ENVMAP_BLENDING_ADD"};gM=0,mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gf(t),e.set(t,n)),n}},gf=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};EM=0;RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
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
}`,PM=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],IM=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Mm=new Me,Ao=new J,cf=new J;FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:FM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,_=typeof XRWebGLBinding<"u",d=new xf,m={},v=e.getContextAttributes(),A=null,S=null,P=[],b=[],x=new Ut,y=null,I=null,M=new zn;M.viewport=new Oe;let O=new zn;O.viewport=new Oe;let X=[M,O],k=new cc,Z=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let H=P[E];return H===void 0&&(H=new Jr,P[E]=H),H.getTargetRaySpace()},this.getControllerGrip=function(E){let H=P[E];return H===void 0&&(H=new Jr,P[E]=H),H.getGripSpace()},this.getHand=function(E){let H=P[E];return H===void 0&&(H=new Jr,P[E]=H),H.getHandSpace()};function G(E){let H=b.indexOf(E.inputSource);if(H===-1)return;let R=P[H];R!==void 0&&(R.update(E.inputSource,E.frame,c||a),R.dispatchEvent({type:E.type,data:E.inputSource}))}function K(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",B);for(let E=0;E<P.length;E++){let H=b[E];H!==null&&(b[E]=null,P[E].disconnect(H))}Z=null,tt=null,d.reset();for(let E in m)delete m[E];if(t.setRenderTarget(A),f=null,p=null,u=null,s=null,S=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),I!==null){let E=I.camera;E.fov=I.fov,E.zoom=I.zoom,E.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){r=E,n.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){o=E,n.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(E){c=E},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",K),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let R=null,N=null,C=null;v.depth&&(C=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,R=v.stencil?ss:$i,N=v.stencil?gr:Xi);let U={colorFormat:e.RGBA8,depthFormat:C,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(U),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new ti(p.textureWidth,p.textureHeight,{format:bi,type:ri,depthTexture:new bs(p.textureWidth,p.textureHeight,N,void 0,void 0,void 0,void 0,void 0,void 0,R),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let R={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,R),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ti(f.framebufferWidth,f.framebufferHeight,{format:bi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function B(E){for(let H=0;H<E.removed.length;H++){let R=E.removed[H],N=b.indexOf(R);N>=0&&(b[N]=null,P[N].disconnect(R))}for(let H=0;H<E.added.length;H++){let R=E.added[H],N=b.indexOf(R);if(N===-1){for(let U=0;U<P.length;U++)if(U>=b.length){b.push(R),N=U;break}else if(b[U]===null){b[U]=R,N=U;break}if(N===-1)break}let C=P[N];C&&C.connect(R)}}function q(E,H){H===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(H.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let H=E.near,R=E.far;d.texture!==null&&(d.depthNear>0&&(H=d.depthNear),d.depthFar>0&&(R=d.depthFar)),k.near=O.near=M.near=H,k.far=O.far=M.far=R,(Z!==k.near||tt!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Z=k.near,tt=k.far),k.layers.mask=E.layers.mask|6,M.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let N=E.parent,C=k.cameras;q(k,N);for(let U=0;U<C.length;U++)q(C[U],N);k.projectionMatrix.copy(M.projectionMatrix),k.projectionMatrixInverse.copy(M.projectionMatrixInverse),I===null&&E.isPerspectiveCamera&&(I={camera:E,fov:E.fov,zoom:E.zoom}),rt(E,k,N)};function rt(E,H,R){R===null?E.matrix.copy(H.matrixWorld):(E.matrix.copy(R.matrixWorld),E.matrix.invert(),E.matrix.multiply(H.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(H.projectionMatrix),E.projectionMatrixInverse.copy(H.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=zl*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(E){l=E,p!==null&&(p.fixedFoveation=E),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=E)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(k)},this.getCameraTexture=function(E){return m[E]};let xt=null;function mt(E,H){if(h=H.getViewerPose(c||a),g=H,h!==null){let R=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let N=!1;R.length!==k.cameras.length&&(k.cameras.length=0,N=!0);for(let ut=0;ut<R.length;ut++){let Tt=R[ut],zt=null;if(f!==null)zt=f.getViewport(Tt);else{let bt=u.getViewSubImage(p,Tt);zt=bt.viewport,ut===0&&(t.setRenderTargetTextures(S,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(S))}let nt=X[ut];nt===void 0&&(nt=new zn,nt.layers.enable(ut),nt.viewport=new Oe,X[ut]=nt),nt.matrix.fromArray(Tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(zt.x,zt.y,zt.width,zt.height),ut===0&&(k.matrix.copy(nt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),N===!0&&k.cameras.push(nt)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ut=u.getDepthInformation(R[0]);ut&&ut.isValid&&ut.texture&&d.init(ut,s.renderState)}if(C&&C.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let ut=0;ut<R.length;ut++){let Tt=R[ut].camera;if(Tt){let zt=m[Tt];zt||(zt=new Ja,m[Tt]=zt);let nt=u.getCameraImage(Tt);zt.sourceTexture=nt}}}}for(let R=0;R<P.length;R++){let N=b[R],C=P[R];N!==null&&C!==void 0&&C.update(N,H,c||a)}xt&&xt(E,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),g=null}let lt=new _m;lt.setAnimationLoop(mt),this.setAnimationLoop=function(E){xt=E},this.dispose=function(){}}},BM=new Me,Im=new Se;Im.set(-1,0,0,0,1,0,0,0,1);kM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;ih=class{constructor(t={}){let{canvas:e=kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,d=new Set([vc,yc,xc]),m=new Set([ri,Xi,ra,gr,pc,mc]),v=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,b=null,x=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,O=!1,X=null,k=null,Z=null,tt=null;this._outputColorSpace=xn;let G=0,K=0,B=null,q=-1,rt=null,xt=new Oe,mt=new Oe,lt=null,E=new ie(0),H=0,R=e.width,N=e.height,C=1,U=null,ot=null,ut=new Oe(0,0,R,N),Tt=new Oe(0,0,R,N),zt=!1,nt=new Os,bt=new Wl,D=!1,et=!1,F=new Me,it=new J,st=new Oe,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Rt(){return B===null?C:1}let V=n;function oe(T,$){return e.getContext(T,$)}let Yt,Ot,Pt,Lt,Bt,Wt,L,w,at,Ct,_t,Gt,Xt,Mt,St,Vt,se,Y,yt,Dt,Ft,W,Q;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",At,!1),V===null){let $="webgl2";if(V=oe($,T),V===null)throw oe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(T){throw e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ve("WebGLRenderer: "+T.message),T}function ft(){Yt=new $v(V),Yt.init(),Ft=new UM(V,Yt),Ot=new Gv(V,Yt,t,Ft),Pt=new DM(V,Yt),Ot.reversedDepthBuffer&&p&&Pt.buffers.depth.setReversed(!0),k=V.createFramebuffer(),Z=V.createFramebuffer(),tt=V.createFramebuffer(),Lt=new n1(V),Bt=new vM,Wt=new NM(V,Yt,Pt,Bt,Ot,Ft,Lt),L=new Zv(M),w=new ex(V),W=new Hv(V,w),at=new t1(V,w,Lt,W),Ct=new s1(V,at,w,W,Lt),Y=new i1(V,Ot,Wt),St=new Vv(Bt),_t=new yM(M,L,Yt,Ot,W,St),Gt=new zM(M,Bt),Xt=new _M,Mt=new AM(Yt),se=new zv(M,L,Pt,Ct,g,l),Vt=new LM(M,Ct,Ot),Q=new HM(V,Lt,Ot,Pt),yt=new kv(V,Yt,Lt),Dt=new e1(V,Yt,Lt),Lt.programs=_t.programs,M.capabilities=Ot,M.extensions=Yt,M.properties=Bt,M.renderLists=Xt,M.shadowMap=Vt,M.state=Pt,M.info=Lt}_!==ri&&(I=new a1(_,e.width,e.height,o,s,r));let j=new yf(M,V);this.xr=j,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=Yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(T){T===void 0||T===C||(C=T,this.setSize(R,N,!1))},this.getSize=function(T){return T.set(R,N)},this.setSize=function(T,$,dt=!0){if(j.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}R=T,N=$,e.width=Math.floor(T*C),e.height=Math.floor($*C),dt===!0&&(e.style.width=T+"px",e.style.height=$+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(R*C,N*C).floor()},this.setDrawingBufferSize=function(T,$,dt){R=T,N=$,C=dt,e.width=Math.floor(T*dt),e.height=Math.floor($*dt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,$)},this.setEffects=function(T){if(_===ri){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let $=0;$<T.length;$++)if(T[$].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xt)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,$,dt,ct){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,$,dt,ct),Pt.viewport(xt.copy(ut).multiplyScalar(Rt()).round())},this.getScissor=function(T){return T.copy(Tt)},this.setScissor=function(T,$,dt,ct){T.isVector4?Tt.set(T.x,T.y,T.z,T.w):Tt.set(T,$,dt,ct),Pt.scissor(mt.copy(Tt).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){Pt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){U=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(T=!0,$=!0,dt=!0){let ct=0;if(T){let ht=!1;if(B!==null){let Ht=B.texture.format;ht=d.has(Ht)}if(ht){let Ht=B.texture.type,$t=m.has(Ht),kt=se.getClearColor(),Jt=se.getClearAlpha(),de=kt.r,ye=kt.g,Pe=kt.b;$t?(v[0]=de,v[1]=ye,v[2]=Pe,v[3]=Jt,V.clearBufferuiv(V.COLOR,0,v)):(A[0]=de,A[1]=ye,A[2]=Pe,A[3]=Jt,V.clearBufferiv(V.COLOR,0,A))}else ct|=V.COLOR_BUFFER_BIT}$&&(ct|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ct|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&V.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),X=T},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",At,!1),I!==null&&I.dispose(),se.dispose(),Xt.dispose(),Mt.dispose(),Wt.dispose(),Bt.dispose(),L.dispose(),Ct.dispose(),at.dispose(),W.dispose(),Q.dispose(),_t.dispose(),j.dispose(),j.removeEventListener("sessionstart",Je),j.removeEventListener("sessionend",be),_e.stop()};function vt(T){T.preventDefault(),za("WebGLRenderer: Context Lost."),O=!0}function Et(){za("WebGLRenderer: Context Restored."),O=!1;let T=Lt.autoReset,$=Vt.enabled,dt=Vt.autoUpdate,ct=Vt.needsUpdate,ht=Vt.type;ft(),Lt.autoReset=T,Vt.enabled=$,Vt.autoUpdate=dt,Vt.needsUpdate=ct,Vt.type=ht}function At(T){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let $=T.target;$.removeEventListener("dispose",ne),Zt($)}function Zt(T){fe(T),Bt.remove(T)}function fe(T){let $=Bt.get(T).programs;$!==void 0&&($.forEach(function(dt){_t.releaseProgram(dt)}),(T.isShaderMaterial||T.isNodeMaterial)&&_t.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,dt,ct,ht,Ht){$===null&&($=gt);let $t=ht.isMesh&&ht.matrixWorld.determinantAffine()<0,kt=gs(T,$,dt,ct,ht);Pt.setMaterial(ct,$t);let Jt=dt.index,de=1;if(ct.wireframe===!0){if(Jt=at.getWireframeAttribute(dt),Jt===void 0)return;de=2}let ye=dt.drawRange,Pe=dt.attributes.position,ce=ye.start*de,we=(ye.start+ye.count)*de;Ht!==null&&(ce=Math.max(ce,Ht.start*de),we=Math.min(we,(Ht.start+Ht.count)*de)),Jt!==null?(ce=Math.max(ce,0),we=Math.min(we,Jt.count)):Pe!=null&&(ce=Math.max(ce,0),we=Math.min(we,Pe.count));let Ze=we-ce;if(Ze<0||Ze===1/0)return;W.setup(ht,ct,kt,dt,Jt);let We,Ye=yt;if(Jt!==null&&(We=w.get(Jt),Ye=Dt,Ye.setIndex(We)),ht.isMesh)ct.wireframe===!0?(Pt.setLineWidth(ct.wireframeLinewidth*Rt()),Ye.setMode(V.LINES)):Ye.setMode(V.TRIANGLES);else if(ht.isLine){let _n=ct.linewidth;_n===void 0&&(_n=1),Pt.setLineWidth(_n*Rt()),ht.isLineSegments?Ye.setMode(V.LINES):ht.isLineLoop?Ye.setMode(V.LINE_LOOP):Ye.setMode(V.LINE_STRIP)}else ht.isPoints?Ye.setMode(V.POINTS):ht.isSprite&&Ye.setMode(V.TRIANGLES);if(ht.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ht._multiDrawStarts,ht._multiDrawCounts,ht._multiDrawCount);else{let _n=ht._multiDrawStarts,re=ht._multiDrawCounts,Dn=ht._multiDrawCount,Xe=Jt?w.get(Jt).bytesPerElement:1,Zs=Bt.get(ct).currentProgram.getUniforms();for(let Gn=0;Gn<Dn;Gn++)Zs.setValue(V,"_gl_DrawID",Gn),Ye.render(_n[Gn]/Xe,re[Gn])}else if(ht.isInstancedMesh)Ye.renderInstances(ce,Ze,ht.count);else if(dt.isInstancedBufferGeometry){let _n=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,re=Math.min(dt.instanceCount,_n);Ye.renderInstances(ce,Ze,re)}else Ye.render(ce,Ze)};function Ee(T,$,dt,ct){X!==null&&T.isNodeMaterial&&X.setObject(ct,T),D===!0&&St.setState(T,dt,!1),T.transparent===!0&&T.side===Ie&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,Mn(T,$,ct),T.side=Vs,T.needsUpdate=!0,Mn(T,$,ct),T.side=Ie):Mn(T,$,ct)}this.compile=function(T,$,dt=null){dt===null&&(dt=T),X!==null&&X.renderStart(T,$,dt),b=Mt.get(dt),b.init($),y.push(b),dt.traverseVisible(function(ht){ht.isLight&&ht.layers.test($.layers)&&(b.pushLight(ht),ht.castShadow&&b.pushShadow(ht))}),T!==dt&&T.traverseVisible(function(ht){ht.isLight&&ht.layers.test($.layers)&&(b.pushLight(ht),ht.castShadow&&b.pushShadow(ht))}),b.setupLights(),X!==null&&X.updateLights(b.state.lightsArray),et=this.localClippingEnabled,D=St.init(this.clippingPlanes,et),D===!0&&St.setGlobalState(this.clippingPlanes,$),X!==null&&Vt.render(b.state.shadowsArray,dt,$);let ct=new Set;return T.traverse(function(ht){if(!(ht.isMesh||ht.isPoints||ht.isLine||ht.isSprite))return;let Ht=ht.material;if(Ht)if(Array.isArray(Ht))for(let $t=0;$t<Ht.length;$t++){let kt=Ht[$t];Ee(kt,dt,$,ht),ct.add(kt)}else Ee(Ht,dt,$,ht),ct.add(Ht)}),b=y.pop(),X!==null&&X.renderEnd(),ct},this.compileAsync=function(T,$,dt=null){let ct=this.compile(T,$,dt);return new Promise(ht=>{function Ht(){if(ct.forEach(function($t){let Jt=Bt.get($t).currentProgram;(Jt===void 0||Jt.isReady())&&ct.delete($t)}),ct.size===0){ht(T);return}setTimeout(Ht,10)}Yt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let ze=null;function nn(T){ze&&ze(T)}function Je(){_e.stop()}function be(){_e.start()}let _e=new _m;_e.setAnimationLoop(nn),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(T){ze=T,j.setAnimationLoop(T),T===null?_e.stop():_e.start()},j.addEventListener("sessionstart",Je),j.addEventListener("sessionend",be),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(T,$);let dt=j.enabled===!0&&j.isPresenting===!0,ct=I!==null&&(B===null||dt)&&I.begin(M,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera($),$=j.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,$,B),b=Mt.get(T,y.length),b.init($),b.state.textureUnits=Wt.getTextureUnits(),y.push(b),F.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?bt.setFromArrayCamera($):nt.setFromProjectionMatrix(F,yi,$.reversedDepth),et=this.localClippingEnabled,D=St.init(this.clippingPlanes,et),P=Xt.get(T,x.length),P.init(),x.push(P),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let $t=M.xr.getDepthSensingMesh();$t!==null&&Ce($t,$,-1/0,M.sortObjects)}Ce(T,$,0,M.sortObjects),P.finish(),X!==null&&X.updateLights(b.state.lightsArray),M.sortObjects===!0&&P.sort(U,ot),pt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,pt&&se.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),D===!0&&St.beginShadows();let ht=b.state.shadowsArray;if(Vt.render(ht,T,$),D===!0&&St.endShadows(),(ct&&I.hasRenderPass())===!1){let $t=P.opaque,kt=P.transmissive;if(b.setupLights(),$.isArrayCamera){let Jt=$.cameras;if(kt.length>0)for(let de=0,ye=Jt.length;de<ye;de++){let Pe=Jt[de];je($t,kt,T,Pe)}pt&&se.render(T);for(let de=0,ye=Jt.length;de<ye;de++){let Pe=Jt[de];sn(P,T,Pe,Pe.viewport)}}else kt.length>0&&je($t,kt,T,$),pt&&se.render(T),sn(P,T,$)}B!==null&&K===0&&(Wt.updateMultisampleRenderTarget(B),Wt.updateRenderTargetMipmap(B)),ct&&I.end(M),T.isScene===!0&&T.onAfterRender(M,T,$),W.resetDefaultState(),q=-1,rt=null,y.pop(),y.length>0?(b=y[y.length-1],Wt.setTextureUnits(b.state.textureUnits),D===!0&&St.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,X!==null&&X.renderEnd()};function Ce(T,$,dt,ct){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)dt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let $t=$.isArrayCamera?bt:nt;if(!T.frustumCulled||T.intersectsFrustum($t)){ct&&st.setFromMatrixPosition(T.matrixWorld).applyMatrix4(F);let kt=Ct.update(T),Jt=T.material;Jt.visible&&P.push(T,kt,Jt,dt,st.z,null,$)}}else if(T.isMesh||T.isLine||T.isPoints){let $t=$.isArrayCamera?bt:nt;if(!T.frustumCulled||T.intersectsFrustum($t)){let kt=Ct.update(T),Jt=T.material;if(ct&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),st.copy(T.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),st.copy(kt.boundingSphere.center)),st.applyMatrix4(T.matrixWorld).applyMatrix4(F)),Array.isArray(Jt)){let de=kt.groups;for(let ye=0,Pe=de.length;ye<Pe;ye++){let ce=de[ye],we=Jt[ce.materialIndex];we&&we.visible&&P.push(T,kt,we,dt,st.z,ce,$)}}else Jt.visible&&P.push(T,kt,Jt,dt,st.z,null,$)}}}let Ht=T.children;for(let $t=0,kt=Ht.length;$t<kt;$t++)Ce(Ht[$t],$,dt,ct)}function sn(T,$,dt,ct){let{opaque:ht,transmissive:Ht,transparent:$t}=T;b.setupLightsView(dt),D===!0&&St.setGlobalState(M.clippingPlanes,dt),ct&&Pt.viewport(xt.copy(ct)),ht.length>0&&gn(ht,$,dt),Ht.length>0&&gn(Ht,$,dt),$t.length>0&&gn($t,$,dt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function je(T,$,dt,ct){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ct.id]===void 0){let ce=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ct.id]=new ti(1,1,{generateMipmaps:!0,type:ce?fi:ri,minFilter:mr,samples:Math.max(4,Ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Ht=b.state.transmissionRenderTarget[ct.id],$t=ct.viewport||xt;Ht.setSize($t.z*M.transmissionResolutionScale,$t.w*M.transmissionResolutionScale);let kt=M.getRenderTarget(),Jt=M.getActiveCubeFace(),de=M.getActiveMipmapLevel();M.setRenderTarget(Ht),M.getClearColor(E),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),pt&&se.render(dt);let ye=M.toneMapping;M.toneMapping=is;let Pe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),b.setupLightsView(ct),D===!0&&St.setGlobalState(M.clippingPlanes,ct),gn(T,dt,ct),Wt.updateMultisampleRenderTarget(Ht),Wt.updateRenderTargetMipmap(Ht),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let we=0,Ze=$.length;we<Ze;we++){let We=$[we],{object:Ye,geometry:_n,material:re,group:Dn}=We;if(re.side===Ie&&Ye.layers.test(ct.layers)){let Xe=re.side;re.side=En,re.needsUpdate=!0,Ge(Ye,dt,ct,_n,re,Dn),re.side=Xe,re.needsUpdate=!0,ce=!0}}ce===!0&&(Wt.updateMultisampleRenderTarget(Ht),Wt.updateRenderTargetMipmap(Ht))}M.setRenderTarget(kt,Jt,de),M.setClearColor(E,H),Pe!==void 0&&(ct.viewport=Pe),M.toneMapping=ye}function gn(T,$,dt){let ct=$.isScene===!0?$.overrideMaterial:null;for(let ht=0,Ht=T.length;ht<Ht;ht++){let $t=T[ht],{object:kt,geometry:Jt,group:de}=$t,ye=$t.material;ye.allowOverride===!0&&ct!==null&&(ye=ct),kt.layers.test(dt.layers)&&Ge(kt,$,dt,Jt,ye,de)}}function Ge(T,$,dt,ct,ht,Ht){X!==null&&ht.isNodeMaterial&&X.setObject(T,ht),T.onBeforeRender(M,$,dt,ct,ht,Ht),T.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ht.onBeforeRender(M,$,dt,ct,T,Ht),ht.transparent===!0&&ht.side===Ie&&ht.forceSinglePass===!1?(ht.side=En,ht.needsUpdate=!0,M.renderBufferDirect(dt,$,ct,ht,T,Ht),ht.side=Vs,ht.needsUpdate=!0,M.renderBufferDirect(dt,$,ct,ht,T,Ht),ht.side=Ie):M.renderBufferDirect(dt,$,ct,ht,T,Ht),T.onAfterRender(M,$,dt,ct,ht,Ht)}function vn(T){let $=0;for(let dt of T)dt.texture!==null&&$++;return $}function Mn(T,$,dt){$.isScene!==!0&&($=gt);let ct=Bt.get(T),ht=b.state.lights,Ht=b.state.shadowsArray,$t=ht.state.version,kt=_t.getParameters(T,ht.state,Ht,$,dt,b.state.lightProbeGridArray),Jt=_t.getProgramCacheKey(kt),de=ct.programs;ct.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?$.environment:null,ct.fog=$.fog;let ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ct.envMap=L.get(T.envMap||ct.environment,ye),ct.envMapRotation=ct.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,de===void 0&&(T.addEventListener("dispose",ne),de=new Map,ct.programs=de,ct.programVariants=new Map);let Pe=de.get(Jt);if(Pe!==void 0){if(ct.currentProgram===Pe&&ct.lightsStateVersion===$t)return Jn(T,kt),Pe}else kt.uniforms=_t.getUniforms(T),X!==null&&T.isNodeMaterial&&X.build(T,dt,kt),T.onBeforeCompile(kt,M),Pe=_t.acquireProgram(kt,Jt),de.set(Jt,Pe),ct.uniforms=kt.uniforms;let ce=ct.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ce.clippingPlanes=St.uniform),Jn(T,kt),ct.needsLights=Ki(T),ct.lightsStateVersion=$t,ct.needsLights&&(ce.ambientLightColor.value=ht.state.ambient,ce.sunLights.value=ht.state.sun,ce.sunLightShadows.value=ht.state.sunShadow,ce.directionalLights.value=ht.state.directional,ce.directionalLightShadows.value=ht.state.directionalShadow,ce.spotLights.value=ht.state.spot,ce.spotLightShadows.value=ht.state.spotShadow,ce.rectAreaLights.value=ht.state.rectArea,ce.ltc_1.value=ht.state.rectAreaLTC1,ce.ltc_2.value=ht.state.rectAreaLTC2,ce.pointLights.value=ht.state.point,ce.pointLightShadows.value=ht.state.pointShadow,ce.hemisphereLights.value=ht.state.hemi,ce.sunShadowMatrix.value=ht.state.sunShadowMatrix,ce.sunShadowCascade.value=ht.state.sunShadowCascade,ce.directionalShadowMatrix.value=ht.state.directionalShadowMatrix,ce.spotLightMatrix.value=ht.state.spotLightMatrix,ce.spotLightMap.value=ht.state.spotLightMap,ce.pointShadowMatrix.value=ht.state.pointShadowMatrix),ct.numLightProbeGrids=vn(b.state.lightProbeGridArray),ct.currentProgram=Pe,ct.uniformsList=null,Pe}function fn(T,$,dt,ct,ht){let Ht=Bt.get(T),$t=Ht.currentProgram.id+","+ct+","+ht,kt=Ht.programVariants.get($t);return kt===void 0?(kt=Mn(T,$,dt),Ht.programVariants.set($t,kt)):(Ht.currentProgram=kt,Ht.uniformsList=null,Ht.outputColorSpace=ct,Ht.toneMapping=ht),kt}function ii(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=aa.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Jn(T,$){let dt=Bt.get(T);dt.outputColorSpace=$.outputColorSpace,dt.batching=$.batching,dt.batchingColor=$.batchingColor,dt.instancing=$.instancing,dt.instancingColor=$.instancingColor,dt.instancingMorph=$.instancingMorph,dt.skinning=$.skinning,dt.morphTargets=$.morphTargets,dt.morphNormals=$.morphNormals,dt.morphColors=$.morphColors,dt.morphTargetsCount=$.morphTargetsCount,dt.numClippingPlanes=$.numClippingPlanes,dt.numIntersection=$.numClipIntersection,dt.vertexAlphas=$.vertexAlphas,dt.vertexTangents=$.vertexTangents,dt.toneMapping=$.toneMapping}function gs(T,$,dt,ct,ht){$.isScene!==!0&&($=gt),Wt.resetTextureUnits();let Ht=$.fog,$t=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?$.environment:null,kt=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Le.workingColorSpace,Jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,de=L.get(ct.envMap||$t,Jt),ye=ct.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Pe=!!dt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ce=!!dt.morphAttributes.position,we=!!dt.morphAttributes.normal,Ze=!!dt.morphAttributes.color,We=is;ct.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(We=M.toneMapping);let Ye=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,_n=Ye!==void 0?Ye.length:0,re=Bt.get(ct),Dn=b.state.lights;if(D===!0&&(et===!0||T!==rt)){let rn=T===rt&&ct.id===q;St.setState(ct,T,rn)}let Xe=!1,Zs=!1;ct.version===re.__version?re.needsLights&&re.lightsStateVersion!==Dn.state.version||ht.isBatchedMesh&&re.batching===!1||!ht.isBatchedMesh&&re.batching===!0||ht.isBatchedMesh&&re.batchingColor===!0&&ht._colorsTexture===null||ht.isBatchedMesh&&re.batchingColor===!1&&ht._colorsTexture!==null||ht.isInstancedMesh&&re.instancing===!1||!ht.isInstancedMesh&&re.instancing===!0||ht.isSkinnedMesh&&re.skinning===!1||!ht.isSkinnedMesh&&re.skinning===!0||ht.isInstancedMesh&&re.instancingColor===!0&&ht.instanceColor===null||ht.isInstancedMesh&&re.instancingColor===!1&&ht.instanceColor!==null||ht.isInstancedMesh&&re.instancingMorph===!0&&ht.morphTexture===null||ht.isInstancedMesh&&re.instancingMorph===!1&&ht.morphTexture!==null||re.envMap!==de||ct.fog===!0&&re.fog!==Ht||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==St.numPlanes||re.numIntersection!==St.numIntersection)||re.vertexAlphas!==ye||re.vertexTangents!==Pe||re.morphTargets!==ce||re.morphNormals!==we||re.morphColors!==Ze||re.morphTargetsCount!==_n||re.numLightProbeGrids!==vn(b.state.lightProbeGridArray)?Xe=!0:(re.outputColorSpace!==kt||re.toneMapping!==We)&&(Zs=!0):(Xe=!0,re.__version=ct.version);let Gn=re.currentProgram;(Xe===!0||Zs===!0)&&(Gn=Zs===!0?fn(ct,$,ht,kt,We):Mn(ct,$,ht),X&&ct.isNodeMaterial&&X.onUpdateProgram(ct,Gn,re));let Qo=!1,Is=!1,$s=!1,He=Gn.getUniforms(),Nn=re.uniforms;if(Pt.useProgram(Gn.program)&&(Qo=!0,Is=!0,$s=!0),ct.id!==q&&(q=ct.id,Is=!0),Qo||rt!==T){Pt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),He.setValue(V,"projectionMatrix",T.projectionMatrix),He.setValue(V,"viewMatrix",T.matrixWorldInverse);let Sn=He.map.cameraPosition;Sn!==void 0&&Sn.setValue(V,it.setFromMatrixPosition(T.matrixWorld)),Ot.logarithmicDepthBuffer&&He.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&He.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),rt!==T&&(rt=T,Is=!0,$s=!0)}if(re.needsLights&&(Dn.state.sunShadowMap.length>0&&He.setValue(V,"sunShadowMap",Dn.state.sunShadowMap,Wt),Dn.state.directionalShadowMap.length>0&&He.setValue(V,"directionalShadowMap",Dn.state.directionalShadowMap,Wt),Dn.state.spotShadowMap.length>0&&He.setValue(V,"spotShadowMap",Dn.state.spotShadowMap,Wt),Dn.state.pointShadowMap.length>0&&He.setValue(V,"pointShadowMap",Dn.state.pointShadowMap,Wt)),ht.isSkinnedMesh){He.setOptional(V,ht,"bindMatrix"),He.setOptional(V,ht,"bindMatrixInverse");let rn=ht.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),He.setValue(V,"boneTexture",rn.boneTexture,Wt))}ht.isBatchedMesh&&(He.setOptional(V,ht,"batchingTexture"),He.setValue(V,"batchingTexture",ht._matricesTexture,Wt),He.setOptional(V,ht,"batchingIdTexture"),He.setValue(V,"batchingIdTexture",ht._indirectTexture,Wt),He.setOptional(V,ht,"batchingColorTexture"),ht._colorsTexture!==null&&He.setValue(V,"batchingColorTexture",ht._colorsTexture,Wt));let Li=dt.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&Y.update(ht,dt,Gn),(Is||re.receiveShadow!==ht.receiveShadow)&&(re.receiveShadow=ht.receiveShadow,He.setValue(V,"receiveShadow",ht.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&$.environment!==null&&(Nn.envMapIntensity.value=$.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=GM()),Is){if(He.setValue(V,"toneMappingExposure",M.toneMappingExposure),re.needsLights&&Ps(Nn,$s),Ht&&ct.fog===!0&&Gt.refreshFogUniforms(Nn,Ht),Gt.refreshMaterialUniforms(Nn,ct,C,N,b.state.transmissionRenderTarget[T.id]),re.needsLights&&re.numLightProbeGrids>0){let rn=S,Sn=0;for(let Ji of b.state.lightProbeGridArray)Ji.texture!==null&&(rn.textures[Sn]=Ji.texture,rn.min[Sn]=Ji.boundingBox.min,rn.max[Sn]=Ji.boundingBox.max,rn.resolution[Sn]=Ji.resolution,rn.intensity[Sn]=Ji.intensity,Sn++);for(let Ji in rn)rn[Ji].length=Sn;Nn.probesSH.value=rn.textures,Nn.probesMin.value=rn.min,Nn.probesMax.value=rn.max,Nn.probesResolution.value=rn.resolution,Nn.probesIntensity.value=rn.intensity}aa.upload(V,ii(re),Nn,Wt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(aa.upload(V,ii(re),Nn,Wt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&He.setValue(V,"center",ht.center),He.setValue(V,"modelViewMatrix",ht.modelViewMatrix),He.setValue(V,"normalMatrix",ht.normalMatrix),He.setValue(V,"modelMatrix",ht.matrixWorld),ct.uniformsGroups!==void 0){let rn=ct.uniformsGroups;for(let Sn=0,Ji=rn.length;Sn<Ji;Sn++){let xd=rn[Sn];Q.update(xd,Gn),Q.bind(xd,Gn)}}return Gn}function Ps(T,$){T.ambientLightColor.needsUpdate=$,T.sunLights.needsUpdate=$,T.sunLightShadows.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function Ki(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,$,dt){let ct=Bt.get(T);ct.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Bt.get(T.texture).__webglTexture=$,Bt.get(T.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:dt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,$){let dt=Bt.get(T);dt.__webglFramebuffer=$,dt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,dt=0){B=T,G=$,K=dt;let ct=null,ht=!1,Ht=!1;if(T){let kt=Bt.get(T);if(kt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(V.FRAMEBUFFER,kt.__webglFramebuffer),xt.copy(T.viewport),mt.copy(T.scissor),lt=T.scissorTest,Pt.viewport(xt),Pt.scissor(mt),Pt.setScissorTest(lt),q=-1;return}else if(kt.__webglFramebuffer===void 0)Wt.setupRenderTarget(T);else if(kt.__hasExternalTextures)Wt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ye=T.depthTexture;if(kt.__boundDepthTexture!==ye){if(ye!==null&&Bt.has(ye)&&(T.width!==ye.image.width||T.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(T)}}let Jt=T.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Ht=!0);let de=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(de[$])?ct=de[$][dt]:ct=de[$],ht=!0):T.samples>0&&Wt.useMultisampledRTT(T)===!1?ct=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(de)?ct=de[dt]:ct=de,xt.copy(T.viewport),mt.copy(T.scissor),lt=T.scissorTest}else xt.copy(ut).multiplyScalar(C).round(),mt.copy(Tt).multiplyScalar(C).round(),lt=zt;if(dt!==0&&(ct=k),Pt.bindFramebuffer(V.FRAMEBUFFER,ct)&&Pt.drawBuffers(T,ct),Pt.viewport(xt),Pt.scissor(mt),Pt.setScissorTest(lt),ht){let kt=Bt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+$,kt.__webglTexture,dt)}else if(Ht){let kt=$;for(let Jt=0;Jt<T.textures.length;Jt++){let de=Bt.get(T.textures[Jt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Jt,de.__webglTexture,dt,kt)}}else if(T!==null&&dt!==0){let kt=Bt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,kt.__webglTexture,dt)}q=-1};function Ii(T){let $=Bt.get(T);return($.__readFormat!==T.format||$.__readType!==T.type)&&($.__readFormat=T.format,$.__readType=T.type,$.__formatReadable=Ot.textureFormatReadable(T.format),$.__typeReadable=Ot.textureTypeReadable(T.type)),$}this.readRenderTargetPixels=function(T,$,dt,ct,ht,Ht,$t,kt=0){if(!(T&&T.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$t!==void 0&&(Jt=Jt[$t]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt){let de=Pt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Jt);try{let ye=T.textures[kt],Pe=ye.format,ce=ye.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+kt);let we=Ii(ye);if(we.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-ct&&dt>=0&&dt<=T.height-ht&&V.readPixels($,dt,ct,ht,Ft.convert(Pe),Ft.convert(ce),Ht)}finally{Pt.bindFramebuffer(V.READ_FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(T,$,dt,ct,ht,Ht,$t,kt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&$t!==void 0&&(Jt=Jt[$t]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt)if($>=0&&$<=T.width-ct&&dt>=0&&dt<=T.height-ht){let de=Pt.getBoundFramebuffer(V.READ_FRAMEBUFFER);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Jt);let ye=T.textures[kt],Pe=ye.format,ce=ye.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+kt);let we=Ii(ye);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.bufferData(V.PIXEL_PACK_BUFFER,Ht.byteLength,V.STREAM_READ),V.readPixels($,dt,ct,ht,Ft.convert(Pe),Ft.convert(ce),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(V.READ_FRAMEBUFFER,de);let We=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Vp(V,We,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ze),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ht),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ze),V.deleteSync(We),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,$=null,dt=0){let ct=Math.pow(2,-dt),ht=Math.floor(T.image.width*ct),Ht=Math.floor(T.image.height*ct),$t=$!==null?$.x:0,kt=$!==null?$.y:0;Wt.setTexture2D(T,0),Pt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,dt,0,0,$t,kt,ht,Ht),Pt.unbindTexture()},this.copyTextureToTexture=function(T,$,dt=null,ct=null,ht=0,Ht=0){let $t,kt,Jt,de,ye,Pe,ce,we,Ze,We=T.isCompressedTexture?T.mipmaps[Ht]:T.image;if(dt!==null)$t=dt.max.x-dt.min.x,kt=dt.max.y-dt.min.y,Jt=dt.isBox3?dt.max.z-dt.min.z:1,de=dt.min.x,ye=dt.min.y,Pe=dt.isBox3?dt.min.z:0;else{let He=Math.pow(2,-ht);$t=Math.floor(T.width*He),kt=Math.floor(T.height*He),T.isDataArrayTexture?Jt=We.depth:T.isData3DTexture?Jt=Math.floor(We.depth*He):Jt=1,de=0,ye=0,Pe=0}ct!==null?(ce=ct.x,we=ct.y,Ze=ct.z):(ce=0,we=0,Ze=0);let Ye=Ft.convert($.format),_n=Ft.convert($.type),re;$.isData3DTexture?(Wt.setTexture3D($,0),re=V.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Wt.setTexture2DArray($,0),re=V.TEXTURE_2D_ARRAY):(Wt.setTexture2D($,0),re=V.TEXTURE_2D),Pt.activeTexture(V.TEXTURE0),Pt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),Pt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pt.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment);let Dn=Pt.getParameter(V.UNPACK_ROW_LENGTH),Xe=Pt.getParameter(V.UNPACK_IMAGE_HEIGHT),Zs=Pt.getParameter(V.UNPACK_SKIP_PIXELS),Gn=Pt.getParameter(V.UNPACK_SKIP_ROWS),Qo=Pt.getParameter(V.UNPACK_SKIP_IMAGES);Pt.pixelStorei(V.UNPACK_ROW_LENGTH,We.width),Pt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,We.height),Pt.pixelStorei(V.UNPACK_SKIP_PIXELS,de),Pt.pixelStorei(V.UNPACK_SKIP_ROWS,ye),Pt.pixelStorei(V.UNPACK_SKIP_IMAGES,Pe);let Is=T.isDataArrayTexture||T.isData3DTexture,$s=$.isDataArrayTexture||$.isData3DTexture;if(T.isDepthTexture){let He=Bt.get(T),Nn=Bt.get($),Li=Bt.get(He.__renderTarget),rn=Bt.get(Nn.__renderTarget);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Li.__webglFramebuffer),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Sn=0;Sn<Jt;Sn++)Is&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.get(T).__webglTexture,ht,Pe+Sn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.get($).__webglTexture,Ht,Ze+Sn)),V.blitFramebuffer(de,ye,de+$t,ye+kt,ce,we,ce+$t,we+kt,V.DEPTH_BUFFER_BIT,V.NEAREST);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ht!==0||T.isRenderTargetTexture||Bt.has(T)){let He=Bt.get(T),Nn=Bt.get($);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,Z),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,tt);for(let Li=0;Li<Jt;Li++)Is?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.__webglTexture,ht,Pe+Li):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,He.__webglTexture,ht),$s?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nn.__webglTexture,Ht,Ze+Li):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nn.__webglTexture,Ht),ht!==0?V.blitFramebuffer(de,ye,de+$t,ye+kt,ce,we,ce+$t,we+kt,V.COLOR_BUFFER_BIT,V.NEAREST):$s?V.copyTexSubImage3D(re,Ht,ce,we,Ze+Li,de,ye,$t,kt):V.copyTexSubImage2D(re,Ht,ce,we,de,ye,$t,kt);Pt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else $s?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(re,Ht,ce,we,Ze,$t,kt,Jt,Ye,_n,We.data):$.isCompressedArrayTexture?V.compressedTexSubImage3D(re,Ht,ce,we,Ze,We.width,We.height,Jt,Ye,We.data):V.texSubImage3D(re,Ht,ce,we,Ze,$t,kt,Jt,Ye,_n,We):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ht,ce,we,$t,kt,Ye,_n,We.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ht,ce,we,We.width,We.height,Ye,We.data):V.texSubImage2D(V.TEXTURE_2D,Ht,ce,we,$t,kt,Ye,_n,We);Pt.pixelStorei(V.UNPACK_ROW_LENGTH,Dn),Pt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Xe),Pt.pixelStorei(V.UNPACK_SKIP_PIXELS,Zs),Pt.pixelStorei(V.UNPACK_SKIP_ROWS,Gn),Pt.pixelStorei(V.UNPACK_SKIP_IMAGES,Qo),Ht===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&V.generateMipmap(re),Pt.unbindTexture()},this.initRenderTarget=function(T){Bt.get(T).__webglFramebuffer===void 0&&Wt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Wt.setTextureCube(T,0):T.isData3DTexture?Wt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Wt.setTexture2DArray(T,0):Wt.setTexture2D(T,0),Pt.unbindTexture()},this.resetState=function(){G=0,K=0,B=null,Pt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}}});function ha(i){return new ao({color:0,emissive:16777215,emissiveIntensity:i})}var ah,Lm=Qn(()=>{os();ah=class extends rr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Un;t.deleteAttribute("uv");let e=new hn({side:En}),n=new hn,s=new uo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new si(t,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Kt(t,ha(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Kt(t,ha(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Kt(t,ha(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Kt(t,ha(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Kt(t,ha(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Kt(t,ha(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function oi(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ua(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),((n^n>>>13)>>>0)/4294967296}function ls(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,p)=>ua(n+h,s+u,r+p);return Nt(Nt(Nt(c(0,0,0),c(1,0,0),a),Nt(c(0,1,0),c(1,1,0),a),o),Nt(Nt(c(0,0,1),c(1,0,1),a),Nt(c(0,1,1),c(1,1,1),a),o),l)}function An(i){return[16,8,0].map(t=>{let e=(i>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function fa(i,t,e,n){let s=[0,1,2].map(d=>Math.ceil((e[d]-t[d])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let d=0;d<o;d++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=i(t[0]+v*n,t[1]+m*n,t[2]+d*n);let h=(d,m,v)=>d+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),p=[],f=[],g=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let d=0;d<o-1;d++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let A=[],S=0;for(let I=0;I<8;I++){let M=l[h(v+(I&1),m+(I>>1&1),d+(I>>2))];A.push(M),M<0&&(S|=1<<I)}if(S===0||S===255)continue;let P=0,b=0,x=0,y=0;for(let[I,M]of g){if(A[I]<0==A[M]<0)continue;let O=A[I]/(A[I]-A[M]);P+=Nt(I&1,M&1,O),b+=Nt(I>>1&1,M>>1&1,O),x+=Nt(I>>2,M>>2,O),y++}u[h(v,m,d)]=p.length/3,p.push(t[0]+(v+P/y)*n,t[1]+(m+b/y)*n,t[2]+(d+x/y)*n)}let _=(d,m,v,A,S)=>{d<0||m<0||v<0||A<0||(S?f.push(d,m,v,d,v,A):f.push(d,v,m,d,A,v))};for(let d=1;d<o-1;d++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let A=l[h(v,m,d)]<0;A!==l[h(v+1,m,d)]<0&&_(u[h(v,m-1,d-1)],u[h(v,m,d-1)],u[h(v,m,d)],u[h(v,m-1,d)],A),A!==l[h(v,m+1,d)]<0&&_(u[h(v-1,m,d-1)],u[h(v-1,m,d)],u[h(v,m,d)],u[h(v,m,d-1)],A),A!==l[h(v,m,d+1)]<0&&_(u[h(v-1,m-1,d)],u[h(v,m-1,d)],u[h(v,m,d)],u[h(v-1,m,d)],A)}return{P:new Float32Array(p),I:new Uint32Array(f)}}var jt,Nt,wt,ke,pe,Ts=Qn(()=>{jt=(i,t=0,e=1)=>i<t?t:i>e?e:i,Nt=(i,t,e)=>i+(t-i)*e,wt=(i,t,e)=>{let n=jt((e-i)/(t-i));return n*n*(3-2*n)},ke=(i,t,e,n)=>Nt(i,t,1-Math.exp(-e*n));pe=(i,t,e)=>[Nt(i[0],t[0],e),Nt(i[1],t[1],e),Nt(i[2],t[2],e)]});function Dm(i,t,e,n){let s=t/i.sx,r=i.a,a=i.b,o=r[0]/i.sx,l=a[0]/i.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],p=s-o,f=e-r[1],g=n-r[2],_=jt((p*c+f*h+g*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(p-c*_,f-h*_,g-u*_)-Nt(i.ra,i.rb,_)}function Mf(i){return(t,e,n)=>{let s=9;for(let r of i){let a=Dm(r,t,e,n),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function Mr(i,t,e,n,s=.02){let r=i(t+s,e,n)-i(t-s,e,n),a=i(t,e+s,n)-i(t,e-s,n),o=i(t,e,n+s)-i(t,e,n-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function Lo(i,t,e,n,s=.07){let r=new Map,a=9,o=i.map(h=>{let u=Dm(h,t,e,n);return a=Math.min(a,u),u});i.forEach((h,u)=>{let p=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,p))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function Um(i,t,e){let n=oh(vf,i),s=oh(vf,Math.min(1,i+.02)),r=oh(vf,Math.max(0,i-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,g)=>f-a[g]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=oh(VM,i)*t,p=-.1*t*t*(1-i*.4);return{p:[(n[0]+h[0]*u+l[0]*p)*e,n[1]+h[1]*u+l[1]*p,n[2]+h[2]*u+l[2]*p],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var lh,Ei,wi,qi,vr,pn,Po,Io,ch,_f,Nm,hh,vf,VM,oh,uh=Qn(()=>{Ts();lh=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],Ei=Object.fromEntries(lh.map((i,t)=>[i[0],t])),wi=Object.fromEntries(lh.map(i=>[i[0],[i[2],i[3],i[4]]])),qi=[.272,4.05,2.045],vr=[0,3.73,2.6],pn=(i,t,e,n,s,r={})=>({bone:Ei[i],a:t,b:e,ra:n,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),Po=[pn("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),pn("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),pn("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),pn("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),pn("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),pn("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),pn("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),pn("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),pn("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),pn("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),pn("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),pn("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[i,t]of[[1,"L"],[-1,"R"]]){let e=n=>[n[0]*i,n[1],n[2]];Po.push(pn("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),pn("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),pn("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),pn("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),pn("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),pn("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),pn("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),pn("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),pn("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}Io=[pn("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];ch=Po.filter(i=>i.g==="t"),_f=Mf(Po),Nm=Mf(Io),hh=Mf([...ch]);vf=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],VM=[.17,.24,.27,.25,.17,.05],oh=(i,t)=>{let e=i.length-1,n=jt(t)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=p=>i[jt(p,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(p,f,g,_)=>.5*(2*f+(g-p)*r+(2*p-5*f+4*g-_)*r*r+(3*f-p-3*g+_)*r*r*r);return Array.isArray(o)?o.map((p,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function bf(i,t,e){let n=Math.abs(i),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*wt(.24,.46,n)*(1-.25*wt(.7,1.1,e)),a=Math.min(s,e+1-.42*jt(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*jt(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*jt(2.7-t),r(.6));return[a,o,l]}function Sf(i,t,e,n,s,r){let a=Math.abs(i),o=i<0?-1:1,l=ls(i*3+9,t*3,e*3),c=ls(i*7,t*7+5,e*7),h;if(s==="ear"){let{u:mt,v:lt,inner:E,t:H,w:R}=r,N=Math.abs(lt),C=wt(.62,1,mt),U=wt(.62,1,N);return h={dark:ae.char,light:ae.silver,mix:jt(.16+.25*l+.35*U+.25*C),len:.17+.07*U+.045*C,dir:[H[0]+R[0]*lt*.7,H[1]+R[1]*lt*.7-.25,H[2]+R[2]*lt*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:pe(ae.silver,ae.cream,.35*C+.4*U),tipm:.25+.35*Math.max(C,U)},Rn&&(h.mix=jt(.24+.34*l+.3*U+.15*C),h.len*=1.5,h.amp=.045,h.freq=1.3,h.tipc=ae.silver),E&&(h.light=ae.cream,h.mix=.55,h.len*=.8,h.dens=1.7),mt<.14&&(h.len*=.6+2.5*mt),h}if(s==="jaw"){let mt=wt(1.9,2.35,e);h={dark:ae.tan,light:ae.white,mix:.55+.35*l,len:.155+.045*mt,dir:[o*.28*a*4,-1,.1+.25*mt],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:ae.cream,tipm:.4};let lt=Rn?1.35*wt(3.3,3.48,t)*wt(1.85,2.25,e):wt(3.38,3.52,t)*wt(2,2.35,e);h.dark=pe(h.dark,ae.rust,.55*lt),h.light=pe(h.light,ae.peach,.45*lt),n[1]>.45&&(h.dens=0);let E=wt(2.28,2.42,e)*wt(.24,.12,a)*wt(3.28,3.4,t);return h.len*=1-.66*E,h.lift*=1-.6*E,h.dir=pe(h.dir,[o*a*3,-1,0],E),h}let u=wt(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),p=wt(2.15,1.35,t),f=wt(.5,.15,t),g=wt(-.35,-.8,n[1])*wt(1.35,1.75,t)*wt(.7,.2,a),_=e>-.4,d={dark:pe(ae.ink,ae.umber,.45),light:pe(ae.grey,ae.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[i*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:ae.silver,tipm:.22};Rn&&(d.dark=pe(ae.ink,ae.char,.35),d.light=pe(ae.grey,ae.silver,.35),d.mix=.08+.32*l+.14*c,d.len=.27,d.amp=.046,d.freq=1.3,d.tipm=.26);let m=wt(.55,1,e)*wt(3.5,2.3,t);if(e>.55&&(d.dir=[i*.5,-1,-.35*(1-m)],d.len=Rn?.29:.25,d.mix+=(Rn?.02:.1)*m),Rn){let mt=fh(t+(c-.5)*.22,2.36,.21)*wt(.75,1.05,e)*wt(.85,.6,a);d.dark=pe(d.dark,pe(ae.tan,ae.grey,.35),.85*mt),d.light=pe(d.light,ae.cream,mt),d.mix=Nt(d.mix,.5,mt),d.tipc=pe(d.tipc,ae.cream,mt)}else{let mt=wt(2.8,1.9,t);d.mix+=.18*mt,d.dark=pe(d.dark,ae.brown,.6*mt)}let v={dark:pe(ae.tan,ae.peach,f*.6+.25*l),light:pe(ae.cream,ae.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(_?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:ae.cream,tipm:.35};if(Rn){let mt=wt(.75,.2,t);v.dark=pe(ae.tan,pe(ae.rust,ae.brown,.3),mt*.8),v.light=pe(ae.white,pe(ae.peach,ae.rust,.25),.06+mt*.72),v.mix=.42+.4*c,v.len=.29-.06*f,v.amp=.056}let A=jt(p*1+(l-.5)*.35*wt(0,.5,p)*wt(1,.5,p)),S=(mt,lt,E)=>({...lt,dark:pe(mt.dark,lt.dark,E),light:pe(mt.light,lt.light,E),mix:Nt(mt.mix,lt.mix,E),len:Nt(mt.len,lt.len,E),dir:Ti(pe(Ti(mt.dir),Ti(lt.dir),E)),lift:Nt(mt.lift,lt.lift,E),amp:Nt(mt.amp,lt.amp,E),freq:Nt(mt.freq,lt.freq,E),dens:Nt(mt.dens,lt.dens,E),clump:E<.5?mt.clump:lt.clump,cl:Nt(mt.cl,lt.cl,E),wid:Nt(mt.wid,lt.wid,E),tipc:pe(mt.tipc,lt.tipc,E),tipm:Nt(mt.tipm,lt.tipm,E)});if(h=A<=0?d:S(d,v,A),g>0&&(h={...h,dark:pe(h.dark,pe(ae.umber,ae.pink,.35),g*.6),len:h.len*(1-.35*g),dens:h.dens*(1-.4*g)}),t<.12&&n[1]<-.5&&(h.dens=0),u<=0)return h;let P=a-qi[0],b=t-qi[1],x=e-qi[2],y=Math.hypot(P,b,x),I=wt(1.55,1.95,e),M={dark:ae.char,light:ae.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:ae.silver,tipm:.35};Rn&&(M.light=pe(ae.silver,ae.cream,.22),M.mix=.4+.36*l+.12*c,M.len=.25,M.amp=.034,M.freq=1.1);let O=wt(.3,.5,a)*wt(4.35,4.05,t);M.dir=Ti(pe(M.dir,[o*.35,-1,-.12],O)),M.len=Nt(M.len,.25,O);let X=jt(Math.max(wt(.36,.17,Math.hypot(P*.85,(b+.03)*1.15,x*.7)),wt(.26,.12,a)*wt(4.34,4.2,t)*I*wt(3.7,3.8,t),.8*wt(3.86,3.96,t)*wt(4.2,4.08,t)*wt(.75,.45,a)*I));M.dark=pe(M.dark,ae.ink,X*(Rn?.8:1)),M.light=pe(M.light,pe(ae.char,ae.grey,.25),X),M.mix=Nt(M.mix,.3+.3*c,X),M.tipm*=1-.75*X,X>.3&&(M.dir=Ti(pe(M.dir,[o*Nt(.1,.95,wt(.2,.42,a)),Nt(.3,-.45,wt(.2,.42,a)),-.35],X)),M.len=Nt(M.len,.18,X),M.lift=Nt(M.lift,.42,X));let k=Rn?wt(1.9,2.1,e)*wt(.3,.16,a)*wt(3.7,3.8,t):wt(2.12,2.36,e)*wt(.24,.1,a)*wt(3.78,3.88,t);k>0&&(M.dir=Ti(pe(M.dir,[o*.85,.32,-.25],k)),M.dark=pe(M.dark,Rn?ae.ink:ae.umber,k),M.light=pe(M.light,Rn?ae.char:pe(ae.char,ae.brown,.5),k),M.len=Nt(M.len,.15,k));let Z=t-(4.265+.07*wt(.1,.45,a)),tt=jt((Rn?.95:1.25)*fh(Z,.02,Rn?.105:.08)*wt(.055,.13,a)*wt(.6,.42,a)*wt(1.68,1.86,e));M.dark=pe(M.dark,pe(ae.grey,ae.tan,.6),tt),M.light=pe(M.light,pe(ae.silver,ae.cream,.7),tt),M.mix=Nt(M.mix,.36+.4*c,tt),M.tipc=pe(M.tipc,ae.cream,tt),tt>.15&&(M.dir=Ti(pe(M.dir,[o*(.55+.9*a),.75-.6*wt(.25,.55,a),.25],tt)),M.len=Nt(M.len,.25,tt),M.lift=Nt(M.lift,.5,tt),M.dens*=1+.5*tt);let G=.55*fh(a,.2,.13)*wt(4.28,4.4,t)*wt(1.45,1.8,e);M.dark=pe(M.dark,ae.grey,G),M.light=pe(M.light,ae.cream,G);let K=3.8-.08*wt(.32,.12,a)-.02*wt(.28,.6,a)-.02*wt(2.2,2.45,e),B=wt(K+.045,K-.05,t+(c-.5)*.1)*wt(1.38,1.72,e);if(M.dark=pe(M.dark,pe(ae.tan,ae.cream,.35),B),M.light=pe(M.light,ae.white,B),M.mix=Nt(M.mix,.36+.4*l,B),M.tipc=pe(M.tipc,ae.cream,B),B>0){let mt=wt(2.02,2.3,e);M.dir=Ti(pe(M.dir,[o*(.18+.42*mt),-1,.02+.18*mt],B)),M.len=Nt(M.len,.215,B),M.lift=Nt(M.lift,.4,B),M.amp=Nt(M.amp,.03,B)}let q=jt((Rn?1.15:1)*fh(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*(Rn?.7:.9)),0,Rn?.29:.2))*(.6+.6*c)*(Rn?.72*wt(3.8,3.62,t+(c-.5)*.1):1);M.dark=pe(M.dark,ae.rust,jt(q)),M.light=pe(M.light,pe(ae.rust,ae.peach,.6),jt(q*.9)),M.tipm*=1-.7*jt(q);let rt=wt(2.12,2.32,e)*wt(.26,.12,a)*wt(3.74,3.6,t);M.dir=Ti(pe(M.dir,[o*(1.15+1.2*a),-1,.08],rt)),M.len*=1-.5*rt*wt(.17,.05,a),M.lift=Nt(M.lift,.3,rt),M.dens*=1+.9*rt,M.wid=Nt(M.wid,.4,rt),rt>.4&&(M.clump=.06,M.cl=.35);let xt=Math.hypot(i/1.25,t-vr[1],e-vr[2]);if(M.len*=Nt(.22,1,wt(.12,.26,y))*(1-.55*wt(.02,.1,b)*wt(.3,.2,b)*wt(.22,.1,Math.abs(P))*wt(1.8,1.95,e))*Nt(Nt(.35,.62,rt),1,wt(.17,.34,xt)),(y<.115||xt<.118)&&(M.dens=0),y<.34){let mt=wt(.34,.18,y);M.dir=Ti(pe(M.dir,[o*P/y,b/y,-.2],mt))}return e>1.9&&n[1]<-.72&&a<.15&&e<2.5&&(M.dens=0),u>=1?M:S(h,M,u)}function Om(){let i=[],t=(e,n,s,r,a,o)=>{let l=fa(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),p=new Float32Array(c*4);for(let f=0;f<c;f++){let g=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(Mr(e,...g),f*3);let _=Lo(n,...g);u.set(_.i,f*4),p.set(_.w,f*4)}i.push({...l,N:h,SI:u,SW:p,kind:o})};t(_f,Po,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(Nm,Io,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=Ei[e>0?"earL":"earR"],p=Ei[e>0?"earL2":"earR2"];for(let _ of[1,-1])for(let d=0;d<=16;d++)for(let m=0;m<=10;m++){let v=d/16,A=m/10*2-1,S=Um(v,A,e),P=_*.022*(1-A*A*.8);r.push(...S.p.map((I,M)=>I+S.n[M]*P)),a.push(...S.n.map(I=>I*_)),o.push({u:v,v:A,inner:_<0,t:S.t,w:S.w});let b=Ei.head,x=wt(0,.16,v),y=wt(.32,.62,v);l.push(b,u,p,0),c.push(1-x,x*(1-y),x*y,0)}let f=11,g=17*f;for(let _=0;_<2;_++)for(let d=0;d<16;d++)for(let m=0;m<10;m++){let v=_*g+d*f+m;_===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}i.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return i}async function Bm(i,t,e=7,n){let s=oi(e),r=[],a=0;for(let f of i){let{P:g,I:_,N:d}=f;f.dens=new Float32Array(g.length/3),f.ao=new Float32Array(g.length/3);for(let m=0;m<f.dens.length;m++){let v=[g[m*3],g[m*3+1],g[m*3+2]],A=[d[m*3],d[m*3+1],d[m*3+2]];f.dens[m]=Sf(...v,A,f.kind,f.X&&f.X[m]).dens,f.ao[m]=f.kind==="ear"?f.X[m].inner?.9:1:XM(v,A),n&&m%700===0&&await n()}for(let m=0;m<_.length;m+=3){let v=_[m]*3,A=_[m+1]*3,S=_[m+2]*3,P=[g[A]-g[v],g[A+1]-g[v+1],g[A+2]-g[v+2]],b=[g[S]-g[v],g[S+1]-g[v+1],g[S+2]-g[v+2]],x=.5*Math.hypot(P[1]*b[2]-P[2]*b[1],P[2]*b[0]-P[0]*b[2],P[0]*b[1]-P[1]*b[0]),y=(f.dens[_[m]]+f.dens[_[m+1]]+f.dens[_[m+2]])/3;a+=x*y,r.push([a,f,m])}}let o=new Float32Array(t*12),l=new Uint8Array(t*8),c=new Int8Array(t*4),h=new Uint8Array(t*8),u=0,p=0;for(;u<t&&p++<t*2;){n&&p%500===0&&await n();let f=s()*a,g=0,_=r.length-1;for(;g<_;){let Lt=g+_>>1;r[Lt][0]<f?g=Lt+1:_=Lt}let[,d,m]=r[g],v=d.I[m],A=d.I[m+1],S=d.I[m+2],P=s(),b=s();P+b>1&&(P=1-P,b=1-b);let x=1-P-b,y=(Lt,Bt,Wt)=>Lt[v*Bt+Wt]*x+Lt[A*Bt+Wt]*P+Lt[S*Bt+Wt]*b,I=[y(d.P,3,0),y(d.P,3,1),y(d.P,3,2)],M=Ti([y(d.N,3,0),y(d.N,3,1),y(d.N,3,2)]),O=d.X&&{u:d.X[v].u*x+d.X[A].u*P+d.X[S].u*b,v:d.X[v].v*x+d.X[A].v*P+d.X[S].v*b,inner:d.X[v].inner,t:d.X[v].t,w:d.X[v].w},X=Sf(...I,M,d.kind,O);if(X.dens<=0)continue;let k=X.clump,Z=Math.floor(I[0]/k),tt=Math.floor(I[1]/k),G=Math.floor(I[2]/k),K=9,B=I,q=.5;for(let Lt=-1;Lt<2;Lt++)for(let Bt=-1;Bt<2;Bt++)for(let Wt=-1;Wt<2;Wt++){let L=Z+Lt,w=tt+Bt,at=G+Wt,Ct=[(L+ua(L,w,at))*k,(w+ua(L+71,w,at))*k,(at+ua(L,w+37,at))*k],_t=(Ct[0]-I[0])**2+(Ct[1]-I[1])**2+(Ct[2]-I[2])**2;_t<K&&(K=_t,B=Ct,q=ua(L+5,w+11,at+3))}let rt=q*7.13%1,xt=q*13.7%1,mt=q*29.3%1,lt=X.dir,E=lt[0]*M[0]+lt[1]*M[1]+lt[2]*M[2];{let Lt=Math.hypot(...lt);lt=lt.map((Wt,L)=>(Wt-M[L]*Math.min(E,0))/Lt);let Bt=Math.hypot(...lt);Bt<.35&&(lt=lt.map(Wt=>Wt/(Bt+1e-6)*.35))}let H=[M[1]*lt[2]-M[2]*lt[1],M[2]*lt[0]-M[0]*lt[2],M[0]*lt[1]-M[1]*lt[0]],R=(rt-.5)*(d.kind==="body"&&I[1]<3.4?.72:.9)+(s()-.5)*.38,N=Math.cos(R),C=Math.sin(R);lt=[0,1,2].map(Lt=>lt[Lt]*N+H[Lt]*C);let U=s()<.05,ot=jt(X.lift+(xt-.5)*.3+(s()-.5)*.22+(U?.25:0),.08,1),ut=X.len*(.72+.35*mt+.3*s())*(U?1.2:1),Tt=Math.sqrt(1-ot*ot*.8),zt=U?.15:X.cl*(.75+.4*s()),nt=[0,1,2].map(Lt=>B[Lt]-I[Lt]),bt=nt[0]*M[0]+nt[1]*M[1]+nt[2]*M[2];nt=nt.map((Lt,Bt)=>Lt-M[Bt]*bt);let D=[0,1,2].map(Lt=>(M[Lt]*(ot*.75+.18)+lt[Lt]*.3)*ut),et=[0,1,2].map(Lt=>(lt[Lt]*Tt+M[Lt]*ot*.62)*ut+nt[Lt]*zt),F=jt(X.mix+(q-.5)*(d.kind==="body"&&I[1]<3.4?.26:.42)+(s()-.5)*.66),it=.86+.28*s(),st=pe(X.dark,X.light,wt(.15,.85,F)).map(Lt=>Lt*it),gt=pe(st,X.tipc,X.tipm*(.3+.9*s())*(F>.25?1:.45));o.set([I[0],I[1],I[2],s()],u*12),o.set([...D,.0062*X.wid*(.75+.5*s())],u*12+4),o.set([...et,X.amp*(.6+.7*xt)],u*12+8);let pt=Lt=>Math.round(255*Math.sqrt(jt(Lt)));l.set([...st.map(pt),Math.round(255*jt(y(d.ao,1,0)*(1.05-.55*Math.sqrt(K)/k))),...gt.map(pt),Math.round(255*((q*5.3+s()*.1)%1))],u*8);let Rt=d.kind==="body"?hh(...I):9,V=0;Rt<.1&&bf(...I).forEach((Lt,Bt)=>{Lt>0&&(V|=1<<Bt)}),d.kind==="body"&&WM(...I)>0&&I[2]>-2.05&&(V|=4);let oe=O&&O.inner?Ti([M[0]+Math.sign(I[0])*.9,M[1]+.9,M[2]*.4]):M;c.set([...oe.map(Lt=>Math.round(Lt*127)),V],u*4);let Yt=new Map;for(let[Lt,Bt]of[[v,x],[A,P],[S,b]])for(let Wt=0;Wt<4;Wt++){let L=d.SW[Lt*4+Wt]*Bt;L>0&&Yt.set(d.SI[Lt*4+Wt],(Yt.get(d.SI[Lt*4+Wt])||0)+L)}let Ot=[...Yt].sort((Lt,Bt)=>Bt[1]-Lt[1]).slice(0,4),Pt=Ot.reduce((Lt,Bt)=>Lt+Bt[1],0);Ot.forEach(([Lt,Bt],Wt)=>{h[u*8+Wt]=Lt,h[u*8+4+Wt]=Math.round(255*Bt/Pt)}),o[u*12+3]=o[u*12+3]*.999+Math.round(X.freq*4),u++}return{F:o,K:l,NN:c,BB:h,count:u,cut:new Uint8Array(t).fill(255)}}function zm(i){let t=i.P.length/3,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=[i.P[n*3],i.P[n*3+1],i.P[n*3+2]],r=[i.N[n*3],i.N[n*3+1],i.N[n*3+2]],a=Sf(...s,r,i.kind,i.X&&i.X[n]),o=pe(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*i.ao[n]));i.kind==="jaw"&&r[1]>.35&&(o=An(r[1]>.8?3808286:1051660)),i.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=An(s[1]<3.52?1182989:3810330)),i.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=An(2757911)),s[1]<.12&&r[1]<-.5&&(o=An(1709588)),Math.hypot(Math.abs(s[0])-qi[0],s[1]-qi[1],s[2]-qi[2])<.17&&(o=An(854538)),Math.hypot(s[0]/1.3,s[1]-vr[1]+.03,s[2]-vr[2])<.2&&(o=An(1839888)),e.set(o,n*3)}return e}var ae,Ti,fh,WM,Rn,Fm,XM,Ef=Qn(()=>{Ts();uh();ae={ink:An(2762277),char:An(4538430),grey:An(8025458),silver:An(10722195),cream:An(14470071),white:An(15458257),tan:An(12755082),peach:An(12421740),rust:An(10706991),brown:An(5521455),umber:An(3812644),pink:An(12159616)},Ti=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},fh=(i,t,e)=>Math.exp(-(((i-t)/e)**2));WM=(i,t,e)=>e<-.8&&t>2?1:-1,Rn=0,Fm=i=>{Rn=i==="boy"?1:0};XM=(i,t)=>{let e=1;for(let[n,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=_f(i[0]+t[0]*n,i[1]+t[1]*n,i[2]+t[2]*n);e*=1-s*jt((n-r)/n*1)}return e}});function Hm(i,t){let e=new mo,n=[],s=[];for(let c=0;c<=t;c++)if(n.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new xe(n,3)),e.setIndex(s);let r=new ur(i.F,12),a=new ur(i.K,8),o=new ur(i.BB,8);e.setAttribute("aRoot",new Hi(r,4,0)),e.setAttribute("aCtrl",new Hi(r,4,4)),e.setAttribute("aTip",new Hi(r,4,8)),e.setAttribute("aC0",new Hi(a,4,0,!0)),e.setAttribute("aC1",new Hi(a,4,4,!0)),e.setAttribute("aN",new Fs(i.NN,4,!1)),e.setAttribute("aBi",new Hi(o,4,0)),e.setAttribute("aBw",new Hi(o,4,4,!0));let l=new Fs(i.cut,1,!0);return l.setUsage(Ku),e.setAttribute("aCut",l),e.instanceCount=i.count,e}function km(i){return new Si({lights:!0,side:Ie,uniforms:Zc.merge([Qt.lights,{uB:{value:Array.from({length:i},()=>new Me)},uOutfit:{value:0},uSway:{value:new J},uKeep:{value:0},uSleek:{value:0},uShort:{value:1.4},uWide:{value:1},uPx:{value:.001},uSun:{value:new J(.5,.8,.4)},uSunC:{value:new ie(3,2.8,2.5)},uSky:{value:new ie(.8,.85,.9)},uGnd:{value:new ie(.45,.36,.28)},uFill:{value:new ie(.3,.35,.4)},uWet:{value:0},uPet:{value:new Oe(0,0,0,0)}}]),vertexShader:`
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
}`})}var Gm=Qn(()=>{os()});function dh(i,t,e=6,n=3){let s=new Te,r=(o,l,c=22)=>{let h=[],u=[],p=[];for(let _=0;_<=c;_++){let d=_/c,m=o(d),v=o(Math.min(1,d+.01)),A=o(Math.max(0,d-.01)),S=new J().subVectors(v.p,A.p).normalize(),P=v.w||new J(0,0,1),b=l*(m.k??1);for(let x=0;x<5;x++){let y=x/4*2-1,I=m.p.clone().addScaledVector(m.w,y*b*.5);if(I.addScaledVector(new J().crossVectors(S,m.w),(1-y*y)*l*.07),h.push(I.x,I.y,I.z),u.push(d,x/4),_<c&&x<4){let M=_*5+x;p.push(M,M+5,M+1,M+1,M+5,M+6)}}}let f=new Be;f.setAttribute("position",new xe(h,3)),f.setAttribute("uv",new xe(u,2)),f.setIndex(p),f.computeVertexNormals();let g=new Kt(f,t);g.castShadow=g.receiveShadow=!0,s.add(g)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=i*(.85+.12*Math.sin(o*2.4)),h=i*(.34+.1*Math.sin(o*1.7+1)),u=new J(Math.cos(l),0,Math.sin(l)),p=new J(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let g=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(g,.75)).add(new J(0,h*g*(Math.sin(f*Math.PI*2)*.9+.95)*.62+i*.04,0)),w:p,k:.36+.64*Math.min(1,g*1.6)}},i*.6,30)}for(let o=0;o<n;o++){let l=o/n*Math.PI*2+1.1,c=new J(Math.cos(l),0,Math.sin(l)),h=new J(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(i*1.25*u).add(new J(0,i*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),i*.5)}let a=new Kt(new $e(i*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=i*.13,s.add(a),s}function Xm(i,t){let n=(x,y,I)=>hh(x,y,I)-.135,s=fa(n,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),r=s.P.length/3,a=new Float32Array(r*3),o=new Uint16Array(r*4),l=new Float32Array(r*4),c=[0,1,2].map(()=>new Float32Array(r));for(let x=0;x<r;x++){let y=[s.P[x*3],s.P[x*3+1],s.P[x*3+2]];a.set(Mr(n,...y,.04),x*3);let I=Lo(ch,...y,.14);o.set(I.i,x*4),l.set(I.w,x*4),bf(...y).forEach((M,O)=>c[O][x]=M-.01)}let h=(x,y,I,M)=>{let O=new Be;O.setAttribute("position",new Fe(s.P,3)),O.setAttribute("normal",new Fe(a,3)),O.setAttribute("skinIndex",new Fe(o,4)),O.setAttribute("skinWeight",new Fe(l,4)),O.setAttribute("aD",new Fe(c[x],1));let X=[];for(let G=0;G<s.I.length;G+=3)Math.max(c[x][s.I[G]],c[x][s.I[G+1]],c[x][s.I[G+2]])>-.02&&X.push(s.I[G],s.I[G+1],s.I[G+2]);O.setIndex(X);let k=new hn({roughness:M,side:Ie,envMapIntensity:.7}),Z=x===0?JM():null;k.onBeforeCompile=G=>{G.uniforms.tP={value:y},Z&&(G.uniforms.tL={value:Z}),G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(Z?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${x===0?"1.5":x===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${x===0?"1.5":x===1?".62":".70"}${x===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${I}
    ${Z?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},k.customProgramCacheKey=()=>"cloth"+x;let tt=i(O,k);return tt.castShadow=tt.receiveShadow=!0,tt},u=[0,1,2].map(()=>new Te);u[0].add(h(0,qM(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),u[1].add(h(1,YM(),"pc=vD<.03?vec3(.02):pc;",.9)),u[2].add(h(2,Vm(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let p=new hn({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:Ie,depthWrite:!0,envMapIntensity:.9}),f=KM(),g=new hn({map:f,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:Ie}),_=(x,y,I,M,O,X=.14)=>{let k=[],Z=[],tt=[],G=[],K=[];for(let rt=0;rt<=x;rt++)for(let xt=0;xt<=y;xt++){let mt=I(rt/x,xt/y);k.push(...mt.p),Z.push(...M(rt/x,xt/y));let lt=Lo(ch,...mt.b,X);if(G.push(...lt.i),K.push(...lt.w),rt<x&&xt<y){let E=rt*(y+1)+xt;tt.push(E,E+y+1,E+1,E+1,E+y+1,E+y+2)}}let B=new Be;B.setAttribute("position",new xe(k,3)),B.setAttribute("uv",new xe(Z,2)),B.setAttribute("skinIndex",new ar(G,4)),B.setAttribute("skinWeight",new xe(K,4)),B.setIndex(tt),B.computeVertexNormals();let q=i(B,O);return q.castShadow=q.receiveShadow=!0,q},d=(x,y,I)=>{let M=1.5;for(let O=0;O<40;O++){let X=n(M,x,y)-.01;if(X<.004)break;M-=Math.max(.01,X*.8)}return[Math.max(M,.05)*I,x,y]};for(let x of[1,-1])for(let y of[0,1]){let I=y?.3:.4;u[2].add(_(150,5,(M,O)=>{let X=Nt(-.75,3.75,M),k=.63,Z=d(2.02+1.18*k*Math.sin(X),.56+k*Math.cos(X),x),tt=Mr(n,...Z,.04),G=[0,Math.sin(X),Math.cos(X)],K=Math.sin(Math.PI*M)**.5,B=Math.sin(M*62+y*1.7)*.075*O+Math.sin(M*27+y)*.05*O,q=I*K*O;return{b:Z,p:Z.map((rt,xt)=>rt+tt[xt]*(q*.85+B*.35+.005)-G[xt]*q*(.1+y*.22)+(xt===0?0:(xt===1?Math.cos(X):-Math.sin(X))*B)-(xt===1?q*O*.25:0))}},(M,O)=>[M*9,1-O],p))}let m=(x,y)=>{let I=.4,M=[Math.sin(y),Math.cos(y)];for(let O=0;O<30;O++){let X=n(M[0]*I,2.6+M[1]*I,x);if(X>-.004)break;I-=X*.8}return I};u[2].add(_(96,4,(x,y)=>{let I=x*Math.PI*2,M=[0,.72,.69],O=[1,0,0],X=[0,.69,-.72],k=[0,3.02,.98],Z=.3,tt=[0,1,2].map(K=>O[K]*Math.sin(I)+X[K]*Math.cos(I));for(let K=0;K<30;K++){let B=n(k[0]+tt[0]*Z,k[1]+tt[1]*Z,k[2]+tt[2]*Z);if(B>-.004)break;Z-=B*.8}let G=k.map((K,B)=>K+tt[B]*Z);return{b:G,p:G.map((K,B)=>K+tt[B]*(.045+.13*y+.018*y*Math.sin(x*70))-M[B]*(.34*y-.1))}},(x,y)=>[x*3.4,1-y],g));let v=(x,y,I,M,O,X)=>_(170,12,(k,Z)=>{let tt=Nt(-2.2,2.2,k),G=O-y*Z,K=Math.max(G,-1.55),B=Math.max(m(K,tt),.8)+x*Z*(1.1-.35*Math.cos(tt))+.03,q=Math.sin(tt*17+X)*.055*Z+Math.sin(tt*29+X*2)*.03*Z,rt=.34*Z*Z*(.6+.4*Math.cos(tt));return{b:[Math.sin(tt)*.7,2.6+Math.cos(tt)*.7,K],p:[Math.sin(tt)*(B+q),2.6+Math.cos(tt)*(B+q)-rt,G-q*.3]}},(k,Z)=>[k*M[0],Z*M[1]],I,.2),A=new hn({map:Vm(),roughness:.8,side:Ie});u[2].add(v(.2,1.22,A,[2.6,.7],-.74,0),v(.3,1.42,p,[1,1],-.72,1.3),v(.1,.17,g,[5,-1],-.66,.6));let S=new bn({color:15044518,roughness:.34,sheen:.6,sheenColor:new ie(1,.8,.85),side:Ie}),P=dh(.5,S,4,2),b=m(-.72,0);return P.rotation.x=-.45,P.position.set(0,2.6+b+.1-2.68,-.72+.62),P.userData.bone="spine",u[2].userData.bow=P,u}var Do,Wm,qM,YM,Vm,KM,JM,wf=Qn(()=>{os();Ts();uh();Ef();Do=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new _i(n);return s.colorSpace=xn,s.wrapS=s.wrapT=Mi,s.anisotropy=4,s},Wm=(i,t,e,n,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])n+o>-r&&n+o<t+r&&s+l>-r&&s+l<e+r&&(i.save(),i.translate(n+o,s+l),a(i),i.restore())},qM=()=>Do(256,256,(i,t,e)=>{i.fillStyle="#dfa3aa",i.fillRect(0,0,t,e);let n=oi(3);for(let s=0;s<900;s++)i.fillStyle=`rgba(${n()<.5?255:150},${n()<.5?205:90},${n()<.5?210:100},.07)`,i.fillRect(n()*t,n()*e,14*n(),2);i.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.beginPath(),i.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),i.fill()}),YM=()=>Do(1024,1024,(i,t,e)=>{i.fillStyle="#17161a",i.fillRect(0,0,t,e);let n=oi(11);i.globalAlpha=.08;for(let a=0;a<4e3;a++)i.fillStyle=n()<.5?"#fff":"#000",i.fillRect(n()*t,n()*e,3,1);i.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[n()*t,n()*e,46+34*n()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=n()*7;Wm(i,t,e,a,o,l,h=>{h.rotate(c);for(let p=0;p<11;p++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),Vm=()=>Do(1024,1024,(i,t,e)=>{i.fillStyle="#ebe4e0",i.fillRect(0,0,t,e),i.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)i.beginPath(),i.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),i.fill();let n=(s,r,a,o,l,c,h)=>Wm(i,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let p=0;p<=240;p++){let f=p/240*Math.PI*2,g=1+.055*Math.sin(f*18);u.lineTo(100*g*Math.sin(f),132*g*Math.cos(f))}u.stroke();for(let p of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(p*50,-180,p*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let p=-3;p<4;p++)u.beginPath(),u.moveTo(p*12,16),u.lineTo(p*9.5,70),u.stroke();u.fillStyle=l;for(let[p,f,g]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(p,f,g,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});n(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),n(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),n(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),n(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),KM=()=>Do(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.fillStyle="rgba(250,250,248,.38)",i.fillRect(0,0,t,e-14),i.strokeStyle="rgba(255,255,255,.95)",i.fillStyle="rgba(255,255,255,.95)",i.lineWidth=4;for(let n=0;n<8;n++){let s=n*64+32;i.beginPath(),i.arc(s,e-16,30,0,Math.PI),i.stroke();for(let r=0;r<6;r++)i.beginPath(),i.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),i.fill();i.beginPath(),i.arc(s,52,4,0,7),i.fill(),i.beginPath(),i.moveTo(s-32,20),i.quadraticCurveTo(s,34,s+32,20),i.stroke()}i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=1;for(let n=-20;n<80;n++)i.beginPath(),i.moveTo(n*8,0),i.lineTo(n*8+e,e),i.moveTo(n*8+e,0),i.lineTo(n*8,e),i.stroke()}),JM=()=>{let i=Do(512,256,(t,e,n)=>{t.clearRect(0,0,e,n),t.font='900 132px "Arial Black",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="#fff",t.strokeText("SUGAR",e/2,n/2,490),t.fillStyle="#17151a",t.fillText("SUGAR",e/2,n/2,490)});return i.wrapS=i.wrapT=xi,i}});async function Tf({count:i=9e4,seg:t=6,progress:e=async()=>{},coat:n="sugar",pause:s}={}){let r=new Te,a=[],o={};lh.forEach(([W,Q],ft)=>{let j=new Qr;j.name=W,a.push(j),o[W]=j;let vt=wi[W];if(Q){let Et=wi[Q];j.position.set(vt[0]-Et[0],vt[1]-Et[1],vt[2]-Et[2]),o[Q].add(j)}else r.add(j)});let l=Object.fromEntries(Object.entries(o).map(([W,Q])=>[W,Q.position.clone()]));r.updateMatrixWorld(!0);let c=new Xa(a);await e(.08);let h=(Km||(Km=Om())).map(W=>({...W}));await e(.3);let u=new Te;u.add(r);let p=(W,Q)=>{let ft=new Wa(W,Q);return ft.bind(c,new Me),ft.frustumCulled=!1,u.add(ft),ft},f=new hn({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34),Fm(n);let g=await Bm(h,i,n==="boy"?23:7,s);await e(.8);let _=h.map(W=>{let Q=new Be;Q.setAttribute("position",new Fe(W.P,3)),Q.setAttribute("normal",new Fe(W.N,3)),Q.setAttribute("color",new Fe(zm(W),3)),Q.setAttribute("skinIndex",new Fe(W.SI,4)),Q.setAttribute("skinWeight",new Fe(W.SW,4)),Q.setIndex(new Fe(W.I,1));let ft=p(Q,f);return ft.castShadow=!0,ft.receiveShadow=!0,ft}),d=km(a.length),m=new Kt(Hm(g,t),d);m.frustumCulled=!1,m.receiveShadow=!0,u.add(m);let v=(W,Q,ft,j,vt)=>(Math.hypot((W-j[0])/vt[0],(Q-j[1])/vt[1],(ft-j[2])/vt[2])-1)*Math.min(...vt),A=(W,Q,ft)=>{let j=Math.max(ft-Math.abs(W-Q),0);return Math.min(W,Q)-j*j/(4*ft)},S=(W,Q,ft)=>{let j=Math.abs(W),vt=v(W,Q,ft,[0,.015,0],[.15,.105,.13]);return vt=A(vt,v(j,Q,ft,[.078,-.012,.045],[.078,.078,.085]),.03),vt=A(vt,v(W,Q,ft,[0,-.065,.045],[.055,.06,.065]),.05),vt=Math.max(vt,-v(j,Q,ft,[.082,-.012,.125],[.034,.03,.06])),vt=Math.max(vt,-v(j,Q,ft,[.128,-.035,.09],[.05,.014,.05])),vt=Math.max(vt,-v(W,Q,ft,[0,-.05,.135],[.007,.08,.035])),vt+.0016*(ls(W*90,Q*90,ft*90)-.5)},P=fa(S,[-.19,-.19,-.17],[.19,.16,.19],.0085),b=new Float32Array(P.P.length),x=new Float32Array(P.P.length);for(let W=0;W<P.P.length;W+=3){let Q=P.P[W],ft=P.P[W+1],j=P.P[W+2];b.set(Mr(S,Q,ft,j,.004),W);let Et=1-.9*Math.max(wt(.045,.02,Math.hypot(Math.abs(Q)-.082,ft+.012))*wt(.13,.09,j),wt(.02,0,Math.abs(ft+.035))*wt(.1,.13,Math.abs(Q)));x.set([.007*Et,.0062*Et,.0062*Et],W)}let y=new Be;y.setAttribute("position",new Fe(P.P,3)),y.setAttribute("normal",new Fe(b,3)),y.setAttribute("color",new Fe(x,3)),y.setIndex(new Fe(P.I,1));let I=new Kt(y,new bn({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));I.position.copy(_r(vr,wi.head)).add(Cn(0,-.005,.02)),I.rotation.x=-.12,o.head.add(I);let M=document.createElement("canvas");M.width=M.height=256;{let W=M.getContext("2d");W.fillStyle="#0a0605",W.fillRect(0,0,256,256);let Q=W.createRadialGradient(128,128,10,128,128,58);Q.addColorStop(0,"#020101"),Q.addColorStop(.42,"#030202"),Q.addColorStop(.5,"#241107"),Q.addColorStop(.82,"#331808"),Q.addColorStop(1,"#0b0604"),W.fillStyle=Q,W.beginPath(),W.arc(128,128,58,0,7),W.fill()}let O=new _i(M);O.colorSpace=xn;let X=new bn({map:O,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),k=new $e(.104,28,20);{let W=k.attributes.position,Q=k.attributes.uv;for(let ft=0;ft<W.count;ft++)Q.setXY(ft,W.getZ(ft)>0?.5+W.getX(ft)/.208*.98:.02,W.getZ(ft)>0?.5+W.getY(ft)/.208*.98:.02)}let Z=[],tt=[];for(let W of[1,-1]){let Q=new Kt(k,X);Q.position.copy(_r([qi[0]*W,qi[1],qi[2]],wi.head)),o.head.add(Q),Z.push(Q);let ft=new hn({color:328708,roughness:1,envMapIntensity:.1,side:Ie}),j=new Kt(new $e(.113,20,10,0,Math.PI*2,0,Math.PI*.5),ft),vt=new Kt(new $e(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),ft);for(let Et of[j,vt])Et.position.copy(Q.position),Et.rotation.order="YXZ",Et.rotation.y=.32*W,o.head.add(Et);tt.push([j,vt])}let G=new ei({color:new ie(2.2,2.3,2.4),toneMapped:!0});Z.forEach((W,Q)=>{let ft=Q?-1:1,j=new Kt(new Gi(.019,12),G),vt=Cn(-.1+.08*ft,.27,.95).normalize();j.position.copy(W.position).addScaledVector(vt,.1052),j.quaternion.setFromUnitVectors(QM,vt),o.head.add(j),W.userData.glint=j});let K=new hn({color:1837579,roughness:.6}),B=new bn({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),q=new hn({color:13616032,roughness:.4}),rt=new Kt(new $e(1,18,12),K);rt.scale.set(.17,.1,.34),rt.position.copy(_r([0,3.545,2.1],wi.head)),o.head.add(rt);let xt=(W,Q,ft,j,vt,Et,At,ne,Zt)=>{let fe=[],Ee=Math.cos(Et),ze=Math.sin(Et),nn=(be,_e)=>{let Ce=Nt(ft,j,be);fe.push(_r([Ce*vt*Ee*Math.cos(_e),Nt(W[1],Q[1],be)+Ce*ze,Nt(W[2],Q[2],be)+Ce*Ee*Math.sin(_e)],wi[Zt]))};for(let be=0;be<5;be++)nn(Nt(At,1,be/5),0);for(let be=0;be<=8;be++)nn(1,Math.PI*be/8);for(let be=4;be>=0;be--)nn(Nt(At,1,be/5),Math.PI);let Je=new Kt(new ns(new Vi(fe),64,ne,8),B);return Je.castShadow=!0,o[Zt].add(Je),Je},mt=Io[0];xt(mt.a,mt.b,mt.ra,mt.rb,mt.sx,.62,.12,.026,"jaw"),xt([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let W=0;W<6;W++){let Q=(W-2.5)/2.5,ft=Math.abs(Q)===1,j=new Kt(new $e(1,8,6),q);j.scale.set(ft?.015:.012,ft?.03:.016,.011),j.position.copy(_r([Q*(ft?.108:.085),ft?3.572:3.574,2.425-.05*Q*Q],wi.jaw)),o.jaw.add(j)}for(let W of[1,-1]){let Q=new Kt(new Bs(.017,.07,8),q);Q.rotation.x=Math.PI,Q.position.copy(_r([W*.115,3.485,2.44],wi.head)),o.head.add(Q)}let lt=40,E=14,H=(E+1)*2,R=new Be;{let W=(lt+1)*H,Q=new Float32Array(W*3),ft=new Float32Array(W*2),j=[];for(let vt=0;vt<=lt;vt++)for(let Et=0;Et<H;Et++){let At=vt/lt,ne=Et<=E,Zt=(ne?Et:H-1-Et)/E*2-1,fe=vt*H+Et,Ee=1-.42*Math.exp(-Zt*Zt*110)*(1-wt(.86,1,At)),ze=Nt(.5,1,wt(.12,.55,At)),nn=1+.07*Math.sin(At*31+Zt*7)*Math.sin(Zt*19-At*11),Je=1+.1*wt(.6,1,Math.abs(Zt)),be=Ee*ze*nn*Je*(ne?1:.8);if(Q.set([.5*be,.15*be*Nt(.85,1.05,At),.19*be],fe*3),ft.set([Zt*.5+.5,At*3],fe*2),vt<lt){let _e=vt*H+(Et+1)%H;j.push(fe,fe+H,_e,_e,fe+H,_e+H)}}R.setAttribute("position",new Fe(new Float32Array(W*3),3)),R.setAttribute("color",new Fe(Q,3)),R.setAttribute("uv",new Fe(ft,2)),R.setIndex(j)}let N=document.createElement("canvas");N.width=N.height=128;{let W=N.getContext("2d");W.fillStyle="#777",W.fillRect(0,0,128,128);for(let Q=0;Q<1500;Q++){let ft=90+Math.random()*110|0;W.fillStyle=`rgba(${ft},${ft},${ft},.5)`,W.beginPath(),W.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),W.fill()}}let C=new _i(N);C.wrapS=C.wrapT=Mi;let U=new Kt(R,new bn({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:C,bumpScale:.6,side:Ie}));o.jaw.add(U),U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1;function ot(W,Q,ft){let j=R.attributes.position,vt=Nt(.36+.72*W,1.3,Q),Et=3.6-wi.jaw[1],At=2.02-wi.jaw[2],ne=0,Zt=fe=>1-Math.pow(1-fe/lt,1.7);for(let fe=0;fe<=lt;fe++){let Ee=Zt(fe),ze=Ee*vt,nn=Nt(-.02,-1.4,wt(.38,.6,ze)*wt(.05,.45,W))+.16*wt(.72,1,Ee)*W,Je=.02+1.75*wt(.62,.9,ze)+.75*wt(1,1.3,ze);ne=Nt(nn,Je,Q);let be=Math.cos(ne),_e=Math.sin(ne),Ce=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(Ee-.76)/.24),2.1))),sn=Nt(.112,.158,wt(.25,.72,Ee))*Ce+.002,je=Nt(.034,.024,Ee)*(.25+.75*Ce),gn=Q*.13*wt(.55,1,Ee);for(let vn=0;vn<H;vn++){let Mn=vn<=E,fn=(Mn?vn:H-1-vn)/E*2-1,ii=Math.sqrt(Math.max(0,1-fn*fn*fn*fn)),Jn=Mn?je*ii*(1-.75*Math.exp(-fn*fn*55))+.022*fn*fn*(1-Q)*Ee:-je*ii+.022*fn*fn*(1-Q)*Ee,gs=Math.sin(ft*9+Ee*4)*.006*W*Ee;j.setXYZ(fe*H+vn,fn*sn+gn,Et+Jn*be,At-Jn*_e+gs)}let Ge=vt*(Zt(fe+1<lt?fe+1:lt)-Ee);Et+=_e*Ge,At+=be*Ge}j.needsUpdate=!0,R.computeVertexNormals()}await e(.86);let ut=Xm(p);ut.forEach(W=>u.add(W));let Tt=ut[2].userData.bow;o.spine.add(Tt),await e(.96);let zt={...hs},nt={},bt=qm(),D=qm(),et=Cn(),F=Cn(),it=Cn(),st=new Me,gt=2,pt=0,Rt=(W,Q=0,ft=0,j=0)=>W.quaternion.setFromEuler(V.set(Q,ft,j,"YXZ")),V=new Xn;function oe(W){let Q=ph[W],ft=W[1]==="L"?1:-1,j=o[Q.u],vt=o[Q.l],Et=o[Q.p],At=o[Q.par],ne=zt[W+"a"]+(nt[W+"a"]||0),Zt=ft*zt[W+"x"]+(nt[W+"x"]||0),fe=zt[W+"y"]+(nt[W+"y"]||0),Ee=zt[W+"z"]+(nt[W+"z"]||0),ze=et.copy(_r(wi[Q.p],Q.sole)).applyAxisAngle(Ym,ne).add(F.set(Zt,Math.max(fe,0),Ee));st.copy(r.matrixWorld).invert().multiply(At.matrixWorld);let nn=bt.setFromRotationMatrix(st),Je=st.clone().invert(),be=ze.clone().applyMatrix4(Je),_e=l[Q.u],Ce=be.clone().sub(_e),sn=l[Q.l].length(),je=l[Q.p].length(),gn=jt(Ce.length(),Math.abs(sn-je)+.05,(sn+je)*.995);Ce.normalize();let Ge=Cn(0,0,Q.kn).applyQuaternion(nn.clone().invert());W[0]==="H"?Ge.add(Cn(ft*.25,0,0)):Ge.add(Cn(ft*.1,0,0));let vn=Ge.sub(Ce.clone().multiplyScalar(Ge.dot(Ce))).normalize(),Mn=jt((sn*sn+gn*gn-je*je)/(2*sn*gn),-1,1),fn=Math.sqrt(1-Mn*Mn),ii=Ce.clone().multiplyScalar(Mn).addScaledVector(vn,fn),Jn=Ce.clone().multiplyScalar(gn).addScaledVector(ii,-sn).normalize(),gs=l[Q.l].clone().normalize(),Ps=Cn(0,0,1),Ki=(dt,ct)=>{let ht=dt.clone().normalize(),Ht=ht.clone().cross(ct).normalize(),$t=Ht.clone().cross(ht);return new Hn().setFromRotationMatrix(st.makeBasis(Ht,ht,$t))},Ii=vn.clone().multiplyScalar(Q.kn);Math.abs(ii.dot(Ii))>.98&&Ii.add(Cn(0,.2,0));let T=Ki(ii,Ii).multiply(Ki(gs,Ps).invert());j.quaternion.copy(T);let $=Ki(Jn,Ii).multiply(Ki(l[Q.p].clone().normalize(),Ps).invert());vt.quaternion.copy(T).invert().multiply($),Et.quaternion.copy(nn).multiply($).invert().multiply(D.setFromAxisAngle(Ym,ne))}function Yt(W,Q,ft){let j=Zt=>zt[Zt]+(nt[Zt]||0);o.hips.position.set(j("x"),j("y"),j("z")),Rt(o.hips,j("pitch"),j("yaw"),j("roll"));let vt=Math.sin(W*2.1)*.012*j("breath");Rt(o.spine,j("spine")+vt*.4,j("spineYaw")*.5,0),Rt(o.chest,j("chest")-vt*.4,j("spineYaw")*.5,0),o.chest.scale.setScalar(1+vt*.7),Rt(o.neck,j("neck")*.62,j("neckYaw")*.5+ft.x*.45,0),Rt(o.head,j("neck")*.38+j("head")+ft.y,j("neckYaw")*.5+j("headYaw")+ft.x*.55,j("headRoll")),Rt(o.jaw,jt(j("jaw"),0,.85)*.95);for(let[Zt,fe]of[[1,"L"],[-1,"R"]])Rt(o["ear"+fe],0,0,Zt*j("ear")*.5+(fe==="R"?j("earR"):0)),Rt(o["ear"+fe+"2"],j("ear")*-.12,0,Zt*j("ear")*.8);Rt(o.tail,-j("tail")*.7,j("tailYaw"),0),Rt(o.tail2,-j("tail")*.3,j("tailYaw")*.8,0),r.updateMatrixWorld(!0);for(let Zt in ph)oe(Zt);r.updateMatrixWorld(!0),c.update(),gt-=Q,gt<0&&(gt=2+Math.random()*4,pt=1),pt=Math.max(0,pt-Q*6.5);let Et=Math.max(jt(j("lid")),Math.sin(jt(pt)*Math.PI));tt.forEach(([Zt,fe])=>{Zt.rotation.x=Nt(-1.28,.62,Et)-0,fe.rotation.x=Nt(.8,.45,Et)}),Z.forEach(Zt=>Zt.userData.glint.visible=Et<.55),ot(jt(j("tongue")),jt(j("lick")),W);let At=d.uniforms.uB.value,ne=c.boneMatrices;for(let Zt=0;Zt<At.length;Zt++)At[Zt].fromArray(ne,Zt*16)}let Ot=g,Pt=Ot.count,Lt=.22,Bt=new Map,Wt=(W,Q,ft)=>(W+64)*16384+(Q+64)*128+(ft+64),L=new Uint8Array(Pt),w=new Set([Ei.earL,Ei.earL2,Ei.earR,Ei.earR2]);for(let W=0;W<Pt;W++){let Q=Ot.F[W*12],ft=Ot.F[W*12+1],j=Ot.F[W*12+2],vt=Wt(Math.floor(Q/Lt),Math.floor(ft/Lt),Math.floor(j/Lt)),Et=Bt.get(vt);Et||Bt.set(vt,Et=[]),Et.push(W);let At=Ot.BB[W*8];L[W]=w.has(At)?3:At===Ei.head||At===Ei.jaw?2:ft<1.62?1:0}let at=m.geometry.attributes.aCut,Ct=h.map(W=>new Float32Array(W.P.length)),_t=()=>{at.needsUpdate=!0};function Gt(){let W=c.boneMatrices;h.forEach((Q,ft)=>{let j=Ct[ft],vt=Q.P;for(let Et=0,At=vt.length/3;Et<At;Et++){let ne=vt[Et*3],Zt=vt[Et*3+1],fe=vt[Et*3+2],Ee=0,ze=0,nn=0;for(let Je=0;Je<4;Je++){let be=Q.SW[Et*4+Je];if(!be)continue;let _e=Q.SI[Et*4+Je]*16;Ee+=be*(W[_e]*ne+W[_e+4]*Zt+W[_e+8]*fe+W[_e+12]),ze+=be*(W[_e+1]*ne+W[_e+5]*Zt+W[_e+9]*fe+W[_e+13]),nn+=be*(W[_e+2]*ne+W[_e+6]*Zt+W[_e+10]*fe+W[_e+14])}j[Et*3]=Ee,j[Et*3+1]=ze,j[Et*3+2]=nn}})}function Xt(W,Q,ft=0){let j=1e9,vt=null,Et=1e9,At=null;if(h.forEach((be,_e)=>{let Ce=Ct[_e],sn=be.I;for(let je=0;je<sn.length;je+=3){let gn=sn[je]*3,Ge=sn[je+1]*3,vn=sn[je+2]*3,Mn=Ce[gn],fn=Ce[gn+1],ii=Ce[gn+2],Jn=Ce[Ge]-Mn,gs=Ce[Ge+1]-fn,Ps=Ce[Ge+2]-ii,Ki=Ce[vn]-Mn,Ii=Ce[vn+1]-fn,T=Ce[vn+2]-ii,$=Q.y*T-Q.z*Ii,dt=Q.z*Ki-Q.x*T,ct=Q.x*Ii-Q.y*Ki,ht=Jn*$+gs*dt+Ps*ct,Ht=W.x-Mn,$t=W.y-fn,kt=W.z-ii;if(ft){let We=-(Ht*Q.x+$t*Q.y+kt*Q.z),Ye=Ht+Q.x*We,_n=$t+Q.y*We,re=kt+Q.z*We,Dn=Ye*Ye+_n*_n+re*re;Dn<Et&&(Et=Dn,At={q:_e,t:je,u:0,v:0,s:We})}if(Math.abs(ht)<1e-9)continue;let Jt=1/ht,de=(Ht*$+$t*dt+kt*ct)*Jt;if(de<0||de>1)continue;let ye=$t*Ps-kt*gs,Pe=kt*Jn-Ht*Ps,ce=Ht*gs-$t*Jn,we=(Q.x*ye+Q.y*Pe+Q.z*ce)*Jt;if(we<0||de+we>1)continue;let Ze=(Ki*ye+Ii*Pe+T*ce)*Jt;Ze>0&&Ze<j&&(j=Ze,vt={q:_e,t:je,u:de,v:we,s:Ze})}}),!vt&&ft&&Et<ft*ft&&(vt=At),!vt)return null;let ne=h[vt.q],Zt=Ct[vt.q],fe=[0,1,2].map(be=>ne.I[vt.t+be]*3),Ee=[1-vt.u-vt.v,vt.u,vt.v],ze=be=>Cn(...[0,1,2].map(_e=>fe.reduce((Ce,sn,je)=>Ce+be[sn+_e]*Ee[je],0))),nn=Cn(Zt[fe[0]],Zt[fe[0]+1],Zt[fe[0]+2]),Je=Cn(Zt[fe[1]],Zt[fe[1]+1],Zt[fe[1]+2]).sub(nn).cross(Cn(Zt[fe[2]],Zt[fe[2]+1],Zt[fe[2]+2]).sub(nn)).normalize();return Je.dot(Q)>0&&Je.negate(),{p:ze(Zt),n:Je,b:ze(ne.P),bn:ze(ne.N).normalize(),ear:ne.kind==="ear"}}function Mt(W,Q,ft,j=0){let{b:vt,bn:Et}=W,At=Math.ceil(Q/Lt),ne=Math.floor(vt.x/Lt),Zt=Math.floor(vt.y/Lt),fe=Math.floor(vt.z/Lt),Ee=Ot.cut,ze=0,nn=0,Je=0,be=0,_e=0;for(let Ce=-At;Ce<=At;Ce++)for(let sn=-At;sn<=At;sn++)for(let je=-At;je<=At;je++){let gn=Bt.get(Wt(ne+Ce,Zt+sn,fe+je));if(gn)for(let Ge of gn){let vn=Ot.F[Ge*12]-vt.x,Mn=Ot.F[Ge*12+1]-vt.y,fn=Ot.F[Ge*12+2]-vt.z;if(!(Math.sqrt(vn*vn+Mn*Mn+fn*fn)>Q*(.82+.18*(Ge*7919%97)/97))&&!(!W.ear&&Ot.NN[Ge*4]*Et.x+Ot.NN[Ge*4+1]*Et.y+Ot.NN[Ge*4+2]*Et.z<-20))if(j)Ee[Ge]<255&&(Ee[Ge]=Math.min(255,Ee[Ge]+j*255),ze++);else{let Jn=255*ft*(.93+.14*(Ge*104729%101)/101);Ee[Ge]>Jn+1&&(nn+=(Ee[Ge]-Jn)/255,Ee[Ge]=Jn,ze++,Je+=Ot.K[Ge*8],be+=Ot.K[Ge*8+1],_e+=Ot.K[Ge*8+2])}}}return ze&&_t(),{n:ze,am:nn,c:ze?[Je/ze/255,be/ze/255,_e/ze/255].map(Ce=>Ce*Ce):null}}function St(W){let Q=Math.abs(Ot.F[W*12]),ft=Ot.F[W*12+1],j=Ot.F[W*12+2],vt=L[W];return vt===3?.24:vt===2?ft>4.18&&ft<4.4&&j>1.68&&Q>.1&&Q<.56?.34:j>1.95&&ft<3.85?.2+.16*wt(1.95,2.25,j):.22:vt===1?Nt(.42,.27,wt(.35,1.62,ft)):.22}function Vt(W){let Q=Math.abs(Ot.F[W*12]),ft=Ot.F[W*12+1],j=Ot.F[W*12+2],vt=L[W];return vt===3?.26:vt===2?ft>4.12&&ft<4.4&&j>1.72&&Q>.08&&Q<.6?.42:j>1.95&&ft<3.85?.34:.2:vt===1?Nt(.5,.26,wt(.8,1.7,ft)):.17}function se(W,Q){let ft=Q?St:Vt,j=0,vt=Ot.cut;for(let Et=0;Et<Pt;Et++)if(Ot.F[Et*12+2]<W){let At=255*ft(Et)*(.93+.14*(Et*104729%101)/101);vt[Et]>At+1&&(vt[Et]=At,j++)}return j&&_t(),j}function Y(W){let Q=0,ft=Ot.cut;for(let j=0;j<Pt;j++)ft[j]<255&&(ft[j]=Math.min(255,ft[j]+W*255),Q++);return Q&&_t(),Q}function yt(){let W=[0,0,0,0],Q=[0,0,0,0];for(let ft=0;ft<Pt;ft+=5)Q[L[ft]]++,Ot.cut[ft]<190&&W[L[ft]]++;return W.map((ft,j)=>ft/Math.max(1,Q[j]))}function Dt(W){for(let Q=W;Q<Pt;Q++){let ft=Ot.F[Q*12],j=Ot.F[Q*12+1],vt=Ot.F[Q*12+2],Et=Math.floor(ft/Lt),At=Math.floor(j/Lt),ne=Math.floor(vt/Lt),Zt=1e9,fe=-1;for(let Ee=0;Ee<2&&fe<0;Ee++)for(let ze=-Ee;ze<=Ee;ze++)for(let nn=-Ee;nn<=Ee;nn++)for(let Je=-Ee;Je<=Ee;Je++){let be=Bt.get(Wt(Et+ze,At+nn,ne+Je));if(be)for(let _e of be){if(_e>=W)break;let Ce=Ot.F[_e*12]-ft,sn=Ot.F[_e*12+1]-j,je=Ot.F[_e*12+2]-vt,gn=Ce*Ce+sn*sn+je*je;gn<Zt&&(Zt=gn,fe=_e)}}fe>=0&&(Ot.cut[Q]=Ot.cut[fe])}_t()}let Ft={spreadCut:Dt,pose:Gt,pick:Xt,trim:Mt,styleTo:se,growAll:Y,trimmed:yt,cut:Ot.cut,cutDirty:_t,group:u,root:r,B:o,cur:zt,off:nt,skel:c,fur:m,furMat:d,skins:_,clothes:ut,eyes:Z,solve:Yt,strands:g,to(W,Q,ft){for(let j in hs){let vt=W[j]??hs[j];zt[j]=ke(zt[j],vt,Q,ft)}},snap(W){Object.assign(zt,hs,W)},outfit(W){d.uniforms.uOutfit.value=W,ut.forEach((Q,ft)=>Q.visible=ft+1===W),Tt.visible=W===3},world(W,Q=Cn()){return Q.setFromMatrixPosition(o[W].matrixWorld)}};if(n==="boy"){r.scale.setScalar(1.05);for(let W of["earL","earR"])o[W].scale.setScalar(1.14)}return Ft.outfit(0),Ft.solve(0,.016,{x:0,y:0}),Ft}var Cn,qm,Ym,QE,QM,_r,hs,cs,tn,ph,Km,Af=Qn(()=>{os();Ts();uh();Ef();Gm();wf();Cn=(i=0,t=0,e=0)=>new J(i,t,e),qm=()=>new Hn,Ym=Cn(1,0,0),QE=Cn(0,1,0),QM=Cn(0,0,1),_r=(i,t)=>Cn(i[0]-t[0],i[1]-t[1],i[2]-t[2]),hs={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},cs=i=>({...hs,...i}),tn={stand:hs,sit:cs({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:cs({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:cs({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:cs({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:cs({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:cs({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:cs({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:cs({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:cs({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:cs({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},ph={};for(let i of["L","R"])ph["F"+i]={u:"f"+i+"u",l:"f"+i+"l",p:"f"+i+"p",par:"chest",sole:[i==="L"?.52:-.52,0,.66],kn:-1},ph["H"+i]={u:"h"+i+"u",l:"h"+i+"l",p:"h"+i+"p",par:"hips",sole:[i==="L"?.52:-.52,0,-1.52],kn:1};Km=null});function Qm(i,t){let e=t.S,n=t.sugar.pos,s=t.sugar.st,r=Sr(),a={yaw:0,speed:0,vyaw:0,gait:0,act:null,rest:null,restT:0,goal:null,plan:1,stuck:0,steer:0,steerT:0,ground:0,happy:.5,pet:0,pant:0,jy:0,hist:[]},o={x:0,y:0,r:0,t:0,mode:"sugar",rx:0,ry:0,roll:0},l=Math.random()*9,c=0,h=0,u=Sr(),p=Sr(),f=Sr(),g=Sr(),_=()=>Math.hypot(n.x-r.x,n.z-r.z),d=G=>{let K=_();return jt(1-(K-5)/16)*G},m=(G,K,B)=>(g.set(G,0,K),t.push(g,B),Math.hypot(g.x-G,g.z-K)),v=(G,K)=>m(G,K,0)<.05&&m(G,K,Math.PI/2)<.05;function A(G){a.act={n:G,t:0,k:-1},G==="shake"&&d(1)>.2&&e.shake(d(.6))}let S=(G,K,B={})=>{a.goal={x:G,z:K,t:0,stop:.5,...B},a.rest=null,a.act=null,a.stuck=0};function P(G,K){let B=t.viewYaw()+Math.PI;for(let q=0;q<30;q++){let rt=q<18?t.cam.aspect<1?1.05:1.5:2.3,xt=B+Yn(-rt,rt),mt=Yn(G,K),lt=n.x+Math.sin(xt)*mt,E=n.z+Math.cos(xt)*mt;if(v(lt,E))return[lt,E]}return null}let b=(G,K)=>{let B=G-n.x,q=K-n.z;return Math.abs(No(Math.atan2(B,q)-t.viewYaw()))<.75&&Math.hypot(B,q)>1.5},x=()=>{a.rest=s.rest==="sleep"?"sleep":Math.random()<.65?"sit":"lie",a.restT=Yn(3,6.5)};function y(){let G=["sniff","sniff","shake","lick","wash","roll","dig","bow","hop"].filter(B=>!a.hist.includes(B)),K=G[Math.random()*G.length|0];a.hist.push(K),a.hist.length>3&&a.hist.shift(),A(K)}function I(){let G=t.W();if(G.fixed){if(Math.random()<.5)x();else{let q=["lick","shake","wash","bow"][Math.random()*4|0];a.rest=null,A(q)}a.plan=Yn(1,3);return}let K=_(),B=Math.random();if(K>9.5){M();return}if(s.rest==="sleep"&&B<.7){x();return}if(B<.26){let q=P(3.8,7.5);q&&S(...q,{cb:y})}else if(B<.42)y();else if(B<.6)x();else if(B<.74&&Math.abs(s.speed)<1&&!s.act){let q=s.yaw+(Math.random()<.5?1:-1)*Yn(.7,1.5),rt=n.x+Math.sin(q)*4.1,xt=n.z+Math.cos(q)*4.1;v(rt,xt)&&S(rt,xt,{face:()=>n,cb:()=>A(Math.random()<.55?"sniff":"bow")})}else if(B<.9){let q=G.items.find(rt=>rt.roll&&!rt.held);q&&Math.hypot(q.x-n.x,q.z-n.z)<15&&S(q.x,q.z,{ball:q,run:Math.random()<.6,stop:2.1})}else{let q=G.water;if(q&&Math.hypot(q.x-r.x,q.z-r.z)<16&&Math.hypot(q.x-n.x,q.z-n.z)>4.5){let rt=Math.atan2(r.x-q.x,r.z-q.z);S(q.x+Math.sin(rt)*3.02,q.z+Math.cos(rt)*3.02,{face:()=>q,stop:.25,cb:()=>A("drink")})}}a.plan=Yn(.3,1.6)}function M(){a.act=null;let G=Math.random()<.5?1:-1;S(n.x,n.z,{follow:1,side:G,stop:.9})}function O(G){let K=a.goal,B=null,q=0,rt=_();if(!t.W().fixed&&rt>13&&!(K&&K.follow)&&a.act?.n!=="hop"&&M(),a.goal){let lt=a.goal;if(lt.t+=G,lt.follow){let H=t.viewYaw()+Math.PI+lt.side*.8;lt.x=n.x+Math.sin(H)*4.4,lt.z=n.z+Math.cos(H)*4.4}if(lt.ball&&(lt.x=lt.ball.x,lt.z=lt.ball.z,lt.ball.held)){a.goal=null;return}let E=Math.hypot(lt.x-r.x,lt.z-r.z);if(E<lt.stop||lt.follow&&rt<5.2&&Math.abs(s.speed)<1&&!b(r.x,r.z)){if(a.speed=ke(a.speed,0,12,G),lt.ball){let R=lt.ball,N=Yn(7,14),C=Math.atan2(R.x-r.x,R.z-r.z)+Yn(-.4,.4);R.vx=Math.sin(C)*N,R.vz=Math.cos(C)*N,d(1)>.1&&e.boing(),a.happy=1,a.goal=null,a.plan=Yn(.1,.5),Math.random()<.6&&S(R.x,R.z,{ball:R,run:!0,stop:2.1});return}let H=0;if(lt.face){let R=lt.face();H=No(Math.atan2(R.x-r.x,R.z-r.z)-a.yaw),a.yaw+=H*Math.min(1,G*8)}Math.abs(H)<.12&&(a.goal=null,a.plan=lt.follow?Yn(.4,1.6):Yn(.6,2),lt.cb&&lt.cb());return}if(lt.t>(lt.follow?1e9:9)||a.stuck>1.3){a.goal=null,a.plan=.2,a.stuck=0;return}if(B=Math.atan2(lt.x-r.x,lt.z-r.z),a.steerT-=G,a.steerT<0){a.steerT=.12;let H=1e9,R=0;for(let N of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9]){let C=B+N,U=Math.sin(C),ot=Math.cos(C),ut=Math.abs(N)*.55+Math.abs(N-a.steer)*.25;E>1.7&&(ut+=m(r.x+U*1.5,r.z+ot*1.5,C)*4),E>3.4&&(ut+=m(r.x+U*3.1,r.z+ot*3.1,C)*2);let Tt=r.x+U*2-n.x,zt=r.z+ot*2-n.z,nt=Math.hypot(Tt,zt);nt<2.7&&E>1.5&&(ut+=(2.7-nt)*1.5),b(r.x+U*2,r.z+ot*2)&&E>2&&(ut+=.7),ut<H&&(H=ut,R=N)}a.steer=R}B+=a.steer,q=lt.follow?jt(Math.max(E*1.25,Math.abs(s.speed)*(E>2.2?1.12:.9)),2.6,21):Math.min(lt.run?11:5.2,1.8+E*2.4)}if(B!=null){let lt=No(B-a.yaw),E=q>9?5.5:6.5;a.vyaw=ke(a.vyaw,jt(lt*7,-E,E),13,G),a.yaw+=a.vyaw*G,q*=Nt(.22,1,wt(-.2,.75,Math.cos(lt)))}else a.vyaw=ke(a.vyaw,0,12,G);a.speed=ke(a.speed,q,q>a.speed?5:9,G),Math.abs(a.speed)<.03&&(a.speed=0);let xt=r.x,mt=r.z;if(r.x+=Math.sin(a.yaw)*a.speed*G,r.z+=Math.cos(a.yaw)*a.speed*G,!t.W().fixed){if(t.push(r,a.yaw),s.jumpY<1.5)for(let lt=0;lt<2;lt++)for(let E of[1.05,-1.05])for(let H of[1.05,-1.05]){let R=r.x+Math.sin(a.yaw)*E-n.x-Math.sin(s.yaw)*H,N=r.z+Math.cos(a.yaw)*E-n.z-Math.cos(s.yaw)*H,C=Math.hypot(R,N);if(C<2.15&&C>1e-4){let U=Math.min(2.15-C,14*G);r.x+=R/C*U,r.z+=N/C*U}}t.push(r,a.yaw)}if(a.goal&&a.speed>1){let lt=Math.hypot(r.x-xt,r.z-mt);a.stuck=lt<a.speed*G*.3?a.stuck+G:Math.max(0,a.stuck-G)}if(rt>34&&!t.W().fixed){let lt=P(9,12);lt&&Math.abs(No(Math.atan2(lt[0]-n.x,lt[1]-n.z)-t.viewYaw()))<1.4&&X(...lt)}}function X(G,K,B){r.x=G,r.z=K,a.ground=r.y=t.ground(G,K),a.yaw=B??Math.atan2(n.x-G,n.z-K),a.speed=0,a.goal=a.act=null,a.jy=0,u.copy(r),p.set(0,0,0)}function k(){let G=t.W();if(a.rest="sit",a.restT=Yn(2.5,4),a.plan=1,G.fixed)X(G.pal.x,G.pal.z);else{let K=s.yaw,B=[.62,-.62,.95,-.95,.3,-.3,1.4,-1.4].map(q=>{let rt=t.viewYaw()+Math.PI+q;return[n.x+Math.sin(rt)*4.6,n.z+Math.cos(rt)*4.6]}).find(q=>v(...q))||P(4,8)||[n.x+4,n.z];X(...B,K)}i.snap(tn.sit)}function Z(G){let K=i.off,B=(nt,bt)=>{K[nt]=(K[nt]||0)+bt};for(let nt in K)K[nt]=0;let q=a.act,rt=a.speed/1.05,xt=jt(Math.abs(rt)/2.2),mt=wt(8,15,rt),lt=a.rest?tn[a.rest]:hs,E=a.rest?5:9,H=Nt(1.15+Math.min(Math.abs(rt),8)*.13,3.35,mt),R=Nt(.62,.42,mt);if(a.gait=(a.gait+H*G*(xt>0?1:0))%1,xt>0){let nt=Math.min(2.25,Math.abs(rt)*R/H);for(let et in Jm){let F=(a.gait+Nt(Jm[et],jM[et],wt(4,9,rt)))%1,it,st=0,gt;if(F<R)it=.5-F/R,gt=Nt(-.05,.35*(et[0]==="H"?1.2:1),wt(.55,1,F/R));else{let pt=(F-R)/(1-R);it=-.5+pt*pt*(3-2*pt),st=Math.sin(Math.PI*Math.pow(pt,.8))*Nt(.42,.85,mt),gt=Nt(.9,-.15,pt)}B(et+"z",it*nt*xt+(et[0]==="F"?.12*mt:0)),B(et+"y",st*xt),B(et+"a",gt*xt)}let bt=a.gait*Rf*2;B("y",(Math.sin(bt)*Nt(.045,.12,mt)-.1*mt)*xt),B("pitch",Math.sin(bt*(mt>.5?.5:1)+1)*Nt(.015,.055,mt)*xt),B("roll",Math.sin(a.gait*Rf)*.035*xt*(1-mt)),B("spineYaw",Math.sin(a.gait*Rf)*.05*xt+jt(a.vyaw*.06,-.3,.3)),B("neck",Nt(.12,.28,mt)*xt+Math.sin(bt+1)*.03*xt),B("head",-.16*mt*xt),B("ear",(Math.sin(bt+2)*.22+.12)*mt),B("jaw",.32*mt),B("tongue",.55*mt);let D=Math.floor(a.gait*4);if(D!==c){c=D;let et=d(Nt(.35,.6,mt));et>.05&&e.step(et)}}a.happy=ke(a.happy,.4,.12,G);let N=a.rest==="sleep",C=N?0:a.happy+mt*.4,U=Nt(8,16,jt(a.happy));if(B("tail",.25*a.happy),B("tailYaw",Math.sin(l*U)*C*.75),a.happy>.7&&B("spineYaw",Math.sin(l*U)*.035*a.happy),a.pant=ke(a.pant,!q&&!N&&(a.rest==="sit"||a.happy>.75)?1:0,3,G),a.pant>.05){let nt=Math.sin(l*14);B("jaw",(.55+.06*nt)*a.pant),B("tongue",(.58+.05*nt)*a.pant),B("chest",.008*nt*a.pant)}if(f.multiplyScalar(Math.exp(-7*G)),a.jy=0,q){q.t+=G;let nt=q.t,bt=ZM[q.n],D=wt(0,.18,nt)*(1-wt(bt-.2,bt,nt)),et=(F,it)=>{let st=Math.floor(nt*F);st!==q.k&&(q.k=st,d(1)>.3&&it())};if(q.n==="shake"){let F=Math.sin(nt*44),it=Math.sin(nt*44-1.1),st=D*(1-nt/bt*.4);B("roll",it*.2*st),B("headRoll",F*.62*st),B("neckYaw",Math.sin(nt*44-.4)*.16*st),B("ear",Math.abs(F)*1.1*st),B("spineYaw",it*.1*st),B("tailYaw",it*.8*st),B("lid",.8*D),f.set(Math.cos(a.yaw)*F,.18,-Math.sin(a.yaw)*F).multiplyScalar(.75*st)}else if(q.n==="lick"){let F=nt%1/1;B("jaw",.28*Math.sin(F*Math.PI)*D),B("lick",Math.sin(F*Math.PI)**1.5*D),B("tongue",.5*Math.sin(F*Math.PI)*D),B("head",-.06*D)}else if(q.n==="wash"){lt=tn.wash,E=7;let F=Math.sin(nt*11);B("FRy",F*.2),B("FRz",Math.cos(nt*11)*.1),B("head",.16*F),B("headRoll",.08*F),B("lid",.75*D),B("lick",Math.max(0,Math.sin(nt*5.5))*.5),B("jaw",.1)}else if(q.n==="roll"){if(lt=nt<.45?tn.lie:nt<bt-.5?tn.belly:tn.lie,E=nt<.45?9:7,lt===tn.belly){let F=Math.sin((nt-.9)*7);B("roll",F*.42),B("spineYaw",Math.cos((nt-.9)*7)*.24);for(let[it,st]of[["FL",0],["FR",2],["HL",1],["HR",3]])B(it+"y",Math.sin(nt*8+st)*.22),B(it+"z",Math.cos(nt*7+st)*.2);B("ear",-.4)}a.happy=1}else if(q.n==="dig"){lt=tn.dig;let F=nt*17;B("FLz",.75+.55*Math.sin(F)),B("FLy",Math.max(0,Math.cos(F))*.5),B("FRz",.75-.55*Math.sin(F)),B("FRy",Math.max(0,-Math.cos(F))*.5),B("chest",.03*Math.sin(F)),B("roll",.03*Math.cos(F)),et(5.4,()=>e.scratch())}else if(q.n==="sniff")lt=tn.eat,E=6,B("neck",-.36+.05*Math.sin(nt*13)),B("head",.05*Math.sin(nt*17)),B("headYaw",.2*Math.sin(nt*2.6));else if(q.n==="drink"){if(lt=tn.eat,E=8,nt>.45){let F=Math.max(0,Math.sin(nt*20));B("jaw",.16+.1*F),B("tongue",.1+.32*F),B("head",.05*F),et(3.2,()=>e.lap())}}else if(q.n==="bow")lt=tn.play,E=9,B("tailYaw",Math.sin(l*17)*.5),B("y",Math.abs(Math.sin(nt*7))*.06),a.happy=1;else if(q.n==="hop"){let F=jt((nt-.14)/.5);nt<.14?B("y",-.45*wt(0,.12,nt)):F<1?(lt=tn.jump,E=16,a.jy=2.1*4*F*(1-F),B("ear",(F-.5)*1.2)):B("y",-.3*(1-wt(.64,.75,nt))),a.happy=1}if(nt>bt){if(a.act=null,q.n==="drink")A("lick");else if(q.n==="bow"&&!t.W().fixed&&Math.random()<.6){let F=P(5,8);F&&S(...F,{run:!0})}}}if(N&&(B("y",Math.sin(l*1.6)*.02),B("chest",Math.sin(l*1.6)*.03)),a.pet>0){a.pet-=G;let nt=wt(0,.3,a.pet);B("lid",.75*nt),B("headRoll",.13*Math.sin(l*3)*nt),B("head",-.08*nt),a.happy=1}if(o.t-=G,o.t<0){o.t=Yn(1.4,3.8);let nt=Math.random();o.mode=nt<.55?"sugar":nt<.75?"cam":"rand",o.rx=Yn(-.7,.7),o.ry=Yn(-.15,.15),o.roll=Math.random()<.3?Math.random()<.5?-.26:.26:0}let ot=0,ut=0;if(!q&&!N&&a.pet<=0&&xt<.5){if(o.mode==="rand")ot=o.rx,ut=o.ry;else{let nt=i.world("head",Sr()),bt=o.mode==="cam"?t.cam.position:t.head(),D=bt.x-nt.x,et=bt.z-nt.z,F=No(Math.atan2(D,et)-a.yaw);Math.abs(F)<2&&(ot=jt(F,-1.05,1.05),ut=-jt(Math.atan2(bt.y-nt.y,Math.hypot(D,et)),-.5,.6)*.8)}B("headRoll",o.roll*(1-xt))}o.r=ke(o.r,K.headRoll||0,q?40:6,G),K.headRoll=o.r,o.x=ke(o.x,ot,5,G),o.y=ke(o.y,ut,5,G),a.ground=ke(a.ground,t.ground(r.x,r.z),14,G),r.y=a.ground,i.root.position.set(r.x,r.y+a.jy,r.z),i.root.rotation.y=a.yaw,i.to(lt,E,G),i.solve(l,G,o);let Tt=Sr().subVectors(i.root.position,u).divideScalar(Math.max(G,.004));u.copy(i.root.position),Tt.length()>60&&Tt.set(0,0,0),p.lerp(Tt,1-Math.exp(-9*G));let zt=i.furMat.uniforms;zt.uSway.value.set(-p.x*.022+Math.sin(l*1.2+2)*.012,-p.y*.02,-p.z*.022).add(f),zt.uPet.value.w=ke(zt.uPet.value.w,a.pet>.3?1:0,10,G)}function tt(G){if(l+=G,a.rest&&(a.restT-=G,a.restT<0&&!(a.rest==="sleep"&&s.rest==="sleep")&&(a.rest=null,a.plan=Yn(.2,.8))),!a.goal&&!a.act&&!a.rest&&a.pet<=0&&(a.plan-=G,a.plan<0&&(t.playing()?I():x())),!t.W().fixed&&t.playing()&&!a.goal&&a.pet<=0&&_()<11&&b(r.x,r.z)){if(a.way=(a.way||0)+G,a.way>.7){a.way=0;let K=P(4,6.5);K&&S(...K,{run:!0})}}else a.way=0;O(G),(a.goal||a.speed>1)&&(a.rest=null),Z(G)}return{D:i,pos:r,b:a,enter:k,update:tt,act:A,pet(){a.pet=1.4,a.goal=null,a.rest==="sleep"&&(a.rest="lie")}}}var Rf,Sr,No,Yn,Jm,jM,ZM,jm=Qn(()=>{os();Af();Ts();Rf=Math.PI*2,Sr=(i=0,t=0,e=0)=>new J(i,t,e),No=i=>Math.atan2(Math.sin(i),Math.cos(i)),Yn=(i,t)=>i+Math.random()*(t-i),Jm={HL:0,FL:.25,HR:.5,FR:.75},jM={HL:0,FL:.5,HR:.5,FR:1},ZM={shake:1.35,lick:2,wash:3.2,roll:3.6,dig:2.4,drink:2.8,sniff:1.9,bow:2.2,hop:.75}});function Ai(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Uo.copy(t),Uo[n]=0,Uo.normalize();let c=.5*a/(a+o),h=1-Uo.angleTo(i)/l;return Math.sign(Uo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Uo,As,Cf=Qn(()=>{os();Uo=new J;As=class i extends Un{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new J,c=new J,h=new J(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new J,d=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/g)){case 0:_.set(1,0,0),f[v+0]=Ai(_,c,"z","y",r,n),f[v+1]=1-Ai(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Ai(_,c,"z","y",r,n),f[v+1]=1-Ai(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Ai(_,c,"x","z",r,t),f[v+1]=Ai(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Ai(_,c,"x","z",r,t),f[v+1]=1-Ai(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Ai(_,c,"x","y",r,t),f[v+1]=1-Ai(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Ai(_,c,"x","y",r,t),f[v+1]=1-Ai(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Zm(i){let t=[],e={col:t,gifts:[],items:[]},n=(D,et,F,it,st,gt={})=>{let pt=new Kt(D,et);return pt.position.set(F,it,st),pt.castShadow=gt.cast!==!1,pt.receiveShadow=!0,gt.ry&&(pt.rotation.y=gt.ry),(gt.p||i).add(pt),pt},s=(D,et,F,it,st,gt,pt,Rt={})=>n(Rt.r?new As(D,et,F,4,Rt.r):new Un(D,et,F),it,st,gt,pt,Rt),r=pi(128,128,D=>{let et=D.createRadialGradient(64,64,6,64,64,64);et.addColorStop(0,"rgba(0,0,0,.62)"),et.addColorStop(.55,"rgba(0,0,0,.32)"),et.addColorStop(1,"rgba(0,0,0,0)"),D.fillStyle=et,D.fillRect(0,0,128,128)}),a=(D,et,F,it,st=.7,gt=.02)=>{let pt=new Kt(new qe(F,it),new ei({map:r,transparent:!0,opacity:st,depthWrite:!1,color:1707270}));return pt.rotation.x=-Math.PI/2,pt.position.set(D,gt,et),pt.renderOrder=1,i.add(pt),pt};e.blob=a;let o=(D,et,F,it,st)=>{let pt=et/4,Rt=5;for(let V=0;V<4;V++)for(let oe=0;oe<4;oe++)for(let Yt=0;Yt<Rt;Yt++){D.save(),D.translate(V*pt+pt/2,oe*pt+pt/2),V+oe&1&&D.rotate(Math.PI/2);let Ot=-pt/2+Yt*pt/Rt,Pt=it(),Lt=st?70+it()*25:0;D.fillStyle=st?`rgb(${Lt+70},${Lt+70},${Lt+70})`:`hsl(${26+Pt*6},${56+it()*12}%,${40+it()*13}%)`,D.fillRect(-pt/2,Ot,pt,pt/Rt),D.globalAlpha=st?.25:.16;for(let Bt=0;Bt<26;Bt++){D.strokeStyle=it()<.6?"#4a2408":"#ffd79a",D.lineWidth=.6+it()*1.6,D.beginPath();let Wt=Ot+it()*pt/Rt,L=(it()-.5)*7;D.moveTo(-pt/2,Wt),D.bezierCurveTo(-pt/6,Wt+L,pt/6,Wt-L,pt/2,Wt+(it()-.5)*4),D.save(),D.stroke(),D.restore()}D.globalAlpha=1,D.fillStyle=st?"#ddd":"rgba(50,22,6,.75)",D.fillRect(-pt/2,Ot,pt,1.6),D.fillRect(-pt/2,-pt/2,1.6,pt),D.restore()}},l=pi(1024,1024,(D,et,F,it)=>o(D,et,F,it,!1),[5.2,4]),c=Pf(pi(512,512,(D,et,F,it)=>o(D,et,F,it,!0),[5.2,4])),h=n(new qe(qs.x*2,qs.z*2),Qe({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=pi(512,512,(D,et,F,it)=>{D.fillStyle="#e6dbc9",D.fillRect(0,0,et,F);for(let st=0;st<9e3;st++)D.fillStyle=`rgba(${it()<.5?"255,250,240":"150,130,105"},.05)`,D.fillRect(it()*et,it()*F,3,3)},[6,3]),p=Qe({map:u,roughness:.95}),f=Qe({color:16052198,roughness:.55}),g=26,_=(D,et,F,it)=>{let st=n(new qe(D,g),p,et,g/2,F,{cast:!1});st.rotation.y=it;let gt=new Te;gt.position.set(et,0,F),gt.rotation.y=it,i.add(gt),s(D,1.5,.35,f,0,.75,.17,{p:gt,cast:!1}),s(D,.35,.25,f,0,8.6,.12,{p:gt,cast:!1});for(let pt=0;pt<D/5-1;pt++){let Rt=-D/2+5*(pt+.5)+D%5/2;s(3.9,.12,.12,f,Rt,7.6,.06,{p:gt,cast:!1}),s(3.9,.12,.12,f,Rt,2.4,.06,{p:gt,cast:!1}),s(.12,5.2,.12,f,Rt-1.95,5,.06,{p:gt,cast:!1}),s(.12,5.2,.12,f,Rt+1.95,5,.06,{p:gt,cast:!1})}return gt},d=[_(52,0,-20,0)],m=[_(40,26,0,-Math.PI/2)],v=[_(40,-26,0,Math.PI/2)],A=[_(52,0,20,Math.PI)];e.cut=D=>{let et=(F,it)=>F.forEach(st=>st.visible=it);et(d,D.z>-19.9),et(A,D.z<19.9),et(m,D.x<25.8),et(v,D.x>-25.8)};let S=n(new qe(52,40),Qe({color:16183784,roughness:1}),0,g,0,{cast:!1});S.rotation.x=Math.PI/2;let P=pi(512,512,(D,et,F,it)=>{let st=D.createLinearGradient(0,0,0,F);st.addColorStop(0,"#bfe3f7"),st.addColorStop(.5,"#f3f8f2"),st.addColorStop(.62,"#b9d3a0"),st.addColorStop(1,"#6f9a5a"),D.fillStyle=st,D.fillRect(0,0,et,F);for(let Rt=0;Rt<130;Rt++)D.fillStyle=`hsla(${80+it()*40},${22+it()*20}%,${45+it()*35}%,.55)`,D.beginPath(),D.arc(it()*et,F*(.52+.5*it()),12+it()*34,0,7),D.fill();for(let Rt=0;Rt<26;Rt++)D.fillStyle="rgba(255,255,230,.35)",D.beginPath(),D.arc(it()*et,F*(.35+.5*it()),5+it()*14,0,7),D.fill();let gt=document.createElement("canvas");gt.width=gt.height=22;let pt=gt.getContext("2d");pt.imageSmoothingQuality="high",pt.drawImage(D.canvas,0,0,22,22),D.imageSmoothingEnabled=!0,D.imageSmoothingQuality="high",D.drawImage(gt,0,0,et,F)}),b=new Te;b.position.set(25.9,14,2),b.rotation.y=-Math.PI/2,i.add(b),m.push(b),n(new qe(17,14),new ei({map:P,color:new ie(1.7,1.65,1.55)}),0,0,.02,{p:b,cast:!1});for(let[D,et,F,it]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(F,it,.6,f,D,et,.2,{p:b,cast:!1});let x=Qe({color:15326411,roughness:1,side:Ie});for(let D of[-1,1]){let et=new qe(5.6,21,60,1),F=et.attributes.position;for(let it=0;it<F.count;it++)F.setZ(it,.9+.38*Math.sin(F.getX(it)*6.2)+.15*Math.sin(F.getX(it)*13));et.computeVertexNormals(),n(et,x,D*10.6,-2.8,.1,{p:b,cast:!1})}let y=n(new Ne(.16,.16,29,10),Qe({color:9071173,roughness:.5}),0,8.1,1,{p:b});y.rotation.z=Math.PI/2;let I=pi(512,512,(D,et,F,it)=>{let st=D.createRadialGradient(et*.45,F*.35,20,et/2,F/2,et*.75);st.addColorStop(0,"#7fcfc8"),st.addColorStop(1,"#43aaa3"),D.fillStyle=st,D.fillRect(0,0,et,F)});{let D=[],et=[],F=[];for(let Rt=0;Rt<=40;Rt++){let V=Rt/40,oe=Math.min(1,Math.max(0,(V-.3)/.3))*Math.PI/2,Yt=4,Ot,Pt;V<.3?(Ot=.03,Pt=Nt(4.4,-3,V/.3)):V<.6?(Ot=.03+Yt*(1-Math.cos(oe)),Pt=-3-Yt*Math.sin(oe)):(Ot=.03+Yt+(V-.6)/.4*13,Pt=-7);for(let Lt of[-1,1])D.push(Lt*8.6,Ot,Pt),et.push(Lt*.5+.5,V);if(Rt<40){let Lt=Rt*2;F.push(Lt,Lt+1,Lt+2,Lt+2,Lt+1,Lt+3)}}let gt=new Be;gt.setAttribute("position",new xe(D,3)),gt.setAttribute("uv",new xe(et,2)),gt.setIndex(F),gt.computeVertexNormals();let pt=n(gt,Qe({map:I,roughness:.95,side:Ie}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},d.push(pt)}let M=(D,et)=>[pi(512,512,(F,it,st,gt)=>{F.fillStyle=D,F.fillRect(0,0,it,st);for(let pt=0;pt<32;pt++)for(let Rt=0;Rt<32;Rt++){let V=Rt*16+(pt&1?8:0),oe=pt*16+8,Yt=F.createRadialGradient(V,oe,1,V,oe,10);Yt.addColorStop(0,et),Yt.addColorStop(1,"rgba(0,0,0,.10)"),F.fillStyle=Yt,F.beginPath(),F.arc(V,oe,10,0,7),F.fill()}for(let pt=0;pt<16e3;pt++){F.strokeStyle=gt()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",F.beginPath();let Rt=gt()*it,V=gt()*st;F.moveTo(Rt,V),F.lineTo(Rt+gt()*6-3,V+gt()*6-3),F.stroke()}},[3,2]),Pf(pi(256,256,(F,it,st)=>{F.fillStyle="#000",F.fillRect(0,0,it,st);for(let gt=0;gt<16;gt++)for(let pt=0;pt<17;pt++){let Rt=pt*16+(gt&1?8:0),V=gt*16+8,oe=F.createRadialGradient(Rt,V,1,Rt,V,9);oe.addColorStop(0,"#fff"),oe.addColorStop(1,"#000"),F.fillStyle=oe,F.beginPath(),F.arc(Rt,V,9,0,7),F.fill()}},[6,4]))],O=(D,et)=>{let F=it=>(st,gt,pt,Rt)=>{st.fillStyle=it?"#333":D,st.fillRect(0,0,gt,pt),st.lineCap="round";for(let V=0;V<15e3;V++){let oe=Rt()*gt,Yt=Rt()*pt,Ot=Math.sin(oe*.02)*1.2+Math.cos(Yt*.023)*1.4+(Rt()-.5)*1.6,Pt=7+Rt()*12,Lt=Rt();st.globalAlpha=.55,st.strokeStyle=it?`rgb(${60+Lt*195|0},${60+Lt*195|0},${60+Lt*195|0})`:Lt<.45?"rgba(70,20,32,.55)":Lt<.8?D:et,st.lineWidth=1.4+Rt()*1.6;for(let Bt of[-gt,0,gt])for(let Wt of[-pt,0,pt])oe+Bt<-20||oe+Bt>gt+20||Yt+Wt<-20||Yt+Wt>pt+20||(st.beginPath(),st.moveTo(oe+Bt,Yt+Wt),st.quadraticCurveTo(oe+Bt+Math.cos(Ot)*Pt*.6,Yt+Wt+Math.sin(Ot)*Pt*.6,oe+Bt+Math.cos(Ot+.5)*Pt,Yt+Wt+Math.sin(Ot+.5)*Pt),st.stroke())}st.globalAlpha=1};return[pi(512,512,F(!1),[3,2]),Pf(pi(512,512,F(!0),[3,2]))]},X=(D,et,F,it,st,gt=0,pt=!1)=>{let[Rt,V]=(pt?O:M)(...st),oe=s(D,.16,et,Qe({map:Rt,bumpMap:V,bumpScale:pt?1.2:2,roughness:1,envMapIntensity:.4}),F,.08,it,{r:.07,ry:gt});return a(F,it,D*1.12,et*1.14,.5,.015),oe};X(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,X(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let k=Qe({color:3127728,roughness:.45,envMapIntensity:.7}),Z=new bn({color:14277858,roughness:.36,sheen:.25,sheenColor:new ie(1,1,1),side:Ie,envMapIntensity:1});e.satin=Z;let tt=(D,et,F,it,st,gt=0,pt=!0)=>{let Rt=new Te;Rt.position.set(D,gt,et),Rt.rotation.y=st,i.add(Rt);let V={p:Rt};s(F,it,F,k,0,it/2,0,{...V,r:.04});let oe=F*.17;s(F+.02,it+.005,oe,Z,0,it/2,0,V),s(oe,it+.005,F+.02,Z,0,it/2,0,V);let Yt=new Te;Yt.position.y=it,Rt.add(Yt);let Ot=Math.min(.5,it*.26);s(F+.1,Ot,F+.1,k,0,-Ot/2+.03,0,{p:Yt,r:.04}),s(F+.125,Ot+.01,oe,Z,0,-Ot/2+.032,0,{p:Yt}),s(oe,Ot+.01,F+.125,Z,0,-Ot/2+.032,0,{p:Yt});let Pt=dh(F*.4,Z,6,3);Pt.position.y=.05,Yt.add(Pt);let Lt=dh(F*.34,Z,6,3);Lt.rotation.x=Math.PI/2,Lt.position.set(0,it*.45,F/2+.03),Rt.add(Lt),gt<.3&&a(D,et,F*1.7,F*1.7,.75,e.matY+.01);let Bt={g:Rt,lid:Yt,x:D,z:et,s:F,h:it,r:F*.68,open:!1,t:0,base:gt};return gt<.3&&t.push({x:D,z:et,r:F*.66,h:it+gt+.6}),pt&&e.gifts.push(Bt),Bt};tt(-10.4,-13.2,3.3,3,-.28,.16),tt(-10.6,-13.4,2,2,.2,3.16,!1),tt(-17.6,-11.4,2.1,1.9,.32,.16),tt(-18,-15,2.8,3.4,.5,.16),tt(8.6,-15.6,2.2,1.8,.6,0);let G=pi(1024,512,(D,et,F,it)=>{D.fillStyle="#d9ae78",D.fillRect(0,0,et,F);for(let pt=0;pt<500;pt++)D.fillStyle="rgba(245,222,180,.13)",D.beginPath(),D.arc(it()*et,it()*F,30*it(),0,7),D.fill();let st=[],gt=0;for(;gt++<9e3&&st.length<430;){let pt=[it()*et,it()*F,11+it()*7];st.every(Rt=>Math.hypot(pt[0]-Rt[0],pt[1]-Rt[1])>pt[2]+Rt[2]+5)&&st.push(pt)}for(let[pt,Rt,V]of st){D.fillStyle="#a8692f",D.beginPath(),D.ellipse(pt,Rt,V*.75,V*.62,it()*3,0,7),D.fill(),D.strokeStyle="#22140c",D.lineWidth=5.5,D.lineCap="round";let oe=it()*7;for(let Yt=0;Yt<3;Yt++){let Ot=1+it()*.7;D.beginPath(),D.arc(pt+it()*2,Rt+it()*2,V*.88,oe,oe+Ot),D.stroke(),oe+=Ot+.5+it()*.4}}},[3,1]),K=16,B=-11.5,q=new Te;q.position.set(K,0,B),i.add(q);let rt=Qe({map:G,roughness:.85}),xt=new zs(3.3,1.05,22,64);{let D=xt.attributes.position;for(let et=0;et<D.count;et++){let F=D.getX(et),it=D.getY(et),st=Math.atan2(it,F),gt=1-.42*Math.exp(-((((st+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),pt=1+.03*Math.sin(st*9);D.setZ(et,D.getZ(et)*.95*pt*(D.getZ(et)>0?gt:1))}xt.computeVertexNormals()}let mt=n(xt,rt,0,.82,0,{p:q});mt.rotation.x=-Math.PI/2;let lt=n(new $e(3.1,40,16),Qe({color:13482136,roughness:1}),0,.32,0,{p:q});lt.scale.y=.16,a(K,B,12,12,.85),e.bed={x:K,z:B,r:4.2,in:2.2};let E=pi(256,256,(D,et,F,it)=>{D.fillStyle="#8f9aa3",D.fillRect(0,0,et,F);for(let st=0;st<et;st+=3)for(let gt=0;gt<F;gt+=3)D.fillStyle=`rgba(${it()<.5?"255,255,255":"30,35,45"},${it()*.16})`,D.fillRect(st,gt,3,2)},[4,2]),H=Qe({map:E,roughness:1,envMapIntensity:.4}),R=new Te;R.position.set(1,0,-16.4),i.add(R),d.push(R),s(15,2.2,6,H,0,1.9,0,{p:R,r:.4}),s(15,5,1.9,H,0,4.6,-2.2,{p:R,r:.7});for(let D of[-1,1])s(1.9,3.9,6.2,H,D*7.4,2.7,0,{p:R,r:.7}),s(6.3,1.5,4.9,H,D*3.2,3.5,.5,{p:R,r:.55});s(3,3,1.1,Qe({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:R,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,rt,4.4,5.2,-.6,{p:R,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let U=Qe({color:11104575,roughness:.6}),ot=new Te;ot.position.set(-24.3,0,6),ot.rotation.y=Math.PI/2,i.add(ot),v.push(ot);for(let D of[.3,4,7.7,11.4])s(11,.35,3,U,0,D,0,{p:ot});for(let D of[-5.4,5.4])s(.35,11.4,3,U,D,5.7,0,{p:ot});{let D=oi(4),et=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let F of[.5,4.2,7.9]){let it=-5;for(;it<3.3;)if(D()<.7){let st=.35+D()*.45,gt=2+D()*1;s(st,gt,2,Qe({color:et[D()*7|0],roughness:.8}),it+st/2,F+gt/2,.1,{p:ot}),it+=st+.04}else s(1.6,1.5,1.6,Qe({color:et[D()*7|0],roughness:.7}),it+1.6/2+.2,F+.75,0,{p:ot,r:.12}),it+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let D=new Te;D.position.set(-22,0,16.2),i.add(D),n(new Ne(1.7,1.3,2.8,28),Qe({color:15789026,roughness:.5}),0,1.4,0,{p:D}),n(new Ne(1.55,1.55,.1,24),Qe({color:3811870,roughness:1}),0,2.72,0,{p:D});let et=Qe({color:4158272,roughness:.5,side:Ie}),F=oi(9);for(let it=0;it<26;it++){let st=new qe(1.5,7+F()*4,4,12),gt=st.attributes.position,pt=st.parameters.height,Rt=.5+F()*1.1;for(let oe=0;oe<gt.count;oe++){let Yt=gt.getY(oe)/pt+.5,Ot=gt.getX(oe);gt.setXYZ(oe,Ot*Math.sin(Math.PI*Math.min(1,Yt*.93+.05))**.7,Yt*pt*Math.cos(Rt*Yt*.8),Yt*Yt*pt*.5*Rt+Math.abs(Ot)*.25)}st.computeVertexNormals();let V=n(st,et,0,2.6,0,{p:D});V.rotation.y=it*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let ut=(D,et,F,it)=>{let st=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(pt=>new Ut(...pt)),gt=n(new cr(st,48),new bn({color:F,roughness:.25,clearcoat:.8,side:Ie}),D,.05,et);return a(D,et,4.6,4.6,.9),t.push({x:D,z:et,r:1.05,h:1}),gt};ut(20.6,7.2,15311022),ut(20.6,11.4,6277055);let Tt=n(new Gi(1.24,40),new bn({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});Tt.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:Tt,level:1},e.food={x:20.6,z:7.2,level:.55},X(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let zt=new si(new $e(.13,7,5),Qe({color:10116910,roughness:.9}),260);zt.castShadow=zt.receiveShadow=!0,zt.frustumCulled=!1,i.add(zt),e.kib=zt,e.frames=[-5.5,1,7.5].map((D,et)=>{d.push(s(5,6,.3,et===1?Qe({color:5753795,roughness:.5}):f,D,14.5,-19.8,{cast:!1}));let F=n(new qe(4.2,5.2),new ei({color:16777215}),D,14.5,-19.62,{cast:!1});return d.push(F),F});let nt=(D,et,F,it,st,gt={})=>{et.traverse(Rt=>{Rt.isMesh&&(Rt.castShadow=Rt.receiveShadow=!0)}),et.position.set(F,gt.y0??st,it),i.add(et);let pt={name:D,o:et,x:F,z:it,y:gt.y0??st,r:st,vx:0,vz:0,vy:0,held:!1,sh:a(F,it,st*3.2,st*3.2,.75,.17),...gt};return e.items.push(pt),pt},bt=pi(256,128,(D,et,F)=>{D.fillStyle="#d9e24a",D.fillRect(0,0,et,F);let it=oi(2);for(let st=0;st<9e3;st++){D.strokeStyle=`rgba(${it()<.5?"255,255,190":"120,130,20"},.3)`,D.beginPath();let gt=it()*et,pt=it()*F;D.moveTo(gt,pt),D.lineTo(gt+it()*4-2,pt+it()*4-2),D.stroke()}D.strokeStyle="#fbfbf2",D.lineWidth=5,D.beginPath();for(let st=0;st<=et;st++)D.lineTo(st,F/2+Math.sin(st/et*Math.PI*4)*30);D.stroke()});nt("\u6CE2\u6CE2",new Kt(new $e(.55,32,22),Qe({map:bt,roughness:1})),4,6,.55,{roll:!0});{let D=new Te,et=Qe({color:15040402,roughness:.75}),F=new Wi;F.moveTo(0,-1.25),F.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),F.bezierCurveTo(.66,.7,.5,1.3,0,1.3),F.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),F.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let it=new Kt(new ro(F,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),et);it.rotation.x=-Math.PI/2,D.add(it);let st=new Kt(new zs(.52,.11,10,26,Math.PI),Qe({color:16117486,roughness:.7}));st.scale.set(1,.9,2.6),st.position.set(0,.12,-.35),D.add(st),D.rotation.y=.7,nt("\u62D6\u978B",D,-8,11,.5,{y0:.08})}{let D=new Te,et=Qe({color:15787212,roughness:.7}),F=new Kt(new ki(.17,1.1,8,16),et);F.rotation.z=Math.PI/2,D.add(F);for(let it of[-.65,.65])for(let st of[-.15,.15]){let gt=new Kt(new $e(.23,16,12),et);gt.position.set(it,0,st),D.add(gt)}nt("\u9AA8\u982D",D,10,13,.24)}{let D=new Te,et=[5753795,15986662,15044518];for(let F=0;F<3;F++){let it=[];for(let st=0;st<=40;st++){let gt=st/40,pt=gt*22+F*2.09;it.push(new J((gt-.5)*2.4,.12*Math.cos(pt),.12*Math.sin(pt)))}D.add(new Kt(new ns(new Vi(it),90,.105,7),Qe({color:et[F],roughness:1})))}for(let F of[-.9,.9]){let it=new Kt(new $e(.3,14,12),Qe({color:15986662,roughness:1}));it.position.x=F,D.add(it)}D.rotation.y=-.5,nt("\u7E69\u7D50",D,-3,1,.28,{y0:.42})}{let D=new Te,et=new Kt(new Ne(.85,.72,1.5,26,1,!0),Qe({color:16118508,roughness:.3,side:Ie}));D.add(et);let F=new Kt(new Gi(.72,26),et.material);F.rotation.x=Math.PI/2,F.position.y=-.75,D.add(F);let it=new Kt(new ki(.17,2,6,12),et.material);it.rotation.z=Math.PI/2,it.position.set(1.9,.4,0),D.add(it),D.traverse(st=>{st.isMesh&&(st.castShadow=!0)}),D.visible=!1,i.add(D),e.scoop=D}return e}var pi,Qe,Pf,qs,$m=Qn(()=>{os();Cf();wf();Ts();pi=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t,oi(i+t+5));let r=new _i(s);return r.colorSpace=xn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Mi,r.repeat.set(n[0],n[1])),r},Qe=i=>new hn(i),Pf=i=>(i.colorSpace=di,i),qs={x:26,z:20}});function t0(i){let t={x:999,z:999},e=new si(new Be,me({}),1);e.count=0,e.visible=!1;let n={root:i,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new Te,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,p,f={})=>{let g=new Kt(l,c);return g.position.set(h,u,p),g.castShadow=f.cast!==!1,g.receiveShadow=!0,f.ry&&(g.rotation.y=f.ry),(f.p||i).add(g),g},r=(l,c,h,u,p,f,g,_={})=>s(_.r?new As(l,c,h,4,_.r):new Un(l,c,h),u,p,f,g,_),a=kn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:n,add:s,box:r,blob:(l,c,h,u,p=.6,f=.02)=>{let g=new Kt(new qe(h,u),new ei({map:a,transparent:!0,opacity:p,depthWrite:!1,color:1182728}));return g.rotation.x=-Math.PI/2,g.position.set(l,f,c),g.renderOrder=1,i.add(g),g}}}function e0(i){let{W:t,add:e,box:n,blob:s}=t0(i),r=-8.5,a=oi(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=(R,N)=>Math.hypot(R-t.pal.x,N-t.pal.z)<1?t.pal.y:0,t.floor=r,t.pal={x:-8.5,z:-2.5,y:.5};{let R=t.stool=new Te;R.position.set(t.pal.x,0,t.pal.z),R.visible=!1,i.add(R);let N=t.pal.y;e(new Ne(2.5,2.5,.7,40),me({color:14256792,roughness:.6}),0,N-.38,0,{p:R}),e(new Ne(2.55,2.55,.14,40),me({color:15986148,roughness:.5}),0,N-.76,0,{p:R}),e(new Ne(.34,.34,N-.8-r,20),me({color:12173507,roughness:.3,metalness:.8}),0,(N-.8+r)/2,0,{p:R}),e(new Ne(1.9,2.1,.3,36),me({color:12173507,roughness:.35,metalness:.8}),0,r+.15,0,{p:R})}t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=kn(512,512,(R,N,C,U)=>{for(let ot=0;ot<4;ot++)for(let ut=0;ut<4;ut++){let Tt=ot+ut&1;R.fillStyle=Tt?"#d9ded9":"#8fb7b1",R.fillRect(ot*128,ut*128,128,128);for(let zt=0;zt<160;zt++)R.fillStyle=`rgba(${U()<.5?"255,255,255":"60,80,80"},.05)`,R.fillRect(ot*128+U()*124,ut*128+U()*124,4,3)}R.fillStyle="rgba(60,75,72,.5)";for(let ot=0;ot<4;ot++)R.fillRect(ot*128,0,2,C),R.fillRect(0,ot*128,N,2)},[4,3.2]),l=e(new qe(38,30),me({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=kn(512,512,(R,N,C,U)=>{R.fillStyle="#c4cdca",R.fillRect(0,0,N,C);for(let ot=0;ot<8;ot++)for(let ut=-1;ut<5;ut++){let Tt=92+U()*3;R.fillStyle=`hsl(165,${9+U()*4}%,${Tt}%)`,R.fillRect(ut*128+(ot&1?64:0)+2,ot*64+2,124,60),R.fillStyle="rgba(255,255,255,.5)",R.fillRect(ut*128+(ot&1?64:0)+5,ot*64+5,118,3)}},[5,3]),h=me({map:c,roughness:.22,envMapIntensity:.6}),u=me({color:15983580,roughness:.95}),p=me({color:16184300,roughness:.5}),f=24,g=[[],[],[],[]],_=(R,N,C,U,ot)=>{let ut=new Te;ut.position.set(N,r,C),ut.rotation.y=U,i.add(ut),g[ot].push(ut);let Tt=e(new qe(R,13),h,0,6.5,0,{p:ut,cast:!1}),zt=e(new qe(R,f-13),u,0,13+(f-13)/2,0,{p:ut,cast:!1});return n(R,.35,.4,p,0,13,.15,{p:ut,cast:!1}),n(R,1,.3,p,0,.5,.12,{p:ut,cast:!1}),ut},d=_(38,0,-15,0,0),m=_(30,19,0,-Math.PI/2,1),v=_(38,0,15,Math.PI,2),A=_(30,-19,0,Math.PI/2,3),S=e(new qe(38,30),me({color:16316144,roughness:1}),0,r+f,0,{cast:!1});S.rotation.x=Math.PI/2,t.cut=R=>{let N=(C,U)=>g[C].forEach(ot=>ot.visible=U);N(0,R.z>-14.8),N(1,R.x<18.8),N(2,R.z<14.8),N(3,R.x>-18.8),S.visible=R.y<r+f-.2};let P=kn(256,256,(R,N,C)=>{let U=R.createLinearGradient(0,0,0,C);U.addColorStop(0,"#cfe9f6"),U.addColorStop(.7,"#f6faf6"),U.addColorStop(1,"#cfe0c4"),R.fillStyle=U,R.fillRect(0,0,N,C)});e(new qe(13,11),new ei({map:P,color:new ie(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[R,N,C,U]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])n(C,U,.5,p,R,N,.2,{p:m,cast:!1});let b=kn(256,256,(R,N,C)=>{let U=R.createLinearGradient(0,0,N,C);U.addColorStop(0,"#dfeceb"),U.addColorStop(.45,"#b9cfcd"),U.addColorStop(.5,"#eef6f5"),U.addColorStop(1,"#a9c2c0"),R.fillStyle=U,R.fillRect(0,0,N,C)});n(10.6,9.6,.4,me({color:15047334,roughness:.5}),-9,14.2,.2,{p:d,r:.15,cast:!1}),e(new qe(9.8,8.8),me({map:b,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p:d,cast:!1});let x=me({color:13146726,roughness:.6}),y=[15047334,7588033,15784360,16118250,10469274,13215695],I=[16118250,9424327,15775680];for(let R of[11.2,15.4]){n(15,.4,2.6,x,8.6,R,1.4,{p:d});let N=1.8;for(;N<15.2;)if(a()<.36&&N<13){let C=me({color:I[a()*3|0],roughness:1});for(let U=0;U<3;U++){let ot=e(new Ne(.62,.62,2,20),C,N+.7+(U===2?.65:U*1.3),R+.82+(U===2?1.1:0),1.4,{p:d});ot.rotation.x=Math.PI/2}N+=2.9}else{let C=1.5+a()*1.1,U=.38+a()*.14,ot=y[a()*6|0];e(new Ne(U,U,C,18),me({color:ot,roughness:.35}),N+U,R+.2+C/2,1.4,{p:d}),e(new Ne(U*.4,U*.5,.42,12),p,N+U,R+.4+C,1.4,{p:d}),e(new Ne(U*1.01,U*1.01,C*.45,18),p,N+U,R+.2+C*.48,1.4,{p:d}),N+=U*2+.35}}n(16,6.4,4.4,me({color:9356735,roughness:.6}),8.4,3.2,2.4,{p:d,r:.12}),n(16.5,.45,4.8,p,8.4,6.6,2.5,{p:d,r:.1});for(let R=0;R<4;R++)n(3.6,5.2,.12,me({color:10671053,roughness:.55}),2.4+R*4,3.1,4.65,{p:d,r:.05}),n(1,.14,.2,x,2.4+R*4,5.1,4.8,{p:d});let M=kn(256,256,R=>{R.fillStyle="#fbf6ee",R.fillRect(0,0,256,256),R.fillStyle="#d8808f",R.beginPath(),R.ellipse(128,158,46,38,0,0,7),R.fill();for(let[N,C]of[[66,108],[104,74],[152,74],[190,108]])R.beginPath(),R.ellipse(N,C,19,26,(N-128)*.006,0,7),R.fill()});for(let[R,N]of[[-6,A],[6,A],[0,v]])n(5,5,.3,x,R,15.5,.15,{p:N,cast:!1}),e(new qe(4.3,4.3),me({map:M,roughness:.9}),R,15.5,.32,{p:N,cast:!1});let O=me({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),X=kn(256,256,(R,N,C)=>{R.fillStyle="#34383a",R.fillRect(0,0,N,C);for(let U=0;U<16;U++)for(let ot=0;ot<16;ot++)R.fillStyle=U+ot&1?"#3f4446":"#2c3032",R.beginPath(),R.arc(U*16+8,ot*16+8,5,0,7),R.fill()},[7,5]);n(9.7,.5,6.9,O,0,-.36,0,{r:.18}),n(9.4,.16,6.6,me({map:X,bumpMap:X,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new Ne(.7,.85,7,24),O,0,-4.2,0),e(new Ne(3.2,3.5,.5,40),me({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new Ne(.13,.13,8.4,14),O,-4.35,4,-2.9);{let R=e(new Ne(.11,.11,3,14),O,-2.95,8.15,-2.9);R.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let k=new Te;k.position.set(9.5,r,-3.5),k.rotation.y=-.35,i.add(k);for(let R of[2.2,5,7.6])n(4.6,.2,3.2,p,0,R,0,{p:k,r:.08});for(let R of[-2.1,2.1])for(let N of[-1.4,1.4])e(new Ne(.09,.09,7.4,10),O,R,3.9,N,{p:k});for(let R=0;R<5;R++)e(new Ne(.32,.32,1.4,16),me({color:y[R],roughness:.35}),-1.7+R*.85,8.4,-.7,{p:k});n(1.8,.12,.5,me({color:15047334,roughness:.5}),-.6,7.8,.8,{p:k,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let Z=kn(64,64,(R,N,C,U)=>{R.lineCap="round";for(let ot=0;ot<34;ot++){let ut=170+U()*85|0;R.strokeStyle=`rgb(${ut},${ut},${ut})`,R.lineWidth=1.5+U();let Tt=16+U()*32,zt=(U()-.5)*26;R.beginPath(),R.moveTo(6+U()*10,Tt),R.quadraticCurveTo(32,Tt+zt,48+U()*12,Tt+zt*.3),R.stroke()}}),tt=700,G=new si(new qe(.27,.27),me({map:Z,alphaTest:.4,side:Ie,roughness:1}),tt);G.frustumCulled=!1,G.receiveShadow=!0,G.count=tt;let K=Array.from({length:tt},()=>null),B=new Me,q=new Hn,rt=new Xn,xt=new Me().makeScale(0,0,0),mt=new ie;for(let R=0;R<tt;R++)G.setMatrixAt(R,xt),G.setColorAt(R,mt);i.add(G);let lt=0;t.shed=(R,N,C)=>{let U=lt++%tt;K[U]={p:R.clone(),v:Rs(N.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,N.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},G.setColorAt(U,mt.setRGB(C[0]*.62,C[1]*.6,C[2]*.57)),G.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let R=0;R<tt;R++)K[R]=null,G.setMatrixAt(R,xt);G.instanceMatrix.needsUpdate=!0},t.litter=()=>K.reduce((R,N)=>R+(N?1:0),0),t.update=R=>{let N=!1;for(let C=0;C<tt;C++){let U=K[C];if(!U||!U.on)continue;N=!0,U.v.y-=16*R,U.v.multiplyScalar(Math.exp(-2.6*R)),U.p.addScaledVector(U.v,R),U.a+=R*4,U.b+=R*3;let ot=Math.abs(U.p.x)<t.table.x&&Math.abs(U.p.z)<t.table.z&&U.p.y>-.4?.035:r+.04;U.p.y<ot&&(U.p.y=ot+C%9*.004,U.a=-Math.PI/2,U.on=!1),B.compose(U.p,q.setFromEuler(rt.set(U.a,U.on?U.b:0,U.b)),Rs(U.s,U.s,U.s)),G.setMatrixAt(C,B)}N&&(G.instanceMatrix.needsUpdate=!0)};let E={},H=()=>{let R=new Te;return R.visible=!1,i.add(R),R};{let R=H();for(let N of[1,-1]){let C=new Te,U=new Kt(new Bs(.075,1.5,4),O);U.scale.z=.4,U.position.y=-.1,U.rotation.x=Math.PI,C.add(U);let ot=new Kt(new Ne(.05,.05,.9,8),O);ot.position.set(N*.12,1,0),ot.rotation.z=-N*.25,C.add(ot);let ut=new Kt(new zs(.24,.06,10,24),me({color:15044512,roughness:.4}));ut.position.set(N*.34,1.62,0),C.add(ut),R.add(C),R["h"+N]=C}E.cut=R}for(let[R,N]of[["clip",5750197],["shave",15044512]]){let C=H(),U=new Kt(new As(.62,2.1,.5,5,.2),me({color:N,roughness:.35}));U.position.y=1.35,C.add(U);let ot=new Kt(new As(.7,.34,.34,3,.06),O);ot.position.y=.24,C.add(ot);for(let Tt=0;Tt<9;Tt++){let zt=new Kt(new Un(.035,.2,.1),O);zt.position.set(-.28+Tt*.07,.05,0),C.add(zt)}let ut=new Kt(new Un(.16,.4,.06),p);ut.position.set(0,1.6,.25),C.add(ut),E[R]=C}{let R=H(),N=me({color:13146726,roughness:.5}),C=new Kt(new As(1.1,.18,.6,4,.08),N);C.position.y=.32,R.add(C);let U=new Kt(new ki(.12,1.3,6,12),N);U.position.set(1.2,.36,0),U.rotation.z=Math.PI/2,R.add(U);let ot=new Ne(.012,.012,.26,5);for(let ut=0;ut<9;ut++)for(let Tt=0;Tt<4;Tt++){let zt=new Kt(ot,O);zt.position.set(-.44+ut*.11,.12,-.2+Tt*.13),R.add(zt)}E.grow=R}for(let R in E)E[R].traverse(N=>{N.isMesh&&(N.castShadow=!0)});return t.tools=E,t}function n0(i){let{W:t,add:e,box:n,blob:s}=t0(i),r=oi(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=E=>.26*jt((E-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=kn(1024,512,(E,H,R,N)=>{let C=E.createLinearGradient(0,0,0,R);C.addColorStop(0,"#5f9fd0"),C.addColorStop(.32,"#9cc8e4"),C.addColorStop(.49,"#dcebf0"),C.addColorStop(1,"#dcebf0"),E.fillStyle=C,E.fillRect(0,0,H,R);for(let U=0;U<26;U++){let ot=N()*H,ut=R*(.14+N()*.28),Tt=30+N()*70;for(let zt=0;zt<26;zt++){let nt=ot+(N()-.5)*Tt*3,bt=ut+(N()-.6)*Tt*.5,D=Tt*(.15+N()*.4),et=E.createRadialGradient(nt,bt,0,nt,bt,D);et.addColorStop(0,"rgba(255,255,255,.16)"),et.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=et;for(let F of[-H,0,H])E.save(),E.translate(F,0),E.fillRect(nt-D,bt-D,D*2,D*2),E.restore()}}}),o=new Kt(new $e(420,40,24),new ei({map:a,side:En,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,i.add(o),t.sky=o;let l=kn(512,512,(E,H,R,N)=>{E.fillStyle="#808080",E.fillRect(0,0,H,R);for(let C=0;C<1500;C++){let U=N()*H,ot=N()*R,ut=12+N()*40,Tt=N()<.5?255:0;E.strokeStyle=`rgba(${Tt},${Tt},${Tt},.10)`,E.lineWidth=1+N()*3;for(let zt of[-H,0,H])E.beginPath(),E.moveTo(U+zt,ot),E.quadraticCurveTo(U+zt+ut/2,ot-3-N()*4,U+zt+ut,ot),E.stroke()}},[46,46],!0),c=e(new qe(700,900),me({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[E,H,R,N,C]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let U=new $e(1,40,18,0,Fo,0,Math.PI/2),ot=U.attributes.position;for(let Tt=0;Tt<ot.count;Tt++){let zt=ot.getX(Tt),nt=ot.getZ(Tt),bt=ot.getY(Tt);ot.setY(Tt,bt*(.55+.75*ls(zt*2.6+E,3,nt*2.6)))}U.computeVertexNormals(),e(U,me({color:C,roughness:1,envMapIntensity:.3}),E,-17,H,{cast:!1}).scale.set(R*.55,N,R)}let h=E=>(H,R,N,C)=>{H.fillStyle=E?"#777":"#77797c",H.fillRect(0,0,R,N);for(let U=0;U<60;U++){let ot=C()*R,ut=C()*N,Tt=40+C()*120,zt=H.createRadialGradient(ot,ut,0,ot,ut,Tt);zt.addColorStop(0,C()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),zt.addColorStop(1,"rgba(0,0,0,0)"),H.fillStyle=zt;for(let nt of[-R,0,R])for(let bt of[-N,0,N])H.save(),H.translate(nt,bt),H.fillRect(ot-Tt,ut-Tt,Tt*2,Tt*2),H.restore()}for(let U=0;U<52e3;U++){let ot=E?C()*255|0:40+C()*150|0;H.fillStyle=`rgba(${ot},${ot},${ot+3},${E?.5:.42})`;let ut=1+C()*2.2;H.fillRect(C()*R,C()*N,ut,ut)}},u=e(new qe(16,280),me({map:kn(1024,1024,h(!1),[1.6,28]),bumpMap:kn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let p=me({color:13214268,roughness:.9});for(let E of[-6.9,-6.5,6.9,6.5]){let H=e(new qe(.16,280),p,E,.012,0,{cast:!1});H.rotation.x=-Math.PI/2}let f=new ei({color:2763565,transparent:!0,opacity:.5});for(let E=0;E<9;E++){let H=[],R=-6+r()*12,N=-55+E*13;for(let U=0;U<9;U++)H.push(Rs(R,.013,N)),R+=(r()-.5)*1.5,N+=r()*1.3;let C=new Kt(new ns(new Vi(H),40,.022,3),f);C.scale.y=.1,C.position.y=.012,i.add(C)}let g=kn(256,256,(E,H,R,N)=>{E.fillStyle="#b5b3ab",E.fillRect(0,0,H,R);for(let C=0;C<9e3;C++){let U=90+N()*150|0;E.fillStyle=`rgba(${U},${U},${U-6},.16)`,E.fillRect(N()*H,N()*R,2,2)}for(let C=0;C<14;C++)E.fillStyle="rgba(60,66,52,.07)",E.fillRect(N()*H,0,6+N()*20,R)},[40,1]),_=me({map:g,roughness:.95});n(.5,.3,280,_,7.95,.13,0),n(2,.3,280,_,-9.6,.13,0);let d=kn(512,512,(E,H,R,N)=>{E.fillStyle="#5f7a3c",E.fillRect(0,0,H,R);for(let C=0;C<14e3;C++){let U=N()*H,ot=N()*R,ut=5+N()*12,Tt=N()*7;E.strokeStyle=`hsla(${70+N()*34},${28+N()*28}%,${20+N()*32}%,.55)`,E.lineWidth=1+N(),E.beginPath(),E.moveTo(U,ot),E.lineTo(U+Math.cos(Tt)*ut,ot+Math.sin(Tt)*ut),E.stroke()}},[2,56]),m=me({map:d,roughness:1,envMapIntensity:.3}),v=e(new qe(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let A=kn(512,256,(E,H,R,N)=>{E.fillStyle="#6d6a62",E.fillRect(0,0,H,R);for(let C=0;C<5;C++){let U=-N()*50;for(;U<H;){let ot=44+N()*56,ut=52+N()*20;E.fillStyle=`hsl(${36+N()*18},${6+N()*7}%,${ut}%)`,E.beginPath(),E.roundRect(U+2,C*51+2,ot-4,47,9),E.fill(),E.fillStyle="rgba(255,255,255,.10)",E.fillRect(U+6,C*51+5,ot-12,4),U+=ot}}for(let C=0;C<5e3;C++)E.fillStyle=`rgba(${N()<.5?"40,44,34":"230,228,215"},.10)`,E.fillRect(N()*H,N()*R,3,3)},[28,1]);n(.9,2.7,280,me({map:A,bumpMap:A,bumpScale:3,roughness:1}),14.4,1.5,0);{let E=new qe(80,280,40,90),H=E.attributes.position;for(let C=0;C<H.count;C++){let U=H.getX(C)+40,ot=H.getY(C);H.setZ(C,Math.pow(U,.92)*.62+(ls(U*.09,1,ot*.06)-.5)*9*jt(U/10)+(ls(U*.4,5,ot*.4)-.5)*1.4)}E.computeVertexNormals();let R=d.clone();R.repeat.set(12,42);let N=e(E,me({map:R,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});N.rotation.x=-Math.PI/2}{let E=e(new qe(26,280),m,-21,-7.6,0,{cast:!1});E.rotation.set(-Math.PI/2,-.68,0,"YXZ"),E.rotation.order="ZYX",E.rotation.set(-Math.PI/2,-.68,0)}{let H=new si(new Un(.26,2.5,.42),me({roughness:.7}),290),R=new Me,N=new ie;for(let U=0;U<290;U++)R.makeTranslation(-10,1.5,-138+U*.95),H.setMatrixAt(U,R),H.setColorAt(U,N.setHex(U&1?2500650:15855592));H.castShadow=H.receiveShadow=!0,H.frustumCulled=!1,i.add(H);let C=me({color:15329247,roughness:.75});n(.42,.34,280,C,-10,2.85,0),n(.34,.22,280,C,-10,.55,0)}let S=kn(256,256,(E,H,R,N)=>{for(let C=0;C<105;C++){let U=N()*7,ot=Math.sqrt(N())*96,ut=128+Math.cos(U)*ot,Tt=128+Math.sin(U)*ot;E.save(),E.translate(ut,Tt),E.rotate(N()*7),E.fillStyle=`hsl(${78+N()*34},${30+N()*26}%,${20+N()*32}%)`,E.beginPath(),E.moveTo(-17,0),E.quadraticCurveTo(0,-10,17,0),E.quadraticCurveTo(0,10,-17,0),E.fill(),E.strokeStyle="rgba(225,235,180,.35)",E.lineWidth=1,E.beginPath(),E.moveTo(-15,0),E.lineTo(15,0),E.stroke(),E.restore()}}),P=[],b=[],x=(E,H,R,N)=>{let C=E>14?3+(E-14.8)*.55:.26,U=e(new Ne(.22*N,.42*N,R,10),me({color:6968386,roughness:1}),E,C+R/2,H);U.rotation.z=(r()-.5)*.1;for(let ot=0;ot<4;ot++)P.push([E+(r()-.5)*3.4*N,C+R+(r()-.2)*2*N,H+(r()-.5)*3.4*N,2.7*N,2.1*N,2.7*N,64]);E<14&&(t.col.push({x:E,z:H,r:.5*N,h:C+R}),t.sniff.push({x:E,z:H,r:.5*N,n:"\u5927\u6A39"}),s(E,H,5*N,5*N,.5,.29))};x(11.6,-30,7,1.1),x(11.4,2.5,6.5,1),x(11.8,44,7.4,1.15);for(let E=0;E<20;E++)x(20+r()*26,-120+E*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let E=-134;E<136;E+=5.2)P.push([15.8+r()*2,3.4+r()*.8,E+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let E=-130;E<130;E+=7.5)P.push([-13.6-r()*2,-1.7,E+r()*3,2.2,1.5+r()*.6,3,30]);for(let E of[1,-1])for(let H=0;H<7;H++)P.push([-7+H*3.1,1.3,E*(66+r()*2),2.4,2.2+r(),2,40]);{let E=P.reduce((U,ot)=>U+ot[6],0),H=new si(new qe(2,2),me({map:S,alphaTest:.45,side:Ie,roughness:.9,envMapIntensity:.35}),E),R=new dn,N=new ie,C=0;for(let[U,ot,ut,Tt,zt,nt,bt]of P)for(let D=0;D<bt;D++){let et=r()*2-1,F=r()*Fo,it=Math.sqrt(1-et*et),st=Rs(it*Math.cos(F),et,it*Math.sin(F)),gt=.72+.3*r();R.position.set(U+st.x*Tt*gt,ot+st.y*zt*gt,ut+st.z*nt*gt),R.lookAt(R.position.x+st.x+(r()-.5)*.9,R.position.y+st.y+.35+(r()-.5)*.9,R.position.z+st.z+(r()-.5)*.9),R.rotateZ(r()*7),R.scale.setScalar(.75+r()*.55),R.updateMatrix(),H.setMatrixAt(C,R.matrix);let pt=.62+.38*(et*.5+.5)+r()*.16;H.setColorAt(C++,N.setRGB(pt*(.94+r()*.14),pt,pt*.9))}H.castShadow=H.receiveShadow=!0,H.frustumCulled=!1,i.add(H)}{let E=new Be;E.setAttribute("position",new xe([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),E.setAttribute("normal",new xe([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),E.setIndex([0,1,2,1,3,2,2,3,4]);let H=7e3,R=new si(E,me({side:Ie,roughness:.9,envMapIntensity:.3}),H),N=new dn,C=new ie;for(let U=0;U<H;U++){let ot=U%7===0;N.position.set(ot?-10.75-r()*.9:8.35+r()*5.5,ot?-.15:.24,-62+r()*124),N.rotation.set(0,r()*7,(r()-.5)*.4),N.scale.set(1,.28+r()*r()*.75,1),N.updateMatrix(),R.setMatrixAt(U,N.matrix),C.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),R.setColorAt(U,C)}R.receiveShadow=!0,R.frustumCulled=!1,i.add(R)}{let E=new Gi(.16,6);E.scale(1,.55,1);let H=new si(E,me({side:Ie,roughness:1}),240),R=new dn,N=new ie;for(let C=0;C<240;C++)R.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),R.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),R.scale.setScalar(.6+r()*.9),R.updateMatrix(),H.setMatrixAt(C,R.matrix),H.setColorAt(C,N.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));H.castShadow=H.receiveShadow=!0,H.frustumCulled=!1,i.add(H)}let y=me({color:10134438,roughness:.45,metalness:.6});for(let E of[-46,-22,16,34,52]){e(new Ne(.16,.24,17,14),y,8.9,8.6,E);let H=e(new Ne(.1,.12,3.6,10),y,7.3,17,E);H.rotation.z=Math.PI/2-.12,n(1.3,.22,.5,me({color:15263970,roughness:.4}),5.4,17.2,E,{r:.08}),e(new Ne(.42,.46,1.5,14),y,8.9,1,E),t.col.push({x:8.9,z:E,r:.5,h:17}),t.sniff.push({x:8.9,z:E,r:.5,n:"\u71C8\u67F1"}),s(8.9,E,2.4,2.4,.6,.29)}{let E=me({color:12069162,roughness:.45}),H=new Te;H.position.set(9,.26,-10),i.add(H),e(new Ne(.55,.62,1.9,20),E,0,.95,0,{p:H}),e(new $e(.56,20,12,0,Fo,0,Math.PI/2),E,0,1.9,0,{p:H}),e(new Ne(.75,.75,.2,20),E,0,.1,0,{p:H});for(let R of[-1,1]){let N=e(new Ne(.24,.24,.4,14),E,R*.65,1.35,0,{p:H});N.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let E=me({color:9396024,roughness:.7}),H=me({color:3488059,roughness:.5,metalness:.4}),R=new Te;R.position.set(11.4,.26,-19),R.rotation.y=-Math.PI/2,i.add(R);for(let N=0;N<4;N++)n(6.4,.16,.46,E,0,1.75,-.75+N*.54,{p:R,r:.04});for(let N=0;N<3;N++){let C=n(6.4,.46,.14,E,0,2.35+N*.58,-1.05-N*.12,{p:R,r:.04});C.rotation.x=-.2}for(let N of[-2.7,2.7])n(.2,1.7,.2,H,N,.85,.8,{p:R}),n(.2,3.6,.2,H,N,1.8,-1.05,{p:R}).rotation.x=-.1,n(.2,.16,2,H,N,1.62,-.1,{p:R});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let E of[1,-1])for(let H=0;H<5;H++){let R=me({color:H&1?15789798:14246188,roughness:.6});n(3,2.4,1,R,-6.4+H*3.2,1.2,E*58.5,{r:.25})}{let E=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(R=>new Ut(...R));e(new cr(E,40),new bn({color:15044512,roughness:.3,clearcoat:.6,side:Ie}),4.8,.02,10);let H=e(new Gi(1.24,36),new bn({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});H.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[E,H,R]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let N=new Wi,C=r()*9;for(let ot=0;ot<=40;ot++){let ut=ot/40*Fo,Tt=R*(1+.16*Math.sin(ut*3+C)+.1*Math.sin(ut*5+C*2));ot?N.lineTo(Math.cos(ut)*Tt*1.25,Math.sin(ut)*Tt):N.moveTo(Math.cos(ut)*Tt*1.25,Math.sin(ut)*Tt)}let U=e(new hr(N,24),new bn({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),E,.016,H,{cast:!1});U.rotation.x=-Math.PI/2,t.puddles.push({x:E,z:H,r:R*1.05})}let I=me({color:6112048,roughness:1});for(let[E,H]of[[10.9,-39],[10.6,25],[11,10]]){let R=new $e(1,26,12,0,Fo,0,Math.PI/2),N=R.attributes.position;for(let U=0;U<N.count;U++){let ot=.8+.4*ls(N.getX(U)*4+E,N.getY(U)*4,N.getZ(U)*4+H);N.setXYZ(U,N.getX(U)*ot,N.getY(U)*ot,N.getZ(U)*ot)}R.computeVertexNormals();let C=e(R,I,E,.24,H);C.scale.set(1.15,.34,1.15),t.mounds.push({x:E,z:H,o:C,done:!1})}let M=(E,H,R,N,C,U={})=>{H.traverse(ot=>{ot.isMesh&&(ot.castShadow=ot.receiveShadow=!0)}),i.add(H),t.items.push({name:E,o:H,x:R,z:N,y:U.y0??C,r:C,vx:0,vz:0,vy:0,held:!1,sh:s(R,N,C*3.2,C*3.2,.7,.03),...U})},O=kn(256,128,(E,H,R,N)=>{E.fillStyle="#d9e24a",E.fillRect(0,0,H,R);for(let C=0;C<9e3;C++){E.strokeStyle=`rgba(${N()<.5?"255,255,190":"120,130,20"},.3)`,E.beginPath();let U=N()*H,ot=N()*R;E.moveTo(U,ot),E.lineTo(U+N()*4-2,ot+N()*4-2),E.stroke()}E.strokeStyle="#fbfbf2",E.lineWidth=5,E.beginPath();for(let C=0;C<=H;C++)E.lineTo(C,R/2+Math.sin(C/H*Math.PI*4)*30);E.stroke()});M("\u6CE2\u6CE2",new Kt(new $e(.55,30,20),me({map:O,roughness:1})),2.5,-3,.55,{roll:!0});{let E=new Te,H=me({color:8018750,roughness:1}),R=new Kt(new ns(new Vi([Rs(-1.5,0,0),Rs(-.5,.08,.1),Rs(.5,-.02,-.05),Rs(1.5,.1,.12)]),24,.11,7),H);E.add(R);let N=new Kt(new Ne(.04,.07,.7,6),H);N.position.set(.6,.22,.2),N.rotation.set(.7,0,-.5),E.add(N),M("\u6A39\u679D",E,-5.2,-24,.3,{y0:.12})}let X=me({color:8226708,roughness:.75}),k=new bn({color:4942438,roughness:.4,sheen:1,sheenColor:new ie(.4,.2,.5)}),Z=me({color:10134704,roughness:.8,side:Ie}),tt=me({color:3883080,roughness:.8,side:Ie}),G=me({color:13068378,roughness:.7}),K=me({color:14186794,roughness:.3}),B=new Wi;B.moveTo(0,.3),B.quadraticCurveTo(.6,.42,1.25,.05),B.quadraticCurveTo(.9,-.2,.5,-.34),B.quadraticCurveTo(.2,-.4,0,-.36);let q=new hr(B,10);q.rotateX(-Math.PI/2);let rt=[],xt=(E,H,R)=>{let N=new Te,C=new Kt(new $e(.42,20,14),X);C.scale.set(.78,.82,1.35),C.position.y=.62,C.rotation.x=-.18,N.add(C);let U=new Te;U.position.set(0,.86,.42);let ot=new Kt(new ki(.17,.26,6,12),k);ot.position.y=.1,ot.rotation.x=.25,U.add(ot);let ut=new Kt(new $e(.17,16,12),X);ut.position.set(0,.38,.08),U.add(ut);let Tt=new Kt(new Bs(.045,.2,8),tt);Tt.rotation.x=Math.PI/2,Tt.position.set(0,.36,.31),U.add(Tt);for(let bt of[1,-1]){let D=new Kt(new $e(.03,8,6),K);D.position.set(bt*.14,.41,.15),U.add(D)}N.add(U);let zt=new Kt(new Un(.4,.05,.62),tt);zt.position.set(0,.55,-.72),zt.rotation.x=.12,N.add(zt);let nt=[];for(let bt of[1,-1]){let D=new Te;D.position.set(bt*.26,.78,.05);let et=new Kt(q,Z);et.scale.x=bt,D.add(et),N.add(D),nt.push(D);let F=new Kt(new $e(.36,14,10),Z);F.scale.set(.28,.62,1.25),F.position.set(bt*.29,.66,-.08),N.add(F),(nt.fold||(nt.fold=[])).push(F);let it=new Kt(new Ne(.03,.03,.34,6),G);it.position.set(bt*.12,.17,.05),N.add(it)}N.traverse(bt=>{bt.isMesh&&(bt.castShadow=!0)}),N.scale.setScalar(.92),i.add(N),rt.push({g:N,h:U,ws:nt,f:R,x:E,z:H,y:0,a:r()*7,t:r()*3,m:0,v:Rs()})};[[1,-8],[-4,14],[2,-44]].forEach(([E,H],R)=>{for(let N=0;N<6;N++)xt(E+(r()-.5)*5,H+(r()-.5)*5,R)}),t.scare=(E,H,R,N)=>{let C=new Set;for(let U of rt)U.m===0&&Math.hypot(U.x-E,U.z-H)<R&&C.add(U.f);if(C.size){for(let U of rt)if(C.has(U.f)&&U.m===0){U.m=1,U.t=-Math.random()*.25;let ot=Math.atan2(U.x-E,U.z-H)+(Math.random()-.5)*.9;U.v.set(Math.sin(ot)*8,8+Math.random()*3,Math.cos(ot)*8)}N&&N()}};let mt=[];for(let E=0;E<4;E++){let H=new Te,R=new Wi;R.moveTo(0,0),R.bezierCurveTo(.1,.35,.42,.38,.4,.12),R.bezierCurveTo(.38,0,.2,-.02,.24,-.12),R.bezierCurveTo(.22,-.3,.04,-.22,0,0);let N=me({color:[15913034,16777215,15766090,9422054][E],side:Ie,roughness:.8}),C=new hr(R,8);C.rotateX(-Math.PI/2);let U=[1,-1].map(ot=>{let ut=new Kt(C,N);return ut.scale.x=ot,H.add(ut),ut});i.add(H),mt.push({g:H,w:U,x:10+r()*2,z:-40+E*26,p:r()*9})}let lt=0;return t.update=(E,H,R,N)=>{lt+=E,l.offset.set(lt*.004,lt*.006),o.position.set(H*.6,0,R),t.scare(H,R,N>9?6.5:N>1?3.4:2.2,t.onScare);for(let C of rt){C.t+=E;let U=C.g;if(C.m===0)C.t>1.4&&(C.t=-Math.random()*1.6,C.act=Math.random()<.55?"p":"w",C.a+=(Math.random()-.5)*2.2),C.t>0&&C.act==="w"?(C.x+=Math.sin(C.a)*E*1.1,C.z+=Math.cos(C.a)*E*1.1,C.x=jt(C.x,-7.5,6.5),C.h.position.z=.42+.07*Math.sin(C.t*18),C.h.rotation.x=0):C.h.rotation.x=C.act==="p"&&C.t>0?Math.max(0,Math.sin(C.t*9))*1.5:0,C.y=0,U.rotation.set(0,C.a,0);else if(C.m===1&&C.t>0){if(C.x+=C.v.x*E,C.z+=C.v.z*E,C.y+=C.v.y*E,C.v.y=Math.max(C.v.y-3*E,1.5),C.a=Math.atan2(C.v.x,C.v.z),U.rotation.set(-.35,C.a,0),C.t>5){if(C.m=2,C.t=0,rt.find(Tt=>Tt.f===C.f)===C){let Tt;do Tt=-48+Math.random()*96;while(Math.abs(Tt-R)<22);C.lead=[(Math.random()-.5)*8,Tt]}let ut=rt.find(Tt=>Tt.f===C.f).lead||[0,R>0?-30:30];C.tx=jt(ut[0]+(Math.random()-.5)*5,-7,6),C.tz=ut[1]+(Math.random()-.5)*5,C.x=C.tx-14,C.z=C.tz-10,C.y=16}}else if(C.m===2){let ut=jt(C.t/2.6);C.x=Nt(C.tx-14,C.tx,ut),C.z=Nt(C.tz-10,C.tz,ut),C.y=16*(1-ut)*(1-ut),U.rotation.set(.1-.3*ut,Math.atan2(14,10),0),ut>=1&&(C.m=0,C.t=0,C.a=Math.atan2(14,10))}let ot=C.m>0&&(C.m!==1||C.t>0);C.ws.forEach((ut,Tt)=>{ut.visible=ot,ut.rotation.z=(Tt?-1:1)*Math.sin(lt*(C.m===1?34:24)+C.x)*1.05}),C.ws.fold.forEach(ut=>ut.visible=!ot),U.position.set(C.x,C.y+(C.y<.3?t.groundAt(C.x):0),C.z)}for(let C of mt){let U=lt*.5+C.p;C.g.position.set(C.x+Math.sin(U*1.3)*3,1.9+Math.sin(U*2.7)*.7+Math.sin(lt*9+C.p)*.12,C.z+Math.sin(U*.8)*7),C.g.rotation.y=U*1.3,C.w.forEach((ot,ut)=>ot.rotation.z=(ut?-1:1)*(.25+Math.abs(Math.sin(lt*11+C.p))*1.1))}},t}var Rs,Fo,kn,me,i0=Qn(()=>{os();Cf();Ts();Rs=(i=0,t=0,e=0)=>new J(i,t,e),Fo=Math.PI*2,kn=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t,oi(i*3+t+7));let a=new _i(r);return a.colorSpace=s?di:xn,a.anisotropy=8,n&&(a.wrapS=a.wrapT=Mi,a.repeat.set(n[0],n[1])),a},me=i=>new hn(i)});var mh,s0=Qn(()=>{mh=["gIB/fn19fHx8e3t7e3p6fH5+fn5/f355dHJzc3FwcHN2eXuFkJicnZ2foaCem5eUkIh5b2lmY2NjZWZnaW1zeHyFjZCPi4V8dGxkX19gYWBgYmZrdomUnaGioqKioaCfn5+fnZqUioB/g4iMjIiIiYN5dnh/hHZnYFxXVFRXXWdqY15fYWRkY2RmaWhnbY6krrO2t7e2tLGuq6afjWlbVlVXW15hZWtucXl/hYN6a2JcVVJPTElJS01TW2Z9maWpq66xtLWzraWel46JiZWgpKOgn52goJ2XlpSBbF5WVFtiY2FXT0tJR0hLUFdibHiZqbG2ury9vLixppuPhn1mXFVSUFJVV15nd42Xm5qenZqSg21gV1BNTU5PUVdifZqjp6usra6srKqpqKioqKiin5iTi3ZnW1VPT1JYYWRiXFtaWVhYXWNpbXGKmqWtsbS0s66oop2amJOAbmJZVlRTU1VWWVpaXWFwiJWZlIptYlxdYGFgXl5jcYiZpayzt7i4t7W0sa6popl8Z11aXWuNmpqGaV1ZVlVWV1lYVVJWYoWiqaysq6WXgWxwgo6Ib2JaWlxjbHqKg3JmYmVvf392al9XUU1KSkxOU1dcaYylsLe6ubi1s6+sp6KekY2OmqSqq6ahmo55b3J9kpeTjI2UnKaqq6mggWFaV1ZXVlRRT0xLTE1QU1VVVlRTVFliZm5mXFdSUlNYXGJweZOhqa6ytbe4t7WxrqupqKuxtri4s66ppaCck46KfGlhZn+gq62rpZ2LZlhQTExKSEVEQ0VJTVVgaG1rZmFhYV1bVU9NT09SWWFzkJqeo6eqqqypo5+UjpOhrK+uqJ2WmJuhqq+ys7Gtr7a8v8DAu7SpgmRZWVdRTUZERERITlRXXF1XVlRSVVdYVVJQTE5PUVdeaGdlZGFocX+Jk5qan6KmrrW6u7q3sq6rqKeop6CcnqGmrrW5u7m1rqeYe2peVk9IQ0BBQkNEQ0JER0pOVV5qfo2KhndoYFtWVFVWWWOAoK64vsHCvratpJV9c2xwfo+ZqLbAx8rKyMXBua6ei2tYSj85NjU3Oj5DSEtKSk1WZYCGaVtVUEtJSEdHR0ZFRUdLU153nquzuLy/w8fIyMfFwsLCwcC+uKyWbGJphJGSlpKPmqizuLu5sqFoUUdEQT89Ojc0NTc6PkFER0pLTVFXWlxZUEtMT1JUVVllj6extbi9wMDCxcfJycS5sKyoqKyur7O0sre/xsrNzMjEvrKghGFRRjw1MC4vMTQ4Ojs6Oz9ETFJTUUtEPz07Ozs5NjY5PUFKXZu0v8TGyc3Q0tPT0tHPzMnIysrJxrytpqSbmaKnqKWYjaa2vb+9taeDVEU+OjY0MS4sLCwtLzE0Oj9AQEJFS1BOSUdCPTo5OT1DSE5fmrK/xsrO09fY19bU0tDNy8rKxrZ0Vldhe5WfrLSysLfAxcfEuqdlSDw3MzAuLCknJykrLjI4QEhMT1VmjZWFZFNJQj08QEdNVGmhs73Dyc7S1NXU0tDOzMzMzMzJv6iIiJWmr66tsK6kqrjCx8e+qGtMPjo4NDEvKygoKywvNDk/RUdGSlBTVlZRSUE8OTc4O0BDSFSGp7K6wsnO0M/OzMvJycjIyce7m2Vtj6Gssbe8vr7ByM7R0c3FvLKDT0dBOzYwLCstLzM6Q0hMUVFVZHdxY1NEOTMwMTM1Nzk+RlFhpbzGy87Pzs3LysrLycfEu6ynppKLqrnBx8rM0NTV09LRzci7a0I4Mi0qKSorKywuMjU3O0FDQT88OTUzMS8tKysrLC0wNT1HY66/yM3Oz8/Pzs3Nzc3Jv7azsrW9xczS1tfa3N3d3t3Z1c2+h0Y4MS8tLCwsLTA0OD5FSUdDPTg1Mi8tKignJicoKy4yNjpDXqm4wMfKyMbIzM3OzMW5tK+dnrjFzdTY2dze39/f3tnUzLROPDMvLy4tLi8vMTY7P0RGRUA5Mi4sKignJiYmJicpKzA3P0iHtLi8wcHDys7Q0MzBt7iytMXP09fb3d7h4+Tk4+Dd18y5a0Y7NzUzMC8vMDM4PUFEQzs0MC0pKCclJCMjIyQkJiovNUFbeJqusrW/xsnMy7+uqZ2VuMnQ1tze3+Hj5OXk4t/a0LprQjQwMC0rKywsLjM4P0RCPTcwLCknJSQjIiIjIyUoLTNDYZqzvby9xsnIzMzBt7q0sMPO09ng4uPm5+fn5+Xi3dTEoUY1Ly0sKywtLzAzNzs7OjcwKicmIyIiIiEhISIkKCwzPURQc3eQt8HAxsm7j56nnbfL0tjd4OHj5efn5+Xi3dTDoEk4NDMwLS4vLzM5PT9CQTkyLiwqKSopJyYmJSYqLTA0PUZISmKnr7nFwZdemXpqvc3Q19/g4OTn5+fo5eHc1MShUUA6NzQyMS8vNDg4Ojw3MjAuLCwsKyknJyYmJiouMTU7Oz5Rna+9w7WTlV9HXrrCytfc3eDk5ufo6ebi3tXCl1E+NzQwLCsrKistMDI0Mi4sLCwsKyooJyYkJCUoKy0xNjg/W628x8m9qa2vrcDN09ng4uLm6enq6+nl4dvPvJ1OPjo1MC0qKSkqLC8wLy0qKSkpKCgoJyUkJCUmKSsuMDM9TFiqw72IfKeesMbO1N3j5Obp6uvr6+nm4trPvnZFOTMxLyonJycoKiwsKiglJCQjIiMhICEhISMnKiwuMjc/RlyurGBbcl+Xw87U3uTm5+rs7O3t7Onm4drNu6xqSERDOTIyMjA0ODQtKickIiEhHx4eHh4eICEiJScnKTA3QVZURElcWmi2xs/Z4OPm6uzs7u7t6+jk39jOwq5eSEE6NTY7PT49NzEvLCgmJiMgHx4dHB0eHh8hISEkKCsyNjIuMTY7SZ6+z9rg5Ofq6+zt7Oro5uHZ08q4h19SRkRHSU1bWkhAPDUvLComJCQjIiQlJSUnJyUmKSkrMDAqKjAzOFK1xtTf4+Xo6+zs7Ovn5ODYzLybTkA/QkNEUGlnZmhNPTo4MCooJyUlJyYkJSclIiMlJCUpKCUlKSwvOmK4y9fe4eTo6urq6ujk4d3UycGxUkJBOjY6Qkl4t7OamVg4MDEuJiAbFRIRERERFRshMJ/O2uTq7Ozt7enk4NrTzs7NzM3Ozc3R1tzf39vPeC0hHBcUFBQVFxsgKT+7zM7R0sulPjEsLTQ/R02WvsjQ3OXo6OXeyk00KiMfISEhJjFBs9Xf4ODg28+8TS0lJyorMkFKXbzN1d/m5+LXriwfHRsYFxkbHSU2ntLg5ubk4NnJaDElIiMoMTtDU7TM2OLp6+jhyzYiHxwaGBkaHSIvXc/g5ujn4tzSuEArJCMnMDg6RIvD1+Pp6+rl0zskHxwYFxcXGB4mOsTd5ebl49vOrjcmISAiJiwyNUi91+Tr7u3p3bUyJiEeGhkZHCAoQs3f5unp5d/VujgmIB0cISUmKzVOxd7o6uro22MtJR0ZGBcVFx0iL7zd5Ofq5+HbzE8vJyIgJS8wM1PB1OPr7u7s5cw5KyMcGBcWFhohK5TX4ubn5uHZzE4sJCAdHyQoKTBNxNvn7O3r5M8+KCEbFxUVFRgeKVbV4+jp6ebh1r07KSMgICUqLDNTwtnn7e7t6txbLCUdFxUVFBUbIzbK4Obo6efh2cc7JiEeGx4kJic3sM3f6+7t6+K8LSUgGBUUExQYHyqm3OXo6ejl3tOnLiQhHiAlKS01j87c6O7v7unXQygkHhcUFBQWGyQ80ePn6Onn4djEPSUiIR8jKysvRr/V4evv7uzkuSokIhoVFBQUGCAqfN3n6Onq5t7VtTEiISEgKDAqMnPH1+Ps7+3p3D0iIBwWExMSExceKbLf5ufo6OPb0GIqICEhISozLDexzdvn7/Hu6t09JCMeGBQUExMXHyzB4ujp6unk3dOMKyEhIiEpMiw3ts7d6fDx7urcNyIgGxYTEhERFh4rxOPp6erp49vRViceHR4eJzYuOsLU4Orw8u7s3jIgIBoVExIQERceKcjl6enq6ePe1lQoIBwdHik3MD/B0N/p7/Hv7N00IB4ZFRIPDxATGSOj3+fo6Ojk4NaOLyAcHyAmNjQ+vNLf5+/z8u7klickHxkTEREQEhkiXt7n5+jq5+HbwDUiHR8eIzIuM6TK2eTt8/Lu5bYtJSAaExAQEBEVH0/b5ujo6unm38tJJh4hHyAsLzFJvdfi7PPz7+fGKyMgGhIPDg0OEhoy0+Tn5+jo5eDOQyYdHh0dJikuSLjU4e309PDr0zInJBwTERAODhMbO9jn6urr6ufk118qIB4cHiUkKlPD1ODt9PTx69EvJyMaEg8PDg0QGDjX5+rp6+vp5NRVKx8dGxshIyY+xdjh7fX08ezULykmGREQDw0NEBc02Ojq6evs6ubVTSofHRwaHiElNbTV4e319PHr0DArJRgREA4MDA8XMtjo6efr7Onm1lAsIB0dHR4gJTi51uPv9fXx6sgzMSYaEg8ODQwPGUfe6urn6+3q5dJILSEeHRsgJCY4w9rl8Pb08eixKiwiFxEODAsMDxld4uvq6Ovs6uXMMygfHBwbHyQrS8jb6fP29PDlUyorHRURDQsLCw8dxObs7Ors7erkyTQmHBscGyAlK5PT3en09/Xw4TUmKxsSDgwLCgsPH9Pp7Ovr7u7r47YtJxwaHRwgJi6e1uLs9Pj17t0xJCkcEg0LCgoLECLY6+zq6u3u7OSuKCUdGh0eICMvvNXh7vX39e7VLSooGRINCgoKChEq3Ovs6ujt7+vhvyofGxwdHSIlLLfW4e/2+PTt1CcoNBsQDQsJCQsQJ+Ds6unp7fDt4JgrIRscGxojKCms2N/t9/n17dQpJS8eEg0JCAkKDyXe7Ovp6ezw8Oa4JyIfHR4dHyMvttHd7PX59u7aNiInIhUMCQkICA4j2Orr7Orr8PDq0DIkHhwdHiMlKYvT3Onz+Pfx4j0hJyAVDwsIBwkMFbrp6unq6+/x7NlQLyEdIB4gKzVFxNzn8Pb28erJISAiFg8NCQcICxAv4ejq7Orr8PDju0wpHB4fHyo/S7fY4er1+PTu4TIbIiARDAwIBgkOFqjp6ubr7ezw79dQRCQbISAdMLywyd/j7ff48+vQIxofGA8MCgYHCQ4h1+nr6+rp7/Pq01IpISIhHB4wscvV2+Tx9/jx5ccjGB0VDAsJBgYKDyTi7enr7evv8unGOSkiIx8YIFzAzN3i5vL59/DmvB0WFhENCgcFBwoRN+Xt7u7t7fHy5GI1KR4gHhcjwcrJ4+rr9Pn17uq+FBEXEAkJBwQGDRc35PDw7+3u8vHhUSwhGhwcGiWbydfm6+71+Pbx6VwUEhYRCgcFBAYLFj3i7/Hu7fDy8ee8KiEbGBkbIkTI2eft7vT49/LsxhYRFhEJBwYEBQoSLt7t8O/u7/Px6c0sIB4ZFhgbLtTg4+7y8vf69OjgNw4OEgoFBgUEBxAf0uvt8PPx8PTv0TwyHxYWFhglxN/j6fH09fj48uS9GAsODgcEBAQFCxQq5PDv8fPw8fTrwjooGhgXFB6O19/o7vL19/n27Ng7EQkNDAUDBAQGDx9l6PLy8vLx8/LkkTEgFxcXFiG44Ojq7/X3+Pj159A6DgcLCgQDBAMEEi+q6fTy8fTz8vHmWighGBUXGiKt4ens8vb19vn26NlSDwYKCwUDAwMFDhxm5e7w8/Pw8vLlwmQpGx0dGSKu3ejs7/P08/X069eKFggJDQkFBQUGDBo02evu7+/s7fDr1EksIR4eHydR1eft7vH08/Hz8OTMJg4ICwsIBQUGCREfrOPr7e7s6u/w5sQ6Jx8jJiMrr9zp7u7w9PPw7+/ieSAOBwoLBgQGBwgTMaTe7u/u8fHu7ufBNzEjHiIfIaTi6Orv8fLy8vLu33AgDwgICQcFBQYJECC34erv8/Lv7+/o1qkvIB4fIChN1efs7O/08vDz8eBoKRIJCgoGBQUGBw0bSdvo7fDx8PLx6tvENiMiHxskUcfd6u7w8/Px8vPq104VCAkLCAQEBQUJEy3M5O7y8/Lx8vHozkksHhodIipZ2ebr7vL09PLw7+WwIBAKCAgHBQQFBw0bO9Pp7/Dy8vDu7eO+QTMkHyEnPM7j6u3v8fPy8PDr0zUeDwcHCQgFBAYJEB490+jv8PDw7+/t5LcvNTopJC08vePt7e3x8/Hu7erdQBoOBwYKCQQEBwgKGpHM5PHx7vHx7e7qyjQ6LiMpLS3H5+vt8vHy9PLs7OdSGRAIBQgJBQMFBgkVMsrm7u7x9PLu7+zaXjkxKiYmNMHe6e/y8vPz8e/t5sQgEQoGBQYHBQQGCQwYrdzm7/Lw8PDu7OjYXj41KzFIpdTn7vDx8vPz7+rn3kYcEAgEBggGBAQHCg4aZN/p7fDw8PDv7efYr1VPOzqTxdTl7vHy8/Lv7erk3agdEAkFBQgIBAQHCAsaUM7k7u/v8O/t7enZu6tPPE+qxNvn7fDy8/Ly7+fi3r0kEwoFBQcHBQQGCQsSKr7c6e/v7/Du6unl17NaaKGrutLi6u/z8/Hw8e/n3th/HhAJBQUHBwQEBgkMEyjC3+nt7/Lx7evr59m8ZEtLZLfT4ujs8vTy7/Du5+HbSRgQCgUEBgYDBAcJChMqvuPu7+/09O7p7Oraw5c6PLLI0ODp7fH08u7v7uTY2bgbDgoGBAYHBQQHCwwQI8Pd6vDw8PLx7ezr4s/KyKijxczW4+ru7+3o6Ori2NnHJBUPCAUHCQYEBgkKDRkqquPu7u7x8vDu7uzk3NXHwc/U0drm6uvs6+Xj5uHQxbgpFA0IBgcIBgUGCg0PFyq84u3v7vDy8O7v7ufd2dfOzdba4Obp6ero4+Hh1ratmyYTDAgGCQsHBAYLDhEaKYzh6+vt8fHt7e/u6OHY0tng3dnh6Onn6eni29rLQDlAJRUPCQcIDQsFBQsSFBolOtLn6urt8O7r6+3t593c4ePh3+Hm6urm4+HZyLNAKSkoGhELCAgMDwoGCA8WGB0uvN/o6Oju8O3q7O/s5uDh5OXk4uPn6efk4NrKl0QuIiIgFw8KCAgNDgkHChIZGyI5zeTq5+nv8Ovq7+7q5uLh5ujj3+Xq6Ofm39HDpzwpISAgFg0JCAgNDgkHChMaGyE90+Tn5Obu7+rq7ezp5+Lf5url4Ofr6ufn4dfPvT0oIB8hGA0JCAgMEAsGCRMbGx4yx93k4+Xr7uvp6+7s5uDj6uvm4ubr7erl4dzTu0IqHx4iGQ4KCQgKEA0HCBEZGR4ug9Xj5OTq7+zo6+/t6OPk6uvn4+bs7enm5N/TuTwpIyAfGRALCQgKEA8ICA4XGhwkPdDi4+Lo7u3q6+7u6uPj6uvo5OXp6+ro5N/YwTwuKB8cHRUMCQgJDQ8JBwsVGhofMcXg5eTn7e7r6+7u6uXk6Orp5uXo7O3p5uPczGE1KSEeHhYNCQgICw8LCAoSGRodKq7b5OTk6ezr6uvr6ubi5Onq6Obp7O3r6ebf1cJILyUgHhkRDAkICQ4OCQgNFRkbIznK4OTh5Orr6enr6+jj4ufq6uno6u3t6ufh2MqVNSchIB0TDQoJCQ0PCggMExcYHzK62+Lh4+rt6ujq6+rm4uTo6uro6Ovs6+nj2suOOSwjICAYDgoJCQsPDAgJERgYGymm2eTk4+jt7evp6uro4+Hl6enn6Ovr6urn3s22UTYqJCEZEAwKCAkODgkIDhUXHCg/zuTm4+fs7Orq6eno497i5+fm6Ovr6uno49rJaD8zKSQcEQwKCQgMDgkHDBQWGCVNyt/l5Oft7ejn6uzp4drh6Ojk5ert7Oro5N/Tp0A0KSIdFA4LCAgLDgsIChEXHCU3v9/m5Ofs7Ojp6ejo5t7c5ujj4+rt6+no5t/TpzwyKyMcFA4LCggKDg0JChAWGyc7ptrm5uXq7Orq7Orn5uHe4+fk4efr6+nn5eDVskM4LCMgGRENCggJDQ8KCQ0VGyM1ZtHk6Ofq7evp6+vp5+Ha3+bl3N/o6ujm5N7TxJo+LCUhHBUPCwkJDQ8MCQwTGiEuVs7h5+fq7ezp6evq59/X2uLj397j5+jo5eLdzZ9TOSUfIBsRDAoICg8PCgoQGx8lP8Tb5ejp7O3r6uvq6OXd2ODm493j6Ojo6OTf3dJQMCofGBsbEQoICAkNDwsJDhkiKTdg0+ju6+nr7e3v7uni4eHi5OPg4eTm5uXf1tXRTyYiIBgVGBcPCgkICg0PDAsRHi0yQMvm7/Du7/Pz8vLx7Ojo5+Lj5uHZ3+Xf0MrNvTojGxkYFRISEQ0LCQgJDQ8NDhYgJTjM4env8fHy9PTy8e/r6efk4+Ti3Nzg4NjLtkAoIR0XEREVFA4KCAkLDg4LDRYjKS9l2erv8PDy8/Py8vHu7Ojm6evm3uDk49/WvWxLLBwYFBARFRMNCggHCxIPCg4cKS9cy9vq8fDu8fPy8PDv7erm5err4dTa4dzKkD8yJx0XEw8NERUSDgsJCRAYEQsRJTc0VM/i7PDv8PP08vLy8O/u6eXr7OLS2NvOoUIvJyEYFBQRDA0UFxEPDQsNGB0TEB1BZqvS4ejt8PHy8vLz8/Hw7+zl5enjz8LLvDspIh8cFxMRERAPERQTEhEODhMdHBYaL4C60N7l6u7x8fLz8/Ly8vDt6ejo5dzQyr5LMSkiGhcWEhAQEA4OEhUTEhUVFBgiJiYzXr3U4OPl6+/v7/Hx8PHx7uzs6eHa29OtRzwuJSEcFxUUEhERExMTEhIUGR4iISAjMUtaer/R2uLl5ebr7u7u7+/u7u3r6OTf2tjRrD88MyQcGxkVFRYUERMWFhUXGxsbICgvNEBLRlS/z83K0tvf4OHh5Ons6+jo7Ovo5uXi3tvUvE9HOCYeHhsXFRcXFBITFhgaGxsfIyMjLEqeiYGZjqzH0M/S2drZ4Ofo5unt7uzr6uno6OTb1tXJbkI3KiIgHRkYGBYTExQVFhcbHx4cHyYqLTlaYlWRrqu90NTPzdjg4+Pk5+np6enp6Ono493c29G7dUQzKyUfGxoYFxgYFRUZHBsaHSAjKzEsKjVITF25xcHDzdLT1tve3+Dh4uXp6ujm5+rp5+Xj3trUxXxHOSsiHhwZGBcXFhUUExUXGBkdISIjJikuO1FYXKTD0NLJwNDe4NvX2+Dl5+Xj5+vr5uPk5OTi3NDFv4w3KyUhISIeFxYYGhkbHR0cHiAhJTE2MDVMVUZRkqG8z9DH0NvXw8rd39fX4OLe2djb4OLe1tTa2MRxobNSMSkqKSQfHiEjIyAcHCMrJiEjKzAzNjIvSMGuOD/F087My8PI2N3Xz9PX19XT1Nzg29Pa4+HTzNTX08y6WktHMSMiKCslIB4dHR8hJCcmJCYqJyMnNEFGT0MxNLDOwZ7I2trMvc3c4NvR0tve2tba3t3Y1djb1ca9w7xWOzY0MjAqJCMiHh0jLCghISQlKjg5LjBDRz1ty8qrrcvR0NPX1tbY08nM19rV0dLU0tHR0tHNyMjEajk+X0QsJiglIicvLSMfICUtNjkzLzA0OT5GU1VMWauwocDV1sKbx9bW1NbW0MjDv8fU1sq3vMTCxMnDqWxqYGJtTz4+PzQtMj08My4rLTc9NDJFaz4vMkulpVRBS5yXV6vLzb26yczDvcbQ1tbOvr7IysbHycO4usTFqklPtb1bPUZPOC4xNTM2PTYsKSorMDs7MDE6OTE1SH2geUI9qMy+RlbIz8jIzMfDyMvO1dnQq5/Hz8i/wcjJwre4vqZHWMfObiwsVsBlLScyRD0wLzc8NCsoMEdMPD95kkVFrcS8dEhFc8PLwZVSWLHKz8vGx8W+vL/Cy9PQuW2pubKzup1DRajBvHA5MEC+xl40NUNQRjo3PUdBNzc/QTs7R2uKTjkzOEqSr61tRkNlvse6fKXGy8Czv8bCvcHGyMi6XV3Bz8q2Y0RCmcfGoEhDRUdGQD9IU1BVdV5COjg3Qqy+ZTg3QkdNWE9HYLKuamNyV1arva9to729rK/Dx7JYp8vQwGBZs8TAo26rt55WcayiXFBPUl5gTUtymVNIUk9BRF1fTFRmST5Pp5xPRk+ZuLFRRGGljZW2s19LV2yYtryqY3abYUtRn7euW1KpuoxEULG6q2pLSqvGukY+frq6vL+nQjtcvcK0XUM/S6G1plpQU05Rl7e1mmFUTFOfuLabUkpXimNQlcHAXz9Hc6KimYGRomVDRJy9s2ZTWoGhk1lZm6JhW6Oyo2JaaKGwpm6Ss69ZSFehrqmTZGWGkZOXa1FaqqpSRm+wn2F9nW5UUVJXiKSNZY2dZFNwrrKqo41dXpGTWleesptQSVF1r7qygFdOSVWvvKlcYpGEdo9yWWSira+uckVHoLisgG1cUmOelnafq5ZdYo6MZmCEpqRkU2+pomNZZoaVlnVojqB4WGSfoXhmbnV5g3hlYGh5i454ZnOgpYJcZ5iTZmeWo5+ZgGBgk6SalaObXFiYq3hLSmGmrp5YTFJtlY1nW2egq5tlZZCcl5efpaedY1RrqqtyVVdhfaOomHRxX1BUj6SUcWZaWo2nnX2GjHaDnZ+Sh395iJCBh6KmjWFcYICrr3lRWWpaVXafj2pmaJGro1lSnLSpb2d8j5N6YGihqp2EeGRWVWSYqKNuWmJuZGWCiHWUqaaFYltch6ytj2d2dF5egZaPj5F4aneBamydqaGMemtiao6NdIKXhF5YYnmQlZSXnJVsYXGUj21gYXWWiF9dg52am6CUbnCFc2iAnqSno39cYISTkJiZeF1XXG6MiXBnYVpYXmmGnqKZk5uZgo2ho5yfnWxXXHSSoKqrqKikiGZudV1PSkdHT2F5ipGLhZmilnaPop6LkaCmp6KMbpCoq6OaiWRaYXd3Y1pYWFlcXVxjgpJ+dZOgn5mPcmyUpJpxc5KPcm11jqCkk3GCkGdWXImhoZFqY3CFgYmWjm5tfnJmb4qIgJCYkYV2ZV5njJF6c4KDdXaJlJmdm5GGg3x6kJ2UbWd4hXNxhIqAe3puZmdudHZzbW15hXt1f42OiIKEj5eXkpOUjXlycG51iYp1b3qJiISAf4aMhXBnZ218jI6Lj457bGtwd4eTlZGNgnJwe4WGiYRwbYGMenOIkYd3eYCIj4x6doaLfnV3ent8eHmHj4V1eYB3cnqHh4SCe3d8goCCiId9e4B+fIeOiX9/hYV/e3h3eXp4eH2CgoOFgXl6hYqGfHZ1eX9/e3yBg4WGf3d8i4t+eoSGgoGDfHl/hH97e3t4d3h8hIiEfYGIhoGBhIOAf3t4eoCDgHx7f4J+eXyGiIF8f4ODgH5+gYJ+e32Bfnt7fH+DhoSBgYJ/fH2AgIB/fXx/gX59f4F/foGDgX5/gIGBgYGBgH9/f39+foCAfn6BgoB+f3+AgYB+fX+AgICBf36AgYCAgH9+f4GAgICAf39/f39/gIB/f39/f4CAf4CAf3+AgICAgH9/f4CAgICAf39/f39/f4CAgH9/f4CAgH9/gH9/f39/f4A=","f4CBgoSGhoaFg4KAfnx8fHx9gYaLj5KUlJSTkY6KhXx3dHFwcXJ0d3h+hIWDfXdzcXFycHFydnd4d3x+hX95b2plYV5bW11iaXuUoKmvs7a2t7azrqWSaFpSTEpIR0dJTVRgg5ylqq6wrqqghmRXUEtIRUNDRUpRXnWVoaqwtLW2tbKvq6eioJ+anqSrr7GzsrCvr6uimIpoWlNQTU1QVVdca46boKSioJyae2FUTEZCQEA/QkVLVnaqt7/DxcfGxL+4rJdkU0pGREVHSUxSXoOhrK+vq6aZdFxQSEI/Pj5AQ0pSX3ihsLa6u7q3tbKupp2LdGx3k6Orsra4ury8vLu5trGropSCdGhdVlRWW1tZUElEQj87ODY1Njk+RVKCrrzDx8rLysjDvK+PVEY/Ojg4Oj5FTmObrre9vr25s6mRXUxEPz08PD1BSFNsm6qzuby9vLq2sa+tqqempqqwtbi6vb/AwMC+u7i2rppnVk1JRUI/PDw8PT09PT5ARExaeqO0vcLGyMjGwr2ynF1KQTw6Ojs+RVFspLS7vsC/u7Olc1JGPzw5ODg5PEJJWY2rt77CxMXFw764s66onZGRnKewtrm7v8LCwL24sKODXk9GPzs5ODc2NTc5PkRMWo2qt73Avry2rI9bS0I9PD1AQ0pZi6q1vL6/vr26tKZ7WE5KSUhGRUdMUFVeaoecqK2yt7q8u7u7vL2+vb29vby8uri0rqOXeFlIPzo3NTMxMTI2O0RSlLbCx8rLysfCu6pjST85NjU2ODtDUYauur/Cw8K/uKh2VUg/OTY1Njg7QElcnrK8w8nMzc3MysbCvLOsq6yqpJuXlotwZF1ZWFhYXnCYpa60ubm0p3JQQjo2MzIyMzU5PkRLV4ytt7q6uLe2tK6fd2ZdUUZCQkhSaI6ZpK2xsbCxsbGytbq+wsXKztDR0c/MyMKzckg8NjMwLy4vMTM3O0JOXGFlanJzaFpUUk9IQT4+P0RMX52zur6/wL+/urSvsbO0t7zBxsvNzcvHwLR6Sz85NjU2ODk6PEJIVmJnbI+epqCCZF9WS0I+PDw/Rk5el6exuby7ura0tLi7vsDFyc3OzczLycO6qWJMQjkzMDAxMzU5QE9hf56nmXJUQjgzMC4tLzI3PUNKXJqxusLFyMzQ0tTX2dra2tnX1M/GvaxiRz85OTs8PT9ETFBTU09IRDszLywpKCcnKCotMDQ4P0hOU2amusPJz9PX29zd3t7c2tbQx7ydVk5WWWGHo6+5uK+keU5DOC8qJyUjIiMlKCosLCwuMDI2PEiYvMjP1dre3+Dg397b1tDHvru7t7a5wcXFxcXBurBkQDUvKSUiICAiIyQkJCQlJigqLjZEZbLCzdTa3d7e393a1Mu/ur2/wMLGy87R09HQzcW0g0Y3MColJCMkJicnJygoKCkrMDdIgrLBy9HV2Nrc3drVzsG2s7Wxq7C9xMjLy8jGv6hTPzUvKSUiIiMlJSYoKSorKywvND9SpL3K09ja3eDh39zXz8vMycbFx8vQ0tPU1NDHuIpFODEqJSQkJCQlJicoJyUmKSorLzM+lsHL0NXa3t3Z1M3FwbR6Z5muvcTIzdHSz8i8pFY/MiwpKCgoKS0xMjIwLS4xMzU8TarFz9fd4eTl4+He187IuGBZa2CAtsTIy8zKwatQOS8oJCEfHh4fIiMiIyUjIyUmKC01QojA0Nje4uPi4d7VzszAqK+3t7/M0tXX2dnW0MayYUAyLCkoJicpKigpKignJygqLzZJq8XQ19zf397d18m7s3RSV3CVtMXP09XW1NHKuFg/NiwoJiYmJywtKyssKigpKy4zP2a8zdXa3+Hf3drSxLujSUFFTmi0xcrQ1NXQxrZbPDAoJCEiIyMkJScnKSclJygsLzdKscvV3OHk5eXk39fPyKpYcZSfuMjP0tbZ18/Gp0Y2LSUjIyIiJSYlJSYlIyIkJCUrNEWwydXd4uPk5eTd19THrbG1r7jN09TY2trX08yyW0MzLSwpJystKikqKCMjIiEjJiw0SrPK1t3g4ODd1cjCpUZFTERGrbu+yc/OycaqUUA2LigpJiUnLCwqLSolIyMjJCouOozJ093j5ufo5+Hb1c25ZnBhhKbDysvT1tbRycCXPjIvJyMlKCUnKionJSUjISElKC9ErM7a4eXp6ujn5d7TzLdHPkA/PG62tb/PzsfDvmk9NzEmIiEhICEiIyMiIB8fHh0hJys8wdTa4ujq6uzs6ebi2cSiWjxCV3WfvcXFxszNx8GvT0EyLCUiHxwdHRwcHx4bGxwdHCAmLkC50drg5urr7ezr6ufj3NPIwbWzt7/AwMnKycrMx7KFRzktJyIfHBoYGBgYGh0bGRscHB4mLka91t3i6Ozu7+/v7uzo4dfPx7WttLC0vb25vcLBtaZHNCslIBsZGBcVFhYXGRwbGRoaGx0jKjqp0N3j6O3v8PHy8O/s59/VzsO6vL7AwsXAwsS/v7NONiolHRoYFhQVFRMUFxkVFRcWFRkgIiyh0Nri6u7w8fPz8fDt6N/Y0srBx8nJzM7OzczMy8FSOCwjHRoYFBMTExITFRYWFRUWFxsgJz3F2eLp7fDz9PT08/Hs5uDXzMzMzM3R19XT2NnUzspxLCYiGBQUEQ8QERAQEhIQEBEREhYcIjW/1t/n7O/y8/Px8Ozj29bKw9DV09vg3d7j4t3b18FPOyYdGxgUExQTExUTEA8QDg4RFhkjVszY5O3w8vT19PPv6uTaz8/T0dPa3dvc3+Df3dPAmzclHxsVEhISDw4QEAwKCwwLDRIXHTfO3eXt8vT29vb08enj3dHK09bW3OLi4+bo5+Tf1shcLyQdFxQTEhAQEQ8LCwsKCg0SFiBJyNjm7fDz9fTz8Ori28y9zNHO1t/f4efp6Obm4te+Ri0gGhgVERESEQ4LCgoJCAoOERgvpL/d6+7v8/Tx7eri1szHyc7T3ubn6O7w7ezt6NzVyDwmIhwVExQUEQ0KCQgICAoNEBkrVsbg7fHz9fXy7uvk18/LytDW2uDl6ezu7ezr5tzMkzIlHBUSEhEQDgsICAgHBwoNEBo0ktPo8PP29/Xz8ezg1c+taMnU1eHq7O/x8O7s59vMiSseGBIPDw8OCwcGBgUEBgkLESQ7seXx9Pj5+Pb18Obezpu4w7nR4ebq7/Dw8vHs6OHJSSwcFRQRDw4KBgYFBAQGCAgQHSVJ4u7y9vj49vTw6NzOvLW8ydji6e7x8/T08/Ht5dBcLhsTEQ4LCgkFBAQEBAYKDBMmSsbk7/P2+Pf18unazaI9UbfB1uXs8fX29fb29PDlXBkMBgQDAwMFBwgLEB2L3ebq7Ozp4tjPvVJCPDu83d/SrzgsLCYhNs3a4OXk6vT49/by5cs8GhEPDAsOERIePFW4tCEUGRcNDRcdIFDU3+74+ff08ezftTEkHx0fHyfD5+zq6N07HhkSDRAXGRsrU83p8vPx7ufVWSsfGBUVFRciptXd5eBgIRsVERMWGilKpdnt9Pf49fHt4LQ8IhQUGRUUJ8HT4eXDIBsbEw4QFBcdLa/d7/b39/Xy6t/DMB8aFxUVGiuSz9zYPh4bGRQUFhcdNMfe6fH2+PXu6OC6LiAXERAUGBspyODezkYjHR8bExMbJz/K3+vz9vXy7OTf10EdGBYVFx8sTtfp4jYfKyESERYTFis/Rd3x9fTz8evj2ck0GRYYExEdSb3Y4tMzJCAZFhcaHiIyxd7q9Pj28u/q381FIRcTEBAUJbbS0dDCLhoWFhUUFhskNsnn8PT29fDs6+TALx4VERIXJKXb39a/QyAUFhoVFB0kJ8Lo7vP39vLv7eO+NSESDREYHTPY2T8qJRMMEhUODxkhKtLs8/f5+ff08uvbWSITEBYdI2nWuSkdFA4RFBERFhwpvOXy+Pr5+Pf07+GhIxUQERMXKrFKJRsTDhEVEhAVGyE42O31+Pn39fTx6MUrGxUUFBYltXIfExAQExYSERosOkbS7/n6+ff29vTrxCshGhUSEx5AORsPDA0TFA8PGCMsSNTs9vr59vT29ezIOCgaFhgYH2yqGw0NEBISExQYJEFjye34+vj39/Xy69UwHRcUExUfODEYDw0OEBIRFB0nMGXc7/f5+Pf29vPqzTsnGBITGSEzOB0PDA8VFBETHigvUNju9/n49fb29OzXTSseFxUYJTwrFg4LDRIVERAYKDNE0Ov2+Pf19PX07txcLyEZFxsoMiUVDQoMExYREhwqOMHi7vb5+Pb19fTv3UgoIBgUGCg/KBMLCAsTFxEPGSs3k9zu9vn49fT19fHiSyIdGxkYHjVIHgsGCRMbFA8TIUXJ3ez2+fj19PPz8eWSJRoTExsnMDgoEQcHER0XEhUeLLne7PX6+fXy8/Ty5r8xHxUSFB0wUi4SBwYNFhUQFB8wTc7o9fr6+PPz9PLp0kAjFxISFiNRbBwKBwsXHRMPGDGVxd7v+Pv48/Dz8+zWPycdFRAQHE3CNxMIBxAjGg8RHjN71Oj0+fr38fDz8+rOMSQgFxATIYnJKgwFCBUgFg8UK7nM2+74+/r07/Dz8eI8IiEcEw8RIba7HAkFCRoiEw8YOsbR3O34+/rw6PD0799FHh4qHhEUO9W/HQsGCh0tEwwWRMDG3O33+/ny6+7y8OA4Hh0dFxIXNsqiHAoGCx4nEw0UNMrN1+v3+/rw5u7z7txGHxwkHhMUQ+HXJA4IChs+Gw0RJ5bB0uX0+vny5+nv7uK1Jx8jHRETNNfSOBQJCBEqJxIOGUDA0eHv+Pv36+Pt8u3UMiIhIhoSFDzd1igNBgkgqR8NDR+4z87f8vr68eHo8vHltSglLSMUEB7N4MQaCgcQQEUUDBMuvsfR6fb69+nf7vTv3EUlKDMeDw8m2NtDEwgHFbs2DwwaQ67D2ez3+vXk3vD17tE9Nz0tGBAVNNfbShMJCReqPBINGkqyvtru9/nz4uDx9evBODMwJhcPEzHQ1EwTBwgZsTARDhs/nsLc7ff59OPk9Pfrhz64XykZEBMz1s83FwoIEkRDEwsVM1KE2Oz2+PPm5fL262k3xIsfExASJL25Nh8OBwsmsRwMECVWvN7s9Pj37+ry9vLaZMTFLhkSERyvzVAmEQcIGqkjDQwaQa3T5/H3+PHn7vb15T82xKAeEQ4VOMdiKxcKBxJENRIMFTi50OPv9vn16uv19+7FSczIKRYRER6GbDAmEgcIHr0iDQ0fb8ze5+/2+PHn7vXy4o6gwTUcFRESIl9KLhkKBxJwUBQMF0jDzODt9Pfz6uz19uq2YNXKIxUSERcuPzMnEgcJJNAoDQ4lxczS4e729+/l7/f03lXJ2UwbEw8QHURGMh4NCBGkyBsNFEHS0drp8vbz7e309e3PttnPJBMRERUkODovFwoKHctGEw4dtczN4e7z9PHs8PX05LDN20UYFBUSFSM9hzMRBwtE4SwMDTDXzc7l7/P07+nw9vHNRNjcKxMTFBMZKkJGHwwHErrFFwwWpM221+vx8/Hq6vP16KjC4MweFBYVFB42fjkVCAoi1UcRDibT09Hh7PL08Ojt9fPesNrhVxoWFhQYJz5IKhEIDDPdOA8QMdTZ3+Xo7/Tx6+/z7dbO4tsoFRYWExglNDQfDggPa9wmDhRD0trj5unw8u7s8fLnytPjzx8TExESGicxMBgKCBjWzRgQHq3U3uPl6/Hx7O7y8ODQ4uVLFhQXFBIXKVo0EggLLN1NEhEv1tnW3urx8u/s8PTw39Lj4TMVFhcSEBgzbSMOCRBB2DsUFDjd4Nng6+/w8PHx7+jh5OXKIRcYFxIRFi95IAwJFbvTKhMXTt/h2Nvn7/Hw7+/u6OTl3lYiGxYREBEYKTYbDAsbyccjGCa81Nrg4uTr7+7t8O7i2OLjsx0XGBQQERkuNBoNDBzM0CUXKNDd2Nbb5e7w7Ojt8Onc29ujJB0aEg0QIDcrGREQHLjTOh8sxtXW3ePk5unr7O3s5d/f27wqHBgVEhIZJy0gFBAZdNNMIyqy1dzd2t7o7evo6ero5N/SYi4jGxMQERkkKiMXExxPxpA8PEKu2ODa1d/o6unn4+Hj49y0LSMfGRMTFx4mKB4WGCmdxLtBLk3Z4dfP3ejq6eTg4ubk1YU9MyQYFBUYGh8sMCEYGzfW2ocpONHf28zJ3enr49rf5ePayqw9Jx4bGRYYIC0uJiAdJIfWyjw4utXX087W4+nl3Nvj5d/No006KR4XFhkgKDEzKiEjO8TMskVKwNPPwMbX4OPi39zf4dzQukUsJCEbFxcdKUA9JyAqkMe+aUZWvszIvcHO2uDg29fZ29nRqjMnJiMcGBsiKCs4STovOaS+vL2yXW3AycjN1dja3d7b2tnSyLM8JiMkIBodKTxISEI7PXPJ0sVPTsDMwrzHzdPc3tXO2d7Ts6ynNiMhJCIeISk0SHxKN0vGzblypL/HwGVNwNfWy8fQ19jTxbGcSC8lISAgIiQsPlxWW6/Cy9LQtE2ixsF/RkJ9zdXEbMfc2b1jjEgwKichICUpJi+xzcCzydDLy9DKmEE9QEZVXVBZvNDU0M/PybaiVTEmKS8rKDE8PWnLymKS1Ni6S6a9pmVKMzW0zaZBv9rXw73Jx7iURDMzPDwzMj5MV67HxJybx8yuTGyhSTg5PUOgv6uQy9rUvr3MyrVdPC4vPT4wMENjXHCvuLm6rlpLSj81MjM0OEVZdZacq8LOzsXAxL6aX5uoYkdFTmB/clt/v8vCZ0hbj1xHPjYyN0pTRkqct7fAzM7JyMrFuritUURVWT88X5xLQmSpiFlWUViWYzs2S4lEMjRCS0VETm+quL7Cx8rLx7+6wse8cl+jq5aElIhnaImemV5NUl9MP0FKRD5AREZktKtPV7zIwr/GycfDu62qsa6giVJARaa9pUI3P4axZj8/UVpMQjk5WLqjPj6cvLu4r6LA0cyDWsTNuFBSnrKbOiswXK5KNjtbqqNTRFKkn1RIS1JXU05am4VMTqC2trSxs8PKvmOew7pNSJ+wn5yLVF2srGNaZE5JlbefU1+ZhVlNSVeosqKgtLepdmJxnZtsfqqfVVuno11oo4RWaoJORlyGUEFARnq5rkQ8cr2wUk2YvsOuUWXAxI5FZL7AoFFZmJ6QlpmTpa90R1a7wZNKVYVwVEQ+T7GvSkKdvqhJRoW9vnNBT7a5XUVZrKteR0tspJ5sU0lNmreqUUyPsqZYSk9xoYBYZKWnbFl9p6F3lLCuaVFemquyqmVisr2hS05/n52UXE+SvblgSWm0uaVRSpi7rFBUp6liVF95pLKjT0mTtJZQYquYSkVUY11ooK2rlllPZKqqbmWmrGVLUm94ZV9pqLqwVEuNqWVSlbavX1BxratxXYutsaNoXHCUdVlcj6WaYlVZbZedinWQmoBhXm6ZoXRUXZ6OTUlkmGZVYpGXkYFpbJmfaVmGqIZOUJSrkltcg5+aalpsqa+aaXyZjXB8mKKloY93ipZ7YGicqaSNb4elqIlieJ+dlJOFbX6ZknFtcm9wjp2WbmNkYV9ti42TnZR0jZ6CWVluh3ZkXFlZYHOFamJ6mpaAeHx6c3aTn5NreJuUaGFpeo+WjnZufJeXbmOEmn1gZX6Ni42ap6mhjnl5jpeHaHCZn45mXmiNlYRtanF5cmp3mp+WiIqTmJN0ZWyLj3VnbIOKcmJhcZOXh3NzdHN5g4aNkIFwdX50cYCLhH2Hi4aBhHpqaHWCfIiVj3p6hIaKjIWEioR+jJKPk5JzZ32Xjm9qcH2LjHttbXqBcG2GkHpzj5eLend3hIp3b32IfX+HfXRzbWp4kZKNhnhvaGRqipJ5aWtxfot/bW5/hoKChoeKjpOTjoqQjndudnlxcXd1dnt2c3p8cniJiYGIi4KGlJiRg4GJjYp9c3N7ipCQjoZ3c3V1c3qIiYaJjYV6eoKFf3p6fnt6hpCQhYKLi31yc3yGhnt4gIqHeXNxd4J9c3mLjX12f4qLhHh6iIt/d32NkIt7d32Eh4F2doSKf3qDhX55dHF1fXl1eX59e3x4foaAdXaDiYiBeoCCfXt+fHh+gXh2god/fICBfnx9foF9fH99eXuBgn16dnd7e3uAhIF9h4yKh4eEg4WIhIB/g4eGgX+Egn98fX+DhYSDg398fH5+eXh9gYODgIGChIWGgoB/g4SHhYSCf3t+goN+foKBf36BgH19eXl9goB9fHt7f4B8en1/fHp9gYF7ent+fn17fIKDf31+f3+CgX9/goJ+gYaDfn2AgYGBgH6AgX59foB/e3t8foB+fX6BgoB/gYKCgoKAgIGCgH+AgX9+foCCg4F/gIGCgYGBf35/f35+fn5+fn5/f4CAgH9/gIGBgH9/f39/f4CAf3+AgYKCgYKCgoKBgoKBgH9/gH9/fX1+fn5+fn9/gICAgICAgICAgICAf4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+AgICAgICAgICAgICAgH9/f39/f39/f4CAf4CAgICAgICAgIA=","f39/fn59e3l3dHFvbW1wdX6KlJuhpKanpqSgl4duYlpVUU9PUFJWXWd7laGorK2sqaSbhWdbVFBOTk9SWmmQpbC2u76/wL+9urWvp5l8aGBbW11fZG9/jpien52blH9pXVNMR0RCQUFCREhMUVdhc5Kfo6Slp6ahlntlXFZQTU5TWmaGoK22vL6+vbivl1pJQDs6PEJPhLPByc7Q0M7LxbqcUD82MC0rKywvNDpGYaq7w8bIx8S+tKNjS0E7ODc5PEFMbrDBytDU1tbV09DMxr2vflJHQkBAREtUY5astLi5uLOql2NQRkA8OTY0NDQ1NztASVZxnauxtLa4uLWtm2ROQzw3NThBWKzCzdPW2NjW0szAnEc4MS0qKSosLzU+TGqmt7/Dw8K+tJlZSD03MzIwMDI3QFSrws3T19ra2tnX0svBrmVLQj4+QUdTgrG+xsvOz83JxLeKT0I6NTIwLSopKCcnKS87XLvL09bZ2tnVzsGQQDEqJSMjJCcsNEN4uMbMz8/NycW8ql5GOzQwLSssLzQ+S22vwMrP09TU09LQzMfAtqmQaWFlh6m4wMPGyczP0dHPyLlnPzIsKiorLzZBXbDAx8vNzcrDtW5DNS4pJiUnKSsuMjlCVZ61vMDCwb25spxUQDYxLi4wMzlEYa2+yM/U1tfW09DNycK4qXxUTE1VY562vry1s7rI0tfUxpZIPjg0MS4tLjM7TrDI0NLT09PQy8ChSDkyLSspKSkrLjE1O0RXk6isr7GxrZxdRjkxLSoqLC4yOEFQmb3L0tXW1tXV1NPPy8jEvLSxsbG0trSwt8HIy87Qzse3cEQ4NDQ1NjpBSVadusTIysjDt4pKOzQwLSooKCgpKywvMzc8QUpfk6Gik2FOR0NAPj5AQURIUXKwwcnMztHU19nZ2djW087Kx8TAu7CdiZiotcDGxr+rX0U6NjY5PUNISUxYkK22urq0nVI/NjIwLi0tLjA0ODw/REpQVVxlaWVbUktISEZDQUFCREZITVh1orG8w8jMz9DR0tLRz83LycfGxcPAvr/BxcjIw7WOUUI7ODpDVIKms77FycnGwLefTzwzLywqKiorKywuLzE0NztCT2JtZFhPSUVBPDk3NjU2OD9Mi7S/w8jN0tTW19fX19bU0tHPzMjFw8C/wMLExMCuWUM7NjM1O0dXcp2tuMDEw72waUI0LCknJygqKywtLzI2Pk2HsLq8ubKnmHJbUElFQkBBQ0lTcqWyub/Fy9DS0tLS0M3Iw8C/vbinbV1haIOip39NPjcyMTQ7S569x8vP09bW1dLMwJlFNi8tLS8yNDY5Oz9FT1+AiWpTR0JBPjo3NTMwLSsrLC4xNTpFXqW7x87T19nZ2NfW1NLQzcjFxMXGycnDtZteTUlNYKW8x8zMzdDS0s/Kv55HMykkISAhISEiIyUoKzI6Q0xSUkxISUlISUpGQj88Ojk7Q1B3s8PM09jb3d/f397c29jUz8rCubWzs7e1lEY4NTMxMjY/Vqi5vsTM0dLQy8CWQjEoJCIiIyQnKi4yNz9Qpbi6u7isjmFVSkJAPjgyMC0sLTE2PEh/tMHKz9LV2Nna2trZ19TQy8XExMPDwbJYPzc1NTdAU6fCzdLV2d3e3drTxZo/LSQgHh0dHR8hJCkwOEeRsLa4tKd4U0U+ODMvKygmJicqLzdIj7bEzdTY2tzd3t/f3drY1tXRzszKyse1TDYwLzAyN0F1wM7U2Nzg4N7a0L9iOiwjHx0bGxwdHyImLDVAU4uvvsC8uK14UUQ6Mi0pJiUlJiovNkeFt8fQ1tve4OHi4+Lg393a19TRzMChPywlJCQmKzRJts7Y3eHl5ubj3dO+TzEkHhoYFxcYGhwfIykzQFWovMXJyMS8p2dINy0mIiEgICEjKDFFrMPQ2uDj5ebn5uXl497a2NXQxYg0JSEhISQpNmXD1N3i5urr6ufh18RSLiIdGRYWFhYYGx8kKTE/VKzBx8nKycS1hkk4MCkjHx0bGx0hKTVUuc/b4eXm6Orq6efj3drXz8OdPSkgHR0eIis7osvY4OXq7Ozr6OLXxFEwIx0ZFhUVFRYZHSInLztIqcfO0NDPzcStVDgtKCMfHBoZGRskMkmmx9bf5Ojq6+zt6+bg3NjUzrlBKR4ZGhwfJTBcyNfg5uvv8PDt6OHWvj8nHBYTERAQEhQZHyUuPXvC0djd3NjUy7VVNikkHxwZFxYWFxwmM0yzzdvj6ezt7u/u6uXh3dfLkDEgFxUWFxshLE3I2uPp7vHy8e/q4dW6OyQaFRIQDw8RFBgdIys7lMTS2t3d2tbNvYo+LyggGhYTFBYZHCEpUc/g5+ru8fLx7+3r5+LWUiEYFxcWFhkfLZDR4Orw8/Pz8e3o49muMCEZFBEQDw8SFBcbICc1YcTR1dbW1dDAUz03Kh8YExESFRgYGyVEydzl6e7x8vDu7uzp5NQ9IBwbGBcaHylFxNfj7fL09PPw7Oji16kxIRcSDw8PEBETFRgdJDBSxNPTz83Jv5RHOCofGBUTFBYYGyAtTsba4+nu8fHv7O3s6uXYUyYeHh4fJCw5sdTf6O7z9PPx7ejj3cg8JBoVEhAPDhATFRUXGh8mNmO5xMXAvrqUPCwlHxoZGBYWGiErOXPJ2+Xr7Ovs7u/w7ufavUMxLCssLjZQvNDe6O/y8/Hu6uXh2cE6JBwWExAQERITExITFh0mMThATHiqrZNIMSgkIR4bGhwgJzNGosrZ4ubn5+jr7e3r49GGRUhHPz9MncXW4env8/Tz8O3o4tnBPCQaExAPEBESEhMUFhsiKTE8QTgzNz85LSUfHBsbGRgaHyk1SJHC1+Po6+zr6urs7uzk020zLjQ6O0Wtzdrj6vD09vXy7ujh2MQ6IhkTDw4ODxASFBUYGx8jKDI8QEA0KSUkIB0bGhkXFhgcJTVWtM7b5Orr6urt7+/s5tV6SoWfgq7Ezdjk6+/z9vb08e3o49zMOiAZEw8ODw8PEBESExYbHyMpLSwpJSIfHBobGhgWFxkdJTVYuNHe4uTn6Ort8O/r5Ni/mrnBusDN1Nvl7fL19/f18/Ds5dzGPCIXEg4NDw8ODxESExYYGx4kLCslIyEdGxoaGBUUFBYbKDpCVcLZ4ubo6ert8PDt6OHQtbzJycjO0dnl7vL09vf39fHt597NQiMWEA4NDAwNDxEREhUYGiEoKy4uKCIcGhsaFxYUExUYHCMxXMbS2+Lm6e7x8vHs4tPIz9PNxszT2uTt8/b4+Pf18/Hs5dhvIxYSDw4NDAwNDxASFRgaHCAnKisqIRgXGBgYFxUUExYcIi6XwsfW4OTo7vLy8Ozjy7rU29fU1NTd6fH19/n59/Xz7+ri0DcdFREODQwMDA0PEBIVGhseJSsvMicbFxgaGhgVExIUGBojSri0xNPd5uzx8vHu5tC/1d3c1svM2+jv9Pf5+fj29PHt59pTIhcSDgwMDQ0NDQ4QFBoeHR8lLS4lHRgXGRkXFRQTExUZIzuIn6rC2OTq7/Ly7+bSx9jg4d3U0d3p8fX4+vr49vXy7unaPh0UEA0LDAwLDA0OERcZGRsgJCcpIxkWGBgXFxYTERMVGCI9TkGPy9nl7/Pz8vDp1tTh5ODe2dfi7fL2+fr6+PXz8e3nyyscFRANDA0MCwsMDhIWFRMVGh4hHxkVFRgaGhkWExQZHR8nNUJWvc/b5+/z8/Hq39ng5+fk4d7k7vP2+Pr6+fbz8Ovm2TUaFBEODQwMCwwOEBIVFhMTFhocHRkUERMXGhoYFhUZHiMsPVGaxdTa4uzx8vLu5NTY5ern5eTl6/L2+Pn6+vfz8Ozj1V4gFBEPDQ0MCwsMEBQVExISExYZGhcTEhQVGBsaGBgdIiEkNEtqucjL1ubu8fDt5dnd6Ozr6ert8PT3+fr7+vfz8OzkzDQcEw8ODQ0NDAwNEhgaFxMSExUWFRMRDxARExYXFhgdIiMlMVa2x9LX3eft8PHv6NvV4enp5ubq8PT3+Pr7+/n28+/o10YfFBAODQwLCwoMERYXFRQTFBUXFhQSERIUFxYUFRkfIB0cIjFIX67O3eXr7vDw7OLd5Ovs6ejt8vX3+fv8/Pr28/Dq2kAeFRANDAsLCwsLDxUYFhIREhMUExEPDhATExMSEhYcHxwcIzNGnMjY4urt7/Hy7+bf5erq6Ons8fX4+fv8/Pv49vPs4LslFRAODAoKCQkKDRETEhIREBATFBIPDhATFRQRERUbHhsbIS5EosLS3+nu8PHx7+ji5+zs6ent8vX4+vv8/Pv49fPt4LImFQ4NDQwKCQkJCxATEhAQEA8RFhUPDRAVFhQREBMcIBsZIjVFnc7a4erv8fHy8evi5Ozu6+nr8fb4+fr7/Pv49fLu47skFRAODQsKCQkJCg4SEhAPDw8SFRURDg8VGRYREBQaHRsbIi03V8nZ3uTs8PLx7+vk4+nu7erq7vP3+fr7/Pv59/Tw6ddDHRIPDw4LCQoKCg0SExAQERAPExYSDg4RFBUTDxAYIh4aITM6P8Lb3+Hn7fDx8u7m4eXq7ezq6+/09/n6+/v6+PXy7OPHKxcQDg4NCggICgwQEhERFRYRDhMbFg4NERcWEQ8THycfGyZcuLfL2d/m7O7v8PLu5N/m7Ozq6uvv8/b5+vv6+fj18OnhwiQUEA8NDAoICAoOEREQERQUEA4SGBQNCxEXFRARFyAjICAqR7vIztXe5+3u7vDy7+Xb5O3u6+nt8fT3+fv7+/r49vHq4LwkFRAODAsKCQkKDhISERETFBEODhMTDQoOFRYREBQcIiQkJzFHjL/U3+Pn6+7v8PDr5OTq7+/v7/D09/r7+/v6+Pby7uXJKRgSDw0LCwsJCQsQFBIQEBITDwwNEhIMCg0UFBERFh8lIyErUaqrzN/k5Onv8fDw7+3o5urv8PDu7/T4+vv7+/r39PHr4J4hFBAODQwKCQgKDhERDw4QFBELCg8TDwoLERYUERMbKCsjIzWivsvY4OXq7/Hx8fHv7ezr7O/w8PHy9vn7+/n4+Pfy6Nu2KRkSDgwMDAoJCg4SExAODxQWEAsNEhALCw8TEhISFRwoKSQpTsDJ1d/l6u3v8PDx8O7u7u7t7vHz9PX3+fr6+Pb18uzfujEfFhANDAwMDA4REhERExMQDQwLCgkJCAkLDg8RFxwhMFdQQarS19ff5urs7e3u8PHy8vLx8vP19/n6+vr6+fj28unUQiEXEg4KCQkKCwsMDQwMCwoJCQgHCAoLCw0SGBwhKTlUdafF0dPY4urs7fD09fTy8fLz8/Px8fP19/n5+ff39vPs3qklFxEMCQgHBgYHCQsMCwoKDA0LCQgKDQ0MDRMcIig8ts7X3eLn6+vq7fHy8fP19PHw7unm7PDt6Orx9vf4+Pj49vLs5dc5GA8LCQcHBgYGBQYJDQ4NDA4SFBQRDQ0TFxEMER4kISlZx9Xg5ebp6+rq7u/u7fDy8vLx7unn6Ojo5+Tl6u/y9fj49/Tz8u7kyigVDw0MCgkICAkKCwwRFBEODQ8REQwJCxEPCgsVHBcZJjtTyNjX1d/k4uDj5+rt7err8PLv6+zx8/T09Pb4+fr6+fj39O/k064vGA8MDQwLCgoJCQwODg0MDAwNDAkIDA8LCAsTFxYYI0TEzczU4OXk5Obp6+ro6u7v7u7r5uXu9PTx8fX4+fr5+Pj28Obc0Z8mFAwKDA0MCwkJCQwPDgwMDQ4ODQkJDRMPCgsVHx0dLKLL09bZ4Obn5eTm6u3t6+ns7u7t7Ono7vT18vP3+fr5+ff28+7k0l0pGxMPDQ4OCwoLDxIPCwoNDgwIBwcJCQgICQwODhEYHSMwR0VKwdnf4OPo7e/u7vDz9PP09vb29/n6+vr6+vn49/Tw59eoOS0kGRIPEBMTEA0ODgwKCQgHBgYGBgYHCAkLDhIWGiMwQXvG197h4uXo6uzu8PLz8/T2+Pn6+vn4+fv7+PXz8ezl3LosHBUPCwkHBgUEBAQEBAQFBgYHCAoLDxESFR0nME7E0dni5+fq8PLy8/b39/n7+/r6+/v6+vn49fTz7+nl4NBSMiYaEg4MCQYFBAQFBgUFCAwRFBgbIi02LyYjIiEeGRkeIyAdJDQ+T8bW09DU1dvp7+jW4/P18Ozx8/Lw7+vl3dLDnjIiJDc1JSlXwsvY3tvTzcPG2+PcztPh6e7x8e/u6+bk4tQ1GxMQEBMRDAkICQ0SEAoHCAwPDAYEBgwNCAcLEBMZJC04u9vi5OXm6Ozu7ezv8vTz8/X4+fr5+vr7+/v7+/v6+vj28+/q38MzHhYSDgsKCgoKCQkKCgsKCAcIBwYFBgYFBggICg4TFhklNTI6wdTS1d/j4eXr6+rs8PL09fb3+fv8/Pz8+/r59/Lq3sk3HRQRDw0MDQ0NDAwNDg0LCgoLCwkJDA4PERQZHycxPU57scfT19rh5unr7vDx8vPz8vP19vX19vf5+vn49/f08OrgpyYcFQ8KCAgICAgICQoKCQkJCQgHBgcIBwcJCw4SGiElNMDX3ODj5ebr7/Dv7+/w8vPy8fHz9PX19vj5+vr6+vr59vLs48w+IhUOCwkIBwcHCAkKCQgKDAsIBwgICAkKCwwPExslKzOF0Nrd3+Di6O3v7u7w8fPz8/P08/Lz9vf39/j5+vr5+Pfz7ebdwCsYDwoIBwYEBQYGBgcHBwgLDAkICgwMCwwOEBQaICgzSLnQ1tja3d/i5ens7e3u8PHx8fLy8vLz8/X29/j4+fn4+Pf07+jdylImGBIQDgwMDQ0NDg0LCgsKCAYFBQUFBQUFBwkNEhcdLZbK1Nvg4uXn6Ors7O3w8/Py9Pb3+Pn5+fr7+/v7+vj39fHr4McwHBUQDQoIBwcHCAcHBwcGBwcGBgYHCAkKDBAYIi1CsdDe5Obn6evs7e7v8PDw7u/x8e/t7vDx8vP09fb39/b19PHr4ck4IRYQCwkHBgYGCAkKCgoKDBAQCwkKDQ4NDhATGSIrQLfIz9vj5uTj5Ofs7+7t7/Ly8vLy8/Tz8O7x9PTz8vL09fTy7+zm3MpiLh4VEAwKCgoJCAkMDQoJCg0NCQcHCAkICAgLDhEWHys1UcfY3+Df4Obr7Ozt7/Hy8vLy9PTz8/T19vf39/j4+Pb19PHq381UKR0XEg0LDA0NDAwNDAsMDAoICAgHBwcICQsOEhgiKzm/19rZ3N/h5efm5urt7Ozu7+7v8fHw8vT19vf49/f39vTx7OLPjS0bExANCwoKCgoMDAsKCwsKCQgHCAkJCgsOEhcgM2O7z93m6enn6Ovu7+/u7/Dx8fDw8fDv8PHy8vP19vb29fX08evgy0EkGBAMCQgGBgYHCAkJCQgKDQwJBwgJCgoLDREWHSpTwc7c5urq6uvs7e/v8PLy8fDz9fTy8vLx8vPy8vT08/P09PPw7OLTyVsjFRANCgoJBwYHCQsKCQcIDA4LBwcJCwwMDQ8TGCQ8VGTF3eXl4uDj6e3r6ezw8O/x8/Ly8/Px8PHz9PT09PT29vTy8Ozl3MlAJhwUDgwMCwkICQsNCwkICw4MCAcICQoJCQsOEBUgLzI9xt3h4ODg5Ons6+ru8PDw8vLy8/Tz8vP19fX29/f39vX08u/n3cw9IRoWEAwKCQoLCwoKCgoKCwoIBwcICAgICgsOERYgMkJlzt7g4OXo6Ojs7u/w8fHy8/Py8fPz8vP09PT19fb29fPx7urhzUEkGhUQDAoJCQkKCgoKCgoKCwsJCAgJCgoLDA8UGh8pQbbQ3OPl5efr7O7v8fLy8/P09PPy8vHw7/Dx8fLz8/T09PPx7ebczVAkFxIOCwoJCAYHCQoLCwoJCg0OCggJCgwNDQ0RGCAoOKLJ2OPo6Ojq6+zv8vHw8vTz8vLz8/Px7uvr7vDx8O7u8fPy8e7o39TBNx8XFBAMCgkJCQkLCgsMDQsLDQ0KCAkKCgkKDA4TGR4mS8rS2uTo5ubr6+js8fHu8fTz8vT19PP08u/w9PX08/T09PX18ezo4ctGKh0VEQ4KCQoKCQkMDQsKCgsMCggGBgcICAcJDREVGyk8Ysfb4eLk5eTn7O3t7vHz8/P09PT09PPz8/T19fX19vb29PHu6OHTUiYaFBANCwoICAoMDAsKCQoNDAgGBwgJCQgJDBAVGR4oPrnS2dvd4ebp6uru8fHy9PX09Pb19PPz8/T19fT09vf29fTx7Ojfy0AkGRIPDAsKCQkKDAwLCQoLDAsIBgcJCggICg0RFRsgKDicytbX09rk5+bp7O3v8/Py8/X08/Ly8PDy9PPz9PT09vb08O3o3MVGKRwUDw0LCwsKCgwNDQwLCwwMCggICAkJCgsNEBMYICw9ZsDS19rf4+Tn6uzu8fLz9PX19fTz8vLx8vP08/P19vf29fPw7ObYujoiGBMQDQ0MCgoMDQ4MCwsLCwsJBwcICQkKCwwPExkdIitDtMrR1Nnf4+bp7O3w8vPy8/X08vHv7/Dy8fDx8/T19vb08u/q4NKoLhwUEA4ODQwKCgwODQwMDAsLCgkJCQkICQwODxAUGiEyTE+j0d7g4eTo7O/w8PL19vX29/Xz8vLw8PHx7+/y9fX29vXy8O3l2LwwHRYSDw0MCwoKCwwMDAwLCgoLCgkICQoJCgwODxMZHSEwXLLI1tvd4+fo6evt8PHy8/P09fTy7+7t7u/t6uru8fLy8vLw7enhzUsqHRUQDg4NCwsKCwwODQsLDQ0MCwoKCgsMCwwQFBYZIi1EvtLa3+Lj5ens7Ozu8PH09fT09/f18u/s7fDw6eLp8PLy8vPy8vDp3dKjKBoUDwwMDAsKCwwMDA0ODAwMDAwMCwsLDA4ODRAUGBsiL2HK1tzh5eXk5ujo6Onr7vDx8vT19PLw7ejm6Ofh3ODl6e3v8PDw7ujg0n0sHRMODAwLCwsNDQ4PDxASEg4NDxMSDw0NEBYWEREYJCszVMDX5erq6uvt7e7v7u3u8PLz9PP09fTx7ejl5+fh1tfh5+vt7u3t7OfezUUiFhENCwoKCgoMDQ0NDhEREA4ODw8QEA4MDRARERETFh4tQZnK2uPo6+vq6uvt7u7u7O7x8/Py8/Px7enl4+Pj3tfY4ejr7Ovr6uffzV4rHBURDgwMDAwNDhAREhQVFBMTFBQTEhISExMTFBcaHiIqQrzR2uLn6urq7O7v7+3t7/Hy8vPz8vLx7+rm4+De29fY3eLl5+np5+PcykUoHBQPDQsKCgoLDA4PEA8RExMQEBEREBAQEBEVFxUWHCMsQq/H1+Pn6ezu7ezt7+7u7u7t7/Ly8fHx7+vn4d7f4NnLzNvk5ubn5+fk28A+KRwTDgwLCgoLCwwOERMUFBQVFxgVExQYGRgXFxcaISMeIC+r0Nri6e/z9fb29fT19fLu7ezr6+ro5ujp5d3Sw7rExJNCSK3K1tvc3N7bzGU0JRsUDwwLCwwMDA4SFRcZHB4eHRsbGxkYGBgYGBkZGRkZGh0jKzdky9/p7vDz9vf49/b08vHv6uXk4NnW1tTPyszT1MqzpqRgVZina1leV2OzvqdQR0AzKiUjIiAcGhwhIyIiJy0tLS4uKyopIx4eHhoWFRYWFRQVGB0hJzedy9vk6Ozv8PHx8fHv7ezp5uLe3t7d2NLR1NbW1M7Aq5hbQj5LVEhKcqSvwsvGurKURDQsJSAdHBsaGxsbGx0gIiIfHh4dHBoYGBcVFBUXFxYWFhgjNDIuX9jj5+rt8PP08/Ly8e/t6ubi4uPh4OHf3uDi4NzZ19TNt1ZWsb6qVWi4xMTBv7/Bt1U5Mi4nIiAeHBscHBsaGxwbGRgXFhUUEhISEhERExYXGBgZHi9MPji12+Lk5uru8fLx8vLy8O/u6+jn5uPj4+He3+Dd2dbT0MeZOzAxNzozLC45REVJXINxUT40LysmIh8dHBwcGhoaHB0dGxsbGxoZGRgXGBgZGRodICIkKTNMssfT3ubq7e/x8/T09PTz8vHu7Ovo5OHg3tvZ1tLQzsm/tJlLNzAxNjcxLS80NzY2NzczLikmJCMgHRsbHBwcHB0dHh4dHR0bGRkYFhUVFRUWGBocISUnLkKows7W2+Hn6uzt7/Hx8fHw7+7s6ujm4+Hg39zY19fU0NDMwbOlWz43ODk4NTQ4QktMTVqImHJPPzg1LygjISEfHRwdHR0eHh8fICAgHx4dHBwcHBwdHh8iJCcvRKrDz9nh5urs7e/w8PDv7uzr6eXh3tvX1NLOyMfJx8K/vrewrWhAODo7NzMxLzE3Ozg4QE5NQz87NTEuKiQhIB8dHBwcGxsbGxscGxsbGxobGxsbHSAiJCcrNVW8ytLb4+nr7e/x8vLy8vHw7+3r5+Ti39za1tDP09LNyMS/wMCnQzg5OjItKykrMzQyNj9PVEpGQD06MComIiEfHBsaGhsaGhsaGxsaGxoZGhoaGxsdHiElJy5GnL/O2eLm6Ovt7vDw8PDv7u3r6+jl5OHf3tvY09DT0ce7raKhUzcvLy8qJiUlJigpKi40Oz89QUZBQDkwLSomJCAeHh0dHBscHR4fHR4hIiMjIiUmJyoqLDA1SIetxdLb4eTo6+3v8PDw8O/v7u3r6ejm5ODc2tnV0czGvbKvp1tCOjcwKysnIyQkIiMkJSgqLTAxNTYzLy8uKCUkIR8eHBwcGhocGxwdHR4fISIiIyUoKSotLjE3PUigwMfQ2+Dj5+nr7e7u7+/u7ezs6ufm5OHe2tfU0M7Gvr+0sLV0UFhWSTgyMy8tLyknKzAxLzI9P0VhT0VPRz46NS8pJyYiHyAeHBwcHBwdHhweIiIgJScnKywuMjU+RUecvcXP1tzg4+bo6ezs7O3s6+vp6Ofj4N3a2M3AwrupoZdeRVutVEdOQEFAMjAsKSwpJignKDA0MzVAUVRWU1FYSD4+NCsqJyMhHx0dGxwdHBwfISElJiYqLS8xMzU3PUpXmrnG0Nbc4ePm6err7e3t7ezr6unn4+Hf2tTS0Mi5vsS/tKy3v7Snn1tIPjs6LigqLCopKissNkM/QkpWpYxTUD48PC0mJCEfHRoZGRkZGBoaGx4eICIiJykkKC4sMDQ1Q1+xxs7W2+Dk5+nq6uzt6+vr6efl5OPf2trZ1tXQzNPUzcrNzsrEwKtWTUU7MywrKywwKygxNDZDPTg+Rk48MDAtKysiHR4gHxoYHBsbHhwcHyQnJSYuLjFAPjlCXK+1u8rQ1dvd3+Lk5ebn6ejn5+fm5ePj4d7d3NjV1dPPycbIxby2rquvYkJFRDQuMzMqKzEuKi8zLysxOy4pMTApKSckIyUjHh4hHx0eHx8dICUhIiksLjI2PERZj3ekwMvLydLY2Nve3N/i4+Pi4+Xk5OTi4eLj39rc3NjV08/Nzc3Fsr7EsZifXktTVj01PT41NDU0MjU3MCwxMywoKiooJyYkIyMiIiEgICEiIiIkJikqLTI0N0BET2uHqLG2wsXFycvQ1NTW2Nnd3dze39/f3t/d29vY1dXRysfKzMK4xMbCvrSzt65sSEx8VD08QD40MDMyLSopKikmJSYmJycmKS0rJyozMisrMjIvNTo0OFabUU+ywr/Ey83Q1djW1drd2tfZ3dzW1trZ1dLW19LP0M/NycS8sa2neVVFPT48NTAwMjAsLCsrKyspKSstKyosLi8uLS4yNTc2Nz5KUEhKhbCro6qxucTIv77N0szJ0NHLytHPycrMyMjOzMDEz83AwcnEsrW+rllQXmRNQT09QEI/ODIyOjoxLTE2MjAzNTQ2Nzc3ODxBRUhITmBjaKWuo6zAxb28yMzKzM3Ly9DU0s7NztHSzcfM0MzJzc3DwszJubW3gVenqkM4SU84Mjc3MjAvLCwtKygpKScoKykmKSwrKSsuLzEyMzhAQ0Vco52guMC/wsfKzM/OzdHV1dTW1tXW2NfU1tbSz9LRy8rNyMHAvq6otadQSFhcSUFBQD9AQDw3NTk+OjU0Nzk6Ozk6P0VEQEJJUVBLTWaRY1dsjm+Ep51haJuAW2eSem2Vlmdsoqmbh4qOjpOOal9ynJBeXY6elJGUlKe0r5ilta+jtLurlK2zpaawm1+ds5lZeaaSanxvW2F1aVpVVFZZVlFRU1NXX1dQW35/coCDkKqyqaO1vLextru6uLe4vL26t7q7t7a6tq2usqd0aIKJY05FR0xIPzs7PD06NjU4OTc3OTg4Oz88Oj5FR0ZGSlNwjHKMrbe4uby9v8TGxcTGyMjJx8XGycjFwsLCwL24tLW1rph5gHhdUExNS0VCQUA+PkBCQUFBQURIR0NGU1lPTFl4iYaHkaWxsqustbm6u7m1ucC+tLK8vrauq6agoppmW2VmVU1OUE5IQ0JFRkE+P0JCQUJERkhIR0hPVlhZXm+Zo56aqLO1s7S1trm8ura3vL69ubi5u7q2sq+sq6ecg4GHaltaX1xTTUxPUEtJTVBMTllaUFNlYVZhhWtll553jK2vpamysrK3tbG2u7ausLKvsK6ajaelaGKPbFFUX1FKUVFGRU5NREJEQ0RFQkBESEdHS01OVV1cY4aLg56ppaGrsK2tsrOysbO3uratsbq6srG0s7GyraetqXRnoZ9WTV5pWVhaUVJvcFBPaXtfX2phXG2DbW2DfHucpJuWpa6rpqqwsa6rra+uraymoKSkkXeOjmNaZGtbU1FQUFFPS0pKSUlKR0NGTElFR0pISlNTS05ibVxbbIiWnpqSo7Cvp6qxsrK2ta2vuLm0sra2s7S2sqyvsamco6mij4yTinVwbGdobGddWFpiYVdUWV9dWFhbX2RhW2B4fWhrho2Mmp2MiJ+ilZSgnJWeoY6BnqSUgJCQh5KQb2h2bVtaYl1VVlpUUFRWVFNWWVpXVFVdZ19WVl1rdWRbZ5aXeomgoZqhp6Wor62kqbCspKyzq5+nramoqqWboaijlpidlIeGe29sZ2ZoZFxbY2piXV5eYGxqWlptfGNcZ3FobIV5a4SZkoeVm5KLmqCalJSNjJmckYCDio2Og25tgoZtY2JjZGllW1ddZGFbWFhbYmRfXmNmZGZta2p5hnh3f4aUnZyUlZ2hoaSknp+np6KjpaGeoqSfnaGgk42Zm5GLi4mIiYJ0cXRuaGxvaWRkZWdqaWVnb2xnbnRsbHmCeHJ4gYCIkImBkJaPiYyQkZGVk4ODkYyBh4J0eYR1aW16cmdobGZla2liYWRmZWVmZGJlamtnZ2xwcXV3dXeCi42JjZSVk5aXlpmdnZqanp6YmaCfmZmamZeXlZOSlJKKiYmCgoR6dnp5cGtvdHBrbnFsaW1vbGxycG1ydnFudHt7ent8fIWHf4SNjIaJi4qJiouJhoqMh4WIhICDg316enp3dnd2c3V1cXF0cnBxcW9vcnRzcnN1eHl2d3+AenuCgoCEh4aHiYmJjI2LioyOjIqNjYqKjIuJiYqJhoaHhIKFg35/gn99fn17e319e3p7e3p6e3p7fHx7e3x+f319f4B/f39/gICAgYGBgICBgoGBgYGBgYCAgICAf3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/","f3+AgH6AgX9/goB+fn5/goB8goJ3eomAcn2KenqPiHKDkX55kIt7kJeLkZ2UhZeYen2ReGqDfWBjeWhcZWxfZHZmYHuJanaWiY6loX6apotyo6R7lKeSbZqbZWOEaltjaFxYWltdX2BpcmhoiIlsfZ2dnaenoaeqoJynooOWpZFul5JdaJxyWouXV1RxZldwkGVunIttj3tcbJNrY4uLb4aNaGeLkXZnZ29nW2FvYGGbnmdyn4RklaB/j6innJ+ilGptmZZhaJ59VnGZWlyop3WfrZORq5tuoqV3nrCXZp6aWWSebFeFmFtZimNLVHlaTl1dSk1mVUpjiVNXnYten61vZq6ymZ2vp4qhraKarK2WnquNZKKlZ5e0oGirr2d2q4VdpKhia6KGXmZlXWNiYWdZT11tVVNkW1iKeFBXelVLXmJPW5NgUm+YamaRjnOVpZ+Zp6ufmaCUjqSgbpiuoJWztJumtqyesrSnq7GmoaFoXHVkV3d9Ul6iXkhcZkVHZlNFWXVLSWdcSFNsUE6YoFVcqJ5nn6hzjq6bZ6SrhZqumo+0taCquK6dsLOWeaemgJqrj2CZoFpbll1KbJpRVaJlTJWdRkymXEJqoElOp3xNapBWX3xTT2lmWmRkcaSZaqWuhJOtk5G4tZKwupiWt6RdrbeJn721n7a4dmusk1BppmNWoJ1RVnRHPExWQkdmUEqDZUFET0FAUVBIXoxnj55kaJZgWqCedKy1oa2+tJm0u6mnurmyur62s7y6rKy0qY6krZhtkpRjZpyGUleMX0pcj01GiIpCR5RRPFWTQD6OZjxKl0k+X2xFS2lQSWNmTVV8eH2cmJqsq52qtamNrruzrrzAtrW/vK60u7GsvL2urbitbHGAX2F5cn6Sa2iKWklUWkpQclNKanZSXGNKS1lKSGNfUHeWVmGGTUp8aFKXqXCZrX1lk1tUoJhVmLFqYaZqTYSRS1ipdVamrmqUtaNqq7SanbSrmrO2mJKunWSZn2R6ppV6mXphe2hQV21bWoOBX2R+dnCSoI54q7OAd7iwYrPBblW7pz9muk9Ku6M/a69BPolWQmyUSU9jUFdoTleXW1eldlSsrFB6sE9MrV8/mbdWbbp7UbaySl+2kVestIaVtq1aYaiUW56ucoawd0pxmk9Wp3lYp6xij7WgZbG3aGq1oVGsvm1gvKhHlbJIUr2PQqq1QEWoSjuBnEJQqWBTm3VTeKGdo5KNr6p7rrJZY7R4SZupUm6xYlSuo01bc0xQa0tHiYlRkKpSWbifRpm9i2S0g0ulqUdTpFxlr2BTtqxZub9Vdb9gQamtRl21Zkl9nVBHbq5tVrO0UpXBa0OvrkJbs0lEs6hOp7hyqMGulbu7nKWtaFuPXkhWh1RQnKWQs7ucZKCaYF1YV2tgVWRVSHKrY3O2rqC6tmmQrI+ClVNIUFJTWluUsqFxqp1Qc6tUR5CMRUVPREJUb2aNrbi7rmOQtINKepNAQGZGNUdqSWrAuKbAxbq5tHiMrG1LS0M9R0tCTIB9p8C8scbKtLHChT5jdTk9WT4+rqtav8zAyNLItcC2SkJEOjQyNjo3Qba/rs3YzMTSxVeutjUvOioiKTEqNbjJytfc1M7U18q+sUsuJiEaGiAnMaHP0tvk5N/h4djPwjUaFhYTEhkjKlXV4ubs8PHt6OHOMBsTDQwPEhIYML3V5vDz9Pj27N/RKRIQDAcKDw4SIz/G6e/v9vn39PLbMC0XCQkKCAsPDhZR1eby8vT6+/bv6GUfGgwFBgkJCQ4WJtbv8fD3+/r39eYuKiMKBAgJBwwTDyDg7u7w9vr6+PXthCouDgQHCQYKFA8V2e3q8fb2+fv27N46HRQJBAcJCAwVFy3o8e3x+fn4+PXdODkZCAYIBgcOEhMv3Ovy8/P4+vfz7r0hHxAGBggHChQYHr3n7/P09Pj59e7gLBsXCwUHCgkPGhsm5PHt8Pj49vf04D8wGgsHCAgIDRQYJdbs7+/1+ff29ulSPSUMBwkIBwwTEx/T5+vx9ff5+PXt2DoeEAgGBwcLERUfud/r8/T1+Pr17uZBFRUOBQYLCgoaJCPd8u7v+fn19vXeOjMWCQgIBwkOFBgs3Ozv8fb59/b06LAuHAwHBwgIDBQaIc/r7e72+ff29uqxPx8NBwgICAwSGCG16O/u8/j49vXxzisnEggGCAkKERofRuXv8PL2+Pf28dgwIhYKBgcJChAaHTPh8O7w9vf29vPcNS4XCggIBwoRFho72+nw8vL2+Pby6rkkHBAIBggKDRUdJ8Hn7/Hy9Pf39O3aKhkWCwYHCwoPISQt5fPu7/f39PXz1ikuGAoICAcJERcaMd7v8PD0+Pb19OY4Jx0MBwgICA8ZGSra6e309fT3+PPo0ioVEAoGBgoMEB0sVuTy8fH3+PX08tUlIRYJBwgJCxEbID/f7vHx8/f39PHkOiAaDQcICgsQGh8n0ezv7/L39/Xy6rMgHBEIBwkKDRggIpHm7O/09fX29u7VOB0RDAgHCQ0RFyY8z+zy8PP49/Tz6TkgHw4HCAkIDxkYItDn7vP09Pj58+nYKRYSCwYGCg0QGSRO4e/z9PX3+Pbt2D8bEQwIBQcOERQopdLr9PPy9/f08uc2HRgNBwcICREZHDza5vD18vL49+7p1x4UFQoFCA0NEyYsWeXw8fL09fb069hDGhEOCQYKEBIZPKTI6vPv8Pb18fDoORoZDwgJCgwRGyM4zuPu8vHy9vXu59MiFRUNBwkOERUjOa3g7vDv8vb08OvWKxwWDQgJDA4VHiiW3+nu8fLz9fPq2l0eEw8KCAsQEhgwudPn8fLy9ffy7Oe9GRMRCQcLDQ0WMTy56fHw8vb28u/oXhsWDwgHCQsOGSo90Ory8/T3+PXw5rcdFA8IBgkMDRUtQc3t8/H1+ffz8OMxGRQLBgYJCg0ZK0De8fLy9/n28/DbKBsSCAUICgoQHi6w5vLy9Pj59fLrxh8XDgcFCQoLFCc60e7z8vX6+PPv5TcaFQsGBwsLDh03X+Hy9PL2+fbv6NEcERAJBAcMDA8qZLXq9vLz+fnx7OQwFBMMBQYLDA8jSIPl9fX0+Pr18OqwGBQPBwUJCwwXMDrS8PTy9vr38ezVHRMQCAUICwsSJjjE7PT09vn59O7gLRUQCgUGCQsPHjas5vP09fn59fDoUhgSCwYGCgsOHj6I5fT19fr69vHstxkUDQUFCQoLFy1P3/H09Pj69vDpvBsSCwYFBwkLFCVB3/H09fn69/Ltzh4VDgYFCAoKFC1F2/L29fn7+PLv2R8UDwcFCAoKEygx1fH09Pn79/Pw1B0XEAYFCAkJEiUpyvD08/j79/Lv1x8VDwcFCAkJESEsye708/j69/Lw3CIYEQgGCQsKEyk00O/09Pj69/Lu2iUXEAgGCQoLFCMw0+3x8/j59vLszyMXDgcHCQoMFSIy1uzx9Pj59vLqySQXDggHCQoMFiM42+7w9Pj59fLsySYaDggICgoNGCU63e/x8/j59vLryyYZDwgHCQoMFSU82O3y8/f59vHr0CQXDwgHCgoLFSUx0e7y8vf69vHs0yMXEAgHCQsLEiQ80ezz9Pf5+PLr2CwXDwkGCAoMESA5y+rz9Pf5+PPt3jAYEQkGCAoLEB8zxuny8/f5+PTv4j4bEQkGBwkLDhkwxOPw9fb4+fbv5L0cEAwHBggLDBMwt9rv9fX4+vfv69QdEw8HBQkLChIsT9Lv9PT3+vfx7dolFxAIBQgJChEgOdDs8/P2+vj08OU2GRMKBQcKCg4cMqrk8fP1+Pn18Oq/HBUNBwYJCgwVKnDZ7vT09/r38O3fJRQRCQUICwsPIUXB5/Pz9fn58+7oShkVDAYHCgoOGSd24u7x9Pj59vLryiIYDgcHCQoMFCE71urx9Pb5+PPv5DYYEwoGCAoKDhopoeLv8vT4+fbw68QdFg4HBgoKCxUlPdXt8/P2+vjy7+QnFhQJBQgLCQ4gNJ/m8/P0+fr07+ybFhUNBQYKCgsYLD/c8PP0+Pr38u/ZHhgRBwUJCQkTIy7Q7fL09/n59fDlOBgTCgUGCQkNGSee5PH09vj69/Pt0iAVDgYFCAkKEyI82e3z9ff6+fXv5TcVEQkEBQkJDBgvtOTy9fX4+vfy7NAeFA4GBQgJCxMjTdzt8/b3+fn17uRAFhAKBQUJCwwXM8Lh8PX19/r48OnVHhIOBwUICwwRIlbX7PT19vn59O7kORYSCgUGCgsNGS204/D09fj59/HpziESDAcFBwoNEh+X3Ony9vf5+vbs4U8XDwkFBgkMDhgxyeXw9Pb4+vfw6cscEgwGBAgLChMoSNvv8/T4+vj0790sGhAHBQcIChEaKdXr7vT4+Pj48uC/KBAKCAYGCw4QH8re6PP29vj69OjeUBUNCgYGCg4PFj/Y4+729vb5+O7g0SIOCwkFBw0PECTS3+jz9/b3+fTk01kWCwkHBgkPERin4uXv9/f2+ffq28ocDQsIBQgNDhI21N/t9fb3+fjw4tEuEgsIBgYKDxAbvuDo8vf3+Pn16dlFFw4KBgYKDA4ZO8vl8fT3+fj28OB4IhIKBwcHCg8UJc/j6/X49/j58d/TNhELCgYGDA8PIczY5/X39fj58OHVOBMMCgcHCxESHKbd6PL39vb48+LFPBYNDAkHCxETHbHZ5fL29fb38eTUOhkSDQgIDA0RGy7D6PHx8/b18vDjSCkkFAsLCwoOGRsjzens7/Lx8fPv49CTJBkUDQoNEA8VJy5o5u3q7vPw7PDq0bdBHxYRCw0SEBMmJiff7uPr9u/m8e/NxNowFRYQCg8UERYhJl3g5Ofx8ent8OTU4dAeGh8QChEYEhgwKS3d7Ons8Ozq7efa1LcsIBYODhISFBseI4Hc5Ojr7O3s6OXh0aU2IBYTEhIUFx0eIa3g3eLw7uTr8NzE4cseICUTEBkZEhgmKDvc6OTl7uzi5enRlNJmGBocERIcFhIgOsLi3t/x8uPq8ti47NURGCoNCRcTCRQ7MGXl6+3y8/Lv6ebmxx4aFgsLEQ4KEysyzuzr6/b37/Dy4dbhJgsSEgYIEQkIMM014fTx8/n17/Lu4dMjDRAOBwcKCQwfN73p8PP5+PP19uni4x4JEBEGBQoKCxk3vuPv9fj29Pbz4+DgHgsSEwcHDgsKI5k42vDw8/j28fLs3t1TEA8WCwYMDQkWWzfG7u7w+Pfu8fHg3tIUDBkOBAoPCA50ekfr9PL3+fPv8ezfuxsOEA0GBgkJDCFNpeTy9Pj59fLz7uXaIQ0QDwYFCQkIGZOf3PL4+fn49vPw79UUDxQJAwcIBAokJjbp8/b6+fb39u/s0REPGAkCBwkEDDEsM+v29/n69/Xz8elAExUXCQQICQcPJSNz6u/0+Pb09vHr68YWFhoMBQcKCAsbMDXX8PT09fj38O/wzhkfJQ0GCgkEDS4aHOXv7ff49fb18O/UFh0lCwYKBwURMBkk5+rs+fjt9Pfp5eEYDzMaBggNBwoxKRPP8enw+PHs9fLk3EQYHx8LBQgJCBYtFjDw8/H4+PP19/LdLiQqEwcFBQUKGBoayPD2+fn29vn26tUmFR0SBQMFBwoUGCPV7fb59vX69+rt5BUWSg0CBwgEDBwUIeDu9Pf1+Prz7/PZFzBlCwMICQMJKBgR4/fv9Pz49Pj258EsHhcMBQQEBgsVGSDb8/X2+vj09vXjRiwaEA0HAwUICxknIuD39ff89/L49NeyKxcbEAUFCgoMHSwi3fj18fn59Pbx1qkoGSEOAwYNCQgZKBzM9vXt9/zz7/bqJR41GgkGBwYHEBcYJNXy9vL1+fX08ts+HxgvEgIHEwoNLRoa5/Xv7PX48+/y4DNOQx8TCQgPDgsVHRuP7e7k8fny6vLrp0RBLxcIChIICi8cEdry6e72+PXx9PHLU8wsFA8LCgsNFxkXrejm6/Pz8vPw3sa1IBcfDQQLDwgOHBMi5Ojk7vX18vDr29KvIiEaCgwWDQwgKCbM5+7w8/f17+/pyFIzIh0OBwwQCw8fIjPh7+/t8/j06+vjNiFiKQoHERQLDhkfJdbw6d/z+O/s8N6nvEcqFgkKGBQLEh8gWebr6fD29vDq6Ns/NGMlDgoTGQ4QPD4f2/Lh4fXz5ertzyw2OyAUDgwOExESHTCb3uvr7PPz6+vsyyxDMBoSDA4UEBMmJy/c6+zt8PTv4+zjIS7HGxIWDQwYGRQYNNHW5O/p6PTu2eHWKjRLIRQQERcXGCEiL9rp5OHu9O3n6+BASrEnFxYSDxMbFBU2usTm7Onu8e7s5NfGLSRXJg0OHBgRHSobP+zo2enw8PDj3ONaKsEpEhYXFhYPGCoZRea81/Ln4/Df1uaULq4kHSEQER4VEx0iSsnU6ung8PLg3OLGUUUwIxUTHBgTGyIth87g5Obv7uft6cvY0iQrPhYSHhgRFh4fIkzZ1dTq7OTp6tPF2aQjKigYGR8ZGB4gLra60+jo4+zw5Nrl4Ucvry4UGCcdFx4hIDG1yNTf4+jr39XgzjagOxgfIxQcJBMdkCY23bHH7uTS7ejI4uA8cKcfITUfFBosKR0vxkKv6eHG5urQ2uO/QEc3PiYUHTcbGEI+J8LcydTl5N3Y2t/RY76sJyw+HxkoKSQvNTViwtff1NHf2s3X0U1ToDkuJRofMScfLj00wd3Qxd3i29bc1o6g1KYnNzUdKkUfHT9FR8W6vNfS0+DOR9HaVTmsQicuQTMiIDJOMzi/x8bW2NPWz8fTylCaqzc8XSsfMaIyIzJ6YrnTzrXG2tiyr8tZQs1mIC5XMTk5JTNgQbS8Q9LiycPXsKnXyFBaQUZVMTE3JjG8QCx1wsLPzMXOyMTOqTyyxUM1RDctPVM2LzlIr8q+tNDVy8TAsLS6o15JP0A+NzY5ODpDXHhXpcrJvcjIlrnSu0Khozc6UD87QklZQTmZr2DGzVyh0MaUoLTEtkRLSTVGUTI9Zjc8sHFAYcXOvKjGuYrOxz1jv0xKajo/lU1CVEtDXrOtpcbDUL7Vejq6rEWmWTZKVkhgRT6UY0GfvqCSur2svsljQsfBOFm/RUWwY0NDVK5NRcizMq7Qb1KhUKu4R1ZrP6C9PDmIYlJVSHOsk7q5SaLMrlO8qEautUZPd1OqnTtovEJRxFNDxLdPrp5lvKFMfktHsFM5gppJoq1RcqeIsLWJpbeiqb2UR6K2T1KVRUilUUqqaFGqdFetnZ+6bWnBjkSrakGqmjxboEJZsFJbtGlTsqhetr+JkbmlWYaccmRhb2RQYJtpaI9dYZ+OaI2ipJWcq2tXpoxNjptPX3Rbn5lYmoxTrq1Hc752S6+0UlWvnEtanmBOVnmVVE6lmklqsGJjs6lmk66mfJyqYVKio0tMpKVWX6ZlT6WvZ52tYou1o3aan6uiVm6saFakpWFbfppoVH+mamOkmV2WsJVknZ9lY2txeFJRqZxGUXdVf6RUZKxtg7FpVq2nXWFnhJdWU5qCVHSVV1aBlJuhhYumjnusllilpU+UuFxNqKFWdpxkY6SsgmKgraCgqaeYeZ2mXVeso0tTm2hUbYNZVZewdE2QtJBlq6NVbqRaVKKXUVWFn4dRWaV0U5ufVGOik4N2apaUXV10gXZgZ5NsZ55yVp2oaYuqjY+wo2amsWxbl5SDmm5YbI+MbllomXuZqWZerKuLoZtqkaCRd19ilW9VYWxcaItgVW2glWlsioqKk4xzdISFh4RuaWpmg5pfVpKJVG+fZ26aaniqkmGaqZqChpOPepieZV2VnGxpenB0m6FzXpWrkF6LoH6Jo4Rej6N7YnJ6Y2B9j2FdkpNlco90d4+FiJGLk5Rxd5uHYW2IZl5uf3Bud3RtaXGOkH2Cj4yPmpuIdpGcgWqHi3CHl3tvgXhyhHt0hn93l5xycJyaeoCJdnqPiWxogI5rZX96aXuPe3WAjZGAepGKcYqSc3qWgW6MjGtyhm5qg3tlbox4Z3yUfnKOjHaJlIJyeoyOcGeAiW+AjWlumJF1io2ClJZ8g5OMiY+EdHmPknZrhI10eodtbI+Ma2x9gXV0g4J0eo6CcomQeniJhHyBfHl7gIN8dX2DeXmBfYaMdnGKjHl7hYB/hX97f4KEf3l/g3l6hoZ+e4GHhn9+g3+Bhn13gId+eoCBfICGf3d+h4B9hIB6goV6e4SAe4GBe4CEf32AgH+AgH5/f3+BgH9/gIF/f4CAf3+AgH9/gIB/f4B/f4CAf3+Af3+AgA=="]});var Xf={};k0(Xf,{ambient:()=>Mh,bark:()=>xh,boing:()=>vh,buzz:()=>Ks,chime:()=>pa,crunch:()=>Nf,flap:()=>Wf,lap:()=>Uf,muted:()=>un,pant:()=>Ff,pour:()=>Bf,rustle:()=>Ys,scratch:()=>yh,setMute:()=>Lf,shake:()=>Of,shutter:()=>Hf,sniff:()=>Gf,snip:()=>kf,snore:()=>zf,splash:()=>Vf,step:()=>Df,unlock:()=>fs});function fs(){try{if(!te){te=new(window.AudioContext||window.webkitAudioContext),us=te.createGain(),us.gain.value=.7;let i=te.createDynamicsCompressor();us.connect(i),i.connect(te.destination),Oo=te.createBuffer(1,te.sampleRate*2,te.sampleRate);let t=Oo.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}te.state!=="running"&&te.resume()}catch{}}function Lf(i){un=i,us&&(us.gain.value=i?0:.7)}function Fn(i,t,e,n,s,r="bandpass",a=.004){let o=te.createBufferSource();o.buffer=Oo,o.loop=!0;let l=te.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=n;let c=te.createGain();return a0(c,i,a,s,t),o.connect(l),l.connect(c),c.connect(us),o.start(i,Math.random()),o.stop(i+t+.1),l}function xh(i=1){let t=[],e=.02;for(let n=0;n<i;n++){let s;do s=Math.random()*mh.length|0;while(s===r0);r0=s;let r=.97+Math.random()*.06,a=$M[s]/r;t.push([e,e+a,s,r]),e+=a+.07}if(te&&!un){If||(If=mh.map(n=>{let s=atob(n),r=te.createBuffer(1,s.length,22050),a=r.getChannelData(0);for(let o=0;o<s.length;o++){let l=s.charCodeAt(o)/127.5-1;a[o]=Math.sign(l)*(Math.pow(256,Math.abs(l))-1)/255}return r}));for(let[n,,s,r]of t){let a=te.createBufferSource(),o=te.createGain();a.buffer=If[s],a.playbackRate.value=r,o.gain.value=1.05,a.connect(o),o.connect(us),a.start(te.currentTime+n)}}return t}function Df(i=1){if(te&&!un){let t=te.currentTime;Fn(t,.025,3600+Math.random()*1400,3,.05*i),Fn(t,.05,260,1,.1*i)}}function Nf(){if(te&&!un){let i=te.currentTime;for(let t=0;t<3;t++)Fn(i+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function Uf(){if(te&&!un){let i=te.currentTime;Fn(i,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,i+.07)}}function Ff(i){te&&!un&&Fn(te.currentTime,.13,i?1700:1150,1.1,.05,"bandpass",.05)}function Of(i=1){if(te&&!un){let t=te.currentTime;for(let e=0;e<13;e++)Fn(t+e*.085,.07,520+(e&1)*240,1.2,.22*i*(1-e/18),"bandpass",.02)}}function yh(){te&&!un&&Fn(te.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function Bf(){if(te&&!un){let i=te.currentTime;for(let t=0;t<42;t++)Fn(i+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function pa(){if(te&&!un){let i=te.currentTime;[784,1047,1319].forEach((t,e)=>{let n=te.createOscillator(),s=te.createGain();n.type="sine",n.frequency.value=t,a0(s,i+e*.09,.01,.14,.5),n.connect(s),s.connect(us),n.start(i+e*.09),n.stop(i+1)})}}function vh(){te&&!un&&Fn(te.currentTime,.12,300,1,.35)}function zf(i){te&&!un&&Fn(te.currentTime,.9,i?210:330,1.6,.09,"bandpass",.45)}function Hf(){te&&!un&&(Fn(te.currentTime,.03,3e3,1,.3),Fn(te.currentTime+.07,.04,2200,1,.25))}function Ys(){if(te&&!un)for(let i=0;i<6;i++)Fn(te.currentTime+i*.06,.08,4200,1,.13,"bandpass",.02)}function Ks(i,t=0){if(!te||!da&&!i)return;let e=te.currentTime;if(!da){let n=te.createGain();n.gain.value=0,n.connect(us);let s=te.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(n);let r=te.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=te.createOscillator();a.type="square",a.frequency.value=237;let o=te.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=te.createBufferSource();l.buffer=Oo,l.loop=!0;let c=te.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=te.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(n),r.start(),a.start(),l.start(),da={g:n,o:r,f:s}}da.g.gain.setTargetAtTime(i?.1:0,e,.04),da.o.frequency.setTargetAtTime(118-t*22,e,.05),da.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function kf(){if(te&&!un){let i=te.currentTime;Fn(i,.03,5200,5,.3),Fn(i+.055,.035,3700,6,.34)}}function Gf(){if(te&&!un){let i=te.currentTime;for(let t=0;t<4;t++)Fn(i+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function Vf(){if(te&&!un){let i=te.currentTime;for(let t=0;t<5;t++)Fn(i+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,i+t*.03+.14)}}function Wf(){if(te&&!un){let i=te.currentTime;for(let t=0;t<16;t++)Fn(i+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function Mh(i){if(!te||!gh&&!i)return;let t=te.currentTime;if(!gh){let e=te.createGain();e.gain.value=0,e.connect(us);let n=te.createBufferSource();n.buffer=Oo,n.loop=!0,n.playbackRate.value=.5;let s=te.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=te.createGain();r.gain.value=.6;let a=te.createOscillator(),o=te.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(e),n.start(),a.start(),gh={g:e}}gh.g.gain.setTargetAtTime(i?.13:0,t,.6)}var te,us,Oo,un,a0,If,r0,$M,da,gh,o0=Qn(()=>{s0();un=!1;a0=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};If=null,r0=-1,$M=mh.map(i=>atob(i).length/22050);da=null;gh=null});var L_=H0(()=>{os();Lm();Af();jm();$m();i0();o0();Ts();var le=i=>document.querySelector(i),bh=Math.PI*2,Ue=(i=0,t=0,e=0)=>new J(i,t,e),Ma=i=>Math.atan2(Math.sin(i),Math.cos(i)),ga=new URLSearchParams(location.search),ms=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,mi={get(i,t){try{return JSON.parse(localStorage.getItem("sugar."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sugar."+i,JSON.stringify(t))}catch{}}},Cs=le("#c"),In;try{In=new ih({canvas:Cs,antialias:!0,powerPreference:"high-performance"})}catch(i){throw le("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",i}var Lh={lite:{n:[5e4,7e4],seg:[4,5],dpr:1.5,sh:1024,min:.45,keep:.2},std:{n:[105e3,165e3],seg:[6,8],dpr:2,sh:2048,min:.4,keep:.06},ultra:{n:[19e4,28e4],seg:[8,9],dpr:2.5,sh:2048,min:.6,keep:.02}},Zf=(()=>{let i=new URLSearchParams(location.search).get("dog");if(!i)try{i=JSON.parse(localStorage.getItem("sugar.model"))}catch{}return Lh[i]?i:"std"})(),Pi=Lh[Zf],v0=Math.min(devicePixelRatio||1,Pi.dpr),wr=1,Tr=v0;In.setPixelRatio(Tr);In.toneMapping=xo;In.toneMappingExposure=1.02;In.shadowMap.enabled=!0;In.shadowMap.type=fr;var Bn=new rr;Bn.background=new ie(15327442);var t_=new oa(In);Bn.environment=t_.fromScene(new ah,.04).texture;Bn.environmentIntensity=.46;var Ve=new zn(38,1,.15,140),Dh=Ue(.62,.8,.46).normalize(),Kn=new po(16772306,2.15);Kn.castShadow=!0;Kn.shadow.mapSize.set(Pi.sh,Pi.sh);Object.assign(Kn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});Kn.shadow.bias=-.0012;Kn.shadow.normalBias=.035;Kn.shadow.radius=3;Bn.add(Kn,Kn.target);var $f=new lo(15397631,13212266,.32);Bn.add($f);var e_={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},Rr={},De=null,It=null,he;function n_(i){if(Rr[i])return Rr[i];let t=new Te;Bn.add(t);let e;return i==="groom"?e=e0(t):i==="walk"?e=n0(t):(e=Zm(t),Object.assign(e,{root:t,treats:[],room:qs,light:e_,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),Rr[i]=e}function Xo(){let i=innerWidth,t=innerHeight;In.setPixelRatio(Tr),In.setSize(i,t,!1),Ve.aspect=i/t,Ve.fov=i<t?46:36,Ve.updateProjectionMatrix()}addEventListener("resize",Xo);addEventListener("orientationchange",()=>setTimeout(Xo,250));Xo();var M0={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u6E05\u723D\u88DD\u6216\u8005\u5277\u6652"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u5C0D\u4F4F\u500B\u6D77\u5420"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},ko=M0.home,ds={},Eh={},Rh=i=>De==="home"?i:i+"."+De;function cd(){let i=ko.filter(t=>(ds[t[0]]||0)>=(t[2]||1)).length;le("#tn").textContent=i+"/"+ko.length,le("#tl").innerHTML=ko.map(([t,e,n=1])=>{let s=Math.min(n,Math.floor(ds[t]||0));return`<li class="${s>=n?"ok":""}"><span>${e}</span><b>${s>=n?"\u5B8C\u6210":n>1?s+"/"+n:""}</b></li>`}).join("")}function en(i,t){let e=ko.find(r=>r[0]===i);if(!e)return;let n=e[2]||1;if(t!=null){let r=Eh[i]||(Eh[i]=[]);if(r.includes(t))return;r.push(t),mi.set(Rh("sets"),Eh)}let s=ds[i]||0;s>=n||(ds[i]=s+1,mi.set(Rh("prog"),ds),ds[i]>=n&&(ni("\u5B8C\u6210\uFF1A"+e[1]),pa()),(i!=="walk"||ds[i]%10===0||ds[i]>=n)&&cd())}var l0;function ni(i){let t=le("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(l0),l0=setTimeout(()=>t.classList.remove("on"),2300)}var ue=Ue(-13.4,.16,-11.4),z={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},ee={yaw:.05,pitch:.1,dist:13,tgt:Ue(),drag:0,ty:2.5,boost:0},Ln={x:0,y:0,run:!1,keys:{}},td=200,_0=[],xa=[];{let i=1,t=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<td;e++){let n=t()*bh,s=e/td,r=1.12*Math.sqrt(t())*(1-.35*s*s);_0.push([Math.cos(n)*r,.22+.62*s+.12*(1-r),Math.sin(n)*r,t()*6])}}var Bo=new Me,ed=new Hn,c0=new Xn;function Ch(){if(De!=="home")return;let i=Math.floor(It.food.level*td),t=0;for(let e=0;e<i;e++){let n=_0[e];Bo.compose(Ue(It.food.x+n[0],n[1]+.05,It.food.z+n[2]),ed.setFromEuler(c0.set(n[3],n[3]*2,0)),Ue(1,.72,1)),It.kib.setMatrixAt(t++,Bo)}for(let e of xa)Bo.compose(e.p,ed.setFromEuler(c0.set(e.a,e.a*1.3,0)),Ue(1,.72,1)),t<260&&It.kib.setMatrixAt(t++,Bo);It.kib.count=t,It.kib.instanceMatrix.needsUpdate=!0}var _a=-1;function i_(){if(!(_a>=0)){if(It.food.level>.8){ni("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}_a=0,ni("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),Bf(),en("call")}}function s_(i){if(De==="home"){if(_a>=0){_a+=i;let t=It.scoop,e=_a,n=wt(0,.45,e)*(1-wt(2,2.6,e));if(t.visible=!0,t.position.set(It.food.x+Nt(9,1.5,n),Nt(13,4.4,n),It.food.z),t.rotation.z=1.95*wt(.35,.75,e)*(1-wt(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)xa.push({p:Ue(It.food.x+.25+(Math.random()-.5)*.6,3.9,It.food.z+(Math.random()-.5)*.6),v:Ue((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});It.food.level=Math.min(1,It.food.level+i*.85)}e>2.7&&(_a=-1,t.visible=!1),Ch()}if(xa.length){for(let t=xa.length-1;t>=0;t--){let e=xa[t];e.v.y-=60*i,e.p.addScaledVector(e.v,i),e.a+=i*9,e.p.y<.25+.6*It.food.level&&xa.splice(t,1)}Ch()}}}var S0=new ki(.13,.9,6,12),b0=new hn({color:11821615,roughness:.7});function r_(i,t){i.open=!0,i.t=0,Ys(),en("gift",t);let e=new Kt(S0,b0);e.castShadow=!0;let n=Math.atan2(ue.x-i.x,ue.z-i.z)+.5;e.position.set(i.x,i.base+i.h,i.z),It.root.add(e),It.treats.push({m:e,v:Ue(Math.sin(n)*4.6,11,Math.cos(n)*4.6),g:It.studio&&i.z<-8&&i.x<0?.16:0})}function a_(i,t,e){let n=new Kt(S0,b0);n.castShadow=!0,n.position.set(i,t,e),It.root.add(n);let s=z.yaw+(Math.random()-.5);It.treats.push({m:n,v:Ue(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:It.groundAt?It.groundAt(i,e):0})}var Jo=70,hd=new Be,Go=new Float32Array(Jo*3).fill(-50),nd=Array.from({length:Jo},()=>Ue()),zo=new Float32Array(Jo);hd.setAttribute("position",new Fe(Go,3));var ud=new qa(hd,new Zr({color:14129830,size:.13,transparent:!0,opacity:.75}));ud.frustumCulled=!1;Bn.add(ud);var o_=0;function h0(i,t,e=14129830){ud.material.color.setHex(e);let n=o_++%Jo;Go.set([i.x,i.y,i.z],n*3),nd[n].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),zo[n]=.8}function l_(i){let t=0;for(let e=0;e<Jo;e++)if(zo[e]>0){t=1,zo[e]-=i,nd[e].y-=16*i;for(let n=0;n<3;n++)Go[e*3+n]+=nd[e].getComponent(n)*i;(zo[e]<=0||Go[e*3+1]<0)&&(Go[e*3+1]=-50,zo[e]=0)}t&&(hd.attributes.position.needsUpdate=!0)}var c_={sit:1,lie:1,sleep:1,beg:1,belly:1};function on(i,t={}){if(!he||!z.playing)return;fs();let e=z.act;if(!(e&&e.n==="jump")){if(z.idle=0,z.auto=null,c_[i]&&i!=="belly"&&z.rest===i&&!e){z.rest=null;return}if(i==="sit"||i==="lie"||i==="sleep"||i==="beg"){z.act=null,z.rest=i,z.restT=0,i==="beg"&&en("beg");return}i==="bark"&&(id=xh(2),E0.bark=id[1][1]+.12,De==="walk"&&(It.scare(ue.x,ue.z,13,It.onScare),ue.x<-5&&en("bark")),De==="home"&&(It.food.level<.8&&Math.hypot(ue.x-It.food.x,ue.z-It.food.z)<14||It.food.level<.12)&&i_()),i==="shake"&&Of(),i==="jump"&&(z.rest=null),["roll","dig","eat","drink","treat","open"].includes(i)&&(z.rest=null),z.act={n:i,t:0,k:0,...t}}}var id=[],E0={bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function Nh(){let i=Ue(Math.sin(z.yaw),0,Math.cos(z.yaw)),t=ue.x+i.x*2.2,e=ue.z+i.z*2.2,n=(a,o)=>Math.hypot(a-t,o-e);if(z.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+z.held.name,f:w0};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};return It.treats.forEach(a=>r(n(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>ma(a.m.position.x,a.m.position.z,2.35,()=>on("treat",{t0:a}))})),It.food.level>.03&&r(n(It.food.x,It.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>ma(It.food.x,It.food.z,3.02,()=>on("eat"))}),r(n(It.water.x,It.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>ma(It.water.x,It.water.z,3.02,()=>on("drink"))}),It.items.forEach(a=>r(n(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>ma(a.x,a.z,2.3,()=>on("grab",{it:a}))})),It.gifts.forEach((a,o)=>{a.open||r(n(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>on("open",{g:a,i:o})})}),It.mounds.forEach(a=>{a.done||r(n(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>ma(a.x,a.z,2.2,()=>on("dig",{md:a}))})}),It.sniff.forEach((a,o)=>r(n(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>ma(a.x,a.z,a.r+2.5,()=>on("sniff",{sn:a,i:o}))})),s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>on("lick")}}function ma(i,t,e,n){z.rest=null,z.act=null;let s=Math.atan2(i-ue.x,t-ue.z);z.auto={x:i-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:i,fz:t,cb:n,t:0}}function w0(){let i=z.held;if(!i)return;z.held=null,i.held=!1,It.root.attach(i.o);let t=i.o.getWorldPosition(Ue());i.x=t.x,i.z=t.z,i.cy=t.y,i.vy=0,i.vx=Math.sin(z.yaw)*2,i.vz=Math.cos(z.yaw)*2;let e=It.bed;Math.hypot(i.x-e.x,i.z-e.z)<e.r+.6&&(i.x=e.x+(i.x-e.x)*.4,i.z=e.z+(i.z-e.z)*.4,i.vx=i.vz=0,en("bed",i.name),ni(i.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var T0=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],sd=i=>{z.outfit=i,he.outfit(i),le("#wn").textContent=T0[i]};function fd(i){z.want=i,z.outfit=i,he.outfit(i),le("#wn").textContent=T0[i],mi.set("outfit",i),i&&z.playing&&en("wear",i),i===1&&z.playing&&en("vest")}var h_=()=>{let i=he.off;for(let t in i)i[t]=0},qt=(i,t)=>{he.off[i]=(he.off[i]||0)+t},u0={HL:0,FL:.25,HR:.5,FR:.75},u_={HL:0,FL:.5,HR:.5,FR:1},On=0,f0=0,qf=Ue(),Ho=Ue(),ya=0,rd=Ue();function f_(i){if(It.fixed){z.speed=0,z.vyaw=0;return}let t=Ln.x,e=Ln.y,n=Ln.keys;(n.KeyA||n.ArrowLeft)&&(t-=1),(n.KeyD||n.ArrowRight)&&(t+=1),(n.KeyW||n.ArrowUp)&&(e+=1),(n.KeyS||n.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(Ln.run||n.ShiftLeft||n.ShiftRight),a=null,o=0;if(s>.12&&z.playing)z.idle=0,z.auto=null,z.act&&z.act.n!=="jump"&&z.act.n!=="bark"&&z.act.n!=="lick"&&(z.act=null),z.rest&&z.rest!=="beg"&&(z.rest=null),z.rest==="beg"&&(z.rest=null),a=ee.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Nt(2.6,7.6,s);else if(z.auto){let l=z.auto,c=Math.hypot(l.x-ue.x,l.z-ue.z);l.t+=i;let h=Math.atan2(l.fx-ue.x,l.fz-ue.z);if(c<.22||l.t>2.2){z.speed=ke(z.speed,0,14,i);let p=Ma(h-z.yaw);z.yaw+=p*Math.min(1,i*9),Math.abs(p)<.08&&(z.auto=null,l.cb());return}if(a=Math.atan2(l.x-ue.x,l.z-ue.z),Math.abs(Ma(a-h))>1.9&&c<2.2){z.yaw+=Ma(h-z.yaw)*Math.min(1,i*7);let p=3*i;ue.x+=Math.sin(a)*p,ue.z+=Math.cos(a)*p,z.speed=ke(z.speed,-3,8,i);return}o=Math.min(6,2+c*3)}if(a!=null){let l=Ma(a-z.yaw),c=r?5.5:7.5;z.vyaw=ke(z.vyaw,jt(l*8,-c,c),14,i),z.yaw+=z.vyaw*i,o*=Nt(.25,1,wt(-.2,.75,Math.cos(l)))}else z.vyaw=ke(z.vyaw,0,12,i);z.speed=ke(z.speed,o,o>z.speed?5:9,i),Math.abs(z.speed)<.03&&(z.speed=0),ue.x+=Math.sin(z.yaw)*z.speed*i,ue.z+=Math.cos(z.yaw)*z.speed*i}function A0(i,t){for(let e of[1,-1]){let n=i.x+Math.sin(t)*e,s=i.z+Math.cos(t)*e,r=.95,a=0,o=0;for(let h of It.col)if(h.r){let u=n-h.x,p=s-h.z,f=Math.hypot(u,p),g=r+h.r;f<g&&f>1e-4&&(a+=u/f*(g-f),o+=p/f*(g-f))}else{let u=jt(n,h.x0,h.x1),p=jt(s,h.z0,h.z1),f=n-u,g=s-p,_=Math.hypot(f,g);_<r&&(_>1e-4?(a+=f/_*(r-_),o+=g/_*(r-_)):o+=h.z1-s+r)}if(It.lim){let h=It.lim;a+=jt(n+a,h.x0,h.x1)-(n+a),o+=jt(s+o,h.z0,h.z1)-(s+o),i.x+=a,i.z+=o;continue}let l=qs.x-1.7,c=qs.z-1.7;a+=jt(n+a,-l,l)-(n+a),o+=jt(s+o,-c,c)-(s+o),n+a<-5.6&&n+a>-22.4&&s+o<-17.2&&(o+=-17.2-(s+o)),i.x+=a,i.z+=o}}var d_=()=>{It.fixed||A0(ue,z.yaw)};function R0(i,t){if(It.groundAt)return It.groundAt(i,t);let e=Math.hypot(i-It.bed.x,t-It.bed.z),n=0;Math.abs(i+14)<5.6&&Math.abs(t+12)<3.6&&(n=.16);let s=It.rug;return Math.abs(i-s.x)<s.w/2&&Math.abs(t-s.z)<s.d/2&&(n=.16),Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2&&(n=.16),e<4.6&&(n=Nt(.78,0,wt(2.3,4.6,e))+.95*Math.exp(-(((e-3.3)/.75)**2))),n}var C0=()=>R0(ue.x,ue.z),p_=i=>Math.hypot(ue.x-It[i].x,ue.z-It[i].z);function m_(i){h_();let t=z.act,e=z.rest?tn[z.rest]:hs,n=z.rest?6:9,s=z.speed,r=jt(Math.abs(s)/2.2),a=wt(8,15,s),o=Nt(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Nt(.62,.42,a);if(z.gait=(z.gait+o*i*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let S=Math.min(2.25,Math.abs(s)*l/o);for(let x in u0){let y=(z.gait+Nt(u0[x],u_[x],wt(4,9,s)))%1,I,M=0,O=0;if(y<l)I=.5-y/l,O=Nt(-.05,.35*(x[0]==="H"?1.2:1),wt(.55,1,y/l));else{let X=(y-l)/(1-l);I=-.5+X*X*(3-2*X),M=Math.sin(Math.PI*Math.pow(X,.8))*Nt(.42,.85,a),O=Nt(.9,-.15,X)}qt(x+"z",I*S*r+(x[0]==="F"?.12*a:0)),qt(x+"y",M*r),qt(x+"a",O*r)}let P=z.gait*bh*2;qt("y",(Math.sin(P)*Nt(.045,.12,a)-.1*a)*r),qt("pitch",Math.sin(P*(a>.5?.5:1)+1)*Nt(.015,.055,a)*r),qt("roll",Math.sin(z.gait*bh)*.035*r*(1-a)),qt("spineYaw",Math.sin(z.gait*bh)*.05*r+jt(z.vyaw*.06,-.3,.3)),qt("neck",Nt(.1,.28,a)*r+Math.sin(P+1)*.03*r),qt("head",-.16*a*r),qt("ear",(Math.sin(P+2)*.22+.12)*a),qt("jaw",.32*a),qt("tongue",.55*a);let b=Math.floor(z.gait*4);if(b!==f0&&(f0=b,Df(Nt(.6,1,a)),z.playing)){en("walk");for(let[x,y]of It.puddles.entries())if(Math.hypot(ue.x-y.x,ue.z-y.z)<y.r+.6){Vf(),en("puddle",x);let I=Math.min(1.6,.5+Math.abs(z.speed)*.08);for(let M=0;M<7;M++)h0(Ue(ue.x+(Math.random()-.5)*1.4,.1,ue.z+(Math.random()-.5)*1.6),Ue((Math.random()-.5)*I,0,(Math.random()-.5)*I),13624042);break}}}z.happy=ke(z.happy,.35,.12,i);let c=z.happy+a*.4,h=Nt(8,17,jt(z.happy));z.rest==="sleep"&&(c=0),qt("tail",.25*z.happy),qt("tailYaw",Math.sin(On*h)*c*.75),z.happy>.7&&qt("spineYaw",Math.sin(On*h)*.035*z.happy);let u=!t&&!z.held&&z.rest!=="sleep";if(z.pant=ke(z.pant,u&&(z.rest==="sit"||z.happy>.75||z.warm>0)?1:0,3,i),z.warm=Math.max(0,(z.warm||0)+(a>.5?i*2:-i*.5)),z.warm=Math.min(z.warm,8),z.pant>.05){let S=Math.sin(On*15);qt("jaw",(.6+.06*S)*z.pant),qt("tongue",(.62+.05*S)*z.pant),qt("chest",.008*S*z.pant),z.playing&&Math.floor(On*4.77)!==z.pi&&(z.pi=Math.floor(On*4.77),z.pant>.6&&Ff(z.pi&1))}z.held&&(qt("jaw",.42),qt("head",-.1));let p=0,f=0;if(qf.multiplyScalar(Math.exp(-7*i)),t){t.t+=i;let S=t.t,P=E0[t.n],b=wt(0,.18,S)*(1-wt(P-.2,P,S)),x=(y,I)=>{let M=Math.floor(S*y);M!==t.k&&(t.k=M,I(M))};if(t.n==="bark"){let y=0;for(let[I,M]of id)S>I&&S<M&&(y=Math.pow(Math.sin(Math.PI*Math.pow((S-I)/(M-I),.8)),.7));qt("jaw",y*.75),qt("neck",-.16*y-.1*b),qt("head",-.12*b),qt("ear",.5*y),qt("pitch",-.03*y),qt("y",.05*y),z.happy=Math.max(z.happy,.7)}else if(t.n==="shake"){let y=Math.sin(S*46),I=Math.sin(S*46-1.1),M=b*(1-S/P*.4);qt("roll",I*.2*M),qt("headRoll",y*.62*M),qt("neckYaw",Math.sin(S*46-.4)*.16*M),qt("ear",Math.abs(y)*1.1*M),qt("spineYaw",I*.1*M),qt("tailYaw",I*.8*M),qt("lid",.8*b);let O=Math.cos(z.yaw),X=-Math.sin(z.yaw);qf.set(O*y,.18,X*y).multiplyScalar(.75*M)}else if(t.n==="lick"){let y=S%1.2/1.2;qt("jaw",.28*Math.sin(y*Math.PI)*b),qt("lick",Math.sin(y*Math.PI)**1.5*b),qt("tongue",.5*Math.sin(y*Math.PI)*b),qt("head",-.06*b)}else if(t.n==="wash"){e=tn.wash;let y=Math.sin(S*11);qt("FRy",y*.2),qt("FRz",Math.cos(S*11)*.1),qt("head",.16*y),qt("headRoll",.08*y),qt("lid",.75*b),qt("lick",Math.max(0,Math.sin(S*5.5))*.5),qt("jaw",.1),n=7}else if(t.n==="roll"){if(e=S<.45?tn.lie:S<P-.5?tn.belly:tn.lie,n=S<.45?9:7,e===tn.belly){let y=Math.sin((S-.9)*7);qt("roll",y*.42),qt("spineYaw",Math.cos((S-.9)*7)*.24);for(let[I,M]of[["FL",0],["FR",2],["HL",1],["HR",3]])qt(I+"y",Math.sin(S*8+M)*.22),qt(I+"z",Math.cos(S*7+M)*.2);qt("ear",-.4)}z.happy=1}else if(t.n==="dig"){e=tn.dig;let y=S*17;qt("FLz",.75+.55*Math.sin(y)),qt("FLy",Math.max(0,Math.cos(y))*.5),qt("FRz",.75-.55*Math.sin(y)),qt("FRy",Math.max(0,-Math.cos(y))*.5),qt("chest",.03*Math.sin(y)),qt("roll",.03*Math.cos(y)),x(5.4,()=>{yh();let M=Ue(ue.x+Math.sin(z.yaw)*1.6,ue.y+.1,ue.z+Math.cos(z.yaw)*1.6);if(d0()||t.md||De==="walk"&&ue.x>8)for(let O=0;O<4;O++)h0(M,Ue(-Math.sin(z.yaw),0,-Math.cos(z.yaw)),De==="walk"?7031860:void 0)});let I=t.md;I&&S>1.9&&!I.done&&(I.done=!0,I.o.scale.y=.1,a_(I.x,.5,I.z),en("mound",It.mounds.indexOf(I)),pa(),z.happy=1)}else if(t.n==="sniff")e=tn.eat,n=6,qt("neck",-.42+.05*Math.sin(S*13)),qt("head",-.05+.05*Math.sin(S*17)),qt("headYaw",.16*Math.sin(S*2.6)),x(1.3,()=>Gf()),S>1.2&&t.sn&&(en("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,z.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=tn.eat,n=8,S>.45){if(t.n==="drink"){let y=Math.max(0,Math.sin(S*20));qt("jaw",.16+.1*y),qt("tongue",.1+.32*y),qt("head",.05*y),x(3.2,()=>Uf())}else{let y=Math.sin(S*21);qt("jaw",.16+.16*y),qt("head",.045*Math.sin(S*10.5)),qt("neck",.05*Math.sin(S*5)),x(3.3,()=>Nf())}if(t.n==="eat"){let y=It.food.level;It.food.level=y-i*.24<.07?0:y-i*.24,Ch(),It.food.level<=.02&&y>.02&&(en("food"),ni("\u98DF\u6652\u5587\uFF0C\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"))}t.n==="treat"&&t.t0&&S>.9&&(It.root.remove(t.t0.m),It.treats.splice(It.treats.indexOf(t.t0),1),t.t0=null,en("treat"),z.happy=1)}S>P&&(t.n==="drink"&&en("water"),t.n!=="treat"&&(z.next="lick"))}else if(t.n==="open")qt("neck",.5*b),qt("head",.15*Math.sin(S*14)*b),qt("FRy",.8*b),qt("FRz",.7*b),S>.4&&!t.g.open&&r_(t.g,t.i),z.happy=1;else if(t.n==="grab"){if(e=tn.eat,n=11,qt("jaw",.5*wt(.1,.3,S)),S>.42&&!z.held){let y=t.it;y.held=!0,z.held=y,he.B.jaw.attach(y.o),y.o.position.set(0,.14,.62),y.o.quaternion.identity(),y.name==="\u62D6\u978B"&&y.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(S<.16?qt("y",-.55*wt(0,.14,S)):(t.go||(t.go=1,z.jumpV=15.5),e=tn.jump,n=16,z.jumpV-=46*i,z.jumpY+=z.jumpV*i,qt("ear",-z.jumpV*.05),z.jumpY<=0&&(z.jumpY=0,z.act=null,vh(),qt("y",-.4),z.land=.22)));if(z.act&&S>P){let y=z.next;if(z.next=null,z.act=null,y&&on(y),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let I={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||d0()?en(I):De==="home"&&ni("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&De==="groom"&&E_()}}}if(z.land>0&&(z.land-=i,qt("y",-.35*Math.sin(jt(z.land/.22)*Math.PI))),z.rest==="sleep"&&(z.restT=(z.restT||0)+i,qt("y",Math.sin(On*1.7)*.02),qt("chest",Math.sin(On*1.7)*.03),Math.floor(On*1.7/Math.PI)!==z.sn&&(z.sn=Math.floor(On*1.7/Math.PI),zf(z.sn&1)),z.restT>4&&p_("bed")<3&&en("nap")),z.rest==="beg"&&(z.restT=(z.restT||0)+i,qt("FLy",Math.sin(On*7)*.12),qt("FRy",-Math.sin(On*7)*.12),qt("roll",Math.sin(On*2.3)*.03),z.restT>5&&(z.rest="sit")),ya>0){ya-=i;let S=wt(0,.3,ya);qt("lid",.75*S),qt("headRoll",.13*Math.sin(On*3)*S),qt("head",-.08*S),z.happy=1}let g=z.look;g.t-=i;let _=!t&&z.rest!=="sleep"&&ya<=0&&!Pn&&Ph<=0;if(g.t<0){g.t=1.6+Math.random()*2.8;let S=Math.random();g.mode=z.playing?S<.55?"cam":"rand":"cam",g.rx=(Math.random()-.5)*1.3,g.ry=(Math.random()-.5)*.3,g.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let d=0,m=0;if(_){if(g.mode==="cam"&&r<.5){let S=he.world("head"),P=Ue().copy(Ve.position).sub(S),b=Ma(Math.atan2(P.x,P.z)-z.yaw);Math.abs(b)<1.9&&(d=jt(b,-1.05,1.05),m=-jt(Math.atan2(P.y,Math.hypot(P.x,P.z)),-.5,.55)*.8)}else r<.5&&(d=g.rx,m=g.ry);qt("headRoll",g.roll*(1-r)*(z.rest!=="beg"?1:0))}g.r=ke(g.r||0,he.off.headRoll||0,t?40:6,i),he.off.headRoll=g.r,g.x=ke(g.x,d,5,i),g.y=ke(g.y,m,5,i),De==="walk"&&z.rest==="sit"&&z.playing&&ue.x<-5.5?(z.seaT=(z.seaT||0)+i,z.seaT>2.5&&en("sea")):z.seaT=0,!t&&!z.rest&&z.speed===0&&!z.auto&&z.playing&&De!=="groom"&&(z.idle+=i,z.idle>7&&(z.rest="sit")),z.ground=ke(z.ground,C0(),14,i),ue.y=z.ground,he.root.position.set(ue.x,ue.y+z.jumpY,ue.z),he.root.rotation.y=z.yaw,he.to(e,n,i),he.solve(On,i,g);let v=Ue().subVectors(he.root.position,rd).divideScalar(Math.max(i,.004));rd.copy(he.root.position);let A=he.furMat.uniforms;Ho.lerp(v,1-Math.exp(-9*i)),A.uSway.value.set(-Ho.x*.022+Math.sin(On*1.3)*.012,-Ho.y*.02,-Ho.z*.022).add(qf),A.uPet.value.w=ke(A.uPet.value.w,ya>.3?1:0,10,i)}var d0=()=>{let i=It.rug;return Math.abs(ue.x-i.x)<i.w/2&&Math.abs(ue.z-i.z)<i.d/2},Yf=0;function g_(i){Yf-=i;for(let t of It.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*i,t.cy+=t.vy*i;let o=p0(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=ue.x+Math.sin(z.yaw)*o,c=ue.z+Math.cos(z.yaw)*o,h=t.x-l,u=t.z-c,p=Math.hypot(h,u),f=1.35;if(p<f&&z.jumpY<1){t.x=l+h/p*f,t.z=c+u/p*f;let g=Math.max(5,Math.abs(z.speed)*1.55);Yf<0&&Math.abs(z.speed)>1&&(t.vx=h/p*g+Math.sin(z.yaw)*g*.5,t.vz=u/p*g+Math.cos(z.yaw)*g*.5,Yf=.5,vh(),en("ball"),z.happy=1,g>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of It.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=jt(t.x,o.x0,o.x1),c=jt(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,p=t.z-c,f=Math.hypot(u,p);if(f<h&&f>1e-4){let g=u/f,_=p/f;t.x=l+g*h,t.z=c+_*h;let d=t.vx*g+t.vz*_;d<0&&(t.vx-=1.6*d*g,t.vz-=1.6*d*_)}}}if(It.lim){let o=It.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let p=jt(t[l],h,u);p!==t[l]&&(t[l]=p,t[c]*=-.6)}}let e=(It.lim?300:qs.x)-.5-t.r,n=It.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:qs.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>n&&(t.z=Math.sign(t.z)*n,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*i);t.x+=t.vx*i,t.z+=t.vz*i,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(ed.setFromAxisAngle(Ue(t.vz/s,0,-t.vx/s),s*i/t.r));let a=p0(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of It.treats)t.v&&(t.v.y-=42*i,t.m.position.addScaledVector(t.v,i),t.m.rotation.x+=i*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of It.gifts)if(t.open&&t.t<1.2){t.t+=i;let e=t.t;t.lid.position.set(t.s*1.05*wt(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*wt(.05,.6,e)}}var p0=(i,t)=>{if(It.groundAt)return It.groundAt(i,t);if(Math.hypot(i-It.bed.x,t-It.bed.z)<2.4)return .8;let n=It.rug;return Math.abs(i-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2||Math.abs(i+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function x_(i){let t=z.speed>2&&ee.drag<=0;if(ee.drag-=i,t&&(Ln.x||Ln.y)){let c=Ma(z.yaw+Math.PI-ee.yaw);Math.abs(c)<2.5&&(ee.yaw+=c*Math.min(1,i*.75))}let e=z.rest==="lie"||z.rest==="sleep"||z.act&&z.act.n==="roll"?1.35:z.rest==="sit"||!z.playing?2.45:2.6;if(ee.ty=ke(ee.ty,e,4,i),ee.turn>.001){let c=ee.turn*Math.min(1,i*6);ee.yaw+=c,ee.turn-=c}ee.tgt.set(ke(ee.tgt.x,ue.x+Math.sin(z.yaw)*.4,11,i),ke(ee.tgt.y,ue.y+ee.ty+z.jumpY*.75,9,i),ke(ee.tgt.z,ue.z+Math.cos(z.yaw)*.4,11,i));let n=ee.dist,s=0,r=c=>{let h=Math.cos(c),u=Math.sin(ee.yaw)*h,p=Math.sin(c),f=Math.cos(ee.yaw)*h;for(let g=2;g<=14;g++){let _=n*g/14,d=ee.tgt.x+u*_,m=ee.tgt.y+p*_,v=ee.tgt.z+f*_;if(Math.abs(d)>It.room.x||Math.abs(v)>It.room.z)break;for(let A of It.col)if(!(m>A.h||A.r<1&&A.h>5)&&(A.r?Math.hypot(d-A.x,v-A.z)<A.r+.35:d>A.x0-.4&&d<A.x1+.4&&v>A.z0-.4&&v<A.z1+.4))return!0}return!1};for(;z.playing&&s<1.1&&ee.pitch+s<1.35&&r(ee.pitch+s);)s+=.1;ee.ex=ke(ee.ex||0,s,5,i);let a=Math.min(1.4,ee.pitch+ee.ex),o=Math.cos(a),l=Ue(Math.sin(ee.yaw)*o,Math.sin(a),Math.cos(ee.yaw)*o);if(l.y<0&&(n=Math.min(n,(ee.tgt.y-.35)/-l.y)),ee.r=ke(ee.r??n,n,n<(ee.r??n)?18:5,i),Ve.position.copy(ee.tgt).addScaledVector(l,ee.r),z.playing)Ve.lookAt(ee.tgt.x,ee.tgt.y+.15-(De==="groom"?ee.r*(Ve.aspect<1?.085:.05):0),ee.tgt.z);else{let c=Ve.aspect<1?0:ee.r*.2,h=Ue(Math.cos(ee.yaw),0,-Math.sin(ee.yaw)),u=ee.tgt.clone().addScaledVector(h,-c);u.y+=Ve.aspect<1?-ee.r*.13:0,Ve.position.addScaledVector(h,-c),Ve.lookAt(u)}It.cut(Ve.position)}var P0=1;function y_(){let i=he.furMat.uniforms,t=In.domElement.height,e=2*Math.tan(Ve.fov*Math.PI/360)/t;i.uPx.value=e;let n=4.5/(ee.r*e)/1500,s=jt(wr*jt(n*1.25,.35,1),.22,1);if(he.fur.geometry.instanceCount=Math.floor(he.strands.count*s),i.uWide.value=Math.min(1.9,Math.pow(s,-.62))*P0,i.uKeep.value=Pi.keep,mn){let r=mn.D,a=r.furMat.uniforms,o=Ue(mn.pos.x,mn.pos.y+2.2,mn.pos.z),l=Math.max(3,o.distanceTo(Ve.position)),c=4.5/(l*e)/1500,h=jt(wr*jt(c*1.25,.25,1),.18,1),u=o.project(Ve),p=4/l;r.fur.visible=u.z<1&&Math.abs(u.x)<1+p*3/Ve.aspect&&Math.abs(u.y)<1+p*3,a.uPx.value=e,r.fur.geometry.instanceCount=Math.floor(r.strands.count*h),a.uWide.value=Math.min(1.9,Math.pow(h,-.62))*O0,a.uKeep.value=Pi.keep}}var Kf=0,_h=0,wh=[],Th=!1,Vo=2;function v_(i){if(document.hidden||i>.4)return;if(Vo>0){Vo-=i;return}if(Kf++,_h+=i,_h<1.4)return;let t=_h/Kf*1e3;if(Kf=_h=0,window.__ms=t,!(Th||t<22)){if(wh.push(t),wh.length>=3&&t>wh[0]*.88){wr=1,Tr=v0,Th=!0,Xo();return}wr>Pi.min+.05?wr=Math.max(Pi.min,wr-.2):Tr>1.25?(Tr=Math.max(1.25,Tr-.35),Xo()):Th=!0,Vo=.6}}var Ah=null;function M_(){if(!z.playing||De==="groom")return;let i=Nh();(!Ah||Ah.d!==i.d)&&(le("#main b").textContent=i.l,le("#main").setAttribute("aria-label",i.d)),Ah=i}function __(){let i=26/Pi.sh,t=Math.round(ue.x/i)*i,e=Math.round(ue.z/i)*i;Kn.target.position.set(t,1,e),Kn.position.set(t,1,e).addScaledVector(Dh,34),Kn.target.updateMatrixWorld()}var Jf=0,Qf=0;function Wo(i){On+=i,f_(i),d_(),s_(i),m_(i),g_(i),l_(i),mn&&mn.update(i),It.update(i,ue.x,ue.z,Math.abs(z.speed)),b_(i),x_(i),Qf-=i,Qf<0&&(Qf=.12,M_()),__(),y_()}var ad=!1;function I0(i){if(requestAnimationFrame(I0),ad||document.hidden)return;let t=Math.min(.05,(i-Jf)/1e3||.016),e=(i-Jf)/1e3;Jf=i,Wo(t),In.render(Bn,Ve),v_(e)}var S_={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},Ri="clip",Pn=null,Ph=0,br=0,Er=0,Yi=-1,od=!1,Js=null,Sh=0,jf=0;function b_(i){if(Ph-=i,De!=="groom")return;let t=It.tools[Ri];if(Yi>=0){Yi+=i;let e=Nt(-2.8,3.1,jt(Yi/2.8)),n=he.styleTo(e,od);if(Er=1,Ks(!0,.6),n)for(let s=0;s<5;s++)It.shed(Ue((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Ue(0,1,0),z.yaw),Ue(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);Yi>3&&(Yi=-1,Ks(!1),en("style"),pa(),ni(od?"\u5277\u6652\u5587":"\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),z.happy=1)}if(Pn){he.pose();let e=Pn.x/innerWidth*2-1,n=1-(Pn.y-Pn.lift)/innerHeight*2;js.setFromCamera(new Ut(e,n),Ve);let s=he.pick(js.ray.origin,js.ray.direction,.22);if(Js=s,Ph=1.2,s){Sh=.35;let r=S_[Ri],a;if(Ri==="grow"?(a=he.trim(s,r.r,1,i*1.6),a.n&&(en("grow"),br-=i,br<0&&(br=.28,Ys()))):Ri==="cut"?(br-=i,br<0&&(br=.17,a=he.trim(s,r.r,r.len),kf())):(a=he.trim(s,r.r,r.len),Ks(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&Ri!=="grow"){Er=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)It.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(Er=1)}else(Ri==="clip"||Ri==="shave")&&Ks(!0,0)}else Yi<0&&Ks(!1);Sh-=i;for(let e in It.tools)It.tools[e].visible=e===Ri&&Sh>0&&!!Js;if(Js&&Sh>0){let e=Ue(0,1,0),n=Js.n;t.position.copy(Js.p).addScaledVector(n,Ri==="grow"?.16:.1);let s=Ue().copy(Ve.position).sub(Js.p).normalize(),r=n.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Ue().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(Bo.makeBasis(o,r,a)),Ri==="cut"){let l=.3*Math.abs(Math.sin(On*18))*(Pn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else Pn&&Ri!=="grow"&&(t.position.x+=Math.sin(On*190)*.006)}if(jf-=i,jf<0&&Er){jf=.5;let e=he.trimmed();e.forEach((s,r)=>{s>.7&&en("t"+r)});let n=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;le("#pct").textContent=Math.round(n*100)+"%",n>.5&&en("half"),!Pn&&Yi<0&&(Er=0,w_())}}function E_(){for(let i=0;i<24;i++)It.shed(Ue((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Ue(0,1,0),z.yaw),Ue((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function w_(){let i="",t=he.cut,e=!1;for(let n=0;n<t.length;n++)t[n]<255&&(e=!0);if(!e){mi.set("cut",null);return}for(let n=0;n<t.length;n+=8192)i+=String.fromCharCode.apply(null,t.subarray(n,n+8192));mi.set("cut",{n:t.length,d:btoa(i),s:he.furMat.uniforms.uSleek.value})}function T_(){let i=mi.get("cut",null);if(i)try{let t=atob(i.d),e=Math.min(t.length,he.cut.length);for(let n=0;n<e;n++)he.cut[n]=t.charCodeAt(n);he.spreadCut(e),he.furMat.uniforms.uSleek.value=i.s?1:0,he.cutDirty()}catch{}}function dd(i){Ri=i,Js=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===i))}document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{fs(),dd(i.dataset.t),i.blur()}));var qo={turn(){ee.turn=(ee.turn||0)+Math.PI/3},pose(){z.act=null,z.rest=z.rest==="sit"?null:"sit",Ph=0},shake(){on("shake")},style(i=!1){Yi<0&&((he.furMat.uniforms.uSleek.value||i)&&he.growAll(1),od=i,he.furMat.uniforms.uSleek.value=i?1:0,z.act=null,z.rest=null,Yi=0)},bare(){qo.style(!0)},sweep(){It.litter()?(yh(),Ys(),It.sweep(),en("sweep"),ni("\u6383\u4E7E\u6DE8\u5587")):ni("\u672A\u6709\u788E\u6BDB")},regrow(){he.growAll(1),he.furMat.uniforms.uSleek.value=0,Er=1,pa(),ni("\u5572\u6BDB\u751F\u8FD4\u6652"),le("#pct").textContent="0%"}};document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{fs(),qo[i.dataset.g](),i.blur()}));var Qs=le("#joy"),L0=le("#knob"),Yo=null;function D0(i){let t=Qs.getBoundingClientRect(),e=t.width/2,n=(i.clientX-t.left-e)/e,s=(i.clientY-t.top-e)/e,r=Math.hypot(n,s),a=Math.min(1,r/.82),o=r?n/r*a:0,l=r?s/r*a:0;Ln.x=o,Ln.y=-l,Ln.run=a>.94,L0.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,Qs.classList.toggle("run",Ln.run)}Qs.addEventListener("pointerdown",i=>{fs(),Yo=i.pointerId,Qs.setPointerCapture(Yo),Qs.classList.add("on"),D0(i),i.preventDefault()});Qs.addEventListener("pointermove",i=>{i.pointerId===Yo&&D0(i)});var A_=i=>{i.pointerId===Yo&&(Yo=null,Ln.x=Ln.y=0,Ln.run=!1,L0.style.transform="",Qs.classList.remove("on","run"))};for(let i of["pointerup","pointercancel","lostpointercapture"])Qs.addEventListener(i,A_);var Ci=new Map,Ko=0,ba=0;Cs.addEventListener("pointerdown",i=>{if(fs(),Cs.setPointerCapture(i.pointerId),Ci.set(i.pointerId,[i.clientX,i.clientY]),Ci.size===1&&(Ko=0),De==="groom"&&z.playing&&Ci.size===1&&Yi<0){let t=i.pointerType==="touch"?34:0;he.pose(),js.setFromCamera(new Ut(i.clientX/innerWidth*2-1,1-(i.clientY-t)/innerHeight*2),Ve),he.pick(js.ray.origin,js.ray.direction,.22)&&(Pn={id:i.pointerId,x:i.clientX,y:i.clientY,lift:t},br=0)}if(Ci.size>1&&(Pn=null),Ci.size===2){let[t,e]=[...Ci.values()];ba=Math.hypot(t[0]-e[0],t[1]-e[1]),Ko=99}});Cs.addEventListener("pointermove",i=>{let t=Ci.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,Pn){Pn.id===i.pointerId&&(Pn.x=i.clientX,Pn.y=i.clientY);return}if(De==="groom"&&Ci.size===2&&(ee.yaw-=e*.0031,ee.pitch=jt(ee.pitch+n*.0022,-.12,1.25)),Ci.size===1)Ko+=Math.abs(e)+Math.abs(n),Ko>7&&(ee.yaw-=e*.0062,ee.pitch=jt(ee.pitch+n*.0045,-.12,1.25),ee.drag=2.5);else if(Ci.size===2){let[s,r]=[...Ci.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);ba&&N0(ba/a),ba=a}});var N0=i=>{ee.dist=jt(ee.dist*i,5.4,24)},U0=i=>{if(Ci.delete(i.pointerId)){if(Pn&&Pn.id===i.pointerId){Pn=null,ba=0;return}ba=0,i.type==="pointerup"&&Ko<=7&&z.playing&&De!=="groom"&&R_(i.clientX,i.clientY)}};Cs.addEventListener("pointerup",U0);Cs.addEventListener("pointercancel",U0);Cs.addEventListener("wheel",i=>{N0(Math.exp(jt(i.deltaY,-120,120)*.0012)),i.preventDefault()},{passive:!1});var js=new go;function R_(i,t){js.setFromCamera(new Ut(i/innerWidth*2-1,1-t/innerHeight*2),Ve);let e=r=>(r.skins.forEach(a=>a.computeBoundingSphere()),js.intersectObjects(r.skins,!1)[0]),n=e(he),s=mn&&e(mn.D);if(s&&(!n||s.distance<n.distance)){let r=mn.D.furMat.uniforms.uPet.value;r.set(s.point.x,s.point.y,s.point.z,r.w),mn.pet(),Ys()}else n&&(he.furMat.uniforms.uPet.value.set(n.point.x,n.point.y,n.point.z,he.furMat.uniforms.uPet.value.w),ya=1.3,z.idle=0,z.rest==="sleep"&&(z.rest="lie"),en("pet"),Math.random()<.3&&!z.act&&!z.held&&on("lick"),Ys())}var m0={KeyE:()=>Nh().f(),Space:()=>on("jump"),KeyG:()=>on("bark"),KeyL:()=>on("lick"),KeyR:()=>on("sit"),KeyP:()=>on("lie"),KeyX:()=>on("sleep"),KeyC:()=>on("wash"),KeyT:()=>on("shake"),KeyZ:()=>on("roll"),KeyF:()=>on("dig"),KeyV:()=>on("beg"),KeyB:()=>fd((z.outfit+1)%4),KeyK:()=>md(),KeyM:()=>pd()};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(z.playing&&De==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[i.code];t?dd(t):i.code==="KeyR"?qo.pose():i.code==="KeyT"?qo.shake():i.code==="KeyK"?md():i.code==="KeyM"&&pd();return}if(!z.playing){i.code==="Enter"&&he&&document.activeElement===document.body&&gd();return}Ln.keys[i.code]=1,!i.repeat&&m0[i.code]&&!(i.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&m0[i.code](),/Space|Arrow/.test(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{delete Ln.keys[i.code]});addEventListener("blur",()=>{Ln.keys={}});for(let i of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.target.closest("#tasks,#shot")||i.preventDefault()},{passive:!1});var g0=0;document.addEventListener("touchend",i=>{let t=Date.now();t-g0<320&&!i.target.closest("button,a")&&i.preventDefault(),g0=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("click",()=>{on(i.dataset.a),i.blur()}));le("#main").addEventListener("click",()=>{Nh().f(),le("#main").blur()});le("#wear").addEventListener("click",()=>{Ys(),fd((z.outfit+1)%4),le("#wear").blur()});le("#more").addEventListener("click",()=>{let i=document.body.classList.toggle("acts");le("#more").setAttribute("aria-expanded",i),i&&(ms||innerHeight<600)&&le("#tasks").classList.remove("open"),le("#more").blur()});le("#th").addEventListener("click",()=>{let i=le("#tasks").classList.toggle("open");le("#th").setAttribute("aria-expanded",i),i&&(ms||innerHeight<600)&&document.body.classList.remove("acts"),le("#th").blur()});function pd(){Lf(!un),le("#mute").setAttribute("aria-pressed",un),le("#mute").textContent=un?"\u958B\u8072":"\u975C\u97F3"}le("#mute").addEventListener("click",()=>{fs(),pd(),le("#mute").blur()});var F0=null;function md(){Wo(1e-4),In.render(Bn,Ve),Cs.toBlob(i=>{if(!i)return;F0=i;let t=le("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(i),le("#save").href=t.src,le("#shot").classList.add("on")},"image/jpeg",.93),Hf(),(De==="home"?Math.hypot(ue.x+14,ue.z+12)<6:De==="walk"||he.trimmed()[0]>.1)&&en("photo")}le("#photo").addEventListener("click",()=>{md(),le("#photo").blur()});le("#shut").addEventListener("click",()=>le("#shot").classList.remove("on"));le("#share").addEventListener("click",async()=>{try{let i=new File([F0],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[i]})?await navigator.share({files:[i]}):le("#save").click()}catch{}});Cs.addEventListener("webglcontextlost",i=>{i.preventDefault(),le("#lost").classList.add("on")});function gd(){fs(),xh(1),z.playing=!0,z.happy=1,document.body.classList.add("play"),ee.dist=De==="groom"?Ve.aspect<1?13:11.5:Ve.aspect<1?15:13.5,ee.pitch=De==="groom"?.16:.24,z.rest=De==="groom"?null:"sit",Mh(De==="walk"),De==="groom"?(ee.yaw=z.yaw+.9,sd(0),Er=1,ni("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB")):(sd(z.want),De==="walk"&&ni(ms?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857")),!ms&&De!=="groom"&&document.body.classList.add("acts"),cd(),document.activeElement?.blur()}le("#go").addEventListener("click",()=>{he&&gd()});var va={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]},mn=null,ps=null,x0=null,Ar=!1,O0=1,C_=()=>Math.round(+(ga.get("bn")||Pi.n[ms?0:1]*.62));function Sa(){let i=!!mn;Rr.groom&&(Rr.groom.stool.visible=i);for(let t of["#pal","#boy"])le(t).setAttribute("aria-pressed",i),le(t).disabled=Ar;le("#pal b").textContent=Ar?"\u963F Boy \u569F\u7DCA\u2026":i?"\u963F Boy \u4E00\u9F4A\u73A9\u7DCA":"\u52A0\u963F Boy \u4E00\u9F4A\u73A9",le("#boy").textContent=Ar?"\u569F\u7DCA\u2026":i?"\u6536\u8D77\u963F Boy":"\u52A0\u963F Boy"}async function Ih(i){if(!(Ar||!he||i===!!mn)){if(mi.set("boy",i),!i){mn=null,ps.group.visible=!1,Sa(),z.playing&&ni("\u963F Boy \u8FD4\u5C4B\u4F01\u4F11\u606F");return}if(!ps){Ar=!0,Sa();let t=performance.now(),e=async()=>{performance.now()-t>7&&(await new Promise(n=>setTimeout(n,0)),t=performance.now())};try{let n=C_();O0=Math.pow(n/Lh.std.n[ms?0:1],-.55);let s=await Tf({count:n,seg:Pi.seg[ms?0:1],coat:"boy",pause:e,progress:()=>new Promise(r=>setTimeout(r,16))});s.group.visible=!1,Bn.add(s.group),s.furMat.uniforms.uSun.value.copy(Dh),x0=Qm(s,{W:()=>It,sugar:{pos:ue,st:z},cam:Ve,push:A0,ground:R0,S:Xf,playing:()=>z.playing,viewYaw:()=>ee.yaw,head:()=>he.world("head")}),ps=s}catch(n){console.error(n),mi.set("boy",!1),ni("\u963F Boy \u569F\u5514\u5230\uFF0C\u8ACB\u518D\u8A66"),Ar=!1,Sa();return}Ar=!1}B0(ps,It.light),mn=x0,ps.group.visible=!0,mn.enter(),Sa(),wh=[],Th=!1,Vo=2,z.playing&&ni("\u963F Boy \u569F\u5497\uFF0C\u4F62\u6703\u81EA\u5DF1\u5468\u570D\u73A9")}}le("#pal").addEventListener("click",()=>{Ih(!mn),le("#pal").blur()});le("#boy").addEventListener("click",()=>{fs(),Ih(!mn),le("#boy").blur()});function P_(i){Bn.background=new ie(i.bg),Bn.fog=i.fog?new ka(...i.fog):null,Bn.environmentIntensity=i.env,Kn.intensity=i.sunI,$f.intensity=i.fog?.55:.32,$f.groundColor.setHex(i.fog?8358506:13212266),Ve.far=i.far,Ve.updateProjectionMatrix();for(let t of[he,ps])t&&B0(t,i)}function B0(i,t){let e=i.furMat.uniforms;e.uSunC.value.setRGB(...t.sun),e.uSky.value.setRGB(...t.sky),e.uGnd.value.setRGB(...t.gnd),e.uFill.value.setRGB(...t.fill)}function ld(i){if(va[i]||(i="home"),i!==De){z.held&&w0(),De=i,It=n_(i);for(let t in Rr)Rr[t].root.visible=t===i;document.body.dataset.mode=i,P_(It.light),i==="home"&&!It.hung&&(It.hung=!0,Ch(),I_()),It.onScare=()=>{Wf(),z.happy=1,en("bird")},ue.set(It.start.x,0,It.start.z),z.yaw=It.start.yaw,z.ground=ue.y=C0(),z.speed=0,z.act=z.auto=null,z.jumpY=0,z.rest=i==="groom"?null:"sit",z.happy=.8,he.snap(tn[z.rest||"stand"]),rd.copy(ue),Ho.set(0,0,0),ee.tgt.set(ue.x,ue.y+2.6,ue.z),ee.yaw=z.yaw+(i==="groom"?.55:.12),ee.pitch=.1,ee.dist=Ve.aspect<1?14.5:12.5,ee.ex=0,ee.r=null,Pn=null,Js=null,Yi=-1,Ah=null,mn&&(mn.enter(),Sa()),z.want!=null&&sd(i==="groom"?0:z.want),ko=M0[i],ds=mi.get(Rh("prog"),{}),Eh=mi.get(Rh("sets"),{}),cd(),le("#title h1").textContent=va[i][0],le("#title p").textContent=va[i][1],le("#go").textContent=va[i][2],document.title=va[i][0],document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===i)),Vo=2}}document.querySelectorAll("[data-m]").forEach(i=>i.addEventListener("click",async()=>{if(!(!he||i.dataset.m===De)){le("#go").disabled=!0,le("#go").textContent="\u53BB\u7DCA\u2026",await new Promise(t=>setTimeout(t,40)),ld(i.dataset.m);try{history.replaceState(null,"",De==="home"?location.pathname+location.search:"#"+De)}catch{}le("#go").disabled=!1,i.blur()}}));document.querySelectorAll("[data-d]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.d===Zf),i.addEventListener("click",()=>{if(i.dataset.d===Zf)return;mi.set("model",i.dataset.d),le("#go").disabled=!0,le("#go").textContent="\u63DB\u7DCA\u72D7\u4ED4\u2026";let t=new URL(location.href);t.searchParams.delete("dog"),history.replaceState(null,"",t),setTimeout(()=>location.reload(),60)})});le("#back").addEventListener("click",()=>{z.playing=!1,Ln.x=Ln.y=0,Pn=null,Ks(!1),Mh(!1),document.body.classList.remove("play","acts"),le("#tasks").classList.remove("open"),ee.pitch=.1,ee.dist=Ve.aspect<1?14.5:12.5,z.act=null,z.auto=null,z.rest=De==="groom"?null:"sit",ee.yaw=z.yaw+.3,le("#back").blur()});function I_(){ps&&(ps.group.visible=!1);let i=new zn(17,4.2/5.2,.1,100),t=he.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([e,n,s,r],a)=>{he.outfit(e),he.snap({...tn[n],jaw:.62,tongue:.62,headRoll:r*.6}),he.root.position.set(-14,.16,-12),he.root.rotation.y=s,he.solve(1,.016,{x:0,y:0}),Kn.target.position.set(-14,1,-12),Kn.position.copy(Kn.target.position).addScaledVector(Dh,34),Kn.target.updateMatrixWorld(),i.position.set(-13.2,4.3,5.5),i.lookAt(-14,n==="lie"?1.6:2.6,-12);let o=new ti(420,520,{samples:4,type:fi});t.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,In.setRenderTarget(o),In.render(Bn,i),In.setRenderTarget(null),It.frames[a].material.map=o.texture,It.frames[a].material.needsUpdate=!0}),ps&&(ps.group.visible=!!mn)}var y0=()=>new Promise(i=>setTimeout(i,0));(async()=>{await y0();let i=+(ga.get("n")||Pi.n[ms?0:1]);P0=Math.pow(i/Lh.std.n[ms?0:1],-.55),he=await Tf({count:i,seg:Pi.seg[ms?0:1],progress:async t=>{le("#bar i").style.width=t*100+"%",await y0()}}),Bn.add(he.group),he.furMat.uniforms.uSun.value.copy(Dh),T_(),z.want=ga.has("outfit")?+ga.get("outfit"):mi.get("outfit",3),ld(location.hash.slice(1)||"home"),Wo(.016),In.render(Bn,Ve),le("#bar").hidden=!0,le("#go").disabled=!1,le("#go").textContent=va[De][2],window.__g={get boy(){return mn},setBoy:Ih,get W(){return It},get mode(){return De},setMode:ld,setTool:dd,GA:qo,st:z,view:ee,pos:ue,D:he,act:on,near:Nh,wear:fd,input:Ln,R:In,step:Wo,start:gd,get prog(){return ds},cam:Ve,scene:Bn,get q(){return wr},get dpr(){return Tr},sim(t){ad=!0;for(let e=0;e<t*60;e++)Wo(1/60);In.render(Bn,Ve),In.getContext().finish()},live(){ad=!1}},window.ready=1,requestAnimationFrame(I0),Sa(),(ga.has("boy")?+ga.get("boy"):mi.get("boy",!1))&&Ih(!0)})().catch(i=>{le("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(i)})});export default L_();
