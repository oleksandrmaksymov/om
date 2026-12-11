(()=>{var Tr=Object.create;var un=Object.defineProperty;var wr=Object.getOwnPropertyDescriptor;var Sr=Object.getOwnPropertyNames;var Ar=Object.getPrototypeOf,Cr=Object.prototype.hasOwnProperty;var Mr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Rr=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Sr(t))!Cr.call(n,o)&&o!==r&&un(n,o,{get:()=>t[o],enumerable:!(e=wr(t,o))||e.enumerable});return n};var Fr=(n,t,r)=>(r=n!=null?Tr(Ar(n)):{},Rr(t||!n||!n.__esModule?un(r,"default",{value:n,enumerable:!0}):r,n));var pr=Mr((nn,rn)=>{(function(n,t){typeof nn=="object"&&typeof rn!="undefined"?rn.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(nn,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var a=o===void 0?{}:o,i=a.root,s=i===void 0?document.body:i,p=a.timeout,u=p===void 0?2e3:p,v=a.limit,m=v===void 0?0:v;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=u,this.limit=m},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(a){if(a.isIntersecting){var i=a.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(i));e.toPrefetch.has(s)&&(e.observer.unobserve(i),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(p){e.logger.error(p)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(a){var i=a,s=e.barba.dom.getHref(i);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(i,{},s)||(e.observer.observe(a),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var It=[],Ht=!1;function _t(){return Ht}function ie(n){typeof n=="function"&&It.push(n)}function Vt(){let n=It,t=ScrollTrigger.getAll();return It=[],Ht=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ht=!1}}var zr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",zr);var ze="parallax",xt=.8;var Lr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",vn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,Ot=function(){return!1};function dn(){Xe&&gsap.timeline().to(Xe,{clipPath:vn,duration:.9,ease:ze,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:ze},0).set(Xe,{clearProps:"filter"})}function fn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?Lr:vn,duration:.9,ease:ze,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),Ot=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function pn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function mn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function gn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let a=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!a)return;let i=()=>{window.location.href="mailto:"+a};if(!navigator.clipboard||!navigator.clipboard.writeText){i();return}navigator.clipboard.writeText(a).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},i)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,a=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=a+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,a=new IntersectionObserver(i=>{e||!i.some(s=>s.isIntersecting)||(e=!0,a.disconnect(),o=t())},{rootMargin:r});return a.observe(n),()=>{a.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,hn=new WeakMap,Bt=new Map;function xn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var a=0;a<t.shapes.length;a++){var i=t.shapes[a];i.t==="path"?n.fill(new Path2D(i.d)):i.t==="rect"?n.fillRect(i.x,i.y,i.w,i.h):(n.beginPath(),n.arc(i.cx,i.cy,i.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,p=new Uint32Array(e*e),u=0,v=0;v<e*e;v++)s[v*4+3]>30&&(p[u++]=v);if(!u)return new Float32Array(0);for(var m=new Float32Array(r*4),l=0;l<r;l++){var x=p[Math.floor(Math.random()*u)],E=x%e,T=(x-E)/e,y=s[x*4+3]/255,h=l*4;m[h]=(E-e/2)*1.2+(Math.random()-.5)*1.65,m[h+1]=-(T-e/2)*1.2+(Math.random()-.5)*1.65,m[h+2]=(Math.random()-.5)*37*y,m[h+3]=y}return m}function bn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),a=0;a<r;a++){var i=a*4;e[i]=n[i],e[i+1]=n[i+1]+40,e[i+2]=n[i+2],o[i]=n[i],o[i+1]=n[i+1],o[i+2]=n[i+2],o[i+3]=a*.01%t}return{init:e,tgt:o}}function qt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),a=new Float32Array(e*4),i=new Float32Array(t*2),s=0;s<e;s++){var p=s*1.37,u=s*4;o[u]=p%r,o[u+1]=p*.7%r,o[u+2]=p*2.3%r,o[u+3]=p*1.5%r,a[u]=p*1.1%r,a[u+1]=(s*2654435761&65535)/65535,a[u+2]=(s*48271&65535)/65535,a[u+3]=(s*16807&65535)/65535,s<t&&(i[s*2]=(s%n+.5)/n,i[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:a,ref:i}}var Dr="var R="+xn+",P="+bn+",S="+qt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Ve=null,ft=new Map,kr=1;function Pn(n){if(Ve===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Ve=new Worker(URL.createObjectURL(new Blob([Dr],{type:"text/javascript"}))),Ve.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Ve.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Ve=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){Ve=!1}return Ve?new Promise(function(t,r){var e=kr++;ft.set(e,{resolve:t,reject:r}),n.id=e,Ve.postMessage(n)}):Promise.reject(new Error("no worker"))}function Ur(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),a=r.getAttribute("viewBox");if(a){var i=a.split(/[\s,]+/);e=+i[2],o=+i[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(p){var u=function(m){return+p.getAttribute(m)||0};if(p.tagName==="path"){var v=p.getAttribute("d");v&&s.push({t:"path",d:v})}else p.tagName==="rect"?s.push({t:"rect",x:u("x"),y:u("y"),w:u("width"),h:u("height")}):p.tagName==="circle"&&s.push({t:"circle",cx:u("cx"),cy:u("cy"),r:u("r")})}),{w:e,h:o,shapes:s}}function Ir(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,xn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Ur(n)}catch(i){console.error(i)}if(!o)return Promise.resolve(new Float32Array(0));var a=Pn({geo:o,count:t}).then(function(i){return i.pts.length&&hn.set(i.pts,{init:i.init,tgt:i.tgt}),i.pts},function(){return Ir(o,t)}).then(function(i){return!i.length&&je.get(r)===a&&je.delete(r),i});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,a),a}function yn(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Bt.get(r);return e||(e={data:null},e.promise=Pn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return qt(t,n)}).then(function(o){return e.data=o,o}),Bt.set(r,e)),e.promise}function Hr(n,t){var r=Bt.get(n+"|"+t);return r&&r.data?r.data:qt(n,t)}function _r(n){return hn.get(n)||bn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var a=e.pop();a.renderer.getContext().isContextLost()?En(a):o=a}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(2),i.setSize(t,r,!1),i.setClearColor(0,1),i.toneMapping=THREE.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){En(t);return}r.setSize(1,1,!1),e.push(t)}function En(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Vr=.03,Or=.95,Br=.005,qr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Gr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Wr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Nr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Xr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Yr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function lt(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,a=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[a(),a()],s=[a(),a()],p=0,u=Hr(e,t),v=u.p1,m=u.p2,l=u.ref,x=Et(v,e),E=Et(m,e),T=new Float32Array(o*4),y=Et(T,e),h=new Float32Array(o*4),b=Et(h,e),k=new THREE.Scene,$=new THREE.Camera,w=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);w.frustumCulled=!1,k.add(w);var q=function(B,Y){return new THREE.ShaderMaterial({vertexShader:qr,fragmentShader:B,uniforms:Y,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},_=q(Gr,{tPos:{value:null},tVel:{value:null},tTgt:{value:y},tP1:{value:x},tP2:{value:E},time:{value:0},gravity:{value:Vr},wind:{value:Br},friction:{value:Or},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),G=q(Wr,{tPos:{value:null},tVel:{value:null}}),M=q(Nr,{tSrc:{value:null}}),V=new THREE.ShaderMaterial({vertexShader:Xr,fragmentShader:Yr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:y},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(B,Y){w.material=B,r.setRenderTarget(Y),r.render(k,$)}function O(){V.uniforms.tPos.value=i[p].texture,V.uniforms.tVel.value=s[p].texture}var I={material:V,refAttribute:function(){return new THREE.BufferAttribute(l,2)},setPoints:function(B,Y){var X=_r(B);h.fill(0),T.fill(0),h.set(X.init.subarray(0,Y*4)),T.set(X.tgt.subarray(0,Y*4)),b.needsUpdate=!0,y.needsUpdate=!0;var A=r.getRenderTarget();p=0,M.uniforms.tSrc.value=b,j(M,i[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(A),O()},step:function(B,Y){var X=r.getRenderTarget(),A=_.uniforms;A.time.value=B,Y?(A.mouseOn.value=1,A.radius.value=Y.radius,A.mousePos.value.copy(Y.pos),A.mouseVel.value.set(Y.vel.x,Y.vel.y),A.mouseVelLen.value=Y.vel.length()):A.mouseOn.value=0;var g=1-p;A.tPos.value=i[p].texture,A.tVel.value=s[p].texture,j(_,s[g]),G.uniforms.tPos.value=i[p].texture,G.uniforms.tVel.value=s[g].texture,j(G,i[g]),p=g,r.setRenderTarget(X),V.uniforms.uTime.value=B,O()},upload:function(){[x,E,y,b].forEach(function(B){r.initTexture(B)})},compile:function(B){var Y=w.material;w.material=[M,_,G][B],r.compile(k,$),w.material=Y},dispose:function(){i.concat(s).forEach(function(B){B.dispose()}),[x,E,y,b].forEach(function(B){B.dispose()}),[_,G,M,V].forEach(function(B){B.dispose()}),w.geometry.dispose()}};return n.sim=I,I}var Gt={};function Wt(n){return Gt[n]||(Gt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Gt[n]}function Tn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var p=new THREE.PointLight(13931578,2.4,1200);p.position.set(-300,-100,300),r.add(p);var u=new THREE.PointLight(5913114,1.2,900);u.position.set(0,200,-300),r.add(u);var v=new THREE.PointLight(16750916,1.3,600);v.position.set(0,-250,200),r.add(v);var m=0,l=0,x=0,E=0,T=!1,y=0,h=0,b=Math.PI*2/6,k=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,w=120,q=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3(9999,9999,0),G=new THREE.Vector3,M=!1,V=0,j=0,O=8e4,I=.03,B=.95,Y=.005,X=O,A=null,g,c,L,C,ee,te,F=0,U=!1,R=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var S=new THREE.BufferGeometry;g=new Float32Array(X*3),c=new Float32Array(X*3),L=new Float32Array(X*3),C=new Float32Array(X*3),ee=new Float32Array(X),te=new Float32Array(X),S.setAttribute("position",new THREE.BufferAttribute(g,3)),S.setAttribute("color",new THREE.BufferAttribute(C,3)),S.setAttribute("size",new THREE.BufferAttribute(ee,1)),S.setAttribute("alpha",new THREE.BufferAttribute(te,1)),S.setAttribute("velocity",new THREE.BufferAttribute(c,3));var H=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,f=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;i=lt(o,X),i&&S.setAttribute("ref",i.refAttribute());var ne=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:H,fragmentShader:f,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));A=new THREE.Points(S,ne),i&&(A.frustumCulled=!1),r.add(A)}function se(S,H){return Ke(S,H)}function N(S){F=S.length/4;for(var H=0;H<F;H++){var f=H*3,ne=H*4,re=S[ne],be=S[ne+1],P=S[ne+2],D=S[ne+3];g[f]=re,g[f+1]=be+40,g[f+2]=P,c[f]=c[f+1]=c[f+2]=0,L[f]=re,L[f+1]=be,L[f+2]=P;var d=J[Math.floor(Math.random()*J.length)],W=.7+Math.random()*.4;C[f]=d.r*W,C[f+1]=d.g*W,C[f+2]=d.b*W,ee[H]=1.8+Math.random()*3.8,te[H]=.3+(D||.7)*.75}i&&i.setPoints(S,F),A.geometry.setDrawRange(0,F),["position","color","size","alpha"].forEach(function(oe){A.geometry.attributes[oe].needsUpdate=!0}),U=!0}function Pe(S){return se(S,Math.min(X,O)).then(function(H){H.length&&A&&N(H)})}function fe(S){if(!(!U||!F)){if(R+=S,i){i.step(R,M?{pos:q,vel:G,radius:w}:null);return}for(var H=0;H<F;H++){var f=H*3,ne=H*1.37;if(c[f]+=Math.sin(R*.4+ne)*.008+Math.sin(R*1.1+ne*2.3)*.003,c[f+1]+=Math.cos(R*.35+ne*.7)*.008+Math.sin(R*.9+ne*1.5)*.004,c[f+2]+=Math.sin(R*.25+ne*1.1)*.004,c[f+1]-=I*.06,c[f]+=Math.sin(R*.25+g[f+1]*.008)*Y*.6,c[f+2]+=Math.cos(R*.3+g[f]*.008)*Y*.3,M){var re=g[f]-q.x,be=g[f+1]-q.y,P=g[f+2]-q.z,D=re*re+be*be+P*P,d=w*w;if(D<d&&D>.25){var W=Math.sqrt(D),oe=W/w,ae=(H*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),Se=1+Math.min(G.length()*.12,1),de=me*Ee*1.2*Se,Ie=1/W;c[f]+=re*Ie*de,c[f+1]+=be*Ie*de,c[f+2]+=P*Ie*de*.2;var Ae=.02+ae*.06;c[f]+=G.x*me*Ae,c[f+1]+=G.y*me*Ae;var ht=me*.15;c[f]+=(ae-.5)*ht,c[f+1]+=((H*48271&65535)/65535-.5)*ht}}var nt=L[f],Rt=L[f+1]+40,ct=L[f+2],We=nt-g[f],rt=Rt-g[f+1],ot=ct-g[f+2],Ft=Math.sqrt(We*We+rt*rt+ot*ot),zt=(H*48271&65535)/65535,Lt=.003+zt*.003,ut=1+Math.min(Ft*.002,.5),Ne=Lt*ut;c[f]+=We*Ne,c[f+1]+=rt*Ne,c[f+2]+=ot*Ne;var vt=(H*16807&65535)/65535,dt=B*(.92+vt*.06);c[f]*=dt,c[f+1]*=dt,c[f+2]*=dt,g[f]+=c[f],g[f+1]+=c[f+1],g[f+2]+=c[f+2];var Dt=Math.sqrt(Math.pow(g[f]-L[f],2)+Math.pow(g[f+1]-L[f+1],2)+Math.pow(g[f+2]-L[f+2],2));te[H]=.15+.55*(1-Math.min(Dt*.005,1))+Math.sin(R*1.5+H*.01)*.05}A.geometry.attributes.position.needsUpdate=!0,A.geometry.attributes.alpha.needsUpdate=!0,A.geometry.attributes.velocity.needsUpdate=!0}}var Me=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Oe=new THREE.Vector3;function K(S,H){var f=a.domElement.getBoundingClientRect();if(!(f.width===0||f.height===0)&&(k.set((S-f.left)/f.width*2-1,-((H-f.top)/f.height)*2+1),$.setFromCamera(k,e),$.ray.intersectPlane(Qe,Oe))){_.copy(q),A&&q.copy(Oe).applyMatrix4(Me.copy(A.matrixWorld).invert()),G.subVectors(q,_);var ne=G.length();ne>15&&G.multiplyScalar(15/ne)}}function Z(S,H){var f=n.getBoundingClientRect();return S>=f.left&&S<=f.right&&H>=f.top&&H<=f.bottom}var z=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),we=!1;if(!t){var Re=function(S){V=S.clientX,j=S.clientY;var H=Z(S.clientX,S.clientY);if(H){M=!0,K(S.clientX,S.clientY);var f=n.getBoundingClientRect(),ne=Math.round(S.clientX-f.left),re=Math.round(S.clientY-f.top);z&&(z.textContent="X: "+ne+"PX    Y: "+re+"PX")}else M=!1,q.set(9999,9999,0);T&&(m+=(S.clientX-y)*.005,x+=(S.clientY-h)*.005,x=Math.max(-Math.PI/2,Math.min(Math.PI/2,x)),y=S.clientX,h=S.clientY)},ye=function(S){Z(S.clientX,S.clientY)&&(T=!0,y=S.clientX,h=S.clientY)},pe=function(){T=!1,m=0,x=0,l=l%(Math.PI*2),l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2)};window.addEventListener("mousemove",Re),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var S=4e3,H=new THREE.BufferGeometry,f=new Float32Array(S*3),ne=new Float32Array(S*3),re=0;re<S;re++){f[re*3]=(Math.random()-.5)*2200,f[re*3+1]=(Math.random()-.5)*1800,f[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],P=.2+Math.random()*.3;ne[re*3]=be.r*P,ne[re*3+1]=be.g*P,ne[re*3+2]=be.b*P}H.setAttribute("position",new THREE.BufferAttribute(f,3)),H.setAttribute("color",new THREE.BufferAttribute(ne,3));var D=document.createElement("canvas");D.width=D.height=32;var d=D.getContext("2d"),W=d.createRadialGradient(16,16,0,16,16,16);W.addColorStop(0,"rgba(255,255,255,1)"),W.addColorStop(.3,"rgba(255,255,255,0.6)"),W.addColorStop(.7,"rgba(255,255,255,0.15)"),W.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=W,d.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(D),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(H,oe);return ae.userData={positions:f,count:S},r.add(ae),ae}var le=null,De='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(S){qe=S[0].isIntersecting,S[0].isIntersecting&&!we&&!t&&(we=!0,z&&(z.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,ke=0;function ce(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var S=yt();S.known&&(V=S.x,j=S.y);var H=Z(V,j);H?(M=!0,K(V,j)):(M=!1,q.set(9999,9999,0))}}window.addEventListener("scroll",ce,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){ke++;var S=Math.min(Be.getDelta(),.05),H=Be.elapsedTime;if(t)l+=b*S;else{var f=m-l;f=f%(Math.PI*2),f>Math.PI&&(f-=Math.PI*2),f<-Math.PI&&(f+=Math.PI*2),l+=f*.12,E+=(x-E)*.12}if(A&&(A.rotation.x=E,A.rotation.y=l,A.position.y=-15),le){for(var ne=le.userData.positions,re=0;re<le.userData.count;re++)ne[re*3+1]+=Math.sin(H*.2+re)*.05,ne[re*3]+=Math.cos(H*.15+re*.5)*.03;le.geometry.attributes.position.needsUpdate=!0,le.rotation.y+=1e-4,le.position.x=-l*35*.35,le.position.y=E*28*.35}s.position.x=300+Math.sin(H*.3)*100,s.position.y=350+Math.cos(H*.2)*80,p.intensity=2+Math.sin(H*.5)*.4,v.intensity=.8+Math.sin(H*.4+1)*.3,!(t&&he&&ke%4!==0)&&(fe(S),a.render(r,e))}}var Fe=!1;function Ue(){return new Promise(function(S){requestAnimationFrame(function(){setTimeout(S,0)})})}return(async function(){if(await Promise.all([yn(X),Ke(De,Math.min(X,O))]),await Ue(),!Fe&&(Q(),await Ue(),!Fe&&(i&&i.upload(),await Ue(),!Fe))){for(var H=0;H<3;H++)if(i&&i.compile(H),await Ue(),Fe)return;le=t?null:ge(),await Pe(De),await Ue(),!Fe&&(a.compile(r,e),await Ue(),!Fe&&gt())}})(),function(){Fe=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Re),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",ce),clearTimeout(Ge),et.disconnect(),r.traverse(function(S){S.geometry&&S.geometry.dispose()}),st("case",o),A=null}}function wn(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,a=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var i=new THREE.PointLight(16107370,3,1400);i.position.set(300,350,400),t.add(i);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var p=new THREE.PointLight(5913114,1.2,900);p.position.set(0,200,-300),t.add(p);var u=new THREE.PointLight(16750916,1.3,600);u.position.set(0,-250,200),t.add(u);var v=0,m=Math.PI*2/6,l=8e4,x=.03,E=.95,T=.005,y=12e4,h=null,b,k,$,w,q,_,G=0,M=!1,V=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function O(){var K=new THREE.BufferGeometry;b=new Float32Array(y*3),k=new Float32Array(y*3),$=new Float32Array(y*3),w=new Float32Array(y*3),q=new Float32Array(y),_=new Float32Array(y),K.setAttribute("position",new THREE.BufferAttribute(b,3)),K.setAttribute("color",new THREE.BufferAttribute(w,3)),K.setAttribute("size",new THREE.BufferAttribute(q,1)),K.setAttribute("alpha",new THREE.BufferAttribute(_,1)),K.setAttribute("velocity",new THREE.BufferAttribute(k,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,z=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;a=lt(e,y),a&&K.setAttribute("ref",a.refAttribute());var ue=a?a.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:z,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));h=new THREE.Points(K,ue),a&&(h.frustumCulled=!1),t.add(h)}function I(K,Z){return Ke(K,Z)}function B(K){G=K.length/4;for(var Z=0;Z<G;Z++){var z=Z*3,ue=Z*4,we=K[ue],Re=K[ue+1],ye=K[ue+2],pe=K[ue+3];b[z]=we,b[z+1]=Re+40,b[z+2]=ye,k[z]=k[z+1]=k[z+2]=0,$[z]=we,$[z+1]=Re,$[z+2]=ye;var ge=j[Math.floor(Math.random()*j.length)],le=.7+Math.random()*.4;w[z]=ge.r*le,w[z+1]=ge.g*le,w[z+2]=ge.b*le,q[Z]=1.8+Math.random()*3.8,_[Z]=.3+(pe||.7)*.75}a&&a.setPoints(K,G),h.geometry.setDrawRange(0,G),["position","color","size","alpha"].forEach(function(De){h.geometry.attributes[De].needsUpdate=!0}),M=!0}function Y(K){return I(K,Math.min(y,l)).then(function(Z){Z.length&&h&&B(Z)})}function X(K){if(!(!M||!G)){if(V+=K,a){a.step(V,null);return}for(var Z=0;Z<G;Z++){var z=Z*3,ue=Z*1.37;k[z]+=Math.sin(V*.4+ue)*.008+Math.sin(V*1.1+ue*2.3)*.003,k[z+1]+=Math.cos(V*.35+ue*.7)*.008+Math.sin(V*.9+ue*1.5)*.004,k[z+2]+=Math.sin(V*.25+ue*1.1)*.004,k[z+1]-=x*.06,k[z]+=Math.sin(V*.25+b[z+1]*.008)*T*.6,k[z+2]+=Math.cos(V*.3+b[z]*.008)*T*.3;var we=$[z],Re=$[z+1]+40,ye=$[z+2],pe=we-b[z],ge=Re-b[z+1],le=ye-b[z+2],De=Math.sqrt(pe*pe+ge*ge+le*le),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(De*.002,.5),he=qe*et;k[z]+=pe*he,k[z+1]+=ge*he,k[z+2]+=le*he;var Ge=(Z*16807&65535)/65535,ke=E*(.92+Ge*.06);k[z]*=ke,k[z+1]*=ke,k[z+2]*=ke,b[z]+=k[z],b[z+1]+=k[z+1],b[z+2]+=k[z+2];var ce=Math.sqrt(Math.pow(b[z]-$[z],2)+Math.pow(b[z+1]-$[z+1],2)+Math.pow(b[z+2]-$[z+2],2));_[Z]=.15+.55*(1-Math.min(ce*.005,1))+Math.sin(V*1.5+Z*.01)*.05}h.geometry.attributes.position.needsUpdate=!0,h.geometry.attributes.alpha.needsUpdate=!0,h.geometry.attributes.velocity.needsUpdate=!0}}O();for(var A=4e3,g=new THREE.BufferGeometry,c=new Float32Array(A*3),L=new Float32Array(A*3),C=0;C<A;C++){c[C*3]=(Math.random()-.5)*2200,c[C*3+1]=(Math.random()-.5)*1800,c[C*3+2]=-200-Math.random()*1800;var ee=j[Math.floor(Math.random()*j.length)],te=.2+Math.random()*.3;L[C*3]=ee.r*te,L[C*3+1]=ee.g*te,L[C*3+2]=ee.b*te}g.setAttribute("position",new THREE.BufferAttribute(c,3)),g.setAttribute("color",new THREE.BufferAttribute(L,3));var F=document.createElement("canvas");F.width=F.height=32;var U=F.getContext("2d"),R=U.createRadialGradient(16,16,0,16,16,16);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.3,"rgba(255,255,255,0.6)"),R.addColorStop(.7,"rgba(255,255,255,0.15)"),R.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=R,U.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(F),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(g,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Y(se);var N=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Me=n.querySelectorAll("#logo-coords, #logo-drag-label");Me.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Oe(){if(Qe=requestAnimationFrame(Oe),!!Pe){var K=Math.min(N.getDelta(),.05),Z=N.elapsedTime;v+=m*K,h&&(h.rotation.y=v,h.position.y=5,h.scale.setScalar(.85));for(var z=0;z<A;z++)c[z*3+1]+=Math.sin(Z*.2+z)*.05,c[z*3]+=Math.cos(Z*.15+z*.5)*.03;g.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-v*35*.35,i.position.x=300+Math.sin(Z*.3)*100,i.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,u.intensity=.8+Math.sin(Z*.4+1)*.3,X(K),o.render(t,r)}}return Oe(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),h=null}}var Sn="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function An(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,a=null;return Wt(Sn).then(function(){o||(a=r?$r(t):Tn(t))}),function(){o=!0,a&&a()}}return r?e():at(t,e)}function Cn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Wt(Sn).then(function(){r||(e=wn(t))}),function(){r=!0,e&&e()}})}function $r(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var p=new THREE.PointLight(13931578,2.4,1200);p.position.set(-300,-100,300),r.add(p);var u=new THREE.PointLight(5913114,1.2,900);u.position.set(0,200,-300),r.add(u);var v=new THREE.PointLight(16750916,1.3,600);v.position.set(0,-250,200),r.add(v);var m=0,l=0,x=0,E=0,T=!1,y=0,h=0,b=Math.PI*2/6,k=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,w=120,q=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3(9999,9999,0),G=new THREE.Vector3,M=!1,V=0,j=0,O=8e4,I=.03,B=.95,Y=.005,X=12e4,A=null,g,c,L,C,ee,te,F=0,U=!1,R=!1,J=0,Q=0,se=null,N=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var P=new THREE.BufferGeometry;g=new Float32Array(X*3),c=new Float32Array(X*3),L=new Float32Array(X*3),C=new Float32Array(X*3),ee=new Float32Array(X),te=new Float32Array(X),P.setAttribute("position",new THREE.BufferAttribute(g,3)),P.setAttribute("color",new THREE.BufferAttribute(C,3)),P.setAttribute("size",new THREE.BufferAttribute(ee,1)),P.setAttribute("alpha",new THREE.BufferAttribute(te,1)),P.setAttribute("velocity",new THREE.BufferAttribute(c,3));var D=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,d=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;i=lt(o,X),i&&P.setAttribute("ref",i.refAttribute());var W=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:D,fragmentShader:d,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));A=new THREE.Points(P,W),i&&(A.frustumCulled=!1),r.add(A)}function fe(P,D){return Ke(P,D)}function Me(P){F=P.length/4;for(var D=0;D<F;D++){var d=D*3,W=D*4,oe=P[W],ae=P[W+1],Ee=P[W+2],me=P[W+3];g[d]=oe,g[d+1]=ae+40,g[d+2]=Ee,c[d]=c[d+1]=c[d+2]=0,L[d]=oe,L[d+1]=ae,L[d+2]=Ee;var Se=N[Math.floor(Math.random()*N.length)],de=.7+Math.random()*.4;C[d]=Se.r*de,C[d+1]=Se.g*de,C[d+2]=Se.b*de,ee[D]=1.8+Math.random()*3.8,te[D]=.3+(me||.7)*.75}i&&i.setPoints(P,F),A.geometry.setDrawRange(0,F),["position","color","size","alpha"].forEach(function(Ie){A.geometry.attributes[Ie].needsUpdate=!0}),U=!0,R=!1,J=1}function Qe(P){return fe(P,Math.min(X,O)).then(function(D){D.length&&A&&Me(D)})}function Oe(P){if(!(!U||!F)){if(Q+=P,i){i.step(Q,M&&ce==="interactive"?{pos:q,vel:G,radius:w}:null);return}for(var D=0;D<F;D++){var d=D*3,W=D*1.37;if(c[d]+=Math.sin(Q*.4+W)*.008+Math.sin(Q*1.1+W*2.3)*.003,c[d+1]+=Math.cos(Q*.35+W*.7)*.008+Math.sin(Q*.9+W*1.5)*.004,c[d+2]+=Math.sin(Q*.25+W*1.1)*.004,c[d+1]-=I*.06,c[d]+=Math.sin(Q*.25+g[d+1]*.008)*Y*.6,c[d+2]+=Math.cos(Q*.3+g[d]*.008)*Y*.3,M&&ce==="interactive"){var oe=g[d]-q.x,ae=g[d+1]-q.y,Ee=g[d+2]-q.z,me=oe*oe+ae*ae+Ee*Ee,Se=w*w;if(me<Se&&me>.25){var de=Math.sqrt(me),Ie=de/w,Ae=(D*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-Ie,1.5+Ae),Rt=1+Math.min(G.length()*.12,1),ct=nt*ht*1.2*Rt,We=1/de;c[d]+=oe*We*ct,c[d+1]+=ae*We*ct,c[d+2]+=Ee*We*ct*.2;var rt=.02+Ae*.06;c[d]+=G.x*nt*rt,c[d+1]+=G.y*nt*rt;var ot=nt*.15;c[d]+=(Ae-.5)*ot,c[d+1]+=((D*48271&65535)/65535-.5)*ot}}var Ft=L[d],zt=L[d+1]+40,Lt=L[d+2],ut=Ft-g[d],Ne=zt-g[d+1],vt=Lt-g[d+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),Dt=(D*48271&65535)/65535,br=.003+Dt*.003,Pr=1+Math.min(dt*.002,.5),kt=br*Pr;c[d]+=ut*kt,c[d+1]+=Ne*kt,c[d+2]+=vt*kt;var yr=(D*16807&65535)/65535,Ut=B*(.92+yr*.06);c[d]*=Ut,c[d+1]*=Ut,c[d+2]*=Ut,g[d]+=c[d],g[d+1]+=c[d+1],g[d+2]+=c[d+2];var Er=Math.sqrt(Math.pow(g[d]-L[d],2)+Math.pow(g[d+1]-L[d+1],2)+Math.pow(g[d+2]-L[d+2],2));te[D]=.15+.55*(1-Math.min(Er*.005,1))+Math.sin(Q*1.5+D*.01)*.05}A.geometry.attributes.position.needsUpdate=!0,A.geometry.attributes.alpha.needsUpdate=!0,A.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),z=new THREE.Vector3;function ue(P,D){var d=a.domElement.getBoundingClientRect();if(!(d.width===0||d.height===0)&&(k.set((P-d.left)/d.width*2-1,-((D-d.top)/d.height)*2+1),$.setFromCamera(k,e),$.ray.intersectPlane(Z,z))){_.copy(q),A&&q.copy(z).applyMatrix4(K.copy(A.matrixWorld).invert()),G.subVectors(q,_);var W=G.length();W>15&&G.multiplyScalar(15/W)}}var we=null;function Re(){return we||(we=n.closest('[data-flip-element="target"]')||n),we}function ye(P,D){var d=Re().getBoundingClientRect();return P>=d.left&&P<=d.right&&D>=d.top&&D<=d.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),le=!1;function De(P){if(V=P.clientX,j=P.clientY,t||ce!=="interactive"){M=!1,q.set(9999,9999,0);return}var D=ye(P.clientX,P.clientY);if(D){M=!0,ue(P.clientX,P.clientY);var d=Re().getBoundingClientRect(),W=Math.round(P.clientX-d.left),oe=Math.round(P.clientY-d.top);pe&&(pe.textContent="X: "+W+"PX    Y: "+oe+"PX")}else M=!1,q.set(9999,9999,0);T&&(m+=(P.clientX-y)*.005,x+=(P.clientY-h)*.005,x=Math.max(-Math.PI/2,Math.min(Math.PI/2,x)),y=P.clientX,h=P.clientY)}function Be(P){t||ce!=="interactive"||ye(P.clientX,P.clientY)&&(T=!0,y=P.clientX,h=P.clientY)}function qe(){t||(T=!1,m=0,x=0,l=l%(Math.PI*2),l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2))}window.addEventListener("mousemove",De),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var P=4e3,D=new THREE.BufferGeometry,d=new Float32Array(P*3),W=new Float32Array(P*3),oe=0;oe<P;oe++){d[oe*3]=(Math.random()-.5)*2200,d[oe*3+1]=(Math.random()-.5)*1800,d[oe*3+2]=-200-Math.random()*1800;var ae=N[Math.floor(Math.random()*N.length)],Ee=.2+Math.random()*.3;W[oe*3]=ae.r*Ee,W[oe*3+1]=ae.g*Ee,W[oe*3+2]=ae.b*Ee}D.setAttribute("position",new THREE.BufferAttribute(d,3)),D.setAttribute("color",new THREE.BufferAttribute(W,3));var me=document.createElement("canvas");me.width=me.height=32;var Se=me.getContext("2d"),de=Se.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),Se.fillStyle=de,Se.fillRect(0,0,32,32);var Ie=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(D,Ie);return Ae.userData={positions:d,count:P},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var ke=new THREE.Clock,ce="spin",tt=null;function gt(){if(t){ce="spin";return}if(tt===null){var P=document.querySelector(".scaling-element-video");tt=P&&getComputedStyle(P).display!=="none"}if(!tt){ce="spin";return}var D=window._flipProgress||0;D>.85?ce="interactive":D>.7?ce="transition":ce="spin"}var Fe="spin",Ue=!0,S=new IntersectionObserver(function(P){Ue=P[0].isIntersecting},{threshold:0});S.observe(n);var H=!1,f=null,ne=0;function re(){H=!0,clearTimeout(f),f=setTimeout(function(){H=!1},150);var P=yt();P.known&&(V=P.x,j=P.y);var D=ye(V,j);D?(M=!0,ue(V,j)):(M=!1,q.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ue){ne++;var P=Math.min(ke.getDelta(),.05),D=ke.elapsedTime;gt(),Fe==="interactive"&&ce!=="interactive"&&(M=!1,q.set(9999,9999,0),T=!1);var d=ce==="transition"||ce==="interactive";if(d&&!le?(le=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!d&&le&&(le=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),Fe=ce,M&&!ye(V,j)&&(M=!1,q.set(9999,9999,0)),ce==="spin")l+=b*P,E+=(0-E)*.05;else if(ce==="transition")l=l%(Math.PI*2),l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),l+=(0-l)*.025,E+=(0-E)*.025;else{var W=m-l;W=W%(Math.PI*2),W>Math.PI&&(W-=Math.PI*2),W<-Math.PI&&(W+=Math.PI*2),l+=W*.12,E+=(x-E)*.12}A&&(A.rotation.x=E,A.rotation.y=l,A.scale.setScalar(1),A.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(D*.2+ae)*.05,oe[ae*3]+=Math.cos(D*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-l*35*.35,he.position.y=E*28*.35,s.position.x=300+Math.sin(D*.3)*100,s.position.y=350+Math.cos(D*.2)*80,p.intensity=2+Math.sin(D*.5)*.4,v.intensity=.8+Math.sin(D*.4+1)*.3,!(t&&H&&ne%4!==0)&&(Oe(P),a.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",De),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(f),S.disconnect(),r.traverse(function(P){P.geometry&&P.geometry.dispose()}),st("home",o),A=null}}function Mn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),a=Array.from(t.querySelectorAll("[data-load-text]")),i=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ze},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(i.length&&s.set(i,{autoAlpha:1},0),a.length>=2){let p=new SplitText(a[0],{type:"lines,chars",mask:"lines"}),u=new SplitText(a[1],{type:"lines,chars",mask:"lines"});gsap.set([p.chars,u.chars],{autoAlpha:0,yPercent:125}),gsap.set(a,{autoAlpha:1}),s.to(p.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(p.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(u.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(u.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Nt=.08,jr={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Rn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Fn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function Kr(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function zn(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var a=o.getAttribute("data-marker-direction")||"right",i=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",p=i.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(i).trim()||i,u=Rn[a]||Rn.right,v=jr[o.getAttribute("data-highlight-marker-reveal")]||null;v&&(p=v.bar);var m=o.closest("[data-cursor-label]"),l={timeline:null,scrollTrigger:null,split:null,listeners:[]},x=!1,E=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",autoSplit:!0,onSplit:function(T){l.timeline&&l.timeline.kill(),l.scrollTrigger&&l.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(_){_.remove()}),l.listeners.forEach(function(_){_.el.removeEventListener(_.type,_.fn)}),l.listeners=[],x=!1;var y=T.lines,h=gsap.timeline({paused:!0,onComplete:function(){x=!0}});if(y.forEach(function(_,G){gsap.set(_,{position:"relative",overflow:"hidden"});var M=Kr(p,u.origin);gsap.set(M,{[u.prop]:0}),_.appendChild(M),v&&(gsap.set(_,{zIndex:0,color:v.text}),gsap.set(M,{zIndex:-1})),h.to(M,{[u.prop]:1,duration:xe.duration,ease:xe.ease},G*Nt);var V=function(){x&&(gsap.to(M,{[u.prop]:0,duration:xe.duration,ease:xe.ease}),v&&gsap.to(_,{color:v.hoverText,duration:xe.duration,ease:xe.ease}))},j=function(){x&&(gsap.to(M,{[u.prop]:1,duration:xe.duration,ease:xe.ease}),v&&gsap.to(_,{color:v.text,duration:xe.duration,ease:xe.ease}))};!v&&e&&(_.addEventListener("mouseenter",V),_.addEventListener("mouseleave",j),l.listeners.push({el:_,type:"mouseenter",fn:V},{el:_,type:"mouseleave",fn:j}))}),l.timeline=h,m){h.kill();var b=o.querySelectorAll(".highlight-marker-bar");gsap.set(y,{clipPath:Fn(a,0)});var k=function(_){gsap.to(b,{[u.prop]:_,duration:xe.duration,ease:xe.ease,stagger:Nt,overwrite:!0}),gsap.to(y,{clipPath:Fn(a,_),duration:xe.duration,ease:xe.ease,stagger:Nt,overwrite:!0})},$=function(){k(1)},w=function(){k(0)};m.addEventListener("cursorlabel:enter",$),m.addEventListener("cursorlabel:leave",w),l.listeners.push({el:m,type:"cursorlabel:enter",fn:$},{el:m,type:"cursorlabel:leave",fn:w});return}var q=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){h.play()}});l.scrollTrigger=q}});l.split=E,r.push(l)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(a){a.el.removeEventListener(a.type,a.fn)}),o.split&&o.split.revert()})}}function Ln(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let a=o.querySelectorAll("[data-cursor-marquee-text-target]"),i=n.querySelectorAll("[data-cursor-marquee-text]");if(!i.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),p=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),u=null,v=m=>{s(m.clientX),p(m.clientY)};return window.addEventListener("pointermove",v,{passive:!0}),i.forEach(m=>{m.addEventListener("mouseenter",()=>{u&&clearTimeout(u);let l=m.getAttribute("data-cursor-marquee-text")||"",x=(l.length||1)/e;a.forEach(E=>{E.textContent=l,E.style.animationPlayState="running",E.style.animationDuration=x+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),m.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),u&&clearTimeout(u),u=setTimeout(()=>{a.forEach(l=>{l.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",v),clearTimeout(u),gsap.killTweensOf(o)}}function Dn(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let a=o.play();a&&a.catch&&a.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(a=>{let i=a.target;a.isIntersecting?r(i):i.paused||i.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function kn(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,p){let u=p+1;if(u<t.length){let v=t[u],m=v.getBoundingClientRect(),l=s.getBoundingClientRect(),x=m.top+window.pageYOffset+v.offsetHeight/2,E=l.top+window.pageYOffset+s.offsetHeight/2,T=x-E;e.add(Flip.fit(r,v,{duration:T,ease:"none"}))}})}o();let a,i=function(){clearTimeout(a),!_t()&&(a=setTimeout(function(){_t()||o()},100))};return window.addEventListener("resize",i),function(){clearTimeout(a),window.removeEventListener("resize",i),e&&e.kill(),window._flipProgress=0}}var Zr="150%";function Jr(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let a=document.createElementNS("http://www.w3.org/2000/svg","tspan");a.textContent=o,r.append(a),t.push(a)}}),t}var wt=new WeakMap;function Un(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(a){return Array.from(a.querySelectorAll("textPath")).map(function(i){return i.textContent})}),o=r.map(Jr);return o.forEach(function(a){gsap.set(a,{fillOpacity:0})}),wt.set(n,{wrap:t,lines:r,lineChars:o}),function(){wt.delete(n),r.forEach(function(a,i){a.querySelectorAll("textPath").forEach(function(s,p){s.textContent=e[i][p]})})}}function In(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function Hn(n,t){let r=wt.get(n);return r&&t.contains(r.wrap)?In(r,gsap.timeline()):null}function _n(n){let t=wt.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=In(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+Zr,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var He=170,$t=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Vn="sine.inOut",On={start:"top 25%"},Xt={duration:510,stagger:40},eo=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],St={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},to=100,Yt=1190,Bn="http://www.w3.org/2000/svg",jt=new WeakMap;function qn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=document.createElementNS(Bn,"svg");e.setAttribute("viewBox","0 0 1360 680"),e.setAttribute("aria-hidden","true"),e.setAttribute("preserveAspectRatio","none"),e.style.cssText="display:block;width:100%;height:100%;overflow:visible";let o=document.createElementNS(Bn,"path");o.setAttribute("fill","currentColor"),e.appendChild(o),r.appendChild(e);let a=document.createElement("div");a.style.cssText="position:absolute;inset:0;background:#fff;pointer-events:none;clip-path:circle(0px at 75% 50%)",r.appendChild(a);let i=$t.map(([,l])=>({x:l[0]*He,y:-He,o:l.length===2})),s={v:0},p={v:0};function u(){let l="";for(let E=0;E<i.length;E++){let T=i[E],y=T.o&&s.v>0,h=y?T.y-s.v:Math.max(T.y,0),b=(y?T.y-s.v:T.y)+He;b-h<.01||(l+="M"+T.x.toFixed(2)+" "+h.toFixed(2)+"H"+(T.x+He).toFixed(2)+"V"+b.toFixed(2)+"H"+T.x.toFixed(2)+"Z")}o.setAttribute("d",l);let x=p.v*Math.hypot(r.clientWidth*.75,r.clientHeight*.5)*1.01;a.style.clipPath="circle("+x.toFixed(1)+"px at 75% 50%)"}u();let v=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(l){return SplitText.create(l,{type:"lines",mask:"lines"})}),m=v.flatMap(function(l){return l.lines});return gsap.set(m,{yPercent:110}),jt.set(n,{wrap:t,stage:r,blocks:i,lift:s,white:p,omLines:m,render:u}),function(){jt.delete(n),gsap.killTweensOf(i.concat(s,p,m)),e.remove(),a.remove(),v.forEach(function(l){l.revert()})}}function Gn(n){let t=jt.get(n);if(!t)return function(){};let r=gsap.timeline({paused:!0,onUpdate:t.render}),e=Hn(n,t.wrap),o=0,a=1;function i(){let u=t.stage.getBoundingClientRect();a=u.width/1360;let v=u.height/680;o=parseFloat(On.start.split(" ")[1])/100*window.innerHeight/a,r.clear(),$t.forEach(function([T,y],h){r.fromTo(t.blocks[h],{y:-He},{y:T*He,duration:o+Xt.duration-3*Xt.stagger,ease:Vn,immediateRender:!1},y[0]*Xt.stagger)});let m=gsap.timeline();eo.forEach(function(T,y){$t.forEach(function([h,b],k){if(b.length<y+2||b[y]===b[y+1])return;let[$,w]=T.cols[b[y+1]];(y?m:r).fromTo(t.blocks[k],{x:b[y]*He},{x:b[y+1]*He,duration:w,ease:Vn,immediateRender:!1},(y?0:o)+T.at+$)})});let l=4*He+Math.max(0,window.innerHeight-u.height)/v+20,x=l*v/a;r.fromTo(t.lift,{v:0},{v:l,duration:x,ease:"none",immediateRender:!1},o+Yt),r.add(m,o+Yt+x);let E=o+Yt+x+m.duration();r.fromTo(t.white,{v:0},{v:1,duration:St.duration,ease:St.ease,immediateRender:!1},E),t.omLines.length&&r.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},E+pt.at*St.duration),e&&(e.duration(1.5*window.innerHeight/a),r.add(e,E+pt.at*St.duration+to))}i(),ScrollTrigger.addEventListener("refreshInit",i);let s=ScrollTrigger.create({trigger:t.wrap,start:"top top",end:()=>"+="+(r.duration()-o)*a,pin:!0}),p=ScrollTrigger.create({animation:r,trigger:t.wrap,start:On.start,end:()=>"+="+r.duration()*a,scrub:!0});return function(){ScrollTrigger.removeEventListener("refreshInit",i),p.kill(),s.kill(!0),r.kill()}}var Te=1920,Ce=1080,Kt="#E5E5E5",Zt="#000000",Wn="http://www.w3.org/2000/svg";function Nn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Wn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Ce}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(c,L)=>{let C=document.createElementNS(Wn,c);return C.setAttribute("fill",L),r.appendChild(C),C},o=e("polygon",Kt),a=e("polygon",Zt),i=e("rect",Zt),s=e("rect",Kt),p=e("rect",Kt),u=e("rect",Zt);[i,s,p,u].forEach(c=>c.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let v=(c,L,C,ee,te)=>{c.setAttribute("x",L),c.setAttribute("y",C),c.setAttribute("width",Math.max(0,ee)),c.setAttribute("height",Math.max(0,te))},m={x:Te*(2/3),y:Ce*(1/3)},l=.1,x=.9,E={x:m.x,y:m.y},T={x:m.x,y:m.y},y={x:m.x,y:m.y},h=!1,b=()=>gsap.to(y,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:b}),k=()=>gsap.to(y,{y:gsap.utils.random(Ce*.193,Ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:k});b(),k();function $(){let c=gsap.utils.clamp(Te*l,Te*x,E.x),L=Te-c,C=gsap.utils.clamp(Ce*l,Ce*x,E.y),ee=Ce-C;o.setAttribute("points",`0,${C} ${c},0 ${Te},${C} ${Te},${Ce} 0,${Ce}`),a.setAttribute("points",`${Te},${C} ${c},0 ${c},${C}`),v(i,0,C,c,ee);let te=c*.25,F=ee*(2/3);v(s,c/2-te/2,C+ee-F,te,F),v(p,c,C,L,ee);let U=L*.5,R=ee/3;v(u,c+L/2-U/2,C+ee/2-R/2,U,R)}let w=.1,q=.03;function _(){let L=1-Math.pow(1-(h?w:q),gsap.ticker.deltaRatio(60)),C=h?T:y;E.x+=(C.x-E.x)*L,E.y+=(C.y-E.y)*L,$()}let G=(c,L)=>{let C=t.getBoundingClientRect();!C.width||!C.height||(T.x=gsap.utils.clamp(0,Te,(c-C.left)/C.width*Te),T.y=gsap.utils.clamp(0,Ce,(L-C.top)/C.height*Ce),h=!0)},M=()=>{h=!1},V=(c,L)=>{let C=t.getBoundingClientRect();c>=C.left&&c<=C.right&&L>=C.top&&L<=C.bottom?G(c,L):M()},O=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(V):null,I=c=>{let L=c.touches[0];L&&G(L.clientX,L.clientY)},B={passive:!0};t.addEventListener("touchstart",I,B),t.addEventListener("touchmove",I,B),t.addEventListener("touchend",M,B),t.addEventListener("touchcancel",M,B);let Y=!1,X=()=>{Y||(Y=!0,gsap.ticker.add(_))},A=()=>{Y&&(Y=!1,gsap.ticker.remove(_))},g=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:c=>c.isActive?X():A()});return $(),X(),function(){A(),g.kill(),gsap.killTweensOf(y),O&&O(),t.removeEventListener("touchstart",I,B),t.removeEventListener("touchmove",I,B),t.removeEventListener("touchend",M,B),t.removeEventListener("touchcancel",M,B),r.remove()}}var no="http://www.w3.org/2000/svg";var ro=4.1343749999999995,oo="#AFAFAF",ao="#000000",io=5e3,so=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],lo=0,Xn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},Le=(n,t)=>{let r=document.createElementNS(no,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function Yn(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++lo;e.setAttribute("data-pulse-dots-paused","");let a=Le("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});a.style.setProperty("--pd-step",`${31.5}px`);let i=Le("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});i.append(Le("feGaussianBlur",{in:"SourceGraphic",stdDeviation:ro.toFixed(2)}),Le("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=Le("defs",{});s.appendChild(i);let p=Le("rect",{width:1e3,height:1e3,fill:oo}),u=Le("g",{filter:`url(#${o})`,fill:ao});for(let m=0;m<20;m++)for(let l=0;l<20;l++){if(!Xn(l,m))continue;let x=so.filter(b=>Xn(l+b.dx,m+b.dy)),E=x[Math.floor(Math.random()*x.length)],T=185+l*31.5+27.5625/2,y=185+m*31.5+27.5625/2,h=Le("g",{transform:`rotate(${E.deg} ${T} ${y})`});h.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*io)}ms`),h.append(Le("circle",{class:"pulse-dots__dot is--first",cx:T,cy:y,r:27.5625/2}),Le("circle",{class:"pulse-dots__dot is--last",cx:T,cy:y,r:27.5625/2})),u.appendChild(h)}a.append(s,p,u),e.appendChild(a);let v=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:m=>e.toggleAttribute("data-pulse-dots-paused",!m.isActive)});e.toggleAttribute("data-pulse-dots-paused",!v.isActive),r.push(()=>{v.kill(),e.removeAttribute("data-pulse-dots-paused"),a.remove()})}),()=>r.forEach(e=>e())}var At=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,$n=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,jn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;uniform vec2 uMousePos;const float PI = 3.14159265359;vec2 rotate(vec2 coord, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(
coord.x * c - coord.y * s,
coord.x * s + coord.y * c
);
}out vec4 fragColor;vec3 getBgColor(vec2 uv) {return vec3(0, 0, 0);
}void main() {vec2 uv = vTextureCoord;
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
uv -= pos;
uv /= max(0.5000*2., 1e-5);
uv = rotate(uv, (0.0000 - 0.5) * 2. * PI);
vec4 color = vec4(getBgColor(uv), 1.0) * 1.0000;
fragColor = color;
}`,Kn=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 0.5);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.2600, 0.5000) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 1.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.3799, 0.6600) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 1.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.6200, 0.6600) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 0.5);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.7400, 0.4997) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 0.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.6200, 0.3400) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 0.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.3800, 0.3400) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`],Zn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform vec2 uMousePos;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
float angleX = uMousePos.y * 0.5 - 0.25;
float angleY = (1.-uMousePos.x) * 0.5 - 0.25;mat4 rotateX = mat4(1.0, 0.0, 0.0, 0.0,
0.0, cos(angleX), -sin(angleX), 0.0,
0.0, sin(angleX), cos(angleX), 0.0,
0.0, 0.0, 0.0, 1.0);
mat4 rotateY = mat4(cos(angleY), 0.0, sin(angleY), 0.0,
0.0, 1.0, 0.0, 0.0,
-sin(angleY), 0.0, cos(angleY), 0.0,
0.0, 0.0, 0.0, 1.0);mat4 rotationMatrix = rotateX * rotateY;
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vVertexPosition = (rotationMatrix * vec4(aVertexPosition, 1.0)).xyz;
vTextureCoord = (vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Jn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform sampler2D uTexture;
uniform sampler2D uPingPongTexture;uniform sampler2D uMaskTexture;
uniform int uIsMask;
uniform vec2 uMousePos;
uniform float uParentTrackMouse;vec3 blend (int blendMode, vec3 src, vec3 dst) {if(blendMode == 0) {
return src;
}if(blendMode == 1) {
return src + dst;
}if(blendMode == 2) {
return src - dst;
}if(blendMode == 3) {
return src * dst;
}if(blendMode == 4) {
return 1. - (1. - src) * (1. - dst);
}if(blendMode == 5) {
return vec3((dst.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - dst.x) * (1.0 - src.x)), (dst.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - dst.y) * (1.0 - src.y)), (dst.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - dst.z) * (1.0 - src.z)));
}if(blendMode == 6) {
return min(src, dst);
}if(blendMode == 7) {
return max(src, dst);
}if(blendMode == 8) {
return vec3((src.x == 1.0) ? 1.0 : min(1.0, dst.x / (1.0 - src.x)), (src.y == 1.0) ? 1.0 : min(1.0, dst.y / (1.0 - src.y)), (src.z == 1.0) ? 1.0 : min(1.0, dst.z / (1.0 - src.z)));
}if(blendMode == 9) {
return vec3((src.x == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.x) / src.x)), (src.y == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.y) / src.y)), (src.z == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.z) / src.z)));
}if(blendMode == 10) {
return (src + dst) - 1.0;
}if(blendMode == 11) {
return vec3((src.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - src.x) * (1.0 - dst.x)), (src.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - src.y) * (1.0 - dst.y)), (src.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - src.z) * (1.0 - dst.z)));
}if(blendMode == 12) {
return vec3((src.x <= 0.5) ? (dst.x - (1.0 - 2.0 * src.x) * dst.x * (1.0 - dst.x)) : (((src.x > 0.5) && (dst.x <= 0.25)) ? (dst.x + (2.0 * src.x - 1.0) * (4.0 * dst.x * (4.0 * dst.x + 1.0) * (dst.x - 1.0) + 7.0 * dst.x)) : (dst.x + (2.0 * src.x - 1.0) * (sqrt(dst.x) - dst.x))), (src.y <= 0.5) ? (dst.y - (1.0 - 2.0 * src.y) * dst.y * (1.0 - dst.y)) : (((src.y > 0.5) && (dst.y <= 0.25)) ? (dst.y + (2.0 * src.y - 1.0) * (4.0 * dst.y * (4.0 * dst.y + 1.0) * (dst.y - 1.0) + 7.0 * dst.y)) : (dst.y + (2.0 * src.y - 1.0) * (sqrt(dst.y) - dst.y))), (src.z <= 0.5) ? (dst.z - (1.0 - 2.0 * src.z) * dst.z * (1.0 - dst.z)) : (((src.z > 0.5) && (dst.z <= 0.25)) ? (dst.z + (2.0 * src.z - 1.0) * (4.0 * dst.z * (4.0 * dst.z + 1.0) * (dst.z - 1.0) + 7.0 * dst.z)) : (dst.z + (2.0 * src.z - 1.0) * (sqrt(dst.z) - dst.z))));
}if(blendMode == 13) {
return abs(dst - src);
}if(blendMode == 14) {
return src + dst - 2.0 * src * dst;
}if(blendMode == 15) {
return 2.0 * src + dst - 1.0;
}if(blendMode == 16) {
return vec3((src.x > 0.5) ? max(dst.x, 2.0 * (src.x - 0.5)) : min(dst.x, 2.0 * src.x), (src.y > 0.5) ? max(dst.y, 2.0 * (src.y - 0.5)) : min(dst.y, 2.0 * src.y), (src.z > 0.5) ? max(dst.z, 2.0 * (src.z - 0.5)) : min(dst.z, 2.0 * src.z));
}if(blendMode == 17) {
return vec3((src.x <= 0.5) ? (1.0 - (1.0 - dst.x) / max(2.0 * src.x, 0.0001)) : (dst.x / max(2.0 * (1.0 - src.x), 0.0001)), (src.y <= 0.5) ? (1.0 - (1.0 - dst.y) / max(2.0 * src.y, 0.0001)) : (dst.y / max(2.0 * (1.0 - src.y), 0.0001)), (src.z <= 0.5) ? (1.0 - (1.0 - dst.z) / max(2.0 * src.z, 0.0001)) : (dst.z / max(2.0 * (1.0 - src.z), 0.0001)));
}}uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}const float PI = 3.14159265359;out vec4 fragColor;vec3 rgb2hsv(vec3 c) {
vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));float d = q.x - min(q.w, q.y);
float e = 1.0e-10;
return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}vec2 angleToDir(float angle) {
float rad = angle * 2.0 * PI;
return vec2(cos(rad), sin(rad));
}void main() {
vec2 uv = vTextureCoord;
vec2 pingpongUv = uv;vec3 mouseRgb = texture(uPingPongTexture, pingpongUv).rgb;
vec3 mouseTrail = rgb2hsv(mouseRgb);
float angle = mouseTrail.x;
float strength = mouseTrail.z * 0.6800 * 5.0;vec2 direction = angleToDir(angle);vec4 bg = texture(uTexture, uv - direction * 0.1 * strength * 0.0000);
vec4 color = vec4(0,0,0,1);float dither = deband();
color.rgb = vec3(strength * mix(mouseRgb, vec3(1, 1, 1), 1.0000)) + dither;vec3 blendedRgb = blend(1, color.rgb, bg.rgb);
color = vec4(mix(bg.rgb, blendedRgb, mouseTrail.z), 1.0);if(uIsMask == 1) {
vec2 maskPos = mix(vec2(0), (uMousePos - 0.5), uParentTrackMouse);
vec4 maskColor = texture(uMaskTexture, vTextureCoord - maskPos);
color = color * (maskColor.a * maskColor.a);
}fragColor = color;}`,Qn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uPingPongTexture;
uniform vec2 uPreviousMousePos;
uniform float uTime;uniform vec2 uMousePos;
uniform vec2 uResolution;const float PI = 3.14159265359;
const float TAU = 6.28318530718;out vec4 fragColor;vec3 toLinear(vec3 c) { return c * c; }
vec3 toGamma(vec3 c) { return sqrt(c); }vec3 hsv2rgb(vec3 c) {
vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}vec3 rgb2hsv(vec3 c) {
vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));float d = q.x - min(q.w, q.y);
float e = 1.0e-10;
return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}mat2 rot(float a) {
float s = sin(a), c = cos(a);
return mat2(c, -s, s, c);
}vec2 angleToDir(float angle) {
float rad = angle * 2.0 * PI;
return vec2(cos(rad), sin(rad));
}vec2 liquify(vec2 st, vec2 dir, float aspectRatio) {
st.x *= aspectRatio;
float amplitude = 0.004;
float freq = 6.;
for (float i = 1.0; i <= 3.0; i++) {
st = st * rot(i / 3.0 * PI * 2.0);
st += vec2(
amplitude * cos(i * freq * st.y + uTime * 0.02 * dir.x),
amplitude * sin(i * freq * st.x + uTime * 0.02 * dir.y)
);
}
st.x /= aspectRatio;
return st;
}float trailIntensity(vec2 segStart, vec2 correctedUv, vec2 scaledDir, float segLen, float aspectRatio, float radius, float bloomExp) {
vec2 posToUv = (correctedUv - segStart) * vec2(aspectRatio, 1.0);
float projection = clamp(dot(posToUv, scaledDir), 0.0, segLen);
vec2 closestPoint = segStart * vec2(aspectRatio, 1.0) + scaledDir * projection;float distToLine = length(correctedUv - closestPoint);
float s = (1.0 + radius) / (distToLine + radius) * radius;return s;
}float minDistToCircles(vec2 pos, float aspectRatio) {
vec2 scale = vec2(aspectRatio, 1.0);
vec2 p = pos * scale;
float d = distance(p, vec2(0.30167, 0.50) * scale);
d = min(d, distance(p, vec2(0.42167, 0.61833) * scale));
d = min(d, distance(p, vec2(0.57833, 0.61833) * scale));
d = min(d, distance(p, vec2(0.69833, 0.50) * scale));
d = min(d, distance(p, vec2(0.57833, 0.38167) * scale));
d = min(d, distance(p, vec2(0.42167, 0.38167) * scale));
return d;
}void main() {
float aspectRatio = uResolution.x / uResolution.y;
vec2 uv = vTextureCoord;
vec2 correctedUv = uv * vec2(aspectRatio, 1.0);vec3 lastFrameColor = texture(uPingPongTexture, uv).rgb;vec3 hsv = rgb2hsv(lastFrameColor);
float prevStrength = hsv.z * hsv.z;
vec2 prevDir = angleToDir(hsv.x);vec2 activeMousePos = uMousePos;
vec2 activePrevMousePos = uPreviousMousePos;vec2 mouseVec = activeMousePos - activePrevMousePos;
float mouseLen = length(mouseVec);
vec2 dir = mouseVec * vec2(aspectRatio, 1.0);
float dist = length(dir);float blurAmount = 0.03 * prevStrength;
uv = uv - prevDir * blurAmount;if(prevStrength > 0.0) {
uv = mix(uv, liquify(uv - prevDir * 0.005, prevDir, aspectRatio), (1.0 - prevStrength) * 0.2500);
}lastFrameColor = toLinear(texture(uPingPongTexture, uv).rgb);float clampedDist = 0.0;
vec3 trailColor = vec3(0.0);float interactionMask = 1.0;
float uvZoneMask = 1.0;
float interactionRadius = 0.4000 * 0.5;
float dCircles = minDistToCircles(activeMousePos, aspectRatio);
interactionMask = 1.0 - smoothstep(interactionRadius * 0.4, max(interactionRadius, 0.001), dCircles);
float dCirclesUv = minDistToCircles(uv, aspectRatio);
uvZoneMask = 1.0 - smoothstep(interactionRadius * 0.4, max(interactionRadius, 0.001), dCirclesUv);if (dist > 0.001 && interactionMask > 0.001) {
vec2 normDir = mouseVec / mouseLen;
vec2 scaledDir = normDir * vec2(aspectRatio, 1.0);float angle = atan(dir.y, dir.x);
if (angle < 0.0) angle += TAU;
vec3 pointColor = toLinear(hsv2rgb(vec3(angle / TAU, 1.0, 1.0)));
float bloomExp = abs(10.0 * (1.0 - 0.6300 + 0.1));int numPoints = int(max(6.0, dist * 24.0));
float speedFactor = clamp(dist, 0.7, 1.3);
float radius = mix(0.1, 0.7, 0.2800 * speedFactor);float segLenAspect = mouseLen * aspectRatio / float(numPoints);
float totalIntensity = 0.0;
int iter = min(numPoints, 16);totalIntensity += trailIntensity(activePrevMousePos, correctedUv, scaledDir, 0.0, aspectRatio, radius, bloomExp);for (int i = 1; i <= iter; i++) {
float t = float(i - 1) / float(numPoints);
vec2 segStart = mix(activePrevMousePos, activeMousePos, t);
totalIntensity += trailIntensity(segStart, correctedUv, scaledDir, segLenAspect, aspectRatio, radius, bloomExp);
}trailColor = pointColor * totalIntensity / float(min(numPoints, 50) + 1);
trailColor = pow(trailColor, vec3(bloomExp)) * uvZoneMask;
clampedDist = clamp(length(trailColor) * dist, 0.0, 1.0) * interactionMask * uvZoneMask;
}float blurRadius = 0.005;vec3 blurredLastFrame = lastFrameColor * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(blurRadius, 0.0)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(-blurRadius, 0.0)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(0.0, blurRadius)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(0.0, -blurRadius)).rgb) * 0.2;blurredLastFrame *= pow(abs(0.7500), 0.2);
vec3 draw = mix(blurredLastFrame, trailColor, clampedDist);
draw = toGamma(draw);
draw = max(draw - 0.01, vec3(0.0));fragColor = vec4(draw, 1.0);
}`,er=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 0 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 0 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 1 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 1 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 2 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 2 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}
uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}
float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 3 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 3 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);float dither = deband();
color.rgb += dither;
fragColor = color;}`],tr=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}vec4 thresholdPass(vec4 color) {
color.rgb = pow(color.rgb, vec3(1.0/2.2));
color.rgb = 1.2 * (color.rgb - 0.5) + 0.5;
vec4 bloom = color * smoothstep(1.0000 - 0.1, 1.0000, luma(color));
return vec4(bloom.rgb, color.a);
}vec4 getColor(vec4 color) {
return thresholdPass(color);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, false, 30., 1.25, true);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform sampler2D uBgTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 thresholdPass(vec4 color) {
color.rgb = pow(color.rgb, vec3(1.0/2.2));
color.rgb = 1.2 * (color.rgb - 0.5) + 0.5;
vec4 bloom = color * smoothstep(1.0000 - 0.1, 1.0000, luma(color));
return vec4(bloom.rgb, color.a);
}vec4 blurCombinePass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
vec4 blurred = blur(uv, vertical, radius, diamond);
return (thresholdPass(texture(uBgTexture, uv)) * 0.25 + blurred * intensity);
}vec4 getColor(vec4 color) {
return blurCombinePass(vTextureCoord, true, 30., 1.25, true);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, false, 10., 1., false);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, true, 10., 1., false);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform sampler2D uBgTexture;
uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}
float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}vec4 finalPass(vec4 bloomColor) {
float dither = deband();bloomColor.rgb *= vec3(1, 1, 1);
bloomColor.rgb += dither;
bloomColor.a = luma(bloomColor);
vec4 sceneColor = texture(uBgTexture, vTextureCoord);
vec4 finalColor = mix(sceneColor, sceneColor + bloomColor, 0.5000 * 1.9);
return finalColor;
}vec4 getColor(vec4 color) {
return finalPass(color);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`],nr=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;uniform sampler2D uTexture;uniform float uTime;vec3 getColor(int index) {
switch(index) {
case 0: return vec3(0, 0, 0);
case 1: return vec3(0.6235294117647059, 0.6235294117647059, 0.6235294117647059);
case 2: return vec3(0.16862745098039217, 0.16862745098039217, 0.16862745098039217);
case 3: return vec3(0.3333333333333333, 0.3333333333333333, 0.3333333333333333);
case 4: return vec3(0.8196078431372549, 0.8196078431372549, 0.8196078431372549);
default: return vec3(0.0);
}
}float getStop(int index) {
switch(index) {
case 0: return 0.3438;
case 1: return 0.4125;
case 2: return 0.5344;
case 3: return 0.6094;
case 4: return 0.6906;
default: return 0.0;
}
}uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}float luma(vec3 color) {
return dot(color, vec3(0.299, 0.587, 0.114));
}vec3 linear_from_srgb(vec3 rgb) {
return pow(max(rgb, vec3(0.0)), vec3(2.2));
}vec3 srgb_from_linear(vec3 lin) {
return pow(max(lin, vec3(0.0)), vec3(1.0/2.2));
}vec3 safeCbrt(vec3 v) {
return sign(v) * pow(abs(v), vec3(1.0/3.0));
}vec3 oklab_mix(vec3 lin1, vec3 lin2, float a) {
const mat3 kCONEtoLMS = mat3(
0.4121656120, 0.2118591070, 0.0883097947,
0.5362752080, 0.6807189584, 0.2818474174,
0.0514575653, 0.1074065790, 0.6302613616);
const mat3 kLMStoCONE = mat3(
4.0767245293, -1.2681437731, -0.0041119885,
-3.3072168827, 2.6093323231, -0.7034763098,
0.2307590544, -0.3411344290, 1.7068625689);
vec3 lms1 = safeCbrt(kCONEtoLMS*lin1);
vec3 lms2 = safeCbrt(kCONEtoLMS*lin2);
vec3 lms = mix(lms1, lms2, a);
lms *= 1.0 + 0.02 * a * (1.0 - a);
return kLMStoCONE*(lms*lms*lms);
}vec3 getGradientColor(float position) {
position = clamp(position, 0.0, 1.0);
int count = 5 - 1;
for (int i = 0; i < count; i++) {
float colorPosition = getStop(i);
float nextColorPosition = getStop(i + 1);
if (position <= nextColorPosition) {
float stopDelta = nextColorPosition - colorPosition;
float mixFactor = clamp(stopDelta > 0.0001 ? (position - colorPosition) / stopDelta : 0.0, 0.0, 1.0);
vec3 linStart = linear_from_srgb(getColor(i));
vec3 linEnd = linear_from_srgb(getColor(i + 1));
vec3 mixedLin = oklab_mix(linStart, linEnd, mixFactor);
return srgb_from_linear(mixedLin);
}
}
return getColor(count);
}out vec4 fragColor;void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);if(color.a > 0.001) {
float position = smoothstep(0., 1., luma(color.rgb)) * (0.3100 * 2.);
float posOffset = (dot(vec2(0.5, 0.7).x, vec2(0.5, 0.7).y) + 0.0000 + 0.0001) * 2.;
position -= (uTime*0.01 + posOffset);
float cycle = floor(position);
bool reverse = 1.0000 > 0.5 && int(cycle) % 2 == 0;
float animatedPos = reverse ? fract(-position) : fract(position);
animatedPos = reverse ? fract(-position) : fract(position);
animatedPos = clamp(animatedPos, 0.0, 1.0);vec3 gradientColor = getGradientColor(animatedPos);
gradientColor += deband();vec3 mixedColor = mix(color.rgb, gradientColor, 1.0000);color.rgb = mixedColor;
}
fragColor = color;
;
}`;var Jt=60,uo=1.5,vo=1,rr=150,Qt=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function or(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),a=e.getExtension("KHR_parallel_shader_compile");function i(F,U){let R=e.createShader(F);return e.shaderSource(R,U),e.compileShader(R),R}let s=[];function p(F,U=$n){let R=e.createProgram(),J=i(e.VERTEX_SHADER,U),Q=i(e.FRAGMENT_SHADER,F);e.attachShader(R,J),e.attachShader(R,Q),e.bindAttribLocation(R,0,"aVertexPosition"),e.bindAttribLocation(R,1,"aTextureCoord"),e.linkProgram(R);let se={p:R,v:J,f:Q,loc:{}};return s.push(se),se}function u(F){let{p:U,v:R,f:J}=F;e.getProgramParameter(U,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(U),e.getShaderInfoLog(R),e.getShaderInfoLog(J));let Q=e.getProgramParameter(U,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let N=e.getActiveUniform(U,se);F.loc[N.name]=e.getUniformLocation(U,N.name)}e.deleteShader(R),e.deleteShader(J)}let v={bg:p(jn,At),shapes:Kn.map(F=>p(F,Zn)),trailSim:p(Qn,At),trail:p(Jn),blur:er.map(F=>p(F)),bloom:tr.map(F=>p(F)),gmap:p(nr,At)},m=e.createVertexArray();e.bindVertexArray(m);let l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let E=[];function T(F,U,R=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),R&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,F,U,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,F,U,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:F,h:U};return E.push(se),se}function y(){E.forEach(F=>{e.deleteTexture(F.tex),e.deleteFramebuffer(F.fb)}),E.length=0}function h(F,U,R,J){e.useProgram(F.p);let Q=U?U.w:r.width,se=U?U.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,U?U.fb:null),e.viewport(0,0,Q,se);let N=F.loc;N.uMVMatrix&&e.uniformMatrix4fv(N.uMVMatrix,!1,Qt),N.uPMatrix&&e.uniformMatrix4fv(N.uPMatrix,!1,Qt),N.uTextureMatrix&&e.uniformMatrix4fv(N.uTextureMatrix,!1,Qt),N.uResolution&&e.uniform2f(N.uResolution,Q,se),N.uArtboardResolution&&e.uniform2f(N.uArtboardResolution,1920,1920),N.uAspectRatio&&e.uniform1f(N.uAspectRatio,1),N.uMousePos&&e.uniform2f(N.uMousePos,b.x,b.y),N.uIsMask&&e.uniform1i(N.uIsMask,0),N.uParentTrackMouse&&e.uniform1f(N.uParentTrackMouse,0);let Pe=0;Object.keys(R).forEach(fe=>{N[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,R[fe].tex),e.uniform1i(N[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!N[fe])return;let Me=J[fe];Array.isArray(Me)?e.uniform2f(N[fe],Me[0],Me[1]):e.uniform1f(N[fe],Me)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let b={x:.5,y:.5},k={x:.5,y:.5},$=0,w=null,q=0;function _(){y();let F=Math.min(uo,window.devicePixelRatio||1),U=Math.max(1,Math.round(t.clientWidth*F)),R=Math.max(1,Math.round(t.clientHeight*F));r.width=U,r.height=R;let J=N=>[Math.max(1,Math.round(U*N)),Math.max(1,Math.round(R*N))];w={a:T(U,R),b:T(U,R),pp:[T(...J(.5),!0),T(...J(.5),!0)],trail:T(U,R),blur1:T(...J(1)),blur2:T(...J(1)),blur3:T(...J(1)),blur4:T(...J(1)),bth:T(...J(1)),bd1:T(...J(1)),bd2:T(...J(1)),bs1:T(...J(1)),bs2:T(...J(1)),bloom:T(U,R)},h(v.bg,w.a,{});let Q=w.a,se=w.b;v.shapes.forEach(N=>{h(N,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),w.base=Q,q=0}function G(){if(!w)return;let F=w.pp[q],U=w.pp[1-q];h(v.trailSim,U,{uPingPongTexture:F},{uTime:$,uPreviousMousePos:[k.x,k.y]}),q=1-q,h(v.trail,w.trail,{uTexture:w.base,uPingPongTexture:U}),h(v.blur[0],w.blur1,{uTexture:w.trail}),h(v.blur[1],w.blur2,{uTexture:w.blur1}),h(v.blur[2],w.blur3,{uTexture:w.blur2}),h(v.blur[3],w.blur4,{uTexture:w.blur3});let R=w.blur4;h(v.bloom[0],w.bth,{uTexture:R}),h(v.bloom[1],w.bd1,{uTexture:w.bth}),h(v.bloom[2],w.bd2,{uTexture:w.bd1,uBgTexture:R}),h(v.bloom[3],w.bs1,{uTexture:w.bd2}),h(v.bloom[4],w.bs2,{uTexture:w.bs1,uBgTexture:R}),h(v.bloom[5],w.bloom,{uTexture:w.bs2,uBgTexture:R}),h(v.gmap,null,{uTexture:w.bloom},{uTime:0}),k.x=b.x,k.y=b.y}let M=rr,j=_e((F,U)=>{let R=r.getBoundingClientRect();!R.width||!R.height||(b.x=(F-R.left)/R.width,b.y=1-(U-R.top)/R.height,M=0,X())}),O=null,I=0,B=!1;function Y(F){if(!B||M>=rr){O=null;return}if(O=requestAnimationFrame(Y),F-I<1e3/Jt-1)return;let U=I?Math.min(F-I,100):1e3/Jt;I=F,$+=vo*(U/(1e3/Jt)),G(),M++}function X(){L&&B&&!O&&(k.x=b.x,k.y=b.y,I=0,O=requestAnimationFrame(Y))}let A=new IntersectionObserver(([F])=>{B=F.isIntersecting,B?X():O&&(cancelAnimationFrame(O),O=null)});A.observe(t);let g=null,c=new ResizeObserver(()=>{clearTimeout(g),g=setTimeout(()=>{L&&(_(),G())},60)});c.observe(t);let L=!1,C=null;function ee(){C=null,s.forEach(u),L=!0,_(),G()}function te(){s.every(F=>e.getProgramParameter(F.p,a.COMPLETION_STATUS_KHR))?ee():C=requestAnimationFrame(te)}return a?C=requestAnimationFrame(te):ee(),function(){C&&cancelAnimationFrame(C),O&&cancelAnimationFrame(O),O=null,clearTimeout(g),A.disconnect(),c.disconnect(),j(),y(),s.forEach(R=>e.deleteProgram(R.p)),e.deleteBuffer(l),e.deleteBuffer(x),e.deleteVertexArray(m);let U=e.getExtension("WEBGL_lose_context");U&&U.loseContext(),r.remove()}}var fo="#BBC0C8",po="#FFFFFF";var en='"Suisseintl Book", Arial, sans-serif';var ar=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],mo=3,go=1.325,mt=5,ho=.4,ir=20,xo=2;function sr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=a=>{let i=(a%mt+mt)%mt/mt;return i<.4?1-e(i/.4):i<.6?0:e((i-.6)/.4)};return t.forEach(a=>{let i=(a.getAttribute("data-text")||"").trim();if(!i)return;let s=Array.from(Array(mo).fill(i).join(" ").toUpperCase()),p=window.matchMedia("(prefers-reduced-motion: reduce)").matches,u=document.createElement("canvas");u.setAttribute("aria-hidden","true"),Object.assign(u.style,{display:"block",width:"100%",height:"100%"}),a.appendChild(u);let v=u.getContext("2d"),m=[],l=0,x=new Map,E=2;function T(){v.font=`24px ${en}`,m=s.map(I=>v.measureText(I).width),l=(3363-m.reduce((I,B)=>I+B,0))/(s.length-1)}let y=null;function h(){x=new Map,v.font=`24px ${en}`;let O=24,I=24*.35,B=[...new Set(s)].filter(g=>g!==" ").map(g=>({ch:g,w:v.measureText(g).width})),Y=Math.ceil((O+I+E*2)*b),X=0;B.forEach(g=>{g.sx=X,g.sw=Math.ceil((g.w+E*2)*b),X+=g.sw+2}),y=document.createElement("canvas"),y.width=Math.max(1,X),y.height=Math.max(1,Y);let A=y.getContext("2d");A.font=`${24*b}px ${en}`,A.fillStyle=po,A.textBaseline="alphabetic",B.forEach(g=>{A.fillText(g.ch,g.sx+E*b,(E+O)*b),x.set(g.ch,{sx:g.sx,sw:g.sw,x:-g.w/2-E,y:-O-E,w:g.sw/b,h:Y/b})})}let b=1;function k(){let O=Math.min(xo,window.devicePixelRatio||1),I=a.clientWidth;u.width=Math.max(1,Math.round(I*O)),u.height=Math.max(1,Math.round(a.clientHeight*O)),b=u.width/1920}let $=0;function w(){v.setTransform(1,0,0,1,0,0),v.fillStyle=fo,v.fillRect(0,0,u.width,u.height);let O=p?0:e($%ir/ir)*Math.PI*2;ar.forEach((I,B)=>{let Y=ar.length-1-B,X=p?0:o($-mt+Y*ho),A=l+X*go*24,g=2*Math.PI*I.r,c=I.start*Math.PI/180+O,L=0;for(let C=0;C<s.length;C++){let ee=m[C];if(L+ee>g)break;let te=x.get(s[C]);if(te){let F=c+(L+ee/2)/I.r,U=Math.cos(F),R=Math.sin(F);v.setTransform(-R*b,U*b,-U*b,-R*b,(960+I.r*U)*b,(960+I.r*R)*b),v.drawImage(y,te.sx,0,te.sw,y.height,te.x,te.y,te.w,te.h)}L+=ee+A}})}let q=(O,I)=>{$+=I/1e3,w()},_=!1,G=()=>{!_&&!p&&(_=!0,gsap.ticker.add(q))},M=()=>{_&&(_=!1,gsap.ticker.remove(q))},V=new ResizeObserver(()=>{k(),h(),w()});V.observe(a),k(),T(),h(),w(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{T(),h(),w()});let j=ScrollTrigger.create({trigger:a,start:"top bottom",end:"bottom top",onToggle:O=>O.isActive?G():M()});j.isActive&&G(),r.push(()=>{M(),j.kill(),V.disconnect(),u.remove()})}),()=>r.forEach(a=>a())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},lr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},bo=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return lr(t)*(1-e)+lr(t+1)*e};function cr(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],a=null,i=0,s=18,p=0,u=0,v=0,m=-1e5,l=-1e5,x=!1,E=!1;function T(){a&&a.revert(),t.textContent="";let M=getComputedStyle(t);i=parseFloat(M.paddingTop),s=parseFloat(M.lineHeight),p=t.offsetHeight;let V=Math.max(1,Math.floor((p-i-parseFloat(M.paddingBottom))/s)),j=document.createDocumentFragment();for(let O=0;O<V;O++){let I=document.createElement("div");I.className="type-field__row",I.textContent=r,j.appendChild(I)}t.appendChild(j),t.setAttribute("aria-hidden","true"),a=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((O,I)=>({chars:O.querySelectorAll(".type-field__char"),cur:o[I]?o[I].cur:0,drawn:0}))}})}function y(M){let V=Math.max(0,Math.min(M.chars.length,Math.round(M.cur)));if(V===M.drawn)return;let j=Math.min(V,M.drawn),O=Math.max(V,M.drawn);for(let I=j;I<O;I++)M.chars[I].style.visibility=I<V?"visible":"hidden";M.drawn=V}function h(M,V){if(!o.length)return;let j=Math.min(V,50)/16.667,O=g=>1-Math.pow(1-g,j),I=ve.scroll,B=Math.min(Math.max(u-I,0),v-I-p);l+=(m-B-i-l)*O(Ze.followEase);let Y=Math.floor(l/s),X=I*.004,A=x&&m>=u-I&&m<=v-I;for(let g=0;g<o.length;g++){let c=o[g],L=c.chars.length,C=Math.abs(g-Y),ee=0;if(A){if(C===0)ee=L;else if(C<=Ze.radius){let te=1-C/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*bo(g*1.3+X)))*(L-1)}}c.cur+=(ee-c.cur)*O(Ze.ease),y(c)}}function b(){E||(gsap.ticker.add(h),E=!0)}function k(){E&&(gsap.ticker.remove(h),E=!1)}let $=_e((M,V)=>{l<-1e4&&(l=V),m=V,x=!0}),w=()=>{x=!1};document.documentElement.addEventListener("mouseleave",w),T();let q=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(M){u=M.start+window.innerHeight,v=M.end},onToggle(M){M.isActive?b():k()}});q.isActive&&b();let _,G=()=>{clearTimeout(_),_=setTimeout(()=>{Math.floor((t.offsetHeight-i-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(T(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",G),function(){k(),clearTimeout(_),$(),document.documentElement.removeEventListener("mouseleave",w),window.removeEventListener("resize",G),q.kill(),a&&a.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var ur={duration:.5,ease:"power3"};function vr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let a=gsap.quickTo(o,"x",ur),i=gsap.quickTo(o,"y",ur),s=0,p=0,u=!1,v=new ResizeObserver(()=>{s=o.offsetWidth,p=o.offsetHeight});v.observe(o),s=o.offsetWidth,p=o.offsetHeight;let l=_e((E,T)=>{let y=e.getBoundingClientRect();if(!(E>=y.left&&E<=y.right&&T>=y.top&&T<=y.bottom)){u&&(u=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let b=gsap.utils.clamp(0,Math.max(0,y.width-s),E-y.left-s/2),k=gsap.utils.clamp(0,Math.max(0,y.height-p),T-y.top-p/2);if(!u){u=!0,a(b,b),i(k,k),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}a(b),i(k)}),x=()=>{u&&(u=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",x),r.push(()=>{l(),document.documentElement.removeEventListener("mouseleave",x),v.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var Po=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],yo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Eo="#FFFFFF";var dr="power3.out";function fr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],a=[],i=[];function s(){if(a.length&&a[0].isConnected)return;let m=e.querySelectorAll(":scope > div > div");o=(m.length?[...m]:[e]).map(x=>SplitText.create(x,{type:"chars"})),a=o.flatMap(x=>x.chars),i=m.length?[...e.children].map(x=>({el:x,overflow:x.style.overflow})):[],a.forEach(x=>{x.dataset.orig=x.textContent})}function p(m){m.textContent=m.dataset.orig,m.style.border=""}let u=()=>{s(),i.forEach(l=>{l.el.style.overflow="visible"});let m=(a.length-1)/2;a.forEach((l,x)=>{gsap.to(l,{color:Eo,ease:dr,duration:.3,delay:Math.abs(x-m)*.03,overwrite:"auto",onStart:()=>{let E=gsap.utils.random(["0","1"]),T=gsap.utils.random(["0","1","2"]);E==1&&(l.textContent=gsap.utils.random(yo)),T==1&&(l.style.border=`1px solid ${gsap.utils.random(Po)}`)}})})},v=()=>{if(!a.length)return;let m=getComputedStyle(e).color,l=(a.length-1)/2;i.forEach(x=>{x.el.style.overflow=x.overflow}),a.forEach((x,E)=>{gsap.to(x,{color:m,ease:dr,duration:.3,delay:Math.abs(E-l)*.03,overwrite:"auto",onStart:()=>p(x)})})};e.addEventListener("mouseenter",u),e.addEventListener("mouseleave",v),r.push(()=>{e.removeEventListener("mouseenter",u),e.removeEventListener("mouseleave",v),gsap.killTweensOf(a),o.forEach(m=>m.revert()),o=[],a=[],i=[]})}),()=>r.forEach(e=>e())}function tn(n,t){let r=null;ie(An(n)),ie(Nn(n)),ie(fr(n)),ie(qn(n)),ie(Un(n)),ie(Cn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Mn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(zn(n)),ie(Ln(n)),ie(Pt(n)),bt(n),ie(Dn(n)),r}function Ct(n){if(ie(Gn(n)),ie(_n(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>kn(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>cr(n))),ie(vr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>Yn(n))),ie(or(n)),ie(sr(n)),ScrollTrigger.sort()}var To={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Mt(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,onSplit:function(a){gsap.set(r,{autoAlpha:1});var i=To[e],s={yPercent:110,duration:i.duration,stagger:i.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(a[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var xr=Fr(pr());var mr=window.matchMedia("(prefers-reduced-motion: reduce)"),on=.9;function gr(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(mr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:on,ease:ze},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:on,ease:ze},0),e.set(r,{autoAlpha:0}),e}function an(n,t,r="100vh"){let e=gsap.timeline();return mr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:on,ease:ze},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function sn(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");return e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"}),an(n,t,r).then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,ln=!1;function cn(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}var hr={sync:!0,beforeLeave(n){ln=Ot({keepCurtain:!0}),ve.stop(),Je||(Je=Vt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Vt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),mn(),tn(n.next.container,!1)},leave(n){return gr(n.current.container,n.next.container)},enter(n){return ln&&(dn(),ln=!1),ie(Mt(n.next.container)),an(n.next.container,cn)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){gn(n),Ct(n.next.container),ve.start(),ScrollTrigger.refresh()}};document.addEventListener("DOMContentLoaded",function(){barba.use(xr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...hr,once(n){let t=document.querySelector("[data-menu-status]");fn(),pn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=tn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Mt(r)),sn(r,function(a){cn(a),Ct(a),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Mt(r)),sn(r,function(o){cn(o),Ct(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...hr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();
//# sourceMappingURL=app.js.map
