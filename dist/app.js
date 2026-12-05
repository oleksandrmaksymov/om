(()=>{var Cr=Object.create;var dn=Object.defineProperty;var Mr=Object.getOwnPropertyDescriptor;var Rr=Object.getOwnPropertyNames;var Fr=Object.getPrototypeOf,zr=Object.prototype.hasOwnProperty;var Lr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Dr=(r,n,t,e)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of Rr(n))!zr.call(r,o)&&o!==t&&dn(r,o,{get:()=>n[o],enumerable:!(e=Mr(n,o))||e.enumerable});return r};var kr=(r,n,t)=>(t=r!=null?Cr(Fr(r)):{},Dr(n||!r||!r.__esModule?dn(t,"default",{value:r,enumerable:!0}):t,r));var xr=Lr((rn,on)=>{(function(r,n){typeof rn=="object"&&typeof on!="undefined"?on.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(rn,function(){var r=window.requestIdleCallback||function(n){var t=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-t))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var t=n.prototype;return t.install=function(e,o){var i=o===void 0?{}:o,s=i.root,c=s===void 0?document.body:s,x=i.timeout,v=x===void 0?2e3:x,h=i.limit,b=h===void 0?0:h;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=c,this.timeout=v,this.limit=b},t.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var s=i.target,c=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(s));e.toPrefetch.has(c)&&(e.observer.unobserve(s),e.barba.cache.has(c)?e.barba.cache.update(c,{action:"prefetch"}):e.barba.cache.set(c,e.barba.request(c,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(x){e.logger.error(x)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},t.observe=function(){var e=this;r(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var s=i,c=e.barba.dom.getHref(s);e.barba.cache.has(c)||e.barba.prevent.checkHref(c)||e.barba.prevent.checkLink(s,{},c)||(e.observer.observe(i),e.toPrefetch.add(c))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var pe=new Lenis({lerp:.08,wheelMultiplier:1});pe.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{pe.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var Ut=[],_t=!1;function Ot(){return _t}function ue(r){typeof r=="function"&&Ut.push(r)}function Vt(){let r=Ut,n=ScrollTrigger.getAll();return Ut=[],_t=!0,function(){r.forEach(function(e){try{e()}catch(o){console.error(o)}}),n.forEach(function(e){e.kill()}),window._flipProgress=0,_t=!1}}var Ir="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Ir);var Ve="parallax",bt=.8;var Hr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",vn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Ke=null,Bt=function(){return!1};function fn(){Ke&&gsap.timeline().to(Ke,{clipPath:vn,duration:.9,ease:Ve,overwrite:!0},0).fromTo(Ke,{filter:"brightness(1)"},{filter:"brightness("+(1-bt)+")",duration:.9,ease:Ve},0).set(Ke,{clearProps:"filter"})}function pn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Ke=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function t(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(pe.stop(),document.body.style.overflow="hidden"):(pe.start(),document.body.style.overflow="")}function e(o){Ke&&gsap.to(Ke,{clipPath:o?Hr:vn,duration:.9,ease:Ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";t(o),e(o)}),Bt=function(o){return n.dataset.menuStatus!=="open"?!1:(t(!1),o&&o.keepCurtain||e(!1),!0)}}function mn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function hn(){let r=function(t){return t.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(t){let e=new URL(t.href,location.href),o=e.origin===location.origin&&r(e.pathname)===n&&!e.hash;t.classList.toggle("w--current",o),o?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function gn(r){let t=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(t&&document.documentElement.setAttribute("data-wf-page",t),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function yt(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let t=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let s=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){s();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},s)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),t(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(r){let n=r.querySelector("[data-clock]");if(!n)return;function t(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),c=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=i+" "+c}t();let e=setInterval(t,1e3);return function(){clearInterval(e)}}function it(r,n,t="100% 0px"){if(!r)return;let e=!1,o=null,i=new IntersectionObserver(s=>{e||!s.some(c=>c.isIntersecting)||(e=!0,i.disconnect(),o=n())},{rootMargin:t});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var Je={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{Je.x=r.clientX,Je.y=r.clientY,Je.known=!0},{passive:!0});function wt(){return Je}function Ne(r){let n=e=>r(e.clientX,e.clientY),t=()=>{Je.known&&r(Je.x,Je.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",t,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",t)}}var Qe=new Map,xn=new WeakMap,qt=new Map;function bn(r,n,t){var e=512,o=Math.min(e/n.w,e/n.h)*.9;r.save(),r.translate((e-n.w*o)/2,(e-n.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var i=0;i<n.shapes.length;i++){var s=n.shapes[i];s.t==="path"?r.fill(new Path2D(s.d)):s.t==="rect"?r.fillRect(s.x,s.y,s.w,s.h):(r.beginPath(),r.arc(s.cx,s.cy,s.r,0,Math.PI*2),r.fill())}r.restore();for(var c=r.getImageData(0,0,e,e).data,x=new Uint32Array(e*e),v=0,h=0;h<e*e;h++)c[h*4+3]>30&&(x[v++]=h);if(!v)return new Float32Array(0);for(var b=new Float32Array(t*4),u=0;u<t;u++){var l=x[Math.floor(Math.random()*v)],d=l%e,a=(l-d)/e,p=c[l*4+3]/255,y=u*4;b[y]=(d-e/2)*1.2+(Math.random()-.5)*1.65,b[y+1]=-(a-e/2)*1.2+(Math.random()-.5)*1.65,b[y+2]=(Math.random()-.5)*37*p,b[y+3]=p}return b}function yn(r){for(var n=Math.PI*2,t=r.length/4,e=new Float32Array(t*4),o=new Float32Array(t*4),i=0;i<t;i++){var s=i*4;e[s]=r[s],e[s+1]=r[s+1]+40,e[s+2]=r[s+2],o[s]=r[s],o[s+1]=r[s+1],o[s+2]=r[s+2],o[s+3]=i*.01%n}return{init:e,tgt:o}}function Gt(r,n){for(var t=Math.PI*2,e=r*r,o=new Float32Array(e*4),i=new Float32Array(e*4),s=new Float32Array(n*2),c=0;c<e;c++){var x=c*1.37,v=c*4;o[v]=x%t,o[v+1]=x*.7%t,o[v+2]=x*2.3%t,o[v+3]=x*1.5%t,i[v]=x*1.1%t,i[v+1]=(c*2654435761&65535)/65535,i[v+2]=(c*48271&65535)/65535,i[v+3]=(c*16807&65535)/65535,c<n&&(s[c*2]=(c%r+.5)/r,s[c*2+1]=(Math.floor(c/r)+.5)/r)}return{p1:o,p2:i,ref:s}}var Ur="var R="+bn+",P="+yn+",S="+Gt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Xe=null,pt=new Map,_r=1;function Pn(r){if(Xe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Xe=new Worker(URL.createObjectURL(new Blob([Ur],{type:"text/javascript"}))),Xe.onmessage=function(n){var t=pt.get(n.data.id);t&&(pt.delete(n.data.id),n.data.error?t.reject(new Error(n.data.error)):t.resolve(n.data))},Xe.onerror=function(n){n&&n.preventDefault&&n.preventDefault(),Xe=!1,pt.forEach(function(t){t.reject(new Error("worker error"))}),pt.clear()}}catch(n){Xe=!1}return Xe?new Promise(function(n,t){var e=_r++;pt.set(e,{resolve:n,reject:t}),r.id=e,Xe.postMessage(r)}):Promise.reject(new Error("no worker"))}function Or(r){var n=new DOMParser().parseFromString(r,"image/svg+xml"),t=n.querySelector("svg");if(!t)return null;var e=parseFloat(t.getAttribute("width")||512),o=parseFloat(t.getAttribute("height")||512),i=t.getAttribute("viewBox");if(i){var s=i.split(/[\s,]+/);e=+s[2],o=+s[3]}var c=[];return n.querySelectorAll("path,rect,circle").forEach(function(x){var v=function(b){return+x.getAttribute(b)||0};if(x.tagName==="path"){var h=x.getAttribute("d");h&&c.push({t:"path",d:h})}else x.tagName==="rect"?c.push({t:"rect",x:v("x"),y:v("y"),w:v("width"),h:v("height")}):x.tagName==="circle"&&c.push({t:"circle",cx:v("cx"),cy:v("cy"),r:v("r")})}),{w:e,h:o,shapes:c}}function Vr(r,n){try{var t=document.createElement("canvas");return t.width=t.height=512,bn(t.getContext("2d"),r,n)}catch(e){return console.error(e),new Float32Array(0)}}function et(r,n){var t=n+"|"+r,e=Qe.get(t);if(e)return e;var o=null;try{o=Or(r)}catch(s){console.error(s)}if(!o)return Promise.resolve(new Float32Array(0));var i=Pn({geo:o,count:n}).then(function(s){return s.pts.length&&xn.set(s.pts,{init:s.init,tgt:s.tgt}),s.pts},function(){return Vr(o,n)}).then(function(s){return!s.length&&Qe.get(t)===i&&Qe.delete(t),s});return Qe.size>=4&&Qe.delete(Qe.keys().next().value),Qe.set(t,i),i}function wn(r){var n=Math.ceil(Math.sqrt(r)),t=n+"|"+r,e=qt.get(t);return e||(e={data:null},e.promise=Pn({W:n,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Gt(n,r)}).then(function(o){return e.data=o,o}),qt.set(t,e)),e.promise}function Br(r,n){var t=qt.get(r+"|"+n);return t&&t.data?t.data:Gt(r,n)}function qr(r){return xn.get(r)||yn(r)}var St={};function st(r,n,t){for(var e=St[r]||(St[r]=[]),o=null;e.length&&!o;){var i=e.pop();i.renderer.getContext().isContextLost()?En(i):o=i}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var s=o.renderer;return s.setPixelRatio(2),s.setSize(n,t,!1),s.setClearColor(0,1),s.toneMapping=THREE.ACESFilmicToneMapping,s.toneMappingExposure=1.4,s.domElement.style.width="100%",s.domElement.style.height="100%",o}function lt(r,n){var t=n.renderer;t.domElement.parentNode&&t.domElement.parentNode.removeChild(t.domElement),t.renderLists.dispose();var e=St[r]||(St[r]=[]);if(e.length>=1){En(n);return}t.setSize(1,1,!1),e.push(n)}function En(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Gr=.03,Wr=.95,Nr=.005,Xr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Yr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),$r=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Kr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Zr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(r,n){var t=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return t.minFilter=t.magFilter=THREE.NearestFilter,t.needsUpdate=!0,t}function ct(r,n){if(r.sim!==void 0)return r.sim;var t=r.renderer;if(!t.capabilities.isWebGL2||!t.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var e=Math.ceil(Math.sqrt(n)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},s=[i(),i()],c=[i(),i()],x=0,v=Br(e,n),h=v.p1,b=v.p2,u=v.ref,l=Et(h,e),d=Et(b,e),a=new Float32Array(o*4),p=Et(a,e),y=new Float32Array(o*4),T=Et(y,e),O=new THREE.Scene,$=new THREE.Camera,C=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);C.frustumCulled=!1,O.add(C);var I=function(q,K){return new THREE.ShaderMaterial({vertexShader:Xr,fragmentShader:q,uniforms:K,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},M=I(Yr,{tPos:{value:null},tVel:{value:null},tTgt:{value:p},tP1:{value:l},tP2:{value:d},time:{value:0},gravity:{value:Gr},wind:{value:Nr},friction:{value:Wr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),_=I($r,{tPos:{value:null},tVel:{value:null}}),w=I(jr,{tSrc:{value:null}}),H=new THREE.ShaderMaterial({vertexShader:Kr,fragmentShader:Zr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:p},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(q,K){C.material=q,t.setRenderTarget(K),t.render(O,$)}function V(){H.uniforms.tPos.value=s[x].texture,H.uniforms.tVel.value=c[x].texture}var D={material:H,refAttribute:function(){return new THREE.BufferAttribute(u,2)},setPoints:function(q,K){var N=qr(q);y.fill(0),a.fill(0),y.set(N.init.subarray(0,K*4)),a.set(N.tgt.subarray(0,K*4)),T.needsUpdate=!0,p.needsUpdate=!0;var F=t.getRenderTarget();x=0,w.uniforms.tSrc.value=T,j(w,s[0]),t.setRenderTarget(c[0]),t.clear(!0,!1,!1),t.setRenderTarget(F),V()},step:function(q,K){var N=t.getRenderTarget(),F=M.uniforms;F.time.value=q,K?(F.mouseOn.value=1,F.radius.value=K.radius,F.mousePos.value.copy(K.pos),F.mouseVel.value.set(K.vel.x,K.vel.y),F.mouseVelLen.value=K.vel.length()):F.mouseOn.value=0;var S=1-x;F.tPos.value=s[x].texture,F.tVel.value=c[x].texture,j(M,c[S]),_.uniforms.tPos.value=s[x].texture,_.uniforms.tVel.value=c[S].texture,j(_,s[S]),x=S,t.setRenderTarget(N),H.uniforms.uTime.value=q,V()},upload:function(){[l,d,p,T].forEach(function(q){t.initTexture(q)})},compile:function(q){var K=C.material;C.material=[w,M,_][q],t.compile(O,$),C.material=K},dispose:function(){s.concat(c).forEach(function(q){q.dispose()}),[l,d,p,T].forEach(function(q){q.dispose()}),[M,_,w,H].forEach(function(q){q.dispose()}),C.geometry.dispose()}};return r.sim=D,D}var Wt={};function mt(r){return Wt[r]||(Wt[r]=new Promise(function(n,t){let e=document.createElement("script");e.src=r,e.onload=n,e.onerror=t,document.head.appendChild(e)})),Wt[r]}function Sn(r){var n=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,t=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=st("case",1920,1080),i=o.renderer,s=null;r.appendChild(i.domElement),t.add(new THREE.AmbientLight(2760464,1));var c=new THREE.PointLight(16107370,3,1400);c.position.set(300,350,400),t.add(c);var x=new THREE.PointLight(13931578,2.4,1200);x.position.set(-300,-100,300),t.add(x);var v=new THREE.PointLight(5913114,1.2,900);v.position.set(0,200,-300),t.add(v);var h=new THREE.PointLight(16750916,1.3,600);h.position.set(0,-250,200),t.add(h);var b=0,u=0,l=0,d=0,a=!1,p=0,y=0,T=Math.PI*2/6,O=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,C=120,I=new THREE.Vector3(9999,9999,0),M=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3,w=!1,H=0,j=0,V=8e4,D=.03,q=.95,K=.005,N=V,F=null,S,f,m,g,Y,X,z=0,B=!1,L=0,ne=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function re(){var A=new THREE.BufferGeometry;S=new Float32Array(N*3),f=new Float32Array(N*3),m=new Float32Array(N*3),g=new Float32Array(N*3),Y=new Float32Array(N),X=new Float32Array(N),A.setAttribute("position",new THREE.BufferAttribute(S,3)),A.setAttribute("color",new THREE.BufferAttribute(g,3)),A.setAttribute("size",new THREE.BufferAttribute(Y,1)),A.setAttribute("alpha",new THREE.BufferAttribute(X,1)),A.setAttribute("velocity",new THREE.BufferAttribute(f,3));var U=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,E=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;s=ct(o,N),s&&A.setAttribute("ref",s.refAttribute());var ae=s?s.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:U,fragmentShader:E,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));F=new THREE.Points(A,ae),s&&(F.frustumCulled=!1),t.add(F)}function ie(A,U){return et(A,U)}function Z(A){z=A.length/4;for(var U=0;U<z;U++){var E=U*3,ae=U*4,se=A[ae],Re=A[ae+1],R=A[ae+2],W=A[ae+3];S[E]=se,S[E+1]=Re+40,S[E+2]=R,f[E]=f[E+1]=f[E+2]=0,m[E]=se,m[E+1]=Re,m[E+2]=R;var P=ne[Math.floor(Math.random()*ne.length)],J=.7+Math.random()*.4;g[E]=P.r*J,g[E+1]=P.g*J,g[E+2]=P.b*J,Y[U]=1.8+Math.random()*3.8,X[U]=.3+(W||.7)*.75}s&&s.setPoints(A,z),F.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(le){F.geometry.attributes[le].needsUpdate=!0}),B=!0}function we(A){return ie(A,Math.min(N,V)).then(function(U){U.length&&F&&Z(U)})}function he(A){if(!(!B||!z)){if(L+=A,s){s.step(L,w?{pos:I,vel:_,radius:C}:null);return}for(var U=0;U<z;U++){var E=U*3,ae=U*1.37;if(f[E]+=Math.sin(L*.4+ae)*.008+Math.sin(L*1.1+ae*2.3)*.003,f[E+1]+=Math.cos(L*.35+ae*.7)*.008+Math.sin(L*.9+ae*1.5)*.004,f[E+2]+=Math.sin(L*.25+ae*1.1)*.004,f[E+1]-=D*.06,f[E]+=Math.sin(L*.25+S[E+1]*.008)*K*.6,f[E+2]+=Math.cos(L*.3+S[E]*.008)*K*.3,w){var se=S[E]-I.x,Re=S[E+1]-I.y,R=S[E+2]-I.z,W=se*se+Re*Re+R*R,P=C*C;if(W<P&&W>.25){var J=Math.sqrt(W),le=J/C,ce=(U*2654435761&65535)/65535,De=.6+ce*.8,Pe=Math.pow(1-le,1.5+ce),Ue=1+Math.min(_.length()*.12,1),be=Pe*De*1.2*Ue,Ge=1/J;f[E]+=se*Ge*be,f[E+1]+=Re*Ge*be,f[E+2]+=R*Ge*be*.2;var _e=.02+ce*.06;f[E]+=_.x*Pe*_e,f[E+1]+=_.y*Pe*_e;var xt=Pe*.15;f[E]+=(ce-.5)*xt,f[E+1]+=((U*48271&65535)/65535-.5)*xt}}var rt=m[E],Ft=m[E+1]+40,ut=m[E+2],$e=rt-S[E],ot=Ft-S[E+1],at=ut-S[E+2],zt=Math.sqrt($e*$e+ot*ot+at*at),Lt=(U*48271&65535)/65535,Dt=.003+Lt*.003,dt=1+Math.min(zt*.002,.5),je=Dt*dt;f[E]+=$e*je,f[E+1]+=ot*je,f[E+2]+=at*je;var vt=(U*16807&65535)/65535,ft=q*(.92+vt*.06);f[E]*=ft,f[E+1]*=ft,f[E+2]*=ft,S[E]+=f[E],S[E+1]+=f[E+1],S[E+2]+=f[E+2];var kt=Math.sqrt(Math.pow(S[E]-m[E],2)+Math.pow(S[E+1]-m[E+1],2)+Math.pow(S[E+2]-m[E+2],2));X[U]=.15+.55*(1-Math.min(kt*.005,1))+Math.sin(L*1.5+U*.01)*.05}F.geometry.attributes.position.needsUpdate=!0,F.geometry.attributes.alpha.needsUpdate=!0,F.geometry.attributes.velocity.needsUpdate=!0}}var ye=new THREE.Matrix4,Fe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),ze=new THREE.Vector3;function te(A,U){var E=i.domElement.getBoundingClientRect();if(!(E.width===0||E.height===0)&&(O.set((A-E.left)/E.width*2-1,-((U-E.top)/E.height)*2+1),$.setFromCamera(O,e),$.ray.intersectPlane(Fe,ze))){M.copy(I),F&&I.copy(ze).applyMatrix4(ye.copy(F.matrixWorld).invert()),_.subVectors(I,M);var ae=_.length();ae>15&&_.multiplyScalar(15/ae)}}function ee(A,U){var E=r.getBoundingClientRect();return A>=E.left&&A<=E.right&&U>=E.top&&U<=E.bottom}var k=r.querySelector("#logo-coords"),fe=r.querySelector("#logo-drag-label"),xe=!1;if(!n){var Te=function(A){H=A.clientX,j=A.clientY;var U=ee(A.clientX,A.clientY);if(U){w=!0,te(A.clientX,A.clientY);var E=r.getBoundingClientRect(),ae=Math.round(A.clientX-E.left),se=Math.round(A.clientY-E.top);k&&(k.textContent="X: "+ae+"PX    Y: "+se+"PX")}else w=!1,I.set(9999,9999,0);a&&(b+=(A.clientX-p)*.005,l+=(A.clientY-y)*.005,l=Math.max(-Math.PI/2,Math.min(Math.PI/2,l)),p=A.clientX,y=A.clientY)},Ee=function(A){ee(A.clientX,A.clientY)&&(a=!0,p=A.clientX,y=A.clientY)},de=function(){a=!1,b=0,l=0,u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2)};window.addEventListener("mousemove",Te),window.addEventListener("mousedown",Ee),window.addEventListener("mouseup",de)}function me(){for(var A=4e3,U=new THREE.BufferGeometry,E=new Float32Array(A*3),ae=new Float32Array(A*3),se=0;se<A;se++){E[se*3]=(Math.random()-.5)*2200,E[se*3+1]=(Math.random()-.5)*1800,E[se*3+2]=-200-Math.random()*1800;var Re=ne[Math.floor(Math.random()*ne.length)],R=.2+Math.random()*.3;ae[se*3]=Re.r*R,ae[se*3+1]=Re.g*R,ae[se*3+2]=Re.b*R}U.setAttribute("position",new THREE.BufferAttribute(E,3)),U.setAttribute("color",new THREE.BufferAttribute(ae,3));var W=document.createElement("canvas");W.width=W.height=32;var P=W.getContext("2d"),J=P.createRadialGradient(16,16,0,16,16,16);J.addColorStop(0,"rgba(255,255,255,1)"),J.addColorStop(.3,"rgba(255,255,255,0.6)"),J.addColorStop(.7,"rgba(255,255,255,0.15)"),J.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=J,P.fillRect(0,0,32,32);var le=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(W),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ce=new THREE.Points(U,le);return ce.userData={positions:E,count:A},t.add(ce),ce}var ve=null,Ae='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',qe=new THREE.Clock,Ce=!0,Ie=new IntersectionObserver(function(A){Ce=A[0].isIntersecting,A[0].isIntersecting&&!xe&&!n&&(xe=!0,k&&(k.style.transform="translateY(0)"),fe&&(fe.style.transform="translateY(0)"))},{threshold:.1});Ie.observe(r);var ge=!1,He=null,G=0;function Q(){if(ge=!0,clearTimeout(He),He=setTimeout(function(){ge=!1},150),!n){var A=wt();A.known&&(H=A.x,j=A.y);var U=ee(H,j);U?(w=!0,te(H,j)):(w=!1,I.set(9999,9999,0))}}window.addEventListener("scroll",Q,{passive:!0});var oe=null;function Ye(){if(oe=requestAnimationFrame(Ye),!!Ce){G++;var A=Math.min(qe.getDelta(),.05),U=qe.elapsedTime;if(n)u+=T*A;else{var E=b-u;E=E%(Math.PI*2),E>Math.PI&&(E-=Math.PI*2),E<-Math.PI&&(E+=Math.PI*2),u+=E*.12,d+=(l-d)*.12}if(F&&(F.rotation.x=d,F.rotation.y=u,F.position.y=-15),ve){for(var ae=ve.userData.positions,se=0;se<ve.userData.count;se++)ae[se*3+1]+=Math.sin(U*.2+se)*.05,ae[se*3]+=Math.cos(U*.15+se*.5)*.03;ve.geometry.attributes.position.needsUpdate=!0,ve.rotation.y+=1e-4,ve.position.x=-u*35*.35,ve.position.y=d*28*.35}c.position.x=300+Math.sin(U*.3)*100,c.position.y=350+Math.cos(U*.2)*80,x.intensity=2+Math.sin(U*.5)*.4,h.intensity=.8+Math.sin(U*.4+1)*.3,!(n&&ge&&G%4!==0)&&(he(A),i.render(t,e))}}var Me=!1;function Le(){return new Promise(function(A){requestAnimationFrame(function(){setTimeout(A,0)})})}return(async function(){if(await Promise.all([wn(N),et(Ae,Math.min(N,V))]),await Le(),!Me&&(re(),await Le(),!Me&&(s&&s.upload(),await Le(),!Me))){for(var U=0;U<3;U++)if(s&&s.compile(U),await Le(),Me)return;ve=n?null:me(),await we(Ae),await Le(),!Me&&(i.compile(t,e),await Le(),!Me&&Ye())}})(),function(){Me=!0,cancelAnimationFrame(oe),n||(window.removeEventListener("mousemove",Te),window.removeEventListener("mousedown",Ee),window.removeEventListener("mouseup",de)),window.removeEventListener("scroll",Q),clearTimeout(He),Ie.disconnect(),t.traverse(function(A){A.geometry&&A.geometry.dispose()}),lt("case",o),F=null}}function Tn(r){var n=new THREE.Scene,t=new THREE.PerspectiveCamera(50,1,1,5e3);t.position.set(0,0,700);var e=st("card",1080,1080),o=e.renderer,i=null;r.appendChild(o.domElement),n.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),n.add(s);var c=new THREE.PointLight(13931578,2.4,1200);c.position.set(-300,-100,300),n.add(c);var x=new THREE.PointLight(5913114,1.2,900);x.position.set(0,200,-300),n.add(x);var v=new THREE.PointLight(16750916,1.3,600);v.position.set(0,-250,200),n.add(v);var h=0,b=Math.PI*2/6,u=8e4,l=.03,d=.95,a=.005,p=12e4,y=null,T,O,$,C,I,M,_=0,w=!1,H=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function V(){var te=new THREE.BufferGeometry;T=new Float32Array(p*3),O=new Float32Array(p*3),$=new Float32Array(p*3),C=new Float32Array(p*3),I=new Float32Array(p),M=new Float32Array(p),te.setAttribute("position",new THREE.BufferAttribute(T,3)),te.setAttribute("color",new THREE.BufferAttribute(C,3)),te.setAttribute("size",new THREE.BufferAttribute(I,1)),te.setAttribute("alpha",new THREE.BufferAttribute(M,1)),te.setAttribute("velocity",new THREE.BufferAttribute(O,3));var ee=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,k=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=ct(e,p),i&&te.setAttribute("ref",i.refAttribute());var fe=i?i.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:ee,fragmentShader:k,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));y=new THREE.Points(te,fe),i&&(y.frustumCulled=!1),n.add(y)}function D(te,ee){return et(te,ee)}function q(te){_=te.length/4;for(var ee=0;ee<_;ee++){var k=ee*3,fe=ee*4,xe=te[fe],Te=te[fe+1],Ee=te[fe+2],de=te[fe+3];T[k]=xe,T[k+1]=Te+40,T[k+2]=Ee,O[k]=O[k+1]=O[k+2]=0,$[k]=xe,$[k+1]=Te,$[k+2]=Ee;var me=j[Math.floor(Math.random()*j.length)],ve=.7+Math.random()*.4;C[k]=me.r*ve,C[k+1]=me.g*ve,C[k+2]=me.b*ve,I[ee]=1.8+Math.random()*3.8,M[ee]=.3+(de||.7)*.75}i&&i.setPoints(te,_),y.geometry.setDrawRange(0,_),["position","color","size","alpha"].forEach(function(Ae){y.geometry.attributes[Ae].needsUpdate=!0}),w=!0}function K(te){return D(te,Math.min(p,u)).then(function(ee){ee.length&&y&&q(ee)})}function N(te){if(!(!w||!_)){if(H+=te,i){i.step(H,null);return}for(var ee=0;ee<_;ee++){var k=ee*3,fe=ee*1.37;O[k]+=Math.sin(H*.4+fe)*.008+Math.sin(H*1.1+fe*2.3)*.003,O[k+1]+=Math.cos(H*.35+fe*.7)*.008+Math.sin(H*.9+fe*1.5)*.004,O[k+2]+=Math.sin(H*.25+fe*1.1)*.004,O[k+1]-=l*.06,O[k]+=Math.sin(H*.25+T[k+1]*.008)*a*.6,O[k+2]+=Math.cos(H*.3+T[k]*.008)*a*.3;var xe=$[k],Te=$[k+1]+40,Ee=$[k+2],de=xe-T[k],me=Te-T[k+1],ve=Ee-T[k+2],Ae=Math.sqrt(de*de+me*me+ve*ve),qe=(ee*48271&65535)/65535,Ce=.003+qe*.003,Ie=1+Math.min(Ae*.002,.5),ge=Ce*Ie;O[k]+=de*ge,O[k+1]+=me*ge,O[k+2]+=ve*ge;var He=(ee*16807&65535)/65535,G=d*(.92+He*.06);O[k]*=G,O[k+1]*=G,O[k+2]*=G,T[k]+=O[k],T[k+1]+=O[k+1],T[k+2]+=O[k+2];var Q=Math.sqrt(Math.pow(T[k]-$[k],2)+Math.pow(T[k+1]-$[k+1],2)+Math.pow(T[k+2]-$[k+2],2));M[ee]=.15+.55*(1-Math.min(Q*.005,1))+Math.sin(H*1.5+ee*.01)*.05}y.geometry.attributes.position.needsUpdate=!0,y.geometry.attributes.alpha.needsUpdate=!0,y.geometry.attributes.velocity.needsUpdate=!0}}V();for(var F=4e3,S=new THREE.BufferGeometry,f=new Float32Array(F*3),m=new Float32Array(F*3),g=0;g<F;g++){f[g*3]=(Math.random()-.5)*2200,f[g*3+1]=(Math.random()-.5)*1800,f[g*3+2]=-200-Math.random()*1800;var Y=j[Math.floor(Math.random()*j.length)],X=.2+Math.random()*.3;m[g*3]=Y.r*X,m[g*3+1]=Y.g*X,m[g*3+2]=Y.b*X}S.setAttribute("position",new THREE.BufferAttribute(f,3)),S.setAttribute("color",new THREE.BufferAttribute(m,3));var z=document.createElement("canvas");z.width=z.height=32;var B=z.getContext("2d"),L=B.createRadialGradient(16,16,0,16,16,16);L.addColorStop(0,"rgba(255,255,255,1)"),L.addColorStop(.3,"rgba(255,255,255,0.6)"),L.addColorStop(.7,"rgba(255,255,255,0.15)"),L.addColorStop(1,"rgba(255,255,255,0)"),B.fillStyle=L,B.fillRect(0,0,32,32);var ne=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(z),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),re=new THREE.Points(S,ne);n.add(re);var ie='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';K(ie);var Z=new THREE.Clock,we=!1,he=new IntersectionObserver(function(te){we=te[0].isIntersecting},{threshold:0});he.observe(r);var ye=r.querySelectorAll("#logo-coords, #logo-drag-label");ye.forEach(function(te){te.parentElement.style.display="none"});var Fe=null;function ze(){if(Fe=requestAnimationFrame(ze),!!we){var te=Math.min(Z.getDelta(),.05),ee=Z.elapsedTime;h+=b*te,y&&(y.rotation.y=h,y.position.y=5,y.scale.setScalar(.85));for(var k=0;k<F;k++)f[k*3+1]+=Math.sin(ee*.2+k)*.05,f[k*3]+=Math.cos(ee*.15+k*.5)*.03;S.attributes.position.needsUpdate=!0,re.rotation.y+=1e-4,re.position.x=-h*35*.35,s.position.x=300+Math.sin(ee*.3)*100,s.position.y=350+Math.cos(ee*.2)*80,c.intensity=2+Math.sin(ee*.5)*.4,v.intensity=.8+Math.sin(ee*.4+1)*.3,N(te),o.render(n,t)}}return ze(),function(){cancelAnimationFrame(Fe),he.disconnect(),n.traverse(function(te){te.geometry&&te.geometry.dispose()}),lt("card",e),y=null}}var An="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Cn(r){let n=r.querySelector("#logo-canvas-container");if(!n)return;let t=!!n.closest('[data-flip-element="target"]');function e(){let o=!1,i=null;return mt(An).then(function(){o||(i=t?Jr(n):Sn(n))}),function(){o=!0,i&&i()}}return t?e():it(n,e)}function Mn(r){let n=r.querySelector("#axion-card");if(n)return it(n,function(){let t=!1,e=null;return mt(An).then(function(){t||(e=Tn(n))}),function(){t=!0,e&&e()}})}function Jr(r){var n="ontouchstart"in window||navigator.maxTouchPoints>0,t=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=st("home",1920,1080),i=o.renderer,s=null;r.appendChild(i.domElement),t.add(new THREE.AmbientLight(2760464,1));var c=new THREE.PointLight(16107370,3,1400);c.position.set(300,350,400),t.add(c);var x=new THREE.PointLight(13931578,2.4,1200);x.position.set(-300,-100,300),t.add(x);var v=new THREE.PointLight(5913114,1.2,900);v.position.set(0,200,-300),t.add(v);var h=new THREE.PointLight(16750916,1.3,600);h.position.set(0,-250,200),t.add(h);var b=0,u=0,l=0,d=0,a=!1,p=0,y=0,T=Math.PI*2/6,O=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,C=120,I=new THREE.Vector3(9999,9999,0),M=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3,w=!1,H=0,j=0,V=8e4,D=.03,q=.95,K=.005,N=12e4,F=null,S,f,m,g,Y,X,z=0,B=!1,L=!1,ne=0,re=0,ie=null,Z=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function we(){var R=new THREE.BufferGeometry;S=new Float32Array(N*3),f=new Float32Array(N*3),m=new Float32Array(N*3),g=new Float32Array(N*3),Y=new Float32Array(N),X=new Float32Array(N),R.setAttribute("position",new THREE.BufferAttribute(S,3)),R.setAttribute("color",new THREE.BufferAttribute(g,3)),R.setAttribute("size",new THREE.BufferAttribute(Y,1)),R.setAttribute("alpha",new THREE.BufferAttribute(X,1)),R.setAttribute("velocity",new THREE.BufferAttribute(f,3));var W=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,P=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;s=ct(o,N),s&&R.setAttribute("ref",s.refAttribute());var J=s?s.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:W,fragmentShader:P,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));F=new THREE.Points(R,J),s&&(F.frustumCulled=!1),t.add(F)}function he(R,W){return et(R,W)}function ye(R){z=R.length/4;for(var W=0;W<z;W++){var P=W*3,J=W*4,le=R[J],ce=R[J+1],De=R[J+2],Pe=R[J+3];S[P]=le,S[P+1]=ce+40,S[P+2]=De,f[P]=f[P+1]=f[P+2]=0,m[P]=le,m[P+1]=ce,m[P+2]=De;var Ue=Z[Math.floor(Math.random()*Z.length)],be=.7+Math.random()*.4;g[P]=Ue.r*be,g[P+1]=Ue.g*be,g[P+2]=Ue.b*be,Y[W]=1.8+Math.random()*3.8,X[W]=.3+(Pe||.7)*.75}s&&s.setPoints(R,z),F.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(Ge){F.geometry.attributes[Ge].needsUpdate=!0}),B=!0,L=!1,ne=1}function Fe(R){return he(R,Math.min(N,V)).then(function(W){W.length&&F&&ye(W)})}function ze(R){if(!(!B||!z)){if(re+=R,s){s.step(re,w&&Q==="interactive"?{pos:I,vel:_,radius:C}:null);return}for(var W=0;W<z;W++){var P=W*3,J=W*1.37;if(f[P]+=Math.sin(re*.4+J)*.008+Math.sin(re*1.1+J*2.3)*.003,f[P+1]+=Math.cos(re*.35+J*.7)*.008+Math.sin(re*.9+J*1.5)*.004,f[P+2]+=Math.sin(re*.25+J*1.1)*.004,f[P+1]-=D*.06,f[P]+=Math.sin(re*.25+S[P+1]*.008)*K*.6,f[P+2]+=Math.cos(re*.3+S[P]*.008)*K*.3,w&&Q==="interactive"){var le=S[P]-I.x,ce=S[P+1]-I.y,De=S[P+2]-I.z,Pe=le*le+ce*ce+De*De,Ue=C*C;if(Pe<Ue&&Pe>.25){var be=Math.sqrt(Pe),Ge=be/C,_e=(W*2654435761&65535)/65535,xt=.6+_e*.8,rt=Math.pow(1-Ge,1.5+_e),Ft=1+Math.min(_.length()*.12,1),ut=rt*xt*1.2*Ft,$e=1/be;f[P]+=le*$e*ut,f[P+1]+=ce*$e*ut,f[P+2]+=De*$e*ut*.2;var ot=.02+_e*.06;f[P]+=_.x*rt*ot,f[P+1]+=_.y*rt*ot;var at=rt*.15;f[P]+=(_e-.5)*at,f[P+1]+=((W*48271&65535)/65535-.5)*at}}var zt=m[P],Lt=m[P+1]+40,Dt=m[P+2],dt=zt-S[P],je=Lt-S[P+1],vt=Dt-S[P+2],ft=Math.sqrt(dt*dt+je*je+vt*vt),kt=(W*48271&65535)/65535,Er=.003+kt*.003,Sr=1+Math.min(ft*.002,.5),It=Er*Sr;f[P]+=dt*It,f[P+1]+=je*It,f[P+2]+=vt*It;var Tr=(W*16807&65535)/65535,Ht=q*(.92+Tr*.06);f[P]*=Ht,f[P+1]*=Ht,f[P+2]*=Ht,S[P]+=f[P],S[P+1]+=f[P+1],S[P+2]+=f[P+2];var Ar=Math.sqrt(Math.pow(S[P]-m[P],2)+Math.pow(S[P+1]-m[P+1],2)+Math.pow(S[P+2]-m[P+2],2));X[W]=.15+.55*(1-Math.min(Ar*.005,1))+Math.sin(re*1.5+W*.01)*.05}F.geometry.attributes.position.needsUpdate=!0,F.geometry.attributes.alpha.needsUpdate=!0,F.geometry.attributes.velocity.needsUpdate=!0}}var te=new THREE.Matrix4,ee=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),k=new THREE.Vector3;function fe(R,W){var P=i.domElement.getBoundingClientRect();if(!(P.width===0||P.height===0)&&(O.set((R-P.left)/P.width*2-1,-((W-P.top)/P.height)*2+1),$.setFromCamera(O,e),$.ray.intersectPlane(ee,k))){M.copy(I),F&&I.copy(k).applyMatrix4(te.copy(F.matrixWorld).invert()),_.subVectors(I,M);var J=_.length();J>15&&_.multiplyScalar(15/J)}}var xe=null;function Te(){return xe||(xe=r.closest('[data-flip-element="target"]')||r),xe}function Ee(R,W){var P=Te().getBoundingClientRect();return R>=P.left&&R<=P.right&&W>=P.top&&W<=P.bottom}var de=r.querySelector("#logo-coords"),me=r.querySelector("#logo-drag-label"),ve=!1;function Ae(R){if(H=R.clientX,j=R.clientY,n||Q!=="interactive"){w=!1,I.set(9999,9999,0);return}var W=Ee(R.clientX,R.clientY);if(W){w=!0,fe(R.clientX,R.clientY);var P=Te().getBoundingClientRect(),J=Math.round(R.clientX-P.left),le=Math.round(R.clientY-P.top);de&&(de.textContent="X: "+J+"PX    Y: "+le+"PX")}else w=!1,I.set(9999,9999,0);a&&(b+=(R.clientX-p)*.005,l+=(R.clientY-y)*.005,l=Math.max(-Math.PI/2,Math.min(Math.PI/2,l)),p=R.clientX,y=R.clientY)}function qe(R){n||Q!=="interactive"||Ee(R.clientX,R.clientY)&&(a=!0,p=R.clientX,y=R.clientY)}function Ce(){n||(a=!1,b=0,l=0,u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2))}window.addEventListener("mousemove",Ae),window.addEventListener("mousedown",qe),window.addEventListener("mouseup",Ce);function Ie(){for(var R=4e3,W=new THREE.BufferGeometry,P=new Float32Array(R*3),J=new Float32Array(R*3),le=0;le<R;le++){P[le*3]=(Math.random()-.5)*2200,P[le*3+1]=(Math.random()-.5)*1800,P[le*3+2]=-200-Math.random()*1800;var ce=Z[Math.floor(Math.random()*Z.length)],De=.2+Math.random()*.3;J[le*3]=ce.r*De,J[le*3+1]=ce.g*De,J[le*3+2]=ce.b*De}W.setAttribute("position",new THREE.BufferAttribute(P,3)),W.setAttribute("color",new THREE.BufferAttribute(J,3));var Pe=document.createElement("canvas");Pe.width=Pe.height=32;var Ue=Pe.getContext("2d"),be=Ue.createRadialGradient(16,16,0,16,16,16);be.addColorStop(0,"rgba(255,255,255,1)"),be.addColorStop(.3,"rgba(255,255,255,0.6)"),be.addColorStop(.7,"rgba(255,255,255,0.15)"),be.addColorStop(1,"rgba(255,255,255,0)"),Ue.fillStyle=be,Ue.fillRect(0,0,32,32);var Ge=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(Pe),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),_e=new THREE.Points(W,Ge);return _e.userData={positions:P,count:R},t.add(_e),_e}we();var ge=Ie(),He='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Fe(He);var G=new THREE.Clock,Q="spin",oe=null;function Ye(){if(n){Q="spin";return}if(oe===null){var R=document.querySelector(".scaling-element-video");oe=R&&getComputedStyle(R).display!=="none"}if(!oe){Q="spin";return}var W=window._flipProgress||0;W>.85?Q="interactive":W>.7?Q="transition":Q="spin"}var Me="spin",Le=!0,A=new IntersectionObserver(function(R){Le=R[0].isIntersecting},{threshold:0});A.observe(r);var U=!1,E=null,ae=0;function se(){U=!0,clearTimeout(E),E=setTimeout(function(){U=!1},150);var R=wt();R.known&&(H=R.x,j=R.y);var W=Ee(H,j);W?(w=!0,fe(H,j)):(w=!1,I.set(9999,9999,0))}window.addEventListener("scroll",se,{passive:!0});function Re(){if(ie=requestAnimationFrame(Re),!!Le){ae++;var R=Math.min(G.getDelta(),.05),W=G.elapsedTime;Ye(),Me==="interactive"&&Q!=="interactive"&&(w=!1,I.set(9999,9999,0),a=!1);var P=Q==="transition"||Q==="interactive";if(P&&!ve?(ve=!0,me&&(me.style.transform="translateY(0)"),de&&(de.style.transform="translateY(0)")):!P&&ve&&(ve=!1,me&&(me.style.transform="translateY(100%)"),de&&(de.style.transform="translateY(100%)")),Me=Q,w&&!Ee(H,j)&&(w=!1,I.set(9999,9999,0)),Q==="spin")u+=T*R,d+=(0-d)*.05;else if(Q==="transition")u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),u+=(0-u)*.025,d+=(0-d)*.025;else{var J=b-u;J=J%(Math.PI*2),J>Math.PI&&(J-=Math.PI*2),J<-Math.PI&&(J+=Math.PI*2),u+=J*.12,d+=(l-d)*.12}F&&(F.rotation.x=d,F.rotation.y=u,F.scale.setScalar(1),F.position.y=-15);for(var le=ge.userData.positions,ce=0;ce<ge.userData.count;ce++)le[ce*3+1]+=Math.sin(W*.2+ce)*.05,le[ce*3]+=Math.cos(W*.15+ce*.5)*.03;ge.geometry.attributes.position.needsUpdate=!0,ge.rotation.y+=1e-4,ge.position.x=-u*35*.35,ge.position.y=d*28*.35,c.position.x=300+Math.sin(W*.3)*100,c.position.y=350+Math.cos(W*.2)*80,x.intensity=2+Math.sin(W*.5)*.4,h.intensity=.8+Math.sin(W*.4+1)*.3,!(n&&U&&ae%4!==0)&&(ze(R),i.render(t,e))}}return Re(),function(){cancelAnimationFrame(ie),window.removeEventListener("mousemove",Ae),window.removeEventListener("mousedown",qe),window.removeEventListener("mouseup",Ce),window.removeEventListener("scroll",se),clearTimeout(E),A.disconnect(),t.traverse(function(R){R.geometry&&R.geometry.dispose()}),lt("home",o),F=null}}function Rn(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;pe.stop();let t=n.querySelector("[data-load-bg]"),e=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),i=Array.from(n.querySelectorAll("[data-load-text]")),s=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),c=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(s.length&&c.set(s,{autoAlpha:1},0),i.length>=2){let x=new SplitText(i[0],{type:"lines,chars",mask:"lines"}),v=new SplitText(i[1],{type:"lines,chars",mask:"lines"});gsap.set([x.chars,v.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),c.to(x.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),c.to(x.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),c.to(v.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),c.to(v.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return c}var Se={duration:.8,ease:"expo.out"},Nt=.08,Qr={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Fn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function zn(r,n){var t=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+t+")":r==="up"?"inset("+t+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+t+" 0%)":"inset(0% "+t+" 0% 0%)"}function eo(r,n){var t=document.createElement("div");return t.className="highlight-marker-bar",Object.assign(t.style,{backgroundColor:r,transformOrigin:n}),t}function Ln(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var t=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",s=o.getAttribute("data-marker-theme")||"#000000",c=o.getAttribute("data-marker-scroll-start")||"top 90%",x=s.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(s).trim()||s,v=Fn[i]||Fn.right,h=Qr[o.getAttribute("data-highlight-marker-reveal")]||null;h&&(x=h.bar);var b=o.closest("[data-cursor-label]"),u={timeline:null,scrollTrigger:null,split:null,listeners:[]},l=!1,d=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",autoSplit:!0,onSplit:function(a){u.timeline&&u.timeline.kill(),u.scrollTrigger&&u.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(M){M.remove()}),u.listeners.forEach(function(M){M.el.removeEventListener(M.type,M.fn)}),u.listeners=[],l=!1;var p=a.lines,y=gsap.timeline({paused:!0,onComplete:function(){l=!0}});if(p.forEach(function(M,_){gsap.set(M,{position:"relative",overflow:"hidden"});var w=eo(x,v.origin);gsap.set(w,{[v.prop]:0}),M.appendChild(w),h&&(gsap.set(M,{zIndex:0,color:h.text}),gsap.set(w,{zIndex:-1})),y.to(w,{[v.prop]:1,duration:Se.duration,ease:Se.ease},_*Nt);var H=function(){l&&(gsap.to(w,{[v.prop]:0,duration:Se.duration,ease:Se.ease}),h&&gsap.to(M,{color:h.hoverText,duration:Se.duration,ease:Se.ease}))},j=function(){l&&(gsap.to(w,{[v.prop]:1,duration:Se.duration,ease:Se.ease}),h&&gsap.to(M,{color:h.text,duration:Se.duration,ease:Se.ease}))};!h&&e&&(M.addEventListener("mouseenter",H),M.addEventListener("mouseleave",j),u.listeners.push({el:M,type:"mouseenter",fn:H},{el:M,type:"mouseleave",fn:j}))}),u.timeline=y,b){y.kill();var T=o.querySelectorAll(".highlight-marker-bar");gsap.set(p,{clipPath:zn(i,0)});var O=function(M){gsap.to(T,{[v.prop]:M,duration:Se.duration,ease:Se.ease,stagger:Nt,overwrite:!0}),gsap.to(p,{clipPath:zn(i,M),duration:Se.duration,ease:Se.ease,stagger:Nt,overwrite:!0})},$=function(){O(1)},C=function(){O(0)};b.addEventListener("cursorlabel:enter",$),b.addEventListener("cursorlabel:leave",C),u.listeners.push({el:b,type:"cursorlabel:enter",fn:$},{el:b,type:"cursorlabel:leave",fn:C});return}var I=ScrollTrigger.create({trigger:o,start:c,once:!0,onEnter:function(){y.play()}});u.scrollTrigger=I}});u.split=d,t.push(u)}),function(){t.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Dn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,t=.4,e=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),s=r.querySelectorAll("[data-cursor-marquee-text]");if(!s.length)return;let c=gsap.quickTo(o,"x",{duration:t,ease:"power3"}),x=gsap.quickTo(o,"y",{duration:t,ease:"power3"}),v=null,h=b=>{c(b.clientX),x(b.clientY)};return window.addEventListener("pointermove",h,{passive:!0}),s.forEach(b=>{b.addEventListener("mouseenter",()=>{v&&clearTimeout(v);let u=b.getAttribute("data-cursor-marquee-text")||"",l=(u.length||1)/e;i.forEach(d=>{d.textContent=u,d.style.animationPlayState="running",d.style.animationDuration=l+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),b.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),v&&clearTimeout(v),v=setTimeout(()=>{i.forEach(u=>{u.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",h),clearTimeout(v),gsap.killTweensOf(o)}}function kn(r){let n=[...r.querySelectorAll("video[autoplay]")].filter(o=>!o.closest("[data-bunny-player-init]"));if(!n.length)return;let t=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let s=i.target;i.isIntersecting?t(s):s.paused||s.pause()})},{rootMargin:"100% 0px"});return n.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function In(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),t=r.querySelector("[data-flip-element='target']");if(n.length<2||!t)return;let e;function o(){e&&(e.kill(),gsap.set(t,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(c){window._flipProgress=c.progress}}}),n.forEach(function(c,x){let v=x+1;if(v<n.length){let h=n[v],b=h.getBoundingClientRect(),u=c.getBoundingClientRect(),l=b.top+window.pageYOffset+h.offsetHeight/2,d=u.top+window.pageYOffset+c.offsetHeight/2,a=l-d;e.add(Flip.fit(t,h,{duration:a,ease:"none"}))}})}o();let i,s=function(){clearTimeout(i),!Ot()&&(i=setTimeout(function(){Ot()||o()},100))};return window.addEventListener("resize",s),function(){clearTimeout(i),window.removeEventListener("resize",s),e&&e.kill(),window._flipProgress=0}}var to="150%";function no(r){let n=[];return r.querySelectorAll("textPath").forEach(function(t){let e=t.textContent;t.textContent="";for(let o of e){if(o===" "){t.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,t.append(i),n.push(i)}}),n}var Tt=new WeakMap;function Hn(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let t=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!t.length)return function(){};let e=t.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(s){return s.textContent})}),o=t.map(no);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),Tt.set(r,{wrap:n,lines:t,lineChars:o}),function(){Tt.delete(r),t.forEach(function(i,s){i.querySelectorAll("textPath").forEach(function(c,x){c.textContent=e[s][x]})})}}function Un(r,n){return r.lines.forEach(function(t,e){let o=r.lineChars[e];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(t.dataset.at)||0)*.7)}),n}function _n(r,n){let t=Tt.get(r);return t&&n.contains(t.wrap)?Un(t,gsap.timeline()):null}function On(r){let n=Tt.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let t=Un(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+to,pin:!0,scrub:!0}}));return function(){t.scrollTrigger&&t.scrollTrigger.kill(!0),t.kill()}}var We=170,$t=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Vn="sine.inOut",Bn={start:"top 25%"},Xt={duration:510,stagger:40},oo=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],At={duration:935,ease:"sine.in"},ht={at:.6,duration:170,stagger:40,ease:"expo.out"},ao=100,Yt=1190,qn="http://www.w3.org/2000/svg",jt=new WeakMap;function Gn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),t=n&&n.querySelector('[data-scroll-driven="stage"]');if(!t||getComputedStyle(n).display==="none")return function(){};let e=document.createElementNS(qn,"svg");e.setAttribute("viewBox","0 0 1360 680"),e.setAttribute("aria-hidden","true"),e.setAttribute("preserveAspectRatio","none"),e.style.cssText="display:block;width:100%;height:100%;overflow:visible";let o=document.createElementNS(qn,"path");o.setAttribute("fill","currentColor"),e.appendChild(o),t.appendChild(e);let i=document.createElement("div");i.style.cssText="position:absolute;inset:0;background:#fff;pointer-events:none;clip-path:circle(0px at 75% 50%)",t.appendChild(i);let s=$t.map(([,u])=>({x:u[0]*We,y:-We,o:u.length===2})),c={v:0},x={v:0};function v(){let u="";for(let d=0;d<s.length;d++){let a=s[d],p=a.o&&c.v>0,y=p?a.y-c.v:Math.max(a.y,0),T=(p?a.y-c.v:a.y)+We;T-y<.01||(u+="M"+a.x.toFixed(2)+" "+y.toFixed(2)+"H"+(a.x+We).toFixed(2)+"V"+T.toFixed(2)+"H"+a.x.toFixed(2)+"Z")}o.setAttribute("d",u);let l=x.v*Math.hypot(t.clientWidth*.75,t.clientHeight*.5)*1.01;i.style.clipPath="circle("+l.toFixed(1)+"px at 75% 50%)"}v();let h=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(u){return SplitText.create(u,{type:"lines",mask:"lines"})}),b=h.flatMap(function(u){return u.lines});return gsap.set(b,{yPercent:110}),jt.set(r,{wrap:n,stage:t,blocks:s,lift:c,white:x,omLines:b,render:v}),function(){jt.delete(r),gsap.killTweensOf(s.concat(c,x,b)),e.remove(),i.remove(),h.forEach(function(u){u.revert()})}}function Wn(r){let n=jt.get(r);if(!n)return function(){};let t=gsap.timeline({paused:!0,onUpdate:n.render}),e=_n(r,n.wrap),o=0,i=1;function s(){let v=n.stage.getBoundingClientRect();i=v.width/1360;let h=v.height/680;o=parseFloat(Bn.start.split(" ")[1])/100*window.innerHeight/i,t.clear(),$t.forEach(function([a,p],y){t.fromTo(n.blocks[y],{y:-We},{y:a*We,duration:o+Xt.duration-3*Xt.stagger,ease:Vn,immediateRender:!1},p[0]*Xt.stagger)});let b=gsap.timeline();oo.forEach(function(a,p){$t.forEach(function([y,T],O){if(T.length<p+2||T[p]===T[p+1])return;let[$,C]=a.cols[T[p+1]];(p?b:t).fromTo(n.blocks[O],{x:T[p]*We},{x:T[p+1]*We,duration:C,ease:Vn,immediateRender:!1},(p?0:o)+a.at+$)})});let u=4*We+Math.max(0,window.innerHeight-v.height)/h+20,l=u*h/i;t.fromTo(n.lift,{v:0},{v:u,duration:l,ease:"none",immediateRender:!1},o+Yt),t.add(b,o+Yt+l);let d=o+Yt+l+b.duration();t.fromTo(n.white,{v:0},{v:1,duration:At.duration,ease:At.ease,immediateRender:!1},d),n.omLines.length&&t.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:ht.duration,stagger:ht.stagger,ease:ht.ease,immediateRender:!1},d+ht.at*At.duration),e&&(e.duration(1.5*window.innerHeight/i),t.add(e,d+ht.at*At.duration+ao))}s(),ScrollTrigger.addEventListener("refreshInit",s);let c=ScrollTrigger.create({trigger:n.wrap,start:"top top",end:()=>"+="+(t.duration()-o)*i,pin:!0}),x=ScrollTrigger.create({animation:t,trigger:n.wrap,start:Bn.start,end:()=>"+="+t.duration()*i,scrub:!0});return function(){ScrollTrigger.removeEventListener("refreshInit",s),x.kill(),c.kill(!0),t.kill()}}function Kt(r){var n=[];function t(l,d,a,p){l.addEventListener(d,a,p),n.push(function(){l.removeEventListener(d,a,p)})}r.querySelectorAll("[data-bunny-player-init]").forEach(function(l){var d=l.getAttribute("data-player-src");if(!d)return;var a=l.querySelector("video");if(!a)return;try{a.pause()}catch(G){}try{a.removeAttribute("src"),a.load()}catch(G){}function p(G){l.getAttribute("data-player-status")!==G&&l.setAttribute("data-player-status",G)}function y(G){a.muted=!!G,l.setAttribute("data-player-muted",a.muted?"true":"false")}function T(G){l.setAttribute("data-player-fullscreen",G?"true":"false")}function O(G){l.setAttribute("data-player-activated",G?"true":"false")}l.hasAttribute("data-player-activated")||O(!1);var $=l.querySelector("[data-player-timeline]"),C=l.querySelector("[data-player-progress]"),I=l.querySelector("[data-player-buffered]"),M=l.querySelector("[data-player-timeline-handle]"),_=l.querySelectorAll("[data-player-time-duration]"),w=l.querySelectorAll("[data-player-time-progress]"),H=l.getAttribute("data-player-update-size"),j=l.getAttribute("data-player-lazy"),V=j==="true",D=j==="meta",q=l.getAttribute("data-player-autoplay")==="true",K=l.getAttribute("data-player-muted")==="true",N=!1;q?(y(!0),a.loop=!0):y(K),a.setAttribute("muted",""),a.setAttribute("playsinline",""),a.setAttribute("webkit-playsinline",""),a.playsInline=!0,typeof a.disableRemotePlayback!="undefined"&&(a.disableRemotePlayback=!0),q&&(a.autoplay=!1);var F=!!a.canPlayType("application/vnd.apple.mpegurl"),S=F&&"ManagedMediaSource"in window,f=!!(window.Hls&&Hls.isSupported())&&!S;if(H==="true"&&!D&&!V){var m=a.preload;a.preload="metadata";var g=function(){v(l,H,a.videoWidth,a.videoHeight),a.removeEventListener("loadedmetadata",g),a.preload=m||""};t(a,"loadedmetadata",g,{once:!0}),a.src=d}function Y(){u(d,f).then(function(G){G.width&&G.height&&v(l,H,G.width,G.height),_.length&&isFinite(G.duration)&&G.duration>0&&i(_,o(G.duration)),x(l,N)})}var X=!1,z=!1,B="";function L(){if(!X){if(X=!0,l._hls){try{l._hls.destroy()}catch(Q){}l._hls=null}if(S)a.preload=V||D?"auto":a.preload,a.src=d,t(a,"loadedmetadata",function(){x(l,N),H==="true"&&v(l,H,a.videoWidth,a.videoHeight),_.length&&i(_,o(a.duration))},{once:!0});else if(f){var G=new Hls({maxBufferLength:10});G.attachMedia(a),G.on(Hls.Events.MEDIA_ATTACHED,function(){G.loadSource(d)}),G.on(Hls.Events.MANIFEST_PARSED,function(){if(x(l,N),H==="true"){var Q=G.levels||[],oe=s(Q);oe&&oe.width&&oe.height&&v(l,H,oe.width,oe.height)}}),G.on(Hls.Events.LEVEL_LOADED,function(Q,oe){oe&&oe.details&&isFinite(oe.details.totalduration)&&_.length&&i(_,o(oe.details.totalduration))}),l._hls=G}else a.src=d}}D?(Y(),a.preload="none"):V?a.preload="none":L();function ne(){z=!0,a.paused||a.ended?((V||D)&&!X&&L(),N=!0,B="",p("loading"),c(a)):(B="manual",a.pause())}function re(){a.muted=!a.muted,l.setAttribute("data-player-muted",a.muted?"true":"false")}function ie(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function Z(){if(l.requestFullscreen)return l.requestFullscreen();if(a.requestFullscreen)return a.requestFullscreen();if(a.webkitSupportsFullscreen&&typeof a.webkitEnterFullscreen=="function")return a.webkitEnterFullscreen()}function we(){if(document.exitFullscreen)return document.exitFullscreen();if(document.webkitExitFullscreen)return document.webkitExitFullscreen();if(a.webkitDisplayingFullscreen&&typeof a.webkitExitFullscreen=="function")return a.webkitExitFullscreen()}function he(){ie()||a.webkitDisplayingFullscreen?we():Z()}t(document,"fullscreenchange",function(){T(ie())}),t(document,"webkitfullscreenchange",function(){T(ie())}),t(a,"webkitbeginfullscreen",function(){T(!0)}),t(a,"webkitendfullscreen",function(){T(!1)}),t(l,"click",function(G){var Q=G.target.closest("[data-player-control]");if(!(!Q||!l.contains(Q))){var oe=Q.getAttribute("data-player-control");oe==="play"||oe==="pause"||oe==="playpause"?ne():oe==="mute"?re():oe==="fullscreen"&&he()}});function ye(){_.length&&i(_,o(a.duration)),w.length&&i(w,o(a.currentTime))}t(a,"timeupdate",ye),t(a,"loadedmetadata",function(){ye(),h(l,H,a)}),t(a,"loadeddata",function(){h(l,H,a)}),t(a,"playing",function(){h(l,H,a)}),t(a,"durationchange",ye);var Fe;function ze(){if(a.duration){var G=a.currentTime/a.duration*100;C&&(C.style.transform="translateX("+(-100+G)+"%)"),M&&(M.style.left=G+"%")}}function te(){ze(),!a.paused&&!a.ended&&(Fe=requestAnimationFrame(te))}function ee(){if(!(!I||!a.duration||!a.buffered.length)){var G=a.buffered.end(a.buffered.length-1),Q=G/a.duration*100;I.style.transform="translateX("+(-100+Q)+"%)"}}if(t(a,"progress",ee),t(a,"loadedmetadata",ee),t(a,"durationchange",ee),t(a,"play",function(){O(!0),cancelAnimationFrame(Fe),te(),p("playing")}),t(a,"playing",function(){N=!1,p("playing")}),t(a,"pause",function(){N=!1,cancelAnimationFrame(Fe),ze(),p("paused")}),t(a,"waiting",function(){p("loading")}),t(a,"canplay",function(){x(l,N)}),t(a,"ended",function(){N=!1,cancelAnimationFrame(Fe),ze(),p("paused"),O(!1)}),$){let G=function(A){de||(de=$.getBoundingClientRect());var U=(A-de.left)/de.width;return U<0&&(U=0),U>1&&(U=1),U},Q=function(A){if(a.duration){var U=A*100;C&&(C.style.transform="translateX("+(-100+U)+"%)"),M&&(M.style.left=U+"%"),w.length&&i(w,o(A*a.duration))}},oe=function(A){a.duration&&(A-Te<Ee||(Te=A,a.currentTime=xe))},Ye=function(A){if(a.duration){k=!0,fe=!a.paused&&!a.ended,fe&&a.pause(),l.setAttribute("data-timeline-drag","true"),de=$.getBoundingClientRect();var U=G(A.clientX);xe=U*a.duration,Q(U),oe(performance.now()),$.setPointerCapture&&$.setPointerCapture(A.pointerId),window.addEventListener("pointermove",Me,{passive:!1}),window.addEventListener("pointerup",Le,{passive:!0}),A.preventDefault()}},Me=function(A){if(k){var U=G(A.clientX);xe=U*a.duration,Q(U),oe(performance.now()),A.preventDefault()}},Le=function(){k&&(k=!1,l.setAttribute("data-timeline-drag","false"),de=null,a.currentTime=xe,fe?c(a):(ze(),ye()),window.removeEventListener("pointermove",Me),window.removeEventListener("pointerup",Le))};var k=!1,fe=!1,xe=0,Te=0,Ee=180,de=null;t(window,"resize",function(){k||(de=null)}),t($,"pointerdown",Ye,{passive:!1}),M&&t(M,"pointerdown",Ye,{passive:!1})}var me,ve=3e3;function Ae(G){l.getAttribute("data-player-hover")!==G&&l.setAttribute("data-player-hover",G)}function qe(){clearTimeout(me),me=setTimeout(function(){Ae("idle")},ve)}function Ce(){Ae("active"),qe()}t(l,"pointerdown",Ce),t(document,"fullscreenchange",Ce),t(document,"webkitfullscreenchange",Ce);var Ie=!1;function ge(G){var Q=l.getBoundingClientRect();G.clientX>=Q.left&&G.clientX<=Q.right&&G.clientY>=Q.top&&G.clientY<=Q.bottom&&Ce()}if(t(l,"pointerenter",function(){Ce(),Ie||(Ie=!0,t(window,"pointermove",ge,{passive:!0}))}),t(l,"pointerleave",function(){Ae("idle"),clearTimeout(me),Ie&&(Ie=!1,window.removeEventListener("pointermove",ge))}),q){var He=new IntersectionObserver(function(G){G.forEach(function(Q){var oe=Q.isIntersecting&&Q.intersectionRatio>0;oe?((V||D)&&!X&&L(),a.paused?(B="",N=!0,p("loading"),c(a)):p("playing")):!a.paused&&!a.ended&&(B="io",a.pause(),p("paused"))})},{threshold:.1});He.observe(l)}n.push(function(){if(cancelAnimationFrame(Fe),clearTimeout(me),He&&He.disconnect(),l._hls){try{l._hls.destroy()}catch(G){}l._hls=null}try{a.pause(),a.removeAttribute("src"),a.load()}catch(G){}})});function e(l){return(l<10?"0":"")+l}function o(l){if(!isFinite(l)||l<0)return"00:00";var d=Math.floor(l),a=Math.floor(d/3600),p=Math.floor(d%3600/60),y=d%60;return a>0?a+":"+e(p)+":"+e(y):e(p)+":"+e(y)}function i(l,d){l.forEach(function(a){a.textContent=d})}function s(l){return!l||!l.length?null:l.reduce(function(d,a){return(a.width||0)>(d.width||0)?a:d},l[0])}function c(l){var d=l.play();d&&typeof d.then=="function"&&d.catch(function(){})}function x(l,d){!d&&l.getAttribute("data-player-activated")!=="true"&&l.getAttribute("data-player-status")==="idle"&&l.setAttribute("data-player-status","ready")}function v(l,d,a,p){if(!(d!=="true"||!a||!p)){var y=l.querySelector("[data-player-before]");y&&(y.style.paddingTop=p/a*100+"%")}}function h(l,d,a){if(d==="true"){var p=l.querySelector("[data-player-before]");if(p){var y=p.style.paddingTop&&p.style.paddingTop!=="0%";!y&&a.videoWidth&&a.videoHeight&&v(l,d,a.videoWidth,a.videoHeight)}}}function b(l,d){try{return new URL(d,l).toString()}catch(a){return d}}function u(l,d){return new Promise(function(a){if(d&&window.Hls&&Hls.isSupported())try{var p=new Hls,y={width:0,height:0,duration:NaN},T=!1,O=!1;p.on(Hls.Events.MANIFEST_PARSED,function(I,M){var _=M&&M.levels||p.levels||[],w=s(_);w&&w.width&&w.height&&(y.width=w.width,y.height=w.height,T=!0)}),p.on(Hls.Events.LEVEL_LOADED,function(I,M){M&&M.details&&isFinite(M.details.totalduration)&&(y.duration=M.details.totalduration,O=!0)}),p.on(Hls.Events.ERROR,function(){try{p.destroy()}catch(I){}a(y)}),p.on(Hls.Events.LEVEL_LOADED,function(){try{p.destroy()}catch(I){}a(y)}),p.loadSource(l);return}catch(I){a({width:0,height:0,duration:NaN});return}function $(I){for(var M=I.split(/\r?\n/),_=0,w=0,H=null,j=null,V=0;V<M.length;V++){var D=M[V];if(D.indexOf("#EXT-X-STREAM-INF:")===0)j=D;else if(j&&D&&D[0]!=="#"){H||(H=D.trim());var q=/RESOLUTION=(\d+)x(\d+)/.exec(j);if(q){var K=parseInt(q[1],10),N=parseInt(q[2],10);K>_&&(_=K,w=N)}j=null}}return{bestW:_,bestH:w,media:H}}function C(I){for(var M=0,_=/#EXTINF:([\d.]+)/g,w;w=_.exec(I);)M+=parseFloat(w[1]);return M}fetch(l,{credentials:"omit",cache:"no-store"}).then(function(I){if(!I.ok)throw new Error("master");return I.text()}).then(function(I){var M=$(I);if(!M.media){a({width:M.bestW||0,height:M.bestH||0,duration:NaN});return}var _=b(l,M.media);return fetch(_,{credentials:"omit",cache:"no-store"}).then(function(w){if(!w.ok)throw new Error("media");return w.text()}).then(function(w){a({width:M.bestW||0,height:M.bestH||0,duration:C(w)})})}).catch(function(){a({width:0,height:0,duration:NaN})})})}return function(){n.forEach(function(l){l()}),n=[]}}var io="https://cdn.jsdelivr.net/npm/hls.js@1.6.11",so="(min-width: 768px)";function Xn(r){if(!r.querySelector("[data-bunny-player-init]"))return;let n=null,t=null;if(window.Hls)n=Kt(r),t=Nn(r);else{let e=!1;return mt(io).catch(function(){}).then(function(){e||(n=Kt(r),t=Nn(r))}),function(){e=!0,t&&t(),n&&n()}}return function(){t&&t(),n&&n()}}function Nn(r){if(!r.querySelector("[data-mini-showreel-open]"))return function(){};var n=1,t="expo.inOut",e=999;let o="",i=!1,s,c,x,v,h,b,u="",l="",d="",a=(m,g=r)=>g.querySelector(m),p=m=>a(`[data-mini-showreel-lightbox="${m}"]`),y=m=>a(`[data-mini-showreel-player="${m}"]`),T=m=>m.closest("[data-mini-showreel-safearea]")||a("[data-mini-showreel-safearea]",m)||m,O=(m,g)=>{let Y=m.width,X=Y/g;return X>m.height&&(X=m.height,Y=X*g),{left:m.left+(m.width-Y)/2,top:m.top+(m.height-X)/2,width:Y,height:X}},$=m=>{let g=T(m).getBoundingClientRect(),Y=m.getBoundingClientRect(),X=Y.width>0&&Y.height>0?Y.width/Y.height:16/9;return O(g,X)},C=(m,g)=>gsap.set(m,{position:"fixed",left:g.left,top:g.top,width:g.width,height:g.height,margin:0,x:0,y:0});function I(m){o&&r.querySelectorAll(`[data-mini-showreel-lightbox="${o}"], [data-mini-showreel-player="${o}"]`).forEach(g=>g.setAttribute("data-mini-showreel-status",m))}function M(){l=(s==null?void 0:s.style.zIndex)||"",d=(c==null?void 0:c.style.zIndex)||"",s&&(s.style.zIndex=String(e)),c&&(c.style.zIndex=String(e))}function _(){s&&(s.style.zIndex=l),c&&(c.style.zIndex=d)}function w(m){let g=y(m);if(!g)return;let Y=g.querySelector("[data-bunny-player-init]"),X=g.querySelector("video");if(X){if(Y){let z=Y.querySelector('[data-player-control="play"], [data-player-control="playpause"]');z&&(X.paused||X.ended)&&z.click();return}try{X.play()}catch(z){}}}function H(m){let g=y(m);if(!g)return;let Y=g.querySelector("[data-bunny-player-init]"),X=g.querySelector("video");X&&(X.muted=!0,Y&&Y.setAttribute("data-player-muted","true"),(X.paused||X.ended)&&w(m))}function j(){_(),o="",i=!1,s=c=x=v=h=b=null,u="",l="",d="",pe.start()}function V(m){if(!m||i||(s=p(m),c=y(m),!s||!c)||(x=a("[data-mini-showreel-target]",s),!x))return;o=m,i=!0,pe.stop(),c.dataset.flipId=o,u=c.style.cssText||"",v=c.parentElement,h=c.nextSibling,M(),I("active"),w(o);let g=Flip.getState(c),Y=$(x);s.appendChild(c),C(c,Y),b=Flip.from(g,{duration:n,ease:t,absolute:!0,scale:!1})}function D(m){!i||!c||m&&m!==o||(H(o),I("not-active"),b&&b.kill(),b=Flip.fit(c,v,{duration:n,ease:t,scale:!1,onComplete:()=>{v.insertBefore(c,h),c.style.cssText=u,j()}}))}function q(){!i||!c||(b&&b.kill(),H(o),I("not-active"),v.insertBefore(c,h),c.style.cssText=u,j())}function K(){!i||!c||!x||C(c,$(x))}function N(m){let g=m.target.closest("[data-mini-showreel-open]");g&&(m.preventDefault(),V(g.getAttribute("data-mini-showreel-open")||""))}function F(m){let g=m.target.closest("[data-mini-showreel-close]");g&&(m.preventDefault(),D(g.getAttribute("data-mini-showreel-close")||""))}function S(m){m.key==="Escape"&&D("")}let f=gsap.matchMedia();return f.add(so,function(){return r.addEventListener("click",N),document.addEventListener("click",F),window.addEventListener("keydown",S),window.addEventListener("resize",K),function(){q(),r.removeEventListener("click",N),document.removeEventListener("click",F),window.removeEventListener("keydown",S),window.removeEventListener("resize",K)}}),function(){f.revert(),q()}}var ke=1920,Oe=1080,Zt="#E5E5E5",Jt="#000000",Yn="http://www.w3.org/2000/svg";function $n(r){let n=r.querySelector("[data-house]");if(!n)return;let t=document.createElementNS(Yn,"svg");t.setAttribute("viewBox",`0 0 ${ke} ${Oe}`),t.setAttribute("preserveAspectRatio","none"),t.setAttribute("aria-hidden","true"),t.style.cssText="display:block;width:100%;height:100%;";let e=(f,m)=>{let g=document.createElementNS(Yn,f);return g.setAttribute("fill",m),t.appendChild(g),g},o=e("polygon",Zt),i=e("polygon",Jt),s=e("rect",Jt),c=e("rect",Zt),x=e("rect",Zt),v=e("rect",Jt);[s,c,x,v].forEach(f=>f.setAttribute("shape-rendering","crispEdges")),n.appendChild(t);let h=(f,m,g,Y,X)=>{f.setAttribute("x",m),f.setAttribute("y",g),f.setAttribute("width",Math.max(0,Y)),f.setAttribute("height",Math.max(0,X))},b={x:ke*(2/3),y:Oe*(1/3)},u=.1,l=.9,d={x:b.x,y:b.y},a={x:b.x,y:b.y},p={x:b.x,y:b.y},y=!1,T=()=>gsap.to(p,{x:gsap.utils.random(ke*.327,ke*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:T}),O=()=>gsap.to(p,{y:gsap.utils.random(Oe*.193,Oe*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:O});T(),O();function $(){let f=gsap.utils.clamp(ke*u,ke*l,d.x),m=ke-f,g=gsap.utils.clamp(Oe*u,Oe*l,d.y),Y=Oe-g;o.setAttribute("points",`0,${g} ${f},0 ${ke},${g} ${ke},${Oe} 0,${Oe}`),i.setAttribute("points",`${ke},${g} ${f},0 ${f},${g}`),h(s,0,g,f,Y);let X=f*.25,z=Y*(2/3);h(c,f/2-X/2,g+Y-z,X,z),h(x,f,g,m,Y);let B=m*.5,L=Y/3;h(v,f+m/2-B/2,g+Y/2-L/2,B,L)}let C=.1,I=.03;function M(){let m=1-Math.pow(1-(y?C:I),gsap.ticker.deltaRatio(60)),g=y?a:p;d.x+=(g.x-d.x)*m,d.y+=(g.y-d.y)*m,$()}let _=(f,m)=>{let g=n.getBoundingClientRect();!g.width||!g.height||(a.x=gsap.utils.clamp(0,ke,(f-g.left)/g.width*ke),a.y=gsap.utils.clamp(0,Oe,(m-g.top)/g.height*Oe),y=!0)},w=()=>{y=!1},H=(f,m)=>{let g=n.getBoundingClientRect();f>=g.left&&f<=g.right&&m>=g.top&&m<=g.bottom?_(f,m):w()},V=window.matchMedia("(hover: hover) and (pointer: fine)").matches?Ne(H):null,D=f=>{let m=f.touches[0];m&&_(m.clientX,m.clientY)},q={passive:!0};n.addEventListener("touchstart",D,q),n.addEventListener("touchmove",D,q),n.addEventListener("touchend",w,q),n.addEventListener("touchcancel",w,q);let K=!1,N=()=>{K||(K=!0,gsap.ticker.add(M))},F=()=>{K&&(K=!1,gsap.ticker.remove(M))},S=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:f=>f.isActive?N():F()});return $(),N(),function(){F(),S.kill(),gsap.killTweensOf(p),V&&V(),n.removeEventListener("touchstart",D,q),n.removeEventListener("touchmove",D,q),n.removeEventListener("touchend",w,q),n.removeEventListener("touchcancel",w,q),t.remove()}}var lo="http://www.w3.org/2000/svg";var co=4.1343749999999995,uo="#AFAFAF",vo="#000000",fo=5e3,po=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],mo=0,jn=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let t=20/2;return Math.hypot(r+.5-t,n+.5-t)<=t},Be=(r,n)=>{let t=document.createElementNS(lo,r);return Object.keys(n).forEach(e=>t.setAttribute(e,n[e])),t};function Kn(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let t=[];return n.forEach(e=>{let o="pulse-dots-liquid-"+ ++mo;e.setAttribute("data-pulse-dots-paused","");let i=Be("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});i.style.setProperty("--pd-step",`${31.5}px`);let s=Be("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});s.append(Be("feGaussianBlur",{in:"SourceGraphic",stdDeviation:co.toFixed(2)}),Be("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let c=Be("defs",{});c.appendChild(s);let x=Be("rect",{width:1e3,height:1e3,fill:uo}),v=Be("g",{filter:`url(#${o})`,fill:vo});for(let b=0;b<20;b++)for(let u=0;u<20;u++){if(!jn(u,b))continue;let l=po.filter(T=>jn(u+T.dx,b+T.dy)),d=l[Math.floor(Math.random()*l.length)],a=185+u*31.5+27.5625/2,p=185+b*31.5+27.5625/2,y=Be("g",{transform:`rotate(${d.deg} ${a} ${p})`});y.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*fo)}ms`),y.append(Be("circle",{class:"pulse-dots__dot is--first",cx:a,cy:p,r:27.5625/2}),Be("circle",{class:"pulse-dots__dot is--last",cx:a,cy:p,r:27.5625/2})),v.appendChild(y)}i.append(c,x,v),e.appendChild(i);let h=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:b=>e.toggleAttribute("data-pulse-dots-paused",!b.isActive)});e.toggleAttribute("data-pulse-dots-paused",!h.isActive),t.push(()=>{h.kill(),e.removeAttribute("data-pulse-dots-paused"),i.remove()})}),()=>t.forEach(e=>e())}var Ct=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Zn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Jn=`#version 300 es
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
}`,Qn=[`#version 300 es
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
}`],er=`#version 300 es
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
}`,tr=`#version 300 es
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
}fragColor = color;}`,nr=`#version 300 es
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
}`,rr=[`#version 300 es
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
fragColor = color;}`],or=[`#version 300 es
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
}`],ar=`#version 300 es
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
}`;var Qt=60,go=1.5,xo=1,ir=150,en=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function sr(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=document.createElement("canvas");t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(t);let e=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){t.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function s(z,B){let L=e.createShader(z);return e.shaderSource(L,B),e.compileShader(L),L}let c=[];function x(z,B=Zn){let L=e.createProgram(),ne=s(e.VERTEX_SHADER,B),re=s(e.FRAGMENT_SHADER,z);e.attachShader(L,ne),e.attachShader(L,re),e.bindAttribLocation(L,0,"aVertexPosition"),e.bindAttribLocation(L,1,"aTextureCoord"),e.linkProgram(L);let ie={p:L,v:ne,f:re,loc:{}};return c.push(ie),ie}function v(z){let{p:B,v:L,f:ne}=z;e.getProgramParameter(B,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(B),e.getShaderInfoLog(L),e.getShaderInfoLog(ne));let re=e.getProgramParameter(B,e.ACTIVE_UNIFORMS);for(let ie=0;ie<re;ie++){let Z=e.getActiveUniform(B,ie);z.loc[Z.name]=e.getUniformLocation(B,Z.name)}e.deleteShader(L),e.deleteShader(ne)}let h={bg:x(Jn,Ct),shapes:Qn.map(z=>x(z,er)),trailSim:x(nr,Ct),trail:x(tr),blur:rr.map(z=>x(z)),bloom:or.map(z=>x(z)),gmap:x(ar,Ct)},b=e.createVertexArray();e.bindVertexArray(b);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let d=[];function a(z,B,L=!1){let ne=e.createTexture();e.bindTexture(e.TEXTURE_2D,ne),L&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,z,B,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,z,B,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let re=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,re),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let ie={tex:ne,fb:re,w:z,h:B};return d.push(ie),ie}function p(){d.forEach(z=>{e.deleteTexture(z.tex),e.deleteFramebuffer(z.fb)}),d.length=0}function y(z,B,L,ne){e.useProgram(z.p);let re=B?B.w:t.width,ie=B?B.h:t.height;e.bindFramebuffer(e.FRAMEBUFFER,B?B.fb:null),e.viewport(0,0,re,ie);let Z=z.loc;Z.uMVMatrix&&e.uniformMatrix4fv(Z.uMVMatrix,!1,en),Z.uPMatrix&&e.uniformMatrix4fv(Z.uPMatrix,!1,en),Z.uTextureMatrix&&e.uniformMatrix4fv(Z.uTextureMatrix,!1,en),Z.uResolution&&e.uniform2f(Z.uResolution,re,ie),Z.uArtboardResolution&&e.uniform2f(Z.uArtboardResolution,1920,1920),Z.uAspectRatio&&e.uniform1f(Z.uAspectRatio,1),Z.uMousePos&&e.uniform2f(Z.uMousePos,T.x,T.y),Z.uIsMask&&e.uniform1i(Z.uIsMask,0),Z.uParentTrackMouse&&e.uniform1f(Z.uParentTrackMouse,0);let we=0;Object.keys(L).forEach(he=>{Z[he]&&(e.activeTexture(e.TEXTURE0+we),e.bindTexture(e.TEXTURE_2D,L[he].tex),e.uniform1i(Z[he],we),we++)}),Object.keys(ne||{}).forEach(he=>{if(!Z[he])return;let ye=ne[he];Array.isArray(ye)?e.uniform2f(Z[he],ye[0],ye[1]):e.uniform1f(Z[he],ye)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let T={x:.5,y:.5},O={x:.5,y:.5},$=0,C=null,I=0;function M(){p();let z=Math.min(go,window.devicePixelRatio||1),B=Math.max(1,Math.round(n.clientWidth*z)),L=Math.max(1,Math.round(n.clientHeight*z));t.width=B,t.height=L;let ne=Z=>[Math.max(1,Math.round(B*Z)),Math.max(1,Math.round(L*Z))];C={a:a(B,L),b:a(B,L),pp:[a(...ne(.5),!0),a(...ne(.5),!0)],trail:a(B,L),blur1:a(...ne(1)),blur2:a(...ne(1)),blur3:a(...ne(1)),blur4:a(...ne(1)),bth:a(...ne(1)),bd1:a(...ne(1)),bd2:a(...ne(1)),bs1:a(...ne(1)),bs2:a(...ne(1)),bloom:a(B,L)},y(h.bg,C.a,{});let re=C.a,ie=C.b;h.shapes.forEach(Z=>{y(Z,ie,{uBgTexture:re});let we=re;re=ie,ie=we}),C.base=re,I=0}function _(){if(!C)return;let z=C.pp[I],B=C.pp[1-I];y(h.trailSim,B,{uPingPongTexture:z},{uTime:$,uPreviousMousePos:[O.x,O.y]}),I=1-I,y(h.trail,C.trail,{uTexture:C.base,uPingPongTexture:B}),y(h.blur[0],C.blur1,{uTexture:C.trail}),y(h.blur[1],C.blur2,{uTexture:C.blur1}),y(h.blur[2],C.blur3,{uTexture:C.blur2}),y(h.blur[3],C.blur4,{uTexture:C.blur3});let L=C.blur4;y(h.bloom[0],C.bth,{uTexture:L}),y(h.bloom[1],C.bd1,{uTexture:C.bth}),y(h.bloom[2],C.bd2,{uTexture:C.bd1,uBgTexture:L}),y(h.bloom[3],C.bs1,{uTexture:C.bd2}),y(h.bloom[4],C.bs2,{uTexture:C.bs1,uBgTexture:L}),y(h.bloom[5],C.bloom,{uTexture:C.bs2,uBgTexture:L}),y(h.gmap,null,{uTexture:C.bloom},{uTime:0}),O.x=T.x,O.y=T.y}let w=ir,j=Ne((z,B)=>{let L=t.getBoundingClientRect();!L.width||!L.height||(T.x=(z-L.left)/L.width,T.y=1-(B-L.top)/L.height,w=0,N())}),V=null,D=0,q=!1;function K(z){if(!q||w>=ir){V=null;return}if(V=requestAnimationFrame(K),z-D<1e3/Qt-1)return;let B=D?Math.min(z-D,100):1e3/Qt;D=z,$+=xo*(B/(1e3/Qt)),_(),w++}function N(){m&&q&&!V&&(O.x=T.x,O.y=T.y,D=0,V=requestAnimationFrame(K))}let F=new IntersectionObserver(([z])=>{q=z.isIntersecting,q?N():V&&(cancelAnimationFrame(V),V=null)});F.observe(n);let S=null,f=new ResizeObserver(()=>{clearTimeout(S),S=setTimeout(()=>{m&&(M(),_())},60)});f.observe(n);let m=!1,g=null;function Y(){g=null,c.forEach(v),m=!0,M(),_()}function X(){c.every(z=>e.getProgramParameter(z.p,i.COMPLETION_STATUS_KHR))?Y():g=requestAnimationFrame(X)}return i?g=requestAnimationFrame(X):Y(),function(){g&&cancelAnimationFrame(g),V&&cancelAnimationFrame(V),V=null,clearTimeout(S),F.disconnect(),f.disconnect(),j(),p(),c.forEach(L=>e.deleteProgram(L.p)),e.deleteBuffer(u),e.deleteBuffer(l),e.deleteVertexArray(b);let B=e.getExtension("WEBGL_lose_context");B&&B.loseContext(),t.remove()}}var bo="#BBC0C8",yo="#FFFFFF";var tn='"Suisseintl Book", Arial, sans-serif';var lr=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Po=3,wo=1.325,gt=5,Eo=.4,cr=20,So=2;function ur(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let t=[],e=gsap.parseEase("power1.inOut"),o=i=>{let s=(i%gt+gt)%gt/gt;return s<.4?1-e(s/.4):s<.6?0:e((s-.6)/.4)};return n.forEach(i=>{let s=(i.getAttribute("data-text")||"").trim();if(!s)return;let c=Array.from(Array(Po).fill(s).join(" ").toUpperCase()),x=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=document.createElement("canvas");v.setAttribute("aria-hidden","true"),Object.assign(v.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(v);let h=v.getContext("2d"),b=[],u=0,l=new Map,d=2;function a(){h.font=`24px ${tn}`,b=c.map(D=>h.measureText(D).width),u=(3363-b.reduce((D,q)=>D+q,0))/(c.length-1)}let p=null;function y(){l=new Map,h.font=`24px ${tn}`;let V=24,D=24*.35,q=[...new Set(c)].filter(S=>S!==" ").map(S=>({ch:S,w:h.measureText(S).width})),K=Math.ceil((V+D+d*2)*T),N=0;q.forEach(S=>{S.sx=N,S.sw=Math.ceil((S.w+d*2)*T),N+=S.sw+2}),p=document.createElement("canvas"),p.width=Math.max(1,N),p.height=Math.max(1,K);let F=p.getContext("2d");F.font=`${24*T}px ${tn}`,F.fillStyle=yo,F.textBaseline="alphabetic",q.forEach(S=>{F.fillText(S.ch,S.sx+d*T,(d+V)*T),l.set(S.ch,{sx:S.sx,sw:S.sw,x:-S.w/2-d,y:-V-d,w:S.sw/T,h:K/T})})}let T=1;function O(){let V=Math.min(So,window.devicePixelRatio||1),D=i.clientWidth;v.width=Math.max(1,Math.round(D*V)),v.height=Math.max(1,Math.round(i.clientHeight*V)),T=v.width/1920}let $=0;function C(){h.setTransform(1,0,0,1,0,0),h.fillStyle=bo,h.fillRect(0,0,v.width,v.height);let V=x?0:e($%cr/cr)*Math.PI*2;lr.forEach((D,q)=>{let K=lr.length-1-q,N=x?0:o($-gt+K*Eo),F=u+N*wo*24,S=2*Math.PI*D.r,f=D.start*Math.PI/180+V,m=0;for(let g=0;g<c.length;g++){let Y=b[g];if(m+Y>S)break;let X=l.get(c[g]);if(X){let z=f+(m+Y/2)/D.r,B=Math.cos(z),L=Math.sin(z);h.setTransform(-L*T,B*T,-B*T,-L*T,(960+D.r*B)*T,(960+D.r*L)*T),h.drawImage(p,X.sx,0,X.sw,p.height,X.x,X.y,X.w,X.h)}m+=Y+F}})}let I=(V,D)=>{$+=D/1e3,C()},M=!1,_=()=>{!M&&!x&&(M=!0,gsap.ticker.add(I))},w=()=>{M&&(M=!1,gsap.ticker.remove(I))},H=new ResizeObserver(()=>{O(),y(),C()});H.observe(i),O(),a(),y(),C(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{a(),y(),C()});let j=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:V=>V.isActive?_():w()});j.isActive&&_(),t.push(()=>{w(),j.kill(),H.disconnect(),v.remove()})}),()=>t.forEach(i=>i())}var tt={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},dr=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},To=r=>{let n=Math.floor(r),t=r-n,e=t*t*(3-2*t);return dr(n)*(1-e)+dr(n+1)*e};function vr(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px)").matches)return;let t=n.getAttribute("data-text");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=n.parentElement,o=[],i=null,s=0,c=18,x=0,v=0,h=0,b=-1e5,u=-1e5,l=!1,d=!1;function a(){i&&i.revert(),n.textContent="";let w=getComputedStyle(n);s=parseFloat(w.paddingTop),c=parseFloat(w.lineHeight),x=n.offsetHeight;let H=Math.max(1,Math.floor((x-s-parseFloat(w.paddingBottom))/c)),j=document.createDocumentFragment();for(let V=0;V<H;V++){let D=document.createElement("div");D.className="type-field__row",D.textContent=t,j.appendChild(D)}n.appendChild(j),n.setAttribute("aria-hidden","true"),i=SplitText.create(n.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...n.children].map((V,D)=>({chars:V.querySelectorAll(".type-field__char"),cur:o[D]?o[D].cur:0,drawn:0}))}})}function p(w){let H=Math.max(0,Math.min(w.chars.length,Math.round(w.cur)));if(H===w.drawn)return;let j=Math.min(H,w.drawn),V=Math.max(H,w.drawn);for(let D=j;D<V;D++)w.chars[D].style.visibility=D<H?"visible":"hidden";w.drawn=H}function y(w,H){if(!o.length)return;let j=Math.min(H,50)/16.667,V=S=>1-Math.pow(1-S,j),D=pe.scroll,q=Math.min(Math.max(v-D,0),h-D-x);u+=(b-q-s-u)*V(tt.followEase);let K=Math.floor(u/c),N=D*.004,F=l&&b>=v-D&&b<=h-D;for(let S=0;S<o.length;S++){let f=o[S],m=f.chars.length,g=Math.abs(S-K),Y=0;if(F){if(g===0)Y=m;else if(g<=tt.radius){let X=1-g/(tt.radius+1);Y=1+Math.min(tt.maxSide,X*(1-tt.ragged/2+tt.ragged*To(S*1.3+N)))*(m-1)}}f.cur+=(Y-f.cur)*V(tt.ease),p(f)}}function T(){d||(gsap.ticker.add(y),d=!0)}function O(){d&&(gsap.ticker.remove(y),d=!1)}let $=Ne((w,H)=>{u<-1e4&&(u=H),b=H,l=!0}),C=()=>{l=!1};document.documentElement.addEventListener("mouseleave",C),a();let I=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(w){v=w.start+window.innerHeight,h=w.end},onToggle(w){w.isActive?T():O()}});I.isActive&&T();let M,_=()=>{clearTimeout(M),M=setTimeout(()=>{Math.floor((n.offsetHeight-s-parseFloat(getComputedStyle(n).paddingBottom))/c)!==o.length&&(a(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",_),function(){O(),clearTimeout(M),$(),document.documentElement.removeEventListener("mouseleave",C),window.removeEventListener("resize",_),I.kill(),i&&i.revert(),n.textContent="",n.removeAttribute("aria-hidden")}}var fr={duration:.5,ease:"power3"};function pr(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];if(n.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",fr),s=gsap.quickTo(o,"y",fr),c=0,x=0,v=!1,h=new ResizeObserver(()=>{c=o.offsetWidth,x=o.offsetHeight});h.observe(o),c=o.offsetWidth,x=o.offsetHeight;let u=Ne((d,a)=>{let p=e.getBoundingClientRect();if(!(d>=p.left&&d<=p.right&&a>=p.top&&a<=p.bottom)){v&&(v=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let T=gsap.utils.clamp(0,Math.max(0,p.width-c),d-p.left-c/2),O=gsap.utils.clamp(0,Math.max(0,p.height-x),a-p.top-x/2);if(!v){v=!0,i(T,T),s(O,O),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(T),s(O)}),l=()=>{v&&(v=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",l),t.push(()=>{u(),document.documentElement.removeEventListener("mouseleave",l),h.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!t.length)return()=>t.forEach(e=>e())}var Ao=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Co=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Mo="#FFFFFF";var mr="power3.out";function hr(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];return n.forEach(e=>{let o=[],i=[],s=[];function c(){if(i.length&&i[0].isConnected)return;let b=e.querySelectorAll(":scope > div > div");o=(b.length?[...b]:[e]).map(l=>SplitText.create(l,{type:"chars"})),i=o.flatMap(l=>l.chars),s=b.length?[...e.children].map(l=>({el:l,overflow:l.style.overflow})):[],i.forEach(l=>{l.dataset.orig=l.textContent})}function x(b){b.textContent=b.dataset.orig,b.style.border=""}let v=()=>{c(),s.forEach(u=>{u.el.style.overflow="visible"});let b=(i.length-1)/2;i.forEach((u,l)=>{gsap.to(u,{color:Mo,ease:mr,duration:.3,delay:Math.abs(l-b)*.03,overwrite:"auto",onStart:()=>{let d=gsap.utils.random(["0","1"]),a=gsap.utils.random(["0","1","2"]);d==1&&(u.textContent=gsap.utils.random(Co)),a==1&&(u.style.border=`1px solid ${gsap.utils.random(Ao)}`)}})})},h=()=>{if(!i.length)return;let b=getComputedStyle(e).color,u=(i.length-1)/2;s.forEach(l=>{l.el.style.overflow=l.overflow}),i.forEach((l,d)=>{gsap.to(l,{color:b,ease:mr,duration:.3,delay:Math.abs(d-u)*.03,overwrite:"auto",onStart:()=>x(l)})})};e.addEventListener("mouseenter",v),e.addEventListener("mouseleave",h),t.push(()=>{e.removeEventListener("mouseenter",v),e.removeEventListener("mouseleave",h),gsap.killTweensOf(i),o.forEach(b=>b.revert()),o=[],i=[],s=[]})}),()=>t.forEach(e=>e())}var Ro="+=50%";function gr(r){if(window.OM_REC!==!0)return;let n=r.querySelectorAll("[data-flip-element='wrapper']"),t=r.querySelector(".resource-wrapper");if(n.length<2||!t)return;let e=n[n.length-1],o=ScrollTrigger.create({trigger:e,start:function(){return e.offsetHeight>window.innerHeight?"center center":"top top"},end:Ro,pin:t,invalidateOnRefresh:!0});return ScrollTrigger.sort(),ScrollTrigger.refresh(),function(){o.kill()}}function nn(r,n){let t=null;ue(Cn(r)),ue($n(r)),ue(hr(r)),ue(Gn(r)),ue(Hn(r)),ue(Mn(r)),ue(Xn(r));let e=document.querySelector("[data-load-wrap]");return e&&(t=n&&!sessionStorage.getItem("visited")?Rn(r):null,t?ue(function(){t.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ue(Ln(r)),ue(Dn(r)),ue(Pt(r)),yt(r),ue(kn(r)),t}function Mt(r){if(ue(Wn(r)),ue(On(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>{let t=In(r),e=gr(r);return()=>{t&&t(),e&&e()}}),ue(()=>n.revert())}ue(it(r.querySelector("[data-type-field]"),()=>vr(r))),ue(pr(r)),ue(it(r.querySelector("[data-pulse-dots]"),()=>Kn(r))),ue(sr(r)),ue(ur(r)),ScrollTrigger.sort()}var Fo={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Rt(r){var n=[];return r.querySelectorAll("[data-split]").forEach(function(t){var e=t.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(t,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,onSplit:function(i){gsap.set(t,{autoAlpha:1});var s=Fo[e],c={yPercent:110,duration:s.duration,stagger:s.stagger,ease:"expo.out"};return t._splitInVP===void 0&&(t._splitInVP=ScrollTrigger.isInViewport(t)),t._splitInVP?c.delay=.5:c.scrollTrigger={trigger:t,start:"clamp(top 75%)",once:!0},gsap.from(i[e],c)}}))}),function(){n.forEach(function(t){t.revert()})}}var wr=kr(xr());var br=window.matchMedia("(prefers-reduced-motion: reduce)"),an=.9;function yr(r){let n=document.querySelector("[data-transition-wrap]"),t=n&&n.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});return br.matches||!t?e.set(r,{autoAlpha:0}):(e.set(n,{zIndex:2}),e.fromTo(t,{autoAlpha:0},{autoAlpha:bt,duration:an,ease:Ve},0),e.fromTo(r,{y:"0vh"},{y:"-25vh",duration:an,ease:Ve},0),e.set(t,{autoAlpha:0}),e)}function sn(r,n,t="100vh"){let e=gsap.timeline();return br.matches?e.set(r,{autoAlpha:1}):(e.set(r,{zIndex:3},0),e.fromTo(r,{y:t},{y:"0vh",duration:an,ease:Ve},0)),e.add("pageReady"),e.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function ln(r,n,t){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");return e&&gsap.set(e,{zIndex:2}),gsap.set(r,{position:"relative"}),sn(r,n,t).then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var nt=null,cn=!1;function un(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),pe.scrollTo(0,{immediate:!0,force:!0}),pe.resize()}var Pr={sync:!0,beforeLeave(){cn=Bt({keepCurtain:!0}),pe.stop(),nt||(nt=Vt())},beforeEnter(r){nt||(nt=Vt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),hn(),nn(r.next.container,!1)},leave(r){return yr(r.current.container,r.next.container)},enter(r){return cn&&(fn(),cn=!1),ue(Rt(r.next.container)),sn(r.next.container,un)},afterLeave(){nt&&(nt(),nt=null)},afterEnter(r){gn(r),Mt(r.next.container),pe.start(),ScrollTrigger.refresh()}};document.addEventListener("DOMContentLoaded",function(){barba.use(wr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...Pr,once(r){let n=document.querySelector("[data-menu-status]");pn(),mn(),n&&(yt(n),Pt(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let t=r.next.container,e=nn(t,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ue(Rt(t)),ln(t,function(i){un(i),Mt(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),pe.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(pe.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ue(Rt(t)),ln(t,function(o){un(o),Mt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),pe.start()})})})}))}},{name:"self",...Pr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
//# sourceMappingURL=app.js.map
