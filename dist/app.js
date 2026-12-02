(()=>{var kr=Object.create;var gn=Object.defineProperty;var Ur=Object.getOwnPropertyDescriptor;var _r=Object.getOwnPropertyNames;var Vr=Object.getPrototypeOf,Or=Object.prototype.hasOwnProperty;var Br=(r,t)=>()=>(t||r((t={exports:{}}).exports,t),t.exports);var Hr=(r,t,n,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of _r(t))!Or.call(r,o)&&o!==n&&gn(r,o,{get:()=>t[o],enumerable:!(e=Ur(t,o))||e.enumerable});return r};var qr=(r,t,n)=>(n=r!=null?kr(Vr(r)):{},Hr(t||!r||!r.__esModule?gn(n,"default",{value:r,enumerable:!0}):n,r));var Cr=Br((un,vn)=>{(function(r,t){typeof un=="object"&&typeof vn!="undefined"?vn.exports=t():typeof define=="function"&&define.amd?define(t):(r||self).barbaPrefetch=t()})(un,function(){var r=window.requestIdleCallback||function(t){var n=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-n))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var n=t.prototype;return n.install=function(e,o){var s=o===void 0?{}:o,i=s.root,c=i===void 0?document.body:i,b=s.timeout,h=b===void 0?2e3:b,P=s.limit,E=P===void 0?0:P;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=c,this.timeout=h,this.limit=E},n.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(s){if(s.isIntersecting){var i=s.target,c=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(i));e.toPrefetch.has(c)&&(e.observer.unobserve(i),e.barba.cache.has(c)?e.barba.cache.update(c,{action:"prefetch"}):e.barba.cache.set(c,e.barba.request(c,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(b){e.logger.error(b)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},n.observe=function(){var e=this;r(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(s){var i=s,c=e.barba.dom.getHref(i);e.barba.cache.has(c)||e.barba.prevent.checkHref(c)||e.barba.prevent.checkLink(i,{},c)||(e.observer.observe(s),e.toPrefetch.add(c))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var we=new Lenis({lerp:.08,wheelMultiplier:1});we.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{we.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var qt=[];function pe(r){typeof r=="function"&&qt.push(r)}function Gt(){let r=qt,t=ScrollTrigger.getAll();return qt=[],function(){r.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0}}var Gr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Gr);var Ye="parallax",Ct=.8;var Wr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",xn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",lt=null,Wt=function(){return!1};function bn(){lt&&gsap.timeline().to(lt,{clipPath:xn,duration:.9,ease:Ye,overwrite:!0},0).fromTo(lt,{filter:"brightness(1)"},{filter:"brightness("+(1-Ct)+")",duration:.9,ease:Ye},0).set(lt,{clearProps:"filter"})}function yn(){let r=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!r||!t)return;lt=t.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function n(o){t.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(we.stop(),document.body.style.overflow="hidden"):(we.start(),document.body.style.overflow="")}function e(o){lt&&gsap.to(lt,{clipPath:o?Wr:xn,duration:.9,ease:Ye,overwrite:!0})}r.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";n(o),e(o)}),Wt=function(o){return t.dataset.menuStatus!=="open"?!1:(n(!1),o&&o.keepCurtain||e(!1),!0)}}function wn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var t=r.target.closest&&r.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var t=r.target.closest&&r.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function Pn(){let r=function(n){return n.replace(/\/$/,"")||"/"},t=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(n){let e=new URL(n.href,location.href),o=e.origin===location.origin&&r(e.pathname)===t&&!e.hash;n.classList.toggle("w--current",o),o?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")})}function Sn(r){let n=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(n&&document.documentElement.setAttribute("data-wf-page",n),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function Mt(r){let t=r.querySelectorAll(".copy-email-button");if(!t.length)return;let n=o=>{let s=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!s)return;let i=()=>{window.location.href="mailto:"+s};if(!navigator.clipboard||!navigator.clipboard.writeText){i();return}navigator.clipboard.writeText(s).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},i)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),n(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Rt(r){let t=r.querySelector("[data-clock]");if(!t)return;function n(){let o=new Date,s=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),c=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=s+" "+c}n();let e=setInterval(n,1e3);return function(){clearInterval(e)}}function pt(r,t,n="100% 0px"){if(!r)return;let e=!1,o=null,s=new IntersectionObserver(i=>{e||!i.some(c=>c.isIntersecting)||(e=!0,s.disconnect(),o=t())},{rootMargin:n});return s.observe(r),()=>{s.disconnect(),typeof o=="function"&&o()}}var ut={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{ut.x=r.clientX,ut.y=r.clientY,ut.known=!0},{passive:!0});function mt(){return ut}function et(r){let t=e=>r(e.clientX,e.clientY),n=()=>{ut.known&&r(ut.x,ut.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",n,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",n)}}var vt=new Map,Tn=new WeakMap,Nt=new Map;function En(r,t,n){var e=512,o=Math.min(e/t.w,e/t.h)*.9;r.save(),r.translate((e-t.w*o)/2,(e-t.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var s=0;s<t.shapes.length;s++){var i=t.shapes[s];i.t==="path"?r.fill(new Path2D(i.d)):i.t==="rect"?r.fillRect(i.x,i.y,i.w,i.h):(r.beginPath(),r.arc(i.cx,i.cy,i.r,0,Math.PI*2),r.fill())}r.restore();for(var c=r.getImageData(0,0,e,e).data,b=new Uint32Array(e*e),h=0,P=0;P<e*e;P++)c[P*4+3]>30&&(b[h++]=P);if(!h)return new Float32Array(0);for(var E=new Float32Array(n*4),m=0;m<n;m++){var l=b[Math.floor(Math.random()*h)],p=l%e,a=(l-p)/e,g=c[l*4+3]/255,S=m*4;E[S]=(p-e/2)*1.2+(Math.random()-.5)*1.65,E[S+1]=-(a-e/2)*1.2+(Math.random()-.5)*1.65,E[S+2]=(Math.random()-.5)*37*g,E[S+3]=g}return E}function An(r){for(var t=Math.PI*2,n=r.length/4,e=new Float32Array(n*4),o=new Float32Array(n*4),s=0;s<n;s++){var i=s*4;e[i]=r[i],e[i+1]=r[i+1]+40,e[i+2]=r[i+2],o[i]=r[i],o[i+1]=r[i+1],o[i+2]=r[i+2],o[i+3]=s*.01%t}return{init:e,tgt:o}}function Xt(r,t){for(var n=Math.PI*2,e=r*r,o=new Float32Array(e*4),s=new Float32Array(e*4),i=new Float32Array(t*2),c=0;c<e;c++){var b=c*1.37,h=c*4;o[h]=b%n,o[h+1]=b*.7%n,o[h+2]=b*2.3%n,o[h+3]=b*1.5%n,s[h]=b*1.1%n,s[h+1]=(c*2654435761&65535)/65535,s[h+2]=(c*48271&65535)/65535,s[h+3]=(c*16807&65535)/65535,c<t&&(i[c*2]=(c%r+.5)/r,i[c*2+1]=(Math.floor(c/r)+.5)/r)}return{p1:o,p2:s,ref:i}}var Nr="var R="+En+",P="+An+",S="+Xt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',tt=null,Pt=new Map,Xr=1;function Cn(r){if(tt===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");tt=new Worker(URL.createObjectURL(new Blob([Nr],{type:"text/javascript"}))),tt.onmessage=function(t){var n=Pt.get(t.data.id);n&&(Pt.delete(t.data.id),t.data.error?n.reject(new Error(t.data.error)):n.resolve(t.data))},tt.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),tt=!1,Pt.forEach(function(n){n.reject(new Error("worker error"))}),Pt.clear()}}catch(t){tt=!1}return tt?new Promise(function(t,n){var e=Xr++;Pt.set(e,{resolve:t,reject:n}),r.id=e,tt.postMessage(r)}):Promise.reject(new Error("no worker"))}function Yr(r){var t=new DOMParser().parseFromString(r,"image/svg+xml"),n=t.querySelector("svg");if(!n)return null;var e=parseFloat(n.getAttribute("width")||512),o=parseFloat(n.getAttribute("height")||512),s=n.getAttribute("viewBox");if(s){var i=s.split(/[\s,]+/);e=+i[2],o=+i[3]}var c=[];return t.querySelectorAll("path,rect,circle").forEach(function(b){var h=function(E){return+b.getAttribute(E)||0};if(b.tagName==="path"){var P=b.getAttribute("d");P&&c.push({t:"path",d:P})}else b.tagName==="rect"?c.push({t:"rect",x:h("x"),y:h("y"),w:h("width"),h:h("height")}):b.tagName==="circle"&&c.push({t:"circle",cx:h("cx"),cy:h("cy"),r:h("r")})}),{w:e,h:o,shapes:c}}function jr(r,t){try{var n=document.createElement("canvas");return n.width=n.height=512,En(n.getContext("2d"),r,t)}catch(e){return console.error(e),new Float32Array(0)}}function qe(r,t){var n=t+"|"+r,e=vt.get(n);if(e)return e;var o=null;try{o=Yr(r)}catch(i){console.error(i)}if(!o)return Promise.resolve(new Float32Array(0));var s=Cn({geo:o,count:t}).then(function(i){return i.pts.length&&Tn.set(i.pts,{init:i.init,tgt:i.tgt}),i.pts},function(){return jr(o,t)}).then(function(i){return!i.length&&vt.get(n)===s&&vt.delete(n),i});return vt.size>=4&&vt.delete(vt.keys().next().value),vt.set(n,s),s}function St(r){var t=Math.ceil(Math.sqrt(r)),n=t+"|"+r,e=Nt.get(n);return e||(e={data:null},e.promise=Cn({W:t,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Xt(t,r)}).then(function(o){return e.data=o,o}),Nt.set(n,e)),e.promise}function Yt(r,t){var n=Nt.get(r+"|"+t);return n&&n.data?n.data:Xt(r,t)}function jt(r){return Tn.get(r)||An(r)}var zt={};function ht(r,t,n){for(var e=zt[r]||(zt[r]=[]),o=null;e.length&&!o;){var s=e.pop();s.renderer.getContext().isContextLost()?Mn(s):o=s}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(t,n,!1),i.setClearColor(0,1),i.toneMapping=THREE.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function gt(r,t){var n=t.renderer;n.domElement.parentNode&&n.domElement.parentNode.removeChild(n.domElement),n.renderLists.dispose();var e=zt[r]||(zt[r]=[]);if(e.length>=1){Mn(t);return}n.setSize(1,1,!1),e.push(t)}function Mn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var $r=.03,Kr=.95,Zr=.005,Jr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Qr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),eo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),to=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),no=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),ro=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Ft(r,t){var n=new THREE.DataTexture(r,t,t,THREE.RGBAFormat,THREE.FloatType);return n.minFilter=n.magFilter=THREE.NearestFilter,n.needsUpdate=!0,n}function xt(r,t){if(r.sim!==void 0)return r.sim;var n=r.renderer;if(!n.capabilities.isWebGL2||!n.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,s=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[s(),s()],c=[s(),s()],b=0,h=Yt(e,t),P=h.p1,E=h.p2,m=h.ref,l=Ft(P,e),p=Ft(E,e),a=new Float32Array(o*4),g=Ft(a,e),S=new Float32Array(o*4),F=Ft(S,e),H=new THREE.Scene,K=new THREE.Camera,M=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);M.frustumCulled=!1,H.add(M);var k=function(D,W){return new THREE.ShaderMaterial({vertexShader:Jr,fragmentShader:D,uniforms:W,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},C=k(Qr,{tPos:{value:null},tVel:{value:null},tTgt:{value:g},tP1:{value:l},tP2:{value:p},time:{value:0},gravity:{value:$r},wind:{value:Zr},friction:{value:Kr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),V=k(eo,{tPos:{value:null},tVel:{value:null}}),T=k(to,{tSrc:{value:null}}),I=new THREE.ShaderMaterial({vertexShader:no,fragmentShader:ro,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:g},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function Z(D,W){M.material=D,n.setRenderTarget(W),n.render(H,K)}function G(){I.uniforms.tPos.value=i[b].texture,I.uniforms.tVel.value=c[b].texture}var U={material:I,refAttribute:function(){return new THREE.BufferAttribute(m,2)},setPoints:function(D,W){var X=jt(D);S.fill(0),a.fill(0),S.set(X.init.subarray(0,W*4)),a.set(X.tgt.subarray(0,W*4)),F.needsUpdate=!0,g.needsUpdate=!0;var R=n.getRenderTarget();b=0,T.uniforms.tSrc.value=F,Z(T,i[0]),n.setRenderTarget(c[0]),n.clear(!0,!1,!1),n.setRenderTarget(R),G()},step:function(D,W){var X=n.getRenderTarget(),R=C.uniforms;R.time.value=D,W?(R.mouseOn.value=1,R.radius.value=W.radius,R.mousePos.value.copy(W.pos),R.mouseVel.value.set(W.vel.x,W.vel.y),R.mouseVelLen.value=W.vel.length()):R.mouseOn.value=0;var y=1-b;R.tPos.value=i[b].texture,R.tVel.value=c[b].texture,Z(C,c[y]),V.uniforms.tPos.value=i[b].texture,V.uniforms.tVel.value=c[y].texture,Z(V,i[y]),b=y,n.setRenderTarget(X),I.uniforms.uTime.value=D,G()},upload:function(){[l,p,g,F].forEach(function(D){n.initTexture(D)})},compile:function(D){var W=M.material;M.material=[T,C,V][D],n.compile(H,K),M.material=W},dispose:function(){i.concat(c).forEach(function(D){D.dispose()}),[l,p,g,F].forEach(function(D){D.dispose()}),[C,V,T,I].forEach(function(D){D.dispose()}),M.geometry.dispose()}};return r.sim=U,U}var $t={};function Tt(r){return $t[r]||($t[r]=new Promise(function(t,n){let e=document.createElement("script");e.src=r,e.onload=t,e.onerror=n,document.head.appendChild(e)})),$t[r]}function Rn(r){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,n=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=ht("case",1920,1080),s=o.renderer,i=null;r.appendChild(s.domElement),n.add(new THREE.AmbientLight(2760464,1));var c=new THREE.PointLight(16107370,3,1400);c.position.set(300,350,400),n.add(c);var b=new THREE.PointLight(13931578,2.4,1200);b.position.set(-300,-100,300),n.add(b);var h=new THREE.PointLight(5913114,1.2,900);h.position.set(0,200,-300),n.add(h);var P=new THREE.PointLight(16750916,1.3,600);P.position.set(0,-250,200),n.add(P);var E=0,m=0,l=0,p=0,a=!1,g=0,S=0,F=Math.PI*2/6,H=new THREE.Vector2(9999,9999),K=new THREE.Raycaster,M=120,k=new THREE.Vector3(9999,9999,0),C=new THREE.Vector3(9999,9999,0),V=new THREE.Vector3,T=!1,I=0,Z=0,G=8e4,U=.03,D=.95,W=.005,X=G,R=null,y,f,v,w,$,j,_=0,N=!1,O=0,ee=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function ae(){var z=new THREE.BufferGeometry;y=new Float32Array(X*3),f=new Float32Array(X*3),v=new Float32Array(X*3),w=new Float32Array(X*3),$=new Float32Array(X),j=new Float32Array(X),z.setAttribute("position",new THREE.BufferAttribute(y,3)),z.setAttribute("color",new THREE.BufferAttribute(w,3)),z.setAttribute("size",new THREE.BufferAttribute($,1)),z.setAttribute("alpha",new THREE.BufferAttribute(j,1)),z.setAttribute("velocity",new THREE.BufferAttribute(f,3));var d=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,u=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=xt(o,X),i&&z.setAttribute("ref",i.refAttribute());var x=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:d,fragmentShader:u,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));R=new THREE.Points(z,x),i&&(R.frustumCulled=!1),n.add(R)}function ue(z,d){return qe(z,d)}function te(z){_=z.length/4;for(var d=0;d<_;d++){var u=d*3,x=d*4,J=z[x],se=z[x+1],L=z[x+2],q=z[x+3];y[u]=J,y[u+1]=se+40,y[u+2]=L,f[u]=f[u+1]=f[u+2]=0,v[u]=J,v[u+1]=se,v[u+2]=L;var A=ee[Math.floor(Math.random()*ee.length)],Q=.7+Math.random()*.4;w[u]=A.r*Q,w[u+1]=A.g*Q,w[u+2]=A.b*Q,$[d]=1.8+Math.random()*3.8,j[d]=.3+(q||.7)*.75}i&&i.setPoints(z,_),R.geometry.setDrawRange(0,_),["position","color","size","alpha"].forEach(function(ie){R.geometry.attributes[ie].needsUpdate=!0}),N=!0}function Me(z){return ue(z,Math.min(X,G)).then(function(d){d.length&&R&&te(d)})}function Pe(z){if(!(!N||!_)){if(O+=z,i){i.step(O,T?{pos:k,vel:V,radius:M}:null);return}for(var d=0;d<_;d++){var u=d*3,x=d*1.37;if(f[u]+=Math.sin(O*.4+x)*.008+Math.sin(O*1.1+x*2.3)*.003,f[u+1]+=Math.cos(O*.35+x*.7)*.008+Math.sin(O*.9+x*1.5)*.004,f[u+2]+=Math.sin(O*.25+x*1.1)*.004,f[u+1]-=U*.06,f[u]+=Math.sin(O*.25+y[u+1]*.008)*W*.6,f[u+2]+=Math.cos(O*.3+y[u]*.008)*W*.3,T){var J=y[u]-k.x,se=y[u+1]-k.y,L=y[u+2]-k.z,q=J*J+se*se+L*L,A=M*M;if(q<A&&q>.25){var Q=Math.sqrt(q),ie=Q/M,le=(d*2654435761&65535)/65535,be=.6+le*.8,Ce=Math.pow(1-ie,1.5+le),Le=1+Math.min(V.length()*.12,1),Te=Ce*be*1.2*Le,Oe=1/Q;f[u]+=J*Oe*Te,f[u+1]+=se*Oe*Te,f[u+2]+=L*Oe*Te*.2;var Ie=.02+le*.06;f[u]+=V.x*Ce*Ie,f[u+1]+=V.y*Ce*Ie;var nt=Ce*.15;f[u]+=(le-.5)*nt,f[u+1]+=((d*48271&65535)/65535-.5)*nt}}var $e=v[u],bt=v[u+1]+40,rt=v[u+2],Ke=$e-y[u],Ne=bt-y[u+1],Xe=rt-y[u+2],ot=Math.sqrt(Ke*Ke+Ne*Ne+Xe*Xe),yt=(d*48271&65535)/65535,wt=.003+yt*.003,at=1+Math.min(ot*.002,.5),Ze=wt*at;f[u]+=Ke*Ze,f[u+1]+=Ne*Ze,f[u+2]+=Xe*Ze;var Je=(d*16807&65535)/65535,it=D*(.92+Je*.06);f[u]*=it,f[u+1]*=it,f[u+2]*=it,y[u]+=f[u],y[u+1]+=f[u+1],y[u+2]+=f[u+2];var st=Math.sqrt(Math.pow(y[u]-v[u],2)+Math.pow(y[u+1]-v[u+1],2)+Math.pow(y[u+2]-v[u+2],2));j[d]=.15+.55*(1-Math.min(st*.005,1))+Math.sin(O*1.5+d*.01)*.05}R.geometry.attributes.position.needsUpdate=!0,R.geometry.attributes.alpha.needsUpdate=!0,R.geometry.attributes.velocity.needsUpdate=!0}}var Ee=new THREE.Matrix4,ke=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ue=new THREE.Vector3;function oe(z,d){var u=s.domElement.getBoundingClientRect();if(!(u.width===0||u.height===0)&&(H.set((z-u.left)/u.width*2-1,-((d-u.top)/u.height)*2+1),K.setFromCamera(H,e),K.ray.intersectPlane(ke,Ue))){C.copy(k),R&&k.copy(Ue).applyMatrix4(Ee.copy(R.matrixWorld).invert()),V.subVectors(k,C);var x=V.length();x>15&&V.multiplyScalar(15/x)}}function re(z,d){var u=r.getBoundingClientRect();return z>=u.left&&z<=u.right&&d>=u.top&&d<=u.bottom}var B=r.querySelector("#logo-coords"),ve=r.querySelector("#logo-drag-label"),Se=!1;if(!t){var Re=function(z){I=z.clientX,Z=z.clientY;var d=re(z.clientX,z.clientY);if(d){T=!0,oe(z.clientX,z.clientY);var u=r.getBoundingClientRect(),x=Math.round(z.clientX-u.left),J=Math.round(z.clientY-u.top);B&&(B.textContent="X: "+x+"PX    Y: "+J+"PX")}else T=!1,k.set(9999,9999,0);a&&(E+=(z.clientX-g)*.005,l+=(z.clientY-S)*.005,l=Math.max(-Math.PI/2,Math.min(Math.PI/2,l)),g=z.clientX,S=z.clientY)},Ae=function(z){re(z.clientX,z.clientY)&&(a=!0,g=z.clientX,S=z.clientY)},de=function(){a=!1,E=0,l=0,m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2)};window.addEventListener("mousemove",Re),window.addEventListener("mousedown",Ae),window.addEventListener("mouseup",de)}function he(){for(var z=4e3,d=new THREE.BufferGeometry,u=new Float32Array(z*3),x=new Float32Array(z*3),J=0;J<z;J++){u[J*3]=(Math.random()-.5)*2200,u[J*3+1]=(Math.random()-.5)*1800,u[J*3+2]=-200-Math.random()*1800;var se=ee[Math.floor(Math.random()*ee.length)],L=.2+Math.random()*.3;x[J*3]=se.r*L,x[J*3+1]=se.g*L,x[J*3+2]=se.b*L}d.setAttribute("position",new THREE.BufferAttribute(u,3)),d.setAttribute("color",new THREE.BufferAttribute(x,3));var q=document.createElement("canvas");q.width=q.height=32;var A=q.getContext("2d"),Q=A.createRadialGradient(16,16,0,16,16,16);Q.addColorStop(0,"rgba(255,255,255,1)"),Q.addColorStop(.3,"rgba(255,255,255,0.6)"),Q.addColorStop(.7,"rgba(255,255,255,0.15)"),Q.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=Q,A.fillRect(0,0,32,32);var ie=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(q),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),le=new THREE.Points(d,ie);return le.userData={positions:u,count:z},n.add(le),le}var fe=null,ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,Fe=!0,_e=new IntersectionObserver(function(z){Fe=z[0].isIntersecting,z[0].isIntersecting&&!Se&&!t&&(Se=!0,B&&(B.style.transform="translateY(0)"),ve&&(ve.style.transform="translateY(0)"))},{threshold:.1});_e.observe(r);var ye=!1,De=null,Y=0;function ne(){if(ye=!0,clearTimeout(De),De=setTimeout(function(){ye=!1},150),!t){var z=mt();z.known&&(I=z.x,Z=z.y);var d=re(I,Z);d?(T=!0,oe(I,Z)):(T=!1,k.set(9999,9999,0))}}window.addEventListener("scroll",ne,{passive:!0});var ce=null;function We(){if(ce=requestAnimationFrame(We),!!Fe){Y++;var z=Math.min(Be.getDelta(),.05),d=Be.elapsedTime;if(t)m+=F*z;else{var u=E-m;u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),m+=u*.12,p+=(l-p)*.12}if(R&&(R.rotation.x=p,R.rotation.y=m,R.position.y=-15),fe){for(var x=fe.userData.positions,J=0;J<fe.userData.count;J++)x[J*3+1]+=Math.sin(d*.2+J)*.05,x[J*3]+=Math.cos(d*.15+J*.5)*.03;fe.geometry.attributes.position.needsUpdate=!0,fe.rotation.y+=1e-4,fe.position.x=-m*35*.35,fe.position.y=p*28*.35}c.position.x=300+Math.sin(d*.3)*100,c.position.y=350+Math.cos(d*.2)*80,b.intensity=2+Math.sin(d*.5)*.4,P.intensity=.8+Math.sin(d*.4+1)*.3,!(t&&ye&&Y%4!==0)&&(Pe(z),s.render(n,e))}}var ze=!1;function xe(){return new Promise(function(z){requestAnimationFrame(function(){setTimeout(z,0)})})}return(async function(){if(await Promise.all([St(X),qe(ge,Math.min(X,G))]),await xe(),!ze&&(ae(),await xe(),!ze&&(i&&i.upload(),await xe(),!ze))){for(var d=0;d<3;d++)if(i&&i.compile(d),await xe(),ze)return;fe=t?null:he(),await Me(ge),await xe(),!ze&&(s.compile(n,e),await xe(),!ze&&We())}})(),function(){ze=!0,cancelAnimationFrame(ce),t||(window.removeEventListener("mousemove",Re),window.removeEventListener("mousedown",Ae),window.removeEventListener("mouseup",de)),window.removeEventListener("scroll",ne),clearTimeout(De),_e.disconnect(),n.traverse(function(z){z.geometry&&z.geometry.dispose()}),gt("case",o),R=null}}var me=null;function Kt(r){me=r,me.ColorManagement.enabled=!1}var Dt={};function Fn(r,t,n){for(var e=Dt[r]||(Dt[r]=[]),o=null;e.length&&!o;){var s=e.pop();s.renderer.getContext().isContextLost()?Ln(s):o=s}o||(o={renderer:new me.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(Math.min(devicePixelRatio,2)),i.setSize(t,n,!1),i.setClearColor(0,1),i.toneMapping=me.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.outputColorSpace=me.LinearSRGBColorSpace,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function zn(r,t){var n=t.renderer;n.domElement.parentNode&&n.domElement.parentNode.removeChild(n.domElement),n.renderLists.dispose();var e=Dt[r]||(Dt[r]=[]);if(e.length>=1){Ln(t);return}n.setSize(1,1,!1),e.push(t)}function Ln(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var oo=.03,ao=.95,io=.005,so="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",lo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),co=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),uo=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),vo=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),fo=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Lt(r,t){var n=new me.DataTexture(r,t,t,me.RGBAFormat,me.FloatType);return n.minFilter=n.magFilter=me.NearestFilter,n.needsUpdate=!0,n}function Dn(r,t){if(r.sim!==void 0)return r.sim;var n=r.renderer;if(!n.capabilities.isWebGL2||!n.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,s=function(){return new me.WebGLRenderTarget(e,e,{type:me.FloatType,format:me.RGBAFormat,minFilter:me.NearestFilter,magFilter:me.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[s(),s()],c=[s(),s()],b=0,h=Yt(e,t),P=h.p1,E=h.p2,m=h.ref,l=Lt(P,e),p=Lt(E,e),a=new Float32Array(o*4),g=Lt(a,e),S=new Float32Array(o*4),F=Lt(S,e),H=new me.Scene,K=new me.Camera,M=new me.Mesh(new me.PlaneGeometry(2,2),null);M.frustumCulled=!1,H.add(M);var k=function(D,W){return new me.ShaderMaterial({vertexShader:so,fragmentShader:D,uniforms:W,depthTest:!1,depthWrite:!1,blending:me.NoBlending,toneMapped:!1})},C=k(lo,{tPos:{value:null},tVel:{value:null},tTgt:{value:g},tP1:{value:l},tP2:{value:p},time:{value:0},gravity:{value:oo},wind:{value:io},friction:{value:ao},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new me.Vector3},mouseVel:{value:new me.Vector2}}),V=k(co,{tPos:{value:null},tVel:{value:null}}),T=k(uo,{tSrc:{value:null}}),I=new me.ShaderMaterial({vertexShader:vo,fragmentShader:fo,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:g},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:me.AdditiveBlending,vertexColors:!0});function Z(D,W){M.material=D,n.setRenderTarget(W),n.render(H,K)}function G(){I.uniforms.tPos.value=i[b].texture,I.uniforms.tVel.value=c[b].texture}var U={material:I,refAttribute:function(){return new me.BufferAttribute(m,2)},setPoints:function(D,W){var X=jt(D);S.fill(0),a.fill(0),S.set(X.init.subarray(0,W*4)),a.set(X.tgt.subarray(0,W*4)),F.needsUpdate=!0,g.needsUpdate=!0;var R=n.getRenderTarget();b=0,T.uniforms.tSrc.value=F,Z(T,i[0]),n.setRenderTarget(c[0]),n.clear(!0,!1,!1),n.setRenderTarget(R),G()},step:function(D,W){var X=n.getRenderTarget(),R=C.uniforms;R.time.value=D,W?(R.mouseOn.value=1,R.radius.value=W.radius,R.mousePos.value.copy(W.pos),R.mouseVel.value.set(W.vel.x,W.vel.y),R.mouseVelLen.value=W.vel.length()):R.mouseOn.value=0;var y=1-b;R.tPos.value=i[b].texture,R.tVel.value=c[b].texture,Z(C,c[y]),V.uniforms.tPos.value=i[b].texture,V.uniforms.tVel.value=c[y].texture,Z(V,i[y]),b=y,n.setRenderTarget(X),I.uniforms.uTime.value=D,G()},upload:function(){[l,p,g,F].forEach(function(D){n.initTexture(D)})},compile:function(D){var W=M.material;M.material=[T,C,V][D],n.compile(H,K),M.material=W},compileAsync:async function(){var D=M.material;for(var W of[T,C,V])M.material=W,await n.compileAsync(H,K);M.material=D},dispose:function(){i.concat(c).forEach(function(D){D.dispose()}),[l,p,g,F].forEach(function(D){D.dispose()}),[C,V,T,I].forEach(function(D){D.dispose()}),M.geometry.dispose()}};return r.sim=U,U}function In(r,t){var n=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,e=new t.Scene,o=new t.PerspectiveCamera(50,16/9,1,5e3);o.position.set(0,0,700);var s=Fn("case",1920,1080),i=s.renderer,c=null;r.appendChild(i.domElement),e.add(new t.AmbientLight(2760464,1));var b=new t.PointLight(16107370,3,1400);b.position.set(300,350,400),e.add(b);var h=new t.PointLight(13931578,2.4,1200);h.position.set(-300,-100,300),e.add(h);var P=new t.PointLight(5913114,1.2,900);P.position.set(0,200,-300),e.add(P);var E=new t.PointLight(16750916,1.3,600);E.position.set(0,-250,200),e.add(E);var m=0,l=0,p=0,a=0,g=!1,S=0,F=0,H=Math.PI*2/6,K=new t.Vector2(9999,9999),M=new t.Raycaster,k=120,C=new t.Vector3(9999,9999,0),V=new t.Vector3(9999,9999,0),T=new t.Vector3,I=!1,Z=0,G=0,U=8e4,D=.03,W=.95,X=.005,R=U,y=null,f,v,w,$,j,_,N=0,O=!1,ee=0,ae=[new t.Color(13684943),new t.Color(13355977),new t.Color(14013908),new t.Color(13027013),new t.Color(14342873),new t.Color(12632255),new t.Color(12105911),new t.Color(13487564)];function ue(){var d=new t.BufferGeometry;f=new Float32Array(R*3),v=new Float32Array(R*3),w=new Float32Array(R*3),$=new Float32Array(R*3),j=new Float32Array(R),_=new Float32Array(R),d.setAttribute("position",new t.BufferAttribute(f,3)),d.setAttribute("color",new t.BufferAttribute($,3)),d.setAttribute("size",new t.BufferAttribute(j,1)),d.setAttribute("alpha",new t.BufferAttribute(_,1)),d.setAttribute("velocity",new t.BufferAttribute(v,3));var u=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,x=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;c=Dn(s,R),c&&d.setAttribute("ref",c.refAttribute());var J=c?c.material:s.mat||(s.mat=new t.ShaderMaterial({vertexShader:u,fragmentShader:x,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexColors:!0}));y=new t.Points(d,J),c&&(y.frustumCulled=!1),e.add(y)}function te(d,u){return qe(d,u)}function Me(d){N=d.length/4;for(var u=0;u<N;u++){var x=u*3,J=u*4,se=d[J],L=d[J+1],q=d[J+2],A=d[J+3];f[x]=se,f[x+1]=L+40,f[x+2]=q,v[x]=v[x+1]=v[x+2]=0,w[x]=se,w[x+1]=L,w[x+2]=q;var Q=ae[Math.floor(Math.random()*ae.length)],ie=.7+Math.random()*.4;$[x]=Q.r*ie,$[x+1]=Q.g*ie,$[x+2]=Q.b*ie,j[u]=1.8+Math.random()*3.8,_[u]=.3+(A||.7)*.75}c&&c.setPoints(d,N),y.geometry.setDrawRange(0,N),["position","color","size","alpha"].forEach(function(le){y.geometry.attributes[le].needsUpdate=!0}),O=!0}function Pe(d){return te(d,Math.min(R,U)).then(function(u){u.length&&y&&Me(u)})}function Ee(d){if(!(!O||!N)){if(ee+=d,c){c.step(ee,I?{pos:C,vel:T,radius:k}:null);return}for(var u=0;u<N;u++){var x=u*3,J=u*1.37;if(v[x]+=Math.sin(ee*.4+J)*.008+Math.sin(ee*1.1+J*2.3)*.003,v[x+1]+=Math.cos(ee*.35+J*.7)*.008+Math.sin(ee*.9+J*1.5)*.004,v[x+2]+=Math.sin(ee*.25+J*1.1)*.004,v[x+1]-=D*.06,v[x]+=Math.sin(ee*.25+f[x+1]*.008)*X*.6,v[x+2]+=Math.cos(ee*.3+f[x]*.008)*X*.3,I){var se=f[x]-C.x,L=f[x+1]-C.y,q=f[x+2]-C.z,A=se*se+L*L+q*q,Q=k*k;if(A<Q&&A>.25){var ie=Math.sqrt(A),le=ie/k,be=(u*2654435761&65535)/65535,Ce=.6+be*.8,Le=Math.pow(1-le,1.5+be),Te=1+Math.min(T.length()*.12,1),Oe=Le*Ce*1.2*Te,Ie=1/ie;v[x]+=se*Ie*Oe,v[x+1]+=L*Ie*Oe,v[x+2]+=q*Ie*Oe*.2;var nt=.02+be*.06;v[x]+=T.x*Le*nt,v[x+1]+=T.y*Le*nt;var $e=Le*.15;v[x]+=(be-.5)*$e,v[x+1]+=((u*48271&65535)/65535-.5)*$e}}var bt=w[x],rt=w[x+1]+40,Ke=w[x+2],Ne=bt-f[x],Xe=rt-f[x+1],ot=Ke-f[x+2],yt=Math.sqrt(Ne*Ne+Xe*Xe+ot*ot),wt=(u*48271&65535)/65535,at=.003+wt*.003,Ze=1+Math.min(yt*.002,.5),Je=at*Ze;v[x]+=Ne*Je,v[x+1]+=Xe*Je,v[x+2]+=ot*Je;var it=(u*16807&65535)/65535,st=W*(.92+it*.06);v[x]*=st,v[x+1]*=st,v[x+2]*=st,f[x]+=v[x],f[x+1]+=v[x+1],f[x+2]+=v[x+2];var Ot=Math.sqrt(Math.pow(f[x]-w[x],2)+Math.pow(f[x+1]-w[x+1],2)+Math.pow(f[x+2]-w[x+2],2));_[u]=.15+.55*(1-Math.min(Ot*.005,1))+Math.sin(ee*1.5+u*.01)*.05}y.geometry.attributes.position.needsUpdate=!0,y.geometry.attributes.alpha.needsUpdate=!0,y.geometry.attributes.velocity.needsUpdate=!0}}var ke=new t.Matrix4,Ue=new t.Plane().setFromNormalAndCoplanarPoint(new t.Vector3(0,0,1),new t.Vector3),oe=new t.Vector3;function re(d,u){var x=i.domElement.getBoundingClientRect();if(!(x.width===0||x.height===0)&&(K.set((d-x.left)/x.width*2-1,-((u-x.top)/x.height)*2+1),M.setFromCamera(K,o),M.ray.intersectPlane(Ue,oe))){V.copy(C),y&&C.copy(oe).applyMatrix4(ke.copy(y.matrixWorld).invert()),T.subVectors(C,V);var J=T.length();J>15&&T.multiplyScalar(15/J)}}function B(d,u){var x=r.getBoundingClientRect();return d>=x.left&&d<=x.right&&u>=x.top&&u<=x.bottom}var ve=r.querySelector("#logo-coords"),Se=r.querySelector("#logo-drag-label"),Re=!1;if(!n){var Ae=function(d){Z=d.clientX,G=d.clientY;var u=B(d.clientX,d.clientY);if(u){I=!0,re(d.clientX,d.clientY);var x=r.getBoundingClientRect(),J=Math.round(d.clientX-x.left),se=Math.round(d.clientY-x.top);ve&&(ve.textContent="X: "+J+"PX    Y: "+se+"PX")}else I=!1,C.set(9999,9999,0);g&&(m+=(d.clientX-S)*.005,p+=(d.clientY-F)*.005,p=Math.max(-Math.PI/2,Math.min(Math.PI/2,p)),S=d.clientX,F=d.clientY)},de=function(d){B(d.clientX,d.clientY)&&(g=!0,S=d.clientX,F=d.clientY)},he=function(){g=!1,m=0,p=0,l=l%(Math.PI*2),l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2)};window.addEventListener("mousemove",Ae),window.addEventListener("mousedown",de),window.addEventListener("mouseup",he)}function fe(){for(var d=4e3,u=new t.BufferGeometry,x=new Float32Array(d*3),J=new Float32Array(d*3),se=0;se<d;se++){x[se*3]=(Math.random()-.5)*2200,x[se*3+1]=(Math.random()-.5)*1800,x[se*3+2]=-200-Math.random()*1800;var L=ae[Math.floor(Math.random()*ae.length)],q=.2+Math.random()*.3;J[se*3]=L.r*q,J[se*3+1]=L.g*q,J[se*3+2]=L.b*q}u.setAttribute("position",new t.BufferAttribute(x,3)),u.setAttribute("color",new t.BufferAttribute(J,3));var A=document.createElement("canvas");A.width=A.height=32;var Q=A.getContext("2d"),ie=Q.createRadialGradient(16,16,0,16,16,16);ie.addColorStop(0,"rgba(255,255,255,1)"),ie.addColorStop(.3,"rgba(255,255,255,0.6)"),ie.addColorStop(.7,"rgba(255,255,255,0.15)"),ie.addColorStop(1,"rgba(255,255,255,0)"),Q.fillStyle=ie,Q.fillRect(0,0,32,32);var le=s.dustMat||(s.dustMat=new t.PointsMaterial({size:1.5,map:new t.CanvasTexture(A),transparent:!0,opacity:.15,vertexColors:!0,blending:t.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),be=new t.Points(u,le);return be.userData={positions:x,count:d},e.add(be),be}var ge=null,Be='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Fe=new t.Clock,_e=!0,ye=new IntersectionObserver(function(d){_e=d[0].isIntersecting,d[0].isIntersecting&&!Re&&!n&&(Re=!0,ve&&(ve.style.transform="translateY(0)"),Se&&(Se.style.transform="translateY(0)"))},{threshold:.1});ye.observe(r);var De=!1,Y=null,ne=0;function ce(){if(De=!0,clearTimeout(Y),Y=setTimeout(function(){De=!1},150),!n){var d=mt();d.known&&(Z=d.x,G=d.y);var u=B(Z,G);u?(I=!0,re(Z,G)):(I=!1,C.set(9999,9999,0))}}window.addEventListener("scroll",ce,{passive:!0});var We=null;function ze(){if(We=requestAnimationFrame(ze),!!_e){ne++;var d=Math.min(Fe.getDelta(),.05),u=Fe.elapsedTime;if(n)l+=H*d;else{var x=m-l;x=x%(Math.PI*2),x>Math.PI&&(x-=Math.PI*2),x<-Math.PI&&(x+=Math.PI*2),l+=x*.12,a+=(p-a)*.12}if(y&&(y.rotation.x=a,y.rotation.y=l,y.position.y=-15),ge){for(var J=ge.userData.positions,se=0;se<ge.userData.count;se++)J[se*3+1]+=Math.sin(u*.2+se)*.05,J[se*3]+=Math.cos(u*.15+se*.5)*.03;ge.geometry.attributes.position.needsUpdate=!0,ge.rotation.y+=1e-4,ge.position.x=-l*35*.35,ge.position.y=a*28*.35}b.position.x=300+Math.sin(u*.3)*100,b.position.y=350+Math.cos(u*.2)*80,h.intensity=2+Math.sin(u*.5)*.4,E.intensity=.8+Math.sin(u*.4+1)*.3,!(n&&De&&ne%4!==0)&&(Ee(d),i.render(e,o))}}var xe=!1;function z(){return new Promise(function(d){requestAnimationFrame(function(){setTimeout(d,0)})})}return(async function(){await Promise.all([St(R),qe(Be,Math.min(R,U))]),await z(),!xe&&(ue(),await z(),!xe&&(c&&c.upload(),await z(),!xe&&(c&&await c.compileAsync(),!xe&&(await z(),!xe&&(ge=n?null:fe(),await Pe(Be),await z(),!xe&&(await i.compileAsync(e,o),!xe&&(await z(),!xe&&ze())))))))})(),function(){xe=!0,cancelAnimationFrame(We),n||(window.removeEventListener("mousemove",Ae),window.removeEventListener("mousedown",de),window.removeEventListener("mouseup",he)),window.removeEventListener("scroll",ce),clearTimeout(Y),ye.disconnect(),e.traverse(function(d){d.geometry&&d.geometry.dispose()}),zn("case",s),y=null}}function kn(r){var t=new THREE.Scene,n=new THREE.PerspectiveCamera(50,1,1,5e3);n.position.set(0,0,700);var e=ht("card",1080,1080),o=e.renderer,s=null;r.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var i=new THREE.PointLight(16107370,3,1400);i.position.set(300,350,400),t.add(i);var c=new THREE.PointLight(13931578,2.4,1200);c.position.set(-300,-100,300),t.add(c);var b=new THREE.PointLight(5913114,1.2,900);b.position.set(0,200,-300),t.add(b);var h=new THREE.PointLight(16750916,1.3,600);h.position.set(0,-250,200),t.add(h);var P=0,E=Math.PI*2/6,m=8e4,l=.03,p=.95,a=.005,g=12e4,S=null,F,H,K,M,k,C,V=0,T=!1,I=0,Z=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function G(){var oe=new THREE.BufferGeometry;F=new Float32Array(g*3),H=new Float32Array(g*3),K=new Float32Array(g*3),M=new Float32Array(g*3),k=new Float32Array(g),C=new Float32Array(g),oe.setAttribute("position",new THREE.BufferAttribute(F,3)),oe.setAttribute("color",new THREE.BufferAttribute(M,3)),oe.setAttribute("size",new THREE.BufferAttribute(k,1)),oe.setAttribute("alpha",new THREE.BufferAttribute(C,1)),oe.setAttribute("velocity",new THREE.BufferAttribute(H,3));var re=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,B=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;s=xt(e,g),s&&oe.setAttribute("ref",s.refAttribute());var ve=s?s.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:re,fragmentShader:B,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));S=new THREE.Points(oe,ve),s&&(S.frustumCulled=!1),t.add(S)}function U(oe,re){return qe(oe,re)}function D(oe){V=oe.length/4;for(var re=0;re<V;re++){var B=re*3,ve=re*4,Se=oe[ve],Re=oe[ve+1],Ae=oe[ve+2],de=oe[ve+3];F[B]=Se,F[B+1]=Re+40,F[B+2]=Ae,H[B]=H[B+1]=H[B+2]=0,K[B]=Se,K[B+1]=Re,K[B+2]=Ae;var he=Z[Math.floor(Math.random()*Z.length)],fe=.7+Math.random()*.4;M[B]=he.r*fe,M[B+1]=he.g*fe,M[B+2]=he.b*fe,k[re]=1.8+Math.random()*3.8,C[re]=.3+(de||.7)*.75}s&&s.setPoints(oe,V),S.geometry.setDrawRange(0,V),["position","color","size","alpha"].forEach(function(ge){S.geometry.attributes[ge].needsUpdate=!0}),T=!0}function W(oe){return U(oe,Math.min(g,m)).then(function(re){re.length&&S&&D(re)})}function X(oe){if(!(!T||!V)){if(I+=oe,s){s.step(I,null);return}for(var re=0;re<V;re++){var B=re*3,ve=re*1.37;H[B]+=Math.sin(I*.4+ve)*.008+Math.sin(I*1.1+ve*2.3)*.003,H[B+1]+=Math.cos(I*.35+ve*.7)*.008+Math.sin(I*.9+ve*1.5)*.004,H[B+2]+=Math.sin(I*.25+ve*1.1)*.004,H[B+1]-=l*.06,H[B]+=Math.sin(I*.25+F[B+1]*.008)*a*.6,H[B+2]+=Math.cos(I*.3+F[B]*.008)*a*.3;var Se=K[B],Re=K[B+1]+40,Ae=K[B+2],de=Se-F[B],he=Re-F[B+1],fe=Ae-F[B+2],ge=Math.sqrt(de*de+he*he+fe*fe),Be=(re*48271&65535)/65535,Fe=.003+Be*.003,_e=1+Math.min(ge*.002,.5),ye=Fe*_e;H[B]+=de*ye,H[B+1]+=he*ye,H[B+2]+=fe*ye;var De=(re*16807&65535)/65535,Y=p*(.92+De*.06);H[B]*=Y,H[B+1]*=Y,H[B+2]*=Y,F[B]+=H[B],F[B+1]+=H[B+1],F[B+2]+=H[B+2];var ne=Math.sqrt(Math.pow(F[B]-K[B],2)+Math.pow(F[B+1]-K[B+1],2)+Math.pow(F[B+2]-K[B+2],2));C[re]=.15+.55*(1-Math.min(ne*.005,1))+Math.sin(I*1.5+re*.01)*.05}S.geometry.attributes.position.needsUpdate=!0,S.geometry.attributes.alpha.needsUpdate=!0,S.geometry.attributes.velocity.needsUpdate=!0}}G();for(var R=4e3,y=new THREE.BufferGeometry,f=new Float32Array(R*3),v=new Float32Array(R*3),w=0;w<R;w++){f[w*3]=(Math.random()-.5)*2200,f[w*3+1]=(Math.random()-.5)*1800,f[w*3+2]=-200-Math.random()*1800;var $=Z[Math.floor(Math.random()*Z.length)],j=.2+Math.random()*.3;v[w*3]=$.r*j,v[w*3+1]=$.g*j,v[w*3+2]=$.b*j}y.setAttribute("position",new THREE.BufferAttribute(f,3)),y.setAttribute("color",new THREE.BufferAttribute(v,3));var _=document.createElement("canvas");_.width=_.height=32;var N=_.getContext("2d"),O=N.createRadialGradient(16,16,0,16,16,16);O.addColorStop(0,"rgba(255,255,255,1)"),O.addColorStop(.3,"rgba(255,255,255,0.6)"),O.addColorStop(.7,"rgba(255,255,255,0.15)"),O.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=O,N.fillRect(0,0,32,32);var ee=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(_),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(y,ee);t.add(ae);var ue='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';W(ue);var te=new THREE.Clock,Me=!1,Pe=new IntersectionObserver(function(oe){Me=oe[0].isIntersecting},{threshold:0});Pe.observe(r);var Ee=r.querySelectorAll("#logo-coords, #logo-drag-label");Ee.forEach(function(oe){oe.parentElement.style.display="none"});var ke=null;function Ue(){if(ke=requestAnimationFrame(Ue),!!Me){var oe=Math.min(te.getDelta(),.05),re=te.elapsedTime;P+=E*oe,S&&(S.rotation.y=P,S.position.y=5,S.scale.setScalar(.85));for(var B=0;B<R;B++)f[B*3+1]+=Math.sin(re*.2+B)*.05,f[B*3]+=Math.cos(re*.15+B*.5)*.03;y.attributes.position.needsUpdate=!0,ae.rotation.y+=1e-4,ae.position.x=-P*35*.35,i.position.x=300+Math.sin(re*.3)*100,i.position.y=350+Math.cos(re*.2)*80,c.intensity=2+Math.sin(re*.5)*.4,h.intensity=.8+Math.sin(re*.4+1)*.3,X(oe),o.render(t,n)}}return Ue(),function(){cancelAnimationFrame(ke),Pe.disconnect(),t.traverse(function(oe){oe.geometry&&oe.geometry.dispose()}),gt("card",e),S=null}}var Un="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",po="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js";function _n(r){let t=r.querySelector("#logo-canvas-container");if(!t)return;let n=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,s=null;if(!n&&new URLSearchParams(location.search).get("axion")==="next"){var i=po;import(i).then(function(c){o||(Kt(c),s=In(t,c))})}else Tt(Un).then(function(){o||(s=n?mo(t):Rn(t))});return function(){o=!0,s&&s()}}return n?e():pt(t,e)}function Vn(r){let t=r.querySelector("#axion-card");if(t)return pt(t,function(){let n=!1,e=null;return Tt(Un).then(function(){n||(e=kn(t))}),function(){n=!0,e&&e()}})}function mo(r){var t="ontouchstart"in window||navigator.maxTouchPoints>0,n=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=ht("home",1920,1080),s=o.renderer,i=null;r.appendChild(s.domElement),n.add(new THREE.AmbientLight(2760464,1));var c=new THREE.PointLight(16107370,3,1400);c.position.set(300,350,400),n.add(c);var b=new THREE.PointLight(13931578,2.4,1200);b.position.set(-300,-100,300),n.add(b);var h=new THREE.PointLight(5913114,1.2,900);h.position.set(0,200,-300),n.add(h);var P=new THREE.PointLight(16750916,1.3,600);P.position.set(0,-250,200),n.add(P);var E=0,m=0,l=0,p=0,a=!1,g=0,S=0,F=Math.PI*2/6,H=new THREE.Vector2(9999,9999),K=new THREE.Raycaster,M=120,k=new THREE.Vector3(9999,9999,0),C=new THREE.Vector3(9999,9999,0),V=new THREE.Vector3,T=!1,I=0,Z=0,G=8e4,U=.03,D=.95,W=.005,X=12e4,R=null,y,f,v,w,$,j,_=0,N=!1,O=!1,ee=0,ae=0,ue=null,te=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Me(){var L=new THREE.BufferGeometry;y=new Float32Array(X*3),f=new Float32Array(X*3),v=new Float32Array(X*3),w=new Float32Array(X*3),$=new Float32Array(X),j=new Float32Array(X),L.setAttribute("position",new THREE.BufferAttribute(y,3)),L.setAttribute("color",new THREE.BufferAttribute(w,3)),L.setAttribute("size",new THREE.BufferAttribute($,1)),L.setAttribute("alpha",new THREE.BufferAttribute(j,1)),L.setAttribute("velocity",new THREE.BufferAttribute(f,3));var q=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,A=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=xt(o,X),i&&L.setAttribute("ref",i.refAttribute());var Q=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:q,fragmentShader:A,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));R=new THREE.Points(L,Q),i&&(R.frustumCulled=!1),n.add(R)}function Pe(L,q){return qe(L,q)}function Ee(L){_=L.length/4;for(var q=0;q<_;q++){var A=q*3,Q=q*4,ie=L[Q],le=L[Q+1],be=L[Q+2],Ce=L[Q+3];y[A]=ie,y[A+1]=le+40,y[A+2]=be,f[A]=f[A+1]=f[A+2]=0,v[A]=ie,v[A+1]=le,v[A+2]=be;var Le=te[Math.floor(Math.random()*te.length)],Te=.7+Math.random()*.4;w[A]=Le.r*Te,w[A+1]=Le.g*Te,w[A+2]=Le.b*Te,$[q]=1.8+Math.random()*3.8,j[q]=.3+(Ce||.7)*.75}i&&i.setPoints(L,_),R.geometry.setDrawRange(0,_),["position","color","size","alpha"].forEach(function(Oe){R.geometry.attributes[Oe].needsUpdate=!0}),N=!0,O=!1,ee=1}function ke(L){return Pe(L,Math.min(X,G)).then(function(q){q.length&&R&&Ee(q)})}function Ue(L){if(!(!N||!_)){if(ae+=L,i){i.step(ae,T&&ne==="interactive"?{pos:k,vel:V,radius:M}:null);return}for(var q=0;q<_;q++){var A=q*3,Q=q*1.37;if(f[A]+=Math.sin(ae*.4+Q)*.008+Math.sin(ae*1.1+Q*2.3)*.003,f[A+1]+=Math.cos(ae*.35+Q*.7)*.008+Math.sin(ae*.9+Q*1.5)*.004,f[A+2]+=Math.sin(ae*.25+Q*1.1)*.004,f[A+1]-=U*.06,f[A]+=Math.sin(ae*.25+y[A+1]*.008)*W*.6,f[A+2]+=Math.cos(ae*.3+y[A]*.008)*W*.3,T&&ne==="interactive"){var ie=y[A]-k.x,le=y[A+1]-k.y,be=y[A+2]-k.z,Ce=ie*ie+le*le+be*be,Le=M*M;if(Ce<Le&&Ce>.25){var Te=Math.sqrt(Ce),Oe=Te/M,Ie=(q*2654435761&65535)/65535,nt=.6+Ie*.8,$e=Math.pow(1-Oe,1.5+Ie),bt=1+Math.min(V.length()*.12,1),rt=$e*nt*1.2*bt,Ke=1/Te;f[A]+=ie*Ke*rt,f[A+1]+=le*Ke*rt,f[A+2]+=be*Ke*rt*.2;var Ne=.02+Ie*.06;f[A]+=V.x*$e*Ne,f[A+1]+=V.y*$e*Ne;var Xe=$e*.15;f[A]+=(Ie-.5)*Xe,f[A+1]+=((q*48271&65535)/65535-.5)*Xe}}var ot=v[A],yt=v[A+1]+40,wt=v[A+2],at=ot-y[A],Ze=yt-y[A+1],Je=wt-y[A+2],it=Math.sqrt(at*at+Ze*Ze+Je*Je),st=(q*48271&65535)/65535,Ot=.003+st*.003,Lr=1+Math.min(it*.002,.5),Bt=Ot*Lr;f[A]+=at*Bt,f[A+1]+=Ze*Bt,f[A+2]+=Je*Bt;var Dr=(q*16807&65535)/65535,Ht=D*(.92+Dr*.06);f[A]*=Ht,f[A+1]*=Ht,f[A+2]*=Ht,y[A]+=f[A],y[A+1]+=f[A+1],y[A+2]+=f[A+2];var Ir=Math.sqrt(Math.pow(y[A]-v[A],2)+Math.pow(y[A+1]-v[A+1],2)+Math.pow(y[A+2]-v[A+2],2));j[q]=.15+.55*(1-Math.min(Ir*.005,1))+Math.sin(ae*1.5+q*.01)*.05}R.geometry.attributes.position.needsUpdate=!0,R.geometry.attributes.alpha.needsUpdate=!0,R.geometry.attributes.velocity.needsUpdate=!0}}var oe=new THREE.Matrix4,re=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),B=new THREE.Vector3;function ve(L,q){var A=s.domElement.getBoundingClientRect();if(!(A.width===0||A.height===0)&&(H.set((L-A.left)/A.width*2-1,-((q-A.top)/A.height)*2+1),K.setFromCamera(H,e),K.ray.intersectPlane(re,B))){C.copy(k),R&&k.copy(B).applyMatrix4(oe.copy(R.matrixWorld).invert()),V.subVectors(k,C);var Q=V.length();Q>15&&V.multiplyScalar(15/Q)}}var Se=null;function Re(){return Se||(Se=r.closest('[data-flip-element="target"]')||r),Se}function Ae(L,q){var A=Re().getBoundingClientRect();return L>=A.left&&L<=A.right&&q>=A.top&&q<=A.bottom}var de=r.querySelector("#logo-coords"),he=r.querySelector("#logo-drag-label"),fe=!1;function ge(L){if(I=L.clientX,Z=L.clientY,t||ne!=="interactive"){T=!1,k.set(9999,9999,0);return}var q=Ae(L.clientX,L.clientY);if(q){T=!0,ve(L.clientX,L.clientY);var A=Re().getBoundingClientRect(),Q=Math.round(L.clientX-A.left),ie=Math.round(L.clientY-A.top);de&&(de.textContent="X: "+Q+"PX    Y: "+ie+"PX")}else T=!1,k.set(9999,9999,0);a&&(E+=(L.clientX-g)*.005,l+=(L.clientY-S)*.005,l=Math.max(-Math.PI/2,Math.min(Math.PI/2,l)),g=L.clientX,S=L.clientY)}function Be(L){t||ne!=="interactive"||Ae(L.clientX,L.clientY)&&(a=!0,g=L.clientX,S=L.clientY)}function Fe(){t||(a=!1,E=0,l=0,m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2))}window.addEventListener("mousemove",ge),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",Fe);function _e(){for(var L=4e3,q=new THREE.BufferGeometry,A=new Float32Array(L*3),Q=new Float32Array(L*3),ie=0;ie<L;ie++){A[ie*3]=(Math.random()-.5)*2200,A[ie*3+1]=(Math.random()-.5)*1800,A[ie*3+2]=-200-Math.random()*1800;var le=te[Math.floor(Math.random()*te.length)],be=.2+Math.random()*.3;Q[ie*3]=le.r*be,Q[ie*3+1]=le.g*be,Q[ie*3+2]=le.b*be}q.setAttribute("position",new THREE.BufferAttribute(A,3)),q.setAttribute("color",new THREE.BufferAttribute(Q,3));var Ce=document.createElement("canvas");Ce.width=Ce.height=32;var Le=Ce.getContext("2d"),Te=Le.createRadialGradient(16,16,0,16,16,16);Te.addColorStop(0,"rgba(255,255,255,1)"),Te.addColorStop(.3,"rgba(255,255,255,0.6)"),Te.addColorStop(.7,"rgba(255,255,255,0.15)"),Te.addColorStop(1,"rgba(255,255,255,0)"),Le.fillStyle=Te,Le.fillRect(0,0,32,32);var Oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(Ce),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ie=new THREE.Points(q,Oe);return Ie.userData={positions:A,count:L},n.add(Ie),Ie}Me();var ye=_e(),De='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';ke(De);var Y=new THREE.Clock,ne="spin",ce=null;function We(){if(t){ne="spin";return}if(ce===null){var L=document.querySelector(".scaling-element-video");ce=L&&getComputedStyle(L).display!=="none"}if(!ce){ne="spin";return}var q=window._flipProgress||0;q>.85?ne="interactive":q>.7?ne="transition":ne="spin"}var ze="spin",xe=!0,z=new IntersectionObserver(function(L){xe=L[0].isIntersecting},{threshold:0});z.observe(r);var d=!1,u=null,x=0;function J(){d=!0,clearTimeout(u),u=setTimeout(function(){d=!1},150);var L=mt();L.known&&(I=L.x,Z=L.y);var q=Ae(I,Z);q?(T=!0,ve(I,Z)):(T=!1,k.set(9999,9999,0))}window.addEventListener("scroll",J,{passive:!0});function se(){if(ue=requestAnimationFrame(se),!!xe){x++;var L=Math.min(Y.getDelta(),.05),q=Y.elapsedTime;We(),ze==="interactive"&&ne!=="interactive"&&(T=!1,k.set(9999,9999,0),a=!1);var A=ne==="transition"||ne==="interactive";if(A&&!fe?(fe=!0,he&&(he.style.transform="translateY(0)"),de&&(de.style.transform="translateY(0)")):!A&&fe&&(fe=!1,he&&(he.style.transform="translateY(100%)"),de&&(de.style.transform="translateY(100%)")),ze=ne,T&&!Ae(I,Z)&&(T=!1,k.set(9999,9999,0)),ne==="spin")m+=F*L,p+=(0-p)*.05;else if(ne==="transition")m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2),m+=(0-m)*.025,p+=(0-p)*.025;else{var Q=E-m;Q=Q%(Math.PI*2),Q>Math.PI&&(Q-=Math.PI*2),Q<-Math.PI&&(Q+=Math.PI*2),m+=Q*.12,p+=(l-p)*.12}R&&(R.rotation.x=p,R.rotation.y=m,R.scale.setScalar(1),R.position.y=-15);for(var ie=ye.userData.positions,le=0;le<ye.userData.count;le++)ie[le*3+1]+=Math.sin(q*.2+le)*.05,ie[le*3]+=Math.cos(q*.15+le*.5)*.03;ye.geometry.attributes.position.needsUpdate=!0,ye.rotation.y+=1e-4,ye.position.x=-m*35*.35,ye.position.y=p*28*.35,c.position.x=300+Math.sin(q*.3)*100,c.position.y=350+Math.cos(q*.2)*80,b.intensity=2+Math.sin(q*.5)*.4,P.intensity=.8+Math.sin(q*.4+1)*.3,!(t&&d&&x%4!==0)&&(Ue(L),s.render(n,e))}}return se(),function(){cancelAnimationFrame(ue),window.removeEventListener("mousemove",ge),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",Fe),window.removeEventListener("scroll",J),clearTimeout(u),z.disconnect(),n.traverse(function(L){L.geometry&&L.geometry.dispose()}),gt("home",o),R=null}}function On(r){let t=document.querySelector("[data-load-wrap]");if(!t)return null;we.stop();let n=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),s=Array.from(t.querySelectorAll("[data-load-text]")),i=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),c=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Ye},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(i.length&&c.set(i,{autoAlpha:1},0),s.length>=2){let b=new SplitText(s[0],{type:"lines,chars",mask:"lines"}),h=new SplitText(s[1],{type:"lines,chars",mask:"lines"});gsap.set([b.chars,h.chars],{autoAlpha:0,yPercent:125}),gsap.set(s,{autoAlpha:1}),c.to(b.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),c.to(b.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),c.to(h.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),c.to(h.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return c}var Ve={duration:.8,ease:"expo.out"},Zt=.08,ho={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Bn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Hn(r,t){var n=(1-t)*100+"%";return r==="left"?"inset(0% 0% 0% "+n+")":r==="up"?"inset("+n+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+n+" 0%)":"inset(0% "+n+" 0% 0%)"}function go(r,t){var n=document.createElement("div");return n.className="highlight-marker-bar",Object.assign(n.style,{backgroundColor:r,transformOrigin:t}),n}function qn(r){var t=r.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var n=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var s=o.getAttribute("data-marker-direction")||"right",i=o.getAttribute("data-marker-theme")||"#000000",c=o.getAttribute("data-marker-scroll-start")||"top 90%",b=i.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(i).trim()||i,h=Bn[s]||Bn.right,P=ho[o.getAttribute("data-highlight-marker-reveal")]||null;P&&(b=P.bar);var E=o.closest("[data-cursor-label]"),m={timeline:null,scrollTrigger:null,split:null,listeners:[]},l=!1,p=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",autoSplit:!0,onSplit:function(a){m.timeline&&m.timeline.kill(),m.scrollTrigger&&m.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(C){C.remove()}),m.listeners.forEach(function(C){C.el.removeEventListener(C.type,C.fn)}),m.listeners=[],l=!1;var g=a.lines,S=gsap.timeline({paused:!0,onComplete:function(){l=!0}});if(g.forEach(function(C,V){gsap.set(C,{position:"relative",overflow:"hidden"});var T=go(b,h.origin);gsap.set(T,{[h.prop]:0}),C.appendChild(T),P&&(gsap.set(C,{zIndex:0,color:P.text}),gsap.set(T,{zIndex:-1})),S.to(T,{[h.prop]:1,duration:Ve.duration,ease:Ve.ease},V*Zt);var I=function(){l&&(gsap.to(T,{[h.prop]:0,duration:Ve.duration,ease:Ve.ease}),P&&gsap.to(C,{color:P.hoverText,duration:Ve.duration,ease:Ve.ease}))},Z=function(){l&&(gsap.to(T,{[h.prop]:1,duration:Ve.duration,ease:Ve.ease}),P&&gsap.to(C,{color:P.text,duration:Ve.duration,ease:Ve.ease}))};!P&&e&&(C.addEventListener("mouseenter",I),C.addEventListener("mouseleave",Z),m.listeners.push({el:C,type:"mouseenter",fn:I},{el:C,type:"mouseleave",fn:Z}))}),m.timeline=S,E){S.kill();var F=o.querySelectorAll(".highlight-marker-bar");gsap.set(g,{clipPath:Hn(s,0)});var H=function(C){gsap.to(F,{[h.prop]:C,duration:Ve.duration,ease:Ve.ease,stagger:Zt,overwrite:!0}),gsap.to(g,{clipPath:Hn(s,C),duration:Ve.duration,ease:Ve.ease,stagger:Zt,overwrite:!0})},K=function(){H(1)},M=function(){H(0)};E.addEventListener("cursorlabel:enter",K),E.addEventListener("cursorlabel:leave",M),m.listeners.push({el:E,type:"cursorlabel:enter",fn:K},{el:E,type:"cursorlabel:leave",fn:M});return}var k=ScrollTrigger.create({trigger:o,start:c,once:!0,onEnter:function(){S.play()}});m.scrollTrigger=k}});m.split=p,n.push(m)}),function(){n.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(s){s.el.removeEventListener(s.type,s.fn)}),o.split&&o.split.revert()})}}function Gn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,n=.4,e=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let s=o.querySelectorAll("[data-cursor-marquee-text-target]"),i=r.querySelectorAll("[data-cursor-marquee-text]");if(!i.length)return;let c=gsap.quickTo(o,"x",{duration:n,ease:"power3"}),b=gsap.quickTo(o,"y",{duration:n,ease:"power3"}),h=null,P=E=>{c(E.clientX),b(E.clientY)};return window.addEventListener("pointermove",P,{passive:!0}),i.forEach(E=>{E.addEventListener("mouseenter",()=>{h&&clearTimeout(h);let m=E.getAttribute("data-cursor-marquee-text")||"",l=(m.length||1)/e;s.forEach(p=>{p.textContent=m,p.style.animationPlayState="running",p.style.animationDuration=l+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),E.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),h&&clearTimeout(h),h=setTimeout(()=>{s.forEach(m=>{m.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",P),clearTimeout(h),gsap.killTweensOf(o)}}function Wn(r){let t=[...r.querySelectorAll("video[autoplay]")].filter(o=>!o.closest("[data-bunny-player-init]"));if(!t.length)return;let n=o=>{let s=o.play();s&&s.catch&&s.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(s=>{let i=s.target;s.isIntersecting?n(i):i.paused||i.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Nn(r){let t=r.querySelectorAll("[data-flip-element='wrapper']"),n=r.querySelector("[data-flip-element='target']");if(t.length<2||!n)return;let e;function o(){e&&(e.kill(),gsap.set(n,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(c){window._flipProgress=c.progress}}}),t.forEach(function(c,b){let h=b+1;if(h<t.length){let P=t[h],E=P.getBoundingClientRect(),m=c.getBoundingClientRect(),l=E.top+window.pageYOffset+P.offsetHeight/2,p=m.top+window.pageYOffset+c.offsetHeight/2,a=l-p;e.add(Flip.fit(n,P,{duration:a,ease:"none"}))}})}o();let s,i=function(){clearTimeout(s),s=setTimeout(function(){o()},100)};return window.addEventListener("resize",i),function(){clearTimeout(s),window.removeEventListener("resize",i),e&&e.kill(),window._flipProgress=0}}var xo="150%";function bo(r){let t=[];return r.querySelectorAll("textPath").forEach(function(n){let e=n.textContent;n.textContent="";for(let o of e){if(o===" "){n.append(" ");continue}let s=document.createElementNS("http://www.w3.org/2000/svg","tspan");s.textContent=o,n.append(s),t.push(s)}}),t}var It=new WeakMap;function Xn(r){let t=r.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let n=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!n.length)return function(){};let e=n.map(function(s){return Array.from(s.querySelectorAll("textPath")).map(function(i){return i.textContent})}),o=n.map(bo);return o.forEach(function(s){gsap.set(s,{fillOpacity:0})}),It.set(r,{wrap:t,lines:n,lineChars:o}),function(){It.delete(r),n.forEach(function(s,i){s.querySelectorAll("textPath").forEach(function(c,b){c.textContent=e[i][b]})})}}function Yn(r,t){return r.lines.forEach(function(n,e){let o=r.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(n.dataset.at)||0)*.7)}),t}function jn(r,t){let n=It.get(r);return n&&t.contains(n.wrap)?Yn(n,gsap.timeline()):null}function $n(r){let t=It.get(r);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let n=Yn(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+xo,pin:!0,scrub:!0}}));return function(){n.scrollTrigger&&n.scrollTrigger.kill(!0),n.kill()}}var Qe=170,en=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Kn="sine.inOut",Zn={start:"top 25%"},Jt={duration:510,stagger:40},wo=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],kt={duration:935,ease:"sine.in"},Et={at:.6,duration:170,stagger:40,ease:"expo.out"},Po=100,Qt=1190,Jn="http://www.w3.org/2000/svg",tn=new WeakMap;function Qn(r){let t=r.querySelector('[data-scroll-driven="wrap"]'),n=t&&t.querySelector('[data-scroll-driven="stage"]');if(!n||getComputedStyle(t).display==="none")return function(){};let e=document.createElementNS(Jn,"svg");e.setAttribute("viewBox","0 0 1360 680"),e.setAttribute("aria-hidden","true"),e.setAttribute("preserveAspectRatio","none"),e.style.cssText="display:block;width:100%;height:100%;overflow:visible";let o=document.createElementNS(Jn,"path");o.setAttribute("fill","currentColor"),e.appendChild(o),n.appendChild(e);let s=document.createElement("div");s.style.cssText="position:absolute;inset:0;background:#fff;pointer-events:none;clip-path:circle(0px at 75% 50%)",n.appendChild(s);let i=en.map(([,m])=>({x:m[0]*Qe,y:-Qe,o:m.length===2})),c={v:0},b={v:0};function h(){let m="";for(let p=0;p<i.length;p++){let a=i[p],g=a.o&&c.v>0,S=g?a.y-c.v:Math.max(a.y,0),F=(g?a.y-c.v:a.y)+Qe;F-S<.01||(m+="M"+a.x.toFixed(2)+" "+S.toFixed(2)+"H"+(a.x+Qe).toFixed(2)+"V"+F.toFixed(2)+"H"+a.x.toFixed(2)+"Z")}o.setAttribute("d",m);let l=b.v*Math.hypot(n.clientWidth*.75,n.clientHeight*.5)*1.01;s.style.clipPath="circle("+l.toFixed(1)+"px at 75% 50%)"}h();let P=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(m){return SplitText.create(m,{type:"lines",mask:"lines"})}),E=P.flatMap(function(m){return m.lines});return gsap.set(E,{yPercent:110}),tn.set(r,{wrap:t,stage:n,blocks:i,lift:c,white:b,omLines:E,render:h}),function(){tn.delete(r),gsap.killTweensOf(i.concat(c,b,E)),e.remove(),s.remove(),P.forEach(function(m){m.revert()})}}function er(r){let t=tn.get(r);if(!t)return function(){};let n=gsap.timeline({paused:!0,onUpdate:t.render}),e=jn(r,t.wrap),o=0,s=1;function i(){let h=t.stage.getBoundingClientRect();s=h.width/1360;let P=h.height/680;o=parseFloat(Zn.start.split(" ")[1])/100*window.innerHeight/s,n.clear(),en.forEach(function([a,g],S){n.fromTo(t.blocks[S],{y:-Qe},{y:a*Qe,duration:o+Jt.duration-3*Jt.stagger,ease:Kn,immediateRender:!1},g[0]*Jt.stagger)});let E=gsap.timeline();wo.forEach(function(a,g){en.forEach(function([S,F],H){if(F.length<g+2||F[g]===F[g+1])return;let[K,M]=a.cols[F[g+1]];(g?E:n).fromTo(t.blocks[H],{x:F[g]*Qe},{x:F[g+1]*Qe,duration:M,ease:Kn,immediateRender:!1},(g?0:o)+a.at+K)})});let m=4*Qe+Math.max(0,window.innerHeight-h.height)/P+20,l=m*P/s;n.fromTo(t.lift,{v:0},{v:m,duration:l,ease:"none",immediateRender:!1},o+Qt),n.add(E,o+Qt+l);let p=o+Qt+l+E.duration();n.fromTo(t.white,{v:0},{v:1,duration:kt.duration,ease:kt.ease,immediateRender:!1},p),t.omLines.length&&n.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:Et.duration,stagger:Et.stagger,ease:Et.ease,immediateRender:!1},p+Et.at*kt.duration),e&&(e.duration(1.5*window.innerHeight/s),n.add(e,p+Et.at*kt.duration+Po))}i(),ScrollTrigger.addEventListener("refreshInit",i);let c=ScrollTrigger.create({trigger:t.wrap,start:"top top",end:()=>"+="+(n.duration()-o)*s,pin:!0}),b=ScrollTrigger.create({animation:n,trigger:t.wrap,start:Zn.start,end:()=>"+="+n.duration()*s,scrub:!0});return function(){ScrollTrigger.removeEventListener("refreshInit",i),b.kill(),c.kill(!0),n.kill()}}function nn(r){var t=[];function n(l,p,a,g){l.addEventListener(p,a,g),t.push(function(){l.removeEventListener(p,a,g)})}r.querySelectorAll("[data-bunny-player-init]").forEach(function(l){var p=l.getAttribute("data-player-src");if(!p)return;var a=l.querySelector("video");if(!a)return;try{a.pause()}catch(Y){}try{a.removeAttribute("src"),a.load()}catch(Y){}function g(Y){l.getAttribute("data-player-status")!==Y&&l.setAttribute("data-player-status",Y)}function S(Y){a.muted=!!Y,l.setAttribute("data-player-muted",a.muted?"true":"false")}function F(Y){l.setAttribute("data-player-fullscreen",Y?"true":"false")}function H(Y){l.setAttribute("data-player-activated",Y?"true":"false")}l.hasAttribute("data-player-activated")||H(!1);var K=l.querySelector("[data-player-timeline]"),M=l.querySelector("[data-player-progress]"),k=l.querySelector("[data-player-buffered]"),C=l.querySelector("[data-player-timeline-handle]"),V=l.querySelectorAll("[data-player-time-duration]"),T=l.querySelectorAll("[data-player-time-progress]"),I=l.getAttribute("data-player-update-size"),Z=l.getAttribute("data-player-lazy"),G=Z==="true",U=Z==="meta",D=l.getAttribute("data-player-autoplay")==="true",W=l.getAttribute("data-player-muted")==="true",X=!1;D?(S(!0),a.loop=!0):S(W),a.setAttribute("muted",""),a.setAttribute("playsinline",""),a.setAttribute("webkit-playsinline",""),a.playsInline=!0,typeof a.disableRemotePlayback!="undefined"&&(a.disableRemotePlayback=!0),D&&(a.autoplay=!1);var R=!!a.canPlayType("application/vnd.apple.mpegurl"),y=R&&"ManagedMediaSource"in window,f=!!(window.Hls&&Hls.isSupported())&&!y;if(I==="true"&&!U&&!G){var v=a.preload;a.preload="metadata";var w=function(){h(l,I,a.videoWidth,a.videoHeight),a.removeEventListener("loadedmetadata",w),a.preload=v||""};n(a,"loadedmetadata",w,{once:!0}),a.src=p}function $(){m(p,f).then(function(Y){Y.width&&Y.height&&h(l,I,Y.width,Y.height),V.length&&isFinite(Y.duration)&&Y.duration>0&&s(V,o(Y.duration)),b(l,X)})}var j=!1,_=!1,N="";function O(){if(!j){if(j=!0,l._hls){try{l._hls.destroy()}catch(ne){}l._hls=null}if(y)a.preload=G||U?"auto":a.preload,a.src=p,n(a,"loadedmetadata",function(){b(l,X),I==="true"&&h(l,I,a.videoWidth,a.videoHeight),V.length&&s(V,o(a.duration))},{once:!0});else if(f){var Y=new Hls({maxBufferLength:10});Y.attachMedia(a),Y.on(Hls.Events.MEDIA_ATTACHED,function(){Y.loadSource(p)}),Y.on(Hls.Events.MANIFEST_PARSED,function(){if(b(l,X),I==="true"){var ne=Y.levels||[],ce=i(ne);ce&&ce.width&&ce.height&&h(l,I,ce.width,ce.height)}}),Y.on(Hls.Events.LEVEL_LOADED,function(ne,ce){ce&&ce.details&&isFinite(ce.details.totalduration)&&V.length&&s(V,o(ce.details.totalduration))}),l._hls=Y}else a.src=p}}U?($(),a.preload="none"):G?a.preload="none":O();function ee(){_=!0,a.paused||a.ended?((G||U)&&!j&&O(),X=!0,N="",g("loading"),c(a)):(N="manual",a.pause())}function ae(){a.muted=!a.muted,l.setAttribute("data-player-muted",a.muted?"true":"false")}function ue(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function te(){if(l.requestFullscreen)return l.requestFullscreen();if(a.requestFullscreen)return a.requestFullscreen();if(a.webkitSupportsFullscreen&&typeof a.webkitEnterFullscreen=="function")return a.webkitEnterFullscreen()}function Me(){if(document.exitFullscreen)return document.exitFullscreen();if(document.webkitExitFullscreen)return document.webkitExitFullscreen();if(a.webkitDisplayingFullscreen&&typeof a.webkitExitFullscreen=="function")return a.webkitExitFullscreen()}function Pe(){ue()||a.webkitDisplayingFullscreen?Me():te()}n(document,"fullscreenchange",function(){F(ue())}),n(document,"webkitfullscreenchange",function(){F(ue())}),n(a,"webkitbeginfullscreen",function(){F(!0)}),n(a,"webkitendfullscreen",function(){F(!1)}),n(l,"click",function(Y){var ne=Y.target.closest("[data-player-control]");if(!(!ne||!l.contains(ne))){var ce=ne.getAttribute("data-player-control");ce==="play"||ce==="pause"||ce==="playpause"?ee():ce==="mute"?ae():ce==="fullscreen"&&Pe()}});function Ee(){V.length&&s(V,o(a.duration)),T.length&&s(T,o(a.currentTime))}n(a,"timeupdate",Ee),n(a,"loadedmetadata",function(){Ee(),P(l,I,a)}),n(a,"loadeddata",function(){P(l,I,a)}),n(a,"playing",function(){P(l,I,a)}),n(a,"durationchange",Ee);var ke;function Ue(){if(a.duration){var Y=a.currentTime/a.duration*100;M&&(M.style.transform="translateX("+(-100+Y)+"%)"),C&&(C.style.left=Y+"%")}}function oe(){Ue(),!a.paused&&!a.ended&&(ke=requestAnimationFrame(oe))}function re(){if(!(!k||!a.duration||!a.buffered.length)){var Y=a.buffered.end(a.buffered.length-1),ne=Y/a.duration*100;k.style.transform="translateX("+(-100+ne)+"%)"}}if(n(a,"progress",re),n(a,"loadedmetadata",re),n(a,"durationchange",re),n(a,"play",function(){H(!0),cancelAnimationFrame(ke),oe(),g("playing")}),n(a,"playing",function(){X=!1,g("playing")}),n(a,"pause",function(){X=!1,cancelAnimationFrame(ke),Ue(),g("paused")}),n(a,"waiting",function(){g("loading")}),n(a,"canplay",function(){b(l,X)}),n(a,"ended",function(){X=!1,cancelAnimationFrame(ke),Ue(),g("paused"),H(!1)}),K){let Y=function(z){de||(de=K.getBoundingClientRect());var d=(z-de.left)/de.width;return d<0&&(d=0),d>1&&(d=1),d},ne=function(z){if(a.duration){var d=z*100;M&&(M.style.transform="translateX("+(-100+d)+"%)"),C&&(C.style.left=d+"%"),T.length&&s(T,o(z*a.duration))}},ce=function(z){a.duration&&(z-Re<Ae||(Re=z,a.currentTime=Se))},We=function(z){if(a.duration){B=!0,ve=!a.paused&&!a.ended,ve&&a.pause(),l.setAttribute("data-timeline-drag","true"),de=K.getBoundingClientRect();var d=Y(z.clientX);Se=d*a.duration,ne(d),ce(performance.now()),K.setPointerCapture&&K.setPointerCapture(z.pointerId),window.addEventListener("pointermove",ze,{passive:!1}),window.addEventListener("pointerup",xe,{passive:!0}),z.preventDefault()}},ze=function(z){if(B){var d=Y(z.clientX);Se=d*a.duration,ne(d),ce(performance.now()),z.preventDefault()}},xe=function(){B&&(B=!1,l.setAttribute("data-timeline-drag","false"),de=null,a.currentTime=Se,ve?c(a):(Ue(),Ee()),window.removeEventListener("pointermove",ze),window.removeEventListener("pointerup",xe))};var B=!1,ve=!1,Se=0,Re=0,Ae=180,de=null;n(window,"resize",function(){B||(de=null)}),n(K,"pointerdown",We,{passive:!1}),C&&n(C,"pointerdown",We,{passive:!1})}var he,fe=3e3;function ge(Y){l.getAttribute("data-player-hover")!==Y&&l.setAttribute("data-player-hover",Y)}function Be(){clearTimeout(he),he=setTimeout(function(){ge("idle")},fe)}function Fe(){ge("active"),Be()}n(l,"pointerdown",Fe),n(document,"fullscreenchange",Fe),n(document,"webkitfullscreenchange",Fe);var _e=!1;function ye(Y){var ne=l.getBoundingClientRect();Y.clientX>=ne.left&&Y.clientX<=ne.right&&Y.clientY>=ne.top&&Y.clientY<=ne.bottom&&Fe()}if(n(l,"pointerenter",function(){Fe(),_e||(_e=!0,n(window,"pointermove",ye,{passive:!0}))}),n(l,"pointerleave",function(){ge("idle"),clearTimeout(he),_e&&(_e=!1,window.removeEventListener("pointermove",ye))}),D){var De=new IntersectionObserver(function(Y){Y.forEach(function(ne){var ce=ne.isIntersecting&&ne.intersectionRatio>0;ce?((G||U)&&!j&&O(),a.paused?(N="",X=!0,g("loading"),c(a)):g("playing")):!a.paused&&!a.ended&&(N="io",a.pause(),g("paused"))})},{threshold:.1});De.observe(l)}t.push(function(){if(cancelAnimationFrame(ke),clearTimeout(he),De&&De.disconnect(),l._hls){try{l._hls.destroy()}catch(Y){}l._hls=null}try{a.pause(),a.removeAttribute("src"),a.load()}catch(Y){}})});function e(l){return(l<10?"0":"")+l}function o(l){if(!isFinite(l)||l<0)return"00:00";var p=Math.floor(l),a=Math.floor(p/3600),g=Math.floor(p%3600/60),S=p%60;return a>0?a+":"+e(g)+":"+e(S):e(g)+":"+e(S)}function s(l,p){l.forEach(function(a){a.textContent=p})}function i(l){return!l||!l.length?null:l.reduce(function(p,a){return(a.width||0)>(p.width||0)?a:p},l[0])}function c(l){var p=l.play();p&&typeof p.then=="function"&&p.catch(function(){})}function b(l,p){!p&&l.getAttribute("data-player-activated")!=="true"&&l.getAttribute("data-player-status")==="idle"&&l.setAttribute("data-player-status","ready")}function h(l,p,a,g){if(!(p!=="true"||!a||!g)){var S=l.querySelector("[data-player-before]");S&&(S.style.paddingTop=g/a*100+"%")}}function P(l,p,a){if(p==="true"){var g=l.querySelector("[data-player-before]");if(g){var S=g.style.paddingTop&&g.style.paddingTop!=="0%";!S&&a.videoWidth&&a.videoHeight&&h(l,p,a.videoWidth,a.videoHeight)}}}function E(l,p){try{return new URL(p,l).toString()}catch(a){return p}}function m(l,p){return new Promise(function(a){if(p&&window.Hls&&Hls.isSupported())try{var g=new Hls,S={width:0,height:0,duration:NaN},F=!1,H=!1;g.on(Hls.Events.MANIFEST_PARSED,function(k,C){var V=C&&C.levels||g.levels||[],T=i(V);T&&T.width&&T.height&&(S.width=T.width,S.height=T.height,F=!0)}),g.on(Hls.Events.LEVEL_LOADED,function(k,C){C&&C.details&&isFinite(C.details.totalduration)&&(S.duration=C.details.totalduration,H=!0)}),g.on(Hls.Events.ERROR,function(){try{g.destroy()}catch(k){}a(S)}),g.on(Hls.Events.LEVEL_LOADED,function(){try{g.destroy()}catch(k){}a(S)}),g.loadSource(l);return}catch(k){a({width:0,height:0,duration:NaN});return}function K(k){for(var C=k.split(/\r?\n/),V=0,T=0,I=null,Z=null,G=0;G<C.length;G++){var U=C[G];if(U.indexOf("#EXT-X-STREAM-INF:")===0)Z=U;else if(Z&&U&&U[0]!=="#"){I||(I=U.trim());var D=/RESOLUTION=(\d+)x(\d+)/.exec(Z);if(D){var W=parseInt(D[1],10),X=parseInt(D[2],10);W>V&&(V=W,T=X)}Z=null}}return{bestW:V,bestH:T,media:I}}function M(k){for(var C=0,V=/#EXTINF:([\d.]+)/g,T;T=V.exec(k);)C+=parseFloat(T[1]);return C}fetch(l,{credentials:"omit",cache:"no-store"}).then(function(k){if(!k.ok)throw new Error("master");return k.text()}).then(function(k){var C=K(k);if(!C.media){a({width:C.bestW||0,height:C.bestH||0,duration:NaN});return}var V=E(l,C.media);return fetch(V,{credentials:"omit",cache:"no-store"}).then(function(T){if(!T.ok)throw new Error("media");return T.text()}).then(function(T){a({width:C.bestW||0,height:C.bestH||0,duration:M(T)})})}).catch(function(){a({width:0,height:0,duration:NaN})})})}return function(){t.forEach(function(l){l()}),t=[]}}var So="https://cdn.jsdelivr.net/npm/hls.js@1.6.11",To="(min-width: 768px)";function nr(r){if(!r.querySelector("[data-bunny-player-init]"))return;let t=null,n=null;if(window.Hls)t=nn(r),n=tr(r);else{let e=!1;return Tt(So).catch(function(){}).then(function(){e||(t=nn(r),n=tr(r))}),function(){e=!0,n&&n(),t&&t()}}return function(){n&&n(),t&&t()}}function tr(r){if(!r.querySelector("[data-mini-showreel-open]"))return function(){};var t=1,n="expo.inOut",e=999;let o="",s=!1,i,c,b,h,P,E,m="",l="",p="",a=(v,w=r)=>w.querySelector(v),g=v=>a(`[data-mini-showreel-lightbox="${v}"]`),S=v=>a(`[data-mini-showreel-player="${v}"]`),F=v=>v.closest("[data-mini-showreel-safearea]")||a("[data-mini-showreel-safearea]",v)||v,H=(v,w)=>{let $=v.width,j=$/w;return j>v.height&&(j=v.height,$=j*w),{left:v.left+(v.width-$)/2,top:v.top+(v.height-j)/2,width:$,height:j}},K=v=>{let w=F(v).getBoundingClientRect(),$=v.getBoundingClientRect(),j=$.width>0&&$.height>0?$.width/$.height:16/9;return H(w,j)},M=(v,w)=>gsap.set(v,{position:"fixed",left:w.left,top:w.top,width:w.width,height:w.height,margin:0,x:0,y:0});function k(v){o&&r.querySelectorAll(`[data-mini-showreel-lightbox="${o}"], [data-mini-showreel-player="${o}"]`).forEach(w=>w.setAttribute("data-mini-showreel-status",v))}function C(){l=(i==null?void 0:i.style.zIndex)||"",p=(c==null?void 0:c.style.zIndex)||"",i&&(i.style.zIndex=String(e)),c&&(c.style.zIndex=String(e))}function V(){i&&(i.style.zIndex=l),c&&(c.style.zIndex=p)}function T(v){let w=S(v);if(!w)return;let $=w.querySelector("[data-bunny-player-init]"),j=w.querySelector("video");if(j){if($){let _=$.querySelector('[data-player-control="play"], [data-player-control="playpause"]');_&&(j.paused||j.ended)&&_.click();return}try{j.play()}catch(_){}}}function I(v){let w=S(v);if(!w)return;let $=w.querySelector("[data-bunny-player-init]"),j=w.querySelector("video");j&&(j.muted=!0,$&&$.setAttribute("data-player-muted","true"),(j.paused||j.ended)&&T(v))}function Z(){V(),o="",s=!1,i=c=b=h=P=E=null,m="",l="",p="",we.start()}function G(v){if(!v||s||(i=g(v),c=S(v),!i||!c)||(b=a("[data-mini-showreel-target]",i),!b))return;o=v,s=!0,we.stop(),c.dataset.flipId=o,m=c.style.cssText||"",h=c.parentElement,P=c.nextSibling,C(),k("active"),T(o);let w=Flip.getState(c),$=K(b);i.appendChild(c),M(c,$),E=Flip.from(w,{duration:t,ease:n,absolute:!0,scale:!1})}function U(v){!s||!c||v&&v!==o||(I(o),k("not-active"),E&&E.kill(),E=Flip.fit(c,h,{duration:t,ease:n,scale:!1,onComplete:()=>{h.insertBefore(c,P),c.style.cssText=m,Z()}}))}function D(){!s||!c||(E&&E.kill(),I(o),k("not-active"),h.insertBefore(c,P),c.style.cssText=m,Z())}function W(){!s||!c||!b||M(c,K(b))}function X(v){let w=v.target.closest("[data-mini-showreel-open]");w&&(v.preventDefault(),G(w.getAttribute("data-mini-showreel-open")||""))}function R(v){let w=v.target.closest("[data-mini-showreel-close]");w&&(v.preventDefault(),U(w.getAttribute("data-mini-showreel-close")||""))}function y(v){v.key==="Escape"&&U("")}let f=gsap.matchMedia();return f.add(To,function(){return r.addEventListener("click",X),document.addEventListener("click",R),window.addEventListener("keydown",y),window.addEventListener("resize",W),function(){D(),r.removeEventListener("click",X),document.removeEventListener("click",R),window.removeEventListener("keydown",y),window.removeEventListener("resize",W)}}),function(){f.revert(),D()}}var He=1920,Ge=1080,rn="#E5E5E5",on="#000000",rr="http://www.w3.org/2000/svg";function or(r){let t=r.querySelector("[data-house]");if(!t)return;let n=document.createElementNS(rr,"svg");n.setAttribute("viewBox",`0 0 ${He} ${Ge}`),n.setAttribute("preserveAspectRatio","none"),n.setAttribute("aria-hidden","true"),n.style.cssText="display:block;width:100%;height:100%;";let e=(f,v)=>{let w=document.createElementNS(rr,f);return w.setAttribute("fill",v),n.appendChild(w),w},o=e("polygon",rn),s=e("polygon",on),i=e("rect",on),c=e("rect",rn),b=e("rect",rn),h=e("rect",on);[i,c,b,h].forEach(f=>f.setAttribute("shape-rendering","crispEdges")),t.appendChild(n);let P=(f,v,w,$,j)=>{f.setAttribute("x",v),f.setAttribute("y",w),f.setAttribute("width",Math.max(0,$)),f.setAttribute("height",Math.max(0,j))},E={x:He*(2/3),y:Ge*(1/3)},m=.1,l=.9,p={x:E.x,y:E.y},a={x:E.x,y:E.y},g={x:E.x,y:E.y},S=!1,F=()=>gsap.to(g,{x:gsap.utils.random(He*.327,He*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:F}),H=()=>gsap.to(g,{y:gsap.utils.random(Ge*.193,Ge*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:H});F(),H();function K(){let f=gsap.utils.clamp(He*m,He*l,p.x),v=He-f,w=gsap.utils.clamp(Ge*m,Ge*l,p.y),$=Ge-w;o.setAttribute("points",`0,${w} ${f},0 ${He},${w} ${He},${Ge} 0,${Ge}`),s.setAttribute("points",`${He},${w} ${f},0 ${f},${w}`),P(i,0,w,f,$);let j=f*.25,_=$*(2/3);P(c,f/2-j/2,w+$-_,j,_),P(b,f,w,v,$);let N=v*.5,O=$/3;P(h,f+v/2-N/2,w+$/2-O/2,N,O)}let M=.1,k=.03;function C(){let v=1-Math.pow(1-(S?M:k),gsap.ticker.deltaRatio(60)),w=S?a:g;p.x+=(w.x-p.x)*v,p.y+=(w.y-p.y)*v,K()}let V=(f,v)=>{let w=t.getBoundingClientRect();!w.width||!w.height||(a.x=gsap.utils.clamp(0,He,(f-w.left)/w.width*He),a.y=gsap.utils.clamp(0,Ge,(v-w.top)/w.height*Ge),S=!0)},T=()=>{S=!1},I=(f,v)=>{let w=t.getBoundingClientRect();f>=w.left&&f<=w.right&&v>=w.top&&v<=w.bottom?V(f,v):T()},G=window.matchMedia("(hover: hover) and (pointer: fine)").matches?et(I):null,U=f=>{let v=f.touches[0];v&&V(v.clientX,v.clientY)},D={passive:!0};t.addEventListener("touchstart",U,D),t.addEventListener("touchmove",U,D),t.addEventListener("touchend",T,D),t.addEventListener("touchcancel",T,D);let W=!1,X=()=>{W||(W=!0,gsap.ticker.add(C))},R=()=>{W&&(W=!1,gsap.ticker.remove(C))},y=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:f=>f.isActive?X():R()});return K(),X(),function(){R(),y.kill(),gsap.killTweensOf(g),G&&G(),t.removeEventListener("touchstart",U,D),t.removeEventListener("touchmove",U,D),t.removeEventListener("touchend",T,D),t.removeEventListener("touchcancel",T,D),n.remove()}}var Eo="http://www.w3.org/2000/svg";var Ao=4.1343749999999995,Co="#AFAFAF",Mo="#000000",Ro=5e3,Fo=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],zo=0,ar=(r,t)=>{if(r<0||t<0||r>=20||t>=20)return!1;let n=20/2;return Math.hypot(r+.5-n,t+.5-n)<=n},je=(r,t)=>{let n=document.createElementNS(Eo,r);return Object.keys(t).forEach(e=>n.setAttribute(e,t[e])),n};function ir(r){let t=r.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let n=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++zo;e.setAttribute("data-pulse-dots-paused","");let s=je("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});s.style.setProperty("--pd-step",`${31.5}px`);let i=je("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});i.append(je("feGaussianBlur",{in:"SourceGraphic",stdDeviation:Ao.toFixed(2)}),je("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let c=je("defs",{});c.appendChild(i);let b=je("rect",{width:1e3,height:1e3,fill:Co}),h=je("g",{filter:`url(#${o})`,fill:Mo});for(let E=0;E<20;E++)for(let m=0;m<20;m++){if(!ar(m,E))continue;let l=Fo.filter(F=>ar(m+F.dx,E+F.dy)),p=l[Math.floor(Math.random()*l.length)],a=185+m*31.5+27.5625/2,g=185+E*31.5+27.5625/2,S=je("g",{transform:`rotate(${p.deg} ${a} ${g})`});S.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*Ro)}ms`),S.append(je("circle",{class:"pulse-dots__dot is--first",cx:a,cy:g,r:27.5625/2}),je("circle",{class:"pulse-dots__dot is--last",cx:a,cy:g,r:27.5625/2})),h.appendChild(S)}s.append(c,b,h),e.appendChild(s);let P=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:E=>e.toggleAttribute("data-pulse-dots-paused",!E.isActive)});e.toggleAttribute("data-pulse-dots-paused",!P.isActive),n.push(()=>{P.kill(),e.removeAttribute("data-pulse-dots-paused"),s.remove()})}),()=>n.forEach(e=>e())}var Ut=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,sr=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,lr=`#version 300 es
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
}`,cr=[`#version 300 es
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
}`],ur=`#version 300 es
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
}`,vr=`#version 300 es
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
}fragColor = color;}`,dr=`#version 300 es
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
}`,fr=[`#version 300 es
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
fragColor = color;}`],pr=[`#version 300 es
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
}`],mr=`#version 300 es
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
}`;var an=60,Do=1.5,Io=1,hr=150,sn=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function gr(r){let t=r.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(n);let e=n.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){n.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),s=e.getExtension("KHR_parallel_shader_compile");function i(_,N){let O=e.createShader(_);return e.shaderSource(O,N),e.compileShader(O),O}let c=[];function b(_,N=sr){let O=e.createProgram(),ee=i(e.VERTEX_SHADER,N),ae=i(e.FRAGMENT_SHADER,_);e.attachShader(O,ee),e.attachShader(O,ae),e.bindAttribLocation(O,0,"aVertexPosition"),e.bindAttribLocation(O,1,"aTextureCoord"),e.linkProgram(O);let ue={p:O,v:ee,f:ae,loc:{}};return c.push(ue),ue}function h(_){let{p:N,v:O,f:ee}=_;e.getProgramParameter(N,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(N),e.getShaderInfoLog(O),e.getShaderInfoLog(ee));let ae=e.getProgramParameter(N,e.ACTIVE_UNIFORMS);for(let ue=0;ue<ae;ue++){let te=e.getActiveUniform(N,ue);_.loc[te.name]=e.getUniformLocation(N,te.name)}e.deleteShader(O),e.deleteShader(ee)}let P={bg:b(lr,Ut),shapes:cr.map(_=>b(_,ur)),trailSim:b(dr,Ut),trail:b(vr),blur:fr.map(_=>b(_)),bloom:pr.map(_=>b(_)),gmap:b(mr,Ut)},E=e.createVertexArray();e.bindVertexArray(E);let m=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let p=[];function a(_,N,O=!1){let ee=e.createTexture();e.bindTexture(e.TEXTURE_2D,ee),O&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,_,N,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,_,N,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let ae=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,ae),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let ue={tex:ee,fb:ae,w:_,h:N};return p.push(ue),ue}function g(){p.forEach(_=>{e.deleteTexture(_.tex),e.deleteFramebuffer(_.fb)}),p.length=0}function S(_,N,O,ee){e.useProgram(_.p);let ae=N?N.w:n.width,ue=N?N.h:n.height;e.bindFramebuffer(e.FRAMEBUFFER,N?N.fb:null),e.viewport(0,0,ae,ue);let te=_.loc;te.uMVMatrix&&e.uniformMatrix4fv(te.uMVMatrix,!1,sn),te.uPMatrix&&e.uniformMatrix4fv(te.uPMatrix,!1,sn),te.uTextureMatrix&&e.uniformMatrix4fv(te.uTextureMatrix,!1,sn),te.uResolution&&e.uniform2f(te.uResolution,ae,ue),te.uArtboardResolution&&e.uniform2f(te.uArtboardResolution,1920,1920),te.uAspectRatio&&e.uniform1f(te.uAspectRatio,1),te.uMousePos&&e.uniform2f(te.uMousePos,F.x,F.y),te.uIsMask&&e.uniform1i(te.uIsMask,0),te.uParentTrackMouse&&e.uniform1f(te.uParentTrackMouse,0);let Me=0;Object.keys(O).forEach(Pe=>{te[Pe]&&(e.activeTexture(e.TEXTURE0+Me),e.bindTexture(e.TEXTURE_2D,O[Pe].tex),e.uniform1i(te[Pe],Me),Me++)}),Object.keys(ee||{}).forEach(Pe=>{if(!te[Pe])return;let Ee=ee[Pe];Array.isArray(Ee)?e.uniform2f(te[Pe],Ee[0],Ee[1]):e.uniform1f(te[Pe],Ee)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let F={x:.5,y:.5},H={x:.5,y:.5},K=0,M=null,k=0;function C(){g();let _=Math.min(Do,window.devicePixelRatio||1),N=Math.max(1,Math.round(t.clientWidth*_)),O=Math.max(1,Math.round(t.clientHeight*_));n.width=N,n.height=O;let ee=te=>[Math.max(1,Math.round(N*te)),Math.max(1,Math.round(O*te))];M={a:a(N,O),b:a(N,O),pp:[a(...ee(.5),!0),a(...ee(.5),!0)],trail:a(N,O),blur1:a(...ee(1)),blur2:a(...ee(1)),blur3:a(...ee(1)),blur4:a(...ee(1)),bth:a(...ee(1)),bd1:a(...ee(1)),bd2:a(...ee(1)),bs1:a(...ee(1)),bs2:a(...ee(1)),bloom:a(N,O)},S(P.bg,M.a,{});let ae=M.a,ue=M.b;P.shapes.forEach(te=>{S(te,ue,{uBgTexture:ae});let Me=ae;ae=ue,ue=Me}),M.base=ae,k=0}function V(){if(!M)return;let _=M.pp[k],N=M.pp[1-k];S(P.trailSim,N,{uPingPongTexture:_},{uTime:K,uPreviousMousePos:[H.x,H.y]}),k=1-k,S(P.trail,M.trail,{uTexture:M.base,uPingPongTexture:N}),S(P.blur[0],M.blur1,{uTexture:M.trail}),S(P.blur[1],M.blur2,{uTexture:M.blur1}),S(P.blur[2],M.blur3,{uTexture:M.blur2}),S(P.blur[3],M.blur4,{uTexture:M.blur3});let O=M.blur4;S(P.bloom[0],M.bth,{uTexture:O}),S(P.bloom[1],M.bd1,{uTexture:M.bth}),S(P.bloom[2],M.bd2,{uTexture:M.bd1,uBgTexture:O}),S(P.bloom[3],M.bs1,{uTexture:M.bd2}),S(P.bloom[4],M.bs2,{uTexture:M.bs1,uBgTexture:O}),S(P.bloom[5],M.bloom,{uTexture:M.bs2,uBgTexture:O}),S(P.gmap,null,{uTexture:M.bloom},{uTime:0}),H.x=F.x,H.y=F.y}let T=hr,Z=et((_,N)=>{let O=n.getBoundingClientRect();!O.width||!O.height||(F.x=(_-O.left)/O.width,F.y=1-(N-O.top)/O.height,T=0,X())}),G=null,U=0,D=!1;function W(_){if(!D||T>=hr){G=null;return}if(G=requestAnimationFrame(W),_-U<1e3/an-1)return;let N=U?Math.min(_-U,100):1e3/an;U=_,K+=Io*(N/(1e3/an)),V(),T++}function X(){v&&D&&!G&&(H.x=F.x,H.y=F.y,U=0,G=requestAnimationFrame(W))}let R=new IntersectionObserver(([_])=>{D=_.isIntersecting,D?X():G&&(cancelAnimationFrame(G),G=null)});R.observe(t);let y=null,f=new ResizeObserver(()=>{clearTimeout(y),y=setTimeout(()=>{v&&(C(),V())},60)});f.observe(t);let v=!1,w=null;function $(){w=null,c.forEach(h),v=!0,C(),V()}function j(){c.every(_=>e.getProgramParameter(_.p,s.COMPLETION_STATUS_KHR))?$():w=requestAnimationFrame(j)}return s?w=requestAnimationFrame(j):$(),function(){w&&cancelAnimationFrame(w),G&&cancelAnimationFrame(G),G=null,clearTimeout(y),R.disconnect(),f.disconnect(),Z(),g(),c.forEach(O=>e.deleteProgram(O.p)),e.deleteBuffer(m),e.deleteBuffer(l),e.deleteVertexArray(E);let N=e.getExtension("WEBGL_lose_context");N&&N.loseContext(),n.remove()}}var ko="#BBC0C8",Uo="#FFFFFF";var ln='"Suisseintl Book", Arial, sans-serif';var xr=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],_o=3,Vo=1.325,At=5,Oo=.4,br=20,Bo=2;function yr(r){let t=r.querySelectorAll("[data-text-rings]");if(!t.length)return;let n=[],e=gsap.parseEase("power1.inOut"),o=s=>{let i=(s%At+At)%At/At;return i<.4?1-e(i/.4):i<.6?0:e((i-.6)/.4)};return t.forEach(s=>{let i=(s.getAttribute("data-text")||"").trim();if(!i)return;let c=Array.from(Array(_o).fill(i).join(" ").toUpperCase()),b=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=document.createElement("canvas");h.setAttribute("aria-hidden","true"),Object.assign(h.style,{display:"block",width:"100%",height:"100%"}),s.appendChild(h);let P=h.getContext("2d"),E=[],m=0,l=new Map,p=2;function a(){P.font=`24px ${ln}`,E=c.map(U=>P.measureText(U).width),m=(3363-E.reduce((U,D)=>U+D,0))/(c.length-1)}let g=null;function S(){l=new Map,P.font=`24px ${ln}`;let G=24,U=24*.35,D=[...new Set(c)].filter(y=>y!==" ").map(y=>({ch:y,w:P.measureText(y).width})),W=Math.ceil((G+U+p*2)*F),X=0;D.forEach(y=>{y.sx=X,y.sw=Math.ceil((y.w+p*2)*F),X+=y.sw+2}),g=document.createElement("canvas"),g.width=Math.max(1,X),g.height=Math.max(1,W);let R=g.getContext("2d");R.font=`${24*F}px ${ln}`,R.fillStyle=Uo,R.textBaseline="alphabetic",D.forEach(y=>{R.fillText(y.ch,y.sx+p*F,(p+G)*F),l.set(y.ch,{sx:y.sx,sw:y.sw,x:-y.w/2-p,y:-G-p,w:y.sw/F,h:W/F})})}let F=1;function H(){let G=Math.min(Bo,window.devicePixelRatio||1),U=s.clientWidth;h.width=Math.max(1,Math.round(U*G)),h.height=Math.max(1,Math.round(s.clientHeight*G)),F=h.width/1920}let K=0;function M(){P.setTransform(1,0,0,1,0,0),P.fillStyle=ko,P.fillRect(0,0,h.width,h.height);let G=b?0:e(K%br/br)*Math.PI*2;xr.forEach((U,D)=>{let W=xr.length-1-D,X=b?0:o(K-At+W*Oo),R=m+X*Vo*24,y=2*Math.PI*U.r,f=U.start*Math.PI/180+G,v=0;for(let w=0;w<c.length;w++){let $=E[w];if(v+$>y)break;let j=l.get(c[w]);if(j){let _=f+(v+$/2)/U.r,N=Math.cos(_),O=Math.sin(_);P.setTransform(-O*F,N*F,-N*F,-O*F,(960+U.r*N)*F,(960+U.r*O)*F),P.drawImage(g,j.sx,0,j.sw,g.height,j.x,j.y,j.w,j.h)}v+=$+R}})}let k=(G,U)=>{K+=U/1e3,M()},C=!1,V=()=>{!C&&!b&&(C=!0,gsap.ticker.add(k))},T=()=>{C&&(C=!1,gsap.ticker.remove(k))},I=new ResizeObserver(()=>{H(),S(),M()});I.observe(s),H(),a(),S(),M(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{a(),S(),M()});let Z=ScrollTrigger.create({trigger:s,start:"top bottom",end:"bottom top",onToggle:G=>G.isActive?V():T()});Z.isActive&&V(),n.push(()=>{T(),Z.kill(),I.disconnect(),h.remove()})}),()=>n.forEach(s=>s())}var dt={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},wr=r=>{let t=Math.sin(r*127.1+311.7)*43758.5453;return t-Math.floor(t)},Ho=r=>{let t=Math.floor(r),n=r-t,e=n*n*(3-2*n);return wr(t)*(1-e)+wr(t+1)*e};function Pr(r){let t=r.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px)").matches)return;let n=t.getAttribute("data-text");if(!n||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],s=null,i=0,c=18,b=0,h=0,P=0,E=-1e5,m=-1e5,l=!1,p=!1;function a(){s&&s.revert(),t.textContent="";let T=getComputedStyle(t);i=parseFloat(T.paddingTop),c=parseFloat(T.lineHeight),b=t.offsetHeight;let I=Math.max(1,Math.floor((b-i-parseFloat(T.paddingBottom))/c)),Z=document.createDocumentFragment();for(let G=0;G<I;G++){let U=document.createElement("div");U.className="type-field__row",U.textContent=n,Z.appendChild(U)}t.appendChild(Z),t.setAttribute("aria-hidden","true"),s=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((G,U)=>({chars:G.querySelectorAll(".type-field__char"),cur:o[U]?o[U].cur:0,drawn:0}))}})}function g(T){let I=Math.max(0,Math.min(T.chars.length,Math.round(T.cur)));if(I===T.drawn)return;let Z=Math.min(I,T.drawn),G=Math.max(I,T.drawn);for(let U=Z;U<G;U++)T.chars[U].style.visibility=U<I?"visible":"hidden";T.drawn=I}function S(T,I){if(!o.length)return;let Z=Math.min(I,50)/16.667,G=y=>1-Math.pow(1-y,Z),U=we.scroll,D=Math.min(Math.max(h-U,0),P-U-b);m+=(E-D-i-m)*G(dt.followEase);let W=Math.floor(m/c),X=U*.004,R=l&&E>=h-U&&E<=P-U;for(let y=0;y<o.length;y++){let f=o[y],v=f.chars.length,w=Math.abs(y-W),$=0;if(R){if(w===0)$=v;else if(w<=dt.radius){let j=1-w/(dt.radius+1);$=1+Math.min(dt.maxSide,j*(1-dt.ragged/2+dt.ragged*Ho(y*1.3+X)))*(v-1)}}f.cur+=($-f.cur)*G(dt.ease),g(f)}}function F(){p||(gsap.ticker.add(S),p=!0)}function H(){p&&(gsap.ticker.remove(S),p=!1)}let K=et((T,I)=>{m<-1e4&&(m=I),E=I,l=!0}),M=()=>{l=!1};document.documentElement.addEventListener("mouseleave",M),a();let k=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(T){h=T.start+window.innerHeight,P=T.end},onToggle(T){T.isActive?F():H()}});k.isActive&&F();let C,V=()=>{clearTimeout(C),C=setTimeout(()=>{Math.floor((t.offsetHeight-i-parseFloat(getComputedStyle(t).paddingBottom))/c)!==o.length&&(a(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",V),function(){H(),clearTimeout(C),K(),document.documentElement.removeEventListener("mouseleave",M),window.removeEventListener("resize",V),k.kill(),s&&s.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var Sr={duration:.5,ease:"power3"};function Tr(r){let t=r.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let s=gsap.quickTo(o,"x",Sr),i=gsap.quickTo(o,"y",Sr),c=0,b=0,h=!1,P=new ResizeObserver(()=>{c=o.offsetWidth,b=o.offsetHeight});P.observe(o),c=o.offsetWidth,b=o.offsetHeight;let m=et((p,a)=>{let g=e.getBoundingClientRect();if(!(p>=g.left&&p<=g.right&&a>=g.top&&a<=g.bottom)){h&&(h=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let F=gsap.utils.clamp(0,Math.max(0,g.width-c),p-g.left-c/2),H=gsap.utils.clamp(0,Math.max(0,g.height-b),a-g.top-b/2);if(!h){h=!0,s(F,F),i(H,H),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}s(F),i(H)}),l=()=>{h&&(h=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",l),n.push(()=>{m(),document.documentElement.removeEventListener("mouseleave",l),P.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!n.length)return()=>n.forEach(e=>e())}var qo=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Go=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Wo="#FFFFFF";var Er="power3.out";function Ar(r){let t=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=[];return t.forEach(e=>{let o=[],s=[],i=[];function c(){if(s.length&&s[0].isConnected)return;let E=e.querySelectorAll(":scope > div > div");o=(E.length?[...E]:[e]).map(l=>SplitText.create(l,{type:"chars"})),s=o.flatMap(l=>l.chars),i=E.length?[...e.children].map(l=>({el:l,overflow:l.style.overflow})):[],s.forEach(l=>{l.dataset.orig=l.textContent})}function b(E){E.textContent=E.dataset.orig,E.style.border=""}let h=()=>{c(),i.forEach(m=>{m.el.style.overflow="visible"});let E=(s.length-1)/2;s.forEach((m,l)=>{gsap.to(m,{color:Wo,ease:Er,duration:.3,delay:Math.abs(l-E)*.03,overwrite:"auto",onStart:()=>{let p=gsap.utils.random(["0","1"]),a=gsap.utils.random(["0","1","2"]);p==1&&(m.textContent=gsap.utils.random(Go)),a==1&&(m.style.border=`1px solid ${gsap.utils.random(qo)}`)}})})},P=()=>{if(!s.length)return;let E=getComputedStyle(e).color,m=(s.length-1)/2;i.forEach(l=>{l.el.style.overflow=l.overflow}),s.forEach((l,p)=>{gsap.to(l,{color:E,ease:Er,duration:.3,delay:Math.abs(p-m)*.03,overwrite:"auto",onStart:()=>b(l)})})};e.addEventListener("mouseenter",h),e.addEventListener("mouseleave",P),n.push(()=>{e.removeEventListener("mouseenter",h),e.removeEventListener("mouseleave",P),gsap.killTweensOf(s),o.forEach(E=>E.revert()),o=[],s=[],i=[]})}),()=>n.forEach(e=>e())}function cn(r,t){let n=null;pe(_n(r)),pe(or(r)),pe(Ar(r)),pe(Qn(r)),pe(Xn(r)),pe(Vn(r)),pe(nr(r));let e=document.querySelector("[data-load-wrap]");return e&&(n=t&&!sessionStorage.getItem("visited")?On(r):null,n?pe(function(){n.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),pe(qn(r)),pe(Gn(r)),pe(Rt(r)),Mt(r),pe(Wn(r)),n}function _t(r){if(pe(er(r)),pe($n(r)),r.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>Nn(r)),pe(()=>t.revert())}pe(pt(r.querySelector("[data-type-field]"),()=>Pr(r))),pe(Tr(r)),pe(pt(r.querySelector("[data-pulse-dots]"),()=>ir(r))),pe(gr(r)),pe(yr(r)),ScrollTrigger.sort()}var No={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Vt(r){var t=[];return r.querySelectorAll("[data-split]").forEach(function(n){var e=n.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(n,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,onSplit:function(s){gsap.set(n,{autoAlpha:1});var i=No[e],c={yPercent:110,duration:i.duration,stagger:i.stagger,ease:"expo.out"};return n._splitInVP===void 0&&(n._splitInVP=ScrollTrigger.isInViewport(n)),n._splitInVP?c.delay=.5:c.scrollTrigger={trigger:n,start:"clamp(top 75%)",once:!0},gsap.from(s[e],c)}}))}),function(){t.forEach(function(n){n.revert()})}}var zr=qr(Cr());var Mr=window.matchMedia("(prefers-reduced-motion: reduce)"),dn=.9;function Rr(r){let t=document.querySelector("[data-transition-wrap]"),n=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{r.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});return Mr.matches||!n?e.set(r,{autoAlpha:0}):(e.set(t,{zIndex:2}),e.fromTo(n,{autoAlpha:0},{autoAlpha:Ct,duration:dn,ease:Ye},0),e.fromTo(r,{y:"0vh"},{y:"-25vh",duration:dn,ease:Ye},0),e.set(n,{autoAlpha:0}),e)}function fn(r,t,n="100vh"){let e=gsap.timeline();return Mr.matches?e.set(r,{autoAlpha:1}):(e.set(r,{zIndex:3},0),e.fromTo(r,{y:n},{y:"0vh",duration:dn,ease:Ye},0)),e.add("pageReady"),e.call(function(){gsap.set(r,{clearProps:"zIndex"}),t(r)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function pn(r,t,n){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");return e&&gsap.set(e,{zIndex:2}),gsap.set(r,{position:"relative"}),fn(r,t,n).then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var ft=null,mn=!1;function hn(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),we.scrollTo(0,{immediate:!0,force:!0}),we.resize()}var Fr={sync:!0,beforeLeave(){mn=Wt({keepCurtain:!0}),we.stop(),ft||(ft=Gt())},beforeEnter(r){ft||(ft=Gt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),Pn(),cn(r.next.container,!1)},leave(r){return Rr(r.current.container,r.next.container)},enter(r){return mn&&(bn(),mn=!1),pe(Vt(r.next.container)),fn(r.next.container,hn)},afterLeave(){ft&&(ft(),ft=null)},afterEnter(r){Sn(r),_t(r.next.container),we.start(),ScrollTrigger.refresh()}};document.addEventListener("DOMContentLoaded",function(){barba.use(zr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let t=new URL(r.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Fr,once(r){let t=document.querySelector("[data-menu-status]");yn(),wn(),t&&(Mt(t),Rt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let n=r.next.container,e=cn(n,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");pe(Vt(n)),pn(n,function(s){hn(s),_t(s),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),we.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(we.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),pe(Vt(n)),pn(n,function(o){hn(o),_t(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),we.start()})})})}))}},{name:"self",...Fr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
//# sourceMappingURL=app.js.map
