var J0=Object.defineProperty;var jn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Q0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},j0=(i,t)=>{for(var e in t)J0(i,e,{get:t[e],enumerable:!0})};function Z0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=ka("canvas");return i.style.display="block",i}function Ga(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function Qp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function xe(...i){i=Qp(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=Qp(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in Td||(Td[t]=!0,xe(...i))}function jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function eg(i,t){return(i%t+t)%t}function Wh(i,t,e){return(1-e)*i+e*t}function Zc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$c(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function ng(){let i={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[za]:{primaries:t,whitePoint:n,transfer:Ha,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Rd,fromXYZ:Cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}function Zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function au(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=t.dot(rr),c=e.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function vg(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ws,o),l===null)return null;xl.copy(o),xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:i}}function yl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,hl),i.getVertexAttribute("position",l,ul),i.getVertexAttribute("position",c,fl);let h=vg(i,t,e,n,hl,ul,fl,Wd);if(h){let u=new X;Xa.getBarycoord(Wd,hl,ul,fl,u),s&&(i.getVertexAttribute("uv",o,dl),i.getVertexAttribute("uv",l,pl),i.getVertexAttribute("uv",c,ml),h.uv=new zt().addScaledVector(dl,u.x).addScaledVector(pl,u.y).addScaledVector(ml,u.z)),r&&(i.getVertexAttribute("uv1",o,dl),i.getVertexAttribute("uv1",l,pl),i.getVertexAttribute("uv1",c,ml),h.uv1=new zt().addScaledVector(dl,u.x).addScaledVector(pl,u.y).addScaledVector(ml,u.z)),a&&(i.getVertexAttribute("normal",o,kd),i.getVertexAttribute("normal",l,Gd),i.getVertexAttribute("normal",c,Vd),h.normal=new X().addScaledVector(kd,u.x).addScaledVector(Gd,u.y).addScaledVector(Vd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new X,materialIndex:0};Xa.getNormal(hl,ul,fl,p.normal),h.face=p,h.barycoord=u}return h}function tp(i,t,e,n,s,r,a){let o=bu.distanceSqToPoint(i);if(o<e){let l=new X;bu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function rf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function ip(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function bg(i,t){let e=1-i;return e*e*t}function Eg(i,t){return 2*(1-i)*i*t}function wg(i,t){return i*i*t}function Fa(i,t,e,n){return bg(i,t)+Eg(i,e)+wg(i,n)}function Tg(i,t){let e=1-i;return e*e*e*t}function Ag(i,t){let e=1-i;return 3*e*e*i*t}function Rg(i,t){return 3*(1-i)*i*i*t}function Cg(i,t){return i*i*i*t}function Oa(i,t,e,n,s){return Tg(i,t)+Ag(i,e)+Rg(i,n)+Cg(i,s)}function Pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ug(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let p=e;p<s;p+=e){let f=i[p],x=i[p+1];f<o&&(o=f),x<l&&(l=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ro(r,a,e,o,l,c,0),a}function nm(i,t,e,n,s){let r;if(s===qg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=sp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=sp(a/n|0,i[a],i[a+1],r);return r&&ra(r,r.next)&&(oo(r),r=r.next),r}function ur(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ra(e,e.next)||cn(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lg(i,n,s,r):Ig(i)){t.push(l.i,i.i,c.i),oo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Dg(ur(i),t),ro(i,t,e,n,s,r,2)):a===2&&Ng(i,t,e,n,s,r):ro(ur(i),t,e,n,s,r,1);break}}}function Ig(i){let t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),p=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=p&&x.y>=u&&x.y<=f&&Ua(s,o,r,l,a,c,x.x,x.y)&&cn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Lg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,p=a.y,f=Math.min(o,l,c),x=Math.min(h,u,p),M=Math.max(o,l,c),d=Math.max(h,u,p),m=Eu(f,x,t,e,n),v=Eu(M,d,t,e,n),I=i.prevZ,S=i.nextZ;for(;I&&I.z>=m&&S&&S.z<=v;){if(I.x>=f&&I.x<=M&&I.y>=x&&I.y<=d&&I!==s&&I!==a&&Ua(o,h,l,u,c,p,I.x,I.y)&&cn(I.prev,I,I.next)>=0||(I=I.prevZ,S.x>=f&&S.x<=M&&S.y>=x&&S.y<=d&&S!==s&&S!==a&&Ua(o,h,l,u,c,p,S.x,S.y)&&cn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;I&&I.z>=m;){if(I.x>=f&&I.x<=M&&I.y>=x&&I.y<=d&&I!==s&&I!==a&&Ua(o,h,l,u,c,p,I.x,I.y)&&cn(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=M&&S.y>=x&&S.y<=d&&S!==s&&S!==a&&Ua(o,h,l,u,c,p,S.x,S.y)&&cn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Dg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ra(n,s)&&sm(n,e,e.next,s)&&ao(n,s)&&ao(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return ur(e)}function Ng(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vg(a,o)){let l=rm(a,o);a=ur(a,a.next),l=ur(l,l.next),ro(a,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ug(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=nm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gg(c))}s.sort(Fg);for(let r=0;r<s.length;r++)e=Og(s[r],e);return e}function Fg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Og(i,t){let e=Bg(i,t);if(!e)return t;let n=rm(e,i);return ur(n,n.next),ur(e,e.next)}function Bg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ra(i,e))return e;do{if(ra(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&im(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ao(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&zg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function zg(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function Hg(i,t,e,n){let s=i;do s.z===0&&(s.z=Eu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Eu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Gg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function im(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&im(i,t,e,n,s,r,a,o)}function Vg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Wg(i,t)&&(ao(i,t)&&ao(t,i)&&Xg(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||ra(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ra(i,t){return i.x===t.x&&i.y===t.y}function sm(i,t,e,n){let s=wl(cn(i,t,e)),r=wl(cn(i,t,n)),a=wl(cn(e,n,i)),o=wl(cn(e,n,t));return!!(s!==r&&a!==o||s===0&&El(i,e,t)||r===0&&El(i,n,t)||a===0&&El(e,i,n)||o===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wl(i){return i>0?1:i<0?-1:0}function Wg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function Xg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rm(i,t){let e=wu(i.i,i.x,i.y),n=wu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function sp(i,t,e,n){let s=wu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function rp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ap(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Kg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Jg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(op(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(op(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function op(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function af(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}function Xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function am(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $g(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function tx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=am(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$g(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function lp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function cp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function mp(i,t){return i.distance-t.distance}function Pu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pu(r[a],t,e,!0)}}function cf(i,t,e,n){let s=cx(n);switch(e){case Qu:return i*t;case yc:return i*t/s.components*s.byteLength;case vc:return i*t/s.components*s.byteLength;case qs:return i*t*2/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case ju:return i*t*3/s.components*s.byteLength;case bi:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case Tc:case Ac:case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Ao:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Yc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cx(i){switch(i){case ri:case qu:return{byteLength:1,components:1};case ha:case Yu:case fi:return{byteLength:2,components:1};case gc:case xc:return{byteLength:2,components:4};case qi:case mc:case ai:return{byteLength:4,components:1};case Ku:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var gp,Lu,xp,mr,yp,la,Ws,Tn,Le,gr,ca,Du,Nu,Uu,vp,xr,Mp,_p,Sp,bp,Ep,wp,Tp,Ap,Fu,Ou,Rp,Cp,Pp,Ip,Lp,Dp,Np,Up,Fp,Ll,Dl,Nl,Jr,Ul,Fl,Ol,Bl,dc,Op,Bp,rs,Bu,zu,Hu,Mo,ku,Gu,Vu,yu,zp,Wu,ws,Xs,_o,So,Mi,xi,zl,hn,pc,Xu,$n,Hp,yr,ri,qu,Yu,ha,mc,qi,ai,fi,gc,xc,vr,Ku,Ju,Qu,ju,bi,es,as,yc,vc,qs,Mc,_c,bo,Eo,wo,To,Sc,bc,Ec,wc,Tc,Ac,Rc,Cc,Pc,Ao,Ic,Lc,Dc,Nc,Uc,Fc,Oc,Bc,zc,Hc,kc,Gc,Vc,Wc,Xc,qc,Yc,Kc,Jc,Qc,Ro,jc,Ba,Hl,Pl,vu,Mu,_u,Su,kp,Co,Gp,di,xn,za,Ha,Je,Il,Vp,Wp,Xp,qp,Zu,Yp,Kp,$u,tf,ef,nf,sf,yi,Qr,$0,Td,jr,Zp,ns,Xn,Vh,kl,hf,zt,Gn,uf,X,Xh,Ad,ff,be,qh,Rd,Cd,Ne,Nr,Gl,ig,Zr,sg,Kh,ti,df,Be,Vl,ei,Va,Wl,fc,_e,Ur,Ni,rg,ag,Ds,$o,li,Pd,Id,Yn,$r,og,Ld,Fr,ys,tl,Aa,lg,cg,Dd,Nd,Ud,Fd,hg,Or,Jh,Qh,jh,pn,Ae,ug,ta,em,Ui,ir,se,qn,Wa,lr,Fi,vs,$h,Ms,Br,zr,Od,tu,eu,nu,iu,su,ru,Xa,zi,_s,Oi,el,Hr,kr,Gr,Ns,Us,sr,Ra,nl,il,rr,fg,Mn,sl,dg,Oe,cr,qa,ye,pg,Ca,ou,Hi,mg,gi,lu,Vr,ci,Pa,Zi,rl,al,ze,Xl,Zn,ki,cu,gg,xg,Bi,yg,is,Ss,hu,ol,ll,hr,ni,zd,ar,cl,Hd,hl,ul,fl,kd,Gd,Vd,dl,pl,ml,uu,gl,Wd,xl,Qt,Ia,Xd,qd,Yd,La,vl,fu,Kd,du,Ya,ea,na,Jd,Mg,Ka,Os,Wr,Qd,Ml,jd,_g,Da,Na,si,or,Sg,_l,Bs,Zd,ql,ia,$d,bu,Sl,bl,Ja,Qa,_i,Es,ja,Za,Fn,Gi,Vi,Ue,zs,hi,sa,Yl,ep,np,pu,mu,gu,Wi,$a,Kl,to,Jl,eo,no,io,Ql,jl,so,Xi,Tu,ts,lo,Yg,fr,Ye,dr,en,Hs,ss,th,jg,Zg,Si,Zl,un,wn,co,$l,tc,ks,ec,nc,ic,sc,ui,Gs,rc,ac,oc,ho,Vs,lc,cc,om,hc,aa,uo,xu,hp,up,fo,Al,Rl,$i,po,Fs,fp,dp,kn,Au,mo,go,Ru,xo,yo,pr,qr,Yr,oa,uc,of,ex,lf,nx,ix,sx,rx,ax,ox,lx,Cl,Cu,on,Y_,pp,vo,pf,Iu,mf=jn(()=>{gp=0,Lu=1,xp=2,mr=1,yp=2,la=3,Ws=0,Tn=1,Le=2,gr=0,ca=1,Du=2,Nu=3,Uu=4,vp=5,xr=100,Mp=101,_p=102,Sp=103,bp=104,Ep=200,wp=201,Tp=202,Ap=203,Fu=204,Ou=205,Rp=206,Cp=207,Pp=208,Ip=209,Lp=210,Dp=211,Np=212,Up=213,Fp=214,Ll=0,Dl=1,Nl=2,Jr=3,Ul=4,Fl=5,Ol=6,Bl=7,dc=0,Op=1,Bp=2,rs=0,Bu=1,zu=2,Hu=3,Mo=4,ku=5,Gu=6,Vu=7,yu="attached",zp="detached",Wu=300,ws=301,Xs=302,_o=303,So=304,Mi=1e3,xi=1001,zl=1002,hn=1003,pc=1004,Xu=1005,$n=1006,Hp=1007,yr=1008,ri=1009,qu=1010,Yu=1011,ha=1012,mc=1013,qi=1014,ai=1015,fi=1016,gc=1017,xc=1018,vr=1020,Ku=35902,Ju=35899,Qu=1021,ju=1022,bi=1023,es=1026,as=1027,yc=1028,vc=1029,qs=1030,Mc=1031,_c=1033,bo=33776,Eo=33777,wo=33778,To=33779,Sc=35840,bc=35841,Ec=35842,wc=35843,Tc=36196,Ac=37492,Rc=37496,Cc=37488,Pc=37489,Ao=37490,Ic=37491,Lc=37808,Dc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,Hc=37816,kc=37817,Gc=37818,Vc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Kc=36495,Jc=36283,Qc=36284,Ro=36285,jc=36286,Ba=2300,Hl=2301,Pl=2302,vu=2303,Mu=2400,_u=2401,Su=2402,kp=3200,Co=0,Gp=1,di="",xn="srgb",za="srgb-linear",Ha="linear",Je="srgb",Il=7680,Vp=519,Wp=512,Xp=513,qp=514,Zu=515,Yp=516,Kp=517,$u=518,tf=519,ef=35044,nf=35048,sf="300 es",yi=2e3,Qr=2001;$0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($0.Float16Array=Float16Array);Td={},jr=null;Zp={[Ll]:Ll,[Nl]:Ol,[Ul]:Ul,[Jr]:Fl,[Dl]:Dl,[Ol]:Nl,[Bl]:Bl,[Fl]:Jr},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=Math.PI/180,kl=180/Math.PI;hf=class hf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hf.prototype.isVector2=!0;zt=hf,Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],x=r[a+2],M=r[a+3];if(u!==M||l!==p||c!==f||h!==x){let d=l*p+c*f+h*x+u*M;d<0&&(p=-p,f=-f,x=-x,M=-M,d=-d);let m=1-o;if(d<.9995){let v=Math.acos(d),I=Math.sin(v);m=Math.sin(m*v)/I,o=Math.sin(o*v)/I,l=l*m+p*o,c=c*m+f*o,h=h*m+x*o,u=u*m+M*o}else{l=l*m+p*o,c=c*m+f*o,h=h*m+x*o,u=u*m+M*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*p,t[e+1]=l*x+h*p+c*u-o*f,t[e+2]=c*x+h*f+o*p-l*u,t[e+3]=h*x-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"YXZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"ZXY":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"ZYX":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"YZX":this._x=p*h*u+c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u-p*f*x;break;case"XZY":this._x=p*h*u-c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u+p*f*x;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uf=class uf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uf.prototype.isVector3=!0;X=uf,Xh=new X,Ad=new Gn,ff=class ff{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],x=n[8],M=s[0],d=s[3],m=s[6],v=s[1],I=s[4],S=s[7],P=s[2],w=s[5],g=s[8];return r[0]=a*M+o*v+l*P,r[3]=a*d+o*I+l*w,r[6]=a*m+o*S+l*g,r[1]=c*M+h*v+u*P,r[4]=c*d+h*I+u*w,r[7]=c*m+h*S+u*g,r[2]=p*M+f*v+x*P,r[5]=p*d+f*I+x*w,r[8]=p*m+f*S+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,x=e*u+n*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=u*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=p*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ff.prototype.isMatrix3=!0;be=ff,qh=new be,Rd=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ne=ng();Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Nr===void 0&&(Nr=ka("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bs(e[n]/255)*255):e[n]=bs(e[n]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ig=0,Zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yh(s[a].image)):r.push(Yh(s[a]))}else r=Yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};sg=0,Kh=new X,ti=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=$n,a=yr,o=bi,l=ri,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Ts(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Wu;ti.DEFAULT_ANISOTROPY=1;df=class df{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],x=l[9],M=l[2],d=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-M)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+M)<.1&&Math.abs(x+d)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,S=(f+1)/2,P=(m+1)/2,w=(h+p)/4,g=(u+M)/4,y=(x+d)/4;return I>S&&I>P?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=w/n,r=g/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=g/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-x)*(d-x)+(u-M)*(u-M)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(d-x)/v,this.y=(u-M)/v,this.z=(p-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};df.prototype.isVector4=!0;Be=df,Vl=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ti({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Va=class extends ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wl=class extends ti{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},fc=class fc{constructor(t,e,n,s,r,a,o,l,c,h,u,p,f,x,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,f,x,M,d)}set(t,e,n,s,r,a,o,l,c,h,u,p,f,x,M,d){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=x,m[11]=M,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ur.setFromMatrixColumn(t,0).length(),r=1/Ur.setFromMatrixColumn(t,1).length(),a=1/Ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,x=o*h,M=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=p-M*c,e[9]=-o*l,e[2]=M-p*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,x=c*h,M=c*u;e[0]=p+M*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=M+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,x=c*h,M=c*u;e[0]=p-M*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=M-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,x=o*h,M=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=p*c+M,e[1]=l*u,e[5]=M*c+p,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=M-p*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=p-M*u}else if(t.order==="XZY"){let p=a*l,f=a*c,x=o*l,M=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+M,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=M*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,ag)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Ds.crossVectors(n,li),Ds.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Ds.crossVectors(n,li)),Ds.normalize(),$o.crossVectors(li,Ds),s[0]=Ds.x,s[4]=$o.x,s[8]=li.x,s[1]=Ds.y,s[5]=$o.y,s[9]=li.y,s[2]=Ds.z,s[6]=$o.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],x=n[2],M=n[6],d=n[10],m=n[14],v=n[3],I=n[7],S=n[11],P=n[15],w=s[0],g=s[4],y=s[8],D=s[12],_=s[1],z=s[5],W=s[9],H=s[13],K=s[2],j=s[6],st=s[10],tt=s[14],ht=s[3],at=s[7],pt=s[11],Ct=s[15];return r[0]=a*w+o*_+l*K+c*ht,r[4]=a*g+o*z+l*j+c*at,r[8]=a*y+o*W+l*st+c*pt,r[12]=a*D+o*H+l*tt+c*Ct,r[1]=h*w+u*_+p*K+f*ht,r[5]=h*g+u*z+p*j+f*at,r[9]=h*y+u*W+p*st+f*pt,r[13]=h*D+u*H+p*tt+f*Ct,r[2]=x*w+M*_+d*K+m*ht,r[6]=x*g+M*z+d*j+m*at,r[10]=x*y+M*W+d*st+m*pt,r[14]=x*D+M*H+d*tt+m*Ct,r[3]=v*w+I*_+S*K+P*ht,r[7]=v*g+I*z+S*j+P*at,r[11]=v*y+I*W+S*st+P*pt,r[15]=v*D+I*H+S*tt+P*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],x=t[3],M=t[7],d=t[11],m=t[15],v=l*f-c*p,I=o*f-c*u,S=o*p-l*u,P=a*f-c*h,w=a*p-l*h,g=a*u-o*h;return e*(M*v-d*I+m*S)-n*(x*v-d*P+m*w)+s*(x*I-M*P+m*g)-r*(x*S-M*w+d*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],x=t[12],M=t[13],d=t[14],m=t[15],v=e*o-n*a,I=e*l-s*a,S=e*c-r*a,P=n*l-s*o,w=n*c-r*o,g=s*c-r*l,y=h*M-u*x,D=h*d-p*x,_=h*m-f*x,z=u*d-p*M,W=u*m-f*M,H=p*m-f*d,K=v*H-I*W+S*z+P*_-w*D+g*y;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/K;return t[0]=(o*H-l*W+c*z)*j,t[1]=(s*W-n*H-r*z)*j,t[2]=(M*g-d*w+m*P)*j,t[3]=(p*w-u*g-f*P)*j,t[4]=(l*_-a*H-c*D)*j,t[5]=(e*H-s*_+r*D)*j,t[6]=(d*S-x*g-m*I)*j,t[7]=(h*g-p*S+f*I)*j,t[8]=(a*W-o*_+c*y)*j,t[9]=(n*_-e*W-r*y)*j,t[10]=(x*w-M*S+m*v)*j,t[11]=(u*S-h*w-f*v)*j,t[12]=(o*D-a*z-l*y)*j,t[13]=(e*z-n*D+s*y)*j,t[14]=(M*I-x*P-d*v)*j,t[15]=(h*P-u*I+p*v)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,x=r*u,M=a*h,d=a*u,m=o*u,v=l*c,I=l*h,S=l*u,P=n.x,w=n.y,g=n.z;return s[0]=(1-(M+m))*P,s[1]=(f+S)*P,s[2]=(x-I)*P,s[3]=0,s[4]=(f-S)*w,s[5]=(1-(p+m))*w,s[6]=(d+v)*w,s[7]=0,s[8]=(x+I)*g,s[9]=(d-v)*g,s[10]=(1-(p+M))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=yi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),x,M;if(l)x=r/(a-r),M=a*r/(a-r);else if(o===yi)x=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Qr)x=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),x,M;if(l)x=1/(a-r),M=a/(a-r);else if(o===yi)x=-2/(a-r),M=-(a+r)/(a-r);else if(o===Qr)x=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fc.prototype.isMatrix4=!0;_e=fc,Ur=new X,Ni=new _e,rg=new X(0,0,0),ag=new X(1,1,1),Ds=new X,$o=new X,li=new X,Pd=new _e,Id=new Gn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Id.setFromEuler(this),this.setFromQuaternion(Id,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";$r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},og=0,Ld=new X,Fr=new Gn,ys=new _e,tl=new X,Aa=new X,lg=new X,cg=new Gn,Dd=new X(1,0,0),Nd=new X(0,1,0),Ud=new X(0,0,1),Fd={type:"added"},hg={type:"removed"},Or={type:"childadded",child:null},Jh={type:"childremoved",child:null},Qh=!0,jh=!0,pn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Yn,n=new Gn,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new be}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Qh,this.matrixWorldAutoUpdate=jh,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(t,e){return Fr.setFromAxisAngle(t,e),this.quaternion.premultiply(Fr),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Aa,tl,this.up):ys.lookAt(tl,Aa,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(ys),this.quaternion.premultiply(Fr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Or.child=t,this.dispatchEvent(Or),Or.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jh=t}};pn.DEFAULT_UP=new X(0,1,0);Ae=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let d=e.getJointPose(M,n),m=this._getHandJoint(c,M);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&p>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ir={h:0,s:0,l:0};se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=eg(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zh(a,r,t+1/3),this.g=Zh(a,r,t),this.b=Zh(a,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=em[t.toLowerCase()];return n!==void 0?this.setHex(n,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return Ne.workingToColorSpace(qn.copy(this),t),Math.round(Re(qn.r*255,0,255))*65536+Math.round(Re(qn.g*255,0,255))*256+Math.round(Re(qn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(qn.copy(this),e);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=xn){Ne.workingToColorSpace(qn.copy(this),t);let e=qn.r,n=qn.g,s=qn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(ir),Ui.s===0&&(Ui.h=ir.h),ir.s===0&&(ir.h=Ui.h);let n=Wh(Ui.h,ir.h,e),s=Wh(Ui.s,ir.s,e),r=Wh(Ui.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new se;se.NAMES=em;Wa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lr=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new X,vs=new X,$h=new X,Ms=new X,Br=new X,zr=new X,Od=new X,tu=new X,eu=new X,nu=new X,iu=new Be,su=new Be,ru=new Be,Xa=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),vs.subVectors(n,e),$h.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(vs),l=Fi.dot($h),c=vs.dot(vs),h=vs.dot($h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,x=(a*h-o*l)*p;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ms)===null?!1:Ms.x>=0&&Ms.y>=0&&Ms.x+Ms.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ms.x),l.addScaledVector(a,Ms.y),l.addScaledVector(o,Ms.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(t,e),su.fromBufferAttribute(t,n),ru.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),vs.subVectors(t,e),Fi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Fi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,n),zr.subVectors(r,n),tu.subVectors(t,n);let l=Br.dot(tu),c=zr.dot(tu);if(l<=0&&c<=0)return e.copy(n);eu.subVectors(t,s);let h=Br.dot(eu),u=zr.dot(eu);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Br,a);nu.subVectors(t,r);let f=Br.dot(nu),x=zr.dot(nu);if(x>=0&&f<=x)return e.copy(r);let M=f*c-l*x;if(M<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(zr,o);let d=h*x-f*u;if(d<=0&&u-h>=0&&f-x>=0)return Od.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Od,o);let m=1/(d+M+p);return a=M*m,o=p*m,e.copy(n).addScaledVector(Br,a).addScaledVector(zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),nl.subVectors(this.max,Ra),Hr.subVectors(t.a,Ra),kr.subVectors(t.b,Ra),Gr.subVectors(t.c,Ra),!au(fg,Hr,kr,Gr,nl)))return!1;Ns.subVectors(kr,Hr),Us.subVectors(Gr,kr),sr.subVectors(Hr,Gr);let e=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-sr.z,sr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,sr.z,0,-sr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-sr.y,sr.x,0];return au(e,Hr,kr,Gr,nl)?(il.crossVectors(Ns,Us),e=[il.x,il.y,il.z],au(e,Hr,kr,Gr,nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_s=[new X,new X,new X,new X,new X,new X,new X,new X],Oi=new X,el=new zi,Hr=new X,kr=new X,Gr=new X,Ns=new X,Us=new X,sr=new X,Ra=new X,nl=new X,il=new X,rr=new X,fg=[1,0,0,0,1,0,0,0,1];Mn=new X,sl=new zt,dg=0,Oe=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?$c(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix3(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyMatrix4(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.applyNormalMatrix(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Mn.fromBufferAttribute(this,e),Mn.transformDirection(t),this.setXYZ(e,Mn.x,Mn.y,Mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.array)}},cr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},qa=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ye=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},pg=new zi,Ca=new X,ou=new X,Hi=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(ou)),this.expandByPoint(Ca.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mg=0,gi=new _e,lu=new pn,Vr=new X,ci=new zi,Pa=new zi,Zi=new X,rl=new X,al=new X,ze=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Z0(t)?qa:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return gi.makeRotationFromQuaternion(t),this.applyMatrix4(gi),this}rotateX(t){return gi.makeRotationX(t),this.applyMatrix4(gi),this}rotateY(t){return gi.makeRotationY(t),this.applyMatrix4(gi),this}rotateZ(t){return gi.makeRotationZ(t),this.applyMatrix4(gi),this}translate(t,e,n){return gi.makeTranslation(t,e,n),this.applyMatrix4(gi),this}scale(t,e,n){return gi.makeScale(t,e,n),this.applyMatrix4(gi),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,ci.min),al.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(al)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Pa.setFromBufferAttribute(o),this.morphTargetsRelative?(rl.addVectors(ci.min,Pa.min),al.addVectors(ci.max,Pa.max),ci.expandByPoint(rl),ci.expandByPoint(al)):(ci.expandByPoint(Pa.min),ci.expandByPoint(Pa.max))}ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zi.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(t,c),Zi.add(Vr)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new X,l[D]=new X;let h=new X,u=new X,p=new X,f=new zt,x=new zt,M=new zt,d=new X,m=new X;function v(D,_,z){c[D]=c[_]=c[z]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,_),p.fromBufferAttribute(n,z),f.fromBufferAttribute(r,D),x.fromBufferAttribute(r,_),M.fromBufferAttribute(r,z),u.sub(h),p.sub(h),x.sub(f),M.sub(f);let W=1/(x.x*M.y-M.x*x.y);isFinite(W)&&(d.copy(u).multiplyScalar(M.y).addScaledVector(p,-x.y).multiplyScalar(W),m.copy(p).multiplyScalar(x.x).addScaledVector(u,-M.x).multiplyScalar(W),o[D].add(d),o[_].add(d),o[z].add(d),l[D].add(m),l[_].add(m),l[z].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let D=0,_=I.length;D<_;++D){let z=I[D],W=z.start,H=z.count;for(let K=W,j=Math.min(t.count,W+H);K<j;K+=3)v(t.getX(K+0),t.getX(K+1),t.getX(K+2))}let S=new X,P=new X,w=new X,g=new X;function y(D){w.fromBufferAttribute(s,D),g.copy(w);let _=o[D];S.copy(_),S.sub(w.multiplyScalar(w.dot(_))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),P.crossVectors(g,_);let W=P.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,W)}for(let D=0,_=n.count;D<_;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,u=new X;if(t)for(let p=0,f=t.count;p<f;p+=3){let x=t.getX(p+0),M=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zi.fromBufferAttribute(t,e),Zi.normalize(),t.setXYZ(e,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,x=0;for(let M=0,d=l.length;M<d;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let m=0;m<h;m++)p[x++]=c[f++]}return new Oe(p,h,u)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ef,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Zn=new X,ki=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?$c(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.data.array)}},cu=new X,gg=new X,xg=new be,Bi=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=cu.subVectors(n,e).cross(gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xg.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yg=0,is=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=ca,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fu,this.blendDst=Ou,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Il,this.stencilZFail=Il,this.stencilZPass=Il,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ss=new X,hu=new X,ol=new X,ll=new X,hr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hu.copy(t).add(e).multiplyScalar(.5),ol.copy(e).sub(t).normalize(),ll.copy(this.origin).sub(hu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ol),o=ll.dot(this.direction),l=-ll.dot(ol),c=ll.lengthSq(),h=Math.abs(1-a*a),u,p,f,x;if(h>0)if(u=a*l-o,p=a*o-l,x=r*h,u>=0)if(p>=-x)if(p<=x){let M=1/h;u*=M,p*=M,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hu).addScaledVector(ol,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,p=t.y-a.y,f=t.z-a.z,x=e.x-a.x,M=e.y-a.y,d=e.z-a.z,m=n.x-a.x,v=n.y-a.y,I=n.z-a.z,S=Math.abs(l),P=Math.abs(c),w=Math.abs(h),g,y,D,_,z,W,H,K,j,st,tt,ht;if(S>=P&&S>=w?(D=l,W=u,j=x,ht=m,l>=0?(g=c,y=h,_=p,z=f,H=M,K=d,st=v,tt=I):(g=h,y=c,_=f,z=p,H=d,K=M,st=I,tt=v)):P>=w?(D=c,W=p,j=M,ht=v,c>=0?(g=h,y=l,_=f,z=u,H=d,K=x,st=I,tt=m):(g=l,y=h,_=u,z=f,H=x,K=d,st=m,tt=I)):(D=h,W=f,j=d,ht=I,h>=0?(g=l,y=c,_=u,z=p,H=x,K=M,st=m,tt=v):(g=c,y=l,_=p,z=u,H=M,K=x,st=v,tt=m)),D===0)return null;let at=g/D,pt=y/D,Ct=1/D,_t=_-at*W,It=z-pt*W,C=H-at*j,L=K-pt*j,E=st-at*ht,A=tt-pt*ht,b=E*L-A*C,N=_t*A-It*E,Z=C*It-L*_t;if(s){if(b<0||N<0||Z<0)return null}else if((b<0||N<0||Z<0)&&(b>0||N>0||Z>0))return null;let et=b+N+Z;if(et===0)return null;let it=Ct*(b*W+N*j+Z*ht);return(et>0?it<0:it>0)?null:this.at(it/et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new _e,ar=new hr,cl=new Hi,Hd=new X,hl=new X,ul=new X,fl=new X,kd=new X,Gd=new X,Vd=new X,dl=new zt,pl=new zt,ml=new zt,uu=new Be,gl=new Be,Wd=new X,xl=new X,Qt=class extends pn{constructor(t=new ze,e=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){gl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(uu.fromBufferAttribute(a[c],e),o?gl.addScaledVector(uu,u):gl.addScaledVector(uu.sub(n),u))}n.add(gl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),ar.copy(t.ray).recast(t.near),!(cl.containsPoint(ar.origin)===!1&&(ar.intersectSphere(cl,Hd)===null||ar.origin.distanceToSquared(Hd)>(t.far-t.near)**2))&&(zd.copy(r).invert(),ar.copy(t.ray).applyMatrix4(zd),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,M=p.length;x<M;x++){let d=p[x],m=a[d.materialIndex],v=Math.max(d.start,f.start),I=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let S=v,P=I;S<P;S+=3){let w=o.getX(S),g=o.getX(S+1),y=o.getX(S+2);s=yl(this,m,t,n,c,h,u,w,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let d=x,m=M;d<m;d+=3){let v=o.getX(d),I=o.getX(d+1),S=o.getX(d+2);s=yl(this,a,t,n,c,h,u,v,I,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,M=p.length;x<M;x++){let d=p[x],m=a[d.materialIndex],v=Math.max(d.start,f.start),I=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let S=v,P=I;S<P;S+=3){let w=S,g=S+1,y=S+2;s=yl(this,m,t,n,c,h,u,w,g,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let d=x,m=M;d<m;d+=3){let v=d,I=d+1,S=d+2;s=yl(this,a,t,n,c,h,u,v,I,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};Ia=new Be,Xd=new Be,qd=new Be,Yd=new Be,La=new Be,vl=new X,fu=new Hi,Kd=new _e,du=new hr,Ya=class extends Qt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yu,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new zi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,vl),this.boundingSphere.expandByPoint(vl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fu.copy(this.boundingSphere),fu.applyMatrix4(s),t.ray.intersectsSphere(fu)!==!1&&(Kd.copy(s).invert(),du.copy(t.ray).applyMatrix4(Kd),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,du)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(La.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,La),n.x=La.x,n.y=La.y,n.z=La.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Be,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Xd.fromBufferAttribute(s.attributes.skinIndex,t),qd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ia.copy(e),e.set(0,0,0,0)):(Ia.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=qd.getComponent(r);if(a!==0){let o=Xd.getComponent(r);Yd.copy(Ia).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Yd,a)}}return e.isVector4&&(e.w=Ia.w),e.applyMatrix4(this.bindMatrixInverse)}},ea=class extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}},na=class extends ti{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jd=new _e,Mg=new _e,Ka=class i{constructor(t=[],e=[]){this.uuid=Ts(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new _e;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Mg;Jd.multiplyMatrices(o,e[r]),Jd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new na(e,t,t,bi,ai);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(xe("Skeleton: No bone found with UUID:",r),a=new ea),this.bones.push(a),this.boneInverses.push(new _e().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Os=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new _e,Qd=new _e,Ml=[],jd=new zi,_g=new _e,Da=new Qt,Na=new Hi,si=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),jd.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(jd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Na.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Qd.multiplyMatrices(n,Wr),Da.matrixWorld=Qd,Da.raycast(t,Ml);for(let a=0,o=Ml.length;a<o;a++){let l=Ml[a];l.instanceId=r,l.object=this,e.push(l)}Ml.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,yc,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},or=new Hi,Sg=new zt(.5,.5),_l=new X,Bs=class{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],x=r[8],M=r[9],d=r[10],m=r[11],v=r[12],I=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,m-x,P-v).normalize(),s[1].setComponents(c+a,f+h,m+x,P+v).normalize(),s[2].setComponents(c+o,f+u,m+M,P+I).normalize(),s[3].setComponents(c-o,f-u,m-M,P-I).normalize(),n)s[4].setComponents(l,p,d,S).normalize(),s[5].setComponents(c-l,f-p,m-d,P-S).normalize();else if(s[4].setComponents(c-l,f-p,m-d,P-S).normalize(),e===yi)s[5].setComponents(c+l,f+p,m+d,P+S).normalize();else if(e===Qr)s[5].setComponents(l,p,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(t){or.center.set(0,0,0);let e=Sg.distanceTo(t.center);return or.radius=.7071067811865476+e,or.applyMatrix4(t.matrixWorld),this.intersectsSphere(or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_l.x=s.normal.x>0?t.max.x:t.min.x,_l.y=s.normal.y>0?t.max.y:t.min.y,_l.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_l)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zd=new _e,ql=class i{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(Zd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},ia=class extends is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$d=new _e,bu=new hr,Sl=new Hi,bl=new X,Ja=class extends pn{constructor(t=new ze,e=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Sl.radius+=r,t.ray.intersectsSphere(Sl)===!1)return;$d.copy(s).invert(),bu.copy(t.ray).applyMatrix4($d);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=p,M=f;x<M;x++){let d=c.getX(x);bl.fromBufferAttribute(u,d),tp(bl,d,l,s,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let x=p,M=f;x<M;x++)bl.fromBufferAttribute(u,x),tp(bl,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Qa=class extends ti{constructor(t=[],e=ws,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends ti{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Es=class extends ti{constructor(t,e,n=qi,s,r,a,o=hn,l=hn,c,h=es,u=1){if(h!==es&&h!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends Es{constructor(t,e=qi,n=ws,s,r,a=hn,o=hn,l,c=es){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Za=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2));function x(M,d,m,v,I,S,P,w,g,y,D){let _=S/g,z=P/y,W=S/2,H=P/2,K=w/2,j=g+1,st=y+1,tt=0,ht=0,at=new X;for(let pt=0;pt<st;pt++){let Ct=pt*z-H;for(let _t=0;_t<j;_t++){let It=_t*_-W;at[M]=It*v,at[d]=Ct*I,at[m]=K,c.push(at.x,at.y,at.z),at[M]=0,at[d]=0,at[m]=w>0?1:-1,h.push(at.x,at.y,at.z),u.push(_t/g),u.push(1-pt/y),tt+=1}}for(let pt=0;pt<y;pt++)for(let Ct=0;Ct<g;Ct++){let _t=p+Ct+j*pt,It=p+Ct+j*(pt+1),C=p+(Ct+1)+j*(pt+1),L=p+(Ct+1)+j*pt;l.push(_t,It,L),l.push(It,C,L),ht+=6}o.addGroup(f,ht,D),f+=ht,p+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gi=class i extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,x=n*2+r,M=s+1,d=new X,m=new X;for(let v=0;v<=x;v++){let I=0,S=0,P=0,w=0;if(v<=n){let D=v/n,_=D*Math.PI/2;S=-h-t*Math.cos(_),P=t*Math.sin(_),w=-t*Math.cos(_),I=D*u}else if(v<=n+r){let D=(v-n)/r;S=-h+D*e,P=t,w=0,I=u+D*p}else{let D=(v-n-r)/n,_=D*Math.PI/2;S=h+t*Math.sin(_),P=t*Math.cos(_),w=t*Math.sin(_),I=u+p+D*u}let g=Math.max(0,Math.min(1,I/f)),y=0;v===0?y=-.5/s:v===x&&(y=.5/s);for(let D=0;D<=s;D++){let _=D/s,z=_*Math.PI*2,W=Math.sin(z),H=Math.cos(z);m.x=-P*H,m.y=S,m.z=P*W,o.push(m.x,m.y,m.z),d.set(-P*H,w,P*W),d.normalize(),l.push(d.x,d.y,d.z),c.push(_+y,g)}if(v>0){let D=(v-1)*M;for(let _=0;_<s;_++){let z=D+_,W=D+_+1,H=v*M+_,K=v*M+_+1;a.push(z,W,H),a.push(W,K,H)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vi=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new X,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],x=0,M=[],d=n/2,m=0;v(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(f,2));function v(){let S=new X,P=new X,w=0,g=(e-t)/n;for(let y=0;y<=r;y++){let D=[],_=y/r,z=_*(e-t)+t;for(let W=0;W<=s;W++){let H=W/s,K=H*l+o,j=Math.sin(K),st=Math.cos(K);P.x=z*j,P.y=-_*n+d,P.z=z*st,u.push(P.x,P.y,P.z),S.set(j,g,st).normalize(),p.push(S.x,S.y,S.z),f.push(H,1-_),D.push(x++)}M.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let _=M[D][y],z=M[D+1][y],W=M[D+1][y+1],H=M[D][y+1];(t>0||D!==0)&&(h.push(_,z,H),w+=3),(e>0||D!==r-1)&&(h.push(z,W,H),w+=3)}c.addGroup(m,w,0),m+=w}function I(S){let P=x,w=new zt,g=new X,y=0,D=S===!0?t:e,_=S===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,d*_,0),p.push(0,_,0),f.push(.5,.5),x++;let z=x;for(let W=0;W<=s;W++){let K=W/s*l+o,j=Math.cos(K),st=Math.sin(K);g.x=D*st,g.y=d*_,g.z=D*j,u.push(g.x,g.y,g.z),p.push(0,_,0),w.x=j*.5+.5,w.y=st*.5*_+.5,f.push(w.x,w.y),x++}for(let W=0;W<s;W++){let H=P+W,K=z+W;S===!0?h.push(K,K+1,H):h.push(K+1,K,H),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zs=class i extends Ue{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new zt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],o=new X,l=new _e;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends hi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends sa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};ep=new X,np=new X,pu=new rf,mu=new rf,gu=new rf,Wi=class extends hi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(np.subVectors(s[0],s[1]).add(s[0]),c=np);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ep),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),M=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);M<1e-4&&(M=1),x<1e-4&&(x=M),d<1e-4&&(d=M),pu.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,x,M,d),mu.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,x,M,d),gu.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,x,M,d)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),mu.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),gu.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(pu.calc(l),mu.calc(l),gu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};$a=class extends hi{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kl=class extends hi{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oa(t,s.x,r.x,a.x,o.x),Oa(t,s.y,r.y,a.y,o.y),Oa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends hi{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends hi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends hi{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fa(t,s.x,r.x,a.x),Fa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends hi{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fa(t,s.x,r.x,a.x),Fa(t,s.y,r.y,a.y),Fa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends hi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ip(o,l.x,c.x,h.x,u.x),ip(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Wi,CubicBezierCurve:$a,CubicBezierCurve3:Kl,EllipseCurve:sa,LineCurve:to,LineCurve3:Jl,QuadraticBezierCurve:eo,QuadraticBezierCurve3:no,SplineCurve:io}),jl=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ql[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},so=class extends jl{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new to(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new eo(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new $a(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new sa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class extends so{constructor(t){super(t),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new so().fromJSON(s))}return this}};Tu=class{static triangulate(t,e,n=2){return Pg(t,e,n)}},ts=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];rp(t),ap(n,t);let a=t.length;e.forEach(rp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ap(n,e[l]);let o=Tu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};lo=class i extends ze{constructor(t=new Xi([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Yg,I,S=!1,P,w,g,y;if(m){I=m.getSpacedPoints(h),S=!0,p=!1;let ft=m.isCatmullRomCurve3?m.closed:!1;P=m.computeFrenetFrames(h,ft),w=new X,g=new X,y=new X}p||(d=0,f=0,x=0,M=0);let D=o.extractPoints(c),_=D.shape,z=D.holes;!ts.isClockWise(_)&&(_=_.reverse());for(let ft=0,Et=z.length;ft<Et;ft++){let U=z[ft];ts.isClockWise(U)&&(z[ft]=U.reverse())}function H(ft){let U=10000000000000001e-36,J=ft[0];for(let k=1;k<=ft.length;k++){let $=k%ft.length,nt=ft[$],gt=nt.x-J.x,ct=nt.y-J.y,rt=gt*gt+ct*ct,O=Math.max(Math.abs(nt.x),Math.abs(nt.y),Math.abs(J.x),Math.abs(J.y)),Wt=U*O*O;if(rt<=Wt){ft.splice($,1),k--;continue}J=nt}}H(_),z.forEach(H);let K=z.length,j=_;for(let ft=0;ft<K;ft++){let Et=z[ft];_=_.concat(Et)}function st(ft,Et,U){return Et||Me("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Et,U)}let tt=_.length;function ht(ft,Et,U){let J,k,$,nt=ft.x-Et.x,gt=ft.y-Et.y,ct=U.x-ft.x,rt=U.y-ft.y,O=nt*nt+gt*gt,Wt=nt*rt-gt*ct;if(Math.abs(Wt)>Number.EPSILON){let Ot=Math.sqrt(O),xt=Math.sqrt(ct*ct+rt*rt),At=Et.x-gt/Ot,wt=Et.y+nt/Ot,Bt=U.x-rt/xt,Ht=U.y+ct/xt,F=((Bt-At)*rt-(Ht-wt)*ct)/(nt*rt-gt*ct);J=At+nt*F-ft.x,k=wt+gt*F-ft.y;let T=J*J+k*k;if(T<=2)return new zt(J,k);$=Math.sqrt(T/2)}else{let Ot=!1;nt>Number.EPSILON?ct>Number.EPSILON&&(Ot=!0):nt<-Number.EPSILON?ct<-Number.EPSILON&&(Ot=!0):Math.sign(gt)===Math.sign(rt)&&(Ot=!0),Ot?(J=-gt,k=nt,$=Math.sqrt(O)):(J=nt,k=gt,$=Math.sqrt(O/2))}return new zt(J/$,k/$)}let at=[];for(let ft=0,Et=j.length,U=Et-1,J=ft+1;ft<Et;ft++,U++,J++)U===Et&&(U=0),J===Et&&(J=0),at[ft]=ht(j[ft],j[U],j[J]);let pt=[],Ct,_t=at.concat();for(let ft=0,Et=K;ft<Et;ft++){let U=z[ft];Ct=[];for(let J=0,k=U.length,$=k-1,nt=J+1;J<k;J++,$++,nt++)$===k&&($=0),nt===k&&(nt=0),Ct[J]=ht(U[J],U[$],U[nt]);pt.push(Ct),_t=_t.concat(Ct)}let It;if(d===0)It=ts.triangulateShape(j,z);else{let ft=[],Et=[];for(let U=0;U<d;U++){let J=U/d,k=f*Math.cos(J*Math.PI/2),$=x*Math.sin(J*Math.PI/2)+M;for(let nt=0,gt=j.length;nt<gt;nt++){let ct=st(j[nt],at[nt],$);N(ct.x,ct.y,-k),J===0&&ft.push(ct)}for(let nt=0,gt=K;nt<gt;nt++){let ct=z[nt];Ct=pt[nt];let rt=[];for(let O=0,Wt=ct.length;O<Wt;O++){let Ot=st(ct[O],Ct[O],$);N(Ot.x,Ot.y,-k),J===0&&rt.push(Ot)}J===0&&Et.push(rt)}}It=ts.triangulateShape(ft,Et)}let C=It.length,L=x+M;for(let ft=0;ft<tt;ft++){let Et=p?st(_[ft],_t[ft],L):_[ft];S?(g.copy(P.normals[0]).multiplyScalar(Et.x),w.copy(P.binormals[0]).multiplyScalar(Et.y),y.copy(I[0]).add(g).add(w),N(y.x,y.y,y.z)):N(Et.x,Et.y,0)}for(let ft=1;ft<=h;ft++)for(let Et=0;Et<tt;Et++){let U=p?st(_[Et],_t[Et],L):_[Et];S?(g.copy(P.normals[ft]).multiplyScalar(U.x),w.copy(P.binormals[ft]).multiplyScalar(U.y),y.copy(I[ft]).add(g).add(w),N(y.x,y.y,y.z)):N(U.x,U.y,u/h*ft)}for(let ft=d-1;ft>=0;ft--){let Et=ft/d,U=f*Math.cos(Et*Math.PI/2),J=x*Math.sin(Et*Math.PI/2)+M;for(let k=0,$=j.length;k<$;k++){let nt=st(j[k],at[k],J);N(nt.x,nt.y,u+U)}for(let k=0,$=z.length;k<$;k++){let nt=z[k];Ct=pt[k];for(let gt=0,ct=nt.length;gt<ct;gt++){let rt=st(nt[gt],Ct[gt],J);S?N(rt.x,rt.y+I[h-1].y,I[h-1].x+U):N(rt.x,rt.y,u+U)}}}E(),A();function E(){let ft=s.length/3;if(p){let Et=0,U=tt*Et;for(let J=0;J<C;J++){let k=It[J];Z(k[2]+U,k[1]+U,k[0]+U)}Et=h+d*2,U=tt*Et;for(let J=0;J<C;J++){let k=It[J];Z(k[0]+U,k[1]+U,k[2]+U)}}else{for(let Et=0;Et<C;Et++){let U=It[Et];Z(U[2],U[1],U[0])}for(let Et=0;Et<C;Et++){let U=It[Et];Z(U[0]+tt*h,U[1]+tt*h,U[2]+tt*h)}}n.addGroup(ft,s.length/3-ft,0)}function A(){let ft=s.length/3,Et=0;b(j,Et),Et+=j.length;for(let U=0,J=z.length;U<J;U++){let k=z[U];b(k,Et),Et+=k.length}n.addGroup(ft,s.length/3-ft,1)}function b(ft,Et){let U=ft.length;for(;--U>=0;){let J=U,k=U-1;k<0&&(k=ft.length-1);for(let $=0,nt=h+d*2;$<nt;$++){let gt=tt*$,ct=tt*($+1),rt=Et+J+gt,O=Et+k+gt,Wt=Et+k+ct,Ot=Et+J+ct;et(rt,O,Wt,Ot)}}}function N(ft,Et,U){l.push(ft),l.push(Et),l.push(U)}function Z(ft,Et,U){it(ft),it(Et),it(U);let J=s.length/3,k=v.generateTopUV(n,s,J-3,J-2,J-1);Dt(k[0]),Dt(k[1]),Dt(k[2])}function et(ft,Et,U,J){it(ft),it(Et),it(J),it(Et),it(U),it(J);let k=s.length/3,$=v.generateSideWallUV(n,s,k-6,k-3,k-2,k-1);Dt($[0]),Dt($[1]),Dt($[3]),Dt($[1]),Dt($[2]),Dt($[3])}function it(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function Dt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ql[s.type]().fromJSON(s)),new i(n,t.options)}},Yg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new zt(r,a),new zt(o,l),new zt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],x=t[s*3+2],M=t[r*3],d=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new zt(a,1-l),new zt(c,1-u),new zt(p,1-x),new zt(M,1-m)]:[new zt(o,1-l),new zt(h,1-u),new zt(f,1-x),new zt(d,1-m)]}};fr=class i extends ze{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new X,p=new zt,f=new X,x=new X,M=new X,d=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-d,f.z=m*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:d=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-d,f.z=m*0,x.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(x)}for(let v=0;v<=e;v++){let I=n+v*h*s,S=Math.sin(I),P=Math.cos(I);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*S,u.y=t[w].y,u.z=t[w].x*P,a.push(u.x,u.y,u.z),p.x=v/e,p.y=w/(t.length-1),o.push(p.x,p.y);let g=l[3*w+0]*S,y=l[3*w+1],D=l[3*w+0]*P;c.push(g,y,D)}}for(let v=0;v<e;v++)for(let I=0;I<t.length-1;I++){let S=I+v*t.length,P=S,w=S+t.length,g=S+t.length+1,y=S+1;r.push(P,w,y),r.push(g,y,w)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ye=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],x=[],M=[],d=[];for(let m=0;m<h;m++){let v=m*p-a;for(let I=0;I<c;I++){let S=I*u-r;x.push(S,-v,0),M.push(0,0,1),d.push(I/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let I=v+c*m,S=v+c*(m+1),P=v+1+c*(m+1),w=v+1+c*m;f.push(I,S,w),f.push(S,P,w)}this.setIndex(f),this.setAttribute("position",new ye(x,3)),this.setAttribute("normal",new ye(M,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},dr=class i extends ze{constructor(t=new Xi([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2));function c(h){let u=s.length/3,p=h.extractPoints(e),f=p.shape,x=p.holes;ts.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,m=x.length;d<m;d++){let v=x[d];ts.isClockWise(v)===!0&&(x[d]=v.reverse())}let M=ts.triangulateShape(f,x);for(let d=0,m=x.length;d<m;d++){let v=x[d];f=f.concat(v)}for(let d=0,m=f.length;d<m;d++){let v=f[d];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let d=0,m=M.length;d<m;d++){let v=M[d],I=v[0]+u,S=v[1]+u,P=v[2]+u;n.push(I,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Jg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};en=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new X,p=new X,f=[],x=[],M=[],d=[];for(let m=0;m<=n;m++){let v=[],I=m/n,S=a+I*o,P=t*Math.cos(S),w=Math.sqrt(t*t-P*P),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let D=y/e,_=s+D*r;u.x=-w*Math.cos(_),u.y=P,u.z=w*Math.sin(_),x.push(u.x,u.y,u.z),p.copy(u).normalize(),M.push(p.x,p.y,p.z),d.push(D+g,1-I),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let I=h[m][v+1],S=h[m][v],P=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&f.push(I,S,w),(m!==n-1||l<Math.PI)&&f.push(S,P,w)}this.setIndex(f),this.setAttribute("position",new ye(x,3)),this.setAttribute("normal",new ye(M,3)),this.setAttribute("uv",new ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Hs=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new X,f=new X,x=new X;for(let M=0;M<=n;M++){let d=a+M/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),x.subVectors(f,p).normalize(),h.push(x.x,x.y,x.z),u.push(m/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let d=1;d<=s;d++){let m=(s+1)*M+d-1,v=(s+1)*(M-1)+d-1,I=(s+1)*(M-1)+d,S=(s+1)*M+d;l.push(m,v,S),l.push(v,I,S)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ss=class i extends ze{constructor(t=new no(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new X,l=new X,c=new zt,h=new X,u=[],p=[],f=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(p,3)),this.setAttribute("uv",new ye(f,2));function M(){for(let I=0;I<e;I++)d(I);d(r===!1?e:0),v(),m()}function d(I){h=t.getPointAt(I/e,h);let S=a.normals[I],P=a.binormals[I];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,y=Math.sin(g),D=-Math.cos(g);l.x=D*S.x+y*P.x,l.y=D*S.y+y*P.y,l.z=D*S.z+y*P.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let I=1;I<=e;I++)for(let S=1;S<=s;S++){let P=(s+1)*(I-1)+(S-1),w=(s+1)*I+(S-1),g=(s+1)*I+S,y=(s+1)*(I-1)+S;x.push(P,w,y),x.push(w,g,y)}}function v(){for(let I=0;I<=e;I++)for(let S=0;S<=s;S++)c.x=I/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ql[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};th={clone:Mr,merge:Kn},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zl=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wn=class extends un{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new zt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},co=class extends is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Co,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$l=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ks=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends ks{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mu,endingEnd:Mu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _u:r=t,o=2*e-n;break;case Su:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:a=t,l=2*n-e;break;case Su:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),M=x*x,d=M*x,m=-p*d+2*p*M-p*x,v=(1+p)*d+(-1.5-2*p)*M+(-.5+p)*x+1,I=(-1-f)*d+(1.5+f)*M+.5*x,S=f*d-f*M;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+v*a[c+P]+I*a[l+P]+S*a[u+P];return r}},nc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},ic=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends ks{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),M=1-x;for(let d=0;d!==o;++d)r[d]=a[c+d]*M+a[l+d]*x;return r}let p=o*2,f=t-1;for(let x=0;x!==o;++x){let M=a[c+x],d=a[l+x],m=f*p+x*2,v=u[m],I=u[m+1],S=t*p+x*2,P=h[S],w=h[S+1],g=tx(n,e,v,P,s);r[x]=am(g,M,I,w,d)}return r}};ui=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Tl(t.settings)&&(n.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case Hl:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break;case vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return xe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Tl(this.settings)&&(lp(this.settings.inTangents,t),lp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Tl(this.settings)&&(cp(this.settings.inTangents,t),cp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Me("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Me("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Me("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let x=0;x!==n;++x){let M=e[u+x];if(M!==e[p+x]||M!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Hl;Gs=class extends ui{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ba;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;rc=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};rc.prototype.ValueTypeName="color";ac=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="number";oc=class extends ks{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ho=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;Vs=class extends ui{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ba;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="vector";cc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},om=new cc,hc=class{constructor(t){this.manager=t!==void 0?t:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";aa=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},uo=class extends aa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xu=new _e,hp=new X,up=new X,fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hp.setFromMatrixPosition(t.matrixWorld),e.position.copy(hp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Al=new X,Rl=new Gn,$i=new X,po=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Al,Rl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Al,Rl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fs=new X,fp=new zt,dp=new zt,kn=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kl*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,fp,dp),e.subVectors(dp,fp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Au=class extends fo{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends aa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Au}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},go=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ru=class extends fo{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},yo=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},pr=class extends Xl{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},qr=-90,Yr=1,oa=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(qr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new kn(qr,Yr,t,e);r.layers=this.layers,this.add(r);let a=new kn(qr,Yr,t,e);a.layers=this.layers,this.add(a);let o=new kn(qr,Yr,t,e);o.layers=this.layers,this.add(o);let l=new kn(qr,Yr,t,e);l.layers=this.layers,this.add(l);let c=new kn(qr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},uc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},of="\\[\\]\\.:\\/",ex=new RegExp("["+of+"]","g"),lf="[^"+of+"]",nx="[^"+of.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",lf),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),ox=new RegExp("^"+ix+sx+rx+ax+"$"),lx=["material","materials","bones","map"],Cl=["__proto__","constructor","prototype"],Cu=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(t){let e=ox.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cl.includes(n)||Cl.includes(e.objectIndex)||Cl.includes(s)||Cl.includes(r)){Me("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Me("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Cu;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Y_=new Float32Array(1),pp=new _e,vo=class{constructor(t,e,n=0,s=1/0){this.ray=new hr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pp),this}intersectObject(t,e=!0,n=[]){return Pu(t,this,n,e),n.sort(mp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pu(t[s],this,n,e);return n.sort(mp),n}};pf=class pf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};pf.prototype.isMatrix2=!0;Iu=pf;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Cm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ux(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let x=1;x<p.length;x++){let M=p[f],d=p[x];d.start<=M.start+M.count+1?M.count=Math.max(M.count,d.start+d.count-M.start):(++f,p[f]=d)}p.length=f+1;for(let x=0,M=p.length;x<M;x++){let d=p[x];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function sh(i,t,e){return new Lo(i,{minFilter:yr,generateMipmaps:t,type:fi,colorSpace:za,depthBuffer:e})}function da(i,t,e){return new Si({name:i,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:Tn,blending:gr,depthTest:!1,depthWrite:!1})}function lm(i){return da(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cm(i){return da(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Yv(){return da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Jv(i,t,e,n,s,r){let a=new se(0),o=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,x=null;function M(P){let w=P.isScene===!0?P.background:null;if(w&&w.isTexture){let g=w.mapping;(g===ws||g===Xs||g===_o||g===So)&&P.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=d(P):w=t.get(w)}return w}function d(P){let w=P.background,g=f.get(P);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(P,g));let y=P.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==y){let D=w.image;if(!(D&&(w.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;x===null&&(x=new yf(i)),g.renderTarget=x.fromTexture(w,y,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function m(P){let w=!1,g=M(P);g===null?I(a,o):g&&g.isColor&&(I(g,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,w){let g=M(w);g&&g.isCubeTexture?(c===void 0&&(c=new Qt(new Fn(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Mr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pm),c.material.toneMapped=Ne.getTransfer(g.colorSpace)!==Je,(h!==g||u!==g.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,p=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Qt(new Ye(2,2),new Si({name:"BackgroundMaterial",uniforms:Mr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(g.colorSpace)!==Je,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,p=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function I(P,w){P.getRGB(eh,af(i)),e.buffers.color.setClear(eh.r,eh.g,eh.b,w,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(P,w=1){a.set(P),o=w,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,I(a,o)},render:m,addToRenderList:v,dispose:S}}function Qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(z,W,H,K,j){let st=!1,tt=u(z,K,H,W);r!==tt&&(r=tt,c(r.object)),st=f(z,K,H,j),st&&x(z,K,H,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,S(z,W,H,K),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,W,H,K){let j=K.wireframe===!0,st=n[W.id];st===void 0&&(st={},n[W.id]=st);let tt=z.isInstancedMesh===!0?z.id:0,ht=st[tt];ht===void 0&&(ht={},st[tt]=ht);let at=ht[H.id];at===void 0&&(at={},ht[H.id]=at);let pt=at[j];return pt===void 0&&(pt=p(l()),at[j]=pt),pt}function p(z){let W=[],H=[],K=[];for(let j=0;j<e;j++)W[j]=0,H[j]=0,K[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:H,attributeDivisors:K,object:z,attributes:{},index:null}}function f(z,W,H,K){let j=r.attributes,st=W.attributes,tt=0,ht=H.getAttributes();for(let at in ht)if(ht[at].location>=0){let Ct=j[at],_t=st[at];if(_t===void 0&&(at==="instanceMatrix"&&z.instanceMatrix&&(_t=z.instanceMatrix),at==="instanceColor"&&z.instanceColor&&(_t=z.instanceColor)),Ct===void 0||Ct.attribute!==_t||_t&&Ct.data!==_t.data)return!0;tt++}return r.attributesNum!==tt||r.index!==K}function x(z,W,H,K){let j={},st=W.attributes,tt=0,ht=H.getAttributes();for(let at in ht)if(ht[at].location>=0){let Ct=st[at];Ct===void 0&&(at==="instanceMatrix"&&z.instanceMatrix&&(Ct=z.instanceMatrix),at==="instanceColor"&&z.instanceColor&&(Ct=z.instanceColor));let _t={};_t.attribute=Ct,Ct&&Ct.data&&(_t.data=Ct.data),j[at]=_t,tt++}r.attributes=j,r.attributesNum=tt,r.index=K}function M(){let z=r.newAttributes;for(let W=0,H=z.length;W<H;W++)z[W]=0}function d(z){m(z,0)}function m(z,W){let H=r.newAttributes,K=r.enabledAttributes,j=r.attributeDivisors;H[z]=1,K[z]===0&&(i.enableVertexAttribArray(z),K[z]=1),j[z]!==W&&(i.vertexAttribDivisor(z,W),j[z]=W)}function v(){let z=r.newAttributes,W=r.enabledAttributes;for(let H=0,K=W.length;H<K;H++)W[H]!==z[H]&&(i.disableVertexAttribArray(H),W[H]=0)}function I(z,W,H,K,j,st,tt){tt===!0?i.vertexAttribIPointer(z,W,H,j,st):i.vertexAttribPointer(z,W,H,K,j,st)}function S(z,W,H,K){M();let j=K.attributes,st=H.getAttributes(),tt=W.defaultAttributeValues;for(let ht in st){let at=st[ht];if(at.location>=0){let pt=j[ht];if(pt===void 0&&(ht==="instanceMatrix"&&z.instanceMatrix&&(pt=z.instanceMatrix),ht==="instanceColor"&&z.instanceColor&&(pt=z.instanceColor)),pt!==void 0){let Ct=pt.normalized,_t=pt.itemSize,It=t.get(pt);if(It===void 0)continue;let C=It.buffer,L=It.type,E=It.bytesPerElement,A=L===i.INT||L===i.UNSIGNED_INT||pt.gpuType===mc;if(pt.isInterleavedBufferAttribute){let b=pt.data,N=b.isInterleavedBuffer===!0?b.stride:b.itemSize,Z=pt.offset;if(b.isInstancedInterleavedBuffer||b.isInstancedBufferAttribute){for(let et=0;et<at.locationSize;et++)m(at.location+et,b.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let et=0;et<at.locationSize;et++)d(at.location+et);i.bindBuffer(i.ARRAY_BUFFER,C);for(let et=0;et<at.locationSize;et++)I(at.location+et,_t/at.locationSize,L,Ct,N*E,(Z+_t/at.locationSize*et)*E,A)}else{if(pt.isInstancedBufferAttribute){for(let b=0;b<at.locationSize;b++)m(at.location+b,pt.meshPerAttribute);z.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let b=0;b<at.locationSize;b++)d(at.location+b);i.bindBuffer(i.ARRAY_BUFFER,C);for(let b=0;b<at.locationSize;b++)I(at.location+b,_t/at.locationSize,L,Ct,_t*E,_t/at.locationSize*b*E,A)}}else if(tt!==void 0){let Ct=tt[ht];if(Ct!==void 0)switch(Ct.length){case 2:i.vertexAttrib2fv(at.location,Ct);break;case 3:i.vertexAttrib3fv(at.location,Ct);break;case 4:i.vertexAttrib4fv(at.location,Ct);break;default:i.vertexAttrib1fv(at.location,Ct)}}}}v()}function P(){D();for(let z in n){let W=n[z];for(let H in W){let K=W[H];for(let j in K){let st=K[j];for(let tt in st)h(st[tt].object),delete st[tt];delete K[j]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let W=n[z.id];for(let H in W){let K=W[H];for(let j in K){let st=K[j];for(let tt in st)h(st[tt].object),delete st[tt];delete K[j]}}delete n[z.id]}function g(z){for(let W in n){let H=n[W];for(let K in H){let j=H[K];if(j[z.id]===void 0)continue;let st=j[z.id];for(let tt in st)h(st[tt].object),delete st[tt];delete j[z.id]}}}function y(z){for(let W in n){let H=n[W],K=z.isInstancedMesh===!0?z.id:0,j=H[K];if(j!==void 0){for(let st in j){let tt=j[st];for(let ht in tt)h(tt[ht].object),delete tt[ht];delete j[st]}delete H[K],Object.keys(H).length===0&&delete n[W]}}}function D(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:d,disableUnusedAttributes:v}}function jv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==bi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let y=g===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ri&&g!==ai&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:v,maxVaryings:I,maxFragmentUniforms:S,maxSamples:P,samples:w}}function $v(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bi,o=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let x=u.clippingPlanes,M=u.clipIntersection,d=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let v=r?0:n,I=v*4,S=m.clippingState||null;l.value=S,S=h(x,p,I,f);for(let P=0;P!==I;++P)S[P]=e[P];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,x){let M=u!==null?u.length:0,d=null;if(M!==0){if(d=l.value,x!==!0||d===null){let m=f+M*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(d===null||d.length<m)&&(d=new Float32Array(m));for(let I=0,S=f;I!==M;++I,S+=4)a.copy(u[I]).applyMatrix4(v,o),a.normal.toArray(d,S),d[S+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,d}}function r1(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Im}u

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
	`)}function a1(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lm}},`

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
	`)}function o1(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function l1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===_o||f===So)if(t.has(p)){let x=t.get(p).texture;return o(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let M=new Lo(x.height);return M.fromEquirectangularTexture(i,p),t.set(p,M),p.addEventListener("dispose",c),o(M.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,x=f===_o||f===So,M=f===ws||f===Xs;if(x||M){let d=e.get(p),m=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new fa(i)),d=x?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let v=p.image;return x&&v&&v.height>0||M&&v&&l(v)?(n===null&&(n=new fa(i)),d=x?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function o(p,f){return f===_o?p.mapping=ws:f===So&&(p.mapping=Xs),p}function l(p){let f=0,x=6;for(let M=0;M<x;M++)p[M]!==void 0&&f++;return f===x}function c(p){let f=p.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function c1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function h1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let d in x.attributes)t.remove(x.attributes[d]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let M=r.get(x);M&&(t.remove(M),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(x){let M=x.attributes;for(let d in M)t.update(M[d],i.ARRAY_BUFFER)}function u(x){let M=x.index,d=x.attributes.position,m=0;if(d===void 0)return;let v=M!==null?M.count:d.count-1,I=d.count>=65535?qa:cr,S=new I(Math.ceil(v/3)*6,1),P=S.array;if(M!==null){let g=M.array;m=M.version;for(let y=0,D=0;y<v;y+=3){let _=g[y+0],z=g[y+1],W=g[y+2];P[D++]=_,P[D++]=z,P[D++]=z,P[D++]=W,P[D++]=W,P[D++]=_}}else{m=d.version;for(let g=0,y=0;g<v;g+=3){let D=g+0,_=g+1,z=g+2;P[y++]=D,P[y++]=_,P[y++]=_,P[y++]=z,P[y++]=z,P[y++]=D}}S.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,S)}function p(x){let M=r.get(x);if(M){let d=x.index;d!==null&&M.version<d.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let M=s[x].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function u1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*a,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let M=0;for(let d=0;d<f;d++)M+=p[d];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d1(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let D=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],I=0;f===!0&&(I=1),x===!0&&(I=2),M===!0&&(I=3);let S=o.attributes.position.count*I,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*P*4*u),g=new Va(w,S,P,u);g.type=ai,g.needsUpdate=!0;let y=I*4;for(let _=0;_<u;_++){let z=d[_],W=m[_],H=v[_],K=S*P*4*_;for(let j=0;j<z.count;j++){let st=j*y;f===!0&&(s.fromBufferAttribute(z,j),w[K+st+0]=s.x,w[K+st+1]=s.y,w[K+st+2]=s.z,w[K+st+3]=0),x===!0&&(s.fromBufferAttribute(W,j),w[K+st+4]=s.x,w[K+st+5]=s.y,w[K+st+6]=s.z,w[K+st+7]=0),M===!0&&(s.fromBufferAttribute(H,j),w[K+st+8]=s.x,w[K+st+9]=s.y,w[K+st+10]=s.z,w[K+st+11]=H.itemSize===4?s.w:1)}}p={count:u,texture:g,size:new zt(S,P)},n.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function p1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function g1(i,t,e,n,s,r){let a=new ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ze;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let u=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Qt(h,u),f=new go(-1,1,1,-1,0,1),x=null,M=null,d=!1,m,v=null,I=[],S=!1,P=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let y=0;y<I.length;y++){let D=I[y];D.setSize&&D.setSize(w,g)}},this.setEffects=function(w){I=w,S=I.length>0&&I[0].isRenderPass===!0;let g=a.width,y=a.height;I.length>0&&o===null&&(o=new ei(g,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new ei(g,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&I.some(_=>_.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Es(g,y),r===!0&&(c.format=as,c.type=vr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let _=0;_<I.length;_++){let z=I[_];z.setSize&&z.setSize(g,y),D&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(w,g){if(d||w.toneMapping===rs&&I.length===0)return!1;if(v=g,g!==null){let y=g.width,D=g.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=rs,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,d=!0;let g=performance.now(),y=(g-P)/1e3;P=g;let D=a,_=o;for(let z=0;z<I.length;z++){let W=I[z];W.enabled!==!1&&(W.render(w,_,D,y),W.needsSwap!==!1&&(D=_,_=_===o?l:o))}if(x!==w.outputColorSpace||M!==w.toneMapping){x=w.outputColorSpace,M=w.toneMapping,u.defines={},Ne.getTransfer(x)===Je&&(u.defines.SRGB_TRANSFER="");let z=m1[M];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,w.setRenderTarget(v),w.render(p,f),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function pa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fm[s];if(r===void 0&&(r=new Float32Array(s),fm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ah(i,t){let e=dm[t];e===void 0&&(e=new Int32Array(t),dm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Rn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Rn(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Rn(e,t)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;gm.set(n),i.uniformMatrix2fv(this.addr,!1,gm),Rn(e,n)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;mm.set(n),i.uniformMatrix3fv(this.addr,!1,mm),Rn(e,n)}}function b1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(An(e,n))return;pm.set(n),i.uniformMatrix4fv(this.addr,!1,pm),Rn(e,n)}}function E1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Rn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Rn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Rn(e,t)}}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Rn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Rn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Rn(e,t)}}function oh(i){return i.version===0&&(i.compareFunction=tf,i.needsUpdate=!0),i}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oh(Nm):r=Dm,e.setTexture2D(t||r,s)}function D1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Om,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oh(Um):r=Bm,e.setTextureCube(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fm,s)}function F1(i){switch(i){case 5126:return x1;case 35664:return y1;case 35665:return v1;case 35666:return M1;case 35674:return _1;case 35675:return S1;case 35676:return b1;case 5124:case 35670:return E1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return R1;case 36294:return C1;case 36295:return P1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}function O1(i,t){i.uniform1fv(this.addr,t)}function B1(i,t){let e=pa(t,this.size,2);i.uniform2fv(this.addr,e)}function z1(i,t){let e=pa(t,this.size,3);i.uniform3fv(this.addr,e)}function H1(i,t){let e=pa(t,this.size,4);i.uniform4fv(this.addr,e)}function k1(i,t){let e=pa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G1(i,t){let e=pa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V1(i,t){let e=pa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W1(i,t){i.uniform1iv(this.addr,t)}function X1(i,t){i.uniform2iv(this.addr,t)}function q1(i,t){i.uniform3iv(this.addr,t)}function Y1(i,t){i.uniform4iv(this.addr,t)}function K1(i,t){i.uniform1uiv(this.addr,t)}function J1(i,t){i.uniform2uiv(this.addr,t)}function Q1(i,t){i.uniform3uiv(this.addr,t)}function j1(i,t){i.uniform4uiv(this.addr,t)}function Z1(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oh(Nm):a=Dm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Om,r[a])}function tM(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oh(Um):a=Bm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function eM(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fm,r[a])}function nM(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return z1;case 35666:return H1;case 35674:return k1;case 35675:return G1;case 35676:return V1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return Y1;case 5125:return K1;case 36294:return J1;case 36295:return Q1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return eM}}function xm(i,t){i.seq.push(t),i.map[t.id]=t}function iM(i,t,e){let n=i.name,s=n.length;for(gf.lastIndex=0;;){let r=gf.exec(n),a=gf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xm(e,c===void 0?new vf(o,i,t):new Mf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new _f(o),xm(e,u)),e=u}}}function ym(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function aM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function oM(i){Ne._getMatrix(vm,Ne.workingColorSpace,i);let t=`mat3( ${vm.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+aM(i.getShaderSource(t),o)}else return r}function lM(i,t){let e=oM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function hM(i,t){let e=cM[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function uM(){Ne.getLuminanceCoefficients(nh);let i=nh.x.toFixed(4),t=nh.y.toFixed(4),e=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function dM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Io(i){return i!==""}function _m(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Sm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Sf(i){return i.replace(mM,gM)}function gM(i,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sf(e)}function bm(i){return i.replace(xM,yM)}function yM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function MM(i){return vM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function SM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_M[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function EM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bM[i.combine]||"ENVMAP_BLENDING_NONE"}function wM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=MM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=SM(e),u=EM(e),p=fM(e),f=dM(r),x=s.createProgram(),M,d,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Io).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Io).join(`
`),d.length>0&&(d+=`
`)):(M=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),d=[Em(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?Ce.tonemapping_pars_fragment:"",e.toneMapping!==rs?hM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,lM("linearToOutputTexel",e.outputColorSpace),uM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),a=Sf(a),a=_m(a,e),a=Sm(a,e),o=Sf(o),o=_m(o,e),o=Sm(o,e),a=bm(a),o=bm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=m+M+a,I=m+d+o,S=ym(s,s.VERTEX_SHADER,v),P=ym(s,s.FRAGMENT_SHADER,I);s.attachShader(x,S),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(_){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(P)||"",K=z.trim(),j=W.trim(),st=H.trim(),tt=!0,ht=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,P);else{let at=Mm(s,S,"vertex"),pt=Mm(s,P,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+_.name+`
Material Type: `+_.type+`

Program Info Log: `+K+`
`+at+`
`+pt)}else K!==""?xe("WebGLProgram: Program Info Log:",K):(j===""||st==="")&&(ht=!1);ht&&(_.diagnostics={runnable:tt,programLog:K,vertexShader:{log:j,prefix:M},fragmentShader:{log:st,prefix:d}})}s.deleteShader(S),s.deleteShader(P),g=new ua(s,x),y=pM(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,sM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=P,this}function AM(i){return i===qs||i===Ao||i===Ro}function RM(i,t,e,n,s,r){let a=new $r,o=new bf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,D,_,z,W){let H=_.fog,K=z.geometry,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?_.environment:null,st=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,tt=t.get(g.envMap||j,st),ht=p[g.type],at=n.precision;g.precision!==null&&(at=n.getMaxPrecision(g.precision),at!==g.precision&&xe("WebGLProgram.getParameters:",g.precision,"not supported, using",at,"instead."));let pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ct=pt!==void 0?pt.length:0,_t=0;K.morphAttributes.position!==void 0&&(_t=1),K.morphAttributes.normal!==void 0&&(_t=2),K.morphAttributes.color!==void 0&&(_t=3);let It,C,L,E;if(ht){let Lt=ls[ht];It=Lt.vertexShader,C=Lt.fragmentShader}else{It=g.vertexShader,C=g.fragmentShader;let Lt=o.getVertexShaderStage(g),ie=o.getFragmentShaderStage(g);o.update(g,Lt,ie),L=Lt.id,E=ie.id}let A=i.getRenderTarget(),b=i.state.buffers.depth.getReversed(),N=z.isInstancedMesh===!0,Z=z.isBatchedMesh===!0,et=!!g.map,it=!!g.matcap,Dt=!!tt,ft=Dt&&tt.isPMREMTexture===!0,Et=!!g.aoMap,U=!!g.lightMap,J=!!g.bumpMap&&g.wireframe===!1,k=!!g.normalMap,$=!!g.displacementMap,nt=!!g.emissiveMap,gt=!!g.metalnessMap,ct=!!g.roughnessMap,rt=g.anisotropy>0,O=g.clearcoat>0,Wt=g.diffuseRoughness>0,Ot=g.dispersion>0,xt=g.retroreflectivity>0,At=g.iridescence>0,wt=g.sheen>0,Bt=g.transmission>0,Ht=rt&&!!g.anisotropyMap,F=O&&!!g.clearcoatMap,T=O&&!!g.clearcoatNormalMap,ot=O&&!!g.clearcoatRoughnessMap,Nt=Wt&&!!g.diffuseRoughnessMap,St=At&&!!g.iridescenceMap,Xt=At&&!!g.iridescenceThicknessMap,Kt=wt&&!!g.sheenColorMap,Mt=wt&&!!g.sheenRoughnessMap,bt=!!g.specularMap,qt=!!g.specularColorMap,re=!!g.specularIntensityMap,V=Bt&&!!g.transmissionMap,yt=Bt&&!!g.thicknessMap,Ut=!!g.gradientMap,kt=!!g.alphaMap,G=g.alphaTest>0,q=!!g.alphaHash,dt=!!g.extensions,Y=rs;g.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Y=i.toneMapping);let vt=ft?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,Tt={shaderID:ht,shaderType:g.type,shaderName:g.name,vertexShader:It,fragmentShader:C,defines:g.defines,customVertexShaderID:L,customFragmentShaderID:E,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:at,batching:Z,batchingColor:Z&&z._colorsTexture!==null,instancing:N,instancingColor:N&&z.instanceColor!==null,instancingMorph:N&&z.morphTexture!==null,outputColorSpace:A===null?i.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:et,matcap:it,envMap:Dt,envMapMode:Dt&&tt.mapping,envMapPMREM:ft,envMapMaxLod:ft?vt.length-1:null,envMapSize:ft?vt[0].width:null,aoMap:Et,lightMap:U,bumpMap:J,normalMap:k,displacementMap:$,emissiveMap:nt,normalMapObjectSpace:k&&g.normalMapType===Gp,normalMapTangentSpace:k&&g.normalMapType===Co,packedNormalMap:k&&g.normalMapType===Co&&AM(g.normalMap.format),metalnessMap:gt,roughnessMap:ct,anisotropy:rt,anisotropyMap:Ht,clearcoat:O,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:ot,diffuseRoughness:Wt,diffuseRoughnessMap:Nt,dispersion:Ot,retroreflection:xt,iridescence:At,iridescenceMap:St,iridescenceThicknessMap:Xt,sheen:wt,sheenColorMap:Kt,sheenRoughnessMap:Mt,specularMap:bt,specularColorMap:qt,specularIntensityMap:re,transmission:Bt,transmissionMap:V,thicknessMap:yt,gradientMap:Ut,opaque:g.transparent===!1&&g.blending===ca&&g.alphaToCoverage===!1,alphaMap:kt,alphaTest:G,alphaHash:q,combine:g.combine,mapUv:et&&f(g.map.channel),aoMapUv:Et&&f(g.aoMap.channel),lightMapUv:U&&f(g.lightMap.channel),bumpMapUv:J&&f(g.bumpMap.channel),normalMapUv:k&&f(g.normalMap.channel),displacementMapUv:$&&f(g.displacementMap.channel),emissiveMapUv:nt&&f(g.emissiveMap.channel),metalnessMapUv:gt&&f(g.metalnessMap.channel),roughnessMapUv:ct&&f(g.roughnessMap.channel),anisotropyMapUv:Ht&&f(g.anisotropyMap.channel),clearcoatMapUv:F&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Nt&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:St&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&f(g.sheenRoughnessMap.channel),specularMapUv:bt&&f(g.specularMap.channel),specularColorMapUv:qt&&f(g.specularColorMap.channel),specularIntensityMapUv:re&&f(g.specularIntensityMap.channel),transmissionMapUv:V&&f(g.transmissionMap.channel),thicknessMapUv:yt&&f(g.thicknessMap.channel),alphaMapUv:kt&&f(g.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(k||rt),vertexNormals:!!K.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(et||kt),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||K.attributes.normal===void 0&&k===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:b,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:_t,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:et&&g.map.isVideoTexture===!0&&Ne.getTransfer(g.map.colorSpace)===Je,decodeVideoTextureEmissive:nt&&g.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(g.emissiveMap.colorSpace)===Je,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Le,flipSided:g.side===Tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:dt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&g.extensions.multiDraw===!0||Z)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function M(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)y.push(D),y.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(d(y,g),m(y,g)),y.push(g.customProgramCacheKey),y.join()}function d(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let y=p[g.type],D;if(y){let _=ls[y];D=th.clone(_.uniforms)}else D=g.uniforms;return D}function I(g,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new wM(i,y,g,s),c.push(D),h.set(y,D)),D}function S(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function P(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:M,getUniforms:v,acquireProgram:I,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:w}}function CM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function PM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,x,M,d,m){let v=i[t];return v===void 0?(v={id:p.id,object:p,geometry:f,material:x,materialVariant:a(p),groupOrder:M,renderOrder:p.renderOrder,z:d,group:m},i[t]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=x,v.materialVariant=a(p),v.groupOrder=M,v.renderOrder=p.renderOrder,v.z=d,v.group=m),t++,v}function l(p,f,x,M,d,m,v){v.reversedDepth===!0&&(d=-d);let I=o(p,f,x,M,d,m);x.transmission>0?n.push(I):x.transparent===!0?s.push(I):e.push(I)}function c(p,f,x,M,d,m){let v=o(p,f,x,M,d,m);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(p,f){e.length>1&&e.sort(p||PM),n.length>1&&n.sort(f||wm),s.length>1&&s.sort(f||wm)}function u(){for(let p=t,f=i.length;p<f;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function IM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Tm,i.set(n,[a])):s>=r.length?(a=new Tm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function LM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new se};break;case"SpotLight":e={position:new X,direction:new X,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function DM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function UM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function FM(i){let t=new LM,e=DM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new _e,a=new _e;function o(c){let h=0,u=0,p=0,f=0,x=0,M=0,d=0,m=0,v=0,I=0,S=0,P=0,w=0,g=0,y=0,D=0;c.sort(UM);for(let z=0,W=c.length;z<W;z++){let H=c[z],K=H.color,j=H.intensity,st=H.distance,tt=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===qs?tt=H.shadow.map.texture:tt=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)h+=K.r*j,u+=K.g*j,p+=K.b*j;else if(H.isSunLight){let ht=t.get(H);if(ht.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let at=H.shadow,pt=e.get(H);pt.shadowIntensity=at.intensity,pt.shadowBias=at.bias,pt.shadowNormalBias=at.normalBias,pt.shadowRadius=at.radius,pt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[x]=pt,n.sunShadowMap[x]=tt;let Ct=at.getViewportCount();for(let _t=0;_t<Ct;_t++)n.sunShadowMatrix[M+_t]=at.getMatrix(_t),n.sunShadowCascade[M+_t]=at._cascadeData[_t];M+=Ct,x++}n.sun[f]=ht,f++}else if(H.isDirectionalLight){let ht=t.get(H);if(ht.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let at=H.shadow,pt=e.get(H);pt.shadowIntensity=at.intensity,pt.shadowBias=at.bias,pt.shadowNormalBias=at.normalBias,pt.shadowRadius=at.radius,pt.shadowMapSize=at.mapSize,n.directionalShadow[d]=pt,n.directionalShadowMap[d]=tt,n.directionalShadowMatrix[d]=H.shadow.matrix,P++}n.directional[d]=ht,d++}else if(H.isSpotLight){let ht=t.get(H);ht.position.setFromMatrixPosition(H.matrixWorld),ht.color.copy(K).multiplyScalar(j),ht.distance=st,ht.coneCos=Math.cos(H.angle),ht.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),ht.decay=H.decay,n.spot[v]=ht;let at=H.shadow;if(H.map&&(n.spotLightMap[y]=H.map,y++,at.updateMatrices(H),H.castShadow&&D++),n.spotLightMatrix[v]=at.matrix,H.castShadow){let pt=e.get(H);pt.shadowIntensity=at.intensity,pt.shadowBias=at.bias,pt.shadowNormalBias=at.normalBias,pt.shadowRadius=at.radius,pt.shadowMapSize=at.mapSize,n.spotShadow[v]=pt,n.spotShadowMap[v]=tt,g++}v++}else if(H.isRectAreaLight){let ht=t.get(H);ht.color.copy(K).multiplyScalar(j),ht.halfWidth.set(H.width*.5,0,0),ht.halfHeight.set(0,H.height*.5,0),n.rectArea[I]=ht,I++}else if(H.isPointLight){let ht=t.get(H);if(ht.color.copy(H.color).multiplyScalar(H.intensity),ht.distance=H.distance,ht.decay=H.decay,H.castShadow){let at=H.shadow,pt=e.get(H);pt.shadowIntensity=at.intensity,pt.shadowBias=at.bias,pt.shadowNormalBias=at.normalBias,pt.shadowRadius=at.radius,pt.shadowMapSize=at.mapSize,pt.shadowCameraNear=at.camera.near,pt.shadowCameraFar=at.camera.far,n.pointShadow[m]=pt,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=H.shadow.matrix,w++}n.point[m]=ht,m++}else if(H.isHemisphereLight){let ht=t.get(H);ht.skyColor.copy(H.color).multiplyScalar(j),ht.groundColor.copy(H.groundColor).multiplyScalar(j),n.hemi[S]=ht,S++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let _=n.hash;(_.sunLength!==f||_.directionalLength!==d||_.pointLength!==m||_.spotLength!==v||_.rectAreaLength!==I||_.hemiLength!==S||_.numSunShadows!==x||_.numDirectionalShadows!==P||_.numPointShadows!==w||_.numSpotShadows!==g||_.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=d,n.spot.length=v,n.rectArea.length=I,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,_.sunLength=f,_.directionalLength=d,_.pointLength=m,_.spotLength=v,_.rectAreaLength=I,_.hemiLength=S,_.numSunShadows=x,_.numDirectionalShadows=P,_.numPointShadows=w,_.numSpotShadows=g,_.numSpotMaps=y,n.version=NM++)}function l(c,h){let u=0,p=0,f=0,x=0,M=0,d=0,m=h.matrixWorldInverse;for(let v=0,I=c.length;v<I;v++){let S=c[v];if(S.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let P=n.directional[p];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),p++}else if(S.isSpotLight){let P=n.spot[x];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let P=n.hemi[d];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function Am(i){let t=new FM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function OM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Am(i),t.set(s,[o])):r>=a.length?(o=new Am(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function GM(i,t,e){let n=new Bs,s=new zt,r=new zt,a=new Be,o=new $l,l=new tc,c={},h=e.maxTextureSize,u={[Ws]:Tn,[Tn]:Ws,[Le]:Le},p=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:BM,fragmentShader:zM}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new ze;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Qt(x,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let m=this.type;this.render=function(w,g,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===yp&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let D=i.getRenderTarget(),_=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),W=i.state;W.setBlending(gr),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=m!==this.type;H&&g.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(j=>j.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,j=w.length;K<j;K++){let st=w[K],tt=st.shadow;if(tt===void 0){xe("WebGLShadowMap:",st,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ht=tt.getFrameExtents();s.multiply(ht),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,tt.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=at,tt.map===null||H===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===la){if(st.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new ei(s.x,s.y,{format:qs,type:fi,minFilter:$n,magFilter:$n,generateMipmaps:!1}),tt.map.texture.name=st.name+".shadowMap",tt.map.depthTexture=new Es(s.x,s.y,ai),tt.map.depthTexture.name=st.name+".shadowMapDepth",tt.map.depthTexture.format=es,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=hn,tt.map.depthTexture.magFilter=hn}else st.isPointLight?(tt.map=new Lo(s.x),tt.map.depthTexture=new ja(s.x,qi)):(tt.map=new ei(s.x,s.y),tt.map.depthTexture=new Es(s.x,s.y,qi)),tt.map.depthTexture.name=st.name+".shadowMap",tt.map.depthTexture.format=es,this.type===mr?(tt.map.depthTexture.compareFunction=at?$u:Zu,tt.map.depthTexture.minFilter=$n,tt.map.depthTexture.magFilter=$n):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=hn,tt.map.depthTexture.magFilter=hn);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let pt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();st.isPointLight!==!0&&tt.updateMatrices(st,y);let Ct=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:y.layers;for(let _t=0;_t<pt;_t++){let It=tt.getCamera(_t);if(st.isPointLight){let C=tt.camera,L=tt.matrix,E=st.distance||C.far;E!==C.far&&(C.far=E,C.updateProjectionMatrix()),Po.setFromMatrixPosition(st.matrixWorld),C.position.copy(Po),xf.copy(C.position),xf.add(HM[_t]),C.up.copy(kM[_t]),C.lookAt(xf),C.updateMatrixWorld(),L.makeTranslation(-Po.x,-Po.y,-Po.z),Rm.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Rm,C.coordinateSystem,C.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(tt.map),i.clear());let C=tt.getViewport(_t);a.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),W.viewport(a)}n=tt.getFrustum(_t),S(g,y,It,st,Ct,this.type)}tt.isPointLightShadow!==!0&&this.type===la&&v(tt,y),tt.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(D,_,z)};function v(w,g){let y=t.update(M);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ei(s.x,s.y,{format:qs,type:fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),p.uniforms.shadow_pass.value=w.map.depthTexture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,y,p,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,y,f,M,null)}function I(w,g,y,D){let _=null,z=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)_=z;else if(_=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=_.uuid,H=g.uuid,K=c[W];K===void 0&&(K={},c[W]=K);let j=K[H];j===void 0&&(j=_.clone(),K[H]=j,g.addEventListener("dispose",P)),_=j}if(_.visible=g.visible,_.wireframe=g.wireframe,D===la?_.side=g.shadowSide!==null?g.shadowSide:g.side:_.side=g.shadowSide!==null?g.shadowSide:u[g.side],_.alphaMap=g.alphaMap,_.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,_.map=g.map,_.clipShadows=g.clipShadows,_.clippingPlanes=g.clippingPlanes,_.clipIntersection=g.clipIntersection,_.displacementMap=g.displacementMap,_.displacementScale=g.displacementScale,_.displacementBias=g.displacementBias,_.wireframeLinewidth=g.wireframeLinewidth,_.linewidth=g.linewidth,y.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=i.properties.get(_);W.light=y}return _}function S(w,g,y,D,_,z){if(w.visible===!1)return;if(w.layers.test(_)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===la)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let K=t.update(w),j=w.material;if(Array.isArray(j)){let st=K.groups;for(let tt=0,ht=st.length;tt<ht;tt++){let at=st[tt],pt=j[at.materialIndex];if(pt&&pt.visible){let Ct=I(w,pt,D,z);w.onBeforeShadow(i,w,g,y,K,Ct,at),i.renderBufferDirect(y,null,K,Ct,w,at),w.onAfterShadow(i,w,g,y,K,Ct,at)}}}else if(j.visible){let st=I(w,j,D,z);w.onBeforeShadow(i,w,g,y,K,st,null),i.renderBufferDirect(y,null,K,st,w,null),w.onAfterShadow(i,w,g,y,K,st,null)}}let H=w.children;for(let K=0,j=H.length;K<j;K++)S(H[K],g,y,D,_,z)}function P(w){w.target.removeEventListener("dispose",P);for(let y in c){let D=c[y],_=w.target.uuid;_ in D&&(D[_].dispose(),delete D[_])}}}function VM(i,t){function e(){let V=!1,yt=new Be,Ut=null,kt=new Be(0,0,0,0);return{setMask:function(G){Ut!==G&&!V&&(i.colorMask(G,G,G,G),Ut=G)},setLocked:function(G){V=G},setClear:function(G,q,dt,Y,vt){vt===!0&&(G*=Y,q*=Y,dt*=Y),yt.set(G,q,dt,Y),kt.equals(yt)===!1&&(i.clearColor(G,q,dt,Y),kt.copy(yt))},reset:function(){V=!1,Ut=null,kt.set(-1,0,0,0)}}}function n(){let V=!1,yt=!1,Ut=null,kt=null,G=null;return{setReversed:function(q){if(yt!==q){let dt=t.get("EXT_clip_control");q?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),yt=q;let Y=G;G=null,this.setClear(Y)}},getReversed:function(){return yt},setTest:function(q){q?b(i.DEPTH_TEST):N(i.DEPTH_TEST)},setMask:function(q){Ut!==q&&!V&&(i.depthMask(q),Ut=q)},setFunc:function(q){if(yt&&(q=Zp[q]),kt!==q){switch(q){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=q}},setLocked:function(q){V=q},setClear:function(q){G!==q&&(G=q,yt&&(q=1-q),i.clearDepth(q))},reset:function(){V=!1,Ut=null,kt=null,G=null,yt=!1}}}function s(){let V=!1,yt=null,Ut=null,kt=null,G=null,q=null,dt=null,Y=null,vt=null;return{setTest:function(Tt){V||(Tt?b(i.STENCIL_TEST):N(i.STENCIL_TEST))},setMask:function(Tt){yt!==Tt&&!V&&(i.stencilMask(Tt),yt=Tt)},setFunc:function(Tt,Lt,ie){(Ut!==Tt||kt!==Lt||G!==ie)&&(i.stencilFunc(Tt,Lt,ie),Ut=Tt,kt=Lt,G=ie)},setOp:function(Tt,Lt,ie){(q!==Tt||dt!==Lt||Y!==ie)&&(i.stencilOp(Tt,Lt,ie),q=Tt,dt=Lt,Y=ie)},setLocked:function(Tt){V=Tt},setClear:function(Tt){vt!==Tt&&(i.clearStencil(Tt),vt=Tt)},reset:function(){V=!1,yt=null,Ut=null,kt=null,G=null,q=null,dt=null,Y=null,vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,x=[],M=null,d=!1,m=null,v=null,I=null,S=null,P=null,w=null,g=null,y=new se(0,0,0),D=0,_=!1,z=null,W=null,H=null,K=null,j=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,ht=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(at)[1]),tt=ht>=1):at.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),tt=ht>=2);let pt=null,Ct={},_t=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),C=new Be().fromArray(_t),L=new Be().fromArray(It);function E(V,yt,Ut,kt){let G=new Uint8Array(4),q=i.createTexture();i.bindTexture(V,q),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<Ut;dt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(yt+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return q}let A={};A[i.TEXTURE_2D]=E(i.TEXTURE_2D,i.TEXTURE_2D,1),A[i.TEXTURE_CUBE_MAP]=E(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),A[i.TEXTURE_2D_ARRAY]=E(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),A[i.TEXTURE_3D]=E(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),b(i.DEPTH_TEST),a.setFunc(Jr),k(!1),$(Lu),b(i.CULL_FACE),U(gr);function b(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function N(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Z(V,yt){return V===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===yt&&p[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),p[i.DRAW_FRAMEBUFFER]=yt,p[i.READ_FRAMEBUFFER]=yt,!0):p[V]===yt?!1:(i.bindFramebuffer(V,yt),p[V]=yt,!0)}function et(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),p[V]||null}function it(V,yt){let Ut=x,kt=!1;if(V){Ut=f.get(yt),Ut===void 0&&(Ut=[],f.set(yt,Ut));let G=V.textures;if(Ut.length!==G.length||Ut[0]!==i.COLOR_ATTACHMENT0){for(let q=0,dt=G.length;q<dt;q++)Ut[q]=i.COLOR_ATTACHMENT0+q;Ut.length=G.length,kt=!0}}else Ut[0]!==i.BACK&&(Ut[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Ut)}function Dt(V){return M!==V?(i.useProgram(V),M=V,!0):!1}let ft={[xr]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};ft[Sp]=i.MIN,ft[bp]=i.MAX;let Et={[Ep]:i.ZERO,[wp]:i.ONE,[Tp]:i.SRC_COLOR,[Fu]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Pp]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Ap]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Dp]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(V,yt,Ut,kt,G,q,dt,Y,vt,Tt){if(V===gr){d===!0&&(N(i.BLEND),d=!1);return}if(d===!1&&(b(i.BLEND),d=!0),V!==vp){if(V!==m||Tt!==_){if((v!==xr||P!==xr)&&(i.blendEquation(i.FUNC_ADD),v=xr,P=xr),Tt)switch(V){case ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Du:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",V);break}else switch(V){case ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",V);break}I=null,S=null,w=null,g=null,y.set(0,0,0),D=0,m=V,_=Tt}return}G=G||yt,q=q||Ut,dt=dt||kt,(yt!==v||G!==P)&&(i.blendEquationSeparate(ft[yt],ft[G]),v=yt,P=G),(Ut!==I||kt!==S||q!==w||dt!==g)&&(i.blendFuncSeparate(Et[Ut],Et[kt],Et[q],Et[dt]),I=Ut,S=kt,w=q,g=dt),(Y.equals(y)===!1||vt!==D)&&(i.blendColor(Y.r,Y.g,Y.b,vt),y.copy(Y),D=vt),m=V,_=!1}function J(V,yt){V.side===Le?N(i.CULL_FACE):b(i.CULL_FACE);let Ut=V.side===Tn;yt&&(Ut=!Ut),k(Ut),V.blending===ca&&V.transparent===!1?U(gr):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let kt=V.stencilWrite;o.setTest(kt),kt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),gt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?b(i.SAMPLE_ALPHA_TO_COVERAGE):N(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(V){z!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),z=V)}function $(V){V!==gp?(b(i.CULL_FACE),V!==W&&(V===Lu?i.cullFace(i.BACK):V===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):N(i.CULL_FACE),W=V}function nt(V){V!==H&&(tt&&i.lineWidth(V),H=V)}function gt(V,yt,Ut){V?(b(i.POLYGON_OFFSET_FILL),(K!==yt||j!==Ut)&&(K=yt,j=Ut,a.getReversed()&&(yt=-yt,Ut=-Ut),i.polygonOffset(yt,Ut))):N(i.POLYGON_OFFSET_FILL)}function ct(V){V?b(i.SCISSOR_TEST):N(i.SCISSOR_TEST)}function rt(V){V===void 0&&(V=i.TEXTURE0+st-1),pt!==V&&(i.activeTexture(V),pt=V)}function O(V,yt,Ut){Ut===void 0&&(pt===null?Ut=i.TEXTURE0+st-1:Ut=pt);let kt=Ct[Ut];kt===void 0&&(kt={type:void 0,texture:void 0},Ct[Ut]=kt),(kt.type!==V||kt.texture!==yt)&&(pt!==Ut&&(i.activeTexture(Ut),pt=Ut),i.bindTexture(V,yt||A[V]),kt.type=V,kt.texture=yt)}function Wt(){let V=Ct[pt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function At(){try{i.texSubImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function wt(){try{i.texSubImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function Bt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function F(){try{i.texStorage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function T(){try{i.texStorage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function ot(){try{i.texImage2D(...arguments)}catch(V){Me("WebGLState:",V)}}function Nt(){try{i.texImage3D(...arguments)}catch(V){Me("WebGLState:",V)}}function St(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function Xt(V,yt){u[V]!==yt&&(i.pixelStorei(V,yt),u[V]=yt)}function Kt(V){C.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),C.copy(V))}function Mt(V){L.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),L.copy(V))}function bt(V,yt){let Ut=c.get(yt);Ut===void 0&&(Ut=new WeakMap,c.set(yt,Ut));let kt=Ut.get(V);kt===void 0&&(kt=i.getUniformBlockIndex(yt,V.name),i.uniformBlockBinding(yt,kt,kt),Ut.set(V,kt))}function qt(V,yt,Ut){let G=c.get(yt).get(V);l[G]!==Ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,G,Ut),l[G]=Ut)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},pt=null,Ct={},p={},l={},f=new WeakMap,x=[],M=null,d=!1,m=null,v=null,I=null,S=null,P=null,w=null,g=null,y=new se(0,0,0),D=0,_=!1,z=null,W=null,H=null,K=null,j=null,C.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:b,disable:N,bindFramebuffer:Z,getBoundFramebuffer:et,drawBuffers:it,useProgram:Dt,setBlending:U,setMaterial:J,setFlipSided:k,setCullFace:$,setLineWidth:nt,setPolygonOffset:gt,setScissorTest:ct,activeTexture:rt,bindTexture:O,unbindTexture:Wt,compressedTexImage2D:Ot,compressedTexImage3D:xt,texImage2D:ot,texImage3D:Nt,pixelStorei:Xt,getParameter:St,updateUBOMapping:bt,uniformBlockBinding:qt,texStorage2D:F,texStorage3D:T,texSubImage2D:At,texSubImage3D:wt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ht,scissor:Kt,viewport:Mt,reset:re}}function WM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set,p,f=new WeakMap,x=new Set,M=new FinalizationRegistry(F=>x.delete(F)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,T){return d?new OffscreenCanvas(F,T):ka("canvas")}function v(F,T,ot){let Nt=1,St=Ht(F);if((St.width>ot||St.height>ot)&&(Nt=ot/Math.max(St.width,St.height)),Nt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Xt=Math.floor(Nt*St.width),Kt=Math.floor(Nt*St.height);p===void 0&&(p=m(Xt,Kt));let Mt=T?m(Xt,Kt):p;return Mt.width=Xt,Mt.height=Kt,Mt.getContext("2d").drawImage(F,0,0,Xt,Kt),xe("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Xt+"x"+Kt+")."),Mt}else return"data"in F&&xe("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),F;return F}function I(F){return F.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){i.generateMipmap(F)}function P(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(F,T,ot,Nt,St,Xt=!1){if(F!==null){if(i[F]!==void 0)return i[F];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Kt;Nt&&(Kt=t.get("EXT_texture_norm16"),Kt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Mt=T;if(T===i.RED&&(ot===i.FLOAT&&(Mt=i.R32F),ot===i.HALF_FLOAT&&(Mt=i.R16F),ot===i.UNSIGNED_BYTE&&(Mt=i.R8),ot===i.UNSIGNED_SHORT&&Kt&&(Mt=Kt.R16_EXT),ot===i.SHORT&&Kt&&(Mt=Kt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Mt=i.R8UI),ot===i.UNSIGNED_SHORT&&(Mt=i.R16UI),ot===i.UNSIGNED_INT&&(Mt=i.R32UI),ot===i.BYTE&&(Mt=i.R8I),ot===i.SHORT&&(Mt=i.R16I),ot===i.INT&&(Mt=i.R32I)),T===i.RG&&(ot===i.FLOAT&&(Mt=i.RG32F),ot===i.HALF_FLOAT&&(Mt=i.RG16F),ot===i.UNSIGNED_BYTE&&(Mt=i.RG8),ot===i.UNSIGNED_SHORT&&Kt&&(Mt=Kt.RG16_EXT),ot===i.SHORT&&Kt&&(Mt=Kt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Mt=i.RG8UI),ot===i.UNSIGNED_SHORT&&(Mt=i.RG16UI),ot===i.UNSIGNED_INT&&(Mt=i.RG32UI),ot===i.BYTE&&(Mt=i.RG8I),ot===i.SHORT&&(Mt=i.RG16I),ot===i.INT&&(Mt=i.RG32I)),T===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Mt=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(Mt=i.RGB16UI),ot===i.UNSIGNED_INT&&(Mt=i.RGB32UI),ot===i.BYTE&&(Mt=i.RGB8I),ot===i.SHORT&&(Mt=i.RGB16I),ot===i.INT&&(Mt=i.RGB32I)),T===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(Mt=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(Mt=i.RGBA16UI),ot===i.UNSIGNED_INT&&(Mt=i.RGBA32UI),ot===i.BYTE&&(Mt=i.RGBA8I),ot===i.SHORT&&(Mt=i.RGBA16I),ot===i.INT&&(Mt=i.RGBA32I)),T===i.RGB&&(ot===i.UNSIGNED_SHORT&&Kt&&(Mt=Kt.RGB16_EXT),ot===i.SHORT&&Kt&&(Mt=Kt.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(Mt=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(Mt=i.R11F_G11F_B10F)),T===i.RGBA){let bt=Xt?Ha:Ne.getTransfer(St);ot===i.FLOAT&&(Mt=i.RGBA32F),ot===i.HALF_FLOAT&&(Mt=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(Mt=bt===Je?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Kt&&(Mt=Kt.RGBA16_EXT),ot===i.SHORT&&Kt&&(Mt=Kt.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(Mt=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(Mt=i.RGB5_A1)}return(Mt===i.R16F||Mt===i.R32F||Mt===i.RG16F||Mt===i.RG32F||Mt===i.RGBA16F||Mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Mt}function g(F,T){let ot;return F?T===null||T===qi||T===vr?ot=i.DEPTH24_STENCIL8:T===ai?ot=i.DEPTH32F_STENCIL8:T===ha&&(ot=i.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===qi||T===vr?ot=i.DEPTH_COMPONENT24:T===ai?ot=i.DEPTH_COMPONENT32F:T===ha&&(ot=i.DEPTH_COMPONENT16),ot}function y(F,T){return I(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==$n?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function D(F){let T=new WeakRef(F);n.get(F).__ref=T,x.add(T),M.register(F,T,T)}function _(F){let T=n.get(F).__ref;T!==void 0&&(x.delete(T),M.unregister(T))}function z(F){H(F.target)}function W(F){K(F.target)}function H(F){F.removeEventListener("dispose",z),_(F),st(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function K(F){F.removeEventListener("dispose",W),_(F),ht(F)}function j(){for(let F of x){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?K(T):H(T))}x.clear(),u.clear()}function st(F){let T=n.get(F);if(T.__webglInit===void 0)return;let ot=F.source,Nt=f.get(ot);if(Nt){let St=Nt[T.__cacheKey];St.usedTimes--,St.usedTimes===0&&tt(F),Object.keys(Nt).length===0&&f.delete(ot)}n.remove(F)}function tt(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let ot=F.source,Nt=f.get(ot);delete Nt[T.__cacheKey],a.memory.textures--}function ht(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let ot=F.depthTexture;if(ot&&ot.renderTarget===F&&H(ot),F.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(T.__webglFramebuffer[St]))for(let Xt=0;Xt<T.__webglFramebuffer[St].length;Xt++)i.deleteFramebuffer(T.__webglFramebuffer[St][Xt]);else i.deleteFramebuffer(T.__webglFramebuffer[St]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[St])}else{if(Array.isArray(T.__webglFramebuffer))for(let St=0;St<T.__webglFramebuffer.length;St++)i.deleteFramebuffer(T.__webglFramebuffer[St]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let St=0;St<T.__webglColorRenderbuffer.length;St++)T.__webglColorRenderbuffer[St]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[St]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Nt=F.textures;for(let St=0,Xt=Nt.length;St<Xt;St++){let Kt=n.get(Nt[St]);Kt.__webglTexture&&(i.deleteTexture(Kt.__webglTexture),a.memory.textures--),n.remove(Nt[St])}n.remove(F)}let at=0;function pt(){at=0}function Ct(){return at}function _t(F){at=F}function It(){let F=at;return F>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,F}function C(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function L(F,T){let ot=n.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ot.__version!==F.version){let Nt=F.image;if(Nt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Nt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{U(ot,F,T);return}}else F.isExternalTexture&&(ot.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+T)}function E(F,T){let ot=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){U(ot,F,T);return}else F.isExternalTexture&&(ot.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+T)}function A(F,T){let ot=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ot.__version!==F.version){U(ot,F,T);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+T)}function b(F,T){let ot=n.get(F);if(F.version>0&&ot.__version!==F.version){J(ot,F,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+T)}let N={[Mi]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},Z={[hn]:i.NEAREST,[pc]:i.NEAREST_MIPMAP_NEAREST,[Xu]:i.NEAREST_MIPMAP_LINEAR,[$n]:i.LINEAR,[Hp]:i.LINEAR_MIPMAP_NEAREST,[yr]:i.LINEAR_MIPMAP_LINEAR},et={[Wp]:i.NEVER,[tf]:i.ALWAYS,[Xp]:i.LESS,[Zu]:i.LEQUAL,[qp]:i.EQUAL,[$u]:i.GEQUAL,[Yp]:i.GREATER,[Kp]:i.NOTEQUAL};function it(F,T){let ot=T.magFilter,Nt=T.minFilter;if(T.type===ai&&T.format!==es&&T.format!==as&&t.has("OES_texture_float_linear")===!1&&((ot!==hn||Nt!==hn&&Nt!==pc)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=hn,Nt=Nt!==hn&&Nt!==$n&&T.mipmaps.length>0?pc:hn),i.texParameteri(F,i.TEXTURE_WRAP_S,N[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,N[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,N[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Z[ot]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Z[Nt]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,et[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Xu&&T.minFilter!==yr||T.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(F,T){let ot=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",z),D(T));let Nt=T.source,St=f.get(Nt);St===void 0&&(St={},f.set(Nt,St));let Xt=C(T);if(Xt!==F.__cacheKey){St[Xt]===void 0&&(St[Xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),St[Xt].usedTimes++;let Kt=St[F.__cacheKey];Kt!==void 0&&(St[F.__cacheKey].usedTimes--,Kt.usedTimes===0&&tt(T)),F.__cacheKey=Xt,F.__webglTexture=St[Xt].texture}return ot}function ft(F,T,ot){return Math.floor(Math.floor(F/ot)/T)}function Et(F,T,ot,Nt){let Xt=F.updateRanges;if(Xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,ot,Nt,T.data);else{Xt.sort((re,V)=>re.start-V.start);let Kt=0;for(let re=1;re<Xt.length;re++){let V=Xt[Kt],yt=Xt[re],Ut=V.start+V.count,kt=ft(yt.start,T.width,4),G=ft(V.start,T.width,4);yt.start<=Ut+1&&kt===G&&ft(yt.start+yt.count-1,T.width,4)===kt?V.count=Math.max(V.count,yt.start+yt.count-V.start):(++Kt,Xt[Kt]=yt)}Xt.length=Kt+1;let Mt=e.getParameter(i.UNPACK_ROW_LENGTH),bt=e.getParameter(i.UNPACK_SKIP_PIXELS),qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let re=0,V=Xt.length;re<V;re++){let yt=Xt[re],Ut=Math.floor(yt.start/4),kt=Math.ceil(yt.count/4),G=Ut%T.width,q=Math.floor(Ut/T.width),dt=kt,Y=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,q),e.texSubImage2D(i.TEXTURE_2D,0,G,q,dt,Y,ot,Nt,T.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Mt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt)}}function U(F,T,ot){let Nt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Nt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Nt=i.TEXTURE_3D);let St=Dt(F,T),Xt=T.source;e.bindTexture(Nt,F.__webglTexture,i.TEXTURE0+ot);let Kt=n.get(Xt);if(Xt.version!==Kt.__version||St===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Y=Ne.getPrimaries(Ne.workingColorSpace),vt=T.colorSpace===di?null:Ne.getPrimaries(T.colorSpace),Tt=T.colorSpace===di||Y===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let bt=v(T.image,!1,s.maxTextureSize);bt=Bt(T,bt);let qt=r.convert(T.format,T.colorSpace),re=r.convert(T.type),V=w(T.internalFormat,qt,re,T.normalized,T.colorSpace,T.isVideoTexture);it(Nt,T);let yt,Ut=T.mipmaps,kt=T.isVideoTexture!==!0,G=Kt.__version===void 0||St===!0,q=Xt.dataReady,dt=y(T,bt);if(T.isDepthTexture)V=g(T.format===as,T.type),G&&(kt?e.texStorage2D(i.TEXTURE_2D,1,V,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,V,bt.width,bt.height,0,qt,re,null));else if(T.isDataTexture)if(Ut.length>0){kt&&G&&e.texStorage2D(i.TEXTURE_2D,dt,V,Ut[0].width,Ut[0].height);for(let Y=0,vt=Ut.length;Y<vt;Y++)yt=Ut[Y],kt?q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,qt,re,yt.data):e.texImage2D(i.TEXTURE_2D,Y,V,yt.width,yt.height,0,qt,re,yt.data);T.generateMipmaps=!1}else kt?(G&&e.texStorage2D(i.TEXTURE_2D,dt,V,bt.width,bt.height),q&&Et(T,bt,qt,re)):e.texImage2D(i.TEXTURE_2D,0,V,bt.width,bt.height,0,qt,re,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){kt&&G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,V,Ut[0].width,Ut[0].height,bt.depth);for(let Y=0,vt=Ut.length;Y<vt;Y++)if(yt=Ut[Y],T.format!==bi)if(qt!==null)if(kt){if(q)if(T.layerUpdates.size>0){let Tt=cf(yt.width,yt.height,T.format,T.type);for(let Lt of T.layerUpdates){let ie=yt.data.subarray(Lt*Tt/yt.data.BYTES_PER_ELEMENT,(Lt+1)*Tt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,Lt,yt.width,yt.height,1,qt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,bt.depth,qt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,V,yt.width,yt.height,bt.depth,0,yt.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,bt.depth,qt,re,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,V,yt.width,yt.height,bt.depth,0,qt,re,yt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{kt&&G&&e.texStorage2D(i.TEXTURE_2D,dt,V,Ut[0].width,Ut[0].height);for(let Y=0,vt=Ut.length;Y<vt;Y++)yt=Ut[Y],T.format!==bi?qt!==null?kt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,qt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,V,yt.width,yt.height,0,yt.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,qt,re,yt.data):e.texImage2D(i.TEXTURE_2D,Y,V,yt.width,yt.height,0,qt,re,yt.data)}else if(T.isDataArrayTexture)if(kt){if(G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,V,bt.width,bt.height,bt.depth),q)if(T.layerUpdates.size>0){let Y=cf(bt.width,bt.height,T.format,T.type);for(let vt of T.layerUpdates){let Tt=bt.data.subarray(vt*Y/bt.data.BYTES_PER_ELEMENT,(vt+1)*Y/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,bt.width,bt.height,1,qt,re,Tt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,qt,re,bt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,bt.width,bt.height,bt.depth,0,qt,re,bt.data);else if(T.isData3DTexture)kt?(G&&e.texStorage3D(i.TEXTURE_3D,dt,V,bt.width,bt.height,bt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,qt,re,bt.data)):e.texImage3D(i.TEXTURE_3D,0,V,bt.width,bt.height,bt.depth,0,qt,re,bt.data);else if(T.isFramebufferTexture){if(G)if(kt)e.texStorage2D(i.TEXTURE_2D,dt,V,bt.width,bt.height);else{let Y=bt.width,vt=bt.height;for(let Tt=0;Tt<dt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,V,Y,vt,0,qt,re,null),Y>>=1,vt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Y=i.canvas;if(Y.getAttribute("content")!=="drawable"&&Y.setAttribute("content","drawable"),bt.hasAttribute("drawable")||bt.setAttribute("drawable",""),bt.parentNode!==Y){Y.appendChild(bt),u.add(T),Y.onpaint=ie=>{let te=ie.changedElements;for(let fe of u)te.includes(fe.image)&&(fe.needsUpdate=!0)},Y.requestPaint();return}let vt;try{vt=Y.getElementImageDefaultSize(bt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;Y.requestPaint();return}let Tt=Math.ceil(vt.width),Lt=Math.ceil(vt.height);if(Tt===0||Lt===0)return;(G||F.__width!==Tt||F.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Tt,F.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,bt,{width:Tt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(kt&&G){let Y=Ht(Ut[0]);e.texStorage2D(i.TEXTURE_2D,dt,V,Y.width,Y.height)}for(let Y=0,vt=Ut.length;Y<vt;Y++)yt=Ut[Y],kt?q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,qt,re,yt):e.texImage2D(i.TEXTURE_2D,Y,V,qt,re,yt);T.generateMipmaps=!1}else if(kt){if(G){let Y=Ht(bt);e.texStorage2D(i.TEXTURE_2D,dt,V,Y.width,Y.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,re,bt)}else e.texImage2D(i.TEXTURE_2D,0,V,qt,re,bt);I(T)&&T.mipmapsAutoUpdate===!0&&S(Nt),Kt.__version=Xt.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function J(F,T,ot){if(T.image.length!==6)return;let Nt=Dt(F,T),St=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ot);let Xt=n.get(St);if(St.version!==Xt.__version||Nt===!0){e.activeTexture(i.TEXTURE0+ot);let Kt=Ne.getPrimaries(Ne.workingColorSpace),Mt=T.colorSpace===di?null:Ne.getPrimaries(T.colorSpace),bt=T.colorSpace===di||Kt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,V=[];for(let Lt=0;Lt<6;Lt++)!qt&&!re?V[Lt]=v(T.image[Lt],!0,s.maxCubemapSize):V[Lt]=re?T.image[Lt].image:T.image[Lt],V[Lt]=Bt(T,V[Lt]);let yt=V[0],Ut=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),G=w(T.internalFormat,Ut,kt,T.normalized,T.colorSpace),q=T.isVideoTexture!==!0,dt=Xt.__version===void 0||Nt===!0,Y=St.dataReady,vt=y(T,yt);it(i.TEXTURE_CUBE_MAP,T);let Tt;if(T.isDepthTexture){if(G=g(T.format===as,T.type),dt)if(q)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,G,yt.width,yt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,G,yt.width,yt.height,0,Ut,kt,null)}else if(qt){q&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,G,yt.width,yt.height);for(let Lt=0;Lt<6;Lt++){Tt=V[Lt].mipmaps;for(let ie=0;ie<Tt.length;ie++){let te=Tt[ie];T.format!==bi?Ut!==null?q?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie,0,0,te.width,te.height,Ut,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie,G,te.width,te.height,0,te.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie,0,0,te.width,te.height,Ut,kt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie,G,te.width,te.height,0,Ut,kt,te.data)}}}else{if(Tt=T.mipmaps,q&&dt){Tt.length>0&&vt++;let Lt=Ht(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,G,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(re){q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,V[Lt].width,V[Lt].height,Ut,kt,V[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,G,V[Lt].width,V[Lt].height,0,Ut,kt,V[Lt].data);for(let ie=0;ie<Tt.length;ie++){let fe=Tt[ie].image[Lt].image;q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie+1,0,0,fe.width,fe.height,Ut,kt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie+1,G,fe.width,fe.height,0,Ut,kt,fe.data)}}else{q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Ut,kt,V[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,G,Ut,kt,V[Lt]);for(let ie=0;ie<Tt.length;ie++){let te=Tt[ie];q?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie+1,0,0,Ut,kt,te.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,ie+1,G,Ut,kt,te.image[Lt])}}}I(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Xt.__version=St.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function k(F,T,ot,Nt,St,Xt){let Kt=r.convert(ot.format,ot.colorSpace),Mt=r.convert(ot.type),bt=w(ot.internalFormat,Kt,Mt,ot.normalized,ot.colorSpace),qt=n.get(T),re=n.get(ot);if(re.__renderTarget=T,!qt.__hasExternalTextures){let V=Math.max(1,T.width>>Xt),yt=Math.max(1,T.height>>Xt);St===i.TEXTURE_3D||St===i.TEXTURE_2D_ARRAY?e.texImage3D(St,Xt,bt,V,yt,T.depth,0,Kt,Mt,null):e.texImage2D(St,Xt,bt,V,yt,0,Kt,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),At(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,St,re.__webglTexture,0,xt(T)):(St===i.TEXTURE_2D||St>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Nt,St,re.__webglTexture,Xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(F,T,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let Nt=T.depthTexture,St=Nt&&Nt.isDepthTexture?Nt.type:null,Xt=g(T.stencilBuffer,St),Kt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(T),Xt,T.width,T.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(T),Xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Kt,i.RENDERBUFFER,F)}else{let Nt=T.textures;for(let St=0;St<Nt.length;St++){let Xt=Nt[St],Kt=r.convert(Xt.format,Xt.colorSpace),Mt=r.convert(Xt.type),bt=w(Xt.internalFormat,Kt,Mt,Xt.normalized,Xt.colorSpace);At(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(T),bt,T.width,T.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(T),bt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,bt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(F,T,ot){let Nt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=n.get(T.depthTexture);St.__renderTarget=T;let Xt=Nt?T.depthTexture.image[0]:T.depthTexture.image;(!St.__webglTexture||Xt.width!==T.width||Xt.height!==T.height)&&(Xt.width=T.width,Xt.height=T.height,T.depthTexture.needsUpdate=!0),Nt?b(T.depthTexture,0):L(T.depthTexture,0);let Kt=St.__webglTexture,Mt=xt(T),bt=Nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,qt=T.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===es)At(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,bt,Kt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,bt,Kt,0);else if(T.depthTexture.format===as)At(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,qt,bt,Kt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,qt,bt,Kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(F){let T=n.get(F),ot=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let Nt=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Nt){let St=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Nt.removeEventListener("dispose",St)};Nt.addEventListener("dispose",St),T.__depthDisposeCallback=St}T.__boundDepthTexture=Nt}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(ot)for(let Nt=0;Nt<6;Nt++)nt(T.__webglFramebuffer[Nt],F,Nt);else F.texture.mipmaps.length>0?nt(T.__webglFramebuffer[0],F,0):nt(T.__webglFramebuffer,F,0);else if(ot){T.__webglDepthbuffer=[];for(let Nt=0;Nt<6;Nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Nt]),T.__webglDepthbuffer[Nt]===void 0)T.__webglDepthbuffer[Nt]=i.createRenderbuffer(),$(T.__webglDepthbuffer[Nt],F,!1);else{let St=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=T.__webglDepthbuffer[Nt];i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Xt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),$(T.__webglDepthbuffer,F,!1);else{let St=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(F,T,ot){let Nt=n.get(F);T!==void 0&&k(Nt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&gt(F)}function rt(F){let T=F.texture,ot=n.get(F),Nt=n.get(T);F.addEventListener("dispose",W),D(F);let St=F.textures,Xt=F.isWebGLCubeRenderTarget===!0,Kt=St.length>1;if(Kt||(Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture()),Nt.__version=T.version,a.memory.textures++),Xt){ot.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(T.mipmaps.length>0){ot.__webglFramebuffer[Mt]=[];for(let bt=0;bt<T.mipmaps.length;bt++)ot.__webglFramebuffer[Mt][bt]=i.createFramebuffer()}else ot.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)ot.__webglFramebuffer[Mt]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Kt)for(let Mt=0,bt=St.length;Mt<bt;Mt++){let qt=n.get(St[Mt]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&At(F)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Mt=0;Mt<St.length;Mt++){let bt=St[Mt];ot.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[Mt]);let qt=r.convert(bt.format,bt.colorSpace),re=r.convert(bt.type),V=w(bt.internalFormat,qt,re,bt.normalized,bt.colorSpace,F.isXRRenderTarget===!0),yt=xt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,V,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),$(ot.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xt){e.bindTexture(i.TEXTURE_CUBE_MAP,Nt.__webglTexture),it(i.TEXTURE_CUBE_MAP,T);for(let Mt=0;Mt<6;Mt++)if(T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)k(ot.__webglFramebuffer[Mt][bt],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,bt);else k(ot.__webglFramebuffer[Mt],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);I(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Kt){for(let Mt=0,bt=St.length;Mt<bt;Mt++){let qt=St[Mt],re=n.get(qt),V=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,re.__webglTexture),it(V,qt),k(ot.__webglFramebuffer,F,qt,i.COLOR_ATTACHMENT0+Mt,V,0),I(qt)&&S(V)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Mt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,Nt.__webglTexture),it(Mt,T),T.mipmaps.length>0)for(let bt=0;bt<T.mipmaps.length;bt++)k(ot.__webglFramebuffer[bt],F,T,i.COLOR_ATTACHMENT0,Mt,bt);else k(ot.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,Mt,0);I(T)?S(Mt):T.mipmaps.length>0&&i.texParameteri(Mt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&gt(F)}function O(F){let T=F.textures;for(let ot=0,Nt=T.length;ot<Nt;ot++){let St=T[ot];if(I(St)&&St.mipmapsAutoUpdate===!0){let Xt=P(F),Kt=n.get(St).__webglTexture;e.bindTexture(Xt,Kt),S(Xt),e.unbindTexture()}}}let Wt=[];function Ot(F){if(F.samples>0){if(At(F)===!1){let T=F.textures,ot=F.width,Nt=F.height,St=i.COLOR_BUFFER_BIT,Xt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Kt=n.get(F),Mt=T.length>1;if(Mt)for(let qt=0;qt<T.length;qt++)e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let qt=0;qt<T.length;qt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(St|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(St|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[qt]);let re=n.get(T[qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,ot,Nt,0,0,ot,Nt,St,i.NEAREST),l===!0&&(Wt.length=0,Wt.push(i.COLOR_ATTACHMENT0+qt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Wt.push(Xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let qt=0;qt<T.length;qt++){e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.RENDERBUFFER,Kt.__webglColorRenderbuffer[qt]);let re=n.get(T[qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+qt,i.TEXTURE_2D,re,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Kt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xt(F){return Math.min(s.maxSamples,F.samples)}function At(F){let T=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(F){let T=a.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function Bt(F,T){let ot=F.colorSpace,Nt=F.format,St=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ot!==za&&ot!==di&&(Ne.getTransfer(ot)===Je?(Nt!==bi||St!==ri)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",ot)),T}function Ht(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=pt,this.getTextureUnits=Ct,this.setTextureUnits=_t,this.setTexture2D=L,this.setTexture2DArray=E,this.setTexture3D=A,this.setTextureCube=b,this.rebindTextures=ct,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=At,this.dispose=j}function XM(i,t){function e(n,s=di){let r,a=Ne.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===ai)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ju)return i.RGB;if(n===bi)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===vc)return i.RED_INTEGER;if(n===qs)return i.RG;if(n===Mc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===bo||n===Eo||n===wo||n===To)if(a===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===bc||n===Ec||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ao||n===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ac)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return r.COMPRESSED_R11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===kc||n===Gc||n===Vc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Qc||n===Ro||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function JM(i,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,af(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,v,I,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),u(d,m)):m.isMeshPhongMaterial?(r(d,m),h(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),p(d,m),m.isMeshPhysicalMaterial&&f(d,m,S)):m.isMeshMatcapMaterial?(r(d,m),x(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),M(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,v,I):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Tn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Tn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let v=t.get(m),I=v.envMap,S=v.envMapRotation;I&&(d.envMap.value=I,d.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(S)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(zm),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,v,I){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*v,d.scale.value=I*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function u(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function p(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function f(d,m,v){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,m){m.matcap&&(d.matcap.value=m.matcap)}function M(d,m){let v=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function QM(i,t,e,n){let s={},r={};function a(v,I){let S=I.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,I){let S=s[v.id];S===void 0&&(x(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",d));let P=I.program;n.updateUBOMapping(v,P);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let I=i.createBuffer(),S=v.__size,P=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(v){let I=s[v.id],S=v.uniforms,P=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let w=0,g=S.length;w<g;w++){let y=S[w];if(Array.isArray(y))for(let D=0,_=y.length;D<_;D++)h(y[D],w,D,P);else h(y,w,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,I,S,P){if(p(v,I,S,P)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let D=0;D<g.length;D++){let _=g[D],z=M(_,!0);u(_,v.__data,y),y+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,I,S){typeof v=="number"||typeof v=="boolean"?I[S]=v:v.isMatrix3?(I[S]=v.elements[0],I[S+1]=v.elements[1],I[S+2]=v.elements[2],I[S+3]=0,I[S+4]=v.elements[3],I[S+5]=v.elements[4],I[S+6]=v.elements[5],I[S+7]=0,I[S+8]=v.elements[6],I[S+9]=v.elements[7],I[S+10]=v.elements[8],I[S+11]=0):ArrayBuffer.isView(v)?I.set(v.subarray(0,I.length-S),S):v.toArray(I,S)}function p(v,I,S,P){let w=v.value,g=I+"_"+S;if(Array.isArray(w)){P[g]===void 0&&(P[g]=[]);let y=P[g],D=!1;for(let _=0;_<w.length;_++)f(w[_],y,_)===!0&&(D=!0);return D}return f(w,P,g)}function f(v,I,S){if(I[S]===void 0)return typeof v=="number"||typeof v=="boolean"?I[S]=v:ArrayBuffer.isView(v)?I[S]=v.slice():I[S]=v.clone(),!0;{let P=I[S];if(typeof v=="number"||typeof v=="boolean"){if(P!==v)return I[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(P.equals(v)===!1)return P.copy(v),!0}}return!1}function x(v){let I=v.uniforms,S=0,P=16;for(let g=0,y=I.length;g<y;g++){let D=Array.isArray(I[g])?I[g]:[I[g]];for(let _=0,z=D.length;_<z;_++){let W=D[_],H=Array.isArray(W.value)?W.value:[W.value],K=Array.isArray(I[g])||Array.isArray(W.value),j=S;for(let tt=0,ht=H.length;tt<ht;tt++){let at=H[tt],pt=M(at,K),Ct=S%P,_t=Ct%pt.boundary,It=Ct+_t;S+=_t,It!==0&&P-It<pt.storage&&(S+=P-It),tt===0&&(j=S),S+=pt.storage}let st=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new st((S-j)/Float32Array.BYTES_PER_ELEMENT),W.__offset=j}}let w=S%P;return w>0&&(S+=P-w),v.__size=S,v.__cache={},this}function M(v,I){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",v),I===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(v){let I=v.target;I.removeEventListener("dispose",d),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function ZM(){return os===null&&(os=new na(jM,16,16,qs,fi),os.name="DFG_LUT",os.minFilter=$n,os.magFilter=$n,os.wrapS=xi,os.wrapT=xi,os.generateMipmaps=!1,os.needsUpdate=!0),os}var fx,dx,px,mx,gx,xx,yx,vx,Mx,_x,Sx,bx,Ex,wx,Tx,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,Hx,kx,Gx,Vx,Wx,Xx,qx,Yx,Kx,Jx,Qx,jx,Zx,$x,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,fy,dy,py,my,gy,xy,yy,vy,My,_y,Sy,by,Ey,wy,Ty,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Uy,Fy,Oy,By,zy,Hy,ky,Gy,Vy,Wy,Xy,qy,Yy,Ky,Jy,Qy,jy,Zy,$y,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,vv,Mv,_v,Sv,bv,Ev,wv,Tv,Av,Rv,Cv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,zv,Hv,kv,Gv,Vv,Wv,Ce,Lo,ih,Xv,hm,qv,yf,Zt,ls,eh,Kv,Pm,um,t1,e1,Im,Lm,n1,i1,s1,fa,m1,Dm,Nm,Um,Fm,Om,Bm,fm,dm,pm,mm,gm,vf,Mf,_f,gf,ua,sM,rM,vm,cM,nh,mM,xM,vM,_M,bM,TM,bf,Ef,NM,BM,zM,HM,kM,Rm,Po,xf,qM,YM,wf,Tf,KM,zm,jM,os,rh,cs=jn(()=>{mf();mf();fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ex=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Tx=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ux=`#define PI 3.141592653589793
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
} // validated`,Fx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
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
}`,$x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ny=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iy=`#ifdef USE_ANISOTROPY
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
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,cy=`uniform sampler2D dfgLUT;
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
}`,hy=`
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
#endif`,uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,My=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_y=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,by=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ny=`#ifdef USE_NORMALMAP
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
#endif`,Uy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ky=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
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
#endif`,$y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`uniform float backgroundBlurriness;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define LAMBERT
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,Ov=`#define TOON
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
}`,Bv=`#define TOON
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
}`,zv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Gv=`uniform vec3 color;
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
}`,Vv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:fx,alphahash_pars_fragment:dx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:vx,batching_pars_vertex:Mx,batching_vertex:_x,begin_vertex:Sx,beginnormal_vertex:bx,bsdfs:Ex,iridescence_fragment:wx,bumpmap_pars_fragment:Tx,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Cx,clipping_planes_vertex:Px,color_fragment:Ix,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Nx,common:Ux,defaultnormal_vertex:Fx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:zx,emissivemap_pars_fragment:Hx,colorspace_fragment:kx,colorspace_pars_fragment:Gx,envmap_fragment:Vx,envmap_common_pars_fragment:Wx,envmap_pars_fragment:Xx,envmap_pars_vertex:qx,envmap_physical_pars_fragment:iy,envmap_vertex:Yx,fog_vertex:Kx,fog_pars_vertex:Jx,fog_fragment:Qx,fog_pars_fragment:jx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:$x,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ey,lights_pars_begin:ny,lights_toon_fragment:sy,lights_toon_pars_fragment:ry,lights_phong_fragment:ay,lights_phong_pars_fragment:oy,lights_physical_fragment:ly,lights_physical_pars_fragment:cy,lights_fragment_begin:hy,lights_fragment_maps:uy,lights_fragment_end:fy,lightprobes_pars_fragment:dy,logdepthbuf_fragment:py,logdepthbuf_pars_fragment:my,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:xy,map_fragment:yy,map_pars_fragment:vy,map_particle_fragment:My,map_particle_pars_fragment:_y,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:by,morphinstance_vertex:Ey,morphcolor_vertex:wy,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ry,normal_fragment_begin:Cy,normal_fragment_maps:Py,normal_pars_fragment:Iy,normal_pars_vertex:Ly,normal_vertex:Dy,normalmap_pars_fragment:Ny,clearcoat_normal_fragment_begin:Uy,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:By,opaque_fragment:zy,packing:Hy,premultiplied_alpha_fragment:ky,project_vertex:Gy,dithering_fragment:Vy,dithering_pars_fragment:Wy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Jy,shadowmask_pars_fragment:Qy,skinbase_vertex:jy,skinning_pars_vertex:Zy,skinning_vertex:$y,skinnormal_vertex:tv,specularmap_fragment:ev,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:av,uv_pars_fragment:ov,uv_pars_vertex:lv,uv_vertex:cv,worldpos_vertex:hv,background_vert:uv,background_frag:fv,backgroundCube_vert:dv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:xv,depth_frag:yv,distance_vert:vv,distance_frag:Mv,equirect_vert:_v,equirect_frag:Sv,linedashed_vert:bv,linedashed_frag:Ev,meshbasic_vert:wv,meshbasic_frag:Tv,meshlambert_vert:Av,meshlambert_frag:Rv,meshmatcap_vert:Cv,meshmatcap_frag:Pv,meshnormal_vert:Iv,meshnormal_frag:Lv,meshphong_vert:Dv,meshphong_frag:Nv,meshphysical_vert:Uv,meshphysical_frag:Fv,meshtoon_vert:Ov,meshtoon_frag:Bv,points_vert:zv,points_frag:Hv,shadow_vert:kv,shadow_frag:Gv,sprite_vert:Vv,sprite_frag:Wv},Lo=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:gr});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===yr&&(e.minFilter=$n),new oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ih=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new oa(1,10,null),this._boxMesh=new Qt(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ws||t.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Xv=256,hm=256,qv=512,yf=class{constructor(t){this._cubeMapGenerator=new ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zc(6/r),16),Xv),o=Math.min(2*a,hm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sh(a,!1,!1),n.texture.minFilter=$n);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yv());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ws||t.mapping===Xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zc(s),hm),qv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Zt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ls={basic:{uniforms:Kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Kn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Kn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Kn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new se(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Kn([Zt.points,Zt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Kn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Kn([Zt.common,Zt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Kn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Kn([Zt.sprite,Zt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Kn([Zt.common,Zt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Kn([Zt.lights,Zt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};ls.physical={uniforms:Kn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};eh={r:0,b:0,g:0},Kv=new _e,Pm=new be;Pm.set(-1,0,0,0,1,0,0,0,1);um=256,t1=3,e1=20,Im=256,Lm=16,n1=3,i1=new X,s1=new se,fa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(s1));let d=new oa(n,s,h);return d.position.copy(o),d.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=x,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(um,Zc(t))}_fromTexture(t,e){t.mapping===ws||t.mapping===Xs?this._setSize(t.image.length===0?um:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sh(t,!1,!1),n=Math.log2(t)-t1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r1(),this._integrationMaterial=a1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Im*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};m1={[Bu]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[Gu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};Dm=new ti,Nm=new Es(1,1),Um=new ja(1),Fm=new Va,Om=new Wl,Bm=new Qa,fm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=F1(e.type)}},Mf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nM(e.type)}},_f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gf=/(\w+)(\])?(\[|\.)?/g;ua=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);iM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};sM=37297,rM=0;vm=new be;cM={[Bu]:"Linear",[zu]:"Reinhard",[Hu]:"Cineon",[Mo]:"ACESFilmic",[Gu]:"AgX",[Vu]:"Neutral",[ku]:"Custom"};nh=new X;mM=/^[ \t]*#include +<([\w\d./]+)>/gm;xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;vM={[mr]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};_M={[Xs]:"ENVMAP_MODE_REFRACTION"};bM={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};TM=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ef(t),e.set(t,n)),n}},Ef=class{constructor(t){this.id=TM++,this.code=t,this.usedTimes=0}};NM=0;BM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`,HM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],kM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Rm=new _e,Po=new X,xf=new X;qM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:qM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,x=null,M=typeof XRWebGLBinding<"u",d=new wf,m={},v=e.getContextAttributes(),I=null,S=null,P=[],w=[],g=new zt,y=null,D=null,_=new kn;_.viewport=new Be;let z=new kn;z.viewport=new Be;let W=[_,z],H=new uc,K=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let L=P[C];return L===void 0&&(L=new ta,P[C]=L),L.getTargetRaySpace()},this.getControllerGrip=function(C){let L=P[C];return L===void 0&&(L=new ta,P[C]=L),L.getGripSpace()},this.getHand=function(C){let L=P[C];return L===void 0&&(L=new ta,P[C]=L),L.getHandSpace()};function st(C){let L=w.indexOf(C.inputSource);if(L===-1)return;let E=P[L];E!==void 0&&(E.update(C.inputSource,C.frame,c||a),E.dispatchEvent({type:C.type,data:C.inputSource}))}function tt(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ht);for(let C=0;C<P.length;C++){let L=w[C];L!==null&&(w[C]=null,P[C].disconnect(L))}K=null,j=null,d.reset();for(let C in m)delete m[C];if(t.setRenderTarget(I),f=null,p=null,u=null,s=null,S=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),D!==null){let C=D.camera;C.fov=D.fov,C.zoom=D.zoom,C.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ht),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let E=null,A=null,b=null;v.depth&&(b=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,E=v.stencil?as:es,A=v.stencil?vr:qi);let N={colorFormat:e.RGBA8,depthFormat:b,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(N),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new ei(p.textureWidth,p.textureHeight,{format:bi,type:ri,depthTexture:new Es(p.textureWidth,p.textureHeight,A,void 0,void 0,void 0,void 0,void 0,void 0,E),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let E={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,E),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ei(f.framebufferWidth,f.framebufferHeight,{format:bi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ht(C){for(let L=0;L<C.removed.length;L++){let E=C.removed[L],A=w.indexOf(E);A>=0&&(w[A]=null,P[A].disconnect(E))}for(let L=0;L<C.added.length;L++){let E=C.added[L],A=w.indexOf(E);if(A===-1){for(let N=0;N<P.length;N++)if(N>=w.length){w.push(E),A=N;break}else if(w[N]===null){w[N]=E,A=N;break}if(A===-1)break}let b=P[A];b&&b.connect(E)}}function at(C,L){L===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(L.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let L=C.near,E=C.far;d.texture!==null&&(d.depthNear>0&&(L=d.depthNear),d.depthFar>0&&(E=d.depthFar)),H.near=z.near=_.near=L,H.far=z.far=_.far=E,(K!==H.near||j!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),K=H.near,j=H.far),H.layers.mask=C.layers.mask|6,_.layers.mask=H.layers.mask&-5,z.layers.mask=H.layers.mask&-3;let A=C.parent,b=H.cameras;at(H,A);for(let N=0;N<b.length;N++)at(b[N],A);H.projectionMatrix.copy(_.projectionMatrix),H.projectionMatrixInverse.copy(_.projectionMatrixInverse),D===null&&C.isPerspectiveCamera&&(D={camera:C,fov:C.fov,zoom:C.zoom}),pt(C,H,A)};function pt(C,L,E){E===null?C.matrix.copy(L.matrixWorld):(C.matrix.copy(E.matrixWorld),C.matrix.invert(),C.matrix.multiply(L.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrixInverse.copy(L.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=kl*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(C){l=C,p!==null&&(p.fixedFoveation=C),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=C)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(H)},this.getCameraTexture=function(C){return m[C]};let Ct=null;function _t(C,L){if(h=L.getViewerPose(c||a),x=L,h!==null){let E=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let A=!1;E.length!==H.cameras.length&&(H.cameras.length=0,A=!0);for(let et=0;et<E.length;et++){let it=E[et],Dt=null;if(f!==null)Dt=f.getViewport(it);else{let Et=u.getViewSubImage(p,it);Dt=Et.viewport,et===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let ft=W[et];ft===void 0&&(ft=new kn,ft.layers.enable(et),ft.viewport=new Be,W[et]=ft),ft.matrix.fromArray(it.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(it.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),et===0&&(H.matrix.copy(ft.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),A===!0&&H.cameras.push(ft)}let b=s.enabledFeatures;if(b&&b.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let et=u.getDepthInformation(E[0]);et&&et.isValid&&et.texture&&d.init(et,s.renderState)}if(b&&b.includes("camera-access")&&M){t.state.unbindTexture(),u=n.getBinding();for(let et=0;et<E.length;et++){let it=E[et].camera;if(it){let Dt=m[it];Dt||(Dt=new Za,m[it]=Dt);let ft=u.getCameraImage(it);Dt.sourceTexture=ft}}}}for(let E=0;E<P.length;E++){let A=w[E],b=P[E];A!==null&&b!==void 0&&b.update(A,L,c||a)}Ct&&Ct(C,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),x=null}let It=new Cm;It.setAnimationLoop(_t),this.setAnimationLoop=function(C){Ct=C},this.dispose=function(){}}},KM=new _e,zm=new be;zm.set(-1,0,0,0,1,0,0,0,1);jM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;rh=class{constructor(t={}){let{canvas:e=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let M=f,d=new Set([_c,Mc,vc]),m=new Set([ri,qi,ha,vr,gc,xc]),v=new Uint32Array(4),I=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,w=null,g=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,z=!1,W=null,H=null,K=null,j=null;this._outputColorSpace=xn;let st=0,tt=0,ht=null,at=-1,pt=null,Ct=new Be,_t=new Be,It=null,C=new se(0),L=0,E=e.width,A=e.height,b=1,N=null,Z=null,et=new Be(0,0,E,A),it=new Be(0,0,E,A),Dt=!1,ft=new Bs,Et=new ql,U=!1,J=!1,k=new _e,$=new X,nt=new Be,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function rt(){return ht===null?b:1}let O=n;function Wt(R,Q){return e.getContext(R,Q)}let Ot,xt,At,wt,Bt,Ht,F,T,ot,Nt,St,Xt,Kt,Mt,bt,qt,re,V,yt,Ut,kt,G,q;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),O===null){let Q="webgl2";if(O=Wt(Q,R),O===null)throw Wt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}dt()}catch(R){throw e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Me("WebGLRenderer: "+R.message),R}function dt(){Ot=new c1(O),Ot.init(),kt=new XM(O,Ot),xt=new Zv(O,Ot,t,kt),At=new VM(O,Ot),xt.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),H=O.createFramebuffer(),K=O.createFramebuffer(),j=O.createFramebuffer(),wt=new f1(O),Bt=new CM,Ht=new WM(O,Ot,At,Bt,xt,kt,wt),F=new l1(_),T=new ux(O),G=new Qv(O,T),ot=new h1(O,T,wt,G),Nt=new p1(O,ot,T,G,wt),V=new d1(O,xt,Ht),bt=new $v(Bt),St=new RM(_,F,Ot,xt,G,bt),Xt=new JM(_,Bt),Kt=new IM,Mt=new OM(Ot),re=new Jv(_,F,At,Nt,x,l),qt=new GM(_,Nt,xt),q=new QM(O,wt,xt,At),yt=new jv(O,Ot,wt),Ut=new u1(O,Ot,wt),wt.programs=St.programs,_.capabilities=xt,_.extensions=Ot,_.properties=Bt,_.renderLists=Kt,_.shadowMap=qt,_.state=At,_.info=wt}M!==ri&&(D=new g1(M,e.width,e.height,o,s,r));let Y=new Tf(_,O);this.xr=Y,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(R){R===void 0||R===b||(b=R,this.setSize(E,A,!1))},this.getSize=function(R){return R.set(E,A)},this.setSize=function(R,Q,mt=!0){if(Y.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}E=R,A=Q,e.width=Math.floor(R*b),e.height=Math.floor(Q*b),mt===!0&&(e.style.width=R+"px",e.style.height=Q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.getDrawingBufferSize=function(R){return R.set(E*b,A*b).floor()},this.setDrawingBufferSize=function(R,Q,mt){E=R,A=Q,b=mt,e.width=Math.floor(R*mt),e.height=Math.floor(Q*mt),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,Q)},this.setEffects=function(R){if(M===ri){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Q=0;Q<R.length;Q++)if(R[Q].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Ct)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,Q,mt,lt){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,Q,mt,lt),At.viewport(Ct.copy(et).multiplyScalar(rt()).round())},this.getScissor=function(R){return R.copy(it)},this.setScissor=function(R,Q,mt,lt){R.isVector4?it.set(R.x,R.y,R.z,R.w):it.set(R,Q,mt,lt),At.scissor(_t.copy(it).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){At.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){N=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(R=!0,Q=!0,mt=!0){let lt=0;if(R){let ut=!1;if(ht!==null){let Gt=ht.texture.format;ut=d.has(Gt)}if(ut){let Gt=ht.texture.type,ee=m.has(Gt),Vt=re.getClearColor(),jt=re.getClearAlpha(),de=Vt.r,ve=Vt.g,Ie=Vt.b;ee?(v[0]=de,v[1]=ve,v[2]=Ie,v[3]=jt,O.clearBufferuiv(O.COLOR,0,v)):(I[0]=de,I[1]=ve,I[2]=Ie,I[3]=jt,O.clearBufferiv(O.COLOR,0,I))}else lt|=O.COLOR_BUFFER_BIT}Q&&(lt|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(lt|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),lt!==0&&O.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),W=R},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),D!==null&&D.dispose(),re.dispose(),Kt.dispose(),Mt.dispose(),Ht.dispose(),Bt.dispose(),F.dispose(),Nt.dispose(),ot.dispose(),G.dispose(),q.dispose(),St.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Qe),Y.removeEventListener("sessionend",Ee),Se.stop()};function vt(R){R.preventDefault(),Ga("WebGLRenderer: Context Lost."),z=!0}function Tt(){Ga("WebGLRenderer: Context Restored."),z=!1;let R=wt.autoReset,Q=qt.enabled,mt=qt.autoUpdate,lt=qt.needsUpdate,ut=qt.type;dt(),wt.autoReset=R,qt.enabled=Q,qt.autoUpdate=mt,qt.needsUpdate=lt,qt.type=ut}function Lt(R){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ie(R){let Q=R.target;Q.removeEventListener("dispose",ie),te(Q)}function te(R){fe(R),Bt.remove(R)}function fe(R){let Q=Bt.get(R).programs;Q!==void 0&&(Q.forEach(function(mt){St.releaseProgram(mt)}),(R.isShaderMaterial||R.isNodeMaterial)&&St.releaseShaderCache(R))}this.renderBufferDirect=function(R,Q,mt,lt,ut,Gt){Q===null&&(Q=gt);let ee=ut.isMesh&&ut.matrixWorld.determinantAffine()<0,Vt=xs(R,Q,mt,lt,ut);At.setMaterial(lt,ee);let jt=mt.index,de=1;if(lt.wireframe===!0){if(jt=ot.getWireframeAttribute(mt),jt===void 0)return;de=2}let ve=mt.drawRange,Ie=mt.attributes.position,ce=ve.start*de,Te=(ve.start+ve.count)*de;Gt!==null&&(ce=Math.max(ce,Gt.start*de),Te=Math.min(Te,(Gt.start+Gt.count)*de)),jt!==null?(ce=Math.max(ce,0),Te=Math.min(Te,jt.count)):Ie!=null&&(ce=Math.max(ce,0),Te=Math.min(Te,Ie.count));let tn=Te-ce;if(tn<0||tn===1/0)return;G.setup(ut,lt,Vt,mt,jt);let Xe,Ke=yt;if(jt!==null&&(Xe=T.get(jt),Ke=Ut,Ke.setIndex(Xe)),ut.isMesh)lt.wireframe===!0?(At.setLineWidth(lt.wireframeLinewidth*rt()),Ke.setMode(O.LINES)):Ke.setMode(O.TRIANGLES);else if(ut.isLine){let bn=lt.linewidth;bn===void 0&&(bn=1),At.setLineWidth(bn*rt()),ut.isLineSegments?Ke.setMode(O.LINES):ut.isLineLoop?Ke.setMode(O.LINE_LOOP):Ke.setMode(O.LINE_STRIP)}else ut.isPoints?Ke.setMode(O.POINTS):ut.isSprite&&Ke.setMode(O.TRIANGLES);if(ut.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Ke.renderMultiDraw(ut._multiDrawStarts,ut._multiDrawCounts,ut._multiDrawCount);else{let bn=ut._multiDrawStarts,ae=ut._multiDrawCounts,Nn=ut._multiDrawCount,qe=jt?T.get(jt).bytesPerElement:1,er=Bt.get(lt).currentProgram.getUniforms();for(let Wn=0;Wn<Nn;Wn++)er.setValue(O,"_gl_DrawID",Wn),Ke.render(bn[Wn]/qe,ae[Wn])}else if(ut.isInstancedMesh)Ke.renderInstances(ce,tn,ut.count);else if(mt.isInstancedBufferGeometry){let bn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,ae=Math.min(mt.instanceCount,bn);Ke.renderInstances(ce,tn,ae)}else Ke.render(ce,tn)};function we(R,Q,mt,lt){W!==null&&R.isNodeMaterial&&W.setObject(lt,R),U===!0&&bt.setState(R,mt,!1),R.transparent===!0&&R.side===Le&&R.forceSinglePass===!1?(R.side=Tn,R.needsUpdate=!0,Sn(R,Q,lt),R.side=Ws,R.needsUpdate=!0,Sn(R,Q,lt),R.side=Le):Sn(R,Q,lt)}this.compile=function(R,Q,mt=null){mt===null&&(mt=R),W!==null&&W.renderStart(R,Q,mt),w=Mt.get(mt),w.init(Q),y.push(w),mt.traverseVisible(function(ut){ut.isLight&&ut.layers.test(Q.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),R!==mt&&R.traverseVisible(function(ut){ut.isLight&&ut.layers.test(Q.layers)&&(w.pushLight(ut),ut.castShadow&&w.pushShadow(ut))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),J=this.localClippingEnabled,U=bt.init(this.clippingPlanes,J),U===!0&&bt.setGlobalState(this.clippingPlanes,Q),W!==null&&qt.render(w.state.shadowsArray,mt,Q);let lt=new Set;return R.traverse(function(ut){if(!(ut.isMesh||ut.isPoints||ut.isLine||ut.isSprite))return;let Gt=ut.material;if(Gt)if(Array.isArray(Gt))for(let ee=0;ee<Gt.length;ee++){let Vt=Gt[ee];we(Vt,mt,Q,ut),lt.add(Vt)}else we(Gt,mt,Q,ut),lt.add(Gt)}),w=y.pop(),W!==null&&W.renderEnd(),lt},this.compileAsync=function(R,Q,mt=null){let lt=this.compile(R,Q,mt);return new Promise(ut=>{function Gt(){if(lt.forEach(function(ee){let jt=Bt.get(ee).currentProgram;(jt===void 0||jt.isReady())&&lt.delete(ee)}),lt.size===0){ut(R);return}setTimeout(Gt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let ke=null;function sn(R){ke&&ke(R)}function Qe(){Se.stop()}function Ee(){Se.start()}let Se=new Cm;Se.setAnimationLoop(sn),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(R){ke=R,Y.setAnimationLoop(R),R===null?Se.stop():Se.start()},Y.addEventListener("sessionstart",Qe),Y.addEventListener("sessionend",Ee),this.render=function(R,Q){if(Q!==void 0&&Q.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;W!==null&&W.renderStart(R,Q);let mt=Y.enabled===!0&&Y.isPresenting===!0,lt=D!==null&&(ht===null||mt)&&D.begin(_,ht);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(Q),Q=Y.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,Q,ht),w=Mt.get(R,y.length),w.init(Q),w.state.textureUnits=Ht.getTextureUnits(),y.push(w),k.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Et.setFromArrayCamera(Q):ft.setFromProjectionMatrix(k,yi,Q.reversedDepth),J=this.localClippingEnabled,U=bt.init(this.clippingPlanes,J),P=Kt.get(R,g.length),P.init(),g.push(P),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&Pe(ee,Q,-1/0,_.sortObjects)}Pe(R,Q,0,_.sortObjects),P.finish(),W!==null&&W.updateLights(w.state.lightsArray),_.sortObjects===!0&&P.sort(N,Z),ct=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ct&&re.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),U===!0&&bt.beginShadows();let ut=w.state.shadowsArray;if(qt.render(ut,R,Q),U===!0&&bt.endShadows(),(lt&&D.hasRenderPass())===!1){let ee=P.opaque,Vt=P.transmissive;if(w.setupLights(),Q.isArrayCamera){let jt=Q.cameras;if(Vt.length>0)for(let de=0,ve=jt.length;de<ve;de++){let Ie=jt[de];$e(ee,Vt,R,Ie)}ct&&re.render(R);for(let de=0,ve=jt.length;de<ve;de++){let Ie=jt[de];rn(P,R,Ie,Ie.viewport)}}else Vt.length>0&&$e(ee,Vt,R,Q),ct&&re.render(R),rn(P,R,Q)}ht!==null&&tt===0&&(Ht.updateMultisampleRenderTarget(ht),Ht.updateRenderTargetMipmap(ht)),lt&&D.end(_),R.isScene===!0&&R.onAfterRender(_,R,Q),G.resetDefaultState(),at=-1,pt=null,y.pop(),y.length>0?(w=y[y.length-1],Ht.setTextureUnits(w.state.textureUnits),U===!0&&bt.setGlobalState(_.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?P=g[g.length-1]:P=null,W!==null&&W.renderEnd()};function Pe(R,Q,mt,lt){if(R.visible===!1)return;if(R.layers.test(Q.layers)){if(R.isGroup)mt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Q);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let ee=Q.isArrayCamera?Et:ft;if(!R.frustumCulled||R.intersectsFrustum(ee)){lt&&nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(k);let Vt=Nt.update(R),jt=R.material;jt.visible&&P.push(R,Vt,jt,mt,nt.z,null,Q)}}else if(R.isMesh||R.isLine||R.isPoints){let ee=Q.isArrayCamera?Et:ft;if(!R.frustumCulled||R.intersectsFrustum(ee)){let Vt=Nt.update(R),jt=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),nt.copy(R.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),nt.copy(Vt.boundingSphere.center)),nt.applyMatrix4(R.matrixWorld).applyMatrix4(k)),Array.isArray(jt)){let de=Vt.groups;for(let ve=0,Ie=de.length;ve<Ie;ve++){let ce=de[ve],Te=jt[ce.materialIndex];Te&&Te.visible&&P.push(R,Vt,Te,mt,nt.z,ce,Q)}}else jt.visible&&P.push(R,Vt,jt,mt,nt.z,null,Q)}}}let Gt=R.children;for(let ee=0,Vt=Gt.length;ee<Vt;ee++)Pe(Gt[ee],Q,mt,lt)}function rn(R,Q,mt,lt){let{opaque:ut,transmissive:Gt,transparent:ee}=R;w.setupLightsView(mt),U===!0&&bt.setGlobalState(_.clippingPlanes,mt),lt&&At.viewport(Ct.copy(lt)),ut.length>0&&gn(ut,Q,mt),Gt.length>0&&gn(Gt,Q,mt),ee.length>0&&gn(ee,Q,mt),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function $e(R,Q,mt,lt){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[lt.id]===void 0){let ce=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[lt.id]=new ei(1,1,{generateMipmaps:!0,type:ce?fi:ri,minFilter:yr,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Gt=w.state.transmissionRenderTarget[lt.id],ee=lt.viewport||Ct;Gt.setSize(ee.z*_.transmissionResolutionScale,ee.w*_.transmissionResolutionScale);let Vt=_.getRenderTarget(),jt=_.getActiveCubeFace(),de=_.getActiveMipmapLevel();_.setRenderTarget(Gt),_.getClearColor(C),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),ct&&re.render(mt);let ve=_.toneMapping;_.toneMapping=rs;let Ie=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),w.setupLightsView(lt),U===!0&&bt.setGlobalState(_.clippingPlanes,lt),gn(R,mt,lt),Ht.updateMultisampleRenderTarget(Gt),Ht.updateRenderTargetMipmap(Gt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Te=0,tn=Q.length;Te<tn;Te++){let Xe=Q[Te],{object:Ke,geometry:bn,material:ae,group:Nn}=Xe;if(ae.side===Le&&Ke.layers.test(lt.layers)){let qe=ae.side;ae.side=Tn,ae.needsUpdate=!0,Ve(Ke,mt,lt,bn,ae,Nn),ae.side=qe,ae.needsUpdate=!0,ce=!0}}ce===!0&&(Ht.updateMultisampleRenderTarget(Gt),Ht.updateRenderTargetMipmap(Gt))}_.setRenderTarget(Vt,jt,de),_.setClearColor(C,L),Ie!==void 0&&(lt.viewport=Ie),_.toneMapping=ve}function gn(R,Q,mt){let lt=Q.isScene===!0?Q.overrideMaterial:null;for(let ut=0,Gt=R.length;ut<Gt;ut++){let ee=R[ut],{object:Vt,geometry:jt,group:de}=ee,ve=ee.material;ve.allowOverride===!0&&lt!==null&&(ve=lt),Vt.layers.test(mt.layers)&&Ve(Vt,Q,mt,jt,ve,de)}}function Ve(R,Q,mt,lt,ut,Gt){W!==null&&ut.isNodeMaterial&&W.setObject(R,ut),R.onBeforeRender(_,Q,mt,lt,ut,Gt),R.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ut.onBeforeRender(_,Q,mt,lt,R,Gt),ut.transparent===!0&&ut.side===Le&&ut.forceSinglePass===!1?(ut.side=Tn,ut.needsUpdate=!0,_.renderBufferDirect(mt,Q,lt,ut,R,Gt),ut.side=Ws,ut.needsUpdate=!0,_.renderBufferDirect(mt,Q,lt,ut,R,Gt),ut.side=Le):_.renderBufferDirect(mt,Q,lt,ut,R,Gt),R.onAfterRender(_,Q,mt,lt,ut,Gt)}function _n(R){let Q=0;for(let mt of R)mt.texture!==null&&Q++;return Q}function Sn(R,Q,mt){Q.isScene!==!0&&(Q=gt);let lt=Bt.get(R),ut=w.state.lights,Gt=w.state.shadowsArray,ee=ut.state.version,Vt=St.getParameters(R,ut.state,Gt,Q,mt,w.state.lightProbeGridArray),jt=St.getProgramCacheKey(Vt),de=lt.programs;lt.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Q.environment:null,lt.fog=Q.fog;let ve=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;lt.envMap=F.get(R.envMap||lt.environment,ve),lt.envMapRotation=lt.environment!==null&&R.envMap===null?Q.environmentRotation:R.envMapRotation,de===void 0&&(R.addEventListener("dispose",ie),de=new Map,lt.programs=de,lt.programVariants=new Map);let Ie=de.get(jt);if(Ie!==void 0){if(lt.currentProgram===Ie&&lt.lightsStateVersion===ee)return Qn(R,Vt),Ie}else Vt.uniforms=St.getUniforms(R),W!==null&&R.isNodeMaterial&&W.build(R,mt,Vt),R.onBeforeCompile(Vt,_),Ie=St.acquireProgram(Vt,jt),de.set(jt,Ie),lt.uniforms=Vt.uniforms;let ce=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ce.clippingPlanes=bt.uniform),Qn(R,Vt),lt.needsLights=Qi(R),lt.lightsStateVersion=ee,lt.needsLights&&(ce.ambientLightColor.value=ut.state.ambient,ce.sunLights.value=ut.state.sun,ce.sunLightShadows.value=ut.state.sunShadow,ce.directionalLights.value=ut.state.directional,ce.directionalLightShadows.value=ut.state.directionalShadow,ce.spotLights.value=ut.state.spot,ce.spotLightShadows.value=ut.state.spotShadow,ce.rectAreaLights.value=ut.state.rectArea,ce.ltc_1.value=ut.state.rectAreaLTC1,ce.ltc_2.value=ut.state.rectAreaLTC2,ce.pointLights.value=ut.state.point,ce.pointLightShadows.value=ut.state.pointShadow,ce.hemisphereLights.value=ut.state.hemi,ce.sunShadowMatrix.value=ut.state.sunShadowMatrix,ce.sunShadowCascade.value=ut.state.sunShadowCascade,ce.directionalShadowMatrix.value=ut.state.directionalShadowMatrix,ce.spotLightMatrix.value=ut.state.spotLightMatrix,ce.spotLightMap.value=ut.state.spotLightMap,ce.pointShadowMatrix.value=ut.state.pointShadowMatrix),lt.numLightProbeGrids=_n(w.state.lightProbeGridArray),lt.currentProgram=Ie,lt.uniformsList=null,Ie}function dn(R,Q,mt,lt,ut){let Gt=Bt.get(R),ee=Gt.currentProgram.id+","+lt+","+ut,Vt=Gt.programVariants.get(ee);return Vt===void 0?(Vt=Sn(R,Q,mt),Gt.programVariants.set(ee,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=lt,Gt.toneMapping=ut),Vt}function ii(R){if(R.uniformsList===null){let Q=R.currentProgram.getUniforms();R.uniformsList=ua.seqWithValue(Q.seq,R.uniforms)}return R.uniformsList}function Qn(R,Q){let mt=Bt.get(R);mt.outputColorSpace=Q.outputColorSpace,mt.batching=Q.batching,mt.batchingColor=Q.batchingColor,mt.instancing=Q.instancing,mt.instancingColor=Q.instancingColor,mt.instancingMorph=Q.instancingMorph,mt.skinning=Q.skinning,mt.morphTargets=Q.morphTargets,mt.morphNormals=Q.morphNormals,mt.morphColors=Q.morphColors,mt.morphTargetsCount=Q.morphTargetsCount,mt.numClippingPlanes=Q.numClippingPlanes,mt.numIntersection=Q.numClipIntersection,mt.vertexAlphas=Q.vertexAlphas,mt.vertexTangents=Q.vertexTangents,mt.toneMapping=Q.toneMapping}function xs(R,Q,mt,lt,ut){Q.isScene!==!0&&(Q=gt),Ht.resetTextureUnits();let Gt=Q.fog,ee=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial?Q.environment:null,Vt=ht===null?_.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ne.workingColorSpace,jt=lt.isMeshStandardMaterial||lt.isMeshLambertMaterial&&!lt.envMap||lt.isMeshPhongMaterial&&!lt.envMap,de=F.get(lt.envMap||ee,jt),ve=lt.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ie=!!mt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ce=!!mt.morphAttributes.position,Te=!!mt.morphAttributes.normal,tn=!!mt.morphAttributes.color,Xe=rs;lt.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Xe=_.toneMapping);let Ke=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,bn=Ke!==void 0?Ke.length:0,ae=Bt.get(lt),Nn=w.state.lights;if(U===!0&&(J===!0||R!==pt)){let an=R===pt&&lt.id===at;bt.setState(lt,R,an)}let qe=!1,er=!1;lt.version===ae.__version?ae.needsLights&&ae.lightsStateVersion!==Nn.state.version||ut.isBatchedMesh&&ae.batching===!1||!ut.isBatchedMesh&&ae.batching===!0||ut.isBatchedMesh&&ae.batchingColor===!0&&ut._colorsTexture===null||ut.isBatchedMesh&&ae.batchingColor===!1&&ut._colorsTexture!==null||ut.isInstancedMesh&&ae.instancing===!1||!ut.isInstancedMesh&&ae.instancing===!0||ut.isSkinnedMesh&&ae.skinning===!1||!ut.isSkinnedMesh&&ae.skinning===!0||ut.isInstancedMesh&&ae.instancingColor===!0&&ut.instanceColor===null||ut.isInstancedMesh&&ae.instancingColor===!1&&ut.instanceColor!==null||ut.isInstancedMesh&&ae.instancingMorph===!0&&ut.morphTexture===null||ut.isInstancedMesh&&ae.instancingMorph===!1&&ut.morphTexture!==null||ae.envMap!==de||lt.fog===!0&&ae.fog!==Gt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==bt.numPlanes||ae.numIntersection!==bt.numIntersection)||ae.vertexAlphas!==ve||ae.vertexTangents!==Ie||ae.morphTargets!==ce||ae.morphNormals!==Te||ae.morphColors!==tn||ae.morphTargetsCount!==bn||ae.numLightProbeGrids!==_n(w.state.lightProbeGridArray)?qe=!0:(ae.outputColorSpace!==Vt||ae.toneMapping!==Xe)&&(er=!0):(qe=!0,ae.__version=lt.version);let Wn=ae.currentProgram;(qe===!0||er===!0)&&(Wn=er===!0?dn(lt,Q,ut,Vt,Xe):Sn(lt,Q,ut),W&&lt.isNodeMaterial&&W.onUpdateProgram(lt,Wn,ae));let Zo=!1,Ls=!1,nr=!1,Ge=Wn.getUniforms(),Un=ae.uniforms;if(At.useProgram(Wn.program)&&(Zo=!0,Ls=!0,nr=!0),lt.id!==at&&(at=lt.id,Ls=!0),Zo||pt!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ge.setValue(O,"projectionMatrix",R.projectionMatrix),Ge.setValue(O,"viewMatrix",R.matrixWorldInverse);let En=Ge.map.cameraPosition;En!==void 0&&En.setValue(O,$.setFromMatrixPosition(R.matrixWorld)),xt.logarithmicDepthBuffer&&Ge.setValue(O,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ge.setValue(O,"isOrthographic",R.isOrthographicCamera===!0),pt!==R&&(pt=R,Ls=!0,nr=!0)}if(ae.needsLights&&(Nn.state.sunShadowMap.length>0&&Ge.setValue(O,"sunShadowMap",Nn.state.sunShadowMap,Ht),Nn.state.directionalShadowMap.length>0&&Ge.setValue(O,"directionalShadowMap",Nn.state.directionalShadowMap,Ht),Nn.state.spotShadowMap.length>0&&Ge.setValue(O,"spotShadowMap",Nn.state.spotShadowMap,Ht),Nn.state.pointShadowMap.length>0&&Ge.setValue(O,"pointShadowMap",Nn.state.pointShadowMap,Ht)),ut.isSkinnedMesh){Ge.setOptional(O,ut,"bindMatrix"),Ge.setOptional(O,ut,"bindMatrixInverse");let an=ut.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Ge.setValue(O,"boneTexture",an.boneTexture,Ht))}ut.isBatchedMesh&&(Ge.setOptional(O,ut,"batchingTexture"),Ge.setValue(O,"batchingTexture",ut._matricesTexture,Ht),Ge.setOptional(O,ut,"batchingIdTexture"),Ge.setValue(O,"batchingIdTexture",ut._indirectTexture,Ht),Ge.setOptional(O,ut,"batchingColorTexture"),ut._colorsTexture!==null&&Ge.setValue(O,"batchingColorTexture",ut._colorsTexture,Ht));let Di=mt.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&V.update(ut,mt,Wn),(Ls||ae.receiveShadow!==ut.receiveShadow)&&(ae.receiveShadow=ut.receiveShadow,Ge.setValue(O,"receiveShadow",ut.receiveShadow)),(lt.isMeshStandardMaterial||lt.isMeshLambertMaterial||lt.isMeshPhongMaterial)&&lt.envMap===null&&Q.environment!==null&&(Un.envMapIntensity.value=Q.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=ZM()),Ls){if(Ge.setValue(O,"toneMappingExposure",_.toneMappingExposure),ae.needsLights&&Is(Un,nr),Gt&&lt.fog===!0&&Xt.refreshFogUniforms(Un,Gt),Xt.refreshMaterialUniforms(Un,lt,b,A,w.state.transmissionRenderTarget[R.id]),ae.needsLights&&ae.numLightProbeGrids>0){let an=S,En=0;for(let ji of w.state.lightProbeGridArray)ji.texture!==null&&(an.textures[En]=ji.texture,an.min[En]=ji.boundingBox.min,an.max[En]=ji.boundingBox.max,an.resolution[En]=ji.resolution,an.intensity[En]=ji.intensity,En++);for(let ji in an)an[ji].length=En;Un.probesSH.value=an.textures,Un.probesMin.value=an.min,Un.probesMax.value=an.max,Un.probesResolution.value=an.resolution,Un.probesIntensity.value=an.intensity}ua.upload(O,ii(ae),Un,Ht)}if(lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(ua.upload(O,ii(ae),Un,Ht),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ge.setValue(O,"center",ut.center),Ge.setValue(O,"modelViewMatrix",ut.modelViewMatrix),Ge.setValue(O,"normalMatrix",ut.normalMatrix),Ge.setValue(O,"modelMatrix",ut.matrixWorld),lt.uniformsGroups!==void 0){let an=lt.uniformsGroups;for(let En=0,ji=an.length;En<ji;En++){let wd=an[En];q.update(wd,Wn),q.bind(wd,Wn)}}return Wn}function Is(R,Q){R.ambientLightColor.needsUpdate=Q,R.sunLights.needsUpdate=Q,R.sunLightShadows.needsUpdate=Q,R.directionalLights.needsUpdate=Q,R.directionalLightShadows.needsUpdate=Q,R.pointLights.needsUpdate=Q,R.pointLightShadows.needsUpdate=Q,R.spotLights.needsUpdate=Q,R.spotLightShadows.needsUpdate=Q,R.rectAreaLights.needsUpdate=Q,R.hemisphereLights.needsUpdate=Q}function Qi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(R,Q,mt){let lt=Bt.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),Bt.get(R.texture).__webglTexture=Q,Bt.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:mt,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Q){let mt=Bt.get(R);mt.__webglFramebuffer=Q,mt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(R,Q=0,mt=0){ht=R,st=Q,tt=mt;let lt=null,ut=!1,Gt=!1;if(R){let Vt=Bt.get(R);if(Vt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(O.FRAMEBUFFER,Vt.__webglFramebuffer),Ct.copy(R.viewport),_t.copy(R.scissor),It=R.scissorTest,At.viewport(Ct),At.scissor(_t),At.setScissorTest(It),at=-1;return}else if(Vt.__webglFramebuffer===void 0)Ht.setupRenderTarget(R);else if(Vt.__hasExternalTextures)Ht.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ve=R.depthTexture;if(Vt.__boundDepthTexture!==ve){if(ve!==null&&Bt.has(ve)&&(R.width!==ve.image.width||R.height!==ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Gt=!0);let de=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(de[Q])?lt=de[Q][mt]:lt=de[Q],ut=!0):R.samples>0&&Ht.useMultisampledRTT(R)===!1?lt=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(de)?lt=de[mt]:lt=de,Ct.copy(R.viewport),_t.copy(R.scissor),It=R.scissorTest}else Ct.copy(et).multiplyScalar(b).round(),_t.copy(it).multiplyScalar(b).round(),It=Dt;if(mt!==0&&(lt=H),At.bindFramebuffer(O.FRAMEBUFFER,lt)&&At.drawBuffers(R,lt),At.viewport(Ct),At.scissor(_t),At.setScissorTest(It),ut){let Vt=Bt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Vt.__webglTexture,mt)}else if(Gt){let Vt=Q;for(let jt=0;jt<R.textures.length;jt++){let de=Bt.get(R.textures[jt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+jt,de.__webglTexture,mt,Vt)}}else if(R!==null&&mt!==0){let Vt=Bt.get(R.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Vt.__webglTexture,mt)}at=-1};function Li(R){let Q=Bt.get(R);return(Q.__readFormat!==R.format||Q.__readType!==R.type)&&(Q.__readFormat=R.format,Q.__readType=R.type,Q.__formatReadable=xt.textureFormatReadable(R.format),Q.__typeReadable=xt.textureTypeReadable(R.type)),Q}this.readRenderTargetPixels=function(R,Q,mt,lt,ut,Gt,ee,Vt=0){if(!(R&&R.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt){let de=At.getBoundFramebuffer(O.READ_FRAMEBUFFER);At.bindFramebuffer(O.READ_FRAMEBUFFER,jt);try{let ve=R.textures[Vt],Ie=ve.format,ce=ve.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Vt);let Te=Li(ve);if(Te.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=R.width-lt&&mt>=0&&mt<=R.height-ut&&O.readPixels(Q,mt,lt,ut,kt.convert(Ie),kt.convert(ce),Gt)}finally{At.bindFramebuffer(O.READ_FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(R,Q,mt,lt,ut,Gt,ee,Vt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ee!==void 0&&(jt=jt[ee]),Array.isArray(jt)&&(jt=jt[0]),jt)if(Q>=0&&Q<=R.width-lt&&mt>=0&&mt<=R.height-ut){let de=At.getBoundFramebuffer(O.READ_FRAMEBUFFER);At.bindFramebuffer(O.READ_FRAMEBUFFER,jt);let ve=R.textures[Vt],Ie=ve.format,ce=ve.type;R.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Vt);let Te=Li(ve);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tn),O.bufferData(O.PIXEL_PACK_BUFFER,Gt.byteLength,O.STREAM_READ),O.readPixels(Q,mt,lt,ut,kt.convert(Ie),kt.convert(ce),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(O.READ_FRAMEBUFFER,de);let Xe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await jp(O,Xe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Gt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tn),O.deleteSync(Xe),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Q=null,mt=0){let lt=Math.pow(2,-mt),ut=Math.floor(R.image.width*lt),Gt=Math.floor(R.image.height*lt),ee=Q!==null?Q.x:0,Vt=Q!==null?Q.y:0;Ht.setTexture2D(R,0),At.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,mt,0,0,ee,Vt,ut,Gt),At.unbindTexture()},this.copyTextureToTexture=function(R,Q,mt=null,lt=null,ut=0,Gt=0){let ee,Vt,jt,de,ve,Ie,ce,Te,tn,Xe=R.isCompressedTexture?R.mipmaps[Gt]:R.image;if(mt!==null)ee=mt.max.x-mt.min.x,Vt=mt.max.y-mt.min.y,jt=mt.isBox3?mt.max.z-mt.min.z:1,de=mt.min.x,ve=mt.min.y,Ie=mt.isBox3?mt.min.z:0;else{let Ge=Math.pow(2,-ut);ee=Math.floor(R.width*Ge),Vt=Math.floor(R.height*Ge),R.isDataArrayTexture?jt=Xe.depth:R.isData3DTexture?jt=Math.floor(Xe.depth*Ge):jt=1,de=0,ve=0,Ie=0}lt!==null?(ce=lt.x,Te=lt.y,tn=lt.z):(ce=0,Te=0,tn=0);let Ke=kt.convert(Q.format),bn=kt.convert(Q.type),ae;Q.isData3DTexture?(Ht.setTexture3D(Q,0),ae=O.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ht.setTexture2DArray(Q,0),ae=O.TEXTURE_2D_ARRAY):(Ht.setTexture2D(Q,0),ae=O.TEXTURE_2D),At.activeTexture(O.TEXTURE0),At.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Q.flipY),At.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),At.pixelStorei(O.UNPACK_ALIGNMENT,Q.unpackAlignment);let Nn=At.getParameter(O.UNPACK_ROW_LENGTH),qe=At.getParameter(O.UNPACK_IMAGE_HEIGHT),er=At.getParameter(O.UNPACK_SKIP_PIXELS),Wn=At.getParameter(O.UNPACK_SKIP_ROWS),Zo=At.getParameter(O.UNPACK_SKIP_IMAGES);At.pixelStorei(O.UNPACK_ROW_LENGTH,Xe.width),At.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xe.height),At.pixelStorei(O.UNPACK_SKIP_PIXELS,de),At.pixelStorei(O.UNPACK_SKIP_ROWS,ve),At.pixelStorei(O.UNPACK_SKIP_IMAGES,Ie);let Ls=R.isDataArrayTexture||R.isData3DTexture,nr=Q.isDataArrayTexture||Q.isData3DTexture;if(R.isDepthTexture){let Ge=Bt.get(R),Un=Bt.get(Q),Di=Bt.get(Ge.__renderTarget),an=Bt.get(Un.__renderTarget);At.bindFramebuffer(O.READ_FRAMEBUFFER,Di.__webglFramebuffer),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let En=0;En<jt;En++)Ls&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,ut,Ie+En),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Bt.get(Q).__webglTexture,Gt,tn+En)),O.blitFramebuffer(de,ve,de+ee,ve+Vt,ce,Te,ce+ee,Te+Vt,O.DEPTH_BUFFER_BIT,O.NEAREST);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ut!==0||R.isRenderTargetTexture||Bt.has(R)){let Ge=Bt.get(R),Un=Bt.get(Q);At.bindFramebuffer(O.READ_FRAMEBUFFER,K),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,j);for(let Di=0;Di<jt;Di++)Ls?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.__webglTexture,ut,Ie+Di):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ge.__webglTexture,ut),nr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Un.__webglTexture,Gt,tn+Di):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Un.__webglTexture,Gt),ut!==0?O.blitFramebuffer(de,ve,de+ee,ve+Vt,ce,Te,ce+ee,Te+Vt,O.COLOR_BUFFER_BIT,O.NEAREST):nr?O.copyTexSubImage3D(ae,Gt,ce,Te,tn+Di,de,ve,ee,Vt):O.copyTexSubImage2D(ae,Gt,ce,Te,de,ve,ee,Vt);At.bindFramebuffer(O.READ_FRAMEBUFFER,null),At.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else nr?R.isDataTexture||R.isData3DTexture?O.texSubImage3D(ae,Gt,ce,Te,tn,ee,Vt,jt,Ke,bn,Xe.data):Q.isCompressedArrayTexture?O.compressedTexSubImage3D(ae,Gt,ce,Te,tn,Xe.width,Xe.height,jt,Ke,Xe.data):O.texSubImage3D(ae,Gt,ce,Te,tn,ee,Vt,jt,Ke,bn,Xe):R.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Gt,ce,Te,ee,Vt,Ke,bn,Xe.data):R.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Gt,ce,Te,Xe.width,Xe.height,Ke,Xe.data):O.texSubImage2D(O.TEXTURE_2D,Gt,ce,Te,ee,Vt,Ke,bn,Xe);At.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),At.pixelStorei(O.UNPACK_IMAGE_HEIGHT,qe),At.pixelStorei(O.UNPACK_SKIP_PIXELS,er),At.pixelStorei(O.UNPACK_SKIP_ROWS,Wn),At.pixelStorei(O.UNPACK_SKIP_IMAGES,Zo),Gt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&O.generateMipmap(ae),At.unbindTexture()},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&Ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ht.setTextureCube(R,0):R.isData3DTexture?Ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ht.setTexture2DArray(R,0):Ht.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){st=0,tt=0,ht=null,At.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}}});function ma(i){return new co({color:0,emissive:16777215,emissiveIntensity:i})}var lh,Hm=jn(()=>{cs();lh=class extends lr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fn;t.deleteAttribute("uv");let e=new un({side:Tn}),n=new un,s=new mo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new si(t,n,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qt(t,ma(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qt(t,ma(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qt(t,ma(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qt(t,ma(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let p=new Qt(t,ma(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new Qt(t,ma(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function oi(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ga(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,2146249080);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,n=Math.imul(n,2246822507),((n^n>>>13)>>>0)/4294967296}function hs(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=i-n,o=t-s,l=e-r;a=a*a*(3-2*a),o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,u,p)=>ga(n+h,s+u,r+p);return Ft(Ft(Ft(c(0,0,0),c(1,0,0),a),Ft(c(0,1,0),c(1,1,0),a),o),Ft(Ft(c(0,0,1),c(1,0,1),a),Ft(c(0,1,1),c(1,1,1),a),o),l)}function Cn(i){return[16,8,0].map(t=>{let e=(i>>t&255)/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)})}function xa(i,t,e,n){let s=[0,1,2].map(d=>Math.ceil((e[d]-t[d])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let d=0;d<o;d++)for(let m=0;m<a;m++)for(let v=0;v<r;v++)l[c++]=i(t[0]+v*n,t[1]+m*n,t[2]+d*n);let h=(d,m,v)=>d+r*(m+a*v),u=new Int32Array(r*a*o).fill(-1),p=[],f=[],x=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let d=0;d<o-1;d++)for(let m=0;m<a-1;m++)for(let v=0;v<r-1;v++){let I=[],S=0;for(let D=0;D<8;D++){let _=l[h(v+(D&1),m+(D>>1&1),d+(D>>2))];I.push(_),_<0&&(S|=1<<D)}if(S===0||S===255)continue;let P=0,w=0,g=0,y=0;for(let[D,_]of x){if(I[D]<0==I[_]<0)continue;let z=I[D]/(I[D]-I[_]);P+=Ft(D&1,_&1,z),w+=Ft(D>>1&1,_>>1&1,z),g+=Ft(D>>2,_>>2,z),y++}u[h(v,m,d)]=p.length/3,p.push(t[0]+(v+P/y)*n,t[1]+(m+w/y)*n,t[2]+(d+g/y)*n)}let M=(d,m,v,I,S)=>{d<0||m<0||v<0||I<0||(S?f.push(d,m,v,d,v,I):f.push(d,v,m,d,I,v))};for(let d=1;d<o-1;d++)for(let m=1;m<a-1;m++)for(let v=1;v<r-1;v++){let I=l[h(v,m,d)]<0;I!==l[h(v+1,m,d)]<0&&M(u[h(v,m-1,d-1)],u[h(v,m,d-1)],u[h(v,m,d)],u[h(v,m-1,d)],I),I!==l[h(v,m+1,d)]<0&&M(u[h(v-1,m,d-1)],u[h(v-1,m,d)],u[h(v,m,d)],u[h(v,m,d-1)],I),I!==l[h(v,m,d+1)]<0&&M(u[h(v-1,m-1,d)],u[h(v,m-1,d)],u[h(v,m,d)],u[h(v-1,m,d)],I)}return{P:new Float32Array(p),I:new Uint32Array(f)}}var $t,Ft,Rt,He,pe,As=jn(()=>{$t=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ft=(i,t,e)=>i+(t-i)*e,Rt=(i,t,e)=>{let n=$t((e-i)/(t-i));return n*n*(3-2*n)},He=(i,t,e,n)=>Ft(i,t,1-Math.exp(-e*n));pe=(i,t,e)=>[Ft(i[0],t[0],e),Ft(i[1],t[1],e),Ft(i[2],t[2],e)]});function km(i,t,e,n){let s=t/i.sx,r=i.a,a=i.b,o=r[0]/i.sx,l=a[0]/i.sx,c=l-o,h=a[1]-r[1],u=a[2]-r[2],p=s-o,f=e-r[1],x=n-r[2],M=$t((p*c+f*h+x*u)/(c*c+h*h+u*u+1e-9));return Math.hypot(p-c*M,f-h*M,x-u*M)-Ft(i.ra,i.rb,M)}function Rf(i){return(t,e,n)=>{let s=9;for(let r of i){let a=km(r,t,e,n),o=r.k,l=o-Math.abs(s-a);s=Math.min(s,a)-(l>0?l*l/(4*o):0)}return s}}function br(i,t,e,n,s=.02){let r=i(t+s,e,n)-i(t-s,e,n),a=i(t,e+s,n)-i(t,e-s,n),o=i(t,e,n+s)-i(t,e,n-s),l=Math.hypot(r,a,o)||1;return[r/l,a/l,o/l]}function Uo(i,t,e,n,s=.07){let r=new Map,a=9,o=i.map(h=>{let u=km(h,t,e,n);return a=Math.min(a,u),u});i.forEach((h,u)=>{let p=Math.exp(-(o[u]-a)/s);r.set(h.bone,Math.max(r.get(h.bone)||0,p))});let l=[...r].sort((h,u)=>u[1]-h[1]).slice(0,4);for(;l.length<4;)l.push([0,0]);let c=l.reduce((h,u)=>h+u[1],0);return{i:l.map(h=>h[0]),w:l.map(h=>h[1]/c)}}function Vm(i,t,e){let n=ch(Af,i),s=ch(Af,Math.min(1,i+.02)),r=ch(Af,Math.max(0,i-.02)),a=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],o=Math.hypot(...a);a=a.map(f=>f/o);let l=[.35,.5,.79],c=l[0]*a[0]+l[1]*a[1]+l[2]*a[2];l=l.map((f,x)=>f-a[x]*c),o=Math.hypot(...l),l=l.map(f=>f/o);let h=[l[1]*a[2]-l[2]*a[1],l[2]*a[0]-l[0]*a[2],l[0]*a[1]-l[1]*a[0]],u=ch($M,i)*t,p=-.1*t*t*(1-i*.4);return{p:[(n[0]+h[0]*u+l[0]*p)*e,n[1]+h[1]*u+l[1]*p,n[2]+h[2]*u+l[2]*p],n:[l[0]*e,l[1],l[2]],t:[a[0]*e,a[1],a[2]],w:[h[0]*e,h[1],h[2]]}}var hh,Ei,wi,Yi,Sr,mn,Do,No,uh,Cf,Gm,fh,Af,$M,ch,dh=jn(()=>{As();hh=[["root",null,0,0,0],["hips","root",0,2.62,-1.35],["spine","hips",0,2.68,-.62],["chest","spine",0,2.62,.2],["neck","chest",0,2.98,.85],["head","neck",0,3.72,1.38],["jaw","head",0,3.51,1.78],["earL","head",.4,4.36,1.5],["earL2","earL",.72,4.56,1.62],["earR","head",-.4,4.36,1.5],["earR2","earR",-.72,4.56,1.62],["tail","hips",0,2.98,-2.02],["tail2","tail",0,3.3,-2.28],["fLu","chest",.5,2.3,.7],["fLl","fLu",.52,1.5,.48],["fLp","fLl",.52,.46,.66],["fRu","chest",-.5,2.3,.7],["fRl","fRu",-.52,1.5,.48],["fRp","fRl",-.52,.46,.66],["hLu","hips",.44,2.42,-1.4],["hLl","hLu",.54,1.5,-1.05],["hLp","hLl",.52,.72,-1.72],["hRu","hips",-.44,2.42,-1.4],["hRl","hRu",-.54,1.5,-1.05],["hRp","hRl",-.52,.72,-1.72]],Ei=Object.fromEntries(hh.map((i,t)=>[i[0],t])),wi=Object.fromEntries(hh.map(i=>[i[0],[i[2],i[3],i[4]]])),Yi=[.272,4.05,2.045],Sr=[0,3.73,2.6],mn=(i,t,e,n,s,r={})=>({bone:Ei[i],a:t,b:e,ra:n,rb:s,sx:r.sx||1,k:r.k||.16,g:r.g||"b"}),Do=[mn("hips",[0,2.62,-1.62],[0,2.64,-1.1],.7,.74,{sx:1.02,g:"t"}),mn("spine",[0,2.64,-1],[0,2.6,-.2],.74,.82,{g:"t"}),mn("chest",[0,2.54,-.1],[0,2.52,.62],.82,.76,{sx:.93,g:"t"}),mn("chest",[0,2.55,.7],[0,2.72,.95],.66,.55,{g:"t"}),mn("neck",[0,2.95,.8],[0,3.55,1.28],.54,.45,{g:"t"}),mn("tail",[0,2.9,-1.95],[0,3.3,-2.28],.15,.11),mn("tail2",[0,3.3,-2.28],[0,3.6,-2.38],.11,.07),mn("head",[0,3.98,1.42],[0,4.02,1.66],.53,.5,{sx:1.08,g:"h"}),mn("head",[-.2,4.17,1.93],[.2,4.17,1.93],.17,.17,{g:"h",k:.12}),mn("head",[.21,3.72,1.68],[.16,3.64,2.02],.29,.22,{g:"h"}),mn("head",[-.21,3.72,1.68],[-.16,3.64,2.02],.29,.22,{g:"h"}),mn("head",[0,3.8,1.93],[0,3.67,2.43],.27,.205,{sx:1.12,g:"h",k:.12})];for(let[i,t]of[[1,"L"],[-1,"R"]]){let e=n=>[n[0]*i,n[1],n[2]];Do.push(mn("f"+t+"u",e([.42,2.45,.66]),e([.5,1.5,.48]),.37,.19,{g:"l"}),mn("f"+t+"l",e([.52,1.5,.48]),e([.52,.46,.66]),.18,.15,{g:"l"}),mn("f"+t+"p",e([.52,.4,.67]),e([.52,.17,.86]),.18,.175,{g:"l",k:.1}),mn("f"+t+"p",e([.42,.13,.96]),e([.42,.12,1.02]),.105,.1,{g:"l",k:.06}),mn("f"+t+"p",e([.62,.13,.96]),e([.62,.12,1.02]),.105,.1,{g:"l",k:.06}),mn("h"+t+"u",e([.38,2.4,-1.4]),e([.54,1.55,-1.05]),.54,.3,{g:"l"}),mn("h"+t+"l",e([.54,1.5,-1.08]),e([.52,.72,-1.7]),.28,.155,{g:"l"}),mn("h"+t+"p",e([.52,.72,-1.7]),e([.52,.18,-1.52]),.15,.17,{g:"l"}),mn("h"+t+"p",e([.52,.16,-1.5]),e([.52,.14,-1.28]),.17,.15,{g:"l",k:.1}))}No=[mn("jaw",[0,3.44,1.76],[0,3.455,2.36],.19,.13,{sx:1.2,g:"j",k:.1})];uh=Do.filter(i=>i.g==="t"),Cf=Rf(Do),Gm=Rf(No),fh=Rf([...uh]);Af=[[.36,4.3,1.46],[.5,4.55,1.52],[.68,4.6,1.66],[.83,4.5,1.78],[.93,4.34,1.85],[.98,4.2,1.87]],$M=[.17,.24,.27,.25,.17,.05],ch=(i,t)=>{let e=i.length-1,n=$t(t)*e,s=Math.min(e-1,Math.floor(n)),r=n-s,a=p=>i[$t(p,0,e)],o=a(s-1),l=a(s),c=a(s+1),h=a(s+2),u=(p,f,x,M)=>.5*(2*f+(x-p)*r+(2*p-5*f+4*x-M)*r*r+(3*f-p-3*x+M)*r*r*r);return Array.isArray(o)?o.map((p,f)=>u(o[f],l[f],c[f],h[f])):u(o,l,c,h)}});function If(i,t,e){let n=Math.abs(i),s=-((t-3.1)*.72+(e-1.04)*.69),r=c=>Math.hypot((t-2.02)/1.18,e-.56)-c*Rt(.24,.46,n)*(1-.25*Rt(.7,1.1,e)),a=Math.min(s,e+1-.42*$t(2.7-t),r(.56)),o=Math.min(s-.02,e+1.25-.5*$t(2.7-t),r(.54)),l=Math.min(s+.03,e+.92-.2*$t(2.7-t),r(.6));return[a,o,l]}function Pf(i,t,e,n,s,r){let a=Math.abs(i),o=i<0?-1:1,l=hs(i*3+9,t*3,e*3),c=hs(i*7,t*7+5,e*7),h;if(s==="ear"){let{u:_t,v:It,inner:C,t:L,w:E}=r,A=Math.abs(It),b=Rt(.62,1,_t),N=Rt(.62,1,A);return h={dark:le.char,light:le.silver,mix:$t(.16+.25*l+.35*N+.25*b),len:.17+.07*N+.045*b,dir:[L[0]+E[0]*It*.7,L[1]+E[1]*It*.7-.25,L[2]+E[2]*It*.7],lift:.32,amp:.028,freq:1.1,dens:3,clump:.11,cl:.58,wid:.62,tipc:pe(le.silver,le.cream,.35*b+.4*N),tipm:.25+.35*Math.max(b,N)},Pn&&(h.mix=$t(.24+.34*l+.3*N+.15*b),h.len*=1.5,h.amp=.045,h.freq=1.3,h.tipc=le.silver),C&&(h.light=le.cream,h.mix=.55,h.len*=.8,h.dens=1.7),_t<.14&&(h.len*=.6+2.5*_t),h}if(s==="jaw"){let _t=Rt(1.9,2.35,e);h={dark:le.tan,light:le.white,mix:.55+.35*l,len:.155+.045*_t,dir:[o*.28*a*4,-1,.1+.25*_t],lift:.38,amp:.03,freq:.9,dens:4,clump:.11,cl:.45,wid:.6,tipc:le.cream,tipm:.4};let It=Pn?1.35*Rt(3.3,3.48,t)*Rt(1.85,2.25,e):Rt(3.38,3.52,t)*Rt(2,2.35,e);h.dark=pe(h.dark,le.rust,.55*It),h.light=pe(h.light,le.peach,.45*It),n[1]>.45&&(h.dens=0);let C=Rt(2.28,2.42,e)*Rt(.24,.12,a)*Rt(3.28,3.4,t);return h.len*=1-.66*C,h.lift*=1-.6*C,h.dir=pe(h.dir,[o*a*3,-1,0],C),h}let u=Rt(-.12,.12,(t-3.52)*.62+(e-1.22)*.78),p=Rt(2.15,1.35,t),f=Rt(.5,.15,t),x=Rt(-.35,-.8,n[1])*Rt(1.35,1.75,t)*Rt(.7,.2,a),M=e>-.4,d={dark:pe(le.ink,le.umber,.45),light:pe(le.grey,le.silver,.25),mix:.12+.3*l+.1*c,len:.21,dir:[i*.25,-.42-.5*a,-1],lift:.42,amp:.03,freq:.9,dens:1.05,clump:.115,cl:.4,wid:.95,tipc:le.silver,tipm:.22};Pn&&(d.dark=pe(le.ink,le.char,.35),d.light=pe(le.grey,le.silver,.35),d.mix=.08+.32*l+.14*c,d.len=.27,d.amp=.046,d.freq=1.3,d.tipm=.26);let m=Rt(.55,1,e)*Rt(3.5,2.3,t);if(e>.55&&(d.dir=[i*.5,-1,-.35*(1-m)],d.len=Pn?.29:.25,d.mix+=(Pn?.02:.1)*m),Pn){let _t=ph(t+(c-.5)*.22,2.36,.21)*Rt(.75,1.05,e)*Rt(.85,.6,a);d.dark=pe(d.dark,pe(le.tan,le.grey,.35),.85*_t),d.light=pe(d.light,le.cream,_t),d.mix=Ft(d.mix,.5,_t),d.tipc=pe(d.tipc,le.cream,_t)}else{let _t=Rt(2.8,1.9,t);d.mix+=.18*_t,d.dark=pe(d.dark,le.brown,.6*_t)}let v={dark:pe(le.tan,le.peach,f*.6+.25*l),light:pe(le.cream,le.tan,.22+f*.4),mix:.3+.45*c,len:.25-.07*f,dir:[(a-.52)*o*.9,-1,(e-(M?.6:-1.4))*.45],lift:.4,amp:.044,freq:1.4,dens:1.75,clump:.105,cl:.6,wid:.85,tipc:le.cream,tipm:.35};if(Pn){let _t=Rt(.75,.2,t);v.dark=pe(le.tan,pe(le.rust,le.brown,.3),_t*.8),v.light=pe(le.white,pe(le.peach,le.rust,.25),.06+_t*.72),v.mix=.42+.4*c,v.len=.29-.06*f,v.amp=.056}let I=$t(p*1+(l-.5)*.35*Rt(0,.5,p)*Rt(1,.5,p)),S=(_t,It,C)=>({...It,dark:pe(_t.dark,It.dark,C),light:pe(_t.light,It.light,C),mix:Ft(_t.mix,It.mix,C),len:Ft(_t.len,It.len,C),dir:Ti(pe(Ti(_t.dir),Ti(It.dir),C)),lift:Ft(_t.lift,It.lift,C),amp:Ft(_t.amp,It.amp,C),freq:Ft(_t.freq,It.freq,C),dens:Ft(_t.dens,It.dens,C),clump:C<.5?_t.clump:It.clump,cl:Ft(_t.cl,It.cl,C),wid:Ft(_t.wid,It.wid,C),tipc:pe(_t.tipc,It.tipc,C),tipm:Ft(_t.tipm,It.tipm,C)});if(h=I<=0?d:S(d,v,I),x>0&&(h={...h,dark:pe(h.dark,pe(le.umber,le.pink,.35),x*.6),len:h.len*(1-.35*x),dens:h.dens*(1-.4*x)}),t<.12&&n[1]<-.5&&(h.dens=0),u<=0)return h;let P=a-Yi[0],w=t-Yi[1],g=e-Yi[2],y=Math.hypot(P,w,g),D=Rt(1.55,1.95,e),_={dark:le.char,light:le.silver,mix:.26+.32*l+.1*c,len:.2,dir:[o*(.25+a),.55,-.35],lift:.55,amp:.022,freq:.8,dens:3.9,clump:.11,cl:.55,wid:.56,tipc:le.silver,tipm:.35};Pn&&(_.light=pe(le.silver,le.cream,.22),_.mix=.4+.36*l+.12*c,_.len=.25,_.amp=.034,_.freq=1.1);let z=Rt(.3,.5,a)*Rt(4.35,4.05,t);_.dir=Ti(pe(_.dir,[o*.35,-1,-.12],z)),_.len=Ft(_.len,.25,z);let W=$t(Math.max(Rt(.36,.17,Math.hypot(P*.85,(w+.03)*1.15,g*.7)),Rt(.26,.12,a)*Rt(4.34,4.2,t)*D*Rt(3.7,3.8,t),.8*Rt(3.86,3.96,t)*Rt(4.2,4.08,t)*Rt(.75,.45,a)*D));_.dark=pe(_.dark,le.ink,W*(Pn?.8:1)),_.light=pe(_.light,pe(le.char,le.grey,.25),W),_.mix=Ft(_.mix,.3+.3*c,W),_.tipm*=1-.75*W,W>.3&&(_.dir=Ti(pe(_.dir,[o*Ft(.1,.95,Rt(.2,.42,a)),Ft(.3,-.45,Rt(.2,.42,a)),-.35],W)),_.len=Ft(_.len,.18,W),_.lift=Ft(_.lift,.42,W));let H=Pn?Rt(1.9,2.1,e)*Rt(.3,.16,a)*Rt(3.7,3.8,t):Rt(2.12,2.36,e)*Rt(.24,.1,a)*Rt(3.78,3.88,t);H>0&&(_.dir=Ti(pe(_.dir,[o*.85,.32,-.25],H)),_.dark=pe(_.dark,Pn?le.ink:le.umber,H),_.light=pe(_.light,Pn?le.char:pe(le.char,le.brown,.5),H),_.len=Ft(_.len,.15,H));let K=t-(4.265+.07*Rt(.1,.45,a)),j=$t((Pn?.95:1.25)*ph(K,.02,Pn?.105:.08)*Rt(.055,.13,a)*Rt(.6,.42,a)*Rt(1.68,1.86,e));_.dark=pe(_.dark,pe(le.grey,le.tan,.6),j),_.light=pe(_.light,pe(le.silver,le.cream,.7),j),_.mix=Ft(_.mix,.36+.4*c,j),_.tipc=pe(_.tipc,le.cream,j),j>.15&&(_.dir=Ti(pe(_.dir,[o*(.55+.9*a),.75-.6*Rt(.25,.55,a),.25],j)),_.len=Ft(_.len,.25,j),_.lift=Ft(_.lift,.5,j),_.dens*=1+.5*j);let st=.55*ph(a,.2,.13)*Rt(4.28,4.4,t)*Rt(1.45,1.8,e);_.dark=pe(_.dark,le.grey,st),_.light=pe(_.light,le.cream,st);let tt=3.8-.08*Rt(.32,.12,a)-.02*Rt(.28,.6,a)-.02*Rt(2.2,2.45,e),ht=Rt(tt+.045,tt-.05,t+(c-.5)*.1)*Rt(1.38,1.72,e);if(_.dark=pe(_.dark,pe(le.tan,le.cream,.35),ht),_.light=pe(_.light,le.white,ht),_.mix=Ft(_.mix,.36+.4*l,ht),_.tipc=pe(_.tipc,le.cream,ht),ht>0){let _t=Rt(2.02,2.3,e);_.dir=Ti(pe(_.dir,[o*(.18+.42*_t),-1,.02+.18*_t],ht)),_.len=Ft(_.len,.215,ht),_.lift=Ft(_.lift,.4,ht),_.amp=Ft(_.amp,.03,ht)}let at=$t((Pn?1.15:1)*ph(Math.hypot(a-.15,(t-3.55)*1.1,(e-2.48)*(Pn?.7:.9)),0,Pn?.29:.2))*(.6+.6*c)*(Pn?.72*Rt(3.8,3.62,t+(c-.5)*.1):1);_.dark=pe(_.dark,le.rust,$t(at)),_.light=pe(_.light,pe(le.rust,le.peach,.6),$t(at*.9)),_.tipm*=1-.7*$t(at);let pt=Rt(2.12,2.32,e)*Rt(.26,.12,a)*Rt(3.74,3.6,t);_.dir=Ti(pe(_.dir,[o*(1.15+1.2*a),-1,.08],pt)),_.len*=1-.5*pt*Rt(.17,.05,a),_.lift=Ft(_.lift,.3,pt),_.dens*=1+.9*pt,_.wid=Ft(_.wid,.4,pt),pt>.4&&(_.clump=.06,_.cl=.35);let Ct=Math.hypot(i/1.25,t-Sr[1],e-Sr[2]);if(_.len*=Ft(.22,1,Rt(.12,.26,y))*(1-.55*Rt(.02,.1,w)*Rt(.3,.2,w)*Rt(.22,.1,Math.abs(P))*Rt(1.8,1.95,e))*Ft(Ft(.35,.62,pt),1,Rt(.17,.34,Ct)),(y<.115||Ct<.118)&&(_.dens=0),y<.34){let _t=Rt(.34,.18,y);_.dir=Ti(pe(_.dir,[o*P/y,w/y,-.2],_t))}return e>1.9&&n[1]<-.72&&a<.15&&e<2.5&&(_.dens=0),u>=1?_:S(h,_,u)}function Xm(){let i=[],t=(e,n,s,r,a,o)=>{let l=xa(e,s,r,a),c=l.P.length/3,h=new Float32Array(c*3),u=new Uint16Array(c*4),p=new Float32Array(c*4);for(let f=0;f<c;f++){let x=[l.P[f*3],l.P[f*3+1],l.P[f*3+2]];h.set(br(e,...x),f*3);let M=Uo(n,...x);u.set(M.i,f*4),p.set(M.w,f*4)}i.push({...l,N:h,SI:u,SW:p,kind:o})};t(Cf,Do,[-1.12,-.1,-2.65],[1.12,4.75,2.8],.07,"body"),t(Gm,No,[-.35,3.2,1.45],[.35,3.9,2.65],.04,"jaw");for(let e of[1,-1]){let r=[],a=[],o=[],l=[],c=[],h=[],u=Ei[e>0?"earL":"earR"],p=Ei[e>0?"earL2":"earR2"];for(let M of[1,-1])for(let d=0;d<=16;d++)for(let m=0;m<=10;m++){let v=d/16,I=m/10*2-1,S=Vm(v,I,e),P=M*.022*(1-I*I*.8);r.push(...S.p.map((D,_)=>D+S.n[_]*P)),a.push(...S.n.map(D=>D*M)),o.push({u:v,v:I,inner:M<0,t:S.t,w:S.w});let w=Ei.head,g=Rt(0,.16,v),y=Rt(.32,.62,v);l.push(w,u,p,0),c.push(1-g,g*(1-y),g*y,0)}let f=11,x=17*f;for(let M=0;M<2;M++)for(let d=0;d<16;d++)for(let m=0;m<10;m++){let v=M*x+d*f+m;M===0==e>0?h.push(v,v+f,v+1,v+1,v+f,v+f+1):h.push(v,v+1,v+f,v+1,v+f+1,v+f)}i.push({P:new Float32Array(r),N:new Float32Array(a),I:new Uint32Array(h),SI:new Uint16Array(l),SW:new Float32Array(c),X:o,kind:"ear"})}return i}async function qm(i,t,e=7,n){let s=oi(e),r=[],a=0;for(let f of i){let{P:x,I:M,N:d}=f;f.dens=new Float32Array(x.length/3),f.ao=new Float32Array(x.length/3);for(let m=0;m<f.dens.length;m++){let v=[x[m*3],x[m*3+1],x[m*3+2]],I=[d[m*3],d[m*3+1],d[m*3+2]];f.dens[m]=Pf(...v,I,f.kind,f.X&&f.X[m]).dens,f.ao[m]=f.kind==="ear"?f.X[m].inner?.9:1:e_(v,I),n&&m%700===0&&await n()}for(let m=0;m<M.length;m+=3){let v=M[m]*3,I=M[m+1]*3,S=M[m+2]*3,P=[x[I]-x[v],x[I+1]-x[v+1],x[I+2]-x[v+2]],w=[x[S]-x[v],x[S+1]-x[v+1],x[S+2]-x[v+2]],g=.5*Math.hypot(P[1]*w[2]-P[2]*w[1],P[2]*w[0]-P[0]*w[2],P[0]*w[1]-P[1]*w[0]),y=(f.dens[M[m]]+f.dens[M[m+1]]+f.dens[M[m+2]])/3;a+=g*y,r.push([a,f,m])}}let o=new Float32Array(t*12),l=new Uint8Array(t*8),c=new Int8Array(t*4),h=new Uint8Array(t*8),u=0,p=0;for(;u<t&&p++<t*2;){n&&p%500===0&&await n();let f=s()*a,x=0,M=r.length-1;for(;x<M;){let wt=x+M>>1;r[wt][0]<f?x=wt+1:M=wt}let[,d,m]=r[x],v=d.I[m],I=d.I[m+1],S=d.I[m+2],P=s(),w=s();P+w>1&&(P=1-P,w=1-w);let g=1-P-w,y=(wt,Bt,Ht)=>wt[v*Bt+Ht]*g+wt[I*Bt+Ht]*P+wt[S*Bt+Ht]*w,D=[y(d.P,3,0),y(d.P,3,1),y(d.P,3,2)],_=Ti([y(d.N,3,0),y(d.N,3,1),y(d.N,3,2)]),z=d.X&&{u:d.X[v].u*g+d.X[I].u*P+d.X[S].u*w,v:d.X[v].v*g+d.X[I].v*P+d.X[S].v*w,inner:d.X[v].inner,t:d.X[v].t,w:d.X[v].w},W=Pf(...D,_,d.kind,z);if(W.dens<=0)continue;let H=W.clump,K=Math.floor(D[0]/H),j=Math.floor(D[1]/H),st=Math.floor(D[2]/H),tt=9,ht=D,at=.5;for(let wt=-1;wt<2;wt++)for(let Bt=-1;Bt<2;Bt++)for(let Ht=-1;Ht<2;Ht++){let F=K+wt,T=j+Bt,ot=st+Ht,Nt=[(F+ga(F,T,ot))*H,(T+ga(F+71,T,ot))*H,(ot+ga(F,T+37,ot))*H],St=(Nt[0]-D[0])**2+(Nt[1]-D[1])**2+(Nt[2]-D[2])**2;St<tt&&(tt=St,ht=Nt,at=ga(F+5,T+11,ot+3))}let pt=at*7.13%1,Ct=at*13.7%1,_t=at*29.3%1,It=W.dir,C=It[0]*_[0]+It[1]*_[1]+It[2]*_[2];{let wt=Math.hypot(...It);It=It.map((Ht,F)=>(Ht-_[F]*Math.min(C,0))/wt);let Bt=Math.hypot(...It);Bt<.35&&(It=It.map(Ht=>Ht/(Bt+1e-6)*.35))}let L=[_[1]*It[2]-_[2]*It[1],_[2]*It[0]-_[0]*It[2],_[0]*It[1]-_[1]*It[0]],E=(pt-.5)*(d.kind==="body"&&D[1]<3.4?.72:.9)+(s()-.5)*.38,A=Math.cos(E),b=Math.sin(E);It=[0,1,2].map(wt=>It[wt]*A+L[wt]*b);let N=s()<.05,Z=$t(W.lift+(Ct-.5)*.3+(s()-.5)*.22+(N?.25:0),.08,1),et=W.len*(.72+.35*_t+.3*s())*(N?1.2:1),it=Math.sqrt(1-Z*Z*.8),Dt=N?.15:W.cl*(.75+.4*s()),ft=[0,1,2].map(wt=>ht[wt]-D[wt]),Et=ft[0]*_[0]+ft[1]*_[1]+ft[2]*_[2];ft=ft.map((wt,Bt)=>wt-_[Bt]*Et);let U=[0,1,2].map(wt=>(_[wt]*(Z*.75+.18)+It[wt]*.3)*et),J=[0,1,2].map(wt=>(It[wt]*it+_[wt]*Z*.62)*et+ft[wt]*Dt),k=$t(W.mix+(at-.5)*(d.kind==="body"&&D[1]<3.4?.26:.42)+(s()-.5)*.66),$=.86+.28*s(),nt=pe(W.dark,W.light,Rt(.15,.85,k)).map(wt=>wt*$),gt=pe(nt,W.tipc,W.tipm*(.3+.9*s())*(k>.25?1:.45));o.set([D[0],D[1],D[2],s()],u*12),o.set([...U,.0062*W.wid*(.75+.5*s())],u*12+4),o.set([...J,W.amp*(.6+.7*Ct)],u*12+8);let ct=wt=>Math.round(255*Math.sqrt($t(wt)));l.set([...nt.map(ct),Math.round(255*$t(y(d.ao,1,0)*(1.05-.55*Math.sqrt(tt)/H))),...gt.map(ct),Math.round(255*((at*5.3+s()*.1)%1))],u*8);let rt=d.kind==="body"?fh(...D):9,O=0;rt<.1&&If(...D).forEach((wt,Bt)=>{wt>0&&(O|=1<<Bt)}),d.kind==="body"&&t_(...D)>0&&D[2]>-2.05&&(O|=4);let Wt=z&&z.inner?Ti([_[0]+Math.sign(D[0])*.9,_[1]+.9,_[2]*.4]):_;c.set([...Wt.map(wt=>Math.round(wt*127)),O],u*4);let Ot=new Map;for(let[wt,Bt]of[[v,g],[I,P],[S,w]])for(let Ht=0;Ht<4;Ht++){let F=d.SW[wt*4+Ht]*Bt;F>0&&Ot.set(d.SI[wt*4+Ht],(Ot.get(d.SI[wt*4+Ht])||0)+F)}let xt=[...Ot].sort((wt,Bt)=>Bt[1]-wt[1]).slice(0,4),At=xt.reduce((wt,Bt)=>wt+Bt[1],0);xt.forEach(([wt,Bt],Ht)=>{h[u*8+Ht]=wt,h[u*8+4+Ht]=Math.round(255*Bt/At)}),o[u*12+3]=o[u*12+3]*.999+Math.round(W.freq*4),u++}return{F:o,K:l,NN:c,BB:h,count:u,cut:new Uint8Array(t).fill(255)}}function Ym(i){let t=i.P.length/3,e=new Float32Array(t*3);for(let n=0;n<t;n++){let s=[i.P[n*3],i.P[n*3+1],i.P[n*3+2]],r=[i.N[n*3],i.N[n*3+1],i.N[n*3+2]],a=Pf(...s,r,i.kind,i.X&&i.X[n]),o=pe(a.dark,a.light,a.mix*.6).map(l=>l*.62*(.35+.65*i.ao[n]));i.kind==="jaw"&&r[1]>.35&&(o=Cn(r[1]>.8?3808286:1051660)),i.kind==="body"&&s[2]>2.3&&s[1]<3.6&&Math.abs(s[0])<.2&&(o=Cn(s[1]<3.52?1182989:3810330)),i.kind==="body"&&s[2]>1.9&&r[1]<-.55&&Math.abs(s[0])<.17&&s[1]>3.4&&(o=Cn(2757911)),s[1]<.12&&r[1]<-.5&&(o=Cn(1709588)),Math.hypot(Math.abs(s[0])-Yi[0],s[1]-Yi[1],s[2]-Yi[2])<.17&&(o=Cn(854538)),Math.hypot(s[0]/1.3,s[1]-Sr[1]+.03,s[2]-Sr[2])<.2&&(o=Cn(1839888)),e.set(o,n*3)}return e}var le,Ti,ph,t_,Pn,Wm,e_,Lf=jn(()=>{As();dh();le={ink:Cn(2762277),char:Cn(4538430),grey:Cn(8025458),silver:Cn(10722195),cream:Cn(14470071),white:Cn(15458257),tan:Cn(12755082),peach:Cn(12421740),rust:Cn(10706991),brown:Cn(5521455),umber:Cn(3812644),pink:Cn(12159616)},Ti=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},ph=(i,t,e)=>Math.exp(-(((i-t)/e)**2));t_=(i,t,e)=>e<-.8&&t>2?1:-1,Pn=0,Wm=i=>{Pn=i==="boy"?1:0};e_=(i,t)=>{let e=1;for(let[n,s]of[[.18,.5],[.45,.5],[.95,.42]]){let r=Cf(i[0]+t[0]*n,i[1]+t[1]*n,i[2]+t[2]*n);e*=1-s*$t((n-r)/n*1)}return e}});function Km(i,t){let e=new yo,n=[],s=[];for(let c=0;c<=t;c++)if(n.push(c/t,-1,0,c/t,1,0),c<t){let h=c*2;s.push(h,h+1,h+2,h+2,h+1,h+3)}e.setAttribute("position",new ye(n,3)),e.setIndex(s);let r=new pr(i.F,12),a=new pr(i.K,8),o=new pr(i.BB,8);e.setAttribute("aRoot",new ki(r,4,0)),e.setAttribute("aCtrl",new ki(r,4,4)),e.setAttribute("aTip",new ki(r,4,8)),e.setAttribute("aC0",new ki(a,4,0,!0)),e.setAttribute("aC1",new ki(a,4,4,!0)),e.setAttribute("aN",new Os(i.NN,4,!1)),e.setAttribute("aBi",new ki(o,4,0)),e.setAttribute("aBw",new ki(o,4,4,!0));let l=new Os(i.cut,1,!0);return l.setUsage(nf),e.setAttribute("aCut",l),e.instanceCount=i.count,e}function Jm(i){return new Si({lights:!0,side:Le,uniforms:th.merge([Zt.lights,{uB:{value:Array.from({length:i},()=>new _e)},uOutfit:{value:0},uSway:{value:new X},uKeep:{value:0},uSleek:{value:0},uShort:{value:1.4},uWide:{value:1},uPx:{value:.001},uSun:{value:new X(.5,.8,.4)},uSunC:{value:new se(3,2.8,2.5)},uSky:{value:new se(.8,.85,.9)},uGnd:{value:new se(.45,.36,.28)},uFill:{value:new se(.3,.35,.4)},uWet:{value:0},uPet:{value:new Be(0,0,0,0)}}]),vertexShader:`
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
}`})}var Qm=jn(()=>{cs()});function mh(i,t,e=6,n=3){let s=new Ae,r=(o,l,c=22)=>{let h=[],u=[],p=[];for(let M=0;M<=c;M++){let d=M/c,m=o(d),v=o(Math.min(1,d+.01)),I=o(Math.max(0,d-.01)),S=new X().subVectors(v.p,I.p).normalize(),P=v.w||new X(0,0,1),w=l*(m.k??1);for(let g=0;g<5;g++){let y=g/4*2-1,D=m.p.clone().addScaledVector(m.w,y*w*.5);if(D.addScaledVector(new X().crossVectors(S,m.w),(1-y*y)*l*.07),h.push(D.x,D.y,D.z),u.push(d,g/4),M<c&&g<4){let _=M*5+g;p.push(_,_+5,_+1,_+1,_+5,_+6)}}}let f=new ze;f.setAttribute("position",new ye(h,3)),f.setAttribute("uv",new ye(u,2)),f.setIndex(p),f.computeVertexNormals();let x=new Qt(f,t);x.castShadow=x.receiveShadow=!0,s.add(x)};for(let o=0;o<e;o++){let l=o/e*Math.PI*2+.3,c=i*(.85+.12*Math.sin(o*2.4)),h=i*(.34+.1*Math.sin(o*1.7+1)),u=new X(Math.cos(l),0,Math.sin(l)),p=new X(-u.z,.15*Math.sin(o),u.x).normalize();r(f=>{let x=(1-Math.cos(f*Math.PI*2))/2;return{p:u.clone().multiplyScalar(c*Math.pow(x,.75)).add(new X(0,h*x*(Math.sin(f*Math.PI*2)*.9+.95)*.62+i*.04,0)),w:p,k:.36+.64*Math.min(1,x*1.6)}},i*.6,30)}for(let o=0;o<n;o++){let l=o/n*Math.PI*2+1.1,c=new X(Math.cos(l),0,Math.sin(l)),h=new X(-c.z,0,c.x);r(u=>({p:c.clone().multiplyScalar(i*1.25*u).add(new X(0,i*(.05+.07*u*(1+Math.sin(u*6+o))),0)),w:h,k:.4+.6*u}),i*.5)}let a=new Qt(new en(i*.17,14,10),t);return a.scale.set(1.1,.85,1),a.position.y=i*.13,s.add(a),s}function $m(i,t){let n=(g,y,D)=>fh(g,y,D)-.135,s=xa(n,[-1.2,1.4,-1.5],[1.2,3.75,1.75],.06),r=s.P.length/3,a=new Float32Array(r*3),o=new Uint16Array(r*4),l=new Float32Array(r*4),c=[0,1,2].map(()=>new Float32Array(r));for(let g=0;g<r;g++){let y=[s.P[g*3],s.P[g*3+1],s.P[g*3+2]];a.set(br(n,...y,.04),g*3);let D=Uo(uh,...y,.14);o.set(D.i,g*4),l.set(D.w,g*4),If(...y).forEach((_,z)=>c[z][g]=_-.01)}let h=(g,y,D,_)=>{let z=new ze;z.setAttribute("position",new Oe(s.P,3)),z.setAttribute("normal",new Oe(a,3)),z.setAttribute("skinIndex",new Oe(o,4)),z.setAttribute("skinWeight",new Oe(l,4)),z.setAttribute("aD",new Oe(c[g],1));let W=[];for(let st=0;st<s.I.length;st+=3)Math.max(c[g][s.I[st]],c[g][s.I[st+1]],c[g][s.I[st+2]])>-.02&&W.push(s.I[st],s.I[st+1],s.I[st+2]);z.setIndex(W);let H=new un({roughness:_,side:Le,envMapIntensity:.7}),K=g===0?r_():null;H.onBeforeCompile=st=>{st.uniforms.tP={value:y},K&&(st.uniforms.tL={value:K}),st.vertexShader=st.vertexShader.replace("#include <common>",`#include <common>
attribute float aD;varying float vD;varying vec3 vB,vBN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vD=aD;vB=position;vBN=normal;`),st.fragmentShader=st.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tP;`+(K?"uniform sampler2D tL;":"")+"varying float vD;varying vec3 vB,vBN;float wn(vec3 p){return sin(p.x*5.+sin(p.z*4.)*1.4)*sin(p.y*6.+p.z*3.)+.5*sin(p.z*11.+p.y*7.+p.x*4.);}").replace("#include <map_fragment>",`if(vD<0.)discard;vec2 uc=vec2(vB.z,abs(atan(vB.x,vB.y-2.55))*.85)*${g===0?"1.5":g===1?".62":".80"},uf=vec2(vB.x,-vB.y+.35)*${g===0?"1.5":g===1?".62":".70"}${g===2?"+vec2(.225,.80)":""};float fw=smoothstep(.55,.72,vBN.z);
    vec3 pc=mix(texture2D(tP,vec2(uc.x,-uc.y)).rgb,texture2D(tP,vec2(uf.x,-uf.y)).rgb,fw);${D}
    ${K?"vec2 lu=vec2(.5-vB.x/1.35,.5+(vB.z+.28)/.72);if(vB.y>2.7&&lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){vec4 l=texture2D(tL,vec2(lu.x,lu.y));pc=mix(pc,l.rgb,l.a);}":""}
    diffuseColor.rgb=pc*(gl_FrontFacing?1.:.55);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.02,w0=wn(vB);vec3 gw=vec3(wn(vB+vec3(e,0,0))-w0,wn(vB+vec3(0,e,0))-w0,wn(vB+vec3(0,0,e))-w0)/e;gw+=vec3(0.,0.,0.);float edge=smoothstep(.02,.0,abs(vD-.13));normal=normalize(normal-(viewMatrix*vec4(gw,0.)).xyz*.022);}`)},H.customProgramCacheKey=()=>"cloth"+g;let j=i(z,H);return j.castShadow=j.receiveShadow=!0,j},u=[0,1,2].map(()=>new Ae);u[0].add(h(0,n_(),"float q=vD;vec3 wh=vec3(.72,.69,.67),bk=vec3(.012,.011,.016);pc=q<.035?wh:q<.075?bk:q<.115?wh:q<.150?bk:pc;",.85)),u[1].add(h(1,i_(),"pc=vD<.03?vec3(.02):pc;",.9)),u[2].add(h(2,jm(),"pc=mix(vec3(.74,.72,.70),pc,smoothstep(.03,.06,vD));",.8));let p=new un({color:15131873,roughness:.55,transparent:!0,opacity:.62,side:Le,depthWrite:!0,envMapIntensity:.9}),f=s_(),x=new un({map:f,color:15000287,roughness:.7,transparent:!0,alphaTest:.12,side:Le}),M=(g,y,D,_,z,W=.14)=>{let H=[],K=[],j=[],st=[],tt=[];for(let pt=0;pt<=g;pt++)for(let Ct=0;Ct<=y;Ct++){let _t=D(pt/g,Ct/y);H.push(..._t.p),K.push(..._(pt/g,Ct/y));let It=Uo(uh,..._t.b,W);if(st.push(...It.i),tt.push(...It.w),pt<g&&Ct<y){let C=pt*(y+1)+Ct;j.push(C,C+y+1,C+1,C+1,C+y+1,C+y+2)}}let ht=new ze;ht.setAttribute("position",new ye(H,3)),ht.setAttribute("uv",new ye(K,2)),ht.setAttribute("skinIndex",new cr(st,4)),ht.setAttribute("skinWeight",new ye(tt,4)),ht.setIndex(j),ht.computeVertexNormals();let at=i(ht,z);return at.castShadow=at.receiveShadow=!0,at},d=(g,y,D)=>{let _=1.5;for(let z=0;z<40;z++){let W=n(_,g,y)-.01;if(W<.004)break;_-=Math.max(.01,W*.8)}return[Math.max(_,.05)*D,g,y]};for(let g of[1,-1])for(let y of[0,1]){let D=y?.3:.4;u[2].add(M(150,5,(_,z)=>{let W=Ft(-.75,3.75,_),H=.63,K=d(2.02+1.18*H*Math.sin(W),.56+H*Math.cos(W),g),j=br(n,...K,.04),st=[0,Math.sin(W),Math.cos(W)],tt=Math.sin(Math.PI*_)**.5,ht=Math.sin(_*62+y*1.7)*.075*z+Math.sin(_*27+y)*.05*z,at=D*tt*z;return{b:K,p:K.map((pt,Ct)=>pt+j[Ct]*(at*.85+ht*.35+.005)-st[Ct]*at*(.1+y*.22)+(Ct===0?0:(Ct===1?Math.cos(W):-Math.sin(W))*ht)-(Ct===1?at*z*.25:0))}},(_,z)=>[_*9,1-z],p))}let m=(g,y)=>{let D=.4,_=[Math.sin(y),Math.cos(y)];for(let z=0;z<30;z++){let W=n(_[0]*D,2.6+_[1]*D,g);if(W>-.004)break;D-=W*.8}return D};u[2].add(M(96,4,(g,y)=>{let D=g*Math.PI*2,_=[0,.72,.69],z=[1,0,0],W=[0,.69,-.72],H=[0,3.02,.98],K=.3,j=[0,1,2].map(tt=>z[tt]*Math.sin(D)+W[tt]*Math.cos(D));for(let tt=0;tt<30;tt++){let ht=n(H[0]+j[0]*K,H[1]+j[1]*K,H[2]+j[2]*K);if(ht>-.004)break;K-=ht*.8}let st=H.map((tt,ht)=>tt+j[ht]*K);return{b:st,p:st.map((tt,ht)=>tt+j[ht]*(.045+.13*y+.018*y*Math.sin(g*70))-_[ht]*(.34*y-.1))}},(g,y)=>[g*3.4,1-y],x));let v=(g,y,D,_,z,W)=>M(170,12,(H,K)=>{let j=Ft(-2.2,2.2,H),st=z-y*K,tt=Math.max(st,-1.55),ht=Math.max(m(tt,j),.8)+g*K*(1.1-.35*Math.cos(j))+.03,at=Math.sin(j*17+W)*.055*K+Math.sin(j*29+W*2)*.03*K,pt=.34*K*K*(.6+.4*Math.cos(j));return{b:[Math.sin(j)*.7,2.6+Math.cos(j)*.7,tt],p:[Math.sin(j)*(ht+at),2.6+Math.cos(j)*(ht+at)-pt,st-at*.3]}},(H,K)=>[H*_[0],K*_[1]],D,.2),I=new un({map:jm(),roughness:.8,side:Le});u[2].add(v(.2,1.22,I,[2.6,.7],-.74,0),v(.3,1.42,p,[1,1],-.72,1.3),v(.1,.17,x,[5,-1],-.66,.6));let S=new wn({color:15044518,roughness:.34,sheen:.6,sheenColor:new se(1,.8,.85),side:Le}),P=mh(.5,S,4,2),w=m(-.72,0);return P.rotation.x=-.45,P.position.set(0,2.6+w+.1-2.68,-.72+.62),P.userData.bone="spine",u[2].userData.bow=P,u}var Fo,Zm,n_,i_,jm,s_,r_,Df=jn(()=>{cs();As();dh();Lf();Fo=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new _i(n);return s.colorSpace=xn,s.wrapS=s.wrapT=Mi,s.anisotropy=4,s},Zm=(i,t,e,n,s,r,a)=>{for(let o of[-t,0,t])for(let l of[-e,0,e])n+o>-r&&n+o<t+r&&s+l>-r&&s+l<e+r&&(i.save(),i.translate(n+o,s+l),a(i),i.restore())},n_=()=>Fo(256,256,(i,t,e)=>{i.fillStyle="#dfa3aa",i.fillRect(0,0,t,e);let n=oi(3);for(let s=0;s<900;s++)i.fillStyle=`rgba(${n()<.5?255:150},${n()<.5?205:90},${n()<.5?210:100},.07)`,i.fillRect(n()*t,n()*e,14*n(),2);i.fillStyle="rgba(120,62,72,.62)";for(let s=0;s<16;s++)for(let r=0;r<16;r++)i.beginPath(),i.arc(r*16+(s&1?8:0)+4,s*16+8,2.6,0,7),i.fill()}),i_=()=>Fo(1024,1024,(i,t,e)=>{i.fillStyle="#17161a",i.fillRect(0,0,t,e);let n=oi(11);i.globalAlpha=.08;for(let a=0;a<4e3;a++)i.fillStyle=n()<.5?"#fff":"#000",i.fillRect(n()*t,n()*e,3,1);i.globalAlpha=1;let s=[],r=0;for(;s.length<24&&r++<4e3;){let a=[n()*t,n()*e,46+34*n()];s.every(o=>{let l=Math.min(Math.abs(a[0]-o[0]),t-Math.abs(a[0]-o[0])),c=Math.min(Math.abs(a[1]-o[1]),e-Math.abs(a[1]-o[1]));return Math.hypot(l,c)>a[2]+o[2]+14})&&s.push(a)}for(let[a,o,l]of s){let c=n()*7;Zm(i,t,e,a,o,l,h=>{h.rotate(c);for(let p=0;p<11;p++){h.rotate(Math.PI*2/11);let f=h.createLinearGradient(0,0,0,-l);f.addColorStop(0,"#cfccc4"),f.addColorStop(.5,"#faf8f2"),f.addColorStop(1,"#eeeae2"),h.fillStyle=f,h.beginPath(),h.ellipse(0,-l*.62,l*.17,l*.4,0,0,7),h.fill()}let u=h.createRadialGradient(-l*.06,-l*.06,1,0,0,l*.26);u.addColorStop(0,"#ffd95c"),u.addColorStop(1,"#d99a1c"),h.fillStyle=u,h.beginPath(),h.arc(0,0,l*.25,0,7),h.fill()})}}),jm=()=>Fo(1024,1024,(i,t,e)=>{i.fillStyle="#ebe4e0",i.fillRect(0,0,t,e),i.fillStyle="rgba(236,160,170,.55)";for(let s=0;s<32;s++)for(let r=0;r<32;r++)i.beginPath(),i.arc(r*32+(s&1?16:0),s*32+8,2.6,0,7),i.fill();let n=(s,r,a,o,l,c,h)=>Zm(i,t,e,s,r,190,u=>{u.rotate(a),u.fillStyle=h,u.beginPath(),u.ellipse(0,0,96,126,0,0,7),u.fill(),u.strokeStyle=o,u.lineWidth=5,u.beginPath();for(let p=0;p<=240;p++){let f=p/240*Math.PI*2,x=1+.055*Math.sin(f*18);u.lineTo(100*x*Math.sin(f),132*x*Math.cos(f))}u.stroke();for(let p of[1,-1])u.beginPath(),u.moveTo(0,-136),u.bezierCurveTo(p*50,-180,p*62,-120,0,-136),u.stroke();u.fillStyle=c,u.beginPath(),u.moveTo(-46,14),u.lineTo(46,14),u.lineTo(34,72),u.lineTo(-34,72),u.fill(),u.strokeStyle="rgba(255,255,255,.75)",u.lineWidth=4;for(let p=-3;p<4;p++)u.beginPath(),u.moveTo(p*12,16),u.lineTo(p*9.5,70),u.stroke();u.fillStyle=l;for(let[p,f,x]of[[-26,4,24],[26,4,24],[0,4,28],[-14,-20,22],[14,-20,22],[0,-38,17]])u.beginPath(),u.arc(p,f,x,0,7),u.fill();u.fillStyle="rgba(255,255,255,.35)",u.beginPath(),u.ellipse(-12,-24,14,7,-.5,0,7),u.fill(),u.fillStyle="#e0506e",u.beginPath(),u.arc(0,-62,13,0,7),u.fill()});n(230,250,.08,"#e8929c","#8fd3c9","#f0b7c0","rgba(255,255,255,.9)"),n(720,190,-.1,"#e6c65c","#e97f9f","#f4e3a0","rgba(214,240,232,.9)"),n(480,700,.05,"#7fcfc4","#f0a9b8","#ecd17a","rgba(253,238,205,.9)"),n(960,690,-.06,"#e8929c","#f2dc8a","#a8dcd2","rgba(255,236,240,.9)")}),s_=()=>Fo(512,128,(i,t,e)=>{i.clearRect(0,0,t,e),i.fillStyle="rgba(250,250,248,.38)",i.fillRect(0,0,t,e-14),i.strokeStyle="rgba(255,255,255,.95)",i.fillStyle="rgba(255,255,255,.95)",i.lineWidth=4;for(let n=0;n<8;n++){let s=n*64+32;i.beginPath(),i.arc(s,e-16,30,0,Math.PI),i.stroke();for(let r=0;r<6;r++)i.beginPath(),i.ellipse(s+15*Math.cos(r*1.047),52+15*Math.sin(r*1.047),10,5,r*1.047,0,7),i.fill();i.beginPath(),i.arc(s,52,4,0,7),i.fill(),i.beginPath(),i.moveTo(s-32,20),i.quadraticCurveTo(s,34,s+32,20),i.stroke()}i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=1;for(let n=-20;n<80;n++)i.beginPath(),i.moveTo(n*8,0),i.lineTo(n*8+e,e),i.moveTo(n*8+e,0),i.lineTo(n*8,e),i.stroke()}),r_=()=>{let i=Fo(512,256,(t,e,n)=>{t.clearRect(0,0,e,n),t.font='900 132px "Arial Black",Impact,sans-serif',t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="#fff",t.strokeText("SUGAR",e/2,n/2,490),t.fillStyle="#17151a",t.fillText("SUGAR",e/2,n/2,490)});return i.wrapS=i.wrapT=xi,i}});async function Nf({count:i=9e4,seg:t=6,progress:e=async()=>{},coat:n="sugar",pause:s}={}){let r=new Ae,a=[],o={};hh.forEach(([G,q],dt)=>{let Y=new ea;Y.name=G,a.push(Y),o[G]=Y;let vt=wi[G];if(q){let Tt=wi[q];Y.position.set(vt[0]-Tt[0],vt[1]-Tt[1],vt[2]-Tt[2]),o[q].add(Y)}else r.add(Y)});let l=Object.fromEntries(Object.entries(o).map(([G,q])=>[G,q.position.clone()]));r.updateMatrixWorld(!0);let c=new Ka(a);await e(.08);let h=(n0||(n0=Xm())).map(G=>({...G}));await e(.3);let u=new Ae;u.add(r);let p=(G,q)=>{let dt=new Ya(G,q);return dt.bind(c,new _e),dt.frustumCulled=!1,u.add(dt),dt},f=new un({vertexColors:!0,roughness:.95,envMapIntensity:.35});await e(.34),Wm(n);let x=await qm(h,i,n==="boy"?23:7,s);await e(.8);let M=h.map(G=>{let q=new ze;q.setAttribute("position",new Oe(G.P,3)),q.setAttribute("normal",new Oe(G.N,3)),q.setAttribute("color",new Oe(Ym(G),3)),q.setAttribute("skinIndex",new Oe(G.SI,4)),q.setAttribute("skinWeight",new Oe(G.SW,4)),q.setIndex(new Oe(G.I,1));let dt=p(q,f);return dt.castShadow=!0,dt.receiveShadow=!0,dt}),d=Jm(a.length),m=new Qt(Km(x,t),d);m.frustumCulled=!1,m.receiveShadow=!0,u.add(m);let v=(G,q,dt,Y,vt)=>(Math.hypot((G-Y[0])/vt[0],(q-Y[1])/vt[1],(dt-Y[2])/vt[2])-1)*Math.min(...vt),I=(G,q,dt)=>{let Y=Math.max(dt-Math.abs(G-q),0);return Math.min(G,q)-Y*Y/(4*dt)},S=(G,q,dt)=>{let Y=Math.abs(G),vt=v(G,q,dt,[0,.015,0],[.15,.105,.13]);return vt=I(vt,v(Y,q,dt,[.078,-.012,.045],[.078,.078,.085]),.03),vt=I(vt,v(G,q,dt,[0,-.065,.045],[.055,.06,.065]),.05),vt=Math.max(vt,-v(Y,q,dt,[.082,-.012,.125],[.034,.03,.06])),vt=Math.max(vt,-v(Y,q,dt,[.128,-.035,.09],[.05,.014,.05])),vt=Math.max(vt,-v(G,q,dt,[0,-.05,.135],[.007,.08,.035])),vt+.0016*(hs(G*90,q*90,dt*90)-.5)},P=xa(S,[-.19,-.19,-.17],[.19,.16,.19],.0085),w=new Float32Array(P.P.length),g=new Float32Array(P.P.length);for(let G=0;G<P.P.length;G+=3){let q=P.P[G],dt=P.P[G+1],Y=P.P[G+2];w.set(br(S,q,dt,Y,.004),G);let Tt=1-.9*Math.max(Rt(.045,.02,Math.hypot(Math.abs(q)-.082,dt+.012))*Rt(.13,.09,Y),Rt(.02,0,Math.abs(dt+.035))*Rt(.1,.13,Math.abs(q)));g.set([.007*Tt,.0062*Tt,.0062*Tt],G)}let y=new ze;y.setAttribute("position",new Oe(P.P,3)),y.setAttribute("normal",new Oe(w,3)),y.setAttribute("color",new Oe(g,3)),y.setIndex(new Oe(P.I,1));let D=new Qt(y,new wn({vertexColors:!0,roughness:.62,clearcoat:.35,clearcoatRoughness:.42,envMapIntensity:.55}));D.position.copy(Er(Sr,wi.head)).add(In(0,-.005,.02)),D.rotation.x=-.12,o.head.add(D);let _=document.createElement("canvas");_.width=_.height=256;{let G=_.getContext("2d");G.fillStyle="#0a0605",G.fillRect(0,0,256,256);let q=G.createRadialGradient(128,128,10,128,128,58);q.addColorStop(0,"#020101"),q.addColorStop(.42,"#030202"),q.addColorStop(.5,"#241107"),q.addColorStop(.82,"#331808"),q.addColorStop(1,"#0b0604"),G.fillStyle=q,G.beginPath(),G.arc(128,128,58,0,7),G.fill()}let z=new _i(_);z.colorSpace=xn;let W=new wn({map:z,roughness:.22,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.75}),H=new en(.104,28,20);{let G=H.attributes.position,q=H.attributes.uv;for(let dt=0;dt<G.count;dt++)q.setXY(dt,G.getZ(dt)>0?.5+G.getX(dt)/.208*.98:.02,G.getZ(dt)>0?.5+G.getY(dt)/.208*.98:.02)}let K=[],j=[];for(let G of[1,-1]){let q=new Qt(H,W);q.position.copy(Er([Yi[0]*G,Yi[1],Yi[2]],wi.head)),o.head.add(q),K.push(q);let dt=new un({color:328708,roughness:1,envMapIntensity:.1,side:Le}),Y=new Qt(new en(.113,20,10,0,Math.PI*2,0,Math.PI*.5),dt),vt=new Qt(new en(.111,20,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),dt);for(let Tt of[Y,vt])Tt.position.copy(q.position),Tt.rotation.order="YXZ",Tt.rotation.y=.32*G,o.head.add(Tt);j.push([Y,vt])}let st=new ni({color:new se(2.2,2.3,2.4),toneMapped:!0});K.forEach((G,q)=>{let dt=q?-1:1,Y=new Qt(new Vi(.019,12),st),vt=In(-.1+.08*dt,.27,.95).normalize();Y.position.copy(G.position).addScaledVector(vt,.1052),Y.quaternion.setFromUnitVectors(a_,vt),o.head.add(Y),G.userData.glint=Y});let tt=new un({color:1837579,roughness:.6}),ht=new wn({color:723209,roughness:.42,clearcoat:.35,clearcoatRoughness:.35}),at=new un({color:13616032,roughness:.4}),pt=new Qt(new en(1,18,12),tt);pt.scale.set(.17,.1,.34),pt.position.copy(Er([0,3.545,2.1],wi.head)),o.head.add(pt);let Ct=(G,q,dt,Y,vt,Tt,Lt,ie,te)=>{let fe=[],we=Math.cos(Tt),ke=Math.sin(Tt),sn=(Ee,Se)=>{let Pe=Ft(dt,Y,Ee);fe.push(Er([Pe*vt*we*Math.cos(Se),Ft(G[1],q[1],Ee)+Pe*ke,Ft(G[2],q[2],Ee)+Pe*we*Math.sin(Se)],wi[te]))};for(let Ee=0;Ee<5;Ee++)sn(Ft(Lt,1,Ee/5),0);for(let Ee=0;Ee<=8;Ee++)sn(1,Math.PI*Ee/8);for(let Ee=4;Ee>=0;Ee--)sn(Ft(Lt,1,Ee/5),Math.PI);let Qe=new Qt(new ss(new Wi(fe),64,ie,8),ht);return Qe.castShadow=!0,o[te].add(Qe),Qe},_t=No[0];Ct(_t.a,_t.b,_t.ra,_t.rb,_t.sx,.62,.12,.026,"jaw"),Ct([0,3.8,1.93],[0,3.67,2.43],.27,.205,1.12,-.98,.3,.017,"head");for(let G=0;G<6;G++){let q=(G-2.5)/2.5,dt=Math.abs(q)===1,Y=new Qt(new en(1,8,6),at);Y.scale.set(dt?.015:.012,dt?.03:.016,.011),Y.position.copy(Er([q*(dt?.108:.085),dt?3.572:3.574,2.425-.05*q*q],wi.jaw)),o.jaw.add(Y)}for(let G of[1,-1]){let q=new Qt(new zs(.017,.07,8),at);q.rotation.x=Math.PI,q.position.copy(Er([G*.115,3.485,2.44],wi.head)),o.head.add(q)}let It=40,C=14,L=(C+1)*2,E=new ze;{let G=(It+1)*L,q=new Float32Array(G*3),dt=new Float32Array(G*2),Y=[];for(let vt=0;vt<=It;vt++)for(let Tt=0;Tt<L;Tt++){let Lt=vt/It,ie=Tt<=C,te=(ie?Tt:L-1-Tt)/C*2-1,fe=vt*L+Tt,we=1-.42*Math.exp(-te*te*110)*(1-Rt(.86,1,Lt)),ke=Ft(.5,1,Rt(.12,.55,Lt)),sn=1+.07*Math.sin(Lt*31+te*7)*Math.sin(te*19-Lt*11),Qe=1+.1*Rt(.6,1,Math.abs(te)),Ee=we*ke*sn*Qe*(ie?1:.8);if(q.set([.5*Ee,.15*Ee*Ft(.85,1.05,Lt),.19*Ee],fe*3),dt.set([te*.5+.5,Lt*3],fe*2),vt<It){let Se=vt*L+(Tt+1)%L;Y.push(fe,fe+L,Se,Se,fe+L,Se+L)}}E.setAttribute("position",new Oe(new Float32Array(G*3),3)),E.setAttribute("color",new Oe(q,3)),E.setAttribute("uv",new Oe(dt,2)),E.setIndex(Y)}let A=document.createElement("canvas");A.width=A.height=128;{let G=A.getContext("2d");G.fillStyle="#777",G.fillRect(0,0,128,128);for(let q=0;q<1500;q++){let dt=90+Math.random()*110|0;G.fillStyle=`rgba(${dt},${dt},${dt},.5)`,G.beginPath(),G.arc(Math.random()*128,Math.random()*128,.7+Math.random()*1.1,0,7),G.fill()}}let b=new _i(A);b.wrapS=b.wrapT=Mi;let N=new Qt(E,new wn({vertexColors:!0,roughness:.5,clearcoat:.45,clearcoatRoughness:.32,bumpMap:b,bumpScale:.6,side:Le}));o.jaw.add(N),N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1;function Z(G,q,dt){let Y=E.attributes.position,vt=Ft(.36+.72*G,1.3,q),Tt=3.6-wi.jaw[1],Lt=2.02-wi.jaw[2],ie=0,te=fe=>1-Math.pow(1-fe/It,1.7);for(let fe=0;fe<=It;fe++){let we=te(fe),ke=we*vt,sn=Ft(-.02,-1.4,Rt(.38,.6,ke)*Rt(.05,.45,G))+.16*Rt(.72,1,we)*G,Qe=.02+1.75*Rt(.62,.9,ke)+.75*Rt(1,1.3,ke);ie=Ft(sn,Qe,q);let Ee=Math.cos(ie),Se=Math.sin(ie),Pe=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(we-.76)/.24),2.1))),rn=Ft(.112,.158,Rt(.25,.72,we))*Pe+.002,$e=Ft(.034,.024,we)*(.25+.75*Pe),gn=q*.13*Rt(.55,1,we);for(let _n=0;_n<L;_n++){let Sn=_n<=C,dn=(Sn?_n:L-1-_n)/C*2-1,ii=Math.sqrt(Math.max(0,1-dn*dn*dn*dn)),Qn=Sn?$e*ii*(1-.75*Math.exp(-dn*dn*55))+.022*dn*dn*(1-q)*we:-$e*ii+.022*dn*dn*(1-q)*we,xs=Math.sin(dt*9+we*4)*.006*G*we;Y.setXYZ(fe*L+_n,dn*rn+gn,Tt+Qn*Ee,Lt-Qn*Se+xs)}let Ve=vt*(te(fe+1<It?fe+1:It)-we);Tt+=Se*Ve,Lt+=Ee*Ve}Y.needsUpdate=!0,E.computeVertexNormals()}await e(.86);let et=$m(p);et.forEach(G=>u.add(G));let it=et[2].userData.bow;o.spine.add(it),await e(.96);let Dt={...fs},ft={},Et=t0(),U=t0(),J=In(),k=In(),$=In(),nt=new _e,gt=2,ct=0,rt=(G,q=0,dt=0,Y=0)=>G.quaternion.setFromEuler(O.set(q,dt,Y,"YXZ")),O=new Yn;function Wt(G){let q=gh[G],dt=G[1]==="L"?1:-1,Y=o[q.u],vt=o[q.l],Tt=o[q.p],Lt=o[q.par],ie=Dt[G+"a"]+(ft[G+"a"]||0),te=dt*Dt[G+"x"]+(ft[G+"x"]||0),fe=Dt[G+"y"]+(ft[G+"y"]||0),we=Dt[G+"z"]+(ft[G+"z"]||0),ke=J.copy(Er(wi[q.p],q.sole)).applyAxisAngle(e0,ie).add(k.set(te,Math.max(fe,0),we));nt.copy(r.matrixWorld).invert().multiply(Lt.matrixWorld);let sn=Et.setFromRotationMatrix(nt),Qe=nt.clone().invert(),Ee=ke.clone().applyMatrix4(Qe),Se=l[q.u],Pe=Ee.clone().sub(Se),rn=l[q.l].length(),$e=l[q.p].length(),gn=$t(Pe.length(),Math.abs(rn-$e)+.05,(rn+$e)*.995);Pe.normalize();let Ve=In(0,0,q.kn).applyQuaternion(sn.clone().invert());G[0]==="H"?Ve.add(In(dt*.25,0,0)):Ve.add(In(dt*.1,0,0));let _n=Ve.sub(Pe.clone().multiplyScalar(Ve.dot(Pe))).normalize(),Sn=$t((rn*rn+gn*gn-$e*$e)/(2*rn*gn),-1,1),dn=Math.sqrt(1-Sn*Sn),ii=Pe.clone().multiplyScalar(Sn).addScaledVector(_n,dn),Qn=Pe.clone().multiplyScalar(gn).addScaledVector(ii,-rn).normalize(),xs=l[q.l].clone().normalize(),Is=In(0,0,1),Qi=(mt,lt)=>{let ut=mt.clone().normalize(),Gt=ut.clone().cross(lt).normalize(),ee=Gt.clone().cross(ut);return new Gn().setFromRotationMatrix(nt.makeBasis(Gt,ut,ee))},Li=_n.clone().multiplyScalar(q.kn);Math.abs(ii.dot(Li))>.98&&Li.add(In(0,.2,0));let R=Qi(ii,Li).multiply(Qi(xs,Is).invert());Y.quaternion.copy(R);let Q=Qi(Qn,Li).multiply(Qi(l[q.p].clone().normalize(),Is).invert());vt.quaternion.copy(R).invert().multiply(Q),Tt.quaternion.copy(sn).multiply(Q).invert().multiply(U.setFromAxisAngle(e0,ie))}function Ot(G,q,dt){let Y=te=>Dt[te]+(ft[te]||0);o.hips.position.set(Y("x"),Y("y"),Y("z")),rt(o.hips,Y("pitch"),Y("yaw"),Y("roll"));let vt=Math.sin(G*2.1)*.012*Y("breath");rt(o.spine,Y("spine")+vt*.4,Y("spineYaw")*.5,0),rt(o.chest,Y("chest")-vt*.4,Y("spineYaw")*.5,0),o.chest.scale.setScalar(1+vt*.7),rt(o.neck,Y("neck")*.62,Y("neckYaw")*.5+dt.x*.45,0),rt(o.head,Y("neck")*.38+Y("head")+dt.y,Y("neckYaw")*.5+Y("headYaw")+dt.x*.55,Y("headRoll")),rt(o.jaw,$t(Y("jaw"),0,.85)*.95);for(let[te,fe]of[[1,"L"],[-1,"R"]])rt(o["ear"+fe],0,0,te*Y("ear")*.5+(fe==="R"?Y("earR"):0)),rt(o["ear"+fe+"2"],Y("ear")*-.12,0,te*Y("ear")*.8);rt(o.tail,-Y("tail")*.7,Y("tailYaw"),0),rt(o.tail2,-Y("tail")*.3,Y("tailYaw")*.8,0),r.updateMatrixWorld(!0);for(let te in gh)Wt(te);r.updateMatrixWorld(!0),c.update(),gt-=q,gt<0&&(gt=2+Math.random()*4,ct=1),ct=Math.max(0,ct-q*6.5);let Tt=Math.max($t(Y("lid")),Math.sin($t(ct)*Math.PI));j.forEach(([te,fe])=>{te.rotation.x=Ft(-1.28,.62,Tt)-0,fe.rotation.x=Ft(.8,.45,Tt)}),K.forEach(te=>te.userData.glint.visible=Tt<.55),Z($t(Y("tongue")),$t(Y("lick")),G);let Lt=d.uniforms.uB.value,ie=c.boneMatrices;for(let te=0;te<Lt.length;te++)Lt[te].fromArray(ie,te*16)}let xt=x,At=xt.count,wt=.22,Bt=new Map,Ht=(G,q,dt)=>(G+64)*16384+(q+64)*128+(dt+64),F=new Uint8Array(At),T=new Set([Ei.earL,Ei.earL2,Ei.earR,Ei.earR2]);for(let G=0;G<At;G++){let q=xt.F[G*12],dt=xt.F[G*12+1],Y=xt.F[G*12+2],vt=Ht(Math.floor(q/wt),Math.floor(dt/wt),Math.floor(Y/wt)),Tt=Bt.get(vt);Tt||Bt.set(vt,Tt=[]),Tt.push(G);let Lt=xt.BB[G*8];F[G]=T.has(Lt)?3:Lt===Ei.head||Lt===Ei.jaw?2:dt<1.62?1:0}let ot=m.geometry.attributes.aCut,Nt=h.map(G=>new Float32Array(G.P.length)),St=()=>{ot.needsUpdate=!0};function Xt(){let G=c.boneMatrices;h.forEach((q,dt)=>{let Y=Nt[dt],vt=q.P;for(let Tt=0,Lt=vt.length/3;Tt<Lt;Tt++){let ie=vt[Tt*3],te=vt[Tt*3+1],fe=vt[Tt*3+2],we=0,ke=0,sn=0;for(let Qe=0;Qe<4;Qe++){let Ee=q.SW[Tt*4+Qe];if(!Ee)continue;let Se=q.SI[Tt*4+Qe]*16;we+=Ee*(G[Se]*ie+G[Se+4]*te+G[Se+8]*fe+G[Se+12]),ke+=Ee*(G[Se+1]*ie+G[Se+5]*te+G[Se+9]*fe+G[Se+13]),sn+=Ee*(G[Se+2]*ie+G[Se+6]*te+G[Se+10]*fe+G[Se+14])}Y[Tt*3]=we,Y[Tt*3+1]=ke,Y[Tt*3+2]=sn}})}function Kt(G,q,dt=0){let Y=1e9,vt=null,Tt=1e9,Lt=null;if(h.forEach((Ee,Se)=>{let Pe=Nt[Se],rn=Ee.I;for(let $e=0;$e<rn.length;$e+=3){let gn=rn[$e]*3,Ve=rn[$e+1]*3,_n=rn[$e+2]*3,Sn=Pe[gn],dn=Pe[gn+1],ii=Pe[gn+2],Qn=Pe[Ve]-Sn,xs=Pe[Ve+1]-dn,Is=Pe[Ve+2]-ii,Qi=Pe[_n]-Sn,Li=Pe[_n+1]-dn,R=Pe[_n+2]-ii,Q=q.y*R-q.z*Li,mt=q.z*Qi-q.x*R,lt=q.x*Li-q.y*Qi,ut=Qn*Q+xs*mt+Is*lt,Gt=G.x-Sn,ee=G.y-dn,Vt=G.z-ii;if(dt){let Xe=-(Gt*q.x+ee*q.y+Vt*q.z),Ke=Gt+q.x*Xe,bn=ee+q.y*Xe,ae=Vt+q.z*Xe,Nn=Ke*Ke+bn*bn+ae*ae;Nn<Tt&&(Tt=Nn,Lt={q:Se,t:$e,u:0,v:0,s:Xe})}if(Math.abs(ut)<1e-9)continue;let jt=1/ut,de=(Gt*Q+ee*mt+Vt*lt)*jt;if(de<0||de>1)continue;let ve=ee*Is-Vt*xs,Ie=Vt*Qn-Gt*Is,ce=Gt*xs-ee*Qn,Te=(q.x*ve+q.y*Ie+q.z*ce)*jt;if(Te<0||de+Te>1)continue;let tn=(Qi*ve+Li*Ie+R*ce)*jt;tn>0&&tn<Y&&(Y=tn,vt={q:Se,t:$e,u:de,v:Te,s:tn})}}),!vt&&dt&&Tt<dt*dt&&(vt=Lt),!vt)return null;let ie=h[vt.q],te=Nt[vt.q],fe=[0,1,2].map(Ee=>ie.I[vt.t+Ee]*3),we=[1-vt.u-vt.v,vt.u,vt.v],ke=Ee=>In(...[0,1,2].map(Se=>fe.reduce((Pe,rn,$e)=>Pe+Ee[rn+Se]*we[$e],0))),sn=In(te[fe[0]],te[fe[0]+1],te[fe[0]+2]),Qe=In(te[fe[1]],te[fe[1]+1],te[fe[1]+2]).sub(sn).cross(In(te[fe[2]],te[fe[2]+1],te[fe[2]+2]).sub(sn)).normalize();return Qe.dot(q)>0&&Qe.negate(),{p:ke(te),n:Qe,b:ke(ie.P),bn:ke(ie.N).normalize(),ear:ie.kind==="ear"}}function Mt(G,q,dt,Y=0){let{b:vt,bn:Tt}=G,Lt=Math.ceil(q/wt),ie=Math.floor(vt.x/wt),te=Math.floor(vt.y/wt),fe=Math.floor(vt.z/wt),we=xt.cut,ke=0,sn=0,Qe=0,Ee=0,Se=0;for(let Pe=-Lt;Pe<=Lt;Pe++)for(let rn=-Lt;rn<=Lt;rn++)for(let $e=-Lt;$e<=Lt;$e++){let gn=Bt.get(Ht(ie+Pe,te+rn,fe+$e));if(gn)for(let Ve of gn){let _n=xt.F[Ve*12]-vt.x,Sn=xt.F[Ve*12+1]-vt.y,dn=xt.F[Ve*12+2]-vt.z;if(!(Math.sqrt(_n*_n+Sn*Sn+dn*dn)>q*(.82+.18*(Ve*7919%97)/97))&&!(!G.ear&&xt.NN[Ve*4]*Tt.x+xt.NN[Ve*4+1]*Tt.y+xt.NN[Ve*4+2]*Tt.z<-20))if(Y)we[Ve]<255&&(we[Ve]=Math.min(255,we[Ve]+Y*255),ke++);else{let Qn=255*dt*(.93+.14*(Ve*104729%101)/101);we[Ve]>Qn+1&&(sn+=(we[Ve]-Qn)/255,we[Ve]=Qn,ke++,Qe+=xt.K[Ve*8],Ee+=xt.K[Ve*8+1],Se+=xt.K[Ve*8+2])}}}return ke&&St(),{n:ke,am:sn,c:ke?[Qe/ke/255,Ee/ke/255,Se/ke/255].map(Pe=>Pe*Pe):null}}function bt(G){let q=Math.abs(xt.F[G*12]),dt=xt.F[G*12+1],Y=xt.F[G*12+2],vt=F[G];return vt===3?.24:vt===2?dt>4.18&&dt<4.4&&Y>1.68&&q>.1&&q<.56?.34:Y>1.95&&dt<3.85?.2+.16*Rt(1.95,2.25,Y):.22:vt===1?Ft(.42,.27,Rt(.35,1.62,dt)):.22}function qt(G){let q=Math.abs(xt.F[G*12]),dt=xt.F[G*12+1],Y=xt.F[G*12+2],vt=F[G];return vt===3?.26:vt===2?dt>4.12&&dt<4.4&&Y>1.72&&q>.08&&q<.6?.42:Y>1.95&&dt<3.85?.34:.2:vt===1?Ft(.5,.26,Rt(.8,1.7,dt)):.17}function re(G,q){let dt=q?bt:qt,Y=0,vt=xt.cut;for(let Tt=0;Tt<At;Tt++)if(xt.F[Tt*12+2]<G){let Lt=255*dt(Tt)*(.93+.14*(Tt*104729%101)/101);vt[Tt]>Lt+1&&(vt[Tt]=Lt,Y++)}return Y&&St(),Y}function V(G){let q=0,dt=xt.cut;for(let Y=0;Y<At;Y++)dt[Y]<255&&(dt[Y]=Math.min(255,dt[Y]+G*255),q++);return q&&St(),q}function yt(){let G=[0,0,0,0],q=[0,0,0,0];for(let dt=0;dt<At;dt+=5)q[F[dt]]++,xt.cut[dt]<190&&G[F[dt]]++;return G.map((dt,Y)=>dt/Math.max(1,q[Y]))}function Ut(G){for(let q=G;q<At;q++){let dt=xt.F[q*12],Y=xt.F[q*12+1],vt=xt.F[q*12+2],Tt=Math.floor(dt/wt),Lt=Math.floor(Y/wt),ie=Math.floor(vt/wt),te=1e9,fe=-1;for(let we=0;we<2&&fe<0;we++)for(let ke=-we;ke<=we;ke++)for(let sn=-we;sn<=we;sn++)for(let Qe=-we;Qe<=we;Qe++){let Ee=Bt.get(Ht(Tt+ke,Lt+sn,ie+Qe));if(Ee)for(let Se of Ee){if(Se>=G)break;let Pe=xt.F[Se*12]-dt,rn=xt.F[Se*12+1]-Y,$e=xt.F[Se*12+2]-vt,gn=Pe*Pe+rn*rn+$e*$e;gn<te&&(te=gn,fe=Se)}}fe>=0&&(xt.cut[q]=xt.cut[fe])}St()}let kt={spreadCut:Ut,pose:Xt,pick:Kt,trim:Mt,styleTo:re,growAll:V,trimmed:yt,cut:xt.cut,cutDirty:St,group:u,root:r,B:o,cur:Dt,off:ft,skel:c,fur:m,furMat:d,skins:M,clothes:et,eyes:K,solve:Ot,strands:x,to(G,q,dt){for(let Y in fs){let vt=G[Y]??fs[Y];Dt[Y]=He(Dt[Y],vt,q,dt)}},snap(G){Object.assign(Dt,fs,G)},outfit(G){d.uniforms.uOutfit.value=G,et.forEach((q,dt)=>q.visible=dt+1===G),it.visible=G===3},world(G,q=In()){return q.setFromMatrixPosition(o[G].matrixWorld)}};if(n==="boy"){r.scale.setScalar(1.05);for(let G of["earL","earR"])o[G].scale.setScalar(1.14)}return kt.outfit(0),kt.solve(0,.016,{x:0,y:0}),kt}var In,t0,e0,cw,a_,Er,fs,us,nn,gh,n0,Uf=jn(()=>{cs();As();dh();Lf();Qm();Df();In=(i=0,t=0,e=0)=>new X(i,t,e),t0=()=>new Gn,e0=In(1,0,0),cw=In(0,1,0),a_=In(0,0,1),Er=(i,t)=>In(i[0]-t[0],i[1]-t[1],i[2]-t[2]),fs={y:2.62,z:-1.35,x:0,pitch:0,roll:0,yaw:0,spine:0,chest:0,spineYaw:0,neck:0,neckYaw:0,head:0,headYaw:0,headRoll:0,jaw:.02,tongue:0,lick:0,ear:0,earR:0,tail:0,tailYaw:0,lid:0,FLx:.52,FLy:0,FLz:.66,FLa:0,FRx:.52,FRy:0,FRz:.66,FRa:0,HLx:.52,HLy:0,HLz:-1.52,HLa:0,HRx:.52,HRy:0,HRz:-1.52,HRa:0,breath:1},us=i=>({...fs,...i}),nn={stand:fs,sit:us({y:1.02,z:-1,pitch:-.86,spine:-.05,chest:.1,neck:.42,head:.36,tail:.5,FLz:.42,FRz:.42,FLx:.46,FRx:.46,HLx:.7,HRx:.7,HLz:-.38,HRz:-.38,HLa:1.42,HRa:1.42}),lie:us({y:.82,z:-1.2,pitch:.02,spine:-.04,chest:0,neck:-.02,head:.05,tail:.3,FLz:1.75,FRz:1.75,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.85,HRx:.85,HLz:-.55,HRz:-.55,HLa:1.45,HRa:1.45}),sleep:us({y:.78,z:-1.1,pitch:.05,spine:.02,chest:.06,neck:.62,head:.12,headRoll:.16,neckYaw:.25,tail:.1,lid:1,FLz:1.5,FRz:1.6,FLa:-1.3,FRa:-1.3,FLy:.06,FRy:.06,HLx:.9,HRx:.8,HLz:-.5,HRz:-.6,HLa:1.45,HRa:1.45}),eat:us({pitch:.17,spine:.12,chest:.16,neck:.98,head:-.22,FLz:.95,FRz:.8,FLx:.6,FRx:.6,y:2.5}),dig:us({pitch:.34,spine:.14,chest:.1,neck:.85,head:.25,y:2.5,tail:.7}),beg:us({y:1.18,z:-.75,pitch:-1.28,spine:-.05,chest:.04,neck:.8,head:.42,tail:.2,FLy:2.35,FRy:2.35,FLz:.72,FRz:.72,FLx:.34,FRx:.34,FLa:.9,FRa:.9,HLx:.62,HRx:.62,HLz:-.15,HRz:-.15,HLa:1.4,HRa:1.4}),wash:us({y:1.02,z:-1,pitch:-.8,spine:.06,chest:.16,neck:.62,head:.62,headRoll:.22,tail:.4,FLz:.42,FLx:.46,FRz:1.25,FRy:2.05,FRx:.1,FRa:.7,HLx:.78,HRx:.78,HLz:-.1,HRz:-.1,HLa:1.42,HRa:1.42}),belly:us({y:.98,z:-1.2,roll:3.02,pitch:0,spine:.1,chest:.1,neck:.1,head:-.25,jaw:.34,tongue:.4,tail:.4,FLy:1.15,FRy:1.15,FLz:.9,FRz:.9,FLx:.5,FRx:.5,FLa:1.2,FRa:1.2,HLy:1.05,HRy:1.05,HLz:-1.25,HRz:-1.25,HLx:.75,HRx:.75,HLa:-.2,HRa:-.2}),jump:us({y:2.95,pitch:-.18,neck:-.1,FLz:1.15,FRz:1.15,FLy:.8,FRy:.7,FLa:.8,FRa:.8,HLz:-1.9,HRz:-1.9,HLy:.3,HRy:.3,HLa:-.7,HRa:-.7}),play:us({y:2.75,z:-1.1,pitch:.44,spine:.1,chest:.06,neck:-.42,head:-.18,tail:.9,FLz:1.55,FRz:1.55,FLa:-1.1,FRa:-1.1,FLx:.62,FRx:.62,jaw:.5,tongue:.55})},gh={};for(let i of["L","R"])gh["F"+i]={u:"f"+i+"u",l:"f"+i+"l",p:"f"+i+"p",par:"chest",sole:[i==="L"?.52:-.52,0,.66],kn:-1},gh["H"+i]={u:"h"+i+"u",l:"h"+i+"l",p:"h"+i+"p",par:"hips",sole:[i==="L"?.52:-.52,0,-1.52],kn:1};n0=null});function Ff(i,t,e,n,s){if(t==="greet")i("neck",(.16+.05*Math.sin(e*12+s))*n),i("head",.04*Math.sin(e*15+s)*n),i("neckYaw",s*.1*Math.sin(e*2.4)*n),i("headRoll",s*.16*Math.sin(e*2.4)*n),i("ear",.12*n);else{let r=Math.floor(e/.8)%2===(s>0?0:1),a=e%.8/.8,o=r?Math.sin(a*Math.PI):0;i("neck",.12*n),i("jaw",(.06+.24*o)*n),i("lick",Math.pow(o,1.4)*n),i("tongue",.6*o*n),i("head",(-.1*o+(r?0:.05))*n),i("headRoll",s*(r?.1:.2)*n),i("lid",r?0:.8*n)}}function s0(i,t){let e=t.S,n=t.sugar.pos,s=t.sugar.st,r=wr(),a={yaw:0,speed:0,vyaw:0,gait:0,act:null,rest:null,restT:0,goal:null,plan:1,stuck:0,steer:0,steerT:0,ground:0,happy:.5,pet:0,pant:0,jy:0,hold:0,flee:0,fleeT:0,echo:null,hist:[]},o={x:0,y:0,r:0,t:0,mode:"sugar",rx:0,ry:0,roll:0},l=Math.random()*9,c=0,h=0,u=wr(),p=wr(),f=wr(),x=wr(),M=()=>Math.hypot(n.x-r.x,n.z-r.z),d=L=>{let E=M();return $t(1-(E-5)/16)*L},m=(L,E,A)=>(x.set(L,0,E),t.push(x,A),Math.hypot(x.x-L,x.z-E)),v=(L,E)=>m(L,E,0)<.05&&m(L,E,Math.PI/2)<.05,I=(L,E,A,b)=>{let N=Math.hypot(A-L,b-E),Z=Math.ceil(N/.7);for(let et=1;et<Z;et++)if(!t.open(L+(A-L)*et/Z,E+(b-E)*et/Z,.98))return!1;return!0};function S(L,E){let N=Math.round((r.x+L)/2),Z=Math.round((r.z+E)/2),et=(ct,rt)=>ct*61+rt,it=ct=>$t(Math.round(ct-N)+30,0,60),Dt=ct=>$t(Math.round(ct-Z)+30,0,60),ft=new Int32Array(3721).fill(-1),Et=et(it(L),Dt(E)),U=et(it(r.x),Dt(r.z)),J=[Et];ft[Et]=Et;let k=Et,$=1e9;for(let ct=0;ct<J.length;ct++){let rt=J[ct],O=rt/61|0,Wt=rt%61,Ot=Math.hypot(O+N-30-r.x,Wt+Z-30-r.z);if(Ot<$&&I(r.x,r.z,O+N-30,Wt+Z-30)&&($=Ot,k=rt),rt===U||$<1.5)break;for(let[xt,At]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let wt=O+xt,Bt=Wt+At;if(wt<0||Bt<0||wt>=61||Bt>=61)continue;let Ht=et(wt,Bt);ft[Ht]>=0||!t.open(wt+N-30,Bt+Z-30)||(ft[Ht]=rt,J.push(Ht))}}if($>3)return null;let nt=k,gt=nt;for(let ct=0;ct<60&&ft[nt]!==nt&&(nt=ft[nt],I(r.x,r.z,(nt/61|0)+N-30,nt%61+Z-30));ct++)gt=nt;return[(gt/61|0)+N-30,gt%61+Z-30]}function P(L){a.act={n:L,t:0,k:-1},L==="shake"&&d(1)>.2&&e.shake(d(.6))}let w=()=>Math.abs(s.speed)<.5&&!s.act&&!s.auto&&!s.held&&(!s.rest||s.rest==="sit"),g=(L,E,A={})=>{a.goal={x:L,z:E,t:0,stop:.5,...A},a.rest=null,a.act=null,a.stuck=0};function y(L,E){let A=t.viewYaw()+Math.PI;for(let b=0;b<30;b++){let N=b<18?t.cam.aspect<1?1.05:1.5:2.3,Z=A+Ln(-N,N),et=Ln(L,E),it=n.x+Math.sin(Z)*et,Dt=n.z+Math.cos(Z)*et;if(v(it,Dt)&&I(n.x,n.z,it,Dt))return[it,Dt]}return null}let D=(L,E)=>{let A=L-n.x,b=E-n.z;return Math.abs(Ys(Math.atan2(A,b)-t.viewYaw()))<.75&&Math.hypot(A,b)>1.5};function _(L,E,A=0){for(let b of[0,.45,-.45,.9,-.9,1.4,-1.4,2,-2,2.7]){let N=s.yaw+b,Z=n.x+Math.sin(N)*Ks,et=n.z+Math.cos(N)*Ks;if(!(!E&&Math.abs(b)>1.5||!v(Z,et)||!I(n.x,n.z,Z,et)))return a.flee=0,g(Z,et,{face:()=>n,run:E,stop:.45,cb:()=>{(E||w())&&(a.hold=4,t.meet(L,A))}}),!0}return!1}let z=L=>{a.hold=L,a.goal=a.act=a.rest=a.echo=null,a.flee=0};function W(){a.goal=a.rest=a.echo=null,a.hold=0,P("bow"),a.act.t=1.1,a.flee=30,a.fleeT=0}function H(){let L=-1e9,E=null;for(let A=0;A<20;A++){let b=Math.random()*xh,N=Ln(6,11),Z=r.x+Math.sin(b)*N,et=r.z+Math.cos(b)*N;if(!v(Z,et)||!I(r.x,r.z,Z,et))continue;let it=Math.min(15,Math.hypot(Z-n.x,et-n.z))-(D(Z,et)?4:0)-4*Math.max(0,Math.cos(b-Math.atan2(n.x-r.x,n.z-r.z)));it>L&&(L=it,E=[Z,et])}E&&g(...E,{run:!0,stop:1})}let K={bark:["bow","hop"],jump:["hop"],roll:["roll"],shake:["shake"],dig:["dig"],lick:["lick"],wash:["wash"],sit:["sit"],lie:["lie"],sleep:["sleep"],beg:["sit"]};function j(L){if(!K[L]||t.W().fixed||a.flee>0||a.hold>0||M()>12||L!=="bark"&&L!=="sleep"&&Math.random()<.2)return;let E=K[L];a.echo={n:E[Math.random()*E.length|0],t:Ln(.35,.8)}}let st=()=>{a.rest=s.rest==="sleep"?"sleep":Math.random()<.65?"sit":"lie",a.restT=Ln(3,6.5)};function tt(){let L=["sniff","sniff","shake","lick","wash","roll","dig","bow","hop"].filter(A=>!a.hist.includes(A)),E=L[Math.random()*L.length|0];a.hist.push(E),a.hist.length>3&&a.hist.shift(),P(E)}function ht(){let L=t.W();if(L.fixed){if(Math.random()<.5)st();else{let b=["lick","shake","wash","bow"][Math.random()*4|0];a.rest=null,P(b)}a.plan=Ln(1,3);return}let E=M(),A=Math.random();if(E>9.5){at();return}if(s.rest==="sleep"&&A<.7){st();return}if(A<.26){let b=y(3.8,7.5);b&&g(...b,{cb:tt})}else if(A<.42)tt();else if(A<.6)st();else{if(A<.78&&w()&&s.idle>1.5&&_(Math.random()<.6?"greet":"kiss"))return;if(A<.74&&Math.abs(s.speed)<1&&!s.act){let b=s.yaw+(Math.random()<.5?1:-1)*Ln(.7,1.5),N=n.x+Math.sin(b)*4.1,Z=n.z+Math.cos(b)*4.1;v(N,Z)&&g(N,Z,{face:()=>n,cb:()=>P(Math.random()<.55?"sniff":"bow")})}else if(A<.9){let b=L.items.find(N=>N.roll&&!N.held);b&&Math.hypot(b.x-n.x,b.z-n.z)<15&&g(b.x,b.z,{ball:b,run:Math.random()<.6,stop:2.1})}else{let b=L.water;if(b&&Math.hypot(b.x-r.x,b.z-r.z)<16&&Math.hypot(b.x-n.x,b.z-n.z)>4.5){let N=Math.atan2(r.x-b.x,r.z-b.z);g(b.x+Math.sin(N)*3.02,b.z+Math.cos(N)*3.02,{face:()=>b,stop:.25,cb:()=>P("drink")})}}}a.plan=Ln(.3,1.6)}function at(){a.act=null;let L=Math.random()<.5?1:-1;g(n.x,n.z,{follow:1,side:L,stop:.9})}function pt(L){let E=a.goal,A=null,b=0,N=M();if(!t.W().fixed&&N>13&&a.flee<=0&&!(E&&E.follow)&&a.act?.n!=="hop"&&at(),a.goal){let it=a.goal;if(it.t+=L,it.follow){let U=t.viewYaw()+Math.PI+it.side*.8;it.x=n.x+Math.sin(U)*4.4,it.z=n.z+Math.cos(U)*4.4}if(it.ball&&(it.x=it.ball.x,it.z=it.ball.z,it.ball.held)){a.goal=null;return}let Dt=Math.hypot(it.x-r.x,it.z-r.z);if(Dt<it.stop||it.follow&&N<5.2&&Math.abs(s.speed)<1&&!D(r.x,r.z)){if(a.speed=He(a.speed,0,12,L),it.ball){let J=it.ball,k=Ln(7,14),$=Math.atan2(J.x-r.x,J.z-r.z)+Ln(-.4,.4);J.vx=Math.sin($)*k,J.vz=Math.cos($)*k,d(1)>.1&&e.boing(),a.happy=1,a.goal=null,a.plan=Ln(.1,.5),Math.random()<.6&&g(J.x,J.z,{ball:J,run:!0,stop:2.1});return}let U=0;if(it.face){let J=it.face();U=Ys(Math.atan2(J.x-r.x,J.z-r.z)-a.yaw),a.yaw+=U*Math.min(1,L*8)}Math.abs(U)<.12&&(a.goal=null,a.plan=it.follow?Ln(.4,1.6):Ln(.6,2),it.cb&&it.cb());return}if(it.t>(it.follow?1e9:9)||a.stuck>1.3){a.goal=null,a.plan=.2,a.stuck=0;return}it.rt=(it.rt||0)-L,it.rt<=0&&(it.rt=.45,it.w=I(r.x,r.z,it.x,it.z)?null:S(it.x,it.z));let ft=it.w?it.w[0]:it.x,Et=it.w?it.w[1]:it.z;if(it.w&&Math.hypot(ft-r.x,Et-r.z)<1&&(it.rt=0),A=Math.atan2(ft-r.x,Et-r.z),a.steerT-=L,a.steerT<0){a.steerT=.12;let U=1e9,J=0;for(let k of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9]){let $=A+k,nt=Math.sin($),gt=Math.cos($),ct=Math.abs(k)*.55+Math.abs(k-a.steer)*.25;Dt>1.7&&(ct+=m(r.x+nt*1.5,r.z+gt*1.5,$)*4),Dt>3.4&&(ct+=m(r.x+nt*3.1,r.z+gt*3.1,$)*2);let rt=r.x+nt*2-n.x,O=r.z+gt*2-n.z,Wt=Math.hypot(rt,O);Wt<2.7&&Dt>1.5&&(ct+=(2.7-Wt)*1.5),D(r.x+nt*2,r.z+gt*2)&&Dt>2&&(ct+=.7),ct<U&&(U=ct,J=k)}a.steer=J}A+=a.steer,b=it.follow?$t(Math.max(Dt*1.25,Math.abs(s.speed)*(Dt>2.2?1.12:.9)),2.6,21):Math.min(it.run?a.flee>0?13.5:11:5.2,1.8+Dt*2.4)}if(A!=null){let it=Ys(A-a.yaw),Dt=b>9?5.5:6.5;a.vyaw=He(a.vyaw,$t(it*7,-Dt,Dt),13,L),a.yaw+=a.vyaw*L,b*=Ft(.22,1,Rt(-.2,.75,Math.cos(it)))}else a.vyaw=He(a.vyaw,0,12,L);a.speed=He(a.speed,b,b>a.speed?5:9,L),Math.abs(a.speed)<.03&&(a.speed=0);let Z=r.x,et=r.z;if(r.x+=Math.sin(a.yaw)*a.speed*L,r.z+=Math.cos(a.yaw)*a.speed*L,!t.W().fixed){if(t.push(r,a.yaw),s.jumpY<1.5)for(let it=0;it<2;it++)for(let Dt of[1.05,-1.05])for(let ft of[1.05,-1.05]){let Et=r.x+Math.sin(a.yaw)*Dt-n.x-Math.sin(s.yaw)*ft,U=r.z+Math.cos(a.yaw)*Dt-n.z-Math.cos(s.yaw)*ft,J=Math.hypot(Et,U);if(J<2.15&&J>1e-4){let k=Math.min(2.15-J,14*L);r.x+=Et/J*k,r.z+=U/J*k}}t.push(r,a.yaw)}if(a.act&&a.act.n==="bow"&&N<6.6&&!t.W().fixed&&Math.abs(Ys(Math.atan2(n.x-r.x,n.z-r.z)-a.yaw))<1.2&&(r.x-=Math.sin(a.yaw)*7*L,r.z-=Math.cos(a.yaw)*7*L,t.push(r,a.yaw)),a.goal&&a.speed>1){let it=Math.hypot(r.x-Z,r.z-et);a.stuck=it<a.speed*L*.3?a.stuck+L:Math.max(0,a.stuck-L)}if(a.lost=N>15&&a.flee<=0?(a.lost||0)+L:0,(N>34||a.lost>9)&&!t.W().fixed){a.lost=0;let it=y(9,12);it&&Math.abs(Ys(Math.atan2(it[0]-n.x,it[1]-n.z)-t.viewYaw()))<1.4&&Ct(...it)}}function Ct(L,E,A){r.x=L,r.z=E,a.ground=r.y=t.ground(L,E),a.yaw=A??Math.atan2(n.x-L,n.z-E),a.speed=0,a.goal=a.act=a.echo=null,a.hold=a.flee=0,a.jy=0,u.copy(r),p.set(0,0,0)}function _t(){let L=t.W();if(a.rest="sit",a.restT=Ln(2.5,4),a.plan=1,L.fixed)Ct(L.pal.x,L.pal.z);else{let E=s.yaw,A=[.62,-.62,.95,-.95,.3,-.3,1.4,-1.4].map(b=>{let N=t.viewYaw()+Math.PI+b;return[n.x+Math.sin(N)*4.6,n.z+Math.cos(N)*4.6]}).find(b=>v(...b)&&I(n.x,n.z,...b))||y(4,8)||[n.x+4,n.z];Ct(...A,E)}i.snap(nn.sit)}function It(L){let E=i.off,A=(rt,O)=>{E[rt]=(E[rt]||0)+O};for(let rt in E)E[rt]=0;let b=a.act,N=a.speed/1.05,Z=$t(Math.abs(N)/2.2),et=Rt(8,15,N),it=a.rest?nn[a.rest]:fs,Dt=a.rest?5:9,ft=Ft(1.15+Math.min(Math.abs(N),8)*.13,3.35,et),Et=Ft(.62,.42,et);if(a.gait=(a.gait+ft*L*(Z>0?1:0))%1,Z>0){let rt=Math.min(2.25,Math.abs(N)*Et/ft);for(let Ot in i0){let xt=(a.gait+Ft(i0[Ot],o_[Ot],Rt(4,9,N)))%1,At,wt=0,Bt;if(xt<Et)At=.5-xt/Et,Bt=Ft(-.05,.35*(Ot[0]==="H"?1.2:1),Rt(.55,1,xt/Et));else{let Ht=(xt-Et)/(1-Et);At=-.5+Ht*Ht*(3-2*Ht),wt=Math.sin(Math.PI*Math.pow(Ht,.8))*Ft(.42,.85,et),Bt=Ft(.9,-.15,Ht)}A(Ot+"z",At*rt*Z+(Ot[0]==="F"?.12*et:0)),A(Ot+"y",wt*Z),A(Ot+"a",Bt*Z)}let O=a.gait*xh*2;A("y",(Math.sin(O)*Ft(.045,.12,et)-.1*et)*Z),A("pitch",Math.sin(O*(et>.5?.5:1)+1)*Ft(.015,.055,et)*Z),A("roll",Math.sin(a.gait*xh)*.035*Z*(1-et)),A("spineYaw",Math.sin(a.gait*xh)*.05*Z+$t(a.vyaw*.06,-.3,.3)),A("neck",Ft(.12,.28,et)*Z+Math.sin(O+1)*.03*Z),A("head",-.16*et*Z),A("ear",(Math.sin(O+2)*.22+.12)*et),A("jaw",.32*et),A("tongue",.55*et);let Wt=Math.floor(a.gait*4);if(Wt!==c){c=Wt;let Ot=d(Ft(.35,.6,et));Ot>.05&&e.step(Ot)}}a.happy=He(a.happy,.4,.12,L);let U=a.rest==="sleep",J=U?0:a.happy+et*.4,k=Ft(8,16,$t(a.happy));if(A("tail",.25*a.happy),A("tailYaw",Math.sin(l*k)*J*.75),a.happy>.7&&A("spineYaw",Math.sin(l*k)*.035*a.happy),a.pant=He(a.pant,!b&&!U&&(a.rest==="sit"||a.happy>.75)?1:0,3,L),a.pant>.05){let rt=Math.sin(l*14);A("jaw",(.55+.06*rt)*a.pant),A("tongue",(.58+.05*rt)*a.pant),A("chest",.008*rt*a.pant)}if(f.multiplyScalar(Math.exp(-7*L)),a.jy=0,b){b.t+=L;let rt=b.t,O=l_[b.n],Wt=Rt(0,.18,rt)*(1-Rt(O-.2,O,rt)),Ot=(xt,At)=>{let wt=Math.floor(rt*xt);wt!==b.k&&(b.k=wt,d(1)>.3&&At())};if(b.n==="shake"){let xt=Math.sin(rt*44),At=Math.sin(rt*44-1.1),wt=Wt*(1-rt/O*.4);A("roll",At*.2*wt),A("headRoll",xt*.62*wt),A("neckYaw",Math.sin(rt*44-.4)*.16*wt),A("ear",Math.abs(xt)*1.1*wt),A("spineYaw",At*.1*wt),A("tailYaw",At*.8*wt),A("lid",.8*Wt),f.set(Math.cos(a.yaw)*xt,.18,-Math.sin(a.yaw)*xt).multiplyScalar(.75*wt)}else if(b.n==="lick"){let xt=rt%1/1;A("jaw",.28*Math.sin(xt*Math.PI)*Wt),A("lick",Math.sin(xt*Math.PI)**1.5*Wt),A("tongue",.5*Math.sin(xt*Math.PI)*Wt),A("head",-.06*Wt)}else if(b.n==="wash"){it=nn.wash,Dt=7;let xt=Math.sin(rt*11);A("FRy",xt*.2),A("FRz",Math.cos(rt*11)*.1),A("head",.16*xt),A("headRoll",.08*xt),A("lid",.75*Wt),A("lick",Math.max(0,Math.sin(rt*5.5))*.5),A("jaw",.1)}else if(b.n==="roll"){if(it=rt<.45?nn.lie:rt<O-.5?nn.belly:nn.lie,Dt=rt<.45?9:7,it===nn.belly){let xt=Math.sin((rt-.9)*7);A("roll",xt*.42),A("spineYaw",Math.cos((rt-.9)*7)*.24);for(let[At,wt]of[["FL",0],["FR",2],["HL",1],["HR",3]])A(At+"y",Math.sin(rt*8+wt)*.22),A(At+"z",Math.cos(rt*7+wt)*.2);A("ear",-.4)}a.happy=1}else if(b.n==="dig"){it=nn.dig;let xt=rt*17;A("FLz",.75+.55*Math.sin(xt)),A("FLy",Math.max(0,Math.cos(xt))*.5),A("FRz",.75-.55*Math.sin(xt)),A("FRy",Math.max(0,-Math.cos(xt))*.5),A("chest",.03*Math.sin(xt)),A("roll",.03*Math.cos(xt)),Ot(5.4,()=>e.scratch())}else if(b.n==="sniff")it=nn.eat,Dt=6,A("neck",-.36+.05*Math.sin(rt*13)),A("head",.05*Math.sin(rt*17)),A("headYaw",.2*Math.sin(rt*2.6));else if(b.n==="drink"){if(it=nn.eat,Dt=8,rt>.45){let xt=Math.max(0,Math.sin(rt*20));A("jaw",.16+.1*xt),A("tongue",.1+.32*xt),A("head",.05*xt),Ot(3.2,()=>e.lap())}}else if(b.n==="greet"||b.n==="kiss")Ff(A,b.n,rt,Wt,-1),a.happy=1,Math.abs(M()-Ks)>1.6&&(b.t=O+1);else if(b.n==="bow")it=nn.play,Dt=9,A("tailYaw",Math.sin(l*17)*.5),A("y",Math.abs(Math.sin(rt*7))*.06),a.happy=1;else if(b.n==="hop"){let xt=$t((rt-.14)/.5);rt<.14?A("y",-.45*Rt(0,.12,rt)):xt<1?(it=nn.jump,Dt=16,a.jy=2.1*4*xt*(1-xt),A("ear",(xt-.5)*1.2)):A("y",-.3*(1-Rt(.64,.75,rt))),a.happy=1}if(rt>O){if(a.act=null,b.n==="drink")P("lick");else if(b.n==="greet"&&Math.random()<.6)P("bow");else if(b.n==="bow"&&a.flee<=0&&!t.W().fixed&&Math.random()<.6){let xt=y(5,8);xt&&g(...xt,{run:!0})}}}if(U&&(A("y",Math.sin(l*1.6)*.02),A("chest",Math.sin(l*1.6)*.03)),a.pet>0){a.pet-=L;let rt=Rt(0,.3,a.pet);A("lid",.75*rt),A("headRoll",.13*Math.sin(l*3)*rt),A("head",-.08*rt),a.happy=1}if(o.t-=L,o.t<0){o.t=Ln(1.4,3.8);let rt=Math.random();o.mode=rt<.55?"sugar":rt<.75?"cam":"rand",o.rx=Ln(-.7,.7),o.ry=Ln(-.15,.15),o.roll=Math.random()<.3?Math.random()<.5?-.26:.26:0}let $=0,nt=0;if(!b&&!U&&a.pet<=0&&Z<.5){if(o.mode==="rand")$=o.rx,nt=o.ry;else{let rt=i.world("head",wr()),O=o.mode==="cam"?t.cam.position:t.head(),Wt=O.x-rt.x,Ot=O.z-rt.z,xt=Ys(Math.atan2(Wt,Ot)-a.yaw);Math.abs(xt)<2&&($=$t(xt,-1.05,1.05),nt=-$t(Math.atan2(O.y-rt.y,Math.hypot(Wt,Ot)),-.5,.6)*.8)}A("headRoll",o.roll*(1-Z))}o.r=He(o.r,E.headRoll||0,b?40:6,L),E.headRoll=o.r,o.x=He(o.x,$,5,L),o.y=He(o.y,nt,5,L),a.ground=He(a.ground,t.ground(r.x,r.z),14,L),r.y=a.ground,i.root.position.set(r.x,r.y+a.jy,r.z),i.root.rotation.y=a.yaw,i.to(it,Dt,L),i.solve(l,L,o);let gt=wr().subVectors(i.root.position,u).divideScalar(Math.max(L,.004));u.copy(i.root.position),gt.length()>60&&gt.set(0,0,0),p.lerp(gt,1-Math.exp(-9*L));let ct=i.furMat.uniforms;ct.uSway.value.set(-p.x*.022+Math.sin(l*1.2+2)*.012,-p.y*.02,-p.z*.022).add(f),ct.uPet.value.w=He(ct.uPet.value.w,a.pet>.3?1:0,10,L)}function C(L){if(l+=L,a.echo&&(a.echo.t-=L)<0){let E=a.echo.n;a.echo=null,a.goal=null;let A=Ys(Math.atan2(n.x-r.x,n.z-r.z)-a.yaw);E==="sit"||E==="lie"||E==="sleep"?(a.act=null,a.rest=E,a.restT=Ln(4,7)):(a.rest=null,P(E),Math.abs(A)>.5&&(a.turn=.5))}if(a.hold>0&&(a.hold-=L,a.turn=.1,a.act&&(a.hold=0)),a.turn>0&&(a.turn-=L,a.yaw+=Ys(Math.atan2(n.x-r.x,n.z-r.z)-a.yaw)*Math.min(1,L*8)),a.flee>0&&!a.act){a.flee-=L,a.fleeT-=L;let E=M();E<3.6&&a.flee<27?(a.flee=0,a.goal=null,a.hist=[],P("roll"),t.caught()):a.flee<=0?(a.goal=null,a.plan=.2,t.away()):E>13?(a.goal=null,a.turn=.1):(!a.goal||E<6&&a.fleeT<0)&&(a.fleeT=.9,H())}if(a.rest&&(a.restT-=L,a.restT<0&&!(a.rest==="sleep"&&s.rest==="sleep")&&(a.rest=null,a.plan=Ln(.2,.8))),!a.goal&&!a.act&&!a.rest&&a.pet<=0&&a.hold<=0&&a.flee<=0&&(a.plan-=L,a.plan<0&&(t.playing()?ht():st())),!t.W().fixed&&t.playing()&&!a.goal&&a.pet<=0&&a.hold<=0&&a.flee<=0&&!(a.act&&Oo[a.act.n])&&M()<11&&D(r.x,r.z)){if(a.way=(a.way||0)+L,a.way>.7){a.way=0;let E=y(4,6.5);E&&g(...E,{run:!0})}}else a.way=0;pt(L),(a.goal||a.speed>1)&&(a.rest=null),It(L)}return{D:i,pos:r,b:a,enter:_t,update:C,act:P,clear:()=>I(n.x,n.z,r.x,r.z),visit:_,hold:z,chase:W,react:j,pet(){a.pet=1.4,a.goal=null,a.rest==="sleep"&&(a.rest="lie")}}}var xh,wr,Ys,Ln,i0,o_,l_,Oo,Ks,r0=jn(()=>{cs();Uf();As();xh=Math.PI*2,wr=(i=0,t=0,e=0)=>new X(i,t,e),Ys=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ln=(i,t)=>i+Math.random()*(t-i),i0={HL:0,FL:.25,HR:.5,FR:.75},o_={HL:0,FL:.5,HR:.5,FR:1},l_={shake:1.35,lick:2,wash:3.2,roll:3.6,dig:2.4,drink:2.8,sniff:1.9,bow:2.2,hop:.75,greet:2.6,kiss:3.2},Oo={greet:2.6,kiss:3.2},Ks=5.15});function Ai(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Bo.copy(t),Bo[n]=0,Bo.normalize();let c=.5*a/(a+o),h=1-Bo.angleTo(i)/l;return Math.sign(Bo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Bo,Rs,Of=jn(()=>{cs();Bo=new X;Rs=class i extends Fn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new X,c=new X,h=new X(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,M=new X,d=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,p[m+0]=c.x,p[m+1]=c.y,p[m+2]=c.z,Math.floor(m/x)){case 0:M.set(1,0,0),f[v+0]=Ai(M,c,"z","y",r,n),f[v+1]=1-Ai(M,c,"y","z",r,e);break;case 1:M.set(-1,0,0),f[v+0]=1-Ai(M,c,"z","y",r,n),f[v+1]=1-Ai(M,c,"y","z",r,e);break;case 2:M.set(0,1,0),f[v+0]=1-Ai(M,c,"x","z",r,t),f[v+1]=Ai(M,c,"z","x",r,n);break;case 3:M.set(0,-1,0),f[v+0]=1-Ai(M,c,"x","z",r,t),f[v+1]=1-Ai(M,c,"z","x",r,n);break;case 4:M.set(0,0,1),f[v+0]=1-Ai(M,c,"x","y",r,t),f[v+1]=1-Ai(M,c,"y","x",r,e);break;case 5:M.set(0,0,-1),f[v+0]=Ai(M,c,"x","y",r,t),f[v+1]=1-Ai(M,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function a0(i){let t=[],e={col:t,gifts:[],items:[]},n=(U,J,k,$,nt,gt={})=>{let ct=new Qt(U,J);return ct.position.set(k,$,nt),ct.castShadow=gt.cast!==!1,ct.receiveShadow=!0,gt.ry&&(ct.rotation.y=gt.ry),(gt.p||i).add(ct),ct},s=(U,J,k,$,nt,gt,ct,rt={})=>n(rt.r?new Rs(U,J,k,4,rt.r):new Fn(U,J,k),$,nt,gt,ct,rt),r=pi(128,128,U=>{let J=U.createRadialGradient(64,64,6,64,64,64);J.addColorStop(0,"rgba(0,0,0,.62)"),J.addColorStop(.55,"rgba(0,0,0,.32)"),J.addColorStop(1,"rgba(0,0,0,0)"),U.fillStyle=J,U.fillRect(0,0,128,128)}),a=(U,J,k,$,nt=.7,gt=.02)=>{let ct=new Qt(new Ye(k,$),new ni({map:r,transparent:!0,opacity:nt,depthWrite:!1,color:1707270}));return ct.rotation.x=-Math.PI/2,ct.position.set(U,gt,J),ct.renderOrder=1,i.add(ct),ct};e.blob=a;let o=(U,J,k,$,nt)=>{let ct=J/4,rt=5;for(let O=0;O<4;O++)for(let Wt=0;Wt<4;Wt++)for(let Ot=0;Ot<rt;Ot++){U.save(),U.translate(O*ct+ct/2,Wt*ct+ct/2),O+Wt&1&&U.rotate(Math.PI/2);let xt=-ct/2+Ot*ct/rt,At=$(),wt=nt?70+$()*25:0;U.fillStyle=nt?`rgb(${wt+70},${wt+70},${wt+70})`:`hsl(${26+At*6},${56+$()*12}%,${40+$()*13}%)`,U.fillRect(-ct/2,xt,ct,ct/rt),U.globalAlpha=nt?.25:.16;for(let Bt=0;Bt<26;Bt++){U.strokeStyle=$()<.6?"#4a2408":"#ffd79a",U.lineWidth=.6+$()*1.6,U.beginPath();let Ht=xt+$()*ct/rt,F=($()-.5)*7;U.moveTo(-ct/2,Ht),U.bezierCurveTo(-ct/6,Ht+F,ct/6,Ht-F,ct/2,Ht+($()-.5)*4),U.save(),U.stroke(),U.restore()}U.globalAlpha=1,U.fillStyle=nt?"#ddd":"rgba(50,22,6,.75)",U.fillRect(-ct/2,xt,ct,1.6),U.fillRect(-ct/2,-ct/2,1.6,ct),U.restore()}},l=pi(1024,1024,(U,J,k,$)=>o(U,J,k,$,!1),[5.2,4]),c=Bf(pi(512,512,(U,J,k,$)=>o(U,J,k,$,!0),[5.2,4])),h=n(new Ye(ds.x*2,ds.z*2),je({map:l,roughnessMap:c,roughness:.95,envMapIntensity:.8}),0,0,0,{cast:!1});h.rotation.x=-Math.PI/2,e.floor=h;let u=pi(512,512,(U,J,k,$)=>{U.fillStyle="#e6dbc9",U.fillRect(0,0,J,k);for(let nt=0;nt<9e3;nt++)U.fillStyle=`rgba(${$()<.5?"255,250,240":"150,130,105"},.05)`,U.fillRect($()*J,$()*k,3,3)},[6,3]),p=je({map:u,roughness:.95}),f=je({color:16052198,roughness:.55}),x=26,M=(U,J,k,$)=>{let nt=n(new Ye(U,x),p,J,x/2,k,{cast:!1});nt.rotation.y=$;let gt=new Ae;gt.position.set(J,0,k),gt.rotation.y=$,i.add(gt),s(U,1.5,.35,f,0,.75,.17,{p:gt,cast:!1}),s(U,.35,.25,f,0,8.6,.12,{p:gt,cast:!1});for(let ct=0;ct<U/5-1;ct++){let rt=-U/2+5*(ct+.5)+U%5/2;s(3.9,.12,.12,f,rt,7.6,.06,{p:gt,cast:!1}),s(3.9,.12,.12,f,rt,2.4,.06,{p:gt,cast:!1}),s(.12,5.2,.12,f,rt-1.95,5,.06,{p:gt,cast:!1}),s(.12,5.2,.12,f,rt+1.95,5,.06,{p:gt,cast:!1})}return gt},d=[M(52,0,-20,0)],m=[M(40,26,0,-Math.PI/2)],v=[M(40,-26,0,Math.PI/2)],I=[M(52,0,20,Math.PI)];e.cut=U=>{let J=(k,$)=>k.forEach(nt=>nt.visible=$);J(d,U.z>-19.9),J(I,U.z<19.9),J(m,U.x<25.8),J(v,U.x>-25.8)};let S=n(new Ye(52,40),je({color:16183784,roughness:1}),0,x,0,{cast:!1});S.rotation.x=Math.PI/2;let P=pi(512,512,(U,J,k,$)=>{let nt=U.createLinearGradient(0,0,0,k);nt.addColorStop(0,"#bfe3f7"),nt.addColorStop(.5,"#f3f8f2"),nt.addColorStop(.62,"#b9d3a0"),nt.addColorStop(1,"#6f9a5a"),U.fillStyle=nt,U.fillRect(0,0,J,k);for(let rt=0;rt<130;rt++)U.fillStyle=`hsla(${80+$()*40},${22+$()*20}%,${45+$()*35}%,.55)`,U.beginPath(),U.arc($()*J,k*(.52+.5*$()),12+$()*34,0,7),U.fill();for(let rt=0;rt<26;rt++)U.fillStyle="rgba(255,255,230,.35)",U.beginPath(),U.arc($()*J,k*(.35+.5*$()),5+$()*14,0,7),U.fill();let gt=document.createElement("canvas");gt.width=gt.height=22;let ct=gt.getContext("2d");ct.imageSmoothingQuality="high",ct.drawImage(U.canvas,0,0,22,22),U.imageSmoothingEnabled=!0,U.imageSmoothingQuality="high",U.drawImage(gt,0,0,J,k)}),w=new Ae;w.position.set(25.9,14,2),w.rotation.y=-Math.PI/2,i.add(w),m.push(w),n(new Ye(17,14),new ni({map:P,color:new se(1.7,1.65,1.55)}),0,0,.02,{p:w,cast:!1});for(let[U,J,k,$]of[[0,7.1,18,.5],[0,-7.1,18.6,.6],[-8.7,0,.5,14],[8.7,0,.5,14],[0,0,.4,14],[0,2.4,17,.3]])s(k,$,.6,f,U,J,.2,{p:w,cast:!1});let g=je({color:15326411,roughness:1,side:Le});for(let U of[-1,1]){let J=new Ye(5.6,21,60,1),k=J.attributes.position;for(let $=0;$<k.count;$++)k.setZ($,.9+.38*Math.sin(k.getX($)*6.2)+.15*Math.sin(k.getX($)*13));J.computeVertexNormals(),n(J,g,U*10.6,-2.8,.1,{p:w,cast:!1})}let y=n(new Ue(.16,.16,29,10),je({color:9071173,roughness:.5}),0,8.1,1,{p:w});y.rotation.z=Math.PI/2;let D=pi(512,512,(U,J,k,$)=>{let nt=U.createRadialGradient(J*.45,k*.35,20,J/2,k/2,J*.75);nt.addColorStop(0,"#7fcfc8"),nt.addColorStop(1,"#43aaa3"),U.fillStyle=nt,U.fillRect(0,0,J,k)});{let U=[],J=[],k=[];for(let rt=0;rt<=40;rt++){let O=rt/40,Wt=Math.min(1,Math.max(0,(O-.3)/.3))*Math.PI/2,Ot=4,xt,At;O<.3?(xt=.03,At=Ft(4.4,-3,O/.3)):O<.6?(xt=.03+Ot*(1-Math.cos(Wt)),At=-3-Ot*Math.sin(Wt)):(xt=.03+Ot+(O-.6)/.4*13,At=-7);for(let wt of[-1,1])U.push(wt*8.6,xt,At),J.push(wt*.5+.5,O);if(rt<40){let wt=rt*2;k.push(wt,wt+1,wt+2,wt+2,wt+1,wt+3)}}let gt=new ze;gt.setAttribute("position",new ye(U,3)),gt.setAttribute("uv",new ye(J,2)),gt.setIndex(k),gt.computeVertexNormals();let ct=n(gt,je({map:D,roughness:.95,side:Le}),-14,0,-12.4,{cast:!1});e.studio={x:-14,z:-12.6},d.push(ct)}let _=(U,J)=>[pi(512,512,(k,$,nt,gt)=>{k.fillStyle=U,k.fillRect(0,0,$,nt);for(let ct=0;ct<32;ct++)for(let rt=0;rt<32;rt++){let O=rt*16+(ct&1?8:0),Wt=ct*16+8,Ot=k.createRadialGradient(O,Wt,1,O,Wt,10);Ot.addColorStop(0,J),Ot.addColorStop(1,"rgba(0,0,0,.10)"),k.fillStyle=Ot,k.beginPath(),k.arc(O,Wt,10,0,7),k.fill()}for(let ct=0;ct<16e3;ct++){k.strokeStyle=gt()<.5?"rgba(255,255,255,.10)":"rgba(0,0,0,.12)",k.beginPath();let rt=gt()*$,O=gt()*nt;k.moveTo(rt,O),k.lineTo(rt+gt()*6-3,O+gt()*6-3),k.stroke()}},[3,2]),Bf(pi(256,256,(k,$,nt)=>{k.fillStyle="#000",k.fillRect(0,0,$,nt);for(let gt=0;gt<16;gt++)for(let ct=0;ct<17;ct++){let rt=ct*16+(gt&1?8:0),O=gt*16+8,Wt=k.createRadialGradient(rt,O,1,rt,O,9);Wt.addColorStop(0,"#fff"),Wt.addColorStop(1,"#000"),k.fillStyle=Wt,k.beginPath(),k.arc(rt,O,9,0,7),k.fill()}},[6,4]))],z=(U,J)=>{let k=$=>(nt,gt,ct,rt)=>{nt.fillStyle=$?"#333":U,nt.fillRect(0,0,gt,ct),nt.lineCap="round";for(let O=0;O<15e3;O++){let Wt=rt()*gt,Ot=rt()*ct,xt=Math.sin(Wt*.02)*1.2+Math.cos(Ot*.023)*1.4+(rt()-.5)*1.6,At=7+rt()*12,wt=rt();nt.globalAlpha=.55,nt.strokeStyle=$?`rgb(${60+wt*195|0},${60+wt*195|0},${60+wt*195|0})`:wt<.45?"rgba(70,20,32,.55)":wt<.8?U:J,nt.lineWidth=1.4+rt()*1.6;for(let Bt of[-gt,0,gt])for(let Ht of[-ct,0,ct])Wt+Bt<-20||Wt+Bt>gt+20||Ot+Ht<-20||Ot+Ht>ct+20||(nt.beginPath(),nt.moveTo(Wt+Bt,Ot+Ht),nt.quadraticCurveTo(Wt+Bt+Math.cos(xt)*At*.6,Ot+Ht+Math.sin(xt)*At*.6,Wt+Bt+Math.cos(xt+.5)*At,Ot+Ht+Math.sin(xt+.5)*At),nt.stroke())}nt.globalAlpha=1};return[pi(512,512,k(!1),[3,2]),Bf(pi(512,512,k(!0),[3,2]))]},W=(U,J,k,$,nt,gt=0,ct=!1)=>{let[rt,O]=(ct?z:_)(...nt),Wt=s(U,.16,J,je({map:rt,bumpMap:O,bumpScale:ct?1.2:2,roughness:1,envMapIntensity:.4}),k,.08,$,{r:.07,ry:gt});return a(k,$,U*1.12,J*1.14,.5,.015),Wt};W(11,7,-14,-12,["#4f8587","rgba(140,190,190,.5)"]),e.matY=.16,W(15,10,1,3,["#b4606f","#d98f9b"],0,!0),e.rug={x:1,z:3,w:15,d:10};let H=je({color:3127728,roughness:.45,envMapIntensity:.7}),K=new wn({color:14277858,roughness:.36,sheen:.25,sheenColor:new se(1,1,1),side:Le,envMapIntensity:1});e.satin=K;let j=(U,J,k,$,nt,gt=0,ct=!0)=>{let rt=new Ae;rt.position.set(U,gt,J),rt.rotation.y=nt,i.add(rt);let O={p:rt};s(k,$,k,H,0,$/2,0,{...O,r:.04});let Wt=k*.17;s(k+.02,$+.005,Wt,K,0,$/2,0,O),s(Wt,$+.005,k+.02,K,0,$/2,0,O);let Ot=new Ae;Ot.position.y=$,rt.add(Ot);let xt=Math.min(.5,$*.26);s(k+.1,xt,k+.1,H,0,-xt/2+.03,0,{p:Ot,r:.04}),s(k+.125,xt+.01,Wt,K,0,-xt/2+.032,0,{p:Ot}),s(Wt,xt+.01,k+.125,K,0,-xt/2+.032,0,{p:Ot});let At=mh(k*.4,K,6,3);At.position.y=.05,Ot.add(At);let wt=mh(k*.34,K,6,3);wt.rotation.x=Math.PI/2,wt.position.set(0,$*.45,k/2+.03),rt.add(wt),gt<.3&&a(U,J,k*1.7,k*1.7,.75,e.matY+.01);let Bt={g:rt,lid:Ot,x:U,z:J,s:k,h:$,r:k*.68,open:!1,t:0,base:gt};return gt<.3&&t.push({x:U,z:J,r:k*.66,h:$+gt+.6}),ct&&e.gifts.push(Bt),Bt};j(-10.4,-13.2,3.3,3,-.28,.16),j(-10.6,-13.4,2,2,.2,3.16,!1),j(-17.6,-11.4,2.1,1.9,.32,.16),j(-18,-15,2.8,3.4,.5,.16),j(8.6,-15.6,2.2,1.8,.6,0);let st=pi(1024,512,(U,J,k,$)=>{U.fillStyle="#d9ae78",U.fillRect(0,0,J,k);for(let ct=0;ct<500;ct++)U.fillStyle="rgba(245,222,180,.13)",U.beginPath(),U.arc($()*J,$()*k,30*$(),0,7),U.fill();let nt=[],gt=0;for(;gt++<9e3&&nt.length<430;){let ct=[$()*J,$()*k,11+$()*7];nt.every(rt=>Math.hypot(ct[0]-rt[0],ct[1]-rt[1])>ct[2]+rt[2]+5)&&nt.push(ct)}for(let[ct,rt,O]of nt){U.fillStyle="#a8692f",U.beginPath(),U.ellipse(ct,rt,O*.75,O*.62,$()*3,0,7),U.fill(),U.strokeStyle="#22140c",U.lineWidth=5.5,U.lineCap="round";let Wt=$()*7;for(let Ot=0;Ot<3;Ot++){let xt=1+$()*.7;U.beginPath(),U.arc(ct+$()*2,rt+$()*2,O*.88,Wt,Wt+xt),U.stroke(),Wt+=xt+.5+$()*.4}}},[3,1]),tt=16,ht=-11.5,at=new Ae;at.position.set(tt,0,ht),i.add(at);let pt=je({map:st,roughness:.85}),Ct=new Hs(3.3,1.05,22,64);{let U=Ct.attributes.position;for(let J=0;J<U.count;J++){let k=U.getX(J),$=U.getY(J),nt=Math.atan2($,k),gt=1-.42*Math.exp(-((((nt+Math.PI/2+Math.PI*3)%(Math.PI*2)-Math.PI)/.5)**2)),ct=1+.03*Math.sin(nt*9);U.setZ(J,U.getZ(J)*.95*ct*(U.getZ(J)>0?gt:1))}Ct.computeVertexNormals()}let _t=n(Ct,pt,0,.82,0,{p:at});_t.rotation.x=-Math.PI/2;let It=n(new en(3.1,40,16),je({color:13482136,roughness:1}),0,.32,0,{p:at});It.scale.y=.16,a(tt,ht,12,12,.85),e.bed={x:tt,z:ht,r:4.2,in:2.2};let C=pi(256,256,(U,J,k,$)=>{U.fillStyle="#8f9aa3",U.fillRect(0,0,J,k);for(let nt=0;nt<J;nt+=3)for(let gt=0;gt<k;gt+=3)U.fillStyle=`rgba(${$()<.5?"255,255,255":"30,35,45"},${$()*.16})`,U.fillRect(nt,gt,3,2)},[4,2]),L=je({map:C,roughness:1,envMapIntensity:.4}),E=new Ae;E.position.set(1,0,-16.4),i.add(E),d.push(E),s(15,2.2,6,L,0,1.9,0,{p:E,r:.4}),s(15,5,1.9,L,0,4.6,-2.2,{p:E,r:.7});for(let U of[-1,1])s(1.9,3.9,6.2,L,U*7.4,2.7,0,{p:E,r:.7}),s(6.3,1.5,4.9,L,U*3.2,3.5,.5,{p:E,r:.55});s(3,3,1.1,je({color:15180718,roughness:.9}),-4.6,5.2,-.6,{p:E,r:.5}).rotation.set(-.3,.2,.12),s(3,3,1.1,pt,4.4,5.2,-.6,{p:E,r:.5}).rotation.set(-.3,-.25,-.1),a(1,-16.2,20,9.5,.9),t.push({x0:-7.4,x1:9.4,z0:-20,z1:-13.3,h:7.6});let N=je({color:11104575,roughness:.6}),Z=new Ae;Z.position.set(-24.3,0,6),Z.rotation.y=Math.PI/2,i.add(Z),v.push(Z);for(let U of[.3,4,7.7,11.4])s(11,.35,3,N,0,U,0,{p:Z});for(let U of[-5.4,5.4])s(.35,11.4,3,N,U,5.7,0,{p:Z});{let U=oi(4),J=[15047334,7588033,15784360,5529710,13855055,15986404,9416324];for(let k of[.5,4.2,7.9]){let $=-5;for(;$<3.3;)if(U()<.7){let nt=.35+U()*.45,gt=2+U()*1;s(nt,gt,2,je({color:J[U()*7|0],roughness:.8}),$+nt/2,k+gt/2,.1,{p:Z}),$+=nt+.04}else s(1.6,1.5,1.6,je({color:J[U()*7|0],roughness:.7}),$+1.6/2+.2,k+.75,0,{p:Z,r:.12}),$+=1.6+.6}}a(-24,6,6,14,.9),t.push({x0:-26,x1:-22.6,z0:.2,z1:11.8,h:11.6});{let U=new Ae;U.position.set(-22,0,16.2),i.add(U),n(new Ue(1.7,1.3,2.8,28),je({color:15789026,roughness:.5}),0,1.4,0,{p:U}),n(new Ue(1.55,1.55,.1,24),je({color:3811870,roughness:1}),0,2.72,0,{p:U});let J=je({color:4158272,roughness:.5,side:Le}),k=oi(9);for(let $=0;$<26;$++){let nt=new Ye(1.5,7+k()*4,4,12),gt=nt.attributes.position,ct=nt.parameters.height,rt=.5+k()*1.1;for(let Wt=0;Wt<gt.count;Wt++){let Ot=gt.getY(Wt)/ct+.5,xt=gt.getX(Wt);gt.setXYZ(Wt,xt*Math.sin(Math.PI*Math.min(1,Ot*.93+.05))**.7,Ot*ct*Math.cos(rt*Ot*.8),Ot*Ot*ct*.5*rt+Math.abs(xt)*.25)}nt.computeVertexNormals();let O=n(nt,J,0,2.6,0,{p:U});O.rotation.y=$*2.4}a(-22,16.2,7,7,.9),t.push({x:-22,z:16.2,r:2,h:9})}let et=(U,J,k,$)=>{let nt=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(ct=>new zt(...ct)),gt=n(new fr(nt,48),new wn({color:k,roughness:.25,clearcoat:.8,side:Le}),U,.05,J);return a(U,J,4.6,4.6,.9),t.push({x:U,z:J,r:1.05,h:1}),gt};et(20.6,7.2,15311022),et(20.6,11.4,6277055);let it=n(new Vi(1.24,40),new wn({color:10471887,roughness:.04,metalness:0,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.6}),20.6,.74,11.4,{cast:!1});it.rotation.x=-Math.PI/2,e.water={x:20.6,z:11.4,m:it,level:1},e.food={x:20.6,z:7.2,level:.55},W(6,10.4,21,9.3,["#8a8f86","rgba(200,205,195,.4)"]);let Dt=new si(new en(.13,7,5),je({color:10116910,roughness:.9}),260);Dt.castShadow=Dt.receiveShadow=!0,Dt.frustumCulled=!1,i.add(Dt),e.kib=Dt,e.frames=[-5.5,1,7.5].map((U,J)=>{d.push(s(5,6,.3,J===1?je({color:5753795,roughness:.5}):f,U,14.5,-19.8,{cast:!1}));let k=n(new Ye(4.2,5.2),new ni({color:16777215}),U,14.5,-19.62,{cast:!1});return d.push(k),k});let ft=(U,J,k,$,nt,gt={})=>{J.traverse(rt=>{rt.isMesh&&(rt.castShadow=rt.receiveShadow=!0)}),J.position.set(k,gt.y0??nt,$),i.add(J);let ct={name:U,o:J,x:k,z:$,y:gt.y0??nt,r:nt,vx:0,vz:0,vy:0,held:!1,sh:a(k,$,nt*3.2,nt*3.2,.75,.17),...gt};return e.items.push(ct),ct},Et=pi(256,128,(U,J,k)=>{U.fillStyle="#d9e24a",U.fillRect(0,0,J,k);let $=oi(2);for(let nt=0;nt<9e3;nt++){U.strokeStyle=`rgba(${$()<.5?"255,255,190":"120,130,20"},.3)`,U.beginPath();let gt=$()*J,ct=$()*k;U.moveTo(gt,ct),U.lineTo(gt+$()*4-2,ct+$()*4-2),U.stroke()}U.strokeStyle="#fbfbf2",U.lineWidth=5,U.beginPath();for(let nt=0;nt<=J;nt++)U.lineTo(nt,k/2+Math.sin(nt/J*Math.PI*4)*30);U.stroke()});ft("\u6CE2\u6CE2",new Qt(new en(.55,32,22),je({map:Et,roughness:1})),4,6,.55,{roll:!0});{let U=new Ae,J=je({color:15040402,roughness:.75}),k=new Xi;k.moveTo(0,-1.25),k.bezierCurveTo(.62,-1.25,.5,-.4,.5,0),k.bezierCurveTo(.66,.7,.5,1.3,0,1.3),k.bezierCurveTo(-.5,1.3,-.6,.7,-.45,0),k.bezierCurveTo(-.5,-.4,-.55,-1.25,0,-1.25);let $=new Qt(new lo(k,{depth:.14,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,curveSegments:16}),J);$.rotation.x=-Math.PI/2,U.add($);let nt=new Qt(new Hs(.52,.11,10,26,Math.PI),je({color:16117486,roughness:.7}));nt.scale.set(1,.9,2.6),nt.position.set(0,.12,-.35),U.add(nt),U.rotation.y=.7,ft("\u62D6\u978B",U,-8,11,.5,{y0:.08})}{let U=new Ae,J=je({color:15787212,roughness:.7}),k=new Qt(new Gi(.17,1.1,8,16),J);k.rotation.z=Math.PI/2,U.add(k);for(let $ of[-.65,.65])for(let nt of[-.15,.15]){let gt=new Qt(new en(.23,16,12),J);gt.position.set($,0,nt),U.add(gt)}ft("\u9AA8\u982D",U,10,13,.24)}{let U=new Ae,J=[5753795,15986662,15044518];for(let k=0;k<3;k++){let $=[];for(let nt=0;nt<=40;nt++){let gt=nt/40,ct=gt*22+k*2.09;$.push(new X((gt-.5)*2.4,.12*Math.cos(ct),.12*Math.sin(ct)))}U.add(new Qt(new ss(new Wi($),90,.105,7),je({color:J[k],roughness:1})))}for(let k of[-.9,.9]){let $=new Qt(new en(.3,14,12),je({color:15986662,roughness:1}));$.position.x=k,U.add($)}U.rotation.y=-.5,ft("\u7E69\u7D50",U,-3,1,.28,{y0:.42})}{let U=new Ae,J=new Qt(new Ue(.85,.72,1.5,26,1,!0),je({color:16118508,roughness:.3,side:Le}));U.add(J);let k=new Qt(new Vi(.72,26),J.material);k.rotation.x=Math.PI/2,k.position.y=-.75,U.add(k);let $=new Qt(new Gi(.17,2,6,12),J.material);$.rotation.z=Math.PI/2,$.position.set(1.9,.4,0),U.add($),U.traverse(nt=>{nt.isMesh&&(nt.castShadow=!0)}),U.visible=!1,i.add(U),e.scoop=U}return e}var pi,je,Bf,ds,o0=jn(()=>{cs();Of();Df();As();pi=(i,t,e,n)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t,oi(i+t+5));let r=new _i(s);return r.colorSpace=xn,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Mi,r.repeat.set(n[0],n[1])),r},je=i=>new un(i),Bf=i=>(i.colorSpace=di,i),ds={x:26,z:20}});function l0(i){let t={x:999,z:999},e=new si(new ze,me({}),1);e.count=0,e.visible=!1;let n={root:i,col:[],gifts:[],items:[],treats:[],food:{...t,level:0},water:{...t},bed:{...t,r:1,in:1},rug:{...t,w:1,d:1},kib:e,scoop:new Ae,frames:[],matY:0,cut(){},update(){},sniff:[],mounds:[],puddles:[]},s=(l,c,h,u,p,f={})=>{let x=new Qt(l,c);return x.position.set(h,u,p),x.castShadow=f.cast!==!1,x.receiveShadow=!0,f.ry&&(x.rotation.y=f.ry),(f.p||i).add(x),x},r=(l,c,h,u,p,f,x,M={})=>s(M.r?new Rs(l,c,h,4,M.r):new Fn(l,c,h),u,p,f,x,M),a=Vn(128,128,l=>{let c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(.55,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,128,128)});return{W:n,add:s,box:r,blob:(l,c,h,u,p=.6,f=.02)=>{let x=new Qt(new Ye(h,u),new ni({map:a,transparent:!0,opacity:p,depthWrite:!1,color:1182728}));return x.rotation.x=-Math.PI/2,x.position.set(l,f,c),x.renderOrder=1,i.add(x),x}}}function c0(i){let{W:t,add:e,box:n,blob:s}=l0(i),r=-8.5,a=oi(12);t.fixed=!0,t.room={x:19,z:15},t.start={x:0,z:0,yaw:.5},t.groundAt=(E,A)=>Math.hypot(E-t.pal.x,A-t.pal.z)<1?t.pal.y:0,t.floor=r,t.pal={x:-8.5,z:-2.5,y:.5};{let E=t.stool=new Ae;E.position.set(t.pal.x,0,t.pal.z),E.visible=!1,i.add(E);let A=t.pal.y;e(new Ue(2.5,2.5,.7,40),me({color:14256792,roughness:.6}),0,A-.38,0,{p:E}),e(new Ue(2.55,2.55,.14,40),me({color:15986148,roughness:.5}),0,A-.76,0,{p:E}),e(new Ue(.34,.34,A-.8-r,20),me({color:12173507,roughness:.3,metalness:.8}),0,(A-.8+r)/2,0,{p:E}),e(new Ue(1.9,2.1,.3,36),me({color:12173507,roughness:.35,metalness:.8}),0,r+.15,0,{p:E})}t.table={x:4.7,z:3.3},t.light={bg:15265772,sun:[1.55,1.45,1.32],sky:[.56,.59,.6],gnd:[.34,.33,.32],fill:[.2,.21,.21],env:.55,sunI:1.9,far:140};let o=Vn(512,512,(E,A,b,N)=>{for(let Z=0;Z<4;Z++)for(let et=0;et<4;et++){let it=Z+et&1;E.fillStyle=it?"#d9ded9":"#8fb7b1",E.fillRect(Z*128,et*128,128,128);for(let Dt=0;Dt<160;Dt++)E.fillStyle=`rgba(${N()<.5?"255,255,255":"60,80,80"},.05)`,E.fillRect(Z*128+N()*124,et*128+N()*124,4,3)}E.fillStyle="rgba(60,75,72,.5)";for(let Z=0;Z<4;Z++)E.fillRect(Z*128,0,2,b),E.fillRect(0,Z*128,A,2)},[4,3.2]),l=e(new Ye(38,30),me({map:o,roughness:.35,envMapIntensity:.7}),0,r,0,{cast:!1});l.rotation.x=-Math.PI/2;let c=Vn(512,512,(E,A,b,N)=>{E.fillStyle="#c4cdca",E.fillRect(0,0,A,b);for(let Z=0;Z<8;Z++)for(let et=-1;et<5;et++){let it=92+N()*3;E.fillStyle=`hsl(165,${9+N()*4}%,${it}%)`,E.fillRect(et*128+(Z&1?64:0)+2,Z*64+2,124,60),E.fillStyle="rgba(255,255,255,.5)",E.fillRect(et*128+(Z&1?64:0)+5,Z*64+5,118,3)}},[5,3]),h=me({map:c,roughness:.22,envMapIntensity:.6}),u=me({color:15983580,roughness:.95}),p=me({color:16184300,roughness:.5}),f=24,x=[[],[],[],[]],M=(E,A,b,N,Z)=>{let et=new Ae;et.position.set(A,r,b),et.rotation.y=N,i.add(et),x[Z].push(et);let it=e(new Ye(E,13),h,0,6.5,0,{p:et,cast:!1}),Dt=e(new Ye(E,f-13),u,0,13+(f-13)/2,0,{p:et,cast:!1});return n(E,.35,.4,p,0,13,.15,{p:et,cast:!1}),n(E,1,.3,p,0,.5,.12,{p:et,cast:!1}),et},d=M(38,0,-15,0,0),m=M(30,19,0,-Math.PI/2,1),v=M(38,0,15,Math.PI,2),I=M(30,-19,0,Math.PI/2,3),S=e(new Ye(38,30),me({color:16316144,roughness:1}),0,r+f,0,{cast:!1});S.rotation.x=Math.PI/2,t.cut=E=>{let A=(b,N)=>x[b].forEach(Z=>Z.visible=N);A(0,E.z>-14.8),A(1,E.x<18.8),A(2,E.z<14.8),A(3,E.x>-18.8),S.visible=E.y<r+f-.2};let P=Vn(256,256,(E,A,b)=>{let N=E.createLinearGradient(0,0,0,b);N.addColorStop(0,"#cfe9f6"),N.addColorStop(.7,"#f6faf6"),N.addColorStop(1,"#cfe0c4"),E.fillStyle=N,E.fillRect(0,0,A,b)});e(new Ye(13,11),new ni({map:P,color:new se(1.5,1.5,1.45)}),0,14.5,.05,{p:m,cast:!1});for(let[E,A,b,N]of[[0,20.1,14,.5],[0,8.9,14.6,.6],[-6.7,14.5,.5,11],[6.7,14.5,.5,11],[0,14.5,.35,11]])n(b,N,.5,p,E,A,.2,{p:m,cast:!1});let w=Vn(256,256,(E,A,b)=>{let N=E.createLinearGradient(0,0,A,b);N.addColorStop(0,"#dfeceb"),N.addColorStop(.45,"#b9cfcd"),N.addColorStop(.5,"#eef6f5"),N.addColorStop(1,"#a9c2c0"),E.fillStyle=N,E.fillRect(0,0,A,b)});n(10.6,9.6,.4,me({color:15047334,roughness:.5}),-9,14.2,.2,{p:d,r:.15,cast:!1}),e(new Ye(9.8,8.8),me({map:w,roughness:.08,metalness:.35,envMapIntensity:1.3}),-9,14.2,.43,{p:d,cast:!1});let g=me({color:13146726,roughness:.6}),y=[15047334,7588033,15784360,16118250,10469274,13215695],D=[16118250,9424327,15775680];for(let E of[11.2,15.4]){n(15,.4,2.6,g,8.6,E,1.4,{p:d});let A=1.8;for(;A<15.2;)if(a()<.36&&A<13){let b=me({color:D[a()*3|0],roughness:1});for(let N=0;N<3;N++){let Z=e(new Ue(.62,.62,2,20),b,A+.7+(N===2?.65:N*1.3),E+.82+(N===2?1.1:0),1.4,{p:d});Z.rotation.x=Math.PI/2}A+=2.9}else{let b=1.5+a()*1.1,N=.38+a()*.14,Z=y[a()*6|0];e(new Ue(N,N,b,18),me({color:Z,roughness:.35}),A+N,E+.2+b/2,1.4,{p:d}),e(new Ue(N*.4,N*.5,.42,12),p,A+N,E+.4+b,1.4,{p:d}),e(new Ue(N*1.01,N*1.01,b*.45,18),p,A+N,E+.2+b*.48,1.4,{p:d}),A+=N*2+.35}}n(16,6.4,4.4,me({color:9356735,roughness:.6}),8.4,3.2,2.4,{p:d,r:.12}),n(16.5,.45,4.8,p,8.4,6.6,2.5,{p:d,r:.1});for(let E=0;E<4;E++)n(3.6,5.2,.12,me({color:10671053,roughness:.55}),2.4+E*4,3.1,4.65,{p:d,r:.05}),n(1,.14,.2,g,2.4+E*4,5.1,4.8,{p:d});let _=Vn(256,256,E=>{E.fillStyle="#fbf6ee",E.fillRect(0,0,256,256),E.fillStyle="#d8808f",E.beginPath(),E.ellipse(128,158,46,38,0,0,7),E.fill();for(let[A,b]of[[66,108],[104,74],[152,74],[190,108]])E.beginPath(),E.ellipse(A,b,19,26,(A-128)*.006,0,7),E.fill()});for(let[E,A]of[[-6,I],[6,I],[0,v]])n(5,5,.3,g,E,15.5,.15,{p:A,cast:!1}),e(new Ye(4.3,4.3),me({map:_,roughness:.9}),E,15.5,.32,{p:A,cast:!1});let z=me({color:13225681,roughness:.28,metalness:.85,envMapIntensity:1.1}),W=Vn(256,256,(E,A,b)=>{E.fillStyle="#34383a",E.fillRect(0,0,A,b);for(let N=0;N<16;N++)for(let Z=0;Z<16;Z++)E.fillStyle=N+Z&1?"#3f4446":"#2c3032",E.beginPath(),E.arc(N*16+8,Z*16+8,5,0,7),E.fill()},[7,5]);n(9.7,.5,6.9,z,0,-.36,0,{r:.18}),n(9.4,.16,6.6,me({map:W,bumpMap:W,bumpScale:1.4,roughness:.95,envMapIntensity:.3}),0,-.08,0,{r:.07}),e(new Ue(.7,.85,7,24),z,0,-4.2,0),e(new Ue(3.2,3.5,.5,40),me({color:5265498,roughness:.5,metalness:.4}),0,r+.25,0),e(new Ue(.13,.13,8.4,14),z,-4.35,4,-2.9);{let E=e(new Ue(.11,.11,3,14),z,-2.95,8.15,-2.9);E.rotation.z=Math.PI/2}s(0,0,13,10,.75,r+.03),s(8.4,-12.4,19,7,.6,r+.03);let H=new Ae;H.position.set(9.5,r,-3.5),H.rotation.y=-.35,i.add(H);for(let E of[2.2,5,7.6])n(4.6,.2,3.2,p,0,E,0,{p:H,r:.08});for(let E of[-2.1,2.1])for(let A of[-1.4,1.4])e(new Ue(.09,.09,7.4,10),z,E,3.9,A,{p:H});for(let E=0;E<5;E++)e(new Ue(.32,.32,1.4,16),me({color:y[E],roughness:.35}),-1.7+E*.85,8.4,-.7,{p:H});n(1.8,.12,.5,me({color:15047334,roughness:.5}),-.6,7.8,.8,{p:H,ry:.3}),s(9.5,-3.5,7,6,.6,r+.03);let K=Vn(64,64,(E,A,b,N)=>{E.lineCap="round";for(let Z=0;Z<34;Z++){let et=170+N()*85|0;E.strokeStyle=`rgb(${et},${et},${et})`,E.lineWidth=1.5+N();let it=16+N()*32,Dt=(N()-.5)*26;E.beginPath(),E.moveTo(6+N()*10,it),E.quadraticCurveTo(32,it+Dt,48+N()*12,it+Dt*.3),E.stroke()}}),j=700,st=new si(new Ye(.27,.27),me({map:K,alphaTest:.4,side:Le,roughness:1}),j);st.frustumCulled=!1,st.receiveShadow=!0,st.count=j;let tt=Array.from({length:j},()=>null),ht=new _e,at=new Gn,pt=new Yn,Ct=new _e().makeScale(0,0,0),_t=new se;for(let E=0;E<j;E++)st.setMatrixAt(E,Ct),st.setColorAt(E,_t);i.add(st);let It=0;t.shed=(E,A,b)=>{let N=It++%j;tt[N]={p:E.clone(),v:Cs(A.x*2.2+(Math.random()-.5)*2,1.2+Math.random()*1.6,A.z*2.2+(Math.random()-.5)*2),a:Math.random()*6,b:Math.random()*6,s:.6+Math.random()*.8,on:!0},st.setColorAt(N,_t.setRGB(b[0]*.62,b[1]*.6,b[2]*.57)),st.instanceColor.needsUpdate=!0},t.sweep=()=>{for(let E=0;E<j;E++)tt[E]=null,st.setMatrixAt(E,Ct);st.instanceMatrix.needsUpdate=!0},t.litter=()=>tt.reduce((E,A)=>E+(A?1:0),0),t.update=E=>{let A=!1;for(let b=0;b<j;b++){let N=tt[b];if(!N||!N.on)continue;A=!0,N.v.y-=16*E,N.v.multiplyScalar(Math.exp(-2.6*E)),N.p.addScaledVector(N.v,E),N.a+=E*4,N.b+=E*3;let Z=Math.abs(N.p.x)<t.table.x&&Math.abs(N.p.z)<t.table.z&&N.p.y>-.4?.035:r+.04;N.p.y<Z&&(N.p.y=Z+b%9*.004,N.a=-Math.PI/2,N.on=!1),ht.compose(N.p,at.setFromEuler(pt.set(N.a,N.on?N.b:0,N.b)),Cs(N.s,N.s,N.s)),st.setMatrixAt(b,ht)}A&&(st.instanceMatrix.needsUpdate=!0)};let C={},L=()=>{let E=new Ae;return E.visible=!1,i.add(E),E};{let E=L();for(let A of[1,-1]){let b=new Ae,N=new Qt(new zs(.075,1.5,4),z);N.scale.z=.4,N.position.y=-.1,N.rotation.x=Math.PI,b.add(N);let Z=new Qt(new Ue(.05,.05,.9,8),z);Z.position.set(A*.12,1,0),Z.rotation.z=-A*.25,b.add(Z);let et=new Qt(new Hs(.24,.06,10,24),me({color:15044512,roughness:.4}));et.position.set(A*.34,1.62,0),b.add(et),E.add(b),E["h"+A]=b}C.cut=E}for(let[E,A]of[["clip",5750197],["shave",15044512]]){let b=L(),N=new Qt(new Rs(.62,2.1,.5,5,.2),me({color:A,roughness:.35}));N.position.y=1.35,b.add(N);let Z=new Qt(new Rs(.7,.34,.34,3,.06),z);Z.position.y=.24,b.add(Z);for(let it=0;it<9;it++){let Dt=new Qt(new Fn(.035,.2,.1),z);Dt.position.set(-.28+it*.07,.05,0),b.add(Dt)}let et=new Qt(new Fn(.16,.4,.06),p);et.position.set(0,1.6,.25),b.add(et),C[E]=b}{let E=L(),A=me({color:13146726,roughness:.5}),b=new Qt(new Rs(1.1,.18,.6,4,.08),A);b.position.y=.32,E.add(b);let N=new Qt(new Gi(.12,1.3,6,12),A);N.position.set(1.2,.36,0),N.rotation.z=Math.PI/2,E.add(N);let Z=new Ue(.012,.012,.26,5);for(let et=0;et<9;et++)for(let it=0;it<4;it++){let Dt=new Qt(Z,z);Dt.position.set(-.44+et*.11,.12,-.2+it*.13),E.add(Dt)}C.grow=E}for(let E in C)C[E].traverse(A=>{A.isMesh&&(A.castShadow=!0)});return t.tools=C,t}function h0(i){let{W:t,add:e,box:n,blob:s}=l0(i),r=oi(77);t.room={x:200,z:200},t.start={x:-1,z:-40,yaw:Math.PI*.95},t.lim={x0:-8.7,x1:12.6,z0:-55,z1:55},t.groundAt=C=>.26*$t((C-7.7)/.5),t.light={bg:13624300,fog:[13886698,70,330],sun:[1.85,1.72,1.5],sky:[.56,.64,.74],gnd:[.3,.31,.29],fill:[.19,.21,.23],env:.5,sunI:2.7,far:520};let a=Vn(1024,512,(C,L,E,A)=>{let b=C.createLinearGradient(0,0,0,E);b.addColorStop(0,"#5f9fd0"),b.addColorStop(.32,"#9cc8e4"),b.addColorStop(.49,"#dcebf0"),b.addColorStop(1,"#dcebf0"),C.fillStyle=b,C.fillRect(0,0,L,E);for(let N=0;N<26;N++){let Z=A()*L,et=E*(.14+A()*.28),it=30+A()*70;for(let Dt=0;Dt<26;Dt++){let ft=Z+(A()-.5)*it*3,Et=et+(A()-.6)*it*.5,U=it*(.15+A()*.4),J=C.createRadialGradient(ft,Et,0,ft,Et,U);J.addColorStop(0,"rgba(255,255,255,.16)"),J.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=J;for(let k of[-L,0,L])C.save(),C.translate(k,0),C.fillRect(ft-U,Et-U,U*2,U*2),C.restore()}}}),o=new Qt(new en(420,40,24),new ni({map:a,side:Tn,fog:!1,depthWrite:!1,toneMapped:!1}));o.renderOrder=-5,i.add(o),t.sky=o;let l=Vn(512,512,(C,L,E,A)=>{C.fillStyle="#808080",C.fillRect(0,0,L,E);for(let b=0;b<1500;b++){let N=A()*L,Z=A()*E,et=12+A()*40,it=A()<.5?255:0;C.strokeStyle=`rgba(${it},${it},${it},.10)`,C.lineWidth=1+A()*3;for(let Dt of[-L,0,L])C.beginPath(),C.moveTo(N+Dt,Z),C.quadraticCurveTo(N+Dt+et/2,Z-3-A()*4,N+Dt+et,Z),C.stroke()}},[46,46],!0),c=e(new Ye(700,900),me({color:3108748,roughness:.24,bumpMap:l,bumpScale:5,envMapIntensity:.9}),-366,-17,0,{cast:!1});c.rotation.x=-Math.PI/2;for(let[C,L,E,A,b]of[[-300,-90,80,26,8364966],[-330,40,110,36,9351350],[-260,150,60,17,7838872],[-280,-210,90,30,8956848]]){let N=new en(1,40,18,0,zo,0,Math.PI/2),Z=N.attributes.position;for(let it=0;it<Z.count;it++){let Dt=Z.getX(it),ft=Z.getZ(it),Et=Z.getY(it);Z.setY(it,Et*(.55+.75*hs(Dt*2.6+C,3,ft*2.6)))}N.computeVertexNormals(),e(N,me({color:b,roughness:1,envMapIntensity:.3}),C,-17,L,{cast:!1}).scale.set(E*.55,A,E)}let h=C=>(L,E,A,b)=>{L.fillStyle=C?"#777":"#77797c",L.fillRect(0,0,E,A);for(let N=0;N<60;N++){let Z=b()*E,et=b()*A,it=40+b()*120,Dt=L.createRadialGradient(Z,et,0,Z,et,it);Dt.addColorStop(0,b()<.5?"rgba(40,42,46,.13)":"rgba(170,170,168,.10)"),Dt.addColorStop(1,"rgba(0,0,0,0)"),L.fillStyle=Dt;for(let ft of[-E,0,E])for(let Et of[-A,0,A])L.save(),L.translate(ft,Et),L.fillRect(Z-it,et-it,it*2,it*2),L.restore()}for(let N=0;N<52e3;N++){let Z=C?b()*255|0:40+b()*150|0;L.fillStyle=`rgba(${Z},${Z},${Z+3},${C?.5:.42})`;let et=1+b()*2.2;L.fillRect(b()*E,b()*A,et,et)}},u=e(new Ye(16,280),me({map:Vn(1024,1024,h(!1),[1.6,28]),bumpMap:Vn(1024,1024,h(!0),[1.6,28],!0),bumpScale:1.6,roughness:.93,envMapIntensity:.5}),0,0,0,{cast:!1});u.rotation.x=-Math.PI/2;let p=me({color:13214268,roughness:.9});for(let C of[-6.9,-6.5,6.9,6.5]){let L=e(new Ye(.16,280),p,C,.012,0,{cast:!1});L.rotation.x=-Math.PI/2}let f=new ni({color:2763565,transparent:!0,opacity:.5});for(let C=0;C<9;C++){let L=[],E=-6+r()*12,A=-55+C*13;for(let N=0;N<9;N++)L.push(Cs(E,.013,A)),E+=(r()-.5)*1.5,A+=r()*1.3;let b=new Qt(new ss(new Wi(L),40,.022,3),f);b.scale.y=.1,b.position.y=.012,i.add(b)}let x=Vn(256,256,(C,L,E,A)=>{C.fillStyle="#b5b3ab",C.fillRect(0,0,L,E);for(let b=0;b<9e3;b++){let N=90+A()*150|0;C.fillStyle=`rgba(${N},${N},${N-6},.16)`,C.fillRect(A()*L,A()*E,2,2)}for(let b=0;b<14;b++)C.fillStyle="rgba(60,66,52,.07)",C.fillRect(A()*L,0,6+A()*20,E)},[40,1]),M=me({map:x,roughness:.95});n(.5,.3,280,M,7.95,.13,0),n(2,.3,280,M,-9.6,.13,0);let d=Vn(512,512,(C,L,E,A)=>{C.fillStyle="#5f7a3c",C.fillRect(0,0,L,E);for(let b=0;b<14e3;b++){let N=A()*L,Z=A()*E,et=5+A()*12,it=A()*7;C.strokeStyle=`hsla(${70+A()*34},${28+A()*28}%,${20+A()*32}%,.55)`,C.lineWidth=1+A(),C.beginPath(),C.moveTo(N,Z),C.lineTo(N+Math.cos(it)*et,Z+Math.sin(it)*et),C.stroke()}},[2,56]),m=me({map:d,roughness:1,envMapIntensity:.3}),v=e(new Ye(6,280),m,11.1,.27,0,{cast:!1});v.rotation.x=-Math.PI/2;let I=Vn(512,256,(C,L,E,A)=>{C.fillStyle="#6d6a62",C.fillRect(0,0,L,E);for(let b=0;b<5;b++){let N=-A()*50;for(;N<L;){let Z=44+A()*56,et=52+A()*20;C.fillStyle=`hsl(${36+A()*18},${6+A()*7}%,${et}%)`,C.beginPath(),C.roundRect(N+2,b*51+2,Z-4,47,9),C.fill(),C.fillStyle="rgba(255,255,255,.10)",C.fillRect(N+6,b*51+5,Z-12,4),N+=Z}}for(let b=0;b<5e3;b++)C.fillStyle=`rgba(${A()<.5?"40,44,34":"230,228,215"},.10)`,C.fillRect(A()*L,A()*E,3,3)},[28,1]);n(.9,2.7,280,me({map:I,bumpMap:I,bumpScale:3,roughness:1}),14.4,1.5,0);{let C=new Ye(80,280,40,90),L=C.attributes.position;for(let b=0;b<L.count;b++){let N=L.getX(b)+40,Z=L.getY(b);L.setZ(b,Math.pow(N,.92)*.62+(hs(N*.09,1,Z*.06)-.5)*9*$t(N/10)+(hs(N*.4,5,Z*.4)-.5)*1.4)}C.computeVertexNormals();let E=d.clone();E.repeat.set(12,42);let A=e(C,me({map:E,color:11056524,roughness:1,envMapIntensity:.25}),54.8,2.6,0,{cast:!1});A.rotation.x=-Math.PI/2}{let C=e(new Ye(26,280),m,-21,-7.6,0,{cast:!1});C.rotation.set(-Math.PI/2,-.68,0,"YXZ"),C.rotation.order="ZYX",C.rotation.set(-Math.PI/2,-.68,0)}{let L=new si(new Fn(.26,2.5,.42),me({roughness:.7}),290),E=new _e,A=new se;for(let N=0;N<290;N++)E.makeTranslation(-10,1.5,-138+N*.95),L.setMatrixAt(N,E),L.setColorAt(N,A.setHex(N&1?2500650:15855592));L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,i.add(L);let b=me({color:15329247,roughness:.75});n(.42,.34,280,b,-10,2.85,0),n(.34,.22,280,b,-10,.55,0)}let S=Vn(256,256,(C,L,E,A)=>{for(let b=0;b<105;b++){let N=A()*7,Z=Math.sqrt(A())*96,et=128+Math.cos(N)*Z,it=128+Math.sin(N)*Z;C.save(),C.translate(et,it),C.rotate(A()*7),C.fillStyle=`hsl(${78+A()*34},${30+A()*26}%,${20+A()*32}%)`,C.beginPath(),C.moveTo(-17,0),C.quadraticCurveTo(0,-10,17,0),C.quadraticCurveTo(0,10,-17,0),C.fill(),C.strokeStyle="rgba(225,235,180,.35)",C.lineWidth=1,C.beginPath(),C.moveTo(-15,0),C.lineTo(15,0),C.stroke(),C.restore()}}),P=[],w=[],g=(C,L,E,A)=>{let b=C>14?3+(C-14.8)*.55:.26,N=e(new Ue(.22*A,.42*A,E,10),me({color:6968386,roughness:1}),C,b+E/2,L);N.rotation.z=(r()-.5)*.1;for(let Z=0;Z<4;Z++)P.push([C+(r()-.5)*3.4*A,b+E+(r()-.2)*2*A,L+(r()-.5)*3.4*A,2.7*A,2.1*A,2.7*A,64]);C<14&&(t.col.push({x:C,z:L,r:.5*A,h:b+E}),t.sniff.push({x:C,z:L,r:.5*A,n:"\u5927\u6A39"}),s(C,L,5*A,5*A,.5,.29))};g(11.6,-30,7,1.1),g(11.4,2.5,6.5,1),g(11.8,44,7.4,1.15);for(let C=0;C<20;C++)g(20+r()*26,-120+C*12.6+r()*6,6+r()*4,1.2+r()*.7);for(let C=-134;C<136;C+=5.2)P.push([15.8+r()*2,3.4+r()*.8,C+r()*2,2.1+r(),1.3+r()*.7,2.4,34]);for(let C=-130;C<130;C+=7.5)P.push([-13.6-r()*2,-1.7,C+r()*3,2.2,1.5+r()*.6,3,30]);for(let C of[1,-1])for(let L=0;L<7;L++)P.push([-7+L*3.1,1.3,C*(66+r()*2),2.4,2.2+r(),2,40]);{let C=P.reduce((N,Z)=>N+Z[6],0),L=new si(new Ye(2,2),me({map:S,alphaTest:.45,side:Le,roughness:.9,envMapIntensity:.35}),C),E=new pn,A=new se,b=0;for(let[N,Z,et,it,Dt,ft,Et]of P)for(let U=0;U<Et;U++){let J=r()*2-1,k=r()*zo,$=Math.sqrt(1-J*J),nt=Cs($*Math.cos(k),J,$*Math.sin(k)),gt=.72+.3*r();E.position.set(N+nt.x*it*gt,Z+nt.y*Dt*gt,et+nt.z*ft*gt),E.lookAt(E.position.x+nt.x+(r()-.5)*.9,E.position.y+nt.y+.35+(r()-.5)*.9,E.position.z+nt.z+(r()-.5)*.9),E.rotateZ(r()*7),E.scale.setScalar(.75+r()*.55),E.updateMatrix(),L.setMatrixAt(b,E.matrix);let ct=.62+.38*(J*.5+.5)+r()*.16;L.setColorAt(b++,A.setRGB(ct*(.94+r()*.14),ct,ct*.9))}L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,i.add(L)}{let C=new ze;C.setAttribute("position",new ye([-.035,0,0,.035,0,0,-.02,.5,.05,.02,.5,.05,0,1,.2],3)),C.setAttribute("normal",new ye([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),C.setIndex([0,1,2,1,3,2,2,3,4]);let L=7e3,E=new si(C,me({side:Le,roughness:.9,envMapIntensity:.3}),L),A=new pn,b=new se;for(let N=0;N<L;N++){let Z=N%7===0;A.position.set(Z?-10.75-r()*.9:8.35+r()*5.5,Z?-.15:.24,-62+r()*124),A.rotation.set(0,r()*7,(r()-.5)*.4),A.scale.set(1,.28+r()*r()*.75,1),A.updateMatrix(),E.setMatrixAt(N,A.matrix),b.setHSL(.2+r()*.08,.35+r()*.2,.2+r()*.16),E.setColorAt(N,b)}E.receiveShadow=!0,E.frustumCulled=!1,i.add(E)}{let C=new Vi(.16,6);C.scale(1,.55,1);let L=new si(C,me({side:Le,roughness:1}),240),E=new pn,A=new se;for(let b=0;b<240;b++)E.position.set(r()<.7?4+r()*3.8:-8+r()*13,.03,-58+r()*116),E.rotation.set(-Math.PI/2+(r()-.5)*.5,(r()-.5)*.5,r()*7),E.scale.setScalar(.6+r()*.9),E.updateMatrix(),L.setMatrixAt(b,E.matrix),L.setColorAt(b,A.setHSL(.06+r()*.08,.4+r()*.2,.24+r()*.22));L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,i.add(L)}let y=me({color:10134438,roughness:.45,metalness:.6});for(let C of[-46,-22,16,34,52]){e(new Ue(.16,.24,17,14),y,8.9,8.6,C);let L=e(new Ue(.1,.12,3.6,10),y,7.3,17,C);L.rotation.z=Math.PI/2-.12,n(1.3,.22,.5,me({color:15263970,roughness:.4}),5.4,17.2,C,{r:.08}),e(new Ue(.42,.46,1.5,14),y,8.9,1,C),t.col.push({x:8.9,z:C,r:.5,h:17}),t.sniff.push({x:8.9,z:C,r:.5,n:"\u71C8\u67F1"}),s(8.9,C,2.4,2.4,.6,.29)}{let C=me({color:12069162,roughness:.45}),L=new Ae;L.position.set(9,.26,-10),i.add(L),e(new Ue(.55,.62,1.9,20),C,0,.95,0,{p:L}),e(new en(.56,20,12,0,zo,0,Math.PI/2),C,0,1.9,0,{p:L}),e(new Ue(.75,.75,.2,20),C,0,.1,0,{p:L});for(let E of[-1,1]){let A=e(new Ue(.24,.24,.4,14),C,E*.65,1.35,0,{p:L});A.rotation.z=Math.PI/2}t.col.push({x:9,z:-10,r:.75,h:2.6}),t.sniff.push({x:9,z:-10,r:.75,n:"\u6D88\u9632\u9F8D\u982D"}),s(9,-10,3,3,.65,.29)}{let C=me({color:9396024,roughness:.7}),L=me({color:3488059,roughness:.5,metalness:.4}),E=new Ae;E.position.set(11.4,.26,-19),E.rotation.y=-Math.PI/2,i.add(E);for(let A=0;A<4;A++)n(6.4,.16,.46,C,0,1.75,-.75+A*.54,{p:E,r:.04});for(let A=0;A<3;A++){let b=n(6.4,.46,.14,C,0,2.35+A*.58,-1.05-A*.12,{p:E,r:.04});b.rotation.x=-.2}for(let A of[-2.7,2.7])n(.2,1.7,.2,L,A,.85,.8,{p:E}),n(.2,3.6,.2,L,A,1.8,-1.05,{p:E}).rotation.x=-.1,n(.2,.16,2,L,A,1.62,-.1,{p:E});t.col.push({x0:10,x1:12.8,z0:-22.2,z1:-15.8,h:3.8}),t.sniff.push({x:11,z:-19,r:1.3,n:"\u9577\u6AC8"}),s(11.4,-19,5,8,.6,.29)}for(let C of[1,-1])for(let L=0;L<5;L++){let E=me({color:L&1?15789798:14246188,roughness:.6});n(3,2.4,1,E,-6.4+L*3.2,1.2,C*58.5,{r:.25})}{let C=[[0,.12],[1,.12],[1.18,.3],[1.3,.88],[1.42,.92],[1.5,.8],[1.62,.05],[1.5,0]].map(E=>new zt(...E));e(new fr(C,40),new wn({color:15044512,roughness:.3,clearcoat:.6,side:Le}),4.8,.02,10);let L=e(new Vi(1.24,36),new wn({color:10471887,roughness:.04,transparent:!0,opacity:.72,clearcoat:1,envMapIntensity:1.5}),4.8,.72,10,{cast:!1});L.rotation.x=-Math.PI/2,t.water={x:4.8,z:10},t.col.push({x:4.8,z:10,r:1.05,h:1}),s(4.8,10,4.4,4.4,.75)}for(let[C,L,E]of[[-3.4,3,2.3],[2.2,-16,2.8],[-4,-36,2.5]]){let A=new Xi,b=r()*9;for(let Z=0;Z<=40;Z++){let et=Z/40*zo,it=E*(1+.16*Math.sin(et*3+b)+.1*Math.sin(et*5+b*2));Z?A.lineTo(Math.cos(et)*it*1.25,Math.sin(et)*it):A.moveTo(Math.cos(et)*it*1.25,Math.sin(et)*it)}let N=e(new dr(A,24),new wn({color:5333612,roughness:.03,transparent:!0,opacity:.82,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8}),C,.016,L,{cast:!1});N.rotation.x=-Math.PI/2,t.puddles.push({x:C,z:L,r:E*1.05})}let D=me({color:6112048,roughness:1});for(let[C,L]of[[10.9,-39],[10.6,25],[11,10]]){let E=new en(1,26,12,0,zo,0,Math.PI/2),A=E.attributes.position;for(let N=0;N<A.count;N++){let Z=.8+.4*hs(A.getX(N)*4+C,A.getY(N)*4,A.getZ(N)*4+L);A.setXYZ(N,A.getX(N)*Z,A.getY(N)*Z,A.getZ(N)*Z)}E.computeVertexNormals();let b=e(E,D,C,.24,L);b.scale.set(1.15,.34,1.15),t.mounds.push({x:C,z:L,o:b,done:!1})}let _=(C,L,E,A,b,N={})=>{L.traverse(Z=>{Z.isMesh&&(Z.castShadow=Z.receiveShadow=!0)}),i.add(L),t.items.push({name:C,o:L,x:E,z:A,y:N.y0??b,r:b,vx:0,vz:0,vy:0,held:!1,sh:s(E,A,b*3.2,b*3.2,.7,.03),...N})},z=Vn(256,128,(C,L,E,A)=>{C.fillStyle="#d9e24a",C.fillRect(0,0,L,E);for(let b=0;b<9e3;b++){C.strokeStyle=`rgba(${A()<.5?"255,255,190":"120,130,20"},.3)`,C.beginPath();let N=A()*L,Z=A()*E;C.moveTo(N,Z),C.lineTo(N+A()*4-2,Z+A()*4-2),C.stroke()}C.strokeStyle="#fbfbf2",C.lineWidth=5,C.beginPath();for(let b=0;b<=L;b++)C.lineTo(b,E/2+Math.sin(b/L*Math.PI*4)*30);C.stroke()});_("\u6CE2\u6CE2",new Qt(new en(.55,30,20),me({map:z,roughness:1})),2.5,-3,.55,{roll:!0});{let C=new Ae,L=me({color:8018750,roughness:1}),E=new Qt(new ss(new Wi([Cs(-1.5,0,0),Cs(-.5,.08,.1),Cs(.5,-.02,-.05),Cs(1.5,.1,.12)]),24,.11,7),L);C.add(E);let A=new Qt(new Ue(.04,.07,.7,6),L);A.position.set(.6,.22,.2),A.rotation.set(.7,0,-.5),C.add(A),_("\u6A39\u679D",C,-5.2,-24,.3,{y0:.12})}let W=me({color:8226708,roughness:.75}),H=new wn({color:4942438,roughness:.4,sheen:1,sheenColor:new se(.4,.2,.5)}),K=me({color:10134704,roughness:.8,side:Le}),j=me({color:3883080,roughness:.8,side:Le}),st=me({color:13068378,roughness:.7}),tt=me({color:14186794,roughness:.3}),ht=new Xi;ht.moveTo(0,.3),ht.quadraticCurveTo(.6,.42,1.25,.05),ht.quadraticCurveTo(.9,-.2,.5,-.34),ht.quadraticCurveTo(.2,-.4,0,-.36);let at=new dr(ht,10);at.rotateX(-Math.PI/2);let pt=[],Ct=(C,L,E)=>{let A=new Ae,b=new Qt(new en(.42,20,14),W);b.scale.set(.78,.82,1.35),b.position.y=.62,b.rotation.x=-.18,A.add(b);let N=new Ae;N.position.set(0,.86,.42);let Z=new Qt(new Gi(.17,.26,6,12),H);Z.position.y=.1,Z.rotation.x=.25,N.add(Z);let et=new Qt(new en(.17,16,12),W);et.position.set(0,.38,.08),N.add(et);let it=new Qt(new zs(.045,.2,8),j);it.rotation.x=Math.PI/2,it.position.set(0,.36,.31),N.add(it);for(let Et of[1,-1]){let U=new Qt(new en(.03,8,6),tt);U.position.set(Et*.14,.41,.15),N.add(U)}A.add(N);let Dt=new Qt(new Fn(.4,.05,.62),j);Dt.position.set(0,.55,-.72),Dt.rotation.x=.12,A.add(Dt);let ft=[];for(let Et of[1,-1]){let U=new Ae;U.position.set(Et*.26,.78,.05);let J=new Qt(at,K);J.scale.x=Et,U.add(J),A.add(U),ft.push(U);let k=new Qt(new en(.36,14,10),K);k.scale.set(.28,.62,1.25),k.position.set(Et*.29,.66,-.08),A.add(k),(ft.fold||(ft.fold=[])).push(k);let $=new Qt(new Ue(.03,.03,.34,6),st);$.position.set(Et*.12,.17,.05),A.add($)}A.traverse(Et=>{Et.isMesh&&(Et.castShadow=!0)}),A.scale.setScalar(.92),i.add(A),pt.push({g:A,h:N,ws:ft,f:E,x:C,z:L,y:0,a:r()*7,t:r()*3,m:0,v:Cs()})};[[1,-8],[-4,14],[2,-44]].forEach(([C,L],E)=>{for(let A=0;A<6;A++)Ct(C+(r()-.5)*5,L+(r()-.5)*5,E)}),t.scare=(C,L,E,A)=>{let b=new Set;for(let N of pt)N.m===0&&Math.hypot(N.x-C,N.z-L)<E&&b.add(N.f);if(b.size){for(let N of pt)if(b.has(N.f)&&N.m===0){N.m=1,N.t=-Math.random()*.25;let Z=Math.atan2(N.x-C,N.z-L)+(Math.random()-.5)*.9;N.v.set(Math.sin(Z)*8,8+Math.random()*3,Math.cos(Z)*8)}A&&A()}};let _t=[];for(let C=0;C<4;C++){let L=new Ae,E=new Xi;E.moveTo(0,0),E.bezierCurveTo(.1,.35,.42,.38,.4,.12),E.bezierCurveTo(.38,0,.2,-.02,.24,-.12),E.bezierCurveTo(.22,-.3,.04,-.22,0,0);let A=me({color:[15913034,16777215,15766090,9422054][C],side:Le,roughness:.8}),b=new dr(E,8);b.rotateX(-Math.PI/2);let N=[1,-1].map(Z=>{let et=new Qt(b,A);return et.scale.x=Z,L.add(et),et});i.add(L),_t.push({g:L,w:N,x:10+r()*2,z:-40+C*26,p:r()*9})}let It=0;return t.update=(C,L,E,A)=>{It+=C,l.offset.set(It*.004,It*.006),o.position.set(L*.6,0,E),t.scare(L,E,A>9?6.5:A>1?3.4:2.2,t.onScare);for(let b of pt){b.t+=C;let N=b.g;if(b.m===0)b.t>1.4&&(b.t=-Math.random()*1.6,b.act=Math.random()<.55?"p":"w",b.a+=(Math.random()-.5)*2.2),b.t>0&&b.act==="w"?(b.x+=Math.sin(b.a)*C*1.1,b.z+=Math.cos(b.a)*C*1.1,b.x=$t(b.x,-7.5,6.5),b.h.position.z=.42+.07*Math.sin(b.t*18),b.h.rotation.x=0):b.h.rotation.x=b.act==="p"&&b.t>0?Math.max(0,Math.sin(b.t*9))*1.5:0,b.y=0,N.rotation.set(0,b.a,0);else if(b.m===1&&b.t>0){if(b.x+=b.v.x*C,b.z+=b.v.z*C,b.y+=b.v.y*C,b.v.y=Math.max(b.v.y-3*C,1.5),b.a=Math.atan2(b.v.x,b.v.z),N.rotation.set(-.35,b.a,0),b.t>5){if(b.m=2,b.t=0,pt.find(it=>it.f===b.f)===b){let it;do it=-48+Math.random()*96;while(Math.abs(it-E)<22);b.lead=[(Math.random()-.5)*8,it]}let et=pt.find(it=>it.f===b.f).lead||[0,E>0?-30:30];b.tx=$t(et[0]+(Math.random()-.5)*5,-7,6),b.tz=et[1]+(Math.random()-.5)*5,b.x=b.tx-14,b.z=b.tz-10,b.y=16}}else if(b.m===2){let et=$t(b.t/2.6);b.x=Ft(b.tx-14,b.tx,et),b.z=Ft(b.tz-10,b.tz,et),b.y=16*(1-et)*(1-et),N.rotation.set(.1-.3*et,Math.atan2(14,10),0),et>=1&&(b.m=0,b.t=0,b.a=Math.atan2(14,10))}let Z=b.m>0&&(b.m!==1||b.t>0);b.ws.forEach((et,it)=>{et.visible=Z,et.rotation.z=(it?-1:1)*Math.sin(It*(b.m===1?34:24)+b.x)*1.05}),b.ws.fold.forEach(et=>et.visible=!Z),N.position.set(b.x,b.y+(b.y<.3?t.groundAt(b.x):0),b.z)}for(let b of _t){let N=It*.5+b.p;b.g.position.set(b.x+Math.sin(N*1.3)*3,1.9+Math.sin(N*2.7)*.7+Math.sin(It*9+b.p)*.12,b.z+Math.sin(N*.8)*7),b.g.rotation.y=N*1.3,b.w.forEach((Z,et)=>Z.rotation.z=(et?-1:1)*(.25+Math.abs(Math.sin(It*11+b.p))*1.1))}},t}var Cs,zo,Vn,me,u0=jn(()=>{cs();Of();As();Cs=(i=0,t=0,e=0)=>new X(i,t,e),zo=Math.PI*2,Vn=(i,t,e,n,s)=>{let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t,oi(i*3+t+7));let a=new _i(r);return a.colorSpace=s?di:xn,a.anisotropy=8,n&&(a.wrapS=a.wrapT=Mi,a.repeat.set(n[0],n[1])),a},me=i=>new un(i)});var yh,f0=jn(()=>{yh=["gIB/fn19fHx8e3t7e3p6fH5+fn5/f355dHJzc3FwcHN2eXuFkJicnZ2foaCem5eUkIh5b2lmY2NjZWZnaW1zeHyFjZCPi4V8dGxkX19gYWBgYmZrdomUnaGioqKioaCfn5+fnZqUioB/g4iMjIiIiYN5dnh/hHZnYFxXVFRXXWdqY15fYWRkY2RmaWhnbY6krrO2t7e2tLGuq6afjWlbVlVXW15hZWtucXl/hYN6a2JcVVJPTElJS01TW2Z9maWpq66xtLWzraWel46JiZWgpKOgn52goJ2XlpSBbF5WVFtiY2FXT0tJR0hLUFdibHiZqbG2ury9vLixppuPhn1mXFVSUFJVV15nd42Xm5qenZqSg21gV1BNTU5PUVdifZqjp6usra6srKqpqKioqKiin5iTi3ZnW1VPT1JYYWRiXFtaWVhYXWNpbXGKmqWtsbS0s66oop2amJOAbmJZVlRTU1VWWVpaXWFwiJWZlIptYlxdYGFgXl5jcYiZpayzt7i4t7W0sa6popl8Z11aXWuNmpqGaV1ZVlVWV1lYVVJWYoWiqaysq6WXgWxwgo6Ib2JaWlxjbHqKg3JmYmVvf392al9XUU1KSkxOU1dcaYylsLe6ubi1s6+sp6KekY2OmqSqq6ahmo55b3J9kpeTjI2UnKaqq6mggWFaV1ZXVlRRT0xLTE1QU1VVVlRTVFliZm5mXFdSUlNYXGJweZOhqa6ytbe4t7WxrqupqKuxtri4s66ppaCck46KfGlhZn+gq62rpZ2LZlhQTExKSEVEQ0VJTVVgaG1rZmFhYV1bVU9NT09SWWFzkJqeo6eqqqypo5+UjpOhrK+uqJ2WmJuhqq+ys7Gtr7a8v8DAu7SpgmRZWVdRTUZERERITlRXXF1XVlRSVVdYVVJQTE5PUVdeaGdlZGFocX+Jk5qan6KmrrW6u7q3sq6rqKeop6CcnqGmrrW5u7m1rqeYe2peVk9IQ0BBQkNEQ0JER0pOVV5qfo2KhndoYFtWVFVWWWOAoK64vsHCvratpJV9c2xwfo+ZqLbAx8rKyMXBua6ei2tYSj85NjU3Oj5DSEtKSk1WZYCGaVtVUEtJSEdHR0ZFRUdLU153nquzuLy/w8fIyMfFwsLCwcC+uKyWbGJphJGSlpKPmqizuLu5sqFoUUdEQT89Ojc0NTc6PkFER0pLTVFXWlxZUEtMT1JUVVllj6extbi9wMDCxcfJycS5sKyoqKyur7O0sre/xsrNzMjEvrKghGFRRjw1MC4vMTQ4Ojs6Oz9ETFJTUUtEPz07Ozs5NjY5PUFKXZu0v8TGyc3Q0tPT0tHPzMnIysrJxrytpqSbmaKnqKWYjaa2vb+9taeDVEU+OjY0MS4sLCwtLzE0Oj9AQEJFS1BOSUdCPTo5OT1DSE5fmrK/xsrO09fY19bU0tDNy8rKxrZ0Vldhe5WfrLSysLfAxcfEuqdlSDw3MzAuLCknJykrLjI4QEhMT1VmjZWFZFNJQj08QEdNVGmhs73Dyc7S1NXU0tDOzMzMzMzJv6iIiJWmr66tsK6kqrjCx8e+qGtMPjo4NDEvKygoKywvNDk/RUdGSlBTVlZRSUE8OTc4O0BDSFSGp7K6wsnO0M/OzMvJycjIyce7m2Vtj6Gssbe8vr7ByM7R0c3FvLKDT0dBOzYwLCstLzM6Q0hMUVFVZHdxY1NEOTMwMTM1Nzk+RlFhpbzGy87Pzs3LysrLycfEu6ynppKLqrnBx8rM0NTV09LRzci7a0I4Mi0qKSorKywuMjU3O0FDQT88OTUzMS8tKysrLC0wNT1HY66/yM3Oz8/Pzs3Nzc3Jv7azsrW9xczS1tfa3N3d3t3Z1c2+h0Y4MS8tLCwsLTA0OD5FSUdDPTg1Mi8tKignJicoKy4yNjpDXqm4wMfKyMbIzM3OzMW5tK+dnrjFzdTY2dze39/f3tnUzLROPDMvLy4tLi8vMTY7P0RGRUA5Mi4sKignJiYmJicpKzA3P0iHtLi8wcHDys7Q0MzBt7iytMXP09fb3d7h4+Tk4+Dd18y5a0Y7NzUzMC8vMDM4PUFEQzs0MC0pKCclJCMjIyQkJiovNUFbeJqusrW/xsnMy7+uqZ2VuMnQ1tze3+Hj5OXk4t/a0LprQjQwMC0rKywsLjM4P0RCPTcwLCknJSQjIiIjIyUoLTNDYZqzvby9xsnIzMzBt7q0sMPO09ng4uPm5+fn5+Xi3dTEoUY1Ly0sKywtLzAzNzs7OjcwKicmIyIiIiEhISIkKCwzPURQc3eQt8HAxsm7j56nnbfL0tjd4OHj5efn5+Xi3dTDoEk4NDMwLS4vLzM5PT9CQTkyLiwqKSopJyYmJSYqLTA0PUZISmKnr7nFwZdemXpqvc3Q19/g4OTn5+fo5eHc1MShUUA6NzQyMS8vNDg4Ojw3MjAuLCwsKyknJyYmJiouMTU7Oz5Rna+9w7WTlV9HXrrCytfc3eDk5ufo6ebi3tXCl1E+NzQwLCsrKistMDI0Mi4sLCwsKyooJyYkJCUoKy0xNjg/W628x8m9qa2vrcDN09ng4uLm6enq6+nl4dvPvJ1OPjo1MC0qKSkqLC8wLy0qKSkpKCgoJyUkJCUmKSsuMDM9TFiqw72IfKeesMbO1N3j5Obp6uvr6+nm4trPvnZFOTMxLyonJycoKiwsKiglJCQjIiMhICEhISMnKiwuMjc/RlyurGBbcl+Xw87U3uTm5+rs7O3t7Onm4drNu6xqSERDOTIyMjA0ODQtKickIiEhHx4eHh4eICEiJScnKTA3QVZURElcWmi2xs/Z4OPm6uzs7u7t6+jk39jOwq5eSEE6NTY7PT49NzEvLCgmJiMgHx4dHB0eHh8hISEkKCsyNjIuMTY7SZ6+z9rg5Ofq6+zt7Oro5uHZ08q4h19SRkRHSU1bWkhAPDUvLComJCQjIiQlJSUnJyUmKSkrMDAqKjAzOFK1xtTf4+Xo6+zs7Ovn5ODYzLybTkA/QkNEUGlnZmhNPTo4MCooJyUlJyYkJSclIiMlJCUpKCUlKSwvOmK4y9fe4eTo6urq6ujk4d3UycGxUkJBOjY6Qkl4t7OamVg4MDEuJiAbFRIRERERFRshMJ/O2uTq7Ozt7enk4NrTzs7NzM3Ozc3R1tzf39vPeC0hHBcUFBQVFxsgKT+7zM7R0sulPjEsLTQ/R02WvsjQ3OXo6OXeyk00KiMfISEhJjFBs9Xf4ODg28+8TS0lJyorMkFKXbzN1d/m5+LXriwfHRsYFxkbHSU2ntLg5ubk4NnJaDElIiMoMTtDU7TM2OLp6+jhyzYiHxwaGBkaHSIvXc/g5ujn4tzSuEArJCMnMDg6RIvD1+Pp6+rl0zskHxwYFxcXGB4mOsTd5ebl49vOrjcmISAiJiwyNUi91+Tr7u3p3bUyJiEeGhkZHCAoQs3f5unp5d/VujgmIB0cISUmKzVOxd7o6uro22MtJR0ZGBcVFx0iL7zd5Ofq5+HbzE8vJyIgJS8wM1PB1OPr7u7s5cw5KyMcGBcWFhohK5TX4ubn5uHZzE4sJCAdHyQoKTBNxNvn7O3r5M8+KCEbFxUVFRgeKVbV4+jp6ebh1r07KSMgICUqLDNTwtnn7e7t6txbLCUdFxUVFBUbIzbK4Obo6efh2cc7JiEeGx4kJic3sM3f6+7t6+K8LSUgGBUUExQYHyqm3OXo6ejl3tOnLiQhHiAlKS01j87c6O7v7unXQygkHhcUFBQWGyQ80ePn6Onn4djEPSUiIR8jKysvRr/V4evv7uzkuSokIhoVFBQUGCAqfN3n6Onq5t7VtTEiISEgKDAqMnPH1+Ps7+3p3D0iIBwWExMSExceKbLf5ufo6OPb0GIqICEhISozLDexzdvn7/Hu6t09JCMeGBQUExMXHyzB4ujp6unk3dOMKyEhIiEpMiw3ts7d6fDx7urcNyIgGxYTEhERFh4rxOPp6erp49vRViceHR4eJzYuOsLU4Orw8u7s3jIgIBoVExIQERceKcjl6enq6ePe1lQoIBwdHik3MD/B0N/p7/Hv7N00IB4ZFRIPDxATGSOj3+fo6Ojk4NaOLyAcHyAmNjQ+vNLf5+/z8u7klickHxkTEREQEhkiXt7n5+jq5+HbwDUiHR8eIzIuM6TK2eTt8/Lu5bYtJSAaExAQEBEVH0/b5ujo6unm38tJJh4hHyAsLzFJvdfi7PPz7+fGKyMgGhIPDg0OEhoy0+Tn5+jo5eDOQyYdHh0dJikuSLjU4e309PDr0zInJBwTERAODhMbO9jn6urr6ufk118qIB4cHiUkKlPD1ODt9PTx69EvJyMaEg8PDg0QGDjX5+rp6+vp5NRVKx8dGxshIyY+xdjh7fX08ezULykmGREQDw0NEBc02Ojq6evs6ubVTSofHRwaHiElNbTV4e319PHr0DArJRgREA4MDA8XMtjo6efr7Onm1lAsIB0dHR4gJTi51uPv9fXx6sgzMSYaEg8ODQwPGUfe6urn6+3q5dJILSEeHRsgJCY4w9rl8Pb08eixKiwiFxEODAsMDxld4uvq6Ovs6uXMMygfHBwbHyQrS8jb6fP29PDlUyorHRURDQsLCw8dxObs7Ors7erkyTQmHBscGyAlK5PT3en09/Xw4TUmKxsSDgwLCgsPH9Pp7Ovr7u7r47YtJxwaHRwgJi6e1uLs9Pj17t0xJCkcEg0LCgoLECLY6+zq6u3u7OSuKCUdGh0eICMvvNXh7vX39e7VLSooGRINCgoKChEq3Ovs6ujt7+vhvyofGxwdHSIlLLfW4e/2+PTt1CcoNBsQDQsJCQsQJ+Ds6unp7fDt4JgrIRscGxojKCms2N/t9/n17dQpJS8eEg0JCAkKDyXe7Ovp6ezw8Oa4JyIfHR4dHyMvttHd7PX59u7aNiInIhUMCQkICA4j2Orr7Orr8PDq0DIkHhwdHiMlKYvT3Onz+Pfx4j0hJyAVDwsIBwkMFbrp6unq6+/x7NlQLyEdIB4gKzVFxNzn8Pb28erJISAiFg8NCQcICxAv4ejq7Orr8PDju0wpHB4fHyo/S7fY4er1+PTu4TIbIiARDAwIBgkOFqjp6ubr7ezw79dQRCQbISAdMLywyd/j7ff48+vQIxofGA8MCgYHCQ4h1+nr6+rp7/Pq01IpISIhHB4wscvV2+Tx9/jx5ccjGB0VDAsJBgYKDyTi7enr7evv8unGOSkiIx8YIFzAzN3i5vL59/DmvB0WFhENCgcFBwoRN+Xt7u7t7fHy5GI1KR4gHhcjwcrJ4+rr9Pn17uq+FBEXEAkJBwQGDRc35PDw7+3u8vHhUSwhGhwcGiWbydfm6+71+Pbx6VwUEhYRCgcFBAYLFj3i7/Hu7fDy8ee8KiEbGBkbIkTI2eft7vT49/LsxhYRFhEJBwYEBQoSLt7t8O/u7/Px6c0sIB4ZFhgbLtTg4+7y8vf69OjgNw4OEgoFBgUEBxAf0uvt8PPx8PTv0TwyHxYWFhglxN/j6fH09fj48uS9GAsODgcEBAQFCxQq5PDv8fPw8fTrwjooGhgXFB6O19/o7vL19/n27Ng7EQkNDAUDBAQGDx9l6PLy8vLx8/LkkTEgFxcXFiG44Ojq7/X3+Pj159A6DgcLCgQDBAMEEi+q6fTy8fTz8vHmWighGBUXGiKt4ens8vb19vn26NlSDwYKCwUDAwMFDhxm5e7w8/Pw8vLlwmQpGx0dGSKu3ejs7/P08/X069eKFggJDQkFBQUGDBo02evu7+/s7fDr1EksIR4eHydR1eft7vH08/Hz8OTMJg4ICwsIBQUGCREfrOPr7e7s6u/w5sQ6Jx8jJiMrr9zp7u7w9PPw7+/ieSAOBwoLBgQGBwgTMaTe7u/u8fHu7ufBNzEjHiIfIaTi6Orv8fLy8vLu33AgDwgICQcFBQYJECC34erv8/Lv7+/o1qkvIB4fIChN1efs7O/08vDz8eBoKRIJCgoGBQUGBw0bSdvo7fDx8PLx6tvENiMiHxskUcfd6u7w8/Px8vPq104VCAkLCAQEBQUJEy3M5O7y8/Lx8vHozkksHhodIipZ2ebr7vL09PLw7+WwIBAKCAgHBQQFBw0bO9Pp7/Dy8vDu7eO+QTMkHyEnPM7j6u3v8fPy8PDr0zUeDwcHCQgFBAYJEB490+jv8PDw7+/t5LcvNTopJC08vePt7e3x8/Hu7erdQBoOBwYKCQQEBwgKGpHM5PHx7vHx7e7qyjQ6LiMpLS3H5+vt8vHy9PLs7OdSGRAIBQgJBQMFBgkVMsrm7u7x9PLu7+zaXjkxKiYmNMHe6e/y8vPz8e/t5sQgEQoGBQYHBQQGCQwYrdzm7/Lw8PDu7OjYXj41KzFIpdTn7vDx8vPz7+rn3kYcEAgEBggGBAQHCg4aZN/p7fDw8PDv7efYr1VPOzqTxdTl7vHy8/Lv7erk3agdEAkFBQgIBAQHCAsaUM7k7u/v8O/t7enZu6tPPE+qxNvn7fDy8/Ly7+fi3r0kEwoFBQcHBQQGCQsSKr7c6e/v7/Du6unl17NaaKGrutLi6u/z8/Hw8e/n3th/HhAJBQUHBwQEBgkMEyjC3+nt7/Lx7evr59m8ZEtLZLfT4ujs8vTy7/Du5+HbSRgQCgUEBgYDBAcJChMqvuPu7+/09O7p7Oraw5c6PLLI0ODp7fH08u7v7uTY2bgbDgoGBAYHBQQHCwwQI8Pd6vDw8PLx7ezr4s/KyKijxczW4+ru7+3o6Ori2NnHJBUPCAUHCQYEBgkKDRkqquPu7u7x8vDu7uzk3NXHwc/U0drm6uvs6+Xj5uHQxbgpFA0IBgcIBgUGCg0PFyq84u3v7vDy8O7v7ufd2dfOzdba4Obp6ero4+Hh1ratmyYTDAgGCQsHBAYLDhEaKYzh6+vt8fHt7e/u6OHY0tng3dnh6Onn6eni29rLQDlAJRUPCQcIDQsFBQsSFBolOtLn6urt8O7r6+3t593c4ePh3+Hm6urm4+HZyLNAKSkoGhELCAgMDwoGCA8WGB0uvN/o6Oju8O3q7O/s5uDh5OXk4uPn6efk4NrKl0QuIiIgFw8KCAgNDgkHChIZGyI5zeTq5+nv8Ovq7+7q5uLh5ujj3+Xq6Ofm39HDpzwpISAgFg0JCAgNDgkHChMaGyE90+Tn5Obu7+rq7ezp5+Lf5url4Ofr6ufn4dfPvT0oIB8hGA0JCAgMEAsGCRMbGx4yx93k4+Xr7uvp6+7s5uDj6uvm4ubr7erl4dzTu0IqHx4iGQ4KCQgKEA0HCBEZGR4ug9Xj5OTq7+zo6+/t6OPk6uvn4+bs7enm5N/TuTwpIyAfGRALCQgKEA8ICA4XGhwkPdDi4+Lo7u3q6+7u6uPj6uvo5OXp6+ro5N/YwTwuKB8cHRUMCQgJDQ8JBwsVGhofMcXg5eTn7e7r6+7u6uXk6Orp5uXo7O3p5uPczGE1KSEeHhYNCQgICw8LCAoSGRodKq7b5OTk6ezr6uvr6ubi5Onq6Obp7O3r6ebf1cJILyUgHhkRDAkICQ4OCQgNFRkbIznK4OTh5Orr6enr6+jj4ufq6uno6u3t6ufh2MqVNSchIB0TDQoJCQ0PCggMExcYHzK62+Lh4+rt6ujq6+rm4uTo6uro6Ovs6+nj2suOOSwjICAYDgoJCQsPDAgJERgYGymm2eTk4+jt7evp6uro4+Hl6enn6Ovr6urn3s22UTYqJCEZEAwKCAkODgkIDhUXHCg/zuTm4+fs7Orq6eno497i5+fm6Ovr6uno49rJaD8zKSQcEQwKCQgMDgkHDBQWGCVNyt/l5Oft7ejn6uzp4drh6Ojk5ert7Oro5N/Tp0A0KSIdFA4LCAgLDgsIChEXHCU3v9/m5Ofs7Ojp6ejo5t7c5ujj4+rt6+no5t/TpzwyKyMcFA4LCggKDg0JChAWGyc7ptrm5uXq7Orq7Orn5uHe4+fk4efr6+nn5eDVskM4LCMgGRENCggJDQ8KCQ0VGyM1ZtHk6Ofq7evp6+vp5+Ha3+bl3N/o6ujm5N7TxJo+LCUhHBUPCwkJDQ8MCQwTGiEuVs7h5+fq7ezp6evq59/X2uLj397j5+jo5eLdzZ9TOSUfIBsRDAoICg8PCgoQGx8lP8Tb5ejp7O3r6uvq6OXd2ODm493j6Ojo6OTf3dJQMCofGBsbEQoICAkNDwsJDhkiKTdg0+ju6+nr7e3v7uni4eHi5OPg4eTm5uXf1tXRTyYiIBgVGBcPCgkICg0PDAsRHi0yQMvm7/Du7/Pz8vLx7Ojo5+Lj5uHZ3+Xf0MrNvTojGxkYFRISEQ0LCQgJDQ8NDhYgJTjM4env8fHy9PTy8e/r6efk4+Ti3Nzg4NjLtkAoIR0XEREVFA4KCAkLDg4LDRYjKS9l2erv8PDy8/Py8vHu7Ojm6evm3uDk49/WvWxLLBwYFBARFRMNCggHCxIPCg4cKS9cy9vq8fDu8fPy8PDv7erm5err4dTa4dzKkD8yJx0XEw8NERUSDgsJCRAYEQsRJTc0VM/i7PDv8PP08vLy8O/u6eXr7OLS2NvOoUIvJyEYFBQRDA0UFxEPDQsNGB0TEB1BZqvS4ejt8PHy8vLz8/Hw7+zl5enjz8LLvDspIh8cFxMRERAPERQTEhEODhMdHBYaL4C60N7l6u7x8fLz8/Ly8vDt6ejo5dzQyr5LMSkiGhcWEhAQEA4OEhUTEhUVFBgiJiYzXr3U4OPl6+/v7/Hx8PHx7uzs6eHa29OtRzwuJSEcFxUUEhERExMTEhIUGR4iISAjMUtaer/R2uLl5ebr7u7u7+/u7u3r6OTf2tjRrD88MyQcGxkVFRYUERMWFhUXGxsbICgvNEBLRlS/z83K0tvf4OHh5Ons6+jo7Ovo5uXi3tvUvE9HOCYeHhsXFRcXFBITFhgaGxsfIyMjLEqeiYGZjqzH0M/S2drZ4Ofo5unt7uzr6uno6OTb1tXJbkI3KiIgHRkYGBYTExQVFhcbHx4cHyYqLTlaYlWRrqu90NTPzdjg4+Pk5+np6enp6Ono493c29G7dUQzKyUfGxoYFxgYFRUZHBsaHSAjKzEsKjVITF25xcHDzdLT1tve3+Dh4uXp6ujm5+rp5+Xj3trUxXxHOSsiHhwZGBcXFhUUExUXGBkdISIjJikuO1FYXKTD0NLJwNDe4NvX2+Dl5+Xj5+vr5uPk5OTi3NDFv4w3KyUhISIeFxYYGhkbHR0cHiAhJTE2MDVMVUZRkqG8z9DH0NvXw8rd39fX4OLe2djb4OLe1tTa2MRxobNSMSkqKSQfHiEjIyAcHCMrJiEjKzAzNjIvSMGuOD/F087My8PI2N3Xz9PX19XT1Nzg29Pa4+HTzNTX08y6WktHMSMiKCslIB4dHR8hJCcmJCYqJyMnNEFGT0MxNLDOwZ7I2trMvc3c4NvR0tve2tba3t3Y1djb1ca9w7xWOzY0MjAqJCMiHh0jLCghISQlKjg5LjBDRz1ty8qrrcvR0NPX1tbY08nM19rV0dLU0tHR0tHNyMjEajk+X0QsJiglIicvLSMfICUtNjkzLzA0OT5GU1VMWauwocDV1sKbx9bW1NbW0MjDv8fU1sq3vMTCxMnDqWxqYGJtTz4+PzQtMj08My4rLTc9NDJFaz4vMkulpVRBS5yXV6vLzb26yczDvcbQ1tbOvr7IysbHycO4usTFqklPtb1bPUZPOC4xNTM2PTYsKSorMDs7MDE6OTE1SH2geUI9qMy+RlbIz8jIzMfDyMvO1dnQq5/Hz8i/wcjJwre4vqZHWMfObiwsVsBlLScyRD0wLzc8NCsoMEdMPD95kkVFrcS8dEhFc8PLwZVSWLHKz8vGx8W+vL/Cy9PQuW2pubKzup1DRajBvHA5MEC+xl40NUNQRjo3PUdBNzc/QTs7R2uKTjkzOEqSr61tRkNlvse6fKXGy8Czv8bCvcHGyMi6XV3Bz8q2Y0RCmcfGoEhDRUdGQD9IU1BVdV5COjg3Qqy+ZTg3QkdNWE9HYLKuamNyV1arva9to729rK/Dx7JYp8vQwGBZs8TAo26rt55WcayiXFBPUl5gTUtymVNIUk9BRF1fTFRmST5Pp5xPRk+ZuLFRRGGljZW2s19LV2yYtryqY3abYUtRn7euW1KpuoxEULG6q2pLSqvGukY+frq6vL+nQjtcvcK0XUM/S6G1plpQU05Rl7e1mmFUTFOfuLabUkpXimNQlcHAXz9Hc6KimYGRomVDRJy9s2ZTWoGhk1lZm6JhW6Oyo2JaaKGwpm6Ss69ZSFehrqmTZGWGkZOXa1FaqqpSRm+wn2F9nW5UUVJXiKSNZY2dZFNwrrKqo41dXpGTWleesptQSVF1r7qygFdOSVWvvKlcYpGEdo9yWWSira+uckVHoLisgG1cUmOelnafq5ZdYo6MZmCEpqRkU2+pomNZZoaVlnVojqB4WGSfoXhmbnV5g3hlYGh5i454ZnOgpYJcZ5iTZmeWo5+ZgGBgk6SalaObXFiYq3hLSmGmrp5YTFJtlY1nW2egq5tlZZCcl5efpaedY1RrqqtyVVdhfaOomHRxX1BUj6SUcWZaWo2nnX2GjHaDnZ+Sh395iJCBh6KmjWFcYICrr3lRWWpaVXafj2pmaJGro1lSnLSpb2d8j5N6YGihqp2EeGRWVWSYqKNuWmJuZGWCiHWUqaaFYltch6ytj2d2dF5egZaPj5F4aneBamydqaGMemtiao6NdIKXhF5YYnmQlZSXnJVsYXGUj21gYXWWiF9dg52am6CUbnCFc2iAnqSno39cYISTkJiZeF1XXG6MiXBnYVpYXmmGnqKZk5uZgo2ho5yfnWxXXHSSoKqrqKikiGZudV1PSkdHT2F5ipGLhZmilnaPop6LkaCmp6KMbpCoq6OaiWRaYXd3Y1pYWFlcXVxjgpJ+dZOgn5mPcmyUpJpxc5KPcm11jqCkk3GCkGdWXImhoZFqY3CFgYmWjm5tfnJmb4qIgJCYkYV2ZV5njJF6c4KDdXaJlJmdm5GGg3x6kJ2UbWd4hXNxhIqAe3puZmdudHZzbW15hXt1f42OiIKEj5eXkpOUjXlycG51iYp1b3qJiISAf4aMhXBnZ218jI6Lj457bGtwd4eTlZGNgnJwe4WGiYRwbYGMenOIkYd3eYCIj4x6doaLfnV3ent8eHmHj4V1eYB3cnqHh4SCe3d8goCCiId9e4B+fIeOiX9/hYV/e3h3eXp4eH2CgoOFgXl6hYqGfHZ1eX9/e3yBg4WGf3d8i4t+eoSGgoGDfHl/hH97e3t4d3h8hIiEfYGIhoGBhIOAf3t4eoCDgHx7f4J+eXyGiIF8f4ODgH5+gYJ+e32Bfnt7fH+DhoSBgYJ/fH2AgIB/fXx/gX59f4F/foGDgX5/gIGBgYGBgH9/f39+foCAfn6BgoB+f3+AgYB+fX+AgICBf36AgYCAgH9+f4GAgICAf39/f39/gIB/f39/f4CAf4CAf3+AgICAgH9/f4CAgICAf39/f39/f4CAgH9/f4CAgH9/gH9/f39/f4A=","f4CBgoSGhoaFg4KAfnx8fHx9gYaLj5KUlJSTkY6KhXx3dHFwcXJ0d3h+hIWDfXdzcXFycHFydnd4d3x+hX95b2plYV5bW11iaXuUoKmvs7a2t7azrqWSaFpSTEpIR0dJTVRgg5ylqq6wrqqghmRXUEtIRUNDRUpRXnWVoaqwtLW2tbKvq6eioJ+anqSrr7GzsrCvr6uimIpoWlNQTU1QVVdca46boKSioJyae2FUTEZCQEA/QkVLVnaqt7/DxcfGxL+4rJdkU0pGREVHSUxSXoOhrK+vq6aZdFxQSEI/Pj5AQ0pSX3ihsLa6u7q3tbKupp2LdGx3k6Orsra4ury8vLu5trGropSCdGhdVlRWW1tZUElEQj87ODY1Njk+RVKCrrzDx8rLysjDvK+PVEY/Ojg4Oj5FTmObrre9vr25s6mRXUxEPz08PD1BSFNsm6qzuby9vLq2sa+tqqempqqwtbi6vb/AwMC+u7i2rppnVk1JRUI/PDw8PT09PT5ARExaeqO0vcLGyMjGwr2ynF1KQTw6Ojs+RVFspLS7vsC/u7Olc1JGPzw5ODg5PEJJWY2rt77CxMXFw764s66onZGRnKewtrm7v8LCwL24sKODXk9GPzs5ODc2NTc5PkRMWo2qt73Avry2rI9bS0I9PD1AQ0pZi6q1vL6/vr26tKZ7WE5KSUhGRUdMUFVeaoecqK2yt7q8u7u7vL2+vb29vby8uri0rqOXeFlIPzo3NTMxMTI2O0RSlLbCx8rLysfCu6pjST85NjU2ODtDUYauur/Cw8K/uKh2VUg/OTY1Njg7QElcnrK8w8nMzc3MysbCvLOsq6yqpJuXlotwZF1ZWFhYXnCYpa60ubm0p3JQQjo2MzIyMzU5PkRLV4ytt7q6uLe2tK6fd2ZdUUZCQkhSaI6ZpK2xsbCxsbGytbq+wsXKztDR0c/MyMKzckg8NjMwLy4vMTM3O0JOXGFlanJzaFpUUk9IQT4+P0RMX52zur6/wL+/urSvsbO0t7zBxsvNzcvHwLR6Sz85NjU2ODk6PEJIVmJnbI+epqCCZF9WS0I+PDw/Rk5el6exuby7ura0tLi7vsDFyc3OzczLycO6qWJMQjkzMDAxMzU5QE9hf56nmXJUQjgzMC4tLzI3PUNKXJqxusLFyMzQ0tTX2dra2tnX1M/GvaxiRz85OTs8PT9ETFBTU09IRDszLywpKCcnKCotMDQ4P0hOU2amusPJz9PX29zd3t7c2tbQx7ydVk5WWWGHo6+5uK+keU5DOC8qJyUjIiMlKCosLCwuMDI2PEiYvMjP1dre3+Dg397b1tDHvru7t7a5wcXFxcXBurBkQDUvKSUiICAiIyQkJCQlJigqLjZEZbLCzdTa3d7e393a1Mu/ur2/wMLGy87R09HQzcW0g0Y3MColJCMkJicnJygoKCkrMDdIgrLBy9HV2Nrc3drVzsG2s7Wxq7C9xMjLy8jGv6hTPzUvKSUiIiMlJSYoKSorKywvND9SpL3K09ja3eDh39zXz8vMycbFx8vQ0tPU1NDHuIpFODEqJSQkJCQlJicoJyUmKSorLzM+lsHL0NXa3t3Z1M3FwbR6Z5muvcTIzdHSz8i8pFY/MiwpKCgoKS0xMjIwLS4xMzU8TarFz9fd4eTl4+He187IuGBZa2CAtsTIy8zKwatQOS8oJCEfHh4fIiMiIyUjIyUmKC01QojA0Nje4uPi4d7VzszAqK+3t7/M0tXX2dnW0MayYUAyLCkoJicpKigpKignJygqLzZJq8XQ19zf397d18m7s3RSV3CVtMXP09XW1NHKuFg/NiwoJiYmJywtKyssKigpKy4zP2a8zdXa3+Hf3drSxLujSUFFTmi0xcrQ1NXQxrZbPDAoJCEiIyMkJScnKSclJygsLzdKscvV3OHk5eXk39fPyKpYcZSfuMjP0tbZ18/Gp0Y2LSUjIyIiJSYlJSYlIyIkJCUrNEWwydXd4uPk5eTd19THrbG1r7jN09TY2trX08yyW0MzLSwpJystKikqKCMjIiEjJiw0SrPK1t3g4ODd1cjCpUZFTERGrbu+yc/OycaqUUA2LigpJiUnLCwqLSolIyMjJCouOozJ093j5ufo5+Hb1c25ZnBhhKbDysvT1tbRycCXPjIvJyMlKCUnKionJSUjISElKC9ErM7a4eXp6ujn5d7TzLdHPkA/PG62tb/PzsfDvmk9NzEmIiEhICEiIyMiIB8fHh0hJys8wdTa4ujq6uzs6ebi2cSiWjxCV3WfvcXFxszNx8GvT0EyLCUiHxwdHRwcHx4bGxwdHCAmLkC50drg5urr7ezr6ufj3NPIwbWzt7/AwMnKycrMx7KFRzktJyIfHBoYGBgYGh0bGRscHB4mLka91t3i6Ozu7+/v7uzo4dfPx7WttLC0vb25vcLBtaZHNCslIBsZGBcVFhYXGRwbGRoaGx0jKjqp0N3j6O3v8PHy8O/s59/VzsO6vL7AwsXAwsS/v7NONiolHRoYFhQVFRMUFxkVFRcWFRkgIiyh0Nri6u7w8fPz8fDt6N/Y0srBx8nJzM7OzczMy8FSOCwjHRoYFBMTExITFRYWFRUWFxsgJz3F2eLp7fDz9PT08/Hs5uDXzMzMzM3R19XT2NnUzspxLCYiGBQUEQ8QERAQEhIQEBEREhYcIjW/1t/n7O/y8/Px8Ozj29bKw9DV09vg3d7j4t3b18FPOyYdGxgUExQTExUTEA8QDg4RFhkjVszY5O3w8vT19PPv6uTaz8/T0dPa3dvc3+Df3dPAmzclHxsVEhISDw4QEAwKCwwLDRIXHTfO3eXt8vT29vb08enj3dHK09bW3OLi4+bo5+Tf1shcLyQdFxQTEhAQEQ8LCwsKCg0SFiBJyNjm7fDz9fTz8Ori28y9zNHO1t/f4efp6Obm4te+Ri0gGhgVERESEQ4LCgoJCAoOERgvpL/d6+7v8/Tx7eri1szHyc7T3ubn6O7w7ezt6NzVyDwmIhwVExQUEQ0KCQgICAoNEBkrVsbg7fHz9fXy7uvk18/LytDW2uDl6ezu7ezr5tzMkzIlHBUSEhEQDgsICAgHBwoNEBo0ktPo8PP29/Xz8ezg1c+taMnU1eHq7O/x8O7s59vMiSseGBIPDw8OCwcGBgUEBgkLESQ7seXx9Pj5+Pb18Obezpu4w7nR4ebq7/Dw8vHs6OHJSSwcFRQRDw4KBgYFBAQGCAgQHSVJ4u7y9vj49vTw6NzOvLW8ydji6e7x8/T08/Ht5dBcLhsTEQ4LCgkFBAQEBAYKDBMmSsbk7/P2+Pf18unazaI9UbfB1uXs8fX29fb29PDlXBkMBgQDAwMFBwgLEB2L3ebq7Ozp4tjPvVJCPDu83d/SrzgsLCYhNs3a4OXk6vT49/by5cs8GhEPDAsOERIePFW4tCEUGRcNDRcdIFDU3+74+ff08ezftTEkHx0fHyfD5+zq6N07HhkSDRAXGRsrU83p8vPx7ufVWSsfGBUVFRciptXd5eBgIRsVERMWGilKpdnt9Pf49fHt4LQ8IhQUGRUUJ8HT4eXDIBsbEw4QFBcdLa/d7/b39/Xy6t/DMB8aFxUVGiuSz9zYPh4bGRQUFhcdNMfe6fH2+PXu6OC6LiAXERAUGBspyODezkYjHR8bExMbJz/K3+vz9vXy7OTf10EdGBYVFx8sTtfp4jYfKyESERYTFis/Rd3x9fTz8evj2ck0GRYYExEdSb3Y4tMzJCAZFhcaHiIyxd7q9Pj28u/q381FIRcTEBAUJbbS0dDCLhoWFhUUFhskNsnn8PT29fDs6+TALx4VERIXJKXb39a/QyAUFhoVFB0kJ8Lo7vP39vLv7eO+NSESDREYHTPY2T8qJRMMEhUODxkhKtLs8/f5+ff08uvbWSITEBYdI2nWuSkdFA4RFBERFhwpvOXy+Pr5+Pf07+GhIxUQERMXKrFKJRsTDhEVEhAVGyE42O31+Pn39fTx6MUrGxUUFBYltXIfExAQExYSERosOkbS7/n6+ff29vTrxCshGhUSEx5AORsPDA0TFA8PGCMsSNTs9vr59vT29ezIOCgaFhgYH2yqGw0NEBISExQYJEFjye34+vj39/Xy69UwHRcUExUfODEYDw0OEBIRFB0nMGXc7/f5+Pf29vPqzTsnGBITGSEzOB0PDA8VFBETHigvUNju9/n49fb29OzXTSseFxUYJTwrFg4LDRIVERAYKDNE0Ov2+Pf19PX07txcLyEZFxsoMiUVDQoMExYREhwqOMHi7vb5+Pb19fTv3UgoIBgUGCg/KBMLCAsTFxEPGSs3k9zu9vn49fT19fHiSyIdGxkYHjVIHgsGCRMbFA8TIUXJ3ez2+fj19PPz8eWSJRoTExsnMDgoEQcHER0XEhUeLLne7PX6+fXy8/Ty5r8xHxUSFB0wUi4SBwYNFhUQFB8wTc7o9fr6+PPz9PLp0kAjFxISFiNRbBwKBwsXHRMPGDGVxd7v+Pv48/Dz8+zWPycdFRAQHE3CNxMIBxAjGg8RHjN71Oj0+fr38fDz8+rOMSQgFxATIYnJKgwFCBUgFg8UK7nM2+74+/r07/Dz8eI8IiEcEw8RIba7HAkFCRoiEw8YOsbR3O34+/rw6PD0799FHh4qHhEUO9W/HQsGCh0tEwwWRMDG3O33+/ny6+7y8OA4Hh0dFxIXNsqiHAoGCx4nEw0UNMrN1+v3+/rw5u7z7txGHxwkHhMUQ+HXJA4IChs+Gw0RJ5bB0uX0+vny5+nv7uK1Jx8jHRETNNfSOBQJCBEqJxIOGUDA0eHv+Pv36+Pt8u3UMiIhIhoSFDzd1igNBgkgqR8NDR+4z87f8vr68eHo8vHltSglLSMUEB7N4MQaCgcQQEUUDBMuvsfR6fb69+nf7vTv3EUlKDMeDw8m2NtDEwgHFbs2DwwaQ67D2ez3+vXk3vD17tE9Nz0tGBAVNNfbShMJCReqPBINGkqyvtru9/nz4uDx9evBODMwJhcPEzHQ1EwTBwgZsTARDhs/nsLc7ff59OPk9Pfrhz64XykZEBMz1s83FwoIEkRDEwsVM1KE2Oz2+PPm5fL262k3xIsfExASJL25Nh8OBwsmsRwMECVWvN7s9Pj37+ry9vLaZMTFLhkSERyvzVAmEQcIGqkjDQwaQa3T5/H3+PHn7vb15T82xKAeEQ4VOMdiKxcKBxJENRIMFTi50OPv9vn16uv19+7FSczIKRYRER6GbDAmEgcIHr0iDQ0fb8ze5+/2+PHn7vXy4o6gwTUcFRESIl9KLhkKBxJwUBQMF0jDzODt9Pfz6uz19uq2YNXKIxUSERcuPzMnEgcJJNAoDQ4lxczS4e729+/l7/f03lXJ2UwbEw8QHURGMh4NCBGkyBsNFEHS0drp8vbz7e309e3PttnPJBMRERUkODovFwoKHctGEw4dtczN4e7z9PHs8PX05LDN20UYFBUSFSM9hzMRBwtE4SwMDTDXzc7l7/P07+nw9vHNRNjcKxMTFBMZKkJGHwwHErrFFwwWpM221+vx8/Hq6vP16KjC4MweFBYVFB42fjkVCAoi1UcRDibT09Hh7PL08Ojt9fPesNrhVxoWFhQYJz5IKhEIDDPdOA8QMdTZ3+Xo7/Tx6+/z7dbO4tsoFRYWExglNDQfDggPa9wmDhRD0trj5unw8u7s8fLnytPjzx8TExESGicxMBgKCBjWzRgQHq3U3uPl6/Hx7O7y8ODQ4uVLFhQXFBIXKVo0EggLLN1NEhEv1tnW3urx8u/s8PTw39Lj4TMVFhcSEBgzbSMOCRBB2DsUFDjd4Nng6+/w8PHx7+jh5OXKIRcYFxIRFi95IAwJFbvTKhMXTt/h2Nvn7/Hw7+/u6OTl3lYiGxYREBEYKTYbDAsbyccjGCa81Nrg4uTr7+7t8O7i2OLjsx0XGBQQERkuNBoNDBzM0CUXKNDd2Nbb5e7w7Ojt8Onc29ujJB0aEg0QIDcrGREQHLjTOh8sxtXW3ePk5unr7O3s5d/f27wqHBgVEhIZJy0gFBAZdNNMIyqy1dzd2t7o7evo6ero5N/SYi4jGxMQERkkKiMXExxPxpA8PEKu2ODa1d/o6unn4+Hj49y0LSMfGRMTFx4mKB4WGCmdxLtBLk3Z4dfP3ejq6eTg4ubk1YU9MyQYFBUYGh8sMCEYGzfW2ocpONHf28zJ3enr49rf5ePayqw9Jx4bGRYYIC0uJiAdJIfWyjw4utXX087W4+nl3Nvj5d/No006KR4XFhkgKDEzKiEjO8TMskVKwNPPwMbX4OPi39zf4dzQukUsJCEbFxcdKUA9JyAqkMe+aUZWvszIvcHO2uDg29fZ29nRqjMnJiMcGBsiKCs4STovOaS+vL2yXW3AycjN1dja3d7b2tnSyLM8JiMkIBodKTxISEI7PXPJ0sVPTsDMwrzHzdPc3tXO2d7Ts6ynNiMhJCIeISk0SHxKN0vGzblypL/HwGVNwNfWy8fQ19jTxbGcSC8lISAgIiQsPlxWW6/Cy9LQtE2ixsF/RkJ9zdXEbMfc2b1jjEgwKichICUpJi+xzcCzydDLy9DKmEE9QEZVXVBZvNDU0M/PybaiVTEmKS8rKDE8PWnLymKS1Ni6S6a9pmVKMzW0zaZBv9rXw73Jx7iURDMzPDwzMj5MV67HxJybx8yuTGyhSTg5PUOgv6uQy9rUvr3MyrVdPC4vPT4wMENjXHCvuLm6rlpLSj81MjM0OEVZdZacq8LOzsXAxL6aX5uoYkdFTmB/clt/v8vCZ0hbj1xHPjYyN0pTRkqct7fAzM7JyMrFuritUURVWT88X5xLQmSpiFlWUViWYzs2S4lEMjRCS0VETm+quL7Cx8rLx7+6wse8cl+jq5aElIhnaImemV5NUl9MP0FKRD5AREZktKtPV7zIwr/GycfDu62qsa6giVJARaa9pUI3P4axZj8/UVpMQjk5WLqjPj6cvLu4r6LA0cyDWsTNuFBSnrKbOiswXK5KNjtbqqNTRFKkn1RIS1JXU05am4VMTqC2trSxs8PKvmOew7pNSJ+wn5yLVF2srGNaZE5JlbefU1+ZhVlNSVeosqKgtLepdmJxnZtsfqqfVVuno11oo4RWaoJORlyGUEFARnq5rkQ8cr2wUk2YvsOuUWXAxI5FZL7AoFFZmJ6QlpmTpa90R1a7wZNKVYVwVEQ+T7GvSkKdvqhJRoW9vnNBT7a5XUVZrKteR0tspJ5sU0lNmreqUUyPsqZYSk9xoYBYZKWnbFl9p6F3lLCuaVFemquyqmVisr2hS05/n52UXE+SvblgSWm0uaVRSpi7rFBUp6liVF95pLKjT0mTtJZQYquYSkVUY11ooK2rlllPZKqqbmWmrGVLUm94ZV9pqLqwVEuNqWVSlbavX1BxratxXYutsaNoXHCUdVlcj6WaYlVZbZedinWQmoBhXm6ZoXRUXZ6OTUlkmGZVYpGXkYFpbJmfaVmGqIZOUJSrkltcg5+aalpsqa+aaXyZjXB8mKKloY93ipZ7YGicqaSNb4elqIlieJ+dlJOFbX6ZknFtcm9wjp2WbmNkYV9ti42TnZR0jZ6CWVluh3ZkXFlZYHOFamJ6mpaAeHx6c3aTn5NreJuUaGFpeo+WjnZufJeXbmOEmn1gZX6Ni42ap6mhjnl5jpeHaHCZn45mXmiNlYRtanF5cmp3mp+WiIqTmJN0ZWyLj3VnbIOKcmJhcZOXh3NzdHN5g4aNkIFwdX50cYCLhH2Hi4aBhHpqaHWCfIiVj3p6hIaKjIWEioR+jJKPk5JzZ32Xjm9qcH2LjHttbXqBcG2GkHpzj5eLend3hIp3b32IfX+HfXRzbWp4kZKNhnhvaGRqipJ5aWtxfot/bW5/hoKChoeKjpOTjoqQjndudnlxcXd1dnt2c3p8cniJiYGIi4KGlJiRg4GJjYp9c3N7ipCQjoZ3c3V1c3qIiYaJjYV6eoKFf3p6fnt6hpCQhYKLi31yc3yGhnt4gIqHeXNxd4J9c3mLjX12f4qLhHh6iIt/d32NkIt7d32Eh4F2doSKf3qDhX55dHF1fXl1eX59e3x4foaAdXaDiYiBeoCCfXt+fHh+gXh2god/fICBfnx9foF9fH99eXuBgn16dnd7e3uAhIF9h4yKh4eEg4WIhIB/g4eGgX+Egn98fX+DhYSDg398fH5+eXh9gYODgIGChIWGgoB/g4SHhYSCf3t+goN+foKBf36BgH19eXl9goB9fHt7f4B8en1/fHp9gYF7ent+fn17fIKDf31+f3+CgX9/goJ+gYaDfn2AgYGBgH6AgX59foB/e3t8foB+fX6BgoB/gYKCgoKAgIGCgH+AgX9+foCCg4F/gIGCgYGBf35/f35+fn5+fn5/f4CAgH9/gIGBgH9/f39/f4CAf3+AgYKCgYKCgoKBgoKBgH9/gH9/fX1+fn5+fn9/gICAgICAgICAgICAf4B/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f3+AgICAgICAgICAgICAgH9/f39/f39/f4CAf4CAgICAgICAgIA=","f39/fn59e3l3dHFvbW1wdX6KlJuhpKanpqSgl4duYlpVUU9PUFJWXWd7laGorK2sqaSbhWdbVFBOTk9SWmmQpbC2u76/wL+9urWvp5l8aGBbW11fZG9/jpien52blH9pXVNMR0RCQUFCREhMUVdhc5Kfo6Slp6ahlntlXFZQTU5TWmaGoK22vL6+vbivl1pJQDs6PEJPhLPByc7Q0M7LxbqcUD82MC0rKywvNDpGYaq7w8bIx8S+tKNjS0E7ODc5PEFMbrDBytDU1tbV09DMxr2vflJHQkBAREtUY5astLi5uLOql2NQRkA8OTY0NDQ1NztASVZxnauxtLa4uLWtm2ROQzw3NThBWKzCzdPW2NjW0szAnEc4MS0qKSosLzU+TGqmt7/Dw8K+tJlZSD03MzIwMDI3QFSrws3T19ra2tnX0svBrmVLQj4+QUdTgrG+xsvOz83JxLeKT0I6NTIwLSopKCcnKS87XLvL09bZ2tnVzsGQQDEqJSMjJCcsNEN4uMbMz8/NycW8ql5GOzQwLSssLzQ+S22vwMrP09TU09LQzMfAtqmQaWFlh6m4wMPGyczP0dHPyLlnPzIsKiorLzZBXbDAx8vNzcrDtW5DNS4pJiUnKSsuMjlCVZ61vMDCwb25spxUQDYxLi4wMzlEYa2+yM/U1tfW09DNycK4qXxUTE1VY562vry1s7rI0tfUxpZIPjg0MS4tLjM7TrDI0NLT09PQy8ChSDkyLSspKSkrLjE1O0RXk6isr7GxrZxdRjkxLSoqLC4yOEFQmb3L0tXW1tXV1NPPy8jEvLSxsbG0trSwt8HIy87Qzse3cEQ4NDQ1NjpBSVadusTIysjDt4pKOzQwLSooKCgpKywvMzc8QUpfk6Gik2FOR0NAPj5AQURIUXKwwcnMztHU19nZ2djW087Kx8TAu7CdiZiotcDGxr+rX0U6NjY5PUNISUxYkK22urq0nVI/NjIwLi0tLjA0ODw/REpQVVxlaWVbUktISEZDQUFCREZITVh1orG8w8jMz9DR0tLRz83LycfGxcPAvr/BxcjIw7WOUUI7ODpDVIKms77FycnGwLefTzwzLywqKiorKywuLzE0NztCT2JtZFhPSUVBPDk3NjU2OD9Mi7S/w8jN0tTW19fX19bU0tHPzMjFw8C/wMLExMCuWUM7NjM1O0dXcp2tuMDEw72waUI0LCknJygqKywtLzI2Pk2HsLq8ubKnmHJbUElFQkBBQ0lTcqWyub/Fy9DS0tLS0M3Iw8C/vbinbV1haIOip39NPjcyMTQ7S569x8vP09bW1dLMwJlFNi8tLS8yNDY5Oz9FT1+AiWpTR0JBPjo3NTMwLSsrLC4xNTpFXqW7x87T19nZ2NfW1NLQzcjFxMXGycnDtZteTUlNYKW8x8zMzdDS0s/Kv55HMykkISAhISEiIyUoKzI6Q0xSUkxISUlISUpGQj88Ojk7Q1B3s8PM09jb3d/f397c29jUz8rCubWzs7e1lEY4NTMxMjY/Vqi5vsTM0dLQy8CWQjEoJCIiIyQnKi4yNz9Qpbi6u7isjmFVSkJAPjgyMC0sLTE2PEh/tMHKz9LV2Nna2trZ19TQy8XExMPDwbJYPzc1NTdAU6fCzdLV2d3e3drTxZo/LSQgHh0dHR8hJCkwOEeRsLa4tKd4U0U+ODMvKygmJicqLzdIj7bEzdTY2tzd3t/f3drY1tXRzszKyse1TDYwLzAyN0F1wM7U2Nzg4N7a0L9iOiwjHx0bGxwdHyImLDVAU4uvvsC8uK14UUQ6Mi0pJiUlJiovNkeFt8fQ1tve4OHi4+Lg393a19TRzMChPywlJCQmKzRJts7Y3eHl5ubj3dO+TzEkHhoYFxcYGhwfIykzQFWovMXJyMS8p2dINy0mIiEgICEjKDFFrMPQ2uDj5ebn5uXl497a2NXQxYg0JSEhISQpNmXD1N3i5urr6ufh18RSLiIdGRYWFhYYGx8kKTE/VKzBx8nKycS1hkk4MCkjHx0bGx0hKTVUuc/b4eXm6Orq6efj3drXz8OdPSkgHR0eIis7osvY4OXq7Ozr6OLXxFEwIx0ZFhUVFRYZHSInLztIqcfO0NDPzcStVDgtKCMfHBoZGRskMkmmx9bf5Ojq6+zt6+bg3NjUzrlBKR4ZGhwfJTBcyNfg5uvv8PDt6OHWvj8nHBYTERAQEhQZHyUuPXvC0djd3NjUy7VVNikkHxwZFxYWFxwmM0yzzdvj6ezt7u/u6uXh3dfLkDEgFxUWFxshLE3I2uPp7vHy8e/q4dW6OyQaFRIQDw8RFBgdIys7lMTS2t3d2tbNvYo+LyggGhYTFBYZHCEpUc/g5+ru8fLx7+3r5+LWUiEYFxcWFhkfLZDR4Orw8/Pz8e3o49muMCEZFBEQDw8SFBcbICc1YcTR1dbW1dDAUz03Kh8YExESFRgYGyVEydzl6e7x8vDu7uzp5NQ9IBwbGBcaHylFxNfj7fL09PPw7Oji16kxIRcSDw8PEBETFRgdJDBSxNPTz83Jv5RHOCofGBUTFBYYGyAtTsba4+nu8fHv7O3s6uXYUyYeHh4fJCw5sdTf6O7z9PPx7ejj3cg8JBoVEhAPDhATFRUXGh8mNmO5xMXAvrqUPCwlHxoZGBYWGiErOXPJ2+Xr7Ovs7u/w7ufavUMxLCssLjZQvNDe6O/y8/Hu6uXh2cE6JBwWExAQERITExITFh0mMThATHiqrZNIMSgkIR4bGhwgJzNGosrZ4ubn5+jr7e3r49GGRUhHPz9MncXW4env8/Tz8O3o4tnBPCQaExAPEBESEhMUFhsiKTE8QTgzNz85LSUfHBsbGRgaHyk1SJHC1+Po6+zr6urs7uzk020zLjQ6O0Wtzdrj6vD09vXy7ujh2MQ6IhkTDw4ODxASFBUYGx8jKDI8QEA0KSUkIB0bGhkXFhgcJTVWtM7b5Orr6urt7+/s5tV6SoWfgq7Ezdjk6+/z9vb08e3o49zMOiAZEw8ODw8PEBESExYbHyMpLSwpJSIfHBobGhgWFxkdJTVYuNHe4uTn6Ort8O/r5Ni/mrnBusDN1Nvl7fL19/f18/Ds5dzGPCIXEg4NDw8ODxESExYYGx4kLCslIyEdGxoaGBUUFBYbKDpCVcLZ4ubo6ert8PDt6OHQtbzJycjO0dnl7vL09vf39fHt597NQiMWEA4NDAwNDxEREhUYGiEoKy4uKCIcGhsaFxYUExUYHCMxXMbS2+Lm6e7x8vHs4tPIz9PNxszT2uTt8/b4+Pf18/Hs5dhvIxYSDw4NDAwNDxASFRgaHCAnKisqIRgXGBgYFxUUExYcIi6XwsfW4OTo7vLy8Ozjy7rU29fU1NTd6fH19/n59/Xz7+ri0DcdFREODQwMDA0PEBIVGhseJSsvMicbFxgaGhgVExIUGBojSri0xNPd5uzx8vHu5tC/1d3c1svM2+jv9Pf5+fj29PHt59pTIhcSDgwMDQ0NDQ4QFBoeHR8lLS4lHRgXGRkXFRQTExUZIzuIn6rC2OTq7/Ly7+bSx9jg4d3U0d3p8fX4+vr49vXy7unaPh0UEA0LDAwLDA0OERcZGRsgJCcpIxkWGBgXFxYTERMVGCI9TkGPy9nl7/Pz8vDp1tTh5ODe2dfi7fL2+fr6+PXz8e3nyyscFRANDA0MCwsMDhIWFRMVGh4hHxkVFRgaGhkWExQZHR8nNUJWvc/b5+/z8/Hq39ng5+fk4d7k7vP2+Pr6+fbz8Ovm2TUaFBEODQwMCwwOEBIVFhMTFhocHRkUERMXGhoYFhUZHiMsPVGaxdTa4uzx8vLu5NTY5ern5eTl6/L2+Pn6+vfz8Ozj1V4gFBEPDQ0MCwsMEBQVExISExYZGhcTEhQVGBsaGBgdIiEkNEtqucjL1ubu8fDt5dnd6Ozr6ert8PT3+fr7+vfz8OzkzDQcEw8ODQ0NDAwNEhgaFxMSExUWFRMRDxARExYXFhgdIiMlMVa2x9LX3eft8PHv6NvV4enp5ubq8PT3+Pr7+/n28+/o10YfFBAODQwLCwoMERYXFRQTFBUXFhQSERIUFxYUFRkfIB0cIjFIX67O3eXr7vDw7OLd5Ovs6ejt8vX3+fv8/Pr28/Dq2kAeFRANDAsLCwsLDxUYFhIREhMUExEPDhATExMSEhYcHxwcIzNGnMjY4urt7/Hy7+bf5erq6Ons8fX4+fv8/Pv49vPs4LslFRAODAoKCQkKDRETEhIREBATFBIPDhATFRQRERUbHhsbIS5EosLS3+nu8PHx7+ji5+zs6ent8vX4+vv8/Pv49fPt4LImFQ4NDQwKCQkJCxATEhAQEA8RFhUPDRAVFhQREBMcIBsZIjVFnc7a4erv8fHy8evi5Ozu6+nr8fb4+fr7/Pv49fLu47skFRAODQsKCQkJCg4SEhAPDw8SFRURDg8VGRYREBQaHRsbIi03V8nZ3uTs8PLx7+vk4+nu7erq7vP3+fr7/Pv59/Tw6ddDHRIPDw4LCQoKCg0SExAQERAPExYSDg4RFBUTDxAYIh4aITM6P8Lb3+Hn7fDx8u7m4eXq7ezq6+/09/n6+/v6+PXy7OPHKxcQDg4NCggICgwQEhERFRYRDhMbFg4NERcWEQ8THycfGyZcuLfL2d/m7O7v8PLu5N/m7Ozq6uvv8/b5+vv6+fj18OnhwiQUEA8NDAoICAoOEREQERQUEA4SGBQNCxEXFRARFyAjICAqR7vIztXe5+3u7vDy7+Xb5O3u6+nt8fT3+fv7+/r49vHq4LwkFRAODAsKCQkKDhISERETFBEODhMTDQoOFRYREBQcIiQkJzFHjL/U3+Pn6+7v8PDr5OTq7+/v7/D09/r7+/v6+Pby7uXJKRgSDw0LCwsJCQsQFBIQEBITDwwNEhIMCg0UFBERFh8lIyErUaqrzN/k5Onv8fDw7+3o5urv8PDu7/T4+vv7+/r39PHr4J4hFBAODQwKCQgKDhERDw4QFBELCg8TDwoLERYUERMbKCsjIzWivsvY4OXq7/Hx8fHv7ezr7O/w8PHy9vn7+/n4+Pfy6Nu2KRkSDgwMDAoJCg4SExAODxQWEAsNEhALCw8TEhISFRwoKSQpTsDJ1d/l6u3v8PDx8O7u7u7t7vHz9PX3+fr6+Pb18uzfujEfFhANDAwMDA4REhERExMQDQwLCgkJCAkLDg8RFxwhMFdQQarS19ff5urs7e3u8PHy8vLx8vP19/n6+vr6+fj28unUQiEXEg4KCQkKCwsMDQwMCwoJCQgHCAoLCw0SGBwhKTlUdafF0dPY4urs7fD09fTy8fLz8/Px8fP19/n5+ff39vPs3qklFxEMCQgHBgYHCQsMCwoKDA0LCQgKDQ0MDRMcIig8ts7X3eLn6+vq7fHy8fP19PHw7unm7PDt6Orx9vf4+Pj49vLs5dc5GA8LCQcHBgYGBQYJDQ4NDA4SFBQRDQ0TFxEMER4kISlZx9Xg5ebp6+rq7u/u7fDy8vLx7unn6Ojo5+Tl6u/y9fj49/Tz8u7kyigVDw0MCgkICAkKCwwRFBEODQ8REQwJCxEPCgsVHBcZJjtTyNjX1d/k4uDj5+rt7err8PLv6+zx8/T09Pb4+fr6+fj39O/k064vGA8MDQwLCgoJCQwODg0MDAwNDAkIDA8LCAsTFxYYI0TEzczU4OXk5Obp6+ro6u7v7u7r5uXu9PTx8fX4+fr5+Pj28Obc0Z8mFAwKDA0MCwkJCQwPDgwMDQ4ODQkJDRMPCgsVHx0dLKLL09bZ4Obn5eTm6u3t6+ns7u7t7Ono7vT18vP3+fr5+ff28+7k0l0pGxMPDQ4OCwoLDxIPCwoNDgwIBwcJCQgICQwODhEYHSMwR0VKwdnf4OPo7e/u7vDz9PP09vb29/n6+vr6+vn49/Tw59eoOS0kGRIPEBMTEA0ODgwKCQgHBgYGBgYHCAkLDhIWGiMwQXvG197h4uXo6uzu8PLz8/T2+Pn6+vn4+fv7+PXz8ezl3LosHBUPCwkHBgUEBAQEBAQFBgYHCAoLDxESFR0nME7E0dni5+fq8PLy8/b39/n7+/r6+/v6+vn49fTz7+nl4NBSMiYaEg4MCQYFBAQFBgUFCAwRFBgbIi02LyYjIiEeGRkeIyAdJDQ+T8bW09DU1dvp7+jW4/P18Ozx8/Lw7+vl3dLDnjIiJDc1JSlXwsvY3tvTzcPG2+PcztPh6e7x8e/u6+bk4tQ1GxMQEBMRDAkICQ0SEAoHCAwPDAYEBgwNCAcLEBMZJC04u9vi5OXm6Ozu7ezv8vTz8/X4+fr5+vr7+/v7+/v6+vj28+/q38MzHhYSDgsKCgoKCQkKCgsKCAcIBwYFBgYFBggICg4TFhklNTI6wdTS1d/j4eXr6+rs8PL09fb3+fv8/Pz8+/r59/Lq3sk3HRQRDw0MDQ0NDAwNDg0LCgoLCwkJDA4PERQZHycxPU57scfT19rh5unr7vDx8vPz8vP19vX19vf5+vn49/f08OrgpyYcFQ8KCAgICAgICQoKCQkJCQgHBgcIBwcJCw4SGiElNMDX3ODj5ebr7/Dv7+/w8vPy8fHz9PX19vj5+vr6+vr59vLs48w+IhUOCwkIBwcHCAkKCQgKDAsIBwgICAkKCwwPExslKzOF0Nrd3+Di6O3v7u7w8fPz8/P08/Lz9vf39/j5+vr5+Pfz7ebdwCsYDwoIBwYEBQYGBgcHBwgLDAkICgwMCwwOEBQaICgzSLnQ1tja3d/i5ens7e3u8PHx8fLy8vLz8/X29/j4+fn4+Pf07+jdylImGBIQDgwMDQ0NDg0LCgsKCAYFBQUFBQUFBwkNEhcdLZbK1Nvg4uXn6Ors7O3w8/Py9Pb3+Pn5+fr7+/v7+vj39fHr4McwHBUQDQoIBwcHCAcHBwcGBwcGBgYHCAkKDBAYIi1CsdDe5Obn6evs7e7v8PDw7u/x8e/t7vDx8vP09fb39/b19PHr4ck4IRYQCwkHBgYGCAkKCgoKDBAQCwkKDQ4NDhATGSIrQLfIz9vj5uTj5Ofs7+7t7/Ly8vLy8/Tz8O7x9PTz8vL09fTy7+zm3MpiLh4VEAwKCgoJCAkMDQoJCg0NCQcHCAkICAgLDhEWHys1UcfY3+Df4Obr7Ozt7/Hy8vLy9PTz8/T19vf39/j4+Pb19PHq381UKR0XEg0LDA0NDAwNDAsMDAoICAgHBwcICQsOEhgiKzm/19rZ3N/h5efm5urt7Ozu7+7v8fHw8vT19vf49/f39vTx7OLPjS0bExANCwoKCgoMDAsKCwsKCQgHCAkJCgsOEhcgM2O7z93m6enn6Ovu7+/u7/Dx8fDw8fDv8PHy8vP19vb29fX08evgy0EkGBAMCQgGBgYHCAkJCQgKDQwJBwgJCgoLDREWHSpTwc7c5urq6uvs7e/v8PLy8fDz9fTy8vLx8vPy8vT08/P09PPw7OLTyVsjFRANCgoJBwYHCQsKCQcIDA4LBwcJCwwMDQ8TGCQ8VGTF3eXl4uDj6e3r6ezw8O/x8/Ly8/Px8PHz9PT09PT29vTy8Ozl3MlAJhwUDgwMCwkICQsNCwkICw4MCAcICQoJCQsOEBUgLzI9xt3h4ODg5Ons6+ru8PDw8vLy8/Tz8vP19fX29/f39vX08u/n3cw9IRoWEAwKCQoLCwoKCgoKCwoIBwcICAgICgsOERYgMkJlzt7g4OXo6Ojs7u/w8fHy8/Py8fPz8vP09PT19fb29fPx7urhzUEkGhUQDAoJCQkKCgoKCgoKCwsJCAgJCgoLDA8UGh8pQbbQ3OPl5efr7O7v8fLy8/P09PPy8vHw7/Dx8fLz8/T09PPx7ebczVAkFxIOCwoJCAYHCQoLCwoJCg0OCggJCgwNDQ0RGCAoOKLJ2OPo6Ojq6+zv8vHw8vTz8vLz8/Px7uvr7vDx8O7u8fPy8e7o39TBNx8XFBAMCgkJCQkLCgsMDQsLDQ0KCAkKCgkKDA4TGR4mS8rS2uTo5ubr6+js8fHu8fTz8vT19PP08u/w9PX08/T09PX18ezo4ctGKh0VEQ4KCQoKCQkMDQsKCgsMCggGBgcICAcJDREVGyk8Ysfb4eLk5eTn7O3t7vHz8/P09PT09PPz8/T19fX19vb29PHu6OHTUiYaFBANCwoICAoMDAsKCQoNDAgGBwgJCQgJDBAVGR4oPrnS2dvd4ebp6uru8fHy9PX09Pb19PPz8/T19fT09vf29fTx7Ojfy0AkGRIPDAsKCQkKDAwLCQoLDAsIBgcJCggICg0RFRsgKDicytbX09rk5+bp7O3v8/Py8/X08/Ly8PDy9PPz9PT09vb08O3o3MVGKRwUDw0LCwsKCgwNDQwLCwwMCggICAkJCgsNEBMYICw9ZsDS19rf4+Tn6uzu8fLz9PX19fTz8vLx8vP08/P19vf29fPw7ObYujoiGBMQDQ0MCgoMDQ4MCwsLCwsJBwcICQkKCwwPExkdIitDtMrR1Nnf4+bp7O3w8vPy8/X08vHv7/Dy8fDx8/T19vb08u/q4NKoLhwUEA4ODQwKCgwODQwMDAsLCgkJCQkICQwODxAUGiEyTE+j0d7g4eTo7O/w8PL19vX29/Xz8vLw8PHx7+/y9fX29vXy8O3l2LwwHRYSDw0MCwoKCwwMDAwLCgoLCgkICQoJCgwODxMZHSEwXLLI1tvd4+fo6evt8PHy8/P09fTy7+7t7u/t6uru8fLy8vLw7enhzUsqHRUQDg4NCwsKCwwODQsLDQ0MCwoKCgsMCwwQFBYZIi1EvtLa3+Lj5ens7Ozu8PH09fT09/f18u/s7fDw6eLp8PLy8vPy8vDp3dKjKBoUDwwMDAsKCwwMDA0ODAwMDAwMCwsLDA4ODRAUGBsiL2HK1tzh5eXk5ujo6Onr7vDx8vT19PLw7ejm6Ofh3ODl6e3v8PDw7ujg0n0sHRMODAwLCwsNDQ4PDxASEg4NDxMSDw0NEBYWEREYJCszVMDX5erq6uvt7e7v7u3u8PLz9PP09fTx7ejl5+fh1tfh5+vt7u3t7OfezUUiFhENCwoKCgoMDQ0NDhEREA4ODw8QEA4MDRARERETFh4tQZnK2uPo6+vq6uvt7u7u7O7x8/Py8/Px7enl4+Pj3tfY4ejr7Ovr6uffzV4rHBURDgwMDAwNDhAREhQVFBMTFBQTEhISExMTFBcaHiIqQrzR2uLn6urq7O7v7+3t7/Hy8vPz8vLx7+rm4+De29fY3eLl5+np5+PcykUoHBQPDQsKCgoLDA4PEA8RExMQEBEREBAQEBEVFxUWHCMsQq/H1+Pn6ezu7ezt7+7u7u7t7/Ly8fHx7+vn4d7f4NnLzNvk5ubn5+fk28A+KRwTDgwLCgoLCwwOERMUFBQVFxgVExQYGRgXFxcaISMeIC+r0Nri6e/z9fb29fT19fLu7ezr6+ro5ujp5d3Sw7rExJNCSK3K1tvc3N7bzGU0JRsUDwwLCwwMDA4SFRcZHB4eHRsbGxkYGBgYGBkZGRkZGh0jKzdky9/p7vDz9vf49/b08vHv6uXk4NnW1tTPyszT1MqzpqRgVZina1leV2OzvqdQR0AzKiUjIiAcGhwhIyIiJy0tLS4uKyopIx4eHhoWFRYWFRQVGB0hJzedy9vk6Ozv8PHx8fHv7ezp5uLe3t7d2NLR1NbW1M7Aq5hbQj5LVEhKcqSvwsvGurKURDQsJSAdHBsaGxsbGx0gIiIfHh4dHBoYGBcVFBUXFxYWFhgjNDIuX9jj5+rt8PP08/Ly8e/t6ubi4uPh4OHf3uDi4NzZ19TNt1ZWsb6qVWi4xMTBv7/Bt1U5Mi4nIiAeHBscHBsaGxwbGRgXFhUUEhISEhERExYXGBgZHi9MPji12+Lk5uru8fLx8vLy8O/u6+jn5uPj4+He3+Dd2dbT0MeZOzAxNzozLC45REVJXINxUT40LysmIh8dHBwcGhoaHB0dGxsbGxoZGRgXGBgZGRodICIkKTNMssfT3ubq7e/x8/T09PTz8vHu7Ovo5OHg3tvZ1tLQzsm/tJlLNzAxNjcxLS80NzY2NzczLikmJCMgHRsbHBwcHB0dHh4dHR0bGRkYFhUVFRUWGBocISUnLkKows7W2+Hn6uzt7/Hx8fHw7+7s6ujm4+Hg39zY19fU0NDMwbOlWz43ODk4NTQ4QktMTVqImHJPPzg1LygjISEfHRwdHR0eHh8fICAgHx4dHBwcHBwdHh8iJCcvRKrDz9nh5urs7e/w8PDv7uzr6eXh3tvX1NLOyMfJx8K/vrewrWhAODo7NzMxLzE3Ozg4QE5NQz87NTEuKiQhIB8dHBwcGxsbGxscGxsbGxobGxsbHSAiJCcrNVW8ytLb4+nr7e/x8vLy8vHw7+3r5+Ti39za1tDP09LNyMS/wMCnQzg5OjItKykrMzQyNj9PVEpGQD06MComIiEfHBsaGhsaGhsaGxsaGxoZGhoaGxsdHiElJy5GnL/O2eLm6Ovt7vDw8PDv7u3r6+jl5OHf3tvY09DT0ce7raKhUzcvLy8qJiUlJigpKi40Oz89QUZBQDkwLSomJCAeHh0dHBscHR4fHR4hIiMjIiUmJyoqLDA1SIetxdLb4eTo6+3v8PDw8O/v7u3r6ejm5ODc2tnV0czGvbKvp1tCOjcwKysnIyQkIiMkJSgqLTAxNTYzLy8uKCUkIR8eHBwcGhocGxwdHR4fISIiIyUoKSotLjE3PUigwMfQ2+Dj5+nr7e7u7+/u7ezs6ufm5OHe2tfU0M7Gvr+0sLV0UFhWSTgyMy8tLyknKzAxLzI9P0VhT0VPRz46NS8pJyYiHyAeHBwcHBwdHhweIiIgJScnKywuMjU+RUecvcXP1tzg4+bo6ezs7O3s6+vp6Ofj4N3a2M3AwrupoZdeRVutVEdOQEFAMjAsKSwpJignKDA0MzVAUVRWU1FYSD4+NCsqJyMhHx0dGxwdHBwfISElJiYqLS8xMzU3PUpXmrnG0Nbc4ePm6err7e3t7ezr6unn4+Hf2tTS0Mi5vsS/tKy3v7Snn1tIPjs6LigqLCopKissNkM/QkpWpYxTUD48PC0mJCEfHRoZGRkZGBoaGx4eICIiJykkKC4sMDQ1Q1+xxs7W2+Dk5+nq6uzt6+vr6efl5OPf2trZ1tXQzNPUzcrNzsrEwKtWTUU7MywrKywwKygxNDZDPTg+Rk48MDAtKysiHR4gHxoYHBsbHhwcHyQnJSYuLjFAPjlCXK+1u8rQ1dvd3+Lk5ebn6ejn5+fm5ePj4d7d3NjV1dPPycbIxby2rquvYkJFRDQuMzMqKzEuKi8zLysxOy4pMTApKSckIyUjHh4hHx0eHx8dICUhIiksLjI2PERZj3ekwMvLydLY2Nve3N/i4+Pi4+Xk5OTi4eLj39rc3NjV08/Nzc3Fsr7EsZifXktTVj01PT41NDU0MjU3MCwxMywoKiooJyYkIyMiIiEgICEiIiIkJikqLTI0N0BET2uHqLG2wsXFycvQ1NTW2Nnd3dze39/f3t/d29vY1dXRysfKzMK4xMbCvrSzt65sSEx8VD08QD40MDMyLSopKikmJSYmJycmKS0rJyozMisrMjIvNTo0OFabUU+ywr/Ey83Q1djW1drd2tfZ3dzW1trZ1dLW19LP0M/NycS8sa2neVVFPT48NTAwMjAsLCsrKyspKSstKyosLi8uLS4yNTc2Nz5KUEhKhbCro6qxucTIv77N0szJ0NHLytHPycrMyMjOzMDEz83AwcnEsrW+rllQXmRNQT09QEI/ODIyOjoxLTE2MjAzNTQ2Nzc3ODxBRUhITmBjaKWuo6zAxb28yMzKzM3Ly9DU0s7NztHSzcfM0MzJzc3DwszJubW3gVenqkM4SU84Mjc3MjAvLCwtKygpKScoKykmKSwrKSsuLzEyMzhAQ0Vco52guMC/wsfKzM/OzdHV1dTW1tXW2NfU1tbSz9LRy8rNyMHAvq6otadQSFhcSUFBQD9AQDw3NTk+OjU0Nzk6Ozk6P0VEQEJJUVBLTWaRY1dsjm+Ep51haJuAW2eSem2Vlmdsoqmbh4qOjpOOal9ynJBeXY6elJGUlKe0r5ilta+jtLurlK2zpaawm1+ds5lZeaaSanxvW2F1aVpVVFZZVlFRU1NXX1dQW35/coCDkKqyqaO1vLextru6uLe4vL26t7q7t7a6tq2usqd0aIKJY05FR0xIPzs7PD06NjU4OTc3OTg4Oz88Oj5FR0ZGSlNwjHKMrbe4uby9v8TGxcTGyMjJx8XGycjFwsLCwL24tLW1rph5gHhdUExNS0VCQUA+PkBCQUFBQURIR0NGU1lPTFl4iYaHkaWxsqustbm6u7m1ucC+tLK8vrauq6agoppmW2VmVU1OUE5IQ0JFRkE+P0JCQUJERkhIR0hPVlhZXm+Zo56aqLO1s7S1trm8ura3vL69ubi5u7q2sq+sq6ecg4GHaltaX1xTTUxPUEtJTVBMTllaUFNlYVZhhWtll553jK2vpamysrK3tbG2u7ausLKvsK6ajaelaGKPbFFUX1FKUVFGRU5NREJEQ0RFQkBESEdHS01OVV1cY4aLg56ppaGrsK2tsrOysbO3uratsbq6srG0s7GyraetqXRnoZ9WTV5pWVhaUVJvcFBPaXtfX2phXG2DbW2DfHucpJuWpa6rpqqwsa6rra+uraymoKSkkXeOjmNaZGtbU1FQUFFPS0pKSUlKR0NGTElFR0pISlNTS05ibVxbbIiWnpqSo7Cvp6qxsrK2ta2vuLm0sra2s7S2sqyvsamco6mij4yTinVwbGdobGddWFpiYVdUWV9dWFhbX2RhW2B4fWhrho2Mmp2MiJ+ilZSgnJWeoY6BnqSUgJCQh5KQb2h2bVtaYl1VVlpUUFRWVFNWWVpXVFVdZ19WVl1rdWRbZ5aXeomgoZqhp6Wor62kqbCspKyzq5+nramoqqWboaijlpidlIeGe29sZ2ZoZFxbY2piXV5eYGxqWlptfGNcZ3FobIV5a4SZkoeVm5KLmqCalJSNjJmckYCDio2Og25tgoZtY2JjZGllW1ddZGFbWFhbYmRfXmNmZGZta2p5hnh3f4aUnZyUlZ2hoaSknp+np6KjpaGeoqSfnaGgk42Zm5GLi4mIiYJ0cXRuaGxvaWRkZWdqaWVnb2xnbnRsbHmCeHJ4gYCIkImBkJaPiYyQkZGVk4ODkYyBh4J0eYR1aW16cmdobGZla2liYWRmZWVmZGJlamtnZ2xwcXV3dXeCi42JjZSVk5aXlpmdnZqanp6YmaCfmZmamZeXlZOSlJKKiYmCgoR6dnp5cGtvdHBrbnFsaW1vbGxycG1ydnFudHt7ent8fIWHf4SNjIaJi4qJiouJhoqMh4WIhICDg316enp3dnd2c3V1cXF0cnBxcW9vcnRzcnN1eHl2d3+AenuCgoCEh4aHiYmJjI2LioyOjIqNjYqKjIuJiYqJhoaHhIKFg35/gn99fn17e319e3p7e3p6e3p7fHx7e3x+f319f4B/f39/gICAgYGBgICBgoGBgYGBgYCAgICAf3+Af39/f39/f39/f39/f39/f39/f39/f39/f39/","f3+AgH6AgX9/goB+fn5/goB8goJ3eomAcn2KenqPiHKDkX55kIt7kJeLkZ2UhZeYen2ReGqDfWBjeWhcZWxfZHZmYHuJanaWiY6loX6apotyo6R7lKeSbZqbZWOEaltjaFxYWltdX2BpcmhoiIlsfZ2dnaenoaeqoJynooOWpZFul5JdaJxyWouXV1RxZldwkGVunIttj3tcbJNrY4uLb4aNaGeLkXZnZ29nW2FvYGGbnmdyn4RklaB/j6innJ+ilGptmZZhaJ59VnGZWlyop3WfrZORq5tuoqV3nrCXZp6aWWSebFeFmFtZimNLVHlaTl1dSk1mVUpjiVNXnYten61vZq6ymZ2vp4qhraKarK2WnquNZKKlZ5e0oGirr2d2q4VdpKhia6KGXmZlXWNiYWdZT11tVVNkW1iKeFBXelVLXmJPW5NgUm+YamaRjnOVpZ+Zp6ufmaCUjqSgbpiuoJWztJumtqyesrSnq7GmoaFoXHVkV3d9Ul6iXkhcZkVHZlNFWXVLSWdcSFNsUE6YoFVcqJ5nn6hzjq6bZ6SrhZqumo+0taCquK6dsLOWeaemgJqrj2CZoFpbll1KbJpRVaJlTJWdRkymXEJqoElOp3xNapBWX3xTT2lmWmRkcaSZaqWuhJOtk5G4tZKwupiWt6RdrbeJn721n7a4dmusk1BppmNWoJ1RVnRHPExWQkdmUEqDZUFET0FAUVBIXoxnj55kaJZgWqCedKy1oa2+tJm0u6mnurmyur62s7y6rKy0qY6krZhtkpRjZpyGUleMX0pcj01GiIpCR5RRPFWTQD6OZjxKl0k+X2xFS2lQSWNmTVV8eH2cmJqsq52qtamNrruzrrzAtrW/vK60u7GsvL2urbitbHGAX2F5cn6Sa2iKWklUWkpQclNKanZSXGNKS1lKSGNfUHeWVmGGTUp8aFKXqXCZrX1lk1tUoJhVmLFqYaZqTYSRS1ipdVamrmqUtaNqq7SanbSrmrO2mJKunWSZn2R6ppV6mXphe2hQV21bWoOBX2R+dnCSoI54q7OAd7iwYrPBblW7pz9muk9Ku6M/a69BPolWQmyUSU9jUFdoTleXW1eldlSsrFB6sE9MrV8/mbdWbbp7UbaySl+2kVestIaVtq1aYaiUW56ucoawd0pxmk9Wp3lYp6xij7WgZbG3aGq1oVGsvm1gvKhHlbJIUr2PQqq1QEWoSjuBnEJQqWBTm3VTeKGdo5KNr6p7rrJZY7R4SZupUm6xYlSuo01bc0xQa0tHiYlRkKpSWbifRpm9i2S0g0ulqUdTpFxlr2BTtqxZub9Vdb9gQamtRl21Zkl9nVBHbq5tVrO0UpXBa0OvrkJbs0lEs6hOp7hyqMGulbu7nKWtaFuPXkhWh1RQnKWQs7ucZKCaYF1YV2tgVWRVSHKrY3O2rqC6tmmQrI+ClVNIUFJTWluUsqFxqp1Qc6tUR5CMRUVPREJUb2aNrbi7rmOQtINKepNAQGZGNUdqSWrAuKbAxbq5tHiMrG1LS0M9R0tCTIB9p8C8scbKtLHChT5jdTk9WT4+rqtav8zAyNLItcC2SkJEOjQyNjo3Qba/rs3YzMTSxVeutjUvOioiKTEqNbjJytfc1M7U18q+sUsuJiEaGiAnMaHP0tvk5N/h4djPwjUaFhYTEhkjKlXV4ubs8PHt6OHOMBsTDQwPEhIYML3V5vDz9Pj27N/RKRIQDAcKDw4SIz/G6e/v9vn39PLbMC0XCQkKCAsPDhZR1eby8vT6+/bv6GUfGgwFBgkJCQ4WJtbv8fD3+/r39eYuKiMKBAgJBwwTDyDg7u7w9vr6+PXthCouDgQHCQYKFA8V2e3q8fb2+fv27N46HRQJBAcJCAwVFy3o8e3x+fn4+PXdODkZCAYIBgcOEhMv3Ovy8/P4+vfz7r0hHxAGBggHChQYHr3n7/P09Pj59e7gLBsXCwUHCgkPGhsm5PHt8Pj49vf04D8wGgsHCAgIDRQYJdbs7+/1+ff29ulSPSUMBwkIBwwTEx/T5+vx9ff5+PXt2DoeEAgGBwcLERUfud/r8/T1+Pr17uZBFRUOBQYLCgoaJCPd8u7v+fn19vXeOjMWCQgIBwkOFBgs3Ozv8fb59/b06LAuHAwHBwgIDBQaIc/r7e72+ff29uqxPx8NBwgICAwSGCG16O/u8/j49vXxzisnEggGCAkKERofRuXv8PL2+Pf28dgwIhYKBgcJChAaHTPh8O7w9vf29vPcNS4XCggIBwoRFho72+nw8vL2+Pby6rkkHBAIBggKDRUdJ8Hn7/Hy9Pf39O3aKhkWCwYHCwoPISQt5fPu7/f39PXz1ikuGAoICAcJERcaMd7v8PD0+Pb19OY4Jx0MBwgICA8ZGSra6e309fT3+PPo0ioVEAoGBgoMEB0sVuTy8fH3+PX08tUlIRYJBwgJCxEbID/f7vHx8/f39PHkOiAaDQcICgsQGh8n0ezv7/L39/Xy6rMgHBEIBwkKDRggIpHm7O/09fX29u7VOB0RDAgHCQ0RFyY8z+zy8PP49/Tz6TkgHw4HCAkIDxkYItDn7vP09Pj58+nYKRYSCwYGCg0QGSRO4e/z9PX3+Pbt2D8bEQwIBQcOERQopdLr9PPy9/f08uc2HRgNBwcICREZHDza5vD18vL49+7p1x4UFQoFCA0NEyYsWeXw8fL09fb069hDGhEOCQYKEBIZPKTI6vPv8Pb18fDoORoZDwgJCgwRGyM4zuPu8vHy9vXu59MiFRUNBwkOERUjOa3g7vDv8vb08OvWKxwWDQgJDA4VHiiW3+nu8fLz9fPq2l0eEw8KCAsQEhgwudPn8fLy9ffy7Oe9GRMRCQcLDQ0WMTy56fHw8vb28u/oXhsWDwgHCQsOGSo90Ory8/T3+PXw5rcdFA8IBgkMDRUtQc3t8/H1+ffz8OMxGRQLBgYJCg0ZK0De8fLy9/n28/DbKBsSCAUICgoQHi6w5vLy9Pj59fLrxh8XDgcFCQoLFCc60e7z8vX6+PPv5TcaFQsGBwsLDh03X+Hy9PL2+fbv6NEcERAJBAcMDA8qZLXq9vLz+fnx7OQwFBMMBQYLDA8jSIPl9fX0+Pr18OqwGBQPBwUJCwwXMDrS8PTy9vr38ezVHRMQCAUICwsSJjjE7PT09vn59O7gLRUQCgUGCQsPHjas5vP09fn59fDoUhgSCwYGCgsOHj6I5fT19fr69vHstxkUDQUFCQoLFy1P3/H09Pj69vDpvBsSCwYFBwkLFCVB3/H09fn69/Ltzh4VDgYFCAoKFC1F2/L29fn7+PLv2R8UDwcFCAoKEygx1fH09Pn79/Pw1B0XEAYFCAkJEiUpyvD08/j79/Lv1x8VDwcFCAkJESEsye708/j69/Lw3CIYEQgGCQsKEyk00O/09Pj69/Lu2iUXEAgGCQoLFCMw0+3x8/j59vLszyMXDgcHCQoMFSIy1uzx9Pj59vLqySQXDggHCQoMFiM42+7w9Pj59fLsySYaDggICgoNGCU63e/x8/j59vLryyYZDwgHCQoMFSU82O3y8/f59vHr0CQXDwgHCgoLFSUx0e7y8vf69vHs0yMXEAgHCQsLEiQ80ezz9Pf5+PLr2CwXDwkGCAoMESA5y+rz9Pf5+PPt3jAYEQkGCAoLEB8zxuny8/f5+PTv4j4bEQkGBwkLDhkwxOPw9fb4+fbv5L0cEAwHBggLDBMwt9rv9fX4+vfv69QdEw8HBQkLChIsT9Lv9PT3+vfx7dolFxAIBQgJChEgOdDs8/P2+vj08OU2GRMKBQcKCg4cMqrk8fP1+Pn18Oq/HBUNBwYJCgwVKnDZ7vT09/r38O3fJRQRCQUICwsPIUXB5/Pz9fn58+7oShkVDAYHCgoOGSd24u7x9Pj59vLryiIYDgcHCQoMFCE71urx9Pb5+PPv5DYYEwoGCAoKDhopoeLv8vT4+fbw68QdFg4HBgoKCxUlPdXt8/P2+vjy7+QnFhQJBQgLCQ4gNJ/m8/P0+fr07+ybFhUNBQYKCgsYLD/c8PP0+Pr38u/ZHhgRBwUJCQkTIy7Q7fL09/n59fDlOBgTCgUGCQkNGSee5PH09vj69/Pt0iAVDgYFCAkKEyI82e3z9ff6+fXv5TcVEQkEBQkJDBgvtOTy9fX4+vfy7NAeFA4GBQgJCxMjTdzt8/b3+fn17uRAFhAKBQUJCwwXM8Lh8PX19/r48OnVHhIOBwUICwwRIlbX7PT19vn59O7kORYSCgUGCgsNGS204/D09fj59/HpziESDAcFBwoNEh+X3Ony9vf5+vbs4U8XDwkFBgkMDhgxyeXw9Pb4+vfw6cscEgwGBAgLChMoSNvv8/T4+vj0790sGhAHBQcIChEaKdXr7vT4+Pj48uC/KBAKCAYGCw4QH8re6PP29vj69OjeUBUNCgYGCg4PFj/Y4+729vb5+O7g0SIOCwkFBw0PECTS3+jz9/b3+fTk01kWCwkHBgkPERin4uXv9/f2+ffq28ocDQsIBQgNDhI21N/t9fb3+fjw4tEuEgsIBgYKDxAbvuDo8vf3+Pn16dlFFw4KBgYKDA4ZO8vl8fT3+fj28OB4IhIKBwcHCg8UJc/j6/X49/j58d/TNhELCgYGDA8PIczY5/X39fj58OHVOBMMCgcHCxESHKbd6PL39vb48+LFPBYNDAkHCxETHbHZ5fL29fb38eTUOhkSDQgIDA0RGy7D6PHx8/b18vDjSCkkFAsLCwoOGRsjzens7/Lx8fPv49CTJBkUDQoNEA8VJy5o5u3q7vPw7PDq0bdBHxYRCw0SEBMmJiff7uPr9u/m8e/NxNowFRYQCg8UERYhJl3g5Ofx8ent8OTU4dAeGh8QChEYEhgwKS3d7Ons8Ozq7efa1LcsIBYODhISFBseI4Hc5Ojr7O3s6OXh0aU2IBYTEhIUFx0eIa3g3eLw7uTr8NzE4cseICUTEBkZEhgmKDvc6OTl7uzi5enRlNJmGBocERIcFhIgOsLi3t/x8uPq8ti47NURGCoNCRcTCRQ7MGXl6+3y8/Lv6ebmxx4aFgsLEQ4KEysyzuzr6/b37/Dy4dbhJgsSEgYIEQkIMM014fTx8/n17/Lu4dMjDRAOBwcKCQwfN73p8PP5+PP19uni4x4JEBEGBQoKCxk3vuPv9fj29Pbz4+DgHgsSEwcHDgsKI5k42vDw8/j28fLs3t1TEA8WCwYMDQkWWzfG7u7w+Pfu8fHg3tIUDBkOBAoPCA50ekfr9PL3+fPv8ezfuxsOEA0GBgkJDCFNpeTy9Pj59fLz7uXaIQ0QDwYFCQkIGZOf3PL4+fn49vPw79UUDxQJAwcIBAokJjbp8/b6+fb39u/s0REPGAkCBwkEDDEsM+v29/n69/Xz8elAExUXCQQICQcPJSNz6u/0+Pb09vHr68YWFhoMBQcKCAsbMDXX8PT09fj38O/wzhkfJQ0GCgkEDS4aHOXv7ff49fb18O/UFh0lCwYKBwURMBkk5+rs+fjt9Pfp5eEYDzMaBggNBwoxKRPP8enw+PHs9fLk3EQYHx8LBQgJCBYtFjDw8/H4+PP19/LdLiQqEwcFBQUKGBoayPD2+fn29vn26tUmFR0SBQMFBwoUGCPV7fb59vX69+rt5BUWSg0CBwgEDBwUIeDu9Pf1+Prz7/PZFzBlCwMICQMJKBgR4/fv9Pz49Pj258EsHhcMBQQEBgsVGSDb8/X2+vj09vXjRiwaEA0HAwUICxknIuD39ff89/L49NeyKxcbEAUFCgoMHSwi3fj18fn59Pbx1qkoGSEOAwYNCQgZKBzM9vXt9/zz7/bqJR41GgkGBwYHEBcYJNXy9vL1+fX08ts+HxgvEgIHEwoNLRoa5/Xv7PX48+/y4DNOQx8TCQgPDgsVHRuP7e7k8fny6vLrp0RBLxcIChIICi8cEdry6e72+PXx9PHLU8wsFA8LCgsNFxkXrejm6/Pz8vPw3sa1IBcfDQQLDwgOHBMi5Ojk7vX18vDr29KvIiEaCgwWDQwgKCbM5+7w8/f17+/pyFIzIh0OBwwQCw8fIjPh7+/t8/j06+vjNiFiKQoHERQLDhkfJdbw6d/z+O/s8N6nvEcqFgkKGBQLEh8gWebr6fD29vDq6Ns/NGMlDgoTGQ4QPD4f2/Lh4fXz5ertzyw2OyAUDgwOExESHTCb3uvr7PPz6+vsyyxDMBoSDA4UEBMmJy/c6+zt8PTv4+zjIS7HGxIWDQwYGRQYNNHW5O/p6PTu2eHWKjRLIRQQERcXGCEiL9rp5OHu9O3n6+BASrEnFxYSDxMbFBU2usTm7Onu8e7s5NfGLSRXJg0OHBgRHSobP+zo2enw8PDj3ONaKsEpEhYXFhYPGCoZRea81/Ln4/Df1uaULq4kHSEQER4VEx0iSsnU6ung8PLg3OLGUUUwIxUTHBgTGyIth87g5Obv7uft6cvY0iQrPhYSHhgRFh4fIkzZ1dTq7OTp6tPF2aQjKigYGR8ZGB4gLra60+jo4+zw5Nrl4Ucvry4UGCcdFx4hIDG1yNTf4+jr39XgzjagOxgfIxQcJBMdkCY23bHH7uTS7ejI4uA8cKcfITUfFBosKR0vxkKv6eHG5urQ2uO/QEc3PiYUHTcbGEI+J8LcydTl5N3Y2t/RY76sJyw+HxkoKSQvNTViwtff1NHf2s3X0U1ToDkuJRofMScfLj00wd3Qxd3i29bc1o6g1KYnNzUdKkUfHT9FR8W6vNfS0+DOR9HaVTmsQicuQTMiIDJOMzi/x8bW2NPWz8fTylCaqzc8XSsfMaIyIzJ6YrnTzrXG2tiyr8tZQs1mIC5XMTk5JTNgQbS8Q9LiycPXsKnXyFBaQUZVMTE3JjG8QCx1wsLPzMXOyMTOqTyyxUM1RDctPVM2LzlIr8q+tNDVy8TAsLS6o15JP0A+NzY5ODpDXHhXpcrJvcjIlrnSu0Khozc6UD87QklZQTmZr2DGzVyh0MaUoLTEtkRLSTVGUTI9Zjc8sHFAYcXOvKjGuYrOxz1jv0xKajo/lU1CVEtDXrOtpcbDUL7Vejq6rEWmWTZKVkhgRT6UY0GfvqCSur2svsljQsfBOFm/RUWwY0NDVK5NRcizMq7Qb1KhUKu4R1ZrP6C9PDmIYlJVSHOsk7q5SaLMrlO8qEautUZPd1OqnTtovEJRxFNDxLdPrp5lvKFMfktHsFM5gppJoq1RcqeIsLWJpbeiqb2UR6K2T1KVRUilUUqqaFGqdFetnZ+6bWnBjkSrakGqmjxboEJZsFJbtGlTsqhetr+JkbmlWYaccmRhb2RQYJtpaI9dYZ+OaI2ipJWcq2tXpoxNjptPX3Rbn5lYmoxTrq1Hc752S6+0UlWvnEtanmBOVnmVVE6lmklqsGJjs6lmk66mfJyqYVKio0tMpKVWX6ZlT6WvZ52tYou1o3aan6uiVm6saFakpWFbfppoVH+mamOkmV2WsJVknZ9lY2txeFJRqZxGUXdVf6RUZKxtg7FpVq2nXWFnhJdWU5qCVHSVV1aBlJuhhYumjnusllilpU+UuFxNqKFWdpxkY6SsgmKgraCgqaeYeZ2mXVeso0tTm2hUbYNZVZewdE2QtJBlq6NVbqRaVKKXUVWFn4dRWaV0U5ufVGOik4N2apaUXV10gXZgZ5NsZ55yVp2oaYuqjY+wo2amsWxbl5SDmm5YbI+MbllomXuZqWZerKuLoZtqkaCRd19ilW9VYWxcaItgVW2glWlsioqKk4xzdISFh4RuaWpmg5pfVpKJVG+fZ26aaniqkmGaqZqChpOPepieZV2VnGxpenB0m6FzXpWrkF6LoH6Jo4Rej6N7YnJ6Y2B9j2FdkpNlco90d4+FiJGLk5Rxd5uHYW2IZl5uf3Bud3RtaXGOkH2Cj4yPmpuIdpGcgWqHi3CHl3tvgXhyhHt0hn93l5xycJyaeoCJdnqPiWxogI5rZX96aXuPe3WAjZGAepGKcYqSc3qWgW6MjGtyhm5qg3tlbox4Z3yUfnKOjHaJlIJyeoyOcGeAiW+AjWlumJF1io2ClJZ8g5OMiY+EdHmPknZrhI10eodtbI+Ma2x9gXV0g4J0eo6CcomQeniJhHyBfHl7gIN8dX2DeXmBfYaMdnGKjHl7hYB/hX97f4KEf3l/g3l6hoZ+e4GHhn9+g3+Bhn13gId+eoCBfICGf3d+h4B9hIB6goV6e4SAe4GBe4CEf32AgH+AgH5/f3+BgH9/gIF/f4CAf3+AgH9/gIB/f4B/f4CAf3+Af3+AgA=="]});var jf={};j0(jf,{ambient:()=>wh,bark:()=>Mh,boing:()=>bh,buzz:()=>Qs,chime:()=>Tr,crunch:()=>Gf,flap:()=>Qf,lap:()=>_h,muted:()=>fn,pant:()=>Vf,pour:()=>Xf,rustle:()=>Js,scratch:()=>Sh,setMute:()=>Hf,shake:()=>Wf,shutter:()=>Yf,sniff:()=>Eh,snip:()=>Kf,snore:()=>qf,splash:()=>Jf,step:()=>kf,unlock:()=>Ri});function Ri(){try{if(!ne){ne=new(window.AudioContext||window.webkitAudioContext),ps=ne.createGain(),ps.gain.value=.7;let i=ne.createDynamicsCompressor();ps.connect(i),i.connect(ne.destination),Ho=ne.createBuffer(1,ne.sampleRate*2,ne.sampleRate);let t=Ho.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}ne.state!=="running"&&ne.resume()}catch{}}function Hf(i){fn=i,ps&&(ps.gain.value=i?0:.7)}function On(i,t,e,n,s,r="bandpass",a=.004){let o=ne.createBufferSource();o.buffer=Ho,o.loop=!0;let l=ne.createBiquadFilter();l.type=r,l.frequency.value=e,l.Q.value=n;let c=ne.createGain();return p0(c,i,a,s,t),o.connect(l),l.connect(c),c.connect(ps),o.start(i,Math.random()),o.stop(i+t+.1),l}function Mh(i=1){let t=[],e=.02;for(let n=0;n<i;n++){let s;do s=Math.random()*yh.length|0;while(s===d0);d0=s;let r=.97+Math.random()*.06,a=c_[s]/r;t.push([e,e+a,s,r]),e+=a+.07}if(ne&&!fn){zf||(zf=yh.map(n=>{let s=atob(n),r=ne.createBuffer(1,s.length,22050),a=r.getChannelData(0);for(let o=0;o<s.length;o++){let l=s.charCodeAt(o)/127.5-1;a[o]=Math.sign(l)*(Math.pow(256,Math.abs(l))-1)/255}return r}));for(let[n,,s,r]of t){let a=ne.createBufferSource(),o=ne.createGain();a.buffer=zf[s],a.playbackRate.value=r,o.gain.value=1.05,a.connect(o),o.connect(ps),a.start(ne.currentTime+n)}}return t}function kf(i=1){if(ne&&!fn){let t=ne.currentTime;On(t,.025,3600+Math.random()*1400,3,.05*i),On(t,.05,260,1,.1*i)}}function Gf(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<3;t++)On(i+t*.035*Math.random()*2,.045,1500+Math.random()*1800,1.4,.22)}}function _h(){if(ne&&!fn){let i=ne.currentTime;On(i,.08,900,3,.28).frequency.linearRampToValueAtTime(1900,i+.07)}}function Vf(i){ne&&!fn&&On(ne.currentTime,.13,i?1700:1150,1.1,.05,"bandpass",.05)}function Wf(i=1){if(ne&&!fn){let t=ne.currentTime;for(let e=0;e<13;e++)On(t+e*.085,.07,520+(e&1)*240,1.2,.22*i*(1-e/18),"bandpass",.02)}}function Sh(){ne&&!fn&&On(ne.currentTime,.09,2100+Math.random()*700,1.3,.17,"bandpass",.02)}function Xf(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<42;t++)On(i+.3+t*.032+Math.random()*.02,.03,2200+Math.random()*2600,4,.17)}}function Tr(){if(ne&&!fn){let i=ne.currentTime;[784,1047,1319].forEach((t,e)=>{let n=ne.createOscillator(),s=ne.createGain();n.type="sine",n.frequency.value=t,p0(s,i+e*.09,.01,.14,.5),n.connect(s),s.connect(ps),n.start(i+e*.09),n.stop(i+1)})}}function bh(){ne&&!fn&&On(ne.currentTime,.12,300,1,.35)}function qf(i){ne&&!fn&&On(ne.currentTime,.9,i?210:330,1.6,.09,"bandpass",.45)}function Yf(){ne&&!fn&&(On(ne.currentTime,.03,3e3,1,.3),On(ne.currentTime+.07,.04,2200,1,.25))}function Js(){if(ne&&!fn)for(let i=0;i<6;i++)On(ne.currentTime+i*.06,.08,4200,1,.13,"bandpass",.02)}function Qs(i,t=0){if(!ne||!ya&&!i)return;let e=ne.currentTime;if(!ya){let n=ne.createGain();n.gain.value=0,n.connect(ps);let s=ne.createBiquadFilter();s.type="lowpass",s.frequency.value=1500,s.connect(n);let r=ne.createOscillator();r.type="sawtooth",r.frequency.value=118;let a=ne.createOscillator();a.type="square",a.frequency.value=237;let o=ne.createGain();o.gain.value=.25,r.connect(s),a.connect(o),o.connect(s);let l=ne.createBufferSource();l.buffer=Ho,l.loop=!0;let c=ne.createBiquadFilter();c.type="bandpass",c.frequency.value=4200;let h=ne.createGain();h.gain.value=.12,l.connect(c),c.connect(h),h.connect(n),r.start(),a.start(),l.start(),ya={g:n,o:r,f:s}}ya.g.gain.setTargetAtTime(i?.1:0,e,.04),ya.o.frequency.setTargetAtTime(118-t*22,e,.05),ya.f.frequency.setTargetAtTime(1500-t*600,e,.05)}function Kf(){if(ne&&!fn){let i=ne.currentTime;On(i,.03,5200,5,.3),On(i+.055,.035,3700,6,.34)}}function Eh(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<4;t++)On(i+t*.16,.07,2300+t*150,1.4,.12,"bandpass",.03)}}function Jf(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<5;t++)On(i+t*.03,.16,700+Math.random()*900,1.2,.22).frequency.linearRampToValueAtTime(1900+Math.random()*900,i+t*.03+.14)}}function Qf(){if(ne&&!fn){let i=ne.currentTime;for(let t=0;t<16;t++)On(i+t*.055+Math.random()*.02,.045,900+Math.random()*700,1.2,.24*(1-t/18),"bandpass",.01)}}function wh(i){if(!ne||!vh&&!i)return;let t=ne.currentTime;if(!vh){let e=ne.createGain();e.gain.value=0,e.connect(ps);let n=ne.createBufferSource();n.buffer=Ho,n.loop=!0,n.playbackRate.value=.5;let s=ne.createBiquadFilter();s.type="lowpass",s.frequency.value=420;let r=ne.createGain();r.gain.value=.6;let a=ne.createOscillator(),o=ne.createGain();a.frequency.value=.13,o.gain.value=.35,a.connect(o),o.connect(r.gain),n.connect(s),s.connect(r),r.connect(e),n.start(),a.start(),vh={g:e}}vh.g.gain.setTargetAtTime(i?.13:0,t,.6)}var ne,ps,Ho,fn,p0,zf,d0,c_,ya,vh,m0=jn(()=>{f0();fn=!1;p0=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};zf=null,d0=-1,c_=yh.map(i=>atob(i).length/22050);ya=null;vh=null});var X_=Q0(()=>{cs();Hm();Uf();r0();o0();u0();m0();As();var he=i=>document.querySelector(i),Rh=Math.PI*2,Fe=(i=0,t=0,e=0)=>new X(i,t,e),Zs=i=>Math.atan2(Math.sin(i),Math.cos(i)),va=new URLSearchParams(location.search),Ji=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,mi={get(i,t){try{return JSON.parse(localStorage.getItem("sugar."+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("sugar."+i,JSON.stringify(t))}catch{}}},Ps=he("#c"),Dn;try{Dn=new rh({canvas:Ps,antialias:!0,powerPreference:"high-performance"})}catch(i){throw he("#go").textContent="\u5462\u90E8\u6A5F\u958B\u5514\u5230 3D \u756B\u9762",i}var Oh={lite:{n:[5e4,7e4],seg:[4,5],dpr:1.5,sh:1024,min:.45,keep:.2},std:{n:[105e3,165e3],seg:[6,8],dpr:2,sh:2048,min:.4,keep:.06},ultra:{n:[19e4,28e4],seg:[8,9],dpr:2.5,sh:2048,min:.6,keep:.02}},rd=(()=>{let i=new URLSearchParams(location.search).get("dog");if(!i)try{i=JSON.parse(localStorage.getItem("sugar.model"))}catch{}return Oh[i]?i:"std"})(),Ii=Oh[rd],A0=Math.min(devicePixelRatio||1,Ii.dpr),Pr=1,Ir=A0;Dn.setPixelRatio(Ir);Dn.toneMapping=Mo;Dn.toneMappingExposure=1.02;Dn.shadowMap.enabled=!0;Dn.shadowMap.type=mr;var Hn=new lr;Hn.background=new se(15327442);var h_=new fa(Dn);Hn.environment=h_.fromScene(new lh,.04).texture;Hn.environmentIntensity=.46;var We=new kn(38,1,.15,140),Bh=Fe(.62,.8,.46).normalize(),Jn=new xo(16772306,2.15);Jn.castShadow=!0;Jn.shadow.mapSize.set(Ii.sh,Ii.sh);Object.assign(Jn.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70});Jn.shadow.bias=-.0012;Jn.shadow.normalBias=.035;Jn.shadow.radius=3;Hn.add(Jn,Jn.target);var ad=new uo(15397631,13212266,.32);Hn.add(ad);var u_={bg:15327442,sun:[1.62,1.46,1.26],sky:[.5,.53,.55],gnd:[.32,.26,.2],fill:[.17,.17,.17],env:.46,sunI:2.15,far:140},Dr={},De=null,Pt=null,ue;function f_(i){if(Dr[i])return Dr[i];let t=new Ae;Hn.add(t);let e;return i==="groom"?e=c0(t):i==="walk"?e=h0(t):(e=a0(t),Object.assign(e,{root:t,treats:[],room:ds,light:u_,start:{x:-13.4,z:-11.4,yaw:.35},update(){},sniff:[],mounds:[],puddles:[]})),Dr[i]=e}function Yo(){let i=innerWidth,t=innerHeight;Dn.setPixelRatio(Ir),Dn.setSize(i,t,!1),We.aspect=i/t,We.fov=i<t?46:36,We.updateProjectionMatrix()}addEventListener("resize",Yo);addEventListener("orientationchange",()=>setTimeout(Yo,250));Yo();var od={home:[["walk","\u55BA\u5C4B\u4F01\u884C 50 \u6B65",50],["ball","\u8FFD\u4F4F\u6CE2\u6CE2\u8E22 5 \u4E0B",5],["food","\u98DF\u6652\u4E00\u7897\u72D7\u7CE7"],["water","\u98F2\u6C34"],["call","\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"],["gift","\u62C6\u79AE\u7269",4],["treat","\u98DF\u96F6\u98DF",3],["bed","\u5C07 3 \u6A23\u73A9\u5177\u53FC\u8FD4\u72D7\u5E8A",3],["nap","\u55BA\u8C79\u7D0B\u5E8A\u7793\u4E00\u89BA"],["roll","\u6253\u6EFE"],["shake","\u6296\u6BDB"],["wash","\u6D17\u81C9"],["dig","\u6398\u5730\u6BEF"],["beg","\u4F01\u8D77\u8EAB"],["tongue","\u4F38\u8137"],["wear","\u8457\u9F4A 3 \u5957\u886B",3],["pet","\u4FFE\u4E3B\u4EBA\u6478 5 \u4E0B",5],["photo","\u55BA\u85CD\u8272\u5F71\u6A13\u5F71\u5F35\u975A\u76F8"]],groom:[["t0","\u526A\u8EAB\u540C\u80CC\u810A"],["t1","\u526A\u56DB\u96BB\u8173"],["t2","\u4FEE\u9762\u540C\u9B0D\u9B1A"],["t3","\u4FEE\u8033\u4ED4"],["half","\u526A\u5497\u534A\u8EAB\u6BDB"],["shake","\u6296\u7529\u788E\u6BDB"],["sweep","\u6383\u8D70\u788E\u6BDB"],["style","\u8A66\u4E0B\u6E05\u723D\u88DD\u6216\u8005\u5277\u6652"],["grow","\u68B3\u5230\u5572\u6BDB\u751F\u8FD4"],["photo","\u540C\u65B0\u9020\u578B\u5F71\u76F8"]],walk:[["walk","\u884C 120 \u6B65",120],["sniff","\u805E 5 \u6A23\u5514\u540C\u5605\u5622",5],["bird","\u8FFD\u767D\u9D3F 3 \u6B21",3],["puddle","\u8E29\u52FB 3 \u500B\u6C34\u6C39",3],["mound","\u6398 3 \u500B\u6CE5\u5806",3],["treat","\u98DF\u6398\u5230\u5605\u96F6\u98DF",3],["ball","\u8E22\u6CE2\u6CE2 5 \u4E0B",5],["water","\u98F2\u6C34"],["sea","\u5750\u55BA\u6B04\u6746\u908A\u671B\u6D77"],["vest","\u8457\u7C89\u7D05\u80CC\u5FC3\u884C\u8857"],["bark","\u5C0D\u4F4F\u500B\u6D77\u5420"],["photo","\u5F71\u5F35\u904A\u5BA2\u76F8"]]},wa=od.home,d_=[["greet","\u540C\u963F Boy \u78B0\u9F3B"],["kiss","\u540C\u963F Boy \u4E92\u8214"],["catch","\u8FFD\u5230\u963F Boy 3 \u6B21",3]],R0=i=>ge&&i!=="groom"?[...od[i],...d_]:od[i],ms={},Ch={},Dh=i=>De==="home"?i:i+"."+De;function zh(){let i=wa.filter(t=>(ms[t[0]]||0)>=(t[2]||1)).length;he("#tn").textContent=i+"/"+wa.length,he("#tl").innerHTML=wa.map(([t,e,n=1])=>{let s=Math.min(n,Math.floor(ms[t]||0));return`<li class="${s>=n?"ok":""}"><span>${e}</span><b>${s>=n?"\u5B8C\u6210":n>1?s+"/"+n:""}</b></li>`}).join("")}function Ze(i,t){let e=wa.find(r=>r[0]===i);if(!e)return;let n=e[2]||1;if(t!=null){let r=Ch[i]||(Ch[i]=[]);if(r.includes(t))return;r.push(t),mi.set(Dh("sets"),Ch)}let s=ms[i]||0;s>=n||(ms[i]=s+1,mi.set(Dh("prog"),ms),ms[i]>=n&&(yn("\u5B8C\u6210\uFF1A"+e[1]),Tr()),(i!=="walk"||ms[i]%10===0||ms[i]>=n)&&zh())}var g0;function yn(i){let t=he("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(g0),g0=setTimeout(()=>t.classList.remove("on"),2300)}var oe=Fe(-13.4,.16,-11.4),B={yaw:.35,speed:0,vyaw:0,gait:0,act:null,rest:"sit",idle:0,held:null,happy:.4,jumpY:0,jumpV:0,ground:.16,auto:null,look:{x:0,y:0,tx:0,ty:0,t:0},outfit:3,playing:!1,petN:0,pant:0},Yt={yaw:.05,pitch:.1,dist:13,tgt:Fe(),drag:0,ty:2.5,boost:0},vn={x:0,y:0,run:!1,keys:{}},ld=200,C0=[],Ma=[];{let i=1,t=()=>(i=i*16807%2147483647)/2147483647;for(let e=0;e<ld;e++){let n=t()*Rh,s=e/ld,r=1.12*Math.sqrt(t())*(1-.35*s*s);C0.push([Math.cos(n)*r,.22+.62*s+.12*(1-r),Math.sin(n)*r,t()*6])}}var ko=new _e,cd=new Gn,x0=new Yn;function Nh(){if(De!=="home")return;let i=Math.floor(Pt.food.level*ld),t=0;for(let e=0;e<i;e++){let n=C0[e];ko.compose(Fe(Pt.food.x+n[0],n[1]+.05,Pt.food.z+n[2]),cd.setFromEuler(x0.set(n[3],n[3]*2,0)),Fe(1,.72,1)),Pt.kib.setMatrixAt(t++,ko)}for(let e of Ma)ko.compose(e.p,cd.setFromEuler(x0.set(e.a,e.a*1.3,0)),Fe(1,.72,1)),t<260&&Pt.kib.setMatrixAt(t++,ko);Pt.kib.count=t,Pt.kib.instanceMatrix.needsUpdate=!0}var ba=-1;function p_(){if(!(ba>=0)){if(Pt.food.level>.8){yn("\u7897\u5165\u9762\u4EF2\u6709\u597D\u591A\u7CE7");return}ba=0,yn("\u4E3B\u4EBA\u569F\u52A0\u7CE7\u5587"),Xf(),Ze("call")}}function m_(i){if(De==="home"){if(ba>=0){ba+=i;let t=Pt.scoop,e=ba,n=Rt(0,.45,e)*(1-Rt(2,2.6,e));if(t.visible=!0,t.position.set(Pt.food.x+Ft(9,1.5,n),Ft(13,4.4,n),Pt.food.z),t.rotation.z=1.95*Rt(.35,.75,e)*(1-Rt(1.8,2.2,e)),e>.6&&e<1.9){for(let s=0;s<2;s++)Ma.push({p:Fe(Pt.food.x+.25+(Math.random()-.5)*.6,3.9,Pt.food.z+(Math.random()-.5)*.6),v:Fe((Math.random()-.5)*1.2-.6,-3,(Math.random()-.5)*1.2),a:Math.random()*6});Pt.food.level=Math.min(1,Pt.food.level+i*.85)}e>2.7&&(ba=-1,t.visible=!1),Nh()}if(Ma.length){for(let t=Ma.length-1;t>=0;t--){let e=Ma[t];e.v.y-=60*i,e.p.addScaledVector(e.v,i),e.a+=i*9,e.p.y<.25+.6*Pt.food.level&&Ma.splice(t,1)}Nh()}}}var P0=new Gi(.13,.9,6,12),I0=new un({color:11821615,roughness:.7});function g_(i,t){i.open=!0,i.t=0,Js(),Ze("gift",t);let e=new Qt(P0,I0);e.castShadow=!0;let n=Math.atan2(oe.x-i.x,oe.z-i.z)+.5;e.position.set(i.x,i.base+i.h,i.z),Pt.root.add(e),Pt.treats.push({m:e,v:Fe(Math.sin(n)*4.6,11,Math.cos(n)*4.6),g:Pt.studio&&i.z<-8&&i.x<0?.16:0})}function x_(i,t,e){let n=new Qt(P0,I0);n.castShadow=!0,n.position.set(i,t,e),Pt.root.add(n);let s=B.yaw+(Math.random()-.5);Pt.treats.push({m:n,v:Fe(Math.sin(s)*2.4,9,Math.cos(s)*2.4),g:Pt.groundAt?Pt.groundAt(i,e):0})}var jo=70,xd=new ze,Wo=new Float32Array(jo*3).fill(-50),hd=Array.from({length:jo},()=>Fe()),Go=new Float32Array(jo);xd.setAttribute("position",new Oe(Wo,3));var yd=new Ja(xd,new ia({color:14129830,size:.13,transparent:!0,opacity:.75}));yd.frustumCulled=!1;Hn.add(yd);var y_=0;function y0(i,t,e=14129830){yd.material.color.setHex(e);let n=y_++%jo;Wo.set([i.x,i.y,i.z],n*3),hd[n].set(t.x*(3+Math.random()*4)+(Math.random()-.5)*2,3+Math.random()*4,t.z*(3+Math.random()*4)+(Math.random()-.5)*2),Go[n]=.8}function v_(i){let t=0;for(let e=0;e<jo;e++)if(Go[e]>0){t=1,Go[e]-=i,hd[e].y-=16*i;for(let n=0;n<3;n++)Wo[e*3+n]+=hd[e].getComponent(n)*i;(Go[e]<=0||Wo[e*3+1]<0)&&(Wo[e*3+1]=-50,Go[e]=0)}t&&(xd.attributes.position.needsUpdate=!0)}var M_={sit:1,lie:1,sleep:1,beg:1,belly:1};function ln(i,t={}){if(!ue||!B.playing)return;Ri();let e=B.act;if(!(e&&e.n==="jump")){if(B.idle=0,B.auto=null,M_[i]&&i!=="belly"&&B.rest===i&&!e){B.rest=null;return}if(i==="sit"||i==="lie"||i==="sleep"||i==="beg"){B.act=null,B.rest=i,B.restT=0,ge&&ge.react(i),i==="beg"&&Ze("beg");return}i==="bark"&&(ud=Mh(2),U0.bark=ud[1][1]+.12,De==="walk"&&(Pt.scare(oe.x,oe.z,13,Pt.onScare),oe.x<-5&&Ze("bark")),De==="home"&&(Pt.food.level<.8&&Math.hypot(oe.x-Pt.food.x,oe.z-Pt.food.z)<14||Pt.food.level<.12)&&p_()),ge&&ge.react(i),i==="shake"&&Wf(),i==="jump"&&(B.rest=null),["roll","dig","eat","drink","treat","open"].includes(i)&&(B.rest=null),B.act={n:i,t:0,k:0,...t}}}var L0=0,D0=[["greet","\u78B0\u9F3B"],["kiss","\u4E92\u8214"],["chase","\u8FFD\u4F62"]];function N0(i){if(!(!ge||Pt.fixed||!B.playing)){if(Ri(),B.held&&Md(),L0=(D0.findIndex(t=>t[0]===i)+1)%3,i==="chase"){B.act=null,B.rest=null,ge.chase(),yn(Ji?"\u63A8\u76E1\u6416\u687F\u5FEB\u8DD1\uFF0C\u8FFD\u963F Boy":"\u64B3\u4F4F Shift \u5FEB\u8DD1\uFF0C\u8FFD\u963F Boy");return}Math.hypot(ge.pos.x-oe.x,ge.pos.z-oe.z)<8.5&&ge.clear()?(ge.hold(4),vd(i)):ge.visit(i,!0)||yn("\u884C\u958B\u5C11\u5C11\uFF0C\u7B49\u963F Boy \u904E\u5230\u569F")}}function vd(i,t=0){Ar(ge.pos.x,ge.pos.z,Ks,()=>{let e=Math.hypot(ge.pos.x-oe.x,ge.pos.z-oe.z);if(Math.abs(e-Ks)>.7&&t<3){ge.hold(4),vd(i,t+1);return}if(Math.abs(e-Ks)>1.4){ge.b.hold=0,t<4&&!ge.visit(i,!0,4)&&yn("\u884C\u958B\u5C11\u5C11\uFF0C\u5462\u5EA6\u592A\u8FEB");return}B.act={n:i,t:0,k:-1},ge.act(i),B.happy=1})}var ud=[],U0={...Oo,bark:.75,shake:1.35,lick:2.4,wash:3.4,roll:3.6,dig:2.6,jump:9,eat:2.6,drink:2.6,treat:1.8,open:.8,grab:.55,sniff:1.7};function Hh(){let i=Fe(Math.sin(B.yaw),0,Math.cos(B.yaw)),t=oe.x+i.x*2.2,e=oe.z+i.z*2.2,n=(a,o)=>Math.hypot(a-t,o-e);if(B.held)return{l:"\u653E\u4F4E",d:"\u653E\u4F4E"+B.held.name,f:Md};let s=null,r=(a,o,l)=>{a<o&&(!s||a<s.dd)&&(s={...l,dd:a})};if(Pt.treats.forEach(a=>r(n(a.m.position.x,a.m.position.z),3,{l:"\u98DF",d:"\u98DF\u96F6\u98DF",f:()=>Ar(a.m.position.x,a.m.position.z,2.35,()=>ln("treat",{t0:a}))})),Pt.food.level>.03&&r(n(Pt.food.x,Pt.food.z)-.6,2.6,{l:"\u98DF",d:"\u98DF\u72D7\u7CE7",f:()=>Ar(Pt.food.x,Pt.food.z,3.02,()=>ln("eat"))}),r(n(Pt.water.x,Pt.water.z)-.6,2.6,{l:"\u98F2\u6C34",d:"\u98F2\u6C34",f:()=>Ar(Pt.water.x,Pt.water.z,3.02,()=>ln("drink"))}),Pt.items.forEach(a=>r(n(a.x,a.z),2.4,{l:"\u54AC\u4F4F",d:"\u54AC\u4F4F"+a.name,f:()=>Ar(a.x,a.z,2.3,()=>ln("grab",{it:a}))})),Pt.gifts.forEach((a,o)=>{a.open||r(n(a.x,a.z)-a.r,2.4,{l:"\u62C6\u958B",d:"\u62C6\u79AE\u7269",f:()=>ln("open",{g:a,i:o})})}),Pt.mounds.forEach(a=>{a.done||r(n(a.x,a.z)-.8,2.4,{l:"\u6398\u5BF6",d:"\u6398\u6CE5\u5806",f:()=>Ar(a.x,a.z,2.2,()=>ln("dig",{md:a}))})}),Pt.sniff.forEach((a,o)=>r(n(a.x,a.z)-a.r+.3,2.2,{l:"\u805E",d:"\u805E"+a.n,f:()=>Ar(a.x,a.z,a.r+2.5,()=>ln("sniff",{sn:a,i:o}))})),ge&&!Pt.fixed&&ge.b.flee<=0){let a=D0[L0];r(n(ge.pos.x,ge.pos.z)-.4,3.6,{l:a[1],d:a[1]+"\uFF08\u963F Boy\uFF09",f:()=>N0(a[0])})}return s||{l:"\u4F38\u8137",d:"\u4F38\u8137",f:()=>ln("lick")}}function Ar(i,t,e,n){B.rest=null,B.act=null;let s=Math.atan2(i-oe.x,t-oe.z);B.auto={x:i-Math.sin(s)*e,z:t-Math.cos(s)*e,fx:i,fz:t,cb:n,t:0}}function Md(){let i=B.held;if(!i)return;B.held=null,i.held=!1,Pt.root.attach(i.o);let t=i.o.getWorldPosition(Fe());i.x=t.x,i.z=t.z,i.cy=t.y,i.vy=0,i.vx=Math.sin(B.yaw)*2,i.vz=Math.cos(B.yaw)*2;let e=Pt.bed;Math.hypot(i.x-e.x,i.z-e.z)<e.r+.6&&(i.x=e.x+(i.x-e.x)*.4,i.z=e.z+(i.z-e.z)*.4,i.vx=i.vz=0,Ze("bed",i.name),yn(i.name+"\u5DF2\u7D93\u653E\u8FD4\u72D7\u5E8A"))}var F0=["\u5514\u8457\u886B","\u7C89\u7D05\u80CC\u5FC3","\u9ED1\u8272\u96DB\u83CA\u886B","\u767D\u8272\u857E\u7D72\u88D9"],fd=i=>{B.outfit=i,ue.outfit(i),he("#wn").textContent=F0[i]};function _d(i){B.want=i,B.outfit=i,ue.outfit(i),he("#wn").textContent=F0[i],mi.set("outfit",i),i&&B.playing&&Ze("wear",i),i===1&&B.playing&&Ze("vest")}var __=()=>{let i=ue.off;for(let t in i)i[t]=0},Jt=(i,t)=>{ue.off[i]=(ue.off[i]||0)+t},v0={HL:0,FL:.25,HR:.5,FR:.75},S_={HL:0,FL:.5,HR:.5,FR:1},Bn=0,M0=0,Zf=Fe(),Vo=Fe(),_a=0,dd=Fe();function b_(i){if(Pt.fixed){B.speed=0,B.vyaw=0;return}let t=vn.x,e=vn.y,n=vn.keys;(n.KeyA||n.ArrowLeft)&&(t-=1),(n.KeyD||n.ArrowRight)&&(t+=1),(n.KeyW||n.ArrowUp)&&(e+=1),(n.KeyS||n.ArrowDown)&&(e-=1);let s=Math.min(1,Math.hypot(t,e)),r=s>.93&&(vn.run||n.ShiftLeft||n.ShiftRight),a=null,o=0;if(s>.12&&B.playing)B.idle=0,B.auto=null,B.act&&B.act.n!=="jump"&&B.act.n!=="bark"&&B.act.n!=="lick"&&(B.act=null),B.rest&&B.rest!=="beg"&&(B.rest=null),B.rest==="beg"&&(B.rest=null),a=Yt.yaw+Math.PI+Math.atan2(-t,e),o=r?17.5:Ft(2.6,7.6,s);else if(B.auto){let l=B.auto,c=Math.hypot(l.x-oe.x,l.z-oe.z);l.t+=i;let h=Math.atan2(l.fx-oe.x,l.fz-oe.z);if(c<.22||l.t>2.2){B.speed=He(B.speed,0,14,i);let p=Zs(h-B.yaw);B.yaw+=p*Math.min(1,i*9),Math.abs(p)<.08&&(B.auto=null,l.cb());return}if(a=Math.atan2(l.x-oe.x,l.z-oe.z),Math.abs(Zs(a-h))>1.9&&c<2.2){B.yaw+=Zs(h-B.yaw)*Math.min(1,i*7);let p=3*i;oe.x+=Math.sin(a)*p,oe.z+=Math.cos(a)*p,B.speed=He(B.speed,-3,8,i);return}o=Math.min(6,2+c*3)}if(a!=null){let l=Zs(a-B.yaw),c=r?5.5:7.5;B.vyaw=He(B.vyaw,$t(l*8,-c,c),14,i),B.yaw+=B.vyaw*i,o*=Ft(.25,1,Rt(-.2,.75,Math.cos(l)))}else B.vyaw=He(B.vyaw,0,12,i);B.speed=He(B.speed,o,o>B.speed?5:9,i),Math.abs(B.speed)<.03&&(B.speed=0),oe.x+=Math.sin(B.yaw)*B.speed*i,oe.z+=Math.cos(B.yaw)*B.speed*i}function O0(i,t){for(let e of[1,-1]){let n=i.x+Math.sin(t)*e,s=i.z+Math.cos(t)*e,r=.95,a=0,o=0;for(let h of Pt.col)if(h.r){let u=n-h.x,p=s-h.z,f=Math.hypot(u,p),x=r+h.r;f<x&&f>1e-4&&(a+=u/f*(x-f),o+=p/f*(x-f))}else{let u=$t(n,h.x0,h.x1),p=$t(s,h.z0,h.z1),f=n-u,x=s-p,M=Math.hypot(f,x);M<r&&(M>1e-4?(a+=f/M*(r-M),o+=x/M*(r-M)):o+=h.z1-s+r)}if(Pt.lim){let h=Pt.lim;a+=$t(n+a,h.x0,h.x1)-(n+a),o+=$t(s+o,h.z0,h.z1)-(s+o),i.x+=a,i.z+=o;continue}let l=ds.x-1.7,c=ds.z-1.7;a+=$t(n+a,-l,l)-(n+a),o+=$t(s+o,-c,c)-(s+o),n+a<-5.6&&n+a>-22.4&&s+o<-17.2&&(o+=-17.2-(s+o)),i.x+=a,i.z+=o}}var E_=(i,t,e=1.05)=>{if(Pt.lim?i<Pt.lim.x0||i>Pt.lim.x1||t<Pt.lim.z0||t>Pt.lim.z1:Math.abs(i)>ds.x-1.7||Math.abs(t)>ds.z-1.7||i<-5.6&&i>-22.4&&t<-17.2)return!1;for(let n of Pt.col)if(n.r?Math.hypot(i-n.x,t-n.z)<n.r+e:Math.hypot(i-$t(i,n.x0,n.x1),t-$t(t,n.z0,n.z1))<e)return!1;return!0},w_=()=>{Pt.fixed||O0(oe,B.yaw)};function B0(i,t){if(Pt.groundAt)return Pt.groundAt(i,t);let e=Math.hypot(i-Pt.bed.x,t-Pt.bed.z),n=0;Math.abs(i+14)<5.6&&Math.abs(t+12)<3.6&&(n=.16);let s=Pt.rug;return Math.abs(i-s.x)<s.w/2&&Math.abs(t-s.z)<s.d/2&&(n=.16),Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2&&(n=.16),e<4.6&&(n=Ft(.78,0,Rt(2.3,4.6,e))+.95*Math.exp(-(((e-3.3)/.75)**2))),n}var z0=()=>B0(oe.x,oe.z),T_=i=>Math.hypot(oe.x-Pt[i].x,oe.z-Pt[i].z);function A_(i){__();let t=B.act,e=B.rest?nn[B.rest]:fs,n=B.rest?6:9,s=B.speed,r=$t(Math.abs(s)/2.2),a=Rt(8,15,s),o=Ft(1.15+Math.min(Math.abs(s),8)*.13,3.35,a),l=Ft(.62,.42,a);if(B.gait=(B.gait+o*i*(r>0?1:0)*Math.sign(s||1)+10)%1,r>0){let S=Math.min(2.25,Math.abs(s)*l/o);for(let g in v0){let y=(B.gait+Ft(v0[g],S_[g],Rt(4,9,s)))%1,D,_=0,z=0;if(y<l)D=.5-y/l,z=Ft(-.05,.35*(g[0]==="H"?1.2:1),Rt(.55,1,y/l));else{let W=(y-l)/(1-l);D=-.5+W*W*(3-2*W),_=Math.sin(Math.PI*Math.pow(W,.8))*Ft(.42,.85,a),z=Ft(.9,-.15,W)}Jt(g+"z",D*S*r+(g[0]==="F"?.12*a:0)),Jt(g+"y",_*r),Jt(g+"a",z*r)}let P=B.gait*Rh*2;Jt("y",(Math.sin(P)*Ft(.045,.12,a)-.1*a)*r),Jt("pitch",Math.sin(P*(a>.5?.5:1)+1)*Ft(.015,.055,a)*r),Jt("roll",Math.sin(B.gait*Rh)*.035*r*(1-a)),Jt("spineYaw",Math.sin(B.gait*Rh)*.05*r+$t(B.vyaw*.06,-.3,.3)),Jt("neck",Ft(.1,.28,a)*r+Math.sin(P+1)*.03*r),Jt("head",-.16*a*r),Jt("ear",(Math.sin(P+2)*.22+.12)*a),Jt("jaw",.32*a),Jt("tongue",.55*a);let w=Math.floor(B.gait*4);if(w!==M0&&(M0=w,kf(Ft(.6,1,a)),B.playing)){Ze("walk");for(let[g,y]of Pt.puddles.entries())if(Math.hypot(oe.x-y.x,oe.z-y.z)<y.r+.6){Jf(),Ze("puddle",g);let D=Math.min(1.6,.5+Math.abs(B.speed)*.08);for(let _=0;_<7;_++)y0(Fe(oe.x+(Math.random()-.5)*1.4,.1,oe.z+(Math.random()-.5)*1.6),Fe((Math.random()-.5)*D,0,(Math.random()-.5)*D),13624042);break}}}B.happy=He(B.happy,.35,.12,i);let c=B.happy+a*.4,h=Ft(8,17,$t(B.happy));B.rest==="sleep"&&(c=0),Jt("tail",.25*B.happy),Jt("tailYaw",Math.sin(Bn*h)*c*.75),B.happy>.7&&Jt("spineYaw",Math.sin(Bn*h)*.035*B.happy);let u=!t&&!B.held&&B.rest!=="sleep";if(B.pant=He(B.pant,u&&(B.rest==="sit"||B.happy>.75||B.warm>0)?1:0,3,i),B.warm=Math.max(0,(B.warm||0)+(a>.5?i*2:-i*.5)),B.warm=Math.min(B.warm,8),B.pant>.05){let S=Math.sin(Bn*15);Jt("jaw",(.6+.06*S)*B.pant),Jt("tongue",(.62+.05*S)*B.pant),Jt("chest",.008*S*B.pant),B.playing&&Math.floor(Bn*4.77)!==B.pi&&(B.pi=Math.floor(Bn*4.77),B.pant>.6&&Vf(B.pi&1))}B.held&&(Jt("jaw",.42),Jt("head",-.1));let p=0,f=0;if(Zf.multiplyScalar(Math.exp(-7*i)),t){t.t+=i;let S=t.t,P=U0[t.n],w=Rt(0,.18,S)*(1-Rt(P-.2,P,S)),g=(y,D)=>{let _=Math.floor(S*y);_!==t.k&&(t.k=_,D(_))};if(t.n==="bark"){let y=0;for(let[D,_]of ud)S>D&&S<_&&(y=Math.pow(Math.sin(Math.PI*Math.pow((S-D)/(_-D),.8)),.7));Jt("jaw",y*.75),Jt("neck",-.16*y-.1*w),Jt("head",-.12*w),Jt("ear",.5*y),Jt("pitch",-.03*y),Jt("y",.05*y),B.happy=Math.max(B.happy,.7)}else if(Oo[t.n])Ff(Jt,t.n,S,w,1),B.happy=1,g(1.3,()=>t.n==="greet"?Eh():_h()),S>.3&&S<P-.3&&!(ge&&ge.b.act&&ge.b.act.n===t.n)?B.act=null:S>1.4&&!t.ok&&(t.ok=1,Ze(t.n));else if(t.n==="shake"){let y=Math.sin(S*46),D=Math.sin(S*46-1.1),_=w*(1-S/P*.4);Jt("roll",D*.2*_),Jt("headRoll",y*.62*_),Jt("neckYaw",Math.sin(S*46-.4)*.16*_),Jt("ear",Math.abs(y)*1.1*_),Jt("spineYaw",D*.1*_),Jt("tailYaw",D*.8*_),Jt("lid",.8*w);let z=Math.cos(B.yaw),W=-Math.sin(B.yaw);Zf.set(z*y,.18,W*y).multiplyScalar(.75*_)}else if(t.n==="lick"){let y=S%1.2/1.2;Jt("jaw",.28*Math.sin(y*Math.PI)*w),Jt("lick",Math.sin(y*Math.PI)**1.5*w),Jt("tongue",.5*Math.sin(y*Math.PI)*w),Jt("head",-.06*w)}else if(t.n==="wash"){e=nn.wash;let y=Math.sin(S*11);Jt("FRy",y*.2),Jt("FRz",Math.cos(S*11)*.1),Jt("head",.16*y),Jt("headRoll",.08*y),Jt("lid",.75*w),Jt("lick",Math.max(0,Math.sin(S*5.5))*.5),Jt("jaw",.1),n=7}else if(t.n==="roll"){if(e=S<.45?nn.lie:S<P-.5?nn.belly:nn.lie,n=S<.45?9:7,e===nn.belly){let y=Math.sin((S-.9)*7);Jt("roll",y*.42),Jt("spineYaw",Math.cos((S-.9)*7)*.24);for(let[D,_]of[["FL",0],["FR",2],["HL",1],["HR",3]])Jt(D+"y",Math.sin(S*8+_)*.22),Jt(D+"z",Math.cos(S*7+_)*.2);Jt("ear",-.4)}B.happy=1}else if(t.n==="dig"){e=nn.dig;let y=S*17;Jt("FLz",.75+.55*Math.sin(y)),Jt("FLy",Math.max(0,Math.cos(y))*.5),Jt("FRz",.75-.55*Math.sin(y)),Jt("FRy",Math.max(0,-Math.cos(y))*.5),Jt("chest",.03*Math.sin(y)),Jt("roll",.03*Math.cos(y)),g(5.4,()=>{Sh();let _=Fe(oe.x+Math.sin(B.yaw)*1.6,oe.y+.1,oe.z+Math.cos(B.yaw)*1.6);if(_0()||t.md||De==="walk"&&oe.x>8)for(let z=0;z<4;z++)y0(_,Fe(-Math.sin(B.yaw),0,-Math.cos(B.yaw)),De==="walk"?7031860:void 0)});let D=t.md;D&&S>1.9&&!D.done&&(D.done=!0,D.o.scale.y=.1,x_(D.x,.5,D.z),Ze("mound",Pt.mounds.indexOf(D)),Tr(),B.happy=1)}else if(t.n==="sniff")e=nn.eat,n=6,Jt("neck",-.42+.05*Math.sin(S*13)),Jt("head",-.05+.05*Math.sin(S*17)),Jt("headYaw",.16*Math.sin(S*2.6)),g(1.3,()=>Eh()),S>1.2&&t.sn&&(Ze("sniff",t.sn.n+(t.sn.n==="\u71C8\u67F1"?"":t.i)),t.sn=null,B.happy=.9);else if(t.n==="eat"||t.n==="drink"||t.n==="treat"){if(e=nn.eat,n=8,S>.45){if(t.n==="drink"){let y=Math.max(0,Math.sin(S*20));Jt("jaw",.16+.1*y),Jt("tongue",.1+.32*y),Jt("head",.05*y),g(3.2,()=>_h())}else{let y=Math.sin(S*21);Jt("jaw",.16+.16*y),Jt("head",.045*Math.sin(S*10.5)),Jt("neck",.05*Math.sin(S*5)),g(3.3,()=>Gf())}if(t.n==="eat"){let y=Pt.food.level;Pt.food.level=y-i*.24<.07?0:y-i*.24,Nh(),Pt.food.level<=.02&&y>.02&&(Ze("food"),yn("\u98DF\u6652\u5587\uFF0C\u5420\u4E00\u8072\u53EB\u4E3B\u4EBA\u52A0\u7CE7"))}t.n==="treat"&&t.t0&&S>.9&&(Pt.root.remove(t.t0.m),Pt.treats.splice(Pt.treats.indexOf(t.t0),1),t.t0=null,Ze("treat"),B.happy=1)}S>P&&(t.n==="drink"&&Ze("water"),t.n!=="treat"&&(B.next="lick"))}else if(t.n==="open")Jt("neck",.5*w),Jt("head",.15*Math.sin(S*14)*w),Jt("FRy",.8*w),Jt("FRz",.7*w),S>.4&&!t.g.open&&g_(t.g,t.i),B.happy=1;else if(t.n==="grab"){if(e=nn.eat,n=11,Jt("jaw",.5*Rt(.1,.3,S)),S>.42&&!B.held){let y=t.it;y.held=!0,B.held=y,ue.B.jaw.attach(y.o),y.o.position.set(0,.14,.62),y.o.quaternion.identity(),y.name==="\u62D6\u978B"&&y.o.rotation.set(0,Math.PI/2,0)}}else t.n==="jump"&&(S<.16?Jt("y",-.55*Rt(0,.14,S)):(t.go||(t.go=1,B.jumpV=15.5),e=nn.jump,n=16,B.jumpV-=46*i,B.jumpY+=B.jumpV*i,Jt("ear",-B.jumpV*.05),B.jumpY<=0&&(B.jumpY=0,B.act=null,bh(),Jt("y",-.4),B.land=.22)));if(B.act&&S>P){let y=B.next;if(B.next=null,B.act=null,y&&ln(y),t.n==="shake"||t.n==="wash"||t.n==="roll"||t.n==="dig"||t.n==="lick"){let D={lick:"tongue"}[t.n]||t.n;t.n!=="dig"||_0()?Ze(D):De==="home"&&yn("\u53BB\u7C89\u7D05\u5730\u6BEF\u5EA6\u6398\u5148\u5F97"),t.n==="shake"&&De==="groom"&&F_()}}}if(B.land>0&&(B.land-=i,Jt("y",-.35*Math.sin($t(B.land/.22)*Math.PI))),B.rest==="sleep"&&(B.restT=(B.restT||0)+i,Jt("y",Math.sin(Bn*1.7)*.02),Jt("chest",Math.sin(Bn*1.7)*.03),Math.floor(Bn*1.7/Math.PI)!==B.sn&&(B.sn=Math.floor(Bn*1.7/Math.PI),qf(B.sn&1)),B.restT>4&&T_("bed")<3&&Ze("nap")),B.rest==="beg"&&(B.restT=(B.restT||0)+i,Jt("FLy",Math.sin(Bn*7)*.12),Jt("FRy",-Math.sin(Bn*7)*.12),Jt("roll",Math.sin(Bn*2.3)*.03),B.restT>5&&(B.rest="sit")),_a>0){_a-=i;let S=Rt(0,.3,_a);Jt("lid",.75*S),Jt("headRoll",.13*Math.sin(Bn*3)*S),Jt("head",-.08*S),B.happy=1}let x=B.look;x.t-=i;let M=!t&&B.rest!=="sleep"&&_a<=0&&!zn&&Uh<=0;if(x.t<0){x.t=1.6+Math.random()*2.8;let S=Math.random();x.mode=ge&&S<.45?"boy":B.playing?S<.55?"cam":"rand":"cam",x.rx=(Math.random()-.5)*1.3,x.ry=(Math.random()-.5)*.3,x.roll=Math.random()<.35?(Math.random()<.5?-1:1)*.26:0}let d=0,m=0;if(M){if((x.mode==="cam"||x.mode==="boy"&&ge)&&r<.5){let S=ue.world("head"),P=Fe().copy(x.mode==="boy"?ge.D.world("head"):We.position).sub(S),w=Zs(Math.atan2(P.x,P.z)-B.yaw);Math.abs(w)<1.9&&(d=$t(w,-1.05,1.05),m=-$t(Math.atan2(P.y,Math.hypot(P.x,P.z)),-.5,.55)*.8)}else r<.5&&(d=x.rx,m=x.ry);Jt("headRoll",x.roll*(1-r)*(B.rest!=="beg"?1:0))}x.r=He(x.r||0,ue.off.headRoll||0,t?40:6,i),ue.off.headRoll=x.r,x.x=He(x.x,d,5,i),x.y=He(x.y,m,5,i),De==="walk"&&B.rest==="sit"&&B.playing&&oe.x<-5.5?(B.seaT=(B.seaT||0)+i,B.seaT>2.5&&Ze("sea")):B.seaT=0,!t&&!B.rest&&B.speed===0&&!B.auto&&B.playing&&De!=="groom"&&(B.idle+=i,B.idle>7&&(B.rest="sit")),B.ground=He(B.ground,z0(),14,i),oe.y=B.ground,ue.root.position.set(oe.x,oe.y+B.jumpY,oe.z),ue.root.rotation.y=B.yaw,ue.to(e,n,i),ue.solve(Bn,i,x);let v=Fe().subVectors(ue.root.position,dd).divideScalar(Math.max(i,.004));dd.copy(ue.root.position);let I=ue.furMat.uniforms;Vo.lerp(v,1-Math.exp(-9*i)),I.uSway.value.set(-Vo.x*.022+Math.sin(Bn*1.3)*.012,-Vo.y*.02,-Vo.z*.022).add(Zf),I.uPet.value.w=He(I.uPet.value.w,_a>.3?1:0,10,i)}var _0=()=>{let i=Pt.rug;return Math.abs(oe.x-i.x)<i.w/2&&Math.abs(oe.z-i.z)<i.d/2},$f=0;function R_(i){$f-=i;for(let t of Pt.items){if(t.held){t.sh.visible=!1;continue}if(t.sh.visible=!0,t.cy!=null){t.vy-=50*i,t.cy+=t.vy*i;let o=S0(t.x,t.z)+t.y;t.cy<o&&(t.cy=o,t.vy=t.vy<-6&&t.roll?-t.vy*.5:0,t.vy||(t.cy=null))}if(t.roll){for(let o of[1.7,.6,-.8]){let l=oe.x+Math.sin(B.yaw)*o,c=oe.z+Math.cos(B.yaw)*o,h=t.x-l,u=t.z-c,p=Math.hypot(h,u),f=1.35;if(p<f&&B.jumpY<1){t.x=l+h/p*f,t.z=c+u/p*f;let x=Math.max(5,Math.abs(B.speed)*1.55);$f<0&&Math.abs(B.speed)>1&&(t.vx=h/p*x+Math.sin(B.yaw)*x*.5,t.vz=u/p*x+Math.cos(B.yaw)*x*.5,$f=.5,bh(),Ze("ball"),B.happy=1,x>14&&(t.vy=8,t.cy=t.cy??t.o.position.y))}}for(let o of Pt.col){let l,c,h;o.r?(l=o.x,c=o.z,h=o.r+t.r):(l=$t(t.x,o.x0,o.x1),c=$t(t.z,o.z0,o.z1),h=t.r);let u=t.x-l,p=t.z-c,f=Math.hypot(u,p);if(f<h&&f>1e-4){let x=u/f,M=p/f;t.x=l+x*h,t.z=c+M*h;let d=t.vx*x+t.vz*M;d<0&&(t.vx-=1.6*d*x,t.vz-=1.6*d*M)}}}if(Pt.lim){let o=Pt.lim;for(let[l,c,h,u]of[["x","vx",o.x0,o.x1],["z","vz",o.z0-2,o.z1+2]]){let p=$t(t[l],h,u);p!==t[l]&&(t[l]=p,t[c]*=-.6)}}let e=(Pt.lim?300:ds.x)-.5-t.r,n=Pt.lim?300:(t.x<-5&&t.x>-23&&t.z<-10?17:ds.z)-.5-t.r;Math.abs(t.x)>e&&(t.x=Math.sign(t.x)*e,t.vx*=-.65),Math.abs(t.z)>n&&(t.z=Math.sign(t.z)*n,t.vz*=-.65);let s=Math.hypot(t.vx,t.vz),r=Math.exp(-(t.roll?.9:7)*i);t.x+=t.vx*i,t.z+=t.vz*i,t.vx*=r,t.vz*=r,s<.05?t.vx=t.vz=0:t.roll&&t.o.quaternion.premultiply(cd.setFromAxisAngle(Fe(t.vz/s,0,-t.vx/s),s*i/t.r));let a=S0(t.x,t.z);t.o.position.set(t.x,t.cy??a+t.y,t.z),t.sh.position.set(t.x,a+.03,t.z)}for(let t of Pt.treats)t.v&&(t.v.y-=42*i,t.m.position.addScaledVector(t.v,i),t.m.rotation.x+=i*8,t.m.position.y<t.g+.14&&t.v.y<0&&(t.m.position.y=t.g+.14,t.m.rotation.set(0,t.m.position.x,Math.PI/2),t.v=null));for(let t of Pt.gifts)if(t.open&&t.t<1.2){t.t+=i;let e=t.t;t.lid.position.set(t.s*1.05*Rt(0,.6,e),Math.max(.3,t.h+9*e-19*e*e),t.s*.2*e),t.lid.rotation.z=-1.35*Rt(.05,.6,e)}}var S0=(i,t)=>{if(Pt.groundAt)return Pt.groundAt(i,t);if(Math.hypot(i-Pt.bed.x,t-Pt.bed.z)<2.4)return .8;let n=Pt.rug;return Math.abs(i-n.x)<n.w/2&&Math.abs(t-n.z)<n.d/2||Math.abs(i+14)<5.5&&Math.abs(t+12)<3.5||Math.abs(i-21)<3&&Math.abs(t-9.3)<5.2?.16:0};function C_(i){let t=B.speed>2&&Yt.drag<=0;if(Yt.drag-=i,t&&(vn.x||vn.y)){let u=Zs(B.yaw+Math.PI-Yt.yaw);Math.abs(u)<2.5&&(Yt.yaw+=u*Math.min(1,i*.75))}let e=B.rest==="lie"||B.rest==="sleep"||B.act&&B.act.n==="roll"?1.35:B.rest==="sit"||!B.playing?2.45:2.6;Yt.ty=He(Yt.ty,e,4,i);let n=ge&&B.act&&Oo[B.act.n]&&ge.b.act;if(Yt.two=He(Yt.two||0,n?1:0,4,i),!n)Yt.side=null;else if(Yt.drag<=0){if(Yt.side==null){let u=(oe.x+ge.pos.x)/2,p=(oe.z+ge.pos.z)/2,f=1e9;for(let x of[1.57,-1.57,1.1,-1.1,2.04,-2.04,.7,-.7,2.44,-2.44]){let M=B.yaw+x,d=Math.abs(Zs(M-Yt.yaw))*.5+Math.abs(Math.abs(x)-1.57)*1.5;for(let m of[-1.6,0,1.6])for(let v=2;v<=12;v++){let I=Yt.dist*v/12,S=u+Math.sin(B.yaw)*m+Math.sin(M)*I,P=p+Math.cos(B.yaw)*m+Math.cos(M)*I,w=1.9+I*Math.sin(Yt.pitch);if(Math.abs(S)>Pt.room.x||Math.abs(P)>Pt.room.z){d+=.15;continue}if(Pt.col.some(g=>w<g.h&&(g.r?Math.hypot(S-g.x,P-g.z)<g.r+.3:S>g.x0-.3&&S<g.x1+.3&&P>g.z0-.3&&P<g.z1+.3))){d+=1.5;break}}d<f&&(f=d,Yt.side=M)}Yt.hi=f>1.5+.8}Yt.yaw+=Zs(Yt.side-Yt.yaw)*Math.min(1,i*3.2)}let s=Yt.two*(Ks/2-.4);if(Yt.turn>.001){let u=Yt.turn*Math.min(1,i*6);Yt.yaw+=u,Yt.turn-=u}Yt.tgt.set(He(Yt.tgt.x,oe.x+Math.sin(B.yaw)*(.4+s),11,i),He(Yt.tgt.y,oe.y+Yt.ty+B.jumpY*.75,9,i),He(Yt.tgt.z,oe.z+Math.cos(B.yaw)*(.4+s),11,i));let r=Yt.dist*(We.aspect<1?1+.24*Yt.two:1),a=0,o=u=>{let p=Math.cos(u),f=Math.sin(Yt.yaw)*p,x=Math.sin(u),M=Math.cos(Yt.yaw)*p;for(let d=2;d<=14;d++){let m=r*d/14,v=Yt.tgt.x+f*m,I=Yt.tgt.y+x*m,S=Yt.tgt.z+M*m;if(Math.abs(v)>Pt.room.x||Math.abs(S)>Pt.room.z)break;for(let P of Pt.col)if(!(I>P.h||P.r<1&&P.h>5)&&(P.r?Math.hypot(v-P.x,S-P.z)<P.r+.35:v>P.x0-.4&&v<P.x1+.4&&S>P.z0-.4&&S<P.z1+.4))return!0}return!1};for(;B.playing&&a<1.1&&Yt.pitch+a<1.35&&o(Yt.pitch+a);)a+=.1;n&&Yt.hi&&(a=Math.max(a,.5)),Yt.ex=He(Yt.ex||0,a,5,i);let l=Math.min(1.4,Yt.pitch+Yt.ex),c=Math.cos(l),h=Fe(Math.sin(Yt.yaw)*c,Math.sin(l),Math.cos(Yt.yaw)*c);if(h.y<0&&(r=Math.min(r,(Yt.tgt.y-.35)/-h.y)),Yt.r=He(Yt.r??r,r,r<(Yt.r??r)?18:5,i),We.position.copy(Yt.tgt).addScaledVector(h,Yt.r),B.playing)We.lookAt(Yt.tgt.x,Yt.tgt.y+.15-(De==="groom"?Yt.r*(We.aspect<1?.085:.05):0),Yt.tgt.z);else{let u=We.aspect<1?0:Yt.r*.2,p=Fe(Math.cos(Yt.yaw),0,-Math.sin(Yt.yaw)),f=Yt.tgt.clone().addScaledVector(p,-u);f.y+=We.aspect<1?-Yt.r*.13:0,We.position.addScaledVector(p,-u),We.lookAt(f)}Pt.cut(We.position)}var H0=1;function P_(){let i=ue.furMat.uniforms,t=Dn.domElement.height,e=2*Math.tan(We.fov*Math.PI/360)/t;i.uPx.value=e;let n=4.5/(Yt.r*e)/1500,s=$t(Pr*$t(n*1.25,.35,1),.22,1);if(ue.fur.geometry.instanceCount=Math.floor(ue.strands.count*s),i.uWide.value=Math.min(1.9,Math.pow(s,-.62))*H0,i.uKeep.value=Ii.keep,ge){let r=ge.D,a=r.furMat.uniforms,o=Fe(ge.pos.x,ge.pos.y+2.2,ge.pos.z),l=Math.max(3,o.distanceTo(We.position)),c=4.5/(l*e)/1500,h=$t(Pr*$t(c*1.25,.25,1),.18,1),u=o.project(We),p=4/l;r.fur.visible=u.z<1&&Math.abs(u.x)<1+p*3/We.aspect&&Math.abs(u.y)<1+p*3,a.uPx.value=e,r.fur.geometry.instanceCount=Math.floor(r.strands.count*h),a.uWide.value=Math.min(1.9,Math.pow(h,-.62))*Y0,a.uKeep.value=Ii.keep}}var td=0,Th=0,Ph=[],Ih=!1,Xo=2;function I_(i){if(document.hidden||i>.4)return;if(Xo>0){Xo-=i;return}if(td++,Th+=i,Th<1.4)return;let t=Th/td*1e3;if(td=Th=0,window.__ms=t,!(Ih||t<22)){if(Ph.push(t),Ph.length>=3&&t>Ph[0]*.88){Pr=1,Ir=A0,Ih=!0,Yo();return}Pr>Ii.min+.05?Pr=Math.max(Ii.min,Pr-.2):Ir>1.25?(Ir=Math.max(1.25,Ir-.35),Yo()):Ih=!0,Xo=.6}}var Lh=null;function L_(){if(!B.playing||De==="groom")return;let i=Hh();(!Lh||Lh.d!==i.d)&&(he("#main b").textContent=i.l,he("#main").setAttribute("aria-label",i.d)),Lh=i}function D_(){let i=26/Ii.sh,t=Math.round(oe.x/i)*i,e=Math.round(oe.z/i)*i;Jn.target.position.set(t,1,e),Jn.position.set(t,1,e).addScaledVector(Bh,34),Jn.target.updateMatrixWorld()}var ed=0,nd=0;function qo(i){Bn+=i,b_(i),w_(),m_(i),A_(i),R_(i),v_(i),ge&&ge.update(i),Pt.update(i,oe.x,oe.z,Math.abs(B.speed)),U_(i),C_(i),nd-=i,nd<0&&(nd=.12,L_()),D_(),P_()}var pd=!1;function k0(i){if(requestAnimationFrame(k0),pd||document.hidden)return;let t=Math.min(.05,(i-ed)/1e3||.016),e=(i-ed)/1e3;ed=i,qo(t),Dn.render(Hn,We),I_(e)}var N_={cut:{r:.24,len:.62},clip:{r:.33,len:.34},shave:{r:.33,len:.16},grow:{r:.42}},Ci="clip",zn=null,Uh=0,Rr=0,Cr=0,Ki=-1,md=!1,js=null,Ah=0,id=0;function U_(i){if(Uh-=i,De!=="groom")return;let t=Pt.tools[Ci];if(Ki>=0){Ki+=i;let e=Ft(-2.8,3.1,$t(Ki/2.8)),n=ue.styleTo(e,md);if(Cr=1,Qs(!0,.6),n)for(let s=0;s<5;s++)Pt.shed(Fe((Math.random()-.5)*1.5,2.4+Math.random()*1.6,e-.2).applyAxisAngle(Fe(0,1,0),B.yaw),Fe(Math.random()-.5,0,Math.random()-.5),[.45,.42,.38]);Ki>3&&(Ki=-1,Qs(!1),Ze("style"),Tr(),yn(md?"\u5277\u6652\u5587":"\u590F\u5929\u6E05\u723D\u88DD\u526A\u597D\u5587"),B.happy=1)}if(zn){ue.pose();let e=zn.x/innerWidth*2-1,n=1-(zn.y-zn.lift)/innerHeight*2;tr.setFromCamera(new zt(e,n),We);let s=ue.pick(tr.ray.origin,tr.ray.direction,.22);if(js=s,Uh=1.2,s){Ah=.35;let r=N_[Ci],a;if(Ci==="grow"?(a=ue.trim(s,r.r,1,i*1.6),a.n&&(Ze("grow"),Rr-=i,Rr<0&&(Rr=.28,Js()))):Ci==="cut"?(Rr-=i,Rr<0&&(Rr=.17,a=ue.trim(s,r.r,r.len),Kf())):(a=ue.trim(s,r.r,r.len),Qs(!0,a.n?Math.min(1,a.am/60):0)),a&&a.n&&Ci!=="grow"){Cr=1;let o=Math.min(6,Math.ceil(a.am/14));for(let l=0;l<o;l++)Pt.shed(s.p.clone().addScaledVector(s.n,.15),s.n,a.c)}else a&&a.n&&(Cr=1)}else(Ci==="clip"||Ci==="shave")&&Qs(!0,0)}else Ki<0&&Qs(!1);Ah-=i;for(let e in Pt.tools)Pt.tools[e].visible=e===Ci&&Ah>0&&!!js;if(js&&Ah>0){let e=Fe(0,1,0),n=js.n;t.position.copy(js.p).addScaledVector(n,Ci==="grow"?.16:.1);let s=Fe().copy(We.position).sub(js.p).normalize(),r=n.clone().multiplyScalar(.55).addScaledVector(e,.75).addScaledVector(s,.25).normalize(),a=s.addScaledVector(r,-s.dot(r)).normalize(),o=Fe().crossVectors(r,a);if(t.quaternion.setFromRotationMatrix(ko.makeBasis(o,r,a)),Ci==="cut"){let l=.3*Math.abs(Math.sin(Bn*18))*(zn?1:.4)+.05;t.h1.rotation.z=l,t["h-1"].rotation.z=-l}else zn&&Ci!=="grow"&&(t.position.x+=Math.sin(Bn*190)*.006)}if(id-=i,id<0&&Cr){id=.5;let e=ue.trimmed();e.forEach((s,r)=>{s>.7&&Ze("t"+r)});let n=(e[0]*4+e[1]*2+e[2]*2+e[3])/9;he("#pct").textContent=Math.round(n*100)+"%",n>.5&&Ze("half"),!zn&&Ki<0&&(Cr=0,O_())}}function F_(){for(let i=0;i<24;i++)Pt.shed(Fe((Math.random()-.5)*1.6,2+Math.random()*2,(Math.random()-.5)*4).applyAxisAngle(Fe(0,1,0),B.yaw),Fe((Math.random()-.5)*4,0,(Math.random()-.5)*4),[.5,.47,.43])}function O_(){let i="",t=ue.cut,e=!1;for(let n=0;n<t.length;n++)t[n]<255&&(e=!0);if(!e){mi.set("cut",null);return}for(let n=0;n<t.length;n+=8192)i+=String.fromCharCode.apply(null,t.subarray(n,n+8192));mi.set("cut",{n:t.length,d:btoa(i),s:ue.furMat.uniforms.uSleek.value})}function B_(){let i=mi.get("cut",null);if(i)try{let t=atob(i.d),e=Math.min(t.length,ue.cut.length);for(let n=0;n<e;n++)ue.cut[n]=t.charCodeAt(n);ue.spreadCut(e),ue.furMat.uniforms.uSleek.value=i.s?1:0,ue.cutDirty()}catch{}}function Sd(i){Ci=i,js=null,document.querySelectorAll("[data-t]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.t===i))}document.querySelectorAll("[data-t]").forEach(i=>i.addEventListener("click",()=>{Ri(),Sd(i.dataset.t),i.blur()}));var Ko={turn(){Yt.turn=(Yt.turn||0)+Math.PI/3},pose(){B.act=null,B.rest=B.rest==="sit"?null:"sit",Uh=0},shake(){ln("shake")},style(i=!1){Ki<0&&((ue.furMat.uniforms.uSleek.value||i)&&ue.growAll(1),md=i,ue.furMat.uniforms.uSleek.value=i?1:0,B.act=null,B.rest=null,Ki=0)},bare(){Ko.style(!0)},sweep(){Pt.litter()?(Sh(),Js(),Pt.sweep(),Ze("sweep"),yn("\u6383\u4E7E\u6DE8\u5587")):yn("\u672A\u6709\u788E\u6BDB")},regrow(){ue.growAll(1),ue.furMat.uniforms.uSleek.value=0,Cr=1,Tr(),yn("\u5572\u6BDB\u751F\u8FD4\u6652"),he("#pct").textContent="0%"}};document.querySelectorAll("[data-u]").forEach(i=>i.addEventListener("click",()=>{N0(i.dataset.u),i.blur()}));document.querySelectorAll("[data-g]").forEach(i=>i.addEventListener("click",()=>{Ri(),Ko[i.dataset.g](),i.blur()}));var $s=he("#joy"),G0=he("#knob"),Jo=null;function V0(i){let t=$s.getBoundingClientRect(),e=t.width/2,n=(i.clientX-t.left-e)/e,s=(i.clientY-t.top-e)/e,r=Math.hypot(n,s),a=Math.min(1,r/.82),o=r?n/r*a:0,l=r?s/r*a:0;vn.x=o,vn.y=-l,vn.run=a>.94,G0.style.transform=`translate(${o*e*.62}px,${l*e*.62}px)`,$s.classList.toggle("run",vn.run)}$s.addEventListener("pointerdown",i=>{Ri(),Jo=i.pointerId,$s.setPointerCapture(Jo),$s.classList.add("on"),V0(i),i.preventDefault()});$s.addEventListener("pointermove",i=>{i.pointerId===Jo&&V0(i)});var z_=i=>{i.pointerId===Jo&&(Jo=null,vn.x=vn.y=0,vn.run=!1,G0.style.transform="",$s.classList.remove("on","run"))};for(let i of["pointerup","pointercancel","lostpointercapture"])$s.addEventListener(i,z_);var Pi=new Map,Qo=0,Ta=0;Ps.addEventListener("pointerdown",i=>{if(Ri(),Ps.setPointerCapture(i.pointerId),Pi.set(i.pointerId,[i.clientX,i.clientY]),Pi.size===1&&(Qo=0),De==="groom"&&B.playing&&Pi.size===1&&Ki<0){let t=i.pointerType==="touch"?34:0;ue.pose(),tr.setFromCamera(new zt(i.clientX/innerWidth*2-1,1-(i.clientY-t)/innerHeight*2),We),ue.pick(tr.ray.origin,tr.ray.direction,.22)&&(zn={id:i.pointerId,x:i.clientX,y:i.clientY,lift:t},Rr=0)}if(Pi.size>1&&(zn=null),Pi.size===2){let[t,e]=[...Pi.values()];Ta=Math.hypot(t[0]-e[0],t[1]-e[1]),Qo=99}});Ps.addEventListener("pointermove",i=>{let t=Pi.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(t[0]=i.clientX,t[1]=i.clientY,zn){zn.id===i.pointerId&&(zn.x=i.clientX,zn.y=i.clientY);return}if(De==="groom"&&Pi.size===2&&(Yt.yaw-=e*.0031,Yt.pitch=$t(Yt.pitch+n*.0022,-.12,1.25)),Pi.size===1)Qo+=Math.abs(e)+Math.abs(n),Qo>7&&(Yt.yaw-=e*.0062,Yt.pitch=$t(Yt.pitch+n*.0045,-.12,1.25),Yt.drag=2.5);else if(Pi.size===2){let[s,r]=[...Pi.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);Ta&&W0(Ta/a),Ta=a}});var W0=i=>{Yt.dist=$t(Yt.dist*i,5.4,24)},X0=i=>{if(Pi.delete(i.pointerId)){if(zn&&zn.id===i.pointerId){zn=null,Ta=0;return}Ta=0,i.type==="pointerup"&&Qo<=7&&B.playing&&De!=="groom"&&H_(i.clientX,i.clientY)}};Ps.addEventListener("pointerup",X0);Ps.addEventListener("pointercancel",X0);Ps.addEventListener("wheel",i=>{W0(Math.exp($t(i.deltaY,-120,120)*.0012)),i.preventDefault()},{passive:!1});var tr=new vo;function H_(i,t){tr.setFromCamera(new zt(i/innerWidth*2-1,1-t/innerHeight*2),We);let e=r=>(r.skins.forEach(a=>a.computeBoundingSphere()),tr.intersectObjects(r.skins,!1)[0]),n=e(ue),s=ge&&e(ge.D);if(s&&(!n||s.distance<n.distance)){let r=ge.D.furMat.uniforms.uPet.value;r.set(s.point.x,s.point.y,s.point.z,r.w),ge.pet(),Js()}else n&&(ue.furMat.uniforms.uPet.value.set(n.point.x,n.point.y,n.point.z,ue.furMat.uniforms.uPet.value.w),_a=1.3,B.idle=0,B.rest==="sleep"&&(B.rest="lie"),Ze("pet"),Math.random()<.3&&!B.act&&!B.held&&ln("lick"),Js())}var b0={KeyE:()=>Hh().f(),Space:()=>ln("jump"),KeyG:()=>ln("bark"),KeyL:()=>ln("lick"),KeyR:()=>ln("sit"),KeyP:()=>ln("lie"),KeyX:()=>ln("sleep"),KeyC:()=>ln("wash"),KeyT:()=>ln("shake"),KeyZ:()=>ln("roll"),KeyF:()=>ln("dig"),KeyV:()=>ln("beg"),KeyB:()=>_d((B.outfit+1)%4),KeyK:()=>Ed(),KeyM:()=>bd()};addEventListener("keydown",i=>{if(!(i.metaKey||i.ctrlKey||i.altKey)){if(B.playing&&De==="groom"){let t={Digit1:"cut",Digit2:"clip",Digit3:"shave",Digit4:"grow"}[i.code];t?Sd(t):i.code==="KeyR"?Ko.pose():i.code==="KeyT"?Ko.shake():i.code==="KeyK"?Ed():i.code==="KeyM"&&bd();return}if(!B.playing){i.code==="Enter"&&ue&&document.activeElement===document.body&&kh();return}vn.keys[i.code]=1,!i.repeat&&b0[i.code]&&!(i.code==="Space"&&document.activeElement?.tagName==="BUTTON")&&b0[i.code](),/Space|Arrow/.test(i.code)&&i.preventDefault()}});addEventListener("keyup",i=>{delete vn.keys[i.code]});addEventListener("blur",()=>{vn.keys={}});for(let i of["gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(i,t=>t.preventDefault(),{passive:!1});document.addEventListener("touchmove",i=>{i.target.closest("#tasks,#shot,.sheet")||i.preventDefault()},{passive:!1});var E0=0;document.addEventListener("touchend",i=>{let t=Date.now();t-E0<320&&!i.target.closest("button,a,.sheet")&&i.preventDefault(),E0=t},{passive:!1});document.querySelectorAll("[data-a]").forEach(i=>i.addEventListener("click",()=>{ln(i.dataset.a),i.blur()}));he("#main").addEventListener("click",()=>{Hh().f(),he("#main").blur()});he("#wear").addEventListener("click",()=>{Js(),_d((B.outfit+1)%4),he("#wear").blur()});he("#more").addEventListener("click",()=>{let i=document.body.classList.toggle("acts");he("#more").setAttribute("aria-expanded",i),i&&(Ji||innerHeight<600)&&he("#tasks").classList.remove("open"),he("#more").blur()});he("#th").addEventListener("click",()=>{let i=he("#tasks").classList.toggle("open");he("#th").setAttribute("aria-expanded",i),i&&(Ji||innerHeight<600)&&document.body.classList.remove("acts"),he("#th").blur()});function bd(){Hf(!fn),he("#mute").setAttribute("aria-pressed",fn),he("#mute").textContent=fn?"\u958B\u8072":"\u975C\u97F3"}he("#mute").addEventListener("click",()=>{Ri(),bd(),he("#mute").blur()});var q0=null;function Ed(){qo(1e-4),Dn.render(Hn,We),Ps.toBlob(i=>{if(!i)return;q0=i;let t=he("#shot img");URL.revokeObjectURL(t.src),t.src=URL.createObjectURL(i),he("#save").href=t.src,he("#shot").classList.add("on")},"image/jpeg",.93),Yf(),(De==="home"?Math.hypot(oe.x+14,oe.z+12)<6:De==="walk"||ue.trimmed()[0]>.1)&&Ze("photo")}he("#photo").addEventListener("click",()=>{Ed(),he("#photo").blur()});he("#shut").addEventListener("click",()=>he("#shot").classList.remove("on"));he("#share").addEventListener("click",async()=>{try{let i=new File([q0],"sugar.jpg",{type:"image/jpeg"});navigator.canShare?.({files:[i]})?await navigator.share({files:[i]}):he("#save").click()}catch{}});Ps.addEventListener("webglcontextlost",i=>{i.preventDefault(),he("#lost").classList.add("on")});function kh(){Ri(),B.playing||Mh(1),B.playing=!0,B.happy=1,document.body.classList.add("play"),Yt.dist=De==="groom"?We.aspect<1?13:11.5:We.aspect<1?15:13.5,Yt.pitch=De==="groom"?.16:.24,B.rest=De==="groom"?null:"sit",wh(De==="walk"),De==="groom"?(Yt.yaw=B.yaw+.9,fd(0),Cr=1,yn("\u7528\u624B\u6307\u55BA Sugar \u8EAB\u4E0A\u6383\uFF0C\u5C31\u526A\u5230\u6BDB")):(fd(B.want),De==="walk"&&yn(Ji?"\u63A8\u6416\u687F\u5E36 Sugar \u53BB\u884C\u8857":"\u7528 WASD \u5E36 Sugar \u53BB\u884C\u8857")),!Ji&&De!=="groom"&&document.body.classList.add("acts"),zh(),document.activeElement?.blur()}he("#go").addEventListener("click",()=>{ue&&kh()});var Sa={home:["Sugar \u5605\u4E00\u65E5","\u4ECA\u65E5\u4F60\u5C31\u4FC2 Sugar\u3002\u98DF\u98FD\u3001\u73A9\u5920\u3001\u62C6\u57CB\u79AE\u7269\uFF0C\u518D\u8FD4\u8C79\u7D0B\u5E8A\u7793\u89BA\u3002","\u540C Sugar \u73A9"],groom:["\u5E6B Sugar \u526A\u6BDB","\u7528\u624B\u6307\u62D6\u4F4F\u526A\u5200\u6216\u8005\u96FB\u526A\uFF0C\u6383\u5230\u908A\u5EA6\u5C31\u77ED\u5230\u908A\u5EA6\u3002\u526A\u58DE\u5497\u90FD\u5514\u9A5A\uFF0C\u53EF\u4EE5\u751F\u8FD4\u3002","\u958B\u59CB\u526A\u6BDB"],walk:["\u540C Sugar \u53BB\u884C\u8857","\u6CBF\u4F4F\u6D77\u908A\u689D\u8DEF\u884C\uFF0C\u805E\u71C8\u67F1\u3001\u8FFD\u767D\u9D3F\u3001\u8E29\u6C34\u6C39\uFF0C\u4EF2\u6709\u96F6\u98DF\u7B49\u4F62\u6398\u51FA\u569F\u3002","\u51FA\u9580\u53E3"]},ge=null,gs=null,w0=null,Lr=!1,Y0=1,k_=()=>Math.round(+(va.get("bn")||Ii.n[Ji?0:1]*.62));function Ea(){let i=!!ge;document.body.classList.toggle("two",i),De&&(wa=R0(De),zh()),Dr.groom&&(Dr.groom.stool.visible=i);for(let t of["#pal","#boy"])he(t).setAttribute("aria-pressed",i),he(t).disabled=Lr;he("#pal b").textContent=Lr?"\u963F Boy \u569F\u7DCA\u2026":i?"\u963F Boy \u4E00\u9F4A\u73A9\u7DCA":"\u52A0\u963F Boy \u4E00\u9F4A\u73A9",he("#boy").textContent=Lr?"\u569F\u7DCA\u2026":i?"\u6536\u8D77":"\u52A0\u5165"}async function Fh(i){if(!(Lr||!ue||i===!!ge)){if(mi.set("boy",i),!i){ge=null,gs.group.visible=!1,Ea(),B.playing&&yn("\u963F Boy \u8FD4\u5C4B\u4F01\u4F11\u606F");return}if(!gs){Lr=!0,Ea();let t=performance.now(),e=async()=>{performance.now()-t>7&&(await new Promise(n=>setTimeout(n,0)),t=performance.now())};try{let n=k_();Y0=Math.pow(n/Oh.std.n[Ji?0:1],-.55);let s=await Nf({count:n,seg:Ii.seg[Ji?0:1],coat:"boy",pause:e,progress:()=>new Promise(r=>setTimeout(r,16))});s.group.visible=!1,Hn.add(s.group),s.furMat.uniforms.uSun.value.copy(Bh),w0=s0(s,{W:()=>Pt,sugar:{pos:oe,st:B},cam:We,push:O0,open:E_,ground:B0,S:jf,playing:()=>B.playing,viewYaw:()=>Yt.yaw,head:()=>ue.world("head"),meet:vd,caught(){B.happy=1,Tr(),Ze("catch"),yn("\u8FFD\u5230\u963F Boy \u5587")},away(){yn("\u963F Boy \u8DD1\u7529\u5497\uFF0C\u518D\u8FFD\u904E")}}),gs=s}catch(n){console.error(n),mi.set("boy",!1),yn("\u963F Boy \u569F\u5514\u5230\uFF0C\u8ACB\u518D\u8A66"),Lr=!1,Ea();return}Lr=!1}K0(gs,Pt.light),ge=w0,gs.group.visible=!0,ge.enter(),Ea(),Ph=[],Ih=!1,Xo=2,B.playing&&yn("\u963F Boy \u569F\u5497\uFF0C\u884C\u57CB\u53BB\u5C31\u53EF\u4EE5\u540C\u4F62\u73A9")}}he("#pal").addEventListener("click",()=>{Fh(!ge),he("#pal").blur()});he("#boy").addEventListener("click",()=>{Ri(),Fh(!ge),he("#boy").blur()});function G_(i){Hn.background=new se(i.bg),Hn.fog=i.fog?new Wa(...i.fog):null,Hn.environmentIntensity=i.env,Jn.intensity=i.sunI,ad.intensity=i.fog?.55:.32,ad.groundColor.setHex(i.fog?8358506:13212266),We.far=i.far,We.updateProjectionMatrix();for(let t of[ue,gs])t&&K0(t,i)}function K0(i,t){let e=i.furMat.uniforms;e.uSunC.value.setRGB(...t.sun),e.uSky.value.setRGB(...t.sky),e.uGnd.value.setRGB(...t.gnd),e.uFill.value.setRGB(...t.fill)}function gd(i){if(Sa[i]||(i="home"),i!==De){B.held&&Md(),De=i,Pt=f_(i);for(let t in Dr)Dr[t].root.visible=t===i;document.body.dataset.mode=i,G_(Pt.light),i==="home"&&!Pt.hung&&(Pt.hung=!0,Nh(),W_()),Pt.onScare=()=>{Qf(),B.happy=1,Ze("bird")},oe.set(Pt.start.x,0,Pt.start.z),B.yaw=Pt.start.yaw,B.ground=oe.y=z0(),B.speed=0,B.act=B.auto=null,B.jumpY=0,B.rest=i==="groom"?null:"sit",B.happy=.8,ue.snap(nn[B.rest||"stand"]),dd.copy(oe),Vo.set(0,0,0),Yt.tgt.set(oe.x,oe.y+2.6,oe.z),Yt.yaw=B.yaw+(i==="groom"?.55:.12),Yt.pitch=.1,Yt.dist=We.aspect<1?14.5:12.5,Yt.ex=0,Yt.r=null,zn=null,js=null,Ki=-1,Lh=null,ge&&(ge.enter(),Ea()),B.want!=null&&fd(i==="groom"?0:B.want),wa=R0(i),ms=mi.get(Dh("prog"),{}),Ch=mi.get(Dh("sets"),{}),zh(),he("#title h1").textContent=Sa[i][0],he("#title p").textContent=Sa[i][1],he("#go").textContent=Sa[i][2],document.title=Sa[i][0],document.querySelectorAll("[data-m]").forEach(t=>t.setAttribute("aria-pressed",t.dataset.m===i)),Xo=2}}var Gh=i=>{for(let t of["place","set"])he("#"+t).classList.toggle("on",t===i);vn.x=vn.y=0,vn.run=!1,vn.keys={}},sd=!1;async function V_(i){if(Gh(null),!ue||sd||i===De)return;sd=!0;let t=B.playing;he("#go").disabled=!0,he("#go").textContent="\u53BB\u7DCA\u2026",t&&yn("\u53BB\u7DCA"+{home:"\u5C4B\u4F01",groom:"\u526A\u6BDB\u5E97",walk:"\u884C\u8857"}[i]+"\u2026"),await new Promise(e=>setTimeout(e,60)),Qs(!1),wh(!1),document.body.classList.remove("acts"),he("#tasks").classList.remove("open"),gd(i);try{history.replaceState(null,"",De==="home"?location.pathname+location.search:"#"+De)}catch{}he("#go").disabled=!1,t&&kh(),sd=!1}document.querySelectorAll("[data-m]").forEach(i=>i.addEventListener("click",()=>{Ri(),V_(i.dataset.m),i.blur()}));document.querySelectorAll("[data-o]").forEach(i=>i.addEventListener("click",()=>{Gh(i.dataset.o),i.blur()}));document.querySelectorAll(".sheet").forEach(i=>i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-x]"))&&Gh(null)}));addEventListener("keydown",i=>{i.code==="Escape"&&Gh(null)});document.querySelectorAll("[data-d]").forEach(i=>{i.setAttribute("aria-pressed",i.dataset.d===rd),i.addEventListener("click",()=>{if(i.dataset.d===rd)return;mi.set("model",i.dataset.d),he("#go").disabled=!0,he("#go").textContent="\u63DB\u7DCA\u72D7\u4ED4\u2026";let t=new URL(location.href);t.searchParams.delete("dog"),history.replaceState(null,"",t),setTimeout(()=>location.reload(),60)})});function W_(){gs&&(gs.group.visible=!1);let i=new kn(17,4.2/5.2,.1,100),t=ue.furMat.uniforms;[[1,"sit",.35,.3],[3,"sit",.1,-.2],[2,"lie",.7,.1]].forEach(([e,n,s,r],a)=>{ue.outfit(e),ue.snap({...nn[n],jaw:.62,tongue:.62,headRoll:r*.6}),ue.root.position.set(-14,.16,-12),ue.root.rotation.y=s,ue.solve(1,.016,{x:0,y:0}),Jn.target.position.set(-14,1,-12),Jn.position.copy(Jn.target.position).addScaledVector(Bh,34),Jn.target.updateMatrixWorld(),i.position.set(-13.2,4.3,5.5),i.lookAt(-14,n==="lie"?1.6:2.6,-12);let o=new ei(420,520,{samples:4,type:fi});t.uPx.value=2*Math.tan(8.5*Math.PI/180)/520,Dn.setRenderTarget(o),Dn.render(Hn,i),Dn.setRenderTarget(null),Pt.frames[a].material.map=o.texture,Pt.frames[a].material.needsUpdate=!0}),gs&&(gs.group.visible=!!ge)}var T0=()=>new Promise(i=>setTimeout(i,0));(async()=>{await T0();let i=+(va.get("n")||Ii.n[Ji?0:1]);H0=Math.pow(i/Oh.std.n[Ji?0:1],-.55),ue=await Nf({count:i,seg:Ii.seg[Ji?0:1],progress:async t=>{he("#bar i").style.width=t*100+"%",await T0()}}),Hn.add(ue.group),ue.furMat.uniforms.uSun.value.copy(Bh),B_(),B.want=va.has("outfit")?+va.get("outfit"):mi.get("outfit",3),gd(location.hash.slice(1)||"home"),qo(.016),Dn.render(Hn,We),he("#bar").hidden=!0,he("#go").disabled=!1,he("#go").textContent=Sa[De][2],window.__g={get boy(){return ge},setBoy:Fh,get W(){return Pt},get mode(){return De},setMode:gd,setTool:Sd,GA:Ko,st:B,view:Yt,pos:oe,D:ue,act:ln,near:Hh,wear:_d,input:vn,R:Dn,step:qo,start:kh,get prog(){return ms},cam:We,scene:Hn,get q(){return Pr},get dpr(){return Ir},sim(t){pd=!0;for(let e=0;e<t*60;e++)qo(1/60);Dn.render(Hn,We),Dn.getContext().finish()},live(){pd=!1}},window.ready=1,requestAnimationFrame(k0),Ea(),(va.has("boy")?+va.get("boy"):mi.get("boy",!1))&&Fh(!0)})().catch(i=>{he("#go").textContent="\u8F09\u5165\u5514\u5230\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406",console.error(i)})});export default X_();
