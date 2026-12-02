(()=>{var hr=Object.create;var an=Object.defineProperty;var gr=Object.getOwnPropertyDescriptor;var xr=Object.getOwnPropertyNames;var br=Object.getPrototypeOf,yr=Object.prototype.hasOwnProperty;var Pr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Er=(r,n,t,e)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of xr(n))!yr.call(r,o)&&o!==t&&an(r,o,{get:()=>n[o],enumerable:!(e=gr(n,o))||e.enumerable});return r};var wr=(r,n,t)=>(t=r!=null?hr(br(r)):{},Er(n||!r||!r.__esModule?an(t,"default",{value:r,enumerable:!0}):t,r));var sr=Pr((Jt,Qt)=>{(function(r,n){typeof Jt=="object"&&typeof Qt!="undefined"?Qt.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(Jt,function(){var r=window.requestIdleCallback||function(n){var t=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-t))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var t=n.prototype;return t.install=function(e,o){var i=o===void 0?{}:o,l=i.root,u=l===void 0?document.body:l,T=i.timeout,y=T===void 0?2e3:T,h=i.limit,b=h===void 0?0:h;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=u,this.timeout=y,this.limit=b},t.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var l=i.target,u=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(l));e.toPrefetch.has(u)&&(e.observer.unobserve(l),e.barba.cache.has(u)?e.barba.cache.update(u,{action:"prefetch"}):e.barba.cache.set(u,e.barba.request(u,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(T){e.logger.error(T)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},t.observe=function(){var e=this;r(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var l=i,u=e.barba.dom.getHref(l);e.barba.cache.has(u)||e.barba.prevent.checkHref(u)||e.barba.prevent.checkLink(l,{},u)||(e.observer.observe(i),e.toPrefetch.add(u))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var pe=new Lenis({lerp:.08,wheelMultiplier:1});pe.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{pe.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var Ht=[];function ue(r){typeof r=="function"&&Ht.push(r)}function Ut(){let r=Ht,n=ScrollTrigger.getAll();return Ht=[],function(){r.forEach(function(e){try{e()}catch(o){console.error(o)}}),n.forEach(function(e){e.kill()}),window._flipProgress=0}}var Sr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Sr);var Ve="parallax",xt=.8;var Tr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",sn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Ke=null,_t=function(){return!1};function ln(){Ke&&gsap.timeline().to(Ke,{clipPath:sn,duration:.9,ease:Ve,overwrite:!0},0).fromTo(Ke,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Ve},0).set(Ke,{clearProps:"filter"})}function cn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Ke=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function t(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(pe.stop(),document.body.style.overflow="hidden"):(pe.start(),document.body.style.overflow="")}function e(o){Ke&&gsap.to(Ke,{clipPath:o?Tr:sn,duration:.9,ease:Ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";t(o),e(o)}),_t=function(o){return n.dataset.menuStatus!=="open"?!1:(t(!1),o&&o.keepCurtain||e(!1),!0)}}function un(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function dn(){let r=function(t){return t.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(t){let e=new URL(t.href,location.href),o=e.origin===location.origin&&r(e.pathname)===n&&!e.hash;t.classList.toggle("w--current",o),o?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function vn(r){let t=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(t&&document.documentElement.setAttribute("data-wf-page",t),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let t=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let l=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){l();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},l)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),t(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function yt(r){let n=r.querySelector("[data-clock]");if(!n)return;function t(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),u=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=i+" "+u}t();let e=setInterval(t,1e3);return function(){clearInterval(e)}}function rt(r,n,t="100% 0px"){if(!r)return;let e=!1,o=null,i=new IntersectionObserver(l=>{e||!l.some(u=>u.isIntersecting)||(e=!0,i.disconnect(),o=n())},{rootMargin:t});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var je={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{je.x=r.clientX,je.y=r.clientY,je.known=!0},{passive:!0});function Pt(){return je}function Ne(r){let n=e=>r(e.clientX,e.clientY),t=()=>{je.known&&r(je.x,je.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",t,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",t)}}var ot=new Map;function Ar(r,n){var t=512,e=document.createElement("canvas");e.width=e.height=t;var o=e.getContext("2d"),i=new DOMParser().parseFromString(r,"image/svg+xml"),l=i.querySelector("svg");if(!l)return new Float32Array(0);var u=parseFloat(l.getAttribute("width")||512),T=parseFloat(l.getAttribute("height")||512),y=l.getAttribute("viewBox");if(y){var h=y.split(/[\s,]+/);u=+h[2],T=+h[3]}var b=Math.min(t/u,t/T)*.9,d=(t-u*b)/2,s=(t-T*b)/2;o.save(),o.translate(d,s),o.scale(b,b),o.fillStyle="white",i.querySelectorAll("path,rect,circle").forEach(function(m){if(m.tagName==="path"){var L=m.getAttribute("d");L&&o.fill(new Path2D(L))}else m.tagName==="rect"?o.fillRect(+m.getAttribute("x")||0,+m.getAttribute("y")||0,+m.getAttribute("width")||0,+m.getAttribute("height")||0):m.tagName==="circle"&&(o.beginPath(),o.arc(+m.getAttribute("cx")||0,+m.getAttribute("cy")||0,+m.getAttribute("r")||0,0,Math.PI*2),o.fill())}),o.restore();for(var v=o.getImageData(0,0,t,t).data,a=new Uint32Array(t*t),p=0,g=0;g<t*t;g++)v[g*4+3]>30&&(a[p++]=g);if(!p)return new Float32Array(0);for(var w=new Float32Array(n*4),k=0;k<n;k++){var N=a[Math.floor(Math.random()*p)],M=N%t,U=(N-M)/t,A=v[N*4+3]/255,O=k*4;w[O]=(M-t/2)*1.2+(Math.random()-.5)*1.65,w[O+1]=-(U-t/2)*1.2+(Math.random()-.5)*1.65,w[O+2]=(Math.random()-.5)*37*A,w[O+3]=A}return w}function it(r,n){var t=n+"|"+r;if(!ot.has(t)){var e;try{e=Ar(r,n)}catch(o){console.error(o),e=new Float32Array(0)}if(!e.length)return Promise.resolve(e);ot.size>=4&&ot.delete(ot.keys().next().value),ot.set(t,Promise.resolve(e))}return ot.get(t)}var wt={};function st(r,n,t){for(var e=wt[r]||(wt[r]=[]),o=null;e.length&&!o;){var i=e.pop();i.renderer.getContext().isContextLost()?fn(i):o=i}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var l=o.renderer;return l.setPixelRatio(Math.min(devicePixelRatio,2)),l.setSize(n,t,!1),l.setClearColor(0,1),l.toneMapping=THREE.ACESFilmicToneMapping,l.toneMappingExposure=1.4,l.domElement.style.width="100%",l.domElement.style.height="100%",o}function lt(r,n){var t=n.renderer;t.domElement.parentNode&&t.domElement.parentNode.removeChild(t.domElement),t.renderLists.dispose();var e=wt[r]||(wt[r]=[]);if(e.length>=1){fn(n);return}t.setSize(1,1,!1),e.push(n)}function fn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Cr=.03,Mr=.95,Rr=.005,at=Math.PI*2,Fr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Lr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Dr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),kr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Ir=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(r,n){var t=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return t.minFilter=t.magFilter=THREE.NearestFilter,t.needsUpdate=!0,t}function ct(r,n){if(r.sim!==void 0)return r.sim;var t=r.renderer;if(!t.capabilities.isWebGL2||!t.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;for(var e=Math.ceil(Math.sqrt(n)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},l=[i(),i()],u=[i(),i()],T=0,y=new Float32Array(o*4),h=new Float32Array(o*4),b=new Float32Array(n*2),d=0;d<o;d++){var s=d*1.37,v=d*4;y[v]=s%at,y[v+1]=s*.7%at,y[v+2]=s*2.3%at,y[v+3]=s*1.5%at,h[v]=s*1.1%at,h[v+1]=(d*2654435761&65535)/65535,h[v+2]=(d*48271&65535)/65535,h[v+3]=(d*16807&65535)/65535,d<n&&(b[d*2]=(d%e+.5)/e,b[d*2+1]=(Math.floor(d/e)+.5)/e)}var a=Et(y,e),p=Et(h,e),g=new Float32Array(o*4),w=Et(g,e),k=new Float32Array(o*4),N=Et(k,e),M=new THREE.Scene,U=new THREE.Camera,A=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);A.frustumCulled=!1,M.add(A);var O=function(z,R){return new THREE.ShaderMaterial({vertexShader:Fr,fragmentShader:z,uniforms:R,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},m=O(zr,{tPos:{value:null},tVel:{value:null},tTgt:{value:w},tP1:{value:a},tP2:{value:p},time:{value:0},gravity:{value:Cr},wind:{value:Rr},friction:{value:Mr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),L=O(Lr,{tPos:{value:null},tVel:{value:null}}),$=O(Dr,{tSrc:{value:null}}),B=new THREE.ShaderMaterial({vertexShader:kr,fragmentShader:Ir,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:w},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function I(z,R){A.material=z,t.setRenderTarget(R),t.render(M,U)}function j(){B.uniforms.tPos.value=l[T].texture,B.uniforms.tVel.value=u[T].texture}var re={material:B,refAttribute:function(){return new THREE.BufferAttribute(b,2)},setPoints:function(z,R){k.fill(0),g.fill(0);for(var P=0;P<R;P++){var c=P*4;k[c]=z[c],k[c+1]=z[c+1]+40,k[c+2]=z[c+2],g[c]=z[c],g[c+1]=z[c+1],g[c+2]=z[c+2],g[c+3]=P*.01%at}N.needsUpdate=!0,w.needsUpdate=!0;var f=t.getRenderTarget();T=0,$.uniforms.tSrc.value=N,I($,l[0]),t.setRenderTarget(u[0]),t.clear(!0,!1,!1),t.setRenderTarget(f),j()},step:function(z,R){var P=t.getRenderTarget(),c=m.uniforms;c.time.value=z,R?(c.mouseOn.value=1,c.radius.value=R.radius,c.mousePos.value.copy(R.pos),c.mouseVel.value.set(R.vel.x,R.vel.y),c.mouseVelLen.value=R.vel.length()):c.mouseOn.value=0;var f=1-T;c.tPos.value=l[T].texture,c.tVel.value=u[T].texture,I(m,u[f]),L.uniforms.tPos.value=l[T].texture,L.uniforms.tVel.value=u[f].texture,I(L,l[f]),T=f,t.setRenderTarget(P),B.uniforms.uTime.value=z,j()},upload:function(){[a,p,w,N].forEach(function(z){t.initTexture(z)})},compile:function(z){var R=A.material;A.material=[$,m,L][z],t.compile(M,U),A.material=R},dispose:function(){l.concat(u).forEach(function(z){z.dispose()}),[a,p,w,N].forEach(function(z){z.dispose()}),[m,L,$,B].forEach(function(z){z.dispose()}),A.geometry.dispose()}};return r.sim=re,re}var Ot={};function pt(r){return Ot[r]||(Ot[r]=new Promise(function(n,t){let e=document.createElement("script");e.src=r,e.onload=n,e.onerror=t,document.head.appendChild(e)})),Ot[r]}function pn(r){var n=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,t=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=st("case",1920,1080),i=o.renderer,l=null;r.appendChild(i.domElement),t.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),t.add(u);var T=new THREE.PointLight(13931578,2.4,1200);T.position.set(-300,-100,300),t.add(T);var y=new THREE.PointLight(5913114,1.2,900);y.position.set(0,200,-300),t.add(y);var h=new THREE.PointLight(16750916,1.3,600);h.position.set(0,-250,200),t.add(h);var b=0,d=0,s=0,v=0,a=!1,p=0,g=0,w=Math.PI*2/6,k=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,M=120,U=new THREE.Vector3(9999,9999,0),A=new THREE.Vector3(9999,9999,0),O=new THREE.Vector3,m=!1,L=0,$=0,B=8e4,I=.03,j=.95,re=.005,z=B,R=null,P,c,f,x,Y,X,D=0,q=!1,H=0,te=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function ne(){var C=new THREE.BufferGeometry;P=new Float32Array(z*3),c=new Float32Array(z*3),f=new Float32Array(z*3),x=new Float32Array(z*3),Y=new Float32Array(z),X=new Float32Array(z),C.setAttribute("position",new THREE.BufferAttribute(P,3)),C.setAttribute("color",new THREE.BufferAttribute(x,3)),C.setAttribute("size",new THREE.BufferAttribute(Y,1)),C.setAttribute("alpha",new THREE.BufferAttribute(X,1)),C.setAttribute("velocity",new THREE.BufferAttribute(c,3));var V=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,S=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;l=ct(o,z),l&&C.setAttribute("ref",l.refAttribute());var ae=l?l.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:V,fragmentShader:S,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));R=new THREE.Points(C,ae),l&&(R.frustumCulled=!1),t.add(R)}function ie(C,V){return it(C,V)}function K(C){D=C.length/4;for(var V=0;V<D;V++){var S=V*3,ae=V*4,se=C[ae],Me=C[ae+1],F=C[ae+2],W=C[ae+3];P[S]=se,P[S+1]=Me+40,P[S+2]=F,c[S]=c[S+1]=c[S+2]=0,f[S]=se,f[S+1]=Me,f[S+2]=F;var E=te[Math.floor(Math.random()*te.length)],Z=.7+Math.random()*.4;x[S]=E.r*Z,x[S+1]=E.g*Z,x[S+2]=E.b*Z,Y[V]=1.8+Math.random()*3.8,X[V]=.3+(W||.7)*.75}l&&l.setPoints(C,D),R.geometry.setDrawRange(0,D),["position","color","size","alpha"].forEach(function(le){R.geometry.attributes[le].needsUpdate=!0}),q=!0}function Ee(C){return ie(C,Math.min(z,B)).then(function(V){V.length&&R&&K(V)})}function he(C){if(!(!q||!D)){if(H+=C,l){l.step(H,m?{pos:U,vel:O,radius:M}:null);return}for(var V=0;V<D;V++){var S=V*3,ae=V*1.37;if(c[S]+=Math.sin(H*.4+ae)*.008+Math.sin(H*1.1+ae*2.3)*.003,c[S+1]+=Math.cos(H*.35+ae*.7)*.008+Math.sin(H*.9+ae*1.5)*.004,c[S+2]+=Math.sin(H*.25+ae*1.1)*.004,c[S+1]-=I*.06,c[S]+=Math.sin(H*.25+P[S+1]*.008)*re*.6,c[S+2]+=Math.cos(H*.3+P[S]*.008)*re*.3,m){var se=P[S]-U.x,Me=P[S+1]-U.y,F=P[S+2]-U.z,W=se*se+Me*Me+F*F,E=M*M;if(W<E&&W>.25){var Z=Math.sqrt(W),le=Z/M,ce=(V*2654435761&65535)/65535,De=.6+ce*.8,Pe=Math.pow(1-le,1.5+ce),Ue=1+Math.min(O.length()*.12,1),be=Pe*De*1.2*Ue,Ge=1/Z;c[S]+=se*Ge*be,c[S+1]+=Me*Ge*be,c[S+2]+=F*Ge*be*.2;var _e=.02+ce*.06;c[S]+=O.x*Pe*_e,c[S+1]+=O.y*Pe*_e;var gt=Pe*.15;c[S]+=(ce-.5)*gt,c[S+1]+=((V*48271&65535)/65535-.5)*gt}}var et=f[S],Rt=f[S+1]+40,ut=f[S+2],Ye=et-P[S],tt=Rt-P[S+1],nt=ut-P[S+2],Ft=Math.sqrt(Ye*Ye+tt*tt+nt*nt),zt=(V*48271&65535)/65535,Lt=.003+zt*.003,dt=1+Math.min(Ft*.002,.5),$e=Lt*dt;c[S]+=Ye*$e,c[S+1]+=tt*$e,c[S+2]+=nt*$e;var vt=(V*16807&65535)/65535,ft=j*(.92+vt*.06);c[S]*=ft,c[S+1]*=ft,c[S+2]*=ft,P[S]+=c[S],P[S+1]+=c[S+1],P[S+2]+=c[S+2];var Dt=Math.sqrt(Math.pow(P[S]-f[S],2)+Math.pow(P[S+1]-f[S+1],2)+Math.pow(P[S+2]-f[S+2],2));X[V]=.15+.55*(1-Math.min(Dt*.005,1))+Math.sin(H*1.5+V*.01)*.05}R.geometry.attributes.position.needsUpdate=!0,R.geometry.attributes.alpha.needsUpdate=!0,R.geometry.attributes.velocity.needsUpdate=!0}}var ye=new THREE.Matrix4,Re=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Fe=new THREE.Vector3;function ee(C,V){var S=i.domElement.getBoundingClientRect();if(!(S.width===0||S.height===0)&&(k.set((C-S.left)/S.width*2-1,-((V-S.top)/S.height)*2+1),N.setFromCamera(k,e),N.ray.intersectPlane(Re,Fe))){A.copy(U),R&&U.copy(Fe).applyMatrix4(ye.copy(R.matrixWorld).invert()),O.subVectors(U,A);var ae=O.length();ae>15&&O.multiplyScalar(15/ae)}}function Q(C,V){var S=r.getBoundingClientRect();return C>=S.left&&C<=S.right&&V>=S.top&&V<=S.bottom}var _=r.querySelector("#logo-coords"),fe=r.querySelector("#logo-drag-label"),xe=!1;if(!n){var Te=function(C){L=C.clientX,$=C.clientY;var V=Q(C.clientX,C.clientY);if(V){m=!0,ee(C.clientX,C.clientY);var S=r.getBoundingClientRect(),ae=Math.round(C.clientX-S.left),se=Math.round(C.clientY-S.top);_&&(_.textContent="X: "+ae+"PX    Y: "+se+"PX")}else m=!1,U.set(9999,9999,0);a&&(b+=(C.clientX-p)*.005,s+=(C.clientY-g)*.005,s=Math.max(-Math.PI/2,Math.min(Math.PI/2,s)),p=C.clientX,g=C.clientY)},we=function(C){Q(C.clientX,C.clientY)&&(a=!0,p=C.clientX,g=C.clientY)},de=function(){a=!1,b=0,s=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2)};window.addEventListener("mousemove",Te),window.addEventListener("mousedown",we),window.addEventListener("mouseup",de)}function me(){for(var C=4e3,V=new THREE.BufferGeometry,S=new Float32Array(C*3),ae=new Float32Array(C*3),se=0;se<C;se++){S[se*3]=(Math.random()-.5)*2200,S[se*3+1]=(Math.random()-.5)*1800,S[se*3+2]=-200-Math.random()*1800;var Me=te[Math.floor(Math.random()*te.length)],F=.2+Math.random()*.3;ae[se*3]=Me.r*F,ae[se*3+1]=Me.g*F,ae[se*3+2]=Me.b*F}V.setAttribute("position",new THREE.BufferAttribute(S,3)),V.setAttribute("color",new THREE.BufferAttribute(ae,3));var W=document.createElement("canvas");W.width=W.height=32;var E=W.getContext("2d"),Z=E.createRadialGradient(16,16,0,16,16,16);Z.addColorStop(0,"rgba(255,255,255,1)"),Z.addColorStop(.3,"rgba(255,255,255,0.6)"),Z.addColorStop(.7,"rgba(255,255,255,0.15)"),Z.addColorStop(1,"rgba(255,255,255,0)"),E.fillStyle=Z,E.fillRect(0,0,32,32);var le=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(W),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ce=new THREE.Points(V,le);return ce.userData={positions:S,count:C},t.add(ce),ce}var ve=null,ze='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',qe=new THREE.Clock,Ae=!0,Ie=new IntersectionObserver(function(C){Ae=C[0].isIntersecting,C[0].isIntersecting&&!xe&&!n&&(xe=!0,_&&(_.style.transform="translateY(0)"),fe&&(fe.style.transform="translateY(0)"))},{threshold:.1});Ie.observe(r);var ge=!1,He=null,G=0;function J(){if(ge=!0,clearTimeout(He),He=setTimeout(function(){ge=!1},150),!n){var C=Pt();C.known&&(L=C.x,$=C.y);var V=Q(L,$);V?(m=!0,ee(L,$)):(m=!1,U.set(9999,9999,0))}}window.addEventListener("scroll",J,{passive:!0});var oe=null;function Xe(){if(oe=requestAnimationFrame(Xe),!!Ae){G++;var C=Math.min(qe.getDelta(),.05),V=qe.elapsedTime;if(n)d+=w*C;else{var S=b-d;S=S%(Math.PI*2),S>Math.PI&&(S-=Math.PI*2),S<-Math.PI&&(S+=Math.PI*2),d+=S*.12,v+=(s-v)*.12}if(R&&(R.rotation.x=v,R.rotation.y=d,R.position.y=-15),ve){for(var ae=ve.userData.positions,se=0;se<ve.userData.count;se++)ae[se*3+1]+=Math.sin(V*.2+se)*.05,ae[se*3]+=Math.cos(V*.15+se*.5)*.03;ve.geometry.attributes.position.needsUpdate=!0,ve.rotation.y+=1e-4,ve.position.x=-d*35*.35,ve.position.y=v*28*.35}u.position.x=300+Math.sin(V*.3)*100,u.position.y=350+Math.cos(V*.2)*80,T.intensity=2+Math.sin(V*.5)*.4,h.intensity=.8+Math.sin(V*.4+1)*.3,!(n&&ge&&G%4!==0)&&(he(C),i.render(t,e))}}var Ce=!1;function Le(){return new Promise(function(C){requestAnimationFrame(function(){setTimeout(C,0)})})}return(async function(){if(await Le(),!Ce&&(ne(),await Le(),!Ce&&(l&&l.upload(),await Le(),!Ce))){for(var V=0;V<3;V++)if(l&&l.compile(V),await Le(),Ce)return;ve=n?null:me(),await Ee(ze),await Le(),!Ce&&(i.compile(t,e),await Le(),!Ce&&Xe())}})(),function(){Ce=!0,cancelAnimationFrame(oe),n||(window.removeEventListener("mousemove",Te),window.removeEventListener("mousedown",we),window.removeEventListener("mouseup",de)),window.removeEventListener("scroll",J),clearTimeout(He),Ie.disconnect(),t.traverse(function(C){C.geometry&&C.geometry.dispose()}),lt("case",o),R=null}}function mn(r){var n=new THREE.Scene,t=new THREE.PerspectiveCamera(50,1,1,5e3);t.position.set(0,0,700);var e=st("card",1080,1080),o=e.renderer,i=null;r.appendChild(o.domElement),n.add(new THREE.AmbientLight(2760464,1));var l=new THREE.PointLight(16107370,3,1400);l.position.set(300,350,400),n.add(l);var u=new THREE.PointLight(13931578,2.4,1200);u.position.set(-300,-100,300),n.add(u);var T=new THREE.PointLight(5913114,1.2,900);T.position.set(0,200,-300),n.add(T);var y=new THREE.PointLight(16750916,1.3,600);y.position.set(0,-250,200),n.add(y);var h=0,b=Math.PI*2/6,d=8e4,s=.03,v=.95,a=.005,p=12e4,g=null,w,k,N,M,U,A,O=0,m=!1,L=0,$=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function B(){var ee=new THREE.BufferGeometry;w=new Float32Array(p*3),k=new Float32Array(p*3),N=new Float32Array(p*3),M=new Float32Array(p*3),U=new Float32Array(p),A=new Float32Array(p),ee.setAttribute("position",new THREE.BufferAttribute(w,3)),ee.setAttribute("color",new THREE.BufferAttribute(M,3)),ee.setAttribute("size",new THREE.BufferAttribute(U,1)),ee.setAttribute("alpha",new THREE.BufferAttribute(A,1)),ee.setAttribute("velocity",new THREE.BufferAttribute(k,3));var Q=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,_=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=ct(e,p),i&&ee.setAttribute("ref",i.refAttribute());var fe=i?i.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Q,fragmentShader:_,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));g=new THREE.Points(ee,fe),i&&(g.frustumCulled=!1),n.add(g)}function I(ee,Q){return it(ee,Q)}function j(ee){O=ee.length/4;for(var Q=0;Q<O;Q++){var _=Q*3,fe=Q*4,xe=ee[fe],Te=ee[fe+1],we=ee[fe+2],de=ee[fe+3];w[_]=xe,w[_+1]=Te+40,w[_+2]=we,k[_]=k[_+1]=k[_+2]=0,N[_]=xe,N[_+1]=Te,N[_+2]=we;var me=$[Math.floor(Math.random()*$.length)],ve=.7+Math.random()*.4;M[_]=me.r*ve,M[_+1]=me.g*ve,M[_+2]=me.b*ve,U[Q]=1.8+Math.random()*3.8,A[Q]=.3+(de||.7)*.75}i&&i.setPoints(ee,O),g.geometry.setDrawRange(0,O),["position","color","size","alpha"].forEach(function(ze){g.geometry.attributes[ze].needsUpdate=!0}),m=!0}function re(ee){return I(ee,Math.min(p,d)).then(function(Q){Q.length&&g&&j(Q)})}function z(ee){if(!(!m||!O)){if(L+=ee,i){i.step(L,null);return}for(var Q=0;Q<O;Q++){var _=Q*3,fe=Q*1.37;k[_]+=Math.sin(L*.4+fe)*.008+Math.sin(L*1.1+fe*2.3)*.003,k[_+1]+=Math.cos(L*.35+fe*.7)*.008+Math.sin(L*.9+fe*1.5)*.004,k[_+2]+=Math.sin(L*.25+fe*1.1)*.004,k[_+1]-=s*.06,k[_]+=Math.sin(L*.25+w[_+1]*.008)*a*.6,k[_+2]+=Math.cos(L*.3+w[_]*.008)*a*.3;var xe=N[_],Te=N[_+1]+40,we=N[_+2],de=xe-w[_],me=Te-w[_+1],ve=we-w[_+2],ze=Math.sqrt(de*de+me*me+ve*ve),qe=(Q*48271&65535)/65535,Ae=.003+qe*.003,Ie=1+Math.min(ze*.002,.5),ge=Ae*Ie;k[_]+=de*ge,k[_+1]+=me*ge,k[_+2]+=ve*ge;var He=(Q*16807&65535)/65535,G=v*(.92+He*.06);k[_]*=G,k[_+1]*=G,k[_+2]*=G,w[_]+=k[_],w[_+1]+=k[_+1],w[_+2]+=k[_+2];var J=Math.sqrt(Math.pow(w[_]-N[_],2)+Math.pow(w[_+1]-N[_+1],2)+Math.pow(w[_+2]-N[_+2],2));A[Q]=.15+.55*(1-Math.min(J*.005,1))+Math.sin(L*1.5+Q*.01)*.05}g.geometry.attributes.position.needsUpdate=!0,g.geometry.attributes.alpha.needsUpdate=!0,g.geometry.attributes.velocity.needsUpdate=!0}}B();for(var R=4e3,P=new THREE.BufferGeometry,c=new Float32Array(R*3),f=new Float32Array(R*3),x=0;x<R;x++){c[x*3]=(Math.random()-.5)*2200,c[x*3+1]=(Math.random()-.5)*1800,c[x*3+2]=-200-Math.random()*1800;var Y=$[Math.floor(Math.random()*$.length)],X=.2+Math.random()*.3;f[x*3]=Y.r*X,f[x*3+1]=Y.g*X,f[x*3+2]=Y.b*X}P.setAttribute("position",new THREE.BufferAttribute(c,3)),P.setAttribute("color",new THREE.BufferAttribute(f,3));var D=document.createElement("canvas");D.width=D.height=32;var q=D.getContext("2d"),H=q.createRadialGradient(16,16,0,16,16,16);H.addColorStop(0,"rgba(255,255,255,1)"),H.addColorStop(.3,"rgba(255,255,255,0.6)"),H.addColorStop(.7,"rgba(255,255,255,0.15)"),H.addColorStop(1,"rgba(255,255,255,0)"),q.fillStyle=H,q.fillRect(0,0,32,32);var te=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(D),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ne=new THREE.Points(P,te);n.add(ne);var ie='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';re(ie);var K=new THREE.Clock,Ee=!1,he=new IntersectionObserver(function(ee){Ee=ee[0].isIntersecting},{threshold:0});he.observe(r);var ye=r.querySelectorAll("#logo-coords, #logo-drag-label");ye.forEach(function(ee){ee.parentElement.style.display="none"});var Re=null;function Fe(){if(Re=requestAnimationFrame(Fe),!!Ee){var ee=Math.min(K.getDelta(),.05),Q=K.elapsedTime;h+=b*ee,g&&(g.rotation.y=h,g.position.y=5,g.scale.setScalar(.85));for(var _=0;_<R;_++)c[_*3+1]+=Math.sin(Q*.2+_)*.05,c[_*3]+=Math.cos(Q*.15+_*.5)*.03;P.attributes.position.needsUpdate=!0,ne.rotation.y+=1e-4,ne.position.x=-h*35*.35,l.position.x=300+Math.sin(Q*.3)*100,l.position.y=350+Math.cos(Q*.2)*80,u.intensity=2+Math.sin(Q*.5)*.4,y.intensity=.8+Math.sin(Q*.4+1)*.3,z(ee),o.render(n,t)}}return Fe(),function(){cancelAnimationFrame(Re),he.disconnect(),n.traverse(function(ee){ee.geometry&&ee.geometry.dispose()}),lt("card",e),g=null}}var hn="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function gn(r){let n=r.querySelector("#logo-canvas-container");if(!n)return;let t=!!n.closest('[data-flip-element="target"]');function e(){let o=!1,i=null;return pt(hn).then(function(){o||(i=t?Hr(n):pn(n))}),function(){o=!0,i&&i()}}return t?e():rt(n,e)}function xn(r){let n=r.querySelector("#axion-card");if(n)return rt(n,function(){let t=!1,e=null;return pt(hn).then(function(){t||(e=mn(n))}),function(){t=!0,e&&e()}})}function Hr(r){var n="ontouchstart"in window||navigator.maxTouchPoints>0,t=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=st("home",1920,1080),i=o.renderer,l=null;r.appendChild(i.domElement),t.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),t.add(u);var T=new THREE.PointLight(13931578,2.4,1200);T.position.set(-300,-100,300),t.add(T);var y=new THREE.PointLight(5913114,1.2,900);y.position.set(0,200,-300),t.add(y);var h=new THREE.PointLight(16750916,1.3,600);h.position.set(0,-250,200),t.add(h);var b=0,d=0,s=0,v=0,a=!1,p=0,g=0,w=Math.PI*2/6,k=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,M=120,U=new THREE.Vector3(9999,9999,0),A=new THREE.Vector3(9999,9999,0),O=new THREE.Vector3,m=!1,L=0,$=0,B=8e4,I=.03,j=.95,re=.005,z=12e4,R=null,P,c,f,x,Y,X,D=0,q=!1,H=!1,te=0,ne=0,ie=null,K=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Ee(){var F=new THREE.BufferGeometry;P=new Float32Array(z*3),c=new Float32Array(z*3),f=new Float32Array(z*3),x=new Float32Array(z*3),Y=new Float32Array(z),X=new Float32Array(z),F.setAttribute("position",new THREE.BufferAttribute(P,3)),F.setAttribute("color",new THREE.BufferAttribute(x,3)),F.setAttribute("size",new THREE.BufferAttribute(Y,1)),F.setAttribute("alpha",new THREE.BufferAttribute(X,1)),F.setAttribute("velocity",new THREE.BufferAttribute(c,3));var W=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;l=ct(o,z),l&&F.setAttribute("ref",l.refAttribute());var Z=l?l.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:W,fragmentShader:E,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));R=new THREE.Points(F,Z),l&&(R.frustumCulled=!1),t.add(R)}function he(F,W){return it(F,W)}function ye(F){D=F.length/4;for(var W=0;W<D;W++){var E=W*3,Z=W*4,le=F[Z],ce=F[Z+1],De=F[Z+2],Pe=F[Z+3];P[E]=le,P[E+1]=ce+40,P[E+2]=De,c[E]=c[E+1]=c[E+2]=0,f[E]=le,f[E+1]=ce,f[E+2]=De;var Ue=K[Math.floor(Math.random()*K.length)],be=.7+Math.random()*.4;x[E]=Ue.r*be,x[E+1]=Ue.g*be,x[E+2]=Ue.b*be,Y[W]=1.8+Math.random()*3.8,X[W]=.3+(Pe||.7)*.75}l&&l.setPoints(F,D),R.geometry.setDrawRange(0,D),["position","color","size","alpha"].forEach(function(Ge){R.geometry.attributes[Ge].needsUpdate=!0}),q=!0,H=!1,te=1}function Re(F){return he(F,Math.min(z,B)).then(function(W){W.length&&R&&ye(W)})}function Fe(F){if(!(!q||!D)){if(ne+=F,l){l.step(ne,m&&J==="interactive"?{pos:U,vel:O,radius:M}:null);return}for(var W=0;W<D;W++){var E=W*3,Z=W*1.37;if(c[E]+=Math.sin(ne*.4+Z)*.008+Math.sin(ne*1.1+Z*2.3)*.003,c[E+1]+=Math.cos(ne*.35+Z*.7)*.008+Math.sin(ne*.9+Z*1.5)*.004,c[E+2]+=Math.sin(ne*.25+Z*1.1)*.004,c[E+1]-=I*.06,c[E]+=Math.sin(ne*.25+P[E+1]*.008)*re*.6,c[E+2]+=Math.cos(ne*.3+P[E]*.008)*re*.3,m&&J==="interactive"){var le=P[E]-U.x,ce=P[E+1]-U.y,De=P[E+2]-U.z,Pe=le*le+ce*ce+De*De,Ue=M*M;if(Pe<Ue&&Pe>.25){var be=Math.sqrt(Pe),Ge=be/M,_e=(W*2654435761&65535)/65535,gt=.6+_e*.8,et=Math.pow(1-Ge,1.5+_e),Rt=1+Math.min(O.length()*.12,1),ut=et*gt*1.2*Rt,Ye=1/be;c[E]+=le*Ye*ut,c[E+1]+=ce*Ye*ut,c[E+2]+=De*Ye*ut*.2;var tt=.02+_e*.06;c[E]+=O.x*et*tt,c[E+1]+=O.y*et*tt;var nt=et*.15;c[E]+=(_e-.5)*nt,c[E+1]+=((W*48271&65535)/65535-.5)*nt}}var Ft=f[E],zt=f[E+1]+40,Lt=f[E+2],dt=Ft-P[E],$e=zt-P[E+1],vt=Lt-P[E+2],ft=Math.sqrt(dt*dt+$e*$e+vt*vt),Dt=(W*48271&65535)/65535,vr=.003+Dt*.003,fr=1+Math.min(ft*.002,.5),kt=vr*fr;c[E]+=dt*kt,c[E+1]+=$e*kt,c[E+2]+=vt*kt;var pr=(W*16807&65535)/65535,It=j*(.92+pr*.06);c[E]*=It,c[E+1]*=It,c[E+2]*=It,P[E]+=c[E],P[E+1]+=c[E+1],P[E+2]+=c[E+2];var mr=Math.sqrt(Math.pow(P[E]-f[E],2)+Math.pow(P[E+1]-f[E+1],2)+Math.pow(P[E+2]-f[E+2],2));X[W]=.15+.55*(1-Math.min(mr*.005,1))+Math.sin(ne*1.5+W*.01)*.05}R.geometry.attributes.position.needsUpdate=!0,R.geometry.attributes.alpha.needsUpdate=!0,R.geometry.attributes.velocity.needsUpdate=!0}}var ee=new THREE.Matrix4,Q=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),_=new THREE.Vector3;function fe(F,W){var E=i.domElement.getBoundingClientRect();if(!(E.width===0||E.height===0)&&(k.set((F-E.left)/E.width*2-1,-((W-E.top)/E.height)*2+1),N.setFromCamera(k,e),N.ray.intersectPlane(Q,_))){A.copy(U),R&&U.copy(_).applyMatrix4(ee.copy(R.matrixWorld).invert()),O.subVectors(U,A);var Z=O.length();Z>15&&O.multiplyScalar(15/Z)}}var xe=null;function Te(){return xe||(xe=r.closest('[data-flip-element="target"]')||r),xe}function we(F,W){var E=Te().getBoundingClientRect();return F>=E.left&&F<=E.right&&W>=E.top&&W<=E.bottom}var de=r.querySelector("#logo-coords"),me=r.querySelector("#logo-drag-label"),ve=!1;function ze(F){if(L=F.clientX,$=F.clientY,n||J!=="interactive"){m=!1,U.set(9999,9999,0);return}var W=we(F.clientX,F.clientY);if(W){m=!0,fe(F.clientX,F.clientY);var E=Te().getBoundingClientRect(),Z=Math.round(F.clientX-E.left),le=Math.round(F.clientY-E.top);de&&(de.textContent="X: "+Z+"PX    Y: "+le+"PX")}else m=!1,U.set(9999,9999,0);a&&(b+=(F.clientX-p)*.005,s+=(F.clientY-g)*.005,s=Math.max(-Math.PI/2,Math.min(Math.PI/2,s)),p=F.clientX,g=F.clientY)}function qe(F){n||J!=="interactive"||we(F.clientX,F.clientY)&&(a=!0,p=F.clientX,g=F.clientY)}function Ae(){n||(a=!1,b=0,s=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2))}window.addEventListener("mousemove",ze),window.addEventListener("mousedown",qe),window.addEventListener("mouseup",Ae);function Ie(){for(var F=4e3,W=new THREE.BufferGeometry,E=new Float32Array(F*3),Z=new Float32Array(F*3),le=0;le<F;le++){E[le*3]=(Math.random()-.5)*2200,E[le*3+1]=(Math.random()-.5)*1800,E[le*3+2]=-200-Math.random()*1800;var ce=K[Math.floor(Math.random()*K.length)],De=.2+Math.random()*.3;Z[le*3]=ce.r*De,Z[le*3+1]=ce.g*De,Z[le*3+2]=ce.b*De}W.setAttribute("position",new THREE.BufferAttribute(E,3)),W.setAttribute("color",new THREE.BufferAttribute(Z,3));var Pe=document.createElement("canvas");Pe.width=Pe.height=32;var Ue=Pe.getContext("2d"),be=Ue.createRadialGradient(16,16,0,16,16,16);be.addColorStop(0,"rgba(255,255,255,1)"),be.addColorStop(.3,"rgba(255,255,255,0.6)"),be.addColorStop(.7,"rgba(255,255,255,0.15)"),be.addColorStop(1,"rgba(255,255,255,0)"),Ue.fillStyle=be,Ue.fillRect(0,0,32,32);var Ge=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(Pe),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),_e=new THREE.Points(W,Ge);return _e.userData={positions:E,count:F},t.add(_e),_e}Ee();var ge=Ie(),He='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Re(He);var G=new THREE.Clock,J="spin",oe=null;function Xe(){if(n){J="spin";return}if(oe===null){var F=document.querySelector(".scaling-element-video");oe=F&&getComputedStyle(F).display!=="none"}if(!oe){J="spin";return}var W=window._flipProgress||0;W>.85?J="interactive":W>.7?J="transition":J="spin"}var Ce="spin",Le=!0,C=new IntersectionObserver(function(F){Le=F[0].isIntersecting},{threshold:0});C.observe(r);var V=!1,S=null,ae=0;function se(){V=!0,clearTimeout(S),S=setTimeout(function(){V=!1},150);var F=Pt();F.known&&(L=F.x,$=F.y);var W=we(L,$);W?(m=!0,fe(L,$)):(m=!1,U.set(9999,9999,0))}window.addEventListener("scroll",se,{passive:!0});function Me(){if(ie=requestAnimationFrame(Me),!!Le){ae++;var F=Math.min(G.getDelta(),.05),W=G.elapsedTime;Xe(),Ce==="interactive"&&J!=="interactive"&&(m=!1,U.set(9999,9999,0),a=!1);var E=J==="transition"||J==="interactive";if(E&&!ve?(ve=!0,me&&(me.style.transform="translateY(0)"),de&&(de.style.transform="translateY(0)")):!E&&ve&&(ve=!1,me&&(me.style.transform="translateY(100%)"),de&&(de.style.transform="translateY(100%)")),Ce=J,m&&!we(L,$)&&(m=!1,U.set(9999,9999,0)),J==="spin")d+=w*F,v+=(0-v)*.05;else if(J==="transition")d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2),d+=(0-d)*.025,v+=(0-v)*.025;else{var Z=b-d;Z=Z%(Math.PI*2),Z>Math.PI&&(Z-=Math.PI*2),Z<-Math.PI&&(Z+=Math.PI*2),d+=Z*.12,v+=(s-v)*.12}R&&(R.rotation.x=v,R.rotation.y=d,R.scale.setScalar(1),R.position.y=-15);for(var le=ge.userData.positions,ce=0;ce<ge.userData.count;ce++)le[ce*3+1]+=Math.sin(W*.2+ce)*.05,le[ce*3]+=Math.cos(W*.15+ce*.5)*.03;ge.geometry.attributes.position.needsUpdate=!0,ge.rotation.y+=1e-4,ge.position.x=-d*35*.35,ge.position.y=v*28*.35,u.position.x=300+Math.sin(W*.3)*100,u.position.y=350+Math.cos(W*.2)*80,T.intensity=2+Math.sin(W*.5)*.4,h.intensity=.8+Math.sin(W*.4+1)*.3,!(n&&V&&ae%4!==0)&&(Fe(F),i.render(t,e))}}return Me(),function(){cancelAnimationFrame(ie),window.removeEventListener("mousemove",ze),window.removeEventListener("mousedown",qe),window.removeEventListener("mouseup",Ae),window.removeEventListener("scroll",se),clearTimeout(S),C.disconnect(),t.traverse(function(F){F.geometry&&F.geometry.dispose()}),lt("home",o),R=null}}function bn(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;pe.stop();let t=n.querySelector("[data-load-bg]"),e=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),i=Array.from(n.querySelectorAll("[data-load-text]")),l=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),u=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(l.length&&u.set(l,{autoAlpha:1},0),i.length>=2){let T=new SplitText(i[0],{type:"lines,chars",mask:"lines"}),y=new SplitText(i[1],{type:"lines,chars",mask:"lines"});gsap.set([T.chars,y.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),u.to(T.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),u.to(T.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),u.to(y.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),u.to(y.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return u}var Se={duration:.8,ease:"expo.out"},Vt=.08,Ur={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},yn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Pn(r,n){var t=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+t+")":r==="up"?"inset("+t+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+t+" 0%)":"inset(0% "+t+" 0% 0%)"}function _r(r,n){var t=document.createElement("div");return t.className="highlight-marker-bar",Object.assign(t.style,{backgroundColor:r,transformOrigin:n}),t}function En(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var t=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",l=o.getAttribute("data-marker-theme")||"#000000",u=o.getAttribute("data-marker-scroll-start")||"top 90%",T=l.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(l).trim()||l,y=yn[i]||yn.right,h=Ur[o.getAttribute("data-highlight-marker-reveal")]||null;h&&(T=h.bar);var b=o.closest("[data-cursor-label]"),d={timeline:null,scrollTrigger:null,split:null,listeners:[]},s=!1,v=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",autoSplit:!0,onSplit:function(a){d.timeline&&d.timeline.kill(),d.scrollTrigger&&d.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(A){A.remove()}),d.listeners.forEach(function(A){A.el.removeEventListener(A.type,A.fn)}),d.listeners=[],s=!1;var p=a.lines,g=gsap.timeline({paused:!0,onComplete:function(){s=!0}});if(p.forEach(function(A,O){gsap.set(A,{position:"relative",overflow:"hidden"});var m=_r(T,y.origin);gsap.set(m,{[y.prop]:0}),A.appendChild(m),h&&(gsap.set(A,{zIndex:0,color:h.text}),gsap.set(m,{zIndex:-1})),g.to(m,{[y.prop]:1,duration:Se.duration,ease:Se.ease},O*Vt);var L=function(){s&&(gsap.to(m,{[y.prop]:0,duration:Se.duration,ease:Se.ease}),h&&gsap.to(A,{color:h.hoverText,duration:Se.duration,ease:Se.ease}))},$=function(){s&&(gsap.to(m,{[y.prop]:1,duration:Se.duration,ease:Se.ease}),h&&gsap.to(A,{color:h.text,duration:Se.duration,ease:Se.ease}))};!h&&e&&(A.addEventListener("mouseenter",L),A.addEventListener("mouseleave",$),d.listeners.push({el:A,type:"mouseenter",fn:L},{el:A,type:"mouseleave",fn:$}))}),d.timeline=g,b){g.kill();var w=o.querySelectorAll(".highlight-marker-bar");gsap.set(p,{clipPath:Pn(i,0)});var k=function(A){gsap.to(w,{[y.prop]:A,duration:Se.duration,ease:Se.ease,stagger:Vt,overwrite:!0}),gsap.to(p,{clipPath:Pn(i,A),duration:Se.duration,ease:Se.ease,stagger:Vt,overwrite:!0})},N=function(){k(1)},M=function(){k(0)};b.addEventListener("cursorlabel:enter",N),b.addEventListener("cursorlabel:leave",M),d.listeners.push({el:b,type:"cursorlabel:enter",fn:N},{el:b,type:"cursorlabel:leave",fn:M});return}var U=ScrollTrigger.create({trigger:o,start:u,once:!0,onEnter:function(){g.play()}});d.scrollTrigger=U}});d.split=v,t.push(d)}),function(){t.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function wn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,t=.4,e=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),l=r.querySelectorAll("[data-cursor-marquee-text]");if(!l.length)return;let u=gsap.quickTo(o,"x",{duration:t,ease:"power3"}),T=gsap.quickTo(o,"y",{duration:t,ease:"power3"}),y=null,h=b=>{u(b.clientX),T(b.clientY)};return window.addEventListener("pointermove",h,{passive:!0}),l.forEach(b=>{b.addEventListener("mouseenter",()=>{y&&clearTimeout(y);let d=b.getAttribute("data-cursor-marquee-text")||"",s=(d.length||1)/e;i.forEach(v=>{v.textContent=d,v.style.animationPlayState="running",v.style.animationDuration=s+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),b.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),y&&clearTimeout(y),y=setTimeout(()=>{i.forEach(d=>{d.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",h),clearTimeout(y),gsap.killTweensOf(o)}}function Sn(r){let n=[...r.querySelectorAll("video[autoplay]")].filter(o=>!o.closest("[data-bunny-player-init]"));if(!n.length)return;let t=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let l=i.target;i.isIntersecting?t(l):l.paused||l.pause()})},{rootMargin:"100% 0px"});return n.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Tn(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),t=r.querySelector("[data-flip-element='target']");if(n.length<2||!t)return;let e;function o(){e&&(e.kill(),gsap.set(t,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(u){window._flipProgress=u.progress}}}),n.forEach(function(u,T){let y=T+1;if(y<n.length){let h=n[y],b=h.getBoundingClientRect(),d=u.getBoundingClientRect(),s=b.top+window.pageYOffset+h.offsetHeight/2,v=d.top+window.pageYOffset+u.offsetHeight/2,a=s-v;e.add(Flip.fit(t,h,{duration:a,ease:"none"}))}})}o();let i,l=function(){clearTimeout(i),i=setTimeout(function(){o()},100)};return window.addEventListener("resize",l),function(){clearTimeout(i),window.removeEventListener("resize",l),e&&e.kill(),window._flipProgress=0}}var Or="150%";function Vr(r){let n=[];return r.querySelectorAll("textPath").forEach(function(t){let e=t.textContent;t.textContent="";for(let o of e){if(o===" "){t.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,t.append(i),n.push(i)}}),n}var St=new WeakMap;function An(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let t=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!t.length)return function(){};let e=t.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(l){return l.textContent})}),o=t.map(Vr);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),St.set(r,{wrap:n,lines:t,lineChars:o}),function(){St.delete(r),t.forEach(function(i,l){i.querySelectorAll("textPath").forEach(function(u,T){u.textContent=e[l][T]})})}}function Cn(r,n){return r.lines.forEach(function(t,e){let o=r.lineChars[e];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(t.dataset.at)||0)*.7)}),n}function Mn(r,n){let t=St.get(r);return t&&n.contains(t.wrap)?Cn(t,gsap.timeline()):null}function Rn(r){let n=St.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let t=Cn(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+Or,pin:!0,scrub:!0}}));return function(){t.scrollTrigger&&t.scrollTrigger.kill(!0),t.kill()}}var We=170,Gt=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Fn="sine.inOut",zn={start:"top 25%"},Bt={duration:510,stagger:40},qr=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],Tt={duration:935,ease:"sine.in"},mt={at:.6,duration:170,stagger:40,ease:"expo.out"},Gr=100,qt=1190,Ln="http://www.w3.org/2000/svg",Wt=new WeakMap;function Dn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),t=n&&n.querySelector('[data-scroll-driven="stage"]');if(!t||getComputedStyle(n).display==="none")return function(){};let e=document.createElementNS(Ln,"svg");e.setAttribute("viewBox","0 0 1360 680"),e.setAttribute("aria-hidden","true"),e.setAttribute("preserveAspectRatio","none"),e.style.cssText="display:block;width:100%;height:100%;overflow:visible";let o=document.createElementNS(Ln,"path");o.setAttribute("fill","currentColor"),e.appendChild(o),t.appendChild(e);let i=document.createElement("div");i.style.cssText="position:absolute;inset:0;background:#fff;pointer-events:none;clip-path:circle(0px at 75% 50%)",t.appendChild(i);let l=Gt.map(([,d])=>({x:d[0]*We,y:-We,o:d.length===2})),u={v:0},T={v:0};function y(){let d="";for(let v=0;v<l.length;v++){let a=l[v],p=a.o&&u.v>0,g=p?a.y-u.v:Math.max(a.y,0),w=(p?a.y-u.v:a.y)+We;w-g<.01||(d+="M"+a.x.toFixed(2)+" "+g.toFixed(2)+"H"+(a.x+We).toFixed(2)+"V"+w.toFixed(2)+"H"+a.x.toFixed(2)+"Z")}o.setAttribute("d",d);let s=T.v*Math.hypot(t.clientWidth*.75,t.clientHeight*.5)*1.01;i.style.clipPath="circle("+s.toFixed(1)+"px at 75% 50%)"}y();let h=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(d){return SplitText.create(d,{type:"lines",mask:"lines"})}),b=h.flatMap(function(d){return d.lines});return gsap.set(b,{yPercent:110}),Wt.set(r,{wrap:n,stage:t,blocks:l,lift:u,white:T,omLines:b,render:y}),function(){Wt.delete(r),gsap.killTweensOf(l.concat(u,T,b)),e.remove(),i.remove(),h.forEach(function(d){d.revert()})}}function kn(r){let n=Wt.get(r);if(!n)return function(){};let t=gsap.timeline({paused:!0,onUpdate:n.render}),e=Mn(r,n.wrap),o=0,i=1;function l(){let y=n.stage.getBoundingClientRect();i=y.width/1360;let h=y.height/680;o=parseFloat(zn.start.split(" ")[1])/100*window.innerHeight/i,t.clear(),Gt.forEach(function([a,p],g){t.fromTo(n.blocks[g],{y:-We},{y:a*We,duration:o+Bt.duration-3*Bt.stagger,ease:Fn,immediateRender:!1},p[0]*Bt.stagger)});let b=gsap.timeline();qr.forEach(function(a,p){Gt.forEach(function([g,w],k){if(w.length<p+2||w[p]===w[p+1])return;let[N,M]=a.cols[w[p+1]];(p?b:t).fromTo(n.blocks[k],{x:w[p]*We},{x:w[p+1]*We,duration:M,ease:Fn,immediateRender:!1},(p?0:o)+a.at+N)})});let d=4*We+Math.max(0,window.innerHeight-y.height)/h+20,s=d*h/i;t.fromTo(n.lift,{v:0},{v:d,duration:s,ease:"none",immediateRender:!1},o+qt),t.add(b,o+qt+s);let v=o+qt+s+b.duration();t.fromTo(n.white,{v:0},{v:1,duration:Tt.duration,ease:Tt.ease,immediateRender:!1},v),n.omLines.length&&t.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:mt.duration,stagger:mt.stagger,ease:mt.ease,immediateRender:!1},v+mt.at*Tt.duration),e&&(e.duration(1.5*window.innerHeight/i),t.add(e,v+mt.at*Tt.duration+Gr))}l(),ScrollTrigger.addEventListener("refreshInit",l);let u=ScrollTrigger.create({trigger:n.wrap,start:"top top",end:()=>"+="+(t.duration()-o)*i,pin:!0}),T=ScrollTrigger.create({animation:t,trigger:n.wrap,start:zn.start,end:()=>"+="+t.duration()*i,scrub:!0});return function(){ScrollTrigger.removeEventListener("refreshInit",l),T.kill(),u.kill(!0),t.kill()}}function Nt(r){var n=[];function t(s,v,a,p){s.addEventListener(v,a,p),n.push(function(){s.removeEventListener(v,a,p)})}r.querySelectorAll("[data-bunny-player-init]").forEach(function(s){var v=s.getAttribute("data-player-src");if(!v)return;var a=s.querySelector("video");if(!a)return;try{a.pause()}catch(G){}try{a.removeAttribute("src"),a.load()}catch(G){}function p(G){s.getAttribute("data-player-status")!==G&&s.setAttribute("data-player-status",G)}function g(G){a.muted=!!G,s.setAttribute("data-player-muted",a.muted?"true":"false")}function w(G){s.setAttribute("data-player-fullscreen",G?"true":"false")}function k(G){s.setAttribute("data-player-activated",G?"true":"false")}s.hasAttribute("data-player-activated")||k(!1);var N=s.querySelector("[data-player-timeline]"),M=s.querySelector("[data-player-progress]"),U=s.querySelector("[data-player-buffered]"),A=s.querySelector("[data-player-timeline-handle]"),O=s.querySelectorAll("[data-player-time-duration]"),m=s.querySelectorAll("[data-player-time-progress]"),L=s.getAttribute("data-player-update-size"),$=s.getAttribute("data-player-lazy"),B=$==="true",I=$==="meta",j=s.getAttribute("data-player-autoplay")==="true",re=s.getAttribute("data-player-muted")==="true",z=!1;j?(g(!0),a.loop=!0):g(re),a.setAttribute("muted",""),a.setAttribute("playsinline",""),a.setAttribute("webkit-playsinline",""),a.playsInline=!0,typeof a.disableRemotePlayback!="undefined"&&(a.disableRemotePlayback=!0),j&&(a.autoplay=!1);var R=!!a.canPlayType("application/vnd.apple.mpegurl"),P=R&&"ManagedMediaSource"in window,c=!!(window.Hls&&Hls.isSupported())&&!P;if(L==="true"&&!I&&!B){var f=a.preload;a.preload="metadata";var x=function(){y(s,L,a.videoWidth,a.videoHeight),a.removeEventListener("loadedmetadata",x),a.preload=f||""};t(a,"loadedmetadata",x,{once:!0}),a.src=v}function Y(){d(v,c).then(function(G){G.width&&G.height&&y(s,L,G.width,G.height),O.length&&isFinite(G.duration)&&G.duration>0&&i(O,o(G.duration)),T(s,z)})}var X=!1,D=!1,q="";function H(){if(!X){if(X=!0,s._hls){try{s._hls.destroy()}catch(J){}s._hls=null}if(P)a.preload=B||I?"auto":a.preload,a.src=v,t(a,"loadedmetadata",function(){T(s,z),L==="true"&&y(s,L,a.videoWidth,a.videoHeight),O.length&&i(O,o(a.duration))},{once:!0});else if(c){var G=new Hls({maxBufferLength:10});G.attachMedia(a),G.on(Hls.Events.MEDIA_ATTACHED,function(){G.loadSource(v)}),G.on(Hls.Events.MANIFEST_PARSED,function(){if(T(s,z),L==="true"){var J=G.levels||[],oe=l(J);oe&&oe.width&&oe.height&&y(s,L,oe.width,oe.height)}}),G.on(Hls.Events.LEVEL_LOADED,function(J,oe){oe&&oe.details&&isFinite(oe.details.totalduration)&&O.length&&i(O,o(oe.details.totalduration))}),s._hls=G}else a.src=v}}I?(Y(),a.preload="none"):B?a.preload="none":H();function te(){D=!0,a.paused||a.ended?((B||I)&&!X&&H(),z=!0,q="",p("loading"),u(a)):(q="manual",a.pause())}function ne(){a.muted=!a.muted,s.setAttribute("data-player-muted",a.muted?"true":"false")}function ie(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function K(){if(s.requestFullscreen)return s.requestFullscreen();if(a.requestFullscreen)return a.requestFullscreen();if(a.webkitSupportsFullscreen&&typeof a.webkitEnterFullscreen=="function")return a.webkitEnterFullscreen()}function Ee(){if(document.exitFullscreen)return document.exitFullscreen();if(document.webkitExitFullscreen)return document.webkitExitFullscreen();if(a.webkitDisplayingFullscreen&&typeof a.webkitExitFullscreen=="function")return a.webkitExitFullscreen()}function he(){ie()||a.webkitDisplayingFullscreen?Ee():K()}t(document,"fullscreenchange",function(){w(ie())}),t(document,"webkitfullscreenchange",function(){w(ie())}),t(a,"webkitbeginfullscreen",function(){w(!0)}),t(a,"webkitendfullscreen",function(){w(!1)}),t(s,"click",function(G){var J=G.target.closest("[data-player-control]");if(!(!J||!s.contains(J))){var oe=J.getAttribute("data-player-control");oe==="play"||oe==="pause"||oe==="playpause"?te():oe==="mute"?ne():oe==="fullscreen"&&he()}});function ye(){O.length&&i(O,o(a.duration)),m.length&&i(m,o(a.currentTime))}t(a,"timeupdate",ye),t(a,"loadedmetadata",function(){ye(),h(s,L,a)}),t(a,"loadeddata",function(){h(s,L,a)}),t(a,"playing",function(){h(s,L,a)}),t(a,"durationchange",ye);var Re;function Fe(){if(a.duration){var G=a.currentTime/a.duration*100;M&&(M.style.transform="translateX("+(-100+G)+"%)"),A&&(A.style.left=G+"%")}}function ee(){Fe(),!a.paused&&!a.ended&&(Re=requestAnimationFrame(ee))}function Q(){if(!(!U||!a.duration||!a.buffered.length)){var G=a.buffered.end(a.buffered.length-1),J=G/a.duration*100;U.style.transform="translateX("+(-100+J)+"%)"}}if(t(a,"progress",Q),t(a,"loadedmetadata",Q),t(a,"durationchange",Q),t(a,"play",function(){k(!0),cancelAnimationFrame(Re),ee(),p("playing")}),t(a,"playing",function(){z=!1,p("playing")}),t(a,"pause",function(){z=!1,cancelAnimationFrame(Re),Fe(),p("paused")}),t(a,"waiting",function(){p("loading")}),t(a,"canplay",function(){T(s,z)}),t(a,"ended",function(){z=!1,cancelAnimationFrame(Re),Fe(),p("paused"),k(!1)}),N){let G=function(C){de||(de=N.getBoundingClientRect());var V=(C-de.left)/de.width;return V<0&&(V=0),V>1&&(V=1),V},J=function(C){if(a.duration){var V=C*100;M&&(M.style.transform="translateX("+(-100+V)+"%)"),A&&(A.style.left=V+"%"),m.length&&i(m,o(C*a.duration))}},oe=function(C){a.duration&&(C-Te<we||(Te=C,a.currentTime=xe))},Xe=function(C){if(a.duration){_=!0,fe=!a.paused&&!a.ended,fe&&a.pause(),s.setAttribute("data-timeline-drag","true"),de=N.getBoundingClientRect();var V=G(C.clientX);xe=V*a.duration,J(V),oe(performance.now()),N.setPointerCapture&&N.setPointerCapture(C.pointerId),window.addEventListener("pointermove",Ce,{passive:!1}),window.addEventListener("pointerup",Le,{passive:!0}),C.preventDefault()}},Ce=function(C){if(_){var V=G(C.clientX);xe=V*a.duration,J(V),oe(performance.now()),C.preventDefault()}},Le=function(){_&&(_=!1,s.setAttribute("data-timeline-drag","false"),de=null,a.currentTime=xe,fe?u(a):(Fe(),ye()),window.removeEventListener("pointermove",Ce),window.removeEventListener("pointerup",Le))};var _=!1,fe=!1,xe=0,Te=0,we=180,de=null;t(window,"resize",function(){_||(de=null)}),t(N,"pointerdown",Xe,{passive:!1}),A&&t(A,"pointerdown",Xe,{passive:!1})}var me,ve=3e3;function ze(G){s.getAttribute("data-player-hover")!==G&&s.setAttribute("data-player-hover",G)}function qe(){clearTimeout(me),me=setTimeout(function(){ze("idle")},ve)}function Ae(){ze("active"),qe()}t(s,"pointerdown",Ae),t(document,"fullscreenchange",Ae),t(document,"webkitfullscreenchange",Ae);var Ie=!1;function ge(G){var J=s.getBoundingClientRect();G.clientX>=J.left&&G.clientX<=J.right&&G.clientY>=J.top&&G.clientY<=J.bottom&&Ae()}if(t(s,"pointerenter",function(){Ae(),Ie||(Ie=!0,t(window,"pointermove",ge,{passive:!0}))}),t(s,"pointerleave",function(){ze("idle"),clearTimeout(me),Ie&&(Ie=!1,window.removeEventListener("pointermove",ge))}),j){var He=new IntersectionObserver(function(G){G.forEach(function(J){var oe=J.isIntersecting&&J.intersectionRatio>0;oe?((B||I)&&!X&&H(),a.paused?(q="",z=!0,p("loading"),u(a)):p("playing")):!a.paused&&!a.ended&&(q="io",a.pause(),p("paused"))})},{threshold:.1});He.observe(s)}n.push(function(){if(cancelAnimationFrame(Re),clearTimeout(me),He&&He.disconnect(),s._hls){try{s._hls.destroy()}catch(G){}s._hls=null}try{a.pause(),a.removeAttribute("src"),a.load()}catch(G){}})});function e(s){return(s<10?"0":"")+s}function o(s){if(!isFinite(s)||s<0)return"00:00";var v=Math.floor(s),a=Math.floor(v/3600),p=Math.floor(v%3600/60),g=v%60;return a>0?a+":"+e(p)+":"+e(g):e(p)+":"+e(g)}function i(s,v){s.forEach(function(a){a.textContent=v})}function l(s){return!s||!s.length?null:s.reduce(function(v,a){return(a.width||0)>(v.width||0)?a:v},s[0])}function u(s){var v=s.play();v&&typeof v.then=="function"&&v.catch(function(){})}function T(s,v){!v&&s.getAttribute("data-player-activated")!=="true"&&s.getAttribute("data-player-status")==="idle"&&s.setAttribute("data-player-status","ready")}function y(s,v,a,p){if(!(v!=="true"||!a||!p)){var g=s.querySelector("[data-player-before]");g&&(g.style.paddingTop=p/a*100+"%")}}function h(s,v,a){if(v==="true"){var p=s.querySelector("[data-player-before]");if(p){var g=p.style.paddingTop&&p.style.paddingTop!=="0%";!g&&a.videoWidth&&a.videoHeight&&y(s,v,a.videoWidth,a.videoHeight)}}}function b(s,v){try{return new URL(v,s).toString()}catch(a){return v}}function d(s,v){return new Promise(function(a){if(v&&window.Hls&&Hls.isSupported())try{var p=new Hls,g={width:0,height:0,duration:NaN},w=!1,k=!1;p.on(Hls.Events.MANIFEST_PARSED,function(U,A){var O=A&&A.levels||p.levels||[],m=l(O);m&&m.width&&m.height&&(g.width=m.width,g.height=m.height,w=!0)}),p.on(Hls.Events.LEVEL_LOADED,function(U,A){A&&A.details&&isFinite(A.details.totalduration)&&(g.duration=A.details.totalduration,k=!0)}),p.on(Hls.Events.ERROR,function(){try{p.destroy()}catch(U){}a(g)}),p.on(Hls.Events.LEVEL_LOADED,function(){try{p.destroy()}catch(U){}a(g)}),p.loadSource(s);return}catch(U){a({width:0,height:0,duration:NaN});return}function N(U){for(var A=U.split(/\r?\n/),O=0,m=0,L=null,$=null,B=0;B<A.length;B++){var I=A[B];if(I.indexOf("#EXT-X-STREAM-INF:")===0)$=I;else if($&&I&&I[0]!=="#"){L||(L=I.trim());var j=/RESOLUTION=(\d+)x(\d+)/.exec($);if(j){var re=parseInt(j[1],10),z=parseInt(j[2],10);re>O&&(O=re,m=z)}$=null}}return{bestW:O,bestH:m,media:L}}function M(U){for(var A=0,O=/#EXTINF:([\d.]+)/g,m;m=O.exec(U);)A+=parseFloat(m[1]);return A}fetch(s,{credentials:"omit",cache:"no-store"}).then(function(U){if(!U.ok)throw new Error("master");return U.text()}).then(function(U){var A=N(U);if(!A.media){a({width:A.bestW||0,height:A.bestH||0,duration:NaN});return}var O=b(s,A.media);return fetch(O,{credentials:"omit",cache:"no-store"}).then(function(m){if(!m.ok)throw new Error("media");return m.text()}).then(function(m){a({width:A.bestW||0,height:A.bestH||0,duration:M(m)})})}).catch(function(){a({width:0,height:0,duration:NaN})})})}return function(){n.forEach(function(s){s()}),n=[]}}var Wr="https://cdn.jsdelivr.net/npm/hls.js@1.6.11",Nr="(min-width: 768px)";function Hn(r){if(!r.querySelector("[data-bunny-player-init]"))return;let n=null,t=null;if(window.Hls)n=Nt(r),t=In(r);else{let e=!1;return pt(Wr).catch(function(){}).then(function(){e||(n=Nt(r),t=In(r))}),function(){e=!0,t&&t(),n&&n()}}return function(){t&&t(),n&&n()}}function In(r){if(!r.querySelector("[data-mini-showreel-open]"))return function(){};var n=1,t="expo.inOut",e=999;let o="",i=!1,l,u,T,y,h,b,d="",s="",v="",a=(f,x=r)=>x.querySelector(f),p=f=>a(`[data-mini-showreel-lightbox="${f}"]`),g=f=>a(`[data-mini-showreel-player="${f}"]`),w=f=>f.closest("[data-mini-showreel-safearea]")||a("[data-mini-showreel-safearea]",f)||f,k=(f,x)=>{let Y=f.width,X=Y/x;return X>f.height&&(X=f.height,Y=X*x),{left:f.left+(f.width-Y)/2,top:f.top+(f.height-X)/2,width:Y,height:X}},N=f=>{let x=w(f).getBoundingClientRect(),Y=f.getBoundingClientRect(),X=Y.width>0&&Y.height>0?Y.width/Y.height:16/9;return k(x,X)},M=(f,x)=>gsap.set(f,{position:"fixed",left:x.left,top:x.top,width:x.width,height:x.height,margin:0,x:0,y:0});function U(f){o&&r.querySelectorAll(`[data-mini-showreel-lightbox="${o}"], [data-mini-showreel-player="${o}"]`).forEach(x=>x.setAttribute("data-mini-showreel-status",f))}function A(){s=(l==null?void 0:l.style.zIndex)||"",v=(u==null?void 0:u.style.zIndex)||"",l&&(l.style.zIndex=String(e)),u&&(u.style.zIndex=String(e))}function O(){l&&(l.style.zIndex=s),u&&(u.style.zIndex=v)}function m(f){let x=g(f);if(!x)return;let Y=x.querySelector("[data-bunny-player-init]"),X=x.querySelector("video");if(X){if(Y){let D=Y.querySelector('[data-player-control="play"], [data-player-control="playpause"]');D&&(X.paused||X.ended)&&D.click();return}try{X.play()}catch(D){}}}function L(f){let x=g(f);if(!x)return;let Y=x.querySelector("[data-bunny-player-init]"),X=x.querySelector("video");X&&(X.muted=!0,Y&&Y.setAttribute("data-player-muted","true"),(X.paused||X.ended)&&m(f))}function $(){O(),o="",i=!1,l=u=T=y=h=b=null,d="",s="",v="",pe.start()}function B(f){if(!f||i||(l=p(f),u=g(f),!l||!u)||(T=a("[data-mini-showreel-target]",l),!T))return;o=f,i=!0,pe.stop(),u.dataset.flipId=o,d=u.style.cssText||"",y=u.parentElement,h=u.nextSibling,A(),U("active"),m(o);let x=Flip.getState(u),Y=N(T);l.appendChild(u),M(u,Y),b=Flip.from(x,{duration:n,ease:t,absolute:!0,scale:!1})}function I(f){!i||!u||f&&f!==o||(L(o),U("not-active"),b&&b.kill(),b=Flip.fit(u,y,{duration:n,ease:t,scale:!1,onComplete:()=>{y.insertBefore(u,h),u.style.cssText=d,$()}}))}function j(){!i||!u||(b&&b.kill(),L(o),U("not-active"),y.insertBefore(u,h),u.style.cssText=d,$())}function re(){!i||!u||!T||M(u,N(T))}function z(f){let x=f.target.closest("[data-mini-showreel-open]");x&&(f.preventDefault(),B(x.getAttribute("data-mini-showreel-open")||""))}function R(f){let x=f.target.closest("[data-mini-showreel-close]");x&&(f.preventDefault(),I(x.getAttribute("data-mini-showreel-close")||""))}function P(f){f.key==="Escape"&&I("")}let c=gsap.matchMedia();return c.add(Nr,function(){return r.addEventListener("click",z),document.addEventListener("click",R),window.addEventListener("keydown",P),window.addEventListener("resize",re),function(){j(),r.removeEventListener("click",z),document.removeEventListener("click",R),window.removeEventListener("keydown",P),window.removeEventListener("resize",re)}}),function(){c.revert(),j()}}var ke=1920,Oe=1080,Xt="#E5E5E5",Yt="#000000",Un="http://www.w3.org/2000/svg";function _n(r){let n=r.querySelector("[data-house]");if(!n)return;let t=document.createElementNS(Un,"svg");t.setAttribute("viewBox",`0 0 ${ke} ${Oe}`),t.setAttribute("preserveAspectRatio","none"),t.setAttribute("aria-hidden","true"),t.style.cssText="display:block;width:100%;height:100%;";let e=(c,f)=>{let x=document.createElementNS(Un,c);return x.setAttribute("fill",f),t.appendChild(x),x},o=e("polygon",Xt),i=e("polygon",Yt),l=e("rect",Yt),u=e("rect",Xt),T=e("rect",Xt),y=e("rect",Yt);[l,u,T,y].forEach(c=>c.setAttribute("shape-rendering","crispEdges")),n.appendChild(t);let h=(c,f,x,Y,X)=>{c.setAttribute("x",f),c.setAttribute("y",x),c.setAttribute("width",Math.max(0,Y)),c.setAttribute("height",Math.max(0,X))},b={x:ke*(2/3),y:Oe*(1/3)},d=.1,s=.9,v={x:b.x,y:b.y},a={x:b.x,y:b.y},p={x:b.x,y:b.y},g=!1,w=()=>gsap.to(p,{x:gsap.utils.random(ke*.327,ke*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:w}),k=()=>gsap.to(p,{y:gsap.utils.random(Oe*.193,Oe*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:k});w(),k();function N(){let c=gsap.utils.clamp(ke*d,ke*s,v.x),f=ke-c,x=gsap.utils.clamp(Oe*d,Oe*s,v.y),Y=Oe-x;o.setAttribute("points",`0,${x} ${c},0 ${ke},${x} ${ke},${Oe} 0,${Oe}`),i.setAttribute("points",`${ke},${x} ${c},0 ${c},${x}`),h(l,0,x,c,Y);let X=c*.25,D=Y*(2/3);h(u,c/2-X/2,x+Y-D,X,D),h(T,c,x,f,Y);let q=f*.5,H=Y/3;h(y,c+f/2-q/2,x+Y/2-H/2,q,H)}let M=.1,U=.03;function A(){let f=1-Math.pow(1-(g?M:U),gsap.ticker.deltaRatio(60)),x=g?a:p;v.x+=(x.x-v.x)*f,v.y+=(x.y-v.y)*f,N()}let O=(c,f)=>{let x=n.getBoundingClientRect();!x.width||!x.height||(a.x=gsap.utils.clamp(0,ke,(c-x.left)/x.width*ke),a.y=gsap.utils.clamp(0,Oe,(f-x.top)/x.height*Oe),g=!0)},m=()=>{g=!1},L=(c,f)=>{let x=n.getBoundingClientRect();c>=x.left&&c<=x.right&&f>=x.top&&f<=x.bottom?O(c,f):m()},B=window.matchMedia("(hover: hover) and (pointer: fine)").matches?Ne(L):null,I=c=>{let f=c.touches[0];f&&O(f.clientX,f.clientY)},j={passive:!0};n.addEventListener("touchstart",I,j),n.addEventListener("touchmove",I,j),n.addEventListener("touchend",m,j),n.addEventListener("touchcancel",m,j);let re=!1,z=()=>{re||(re=!0,gsap.ticker.add(A))},R=()=>{re&&(re=!1,gsap.ticker.remove(A))},P=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:c=>c.isActive?z():R()});return N(),z(),function(){R(),P.kill(),gsap.killTweensOf(p),B&&B(),n.removeEventListener("touchstart",I,j),n.removeEventListener("touchmove",I,j),n.removeEventListener("touchend",m,j),n.removeEventListener("touchcancel",m,j),t.remove()}}var Xr="http://www.w3.org/2000/svg";var Yr=4.1343749999999995,$r="#AFAFAF",Kr="#000000",Zr=5e3,jr=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],Jr=0,On=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let t=20/2;return Math.hypot(r+.5-t,n+.5-t)<=t},Be=(r,n)=>{let t=document.createElementNS(Xr,r);return Object.keys(n).forEach(e=>t.setAttribute(e,n[e])),t};function Vn(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let t=[];return n.forEach(e=>{let o="pulse-dots-liquid-"+ ++Jr;e.setAttribute("data-pulse-dots-paused","");let i=Be("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});i.style.setProperty("--pd-step",`${31.5}px`);let l=Be("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});l.append(Be("feGaussianBlur",{in:"SourceGraphic",stdDeviation:Yr.toFixed(2)}),Be("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let u=Be("defs",{});u.appendChild(l);let T=Be("rect",{width:1e3,height:1e3,fill:$r}),y=Be("g",{filter:`url(#${o})`,fill:Kr});for(let b=0;b<20;b++)for(let d=0;d<20;d++){if(!On(d,b))continue;let s=jr.filter(w=>On(d+w.dx,b+w.dy)),v=s[Math.floor(Math.random()*s.length)],a=185+d*31.5+27.5625/2,p=185+b*31.5+27.5625/2,g=Be("g",{transform:`rotate(${v.deg} ${a} ${p})`});g.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*Zr)}ms`),g.append(Be("circle",{class:"pulse-dots__dot is--first",cx:a,cy:p,r:27.5625/2}),Be("circle",{class:"pulse-dots__dot is--last",cx:a,cy:p,r:27.5625/2})),y.appendChild(g)}i.append(u,T,y),e.appendChild(i);let h=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:b=>e.toggleAttribute("data-pulse-dots-paused",!b.isActive)});e.toggleAttribute("data-pulse-dots-paused",!h.isActive),t.push(()=>{h.kill(),e.removeAttribute("data-pulse-dots-paused"),i.remove()})}),()=>t.forEach(e=>e())}var At=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Bn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,qn=`#version 300 es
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
}`,Gn=[`#version 300 es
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
}`],Wn=`#version 300 es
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
}`,Nn=`#version 300 es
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
}fragColor = color;}`,Xn=`#version 300 es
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
}`,Yn=[`#version 300 es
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
fragColor = color;}`],$n=[`#version 300 es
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
}`],Kn=`#version 300 es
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
}`;var $t=60,eo=1.5,to=1,Zn=150,Kt=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function jn(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=document.createElement("canvas");t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(t);let e=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){t.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function l(D,q){let H=e.createShader(D);return e.shaderSource(H,q),e.compileShader(H),H}let u=[];function T(D,q=Bn){let H=e.createProgram(),te=l(e.VERTEX_SHADER,q),ne=l(e.FRAGMENT_SHADER,D);e.attachShader(H,te),e.attachShader(H,ne),e.bindAttribLocation(H,0,"aVertexPosition"),e.bindAttribLocation(H,1,"aTextureCoord"),e.linkProgram(H);let ie={p:H,v:te,f:ne,loc:{}};return u.push(ie),ie}function y(D){let{p:q,v:H,f:te}=D;e.getProgramParameter(q,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(q),e.getShaderInfoLog(H),e.getShaderInfoLog(te));let ne=e.getProgramParameter(q,e.ACTIVE_UNIFORMS);for(let ie=0;ie<ne;ie++){let K=e.getActiveUniform(q,ie);D.loc[K.name]=e.getUniformLocation(q,K.name)}e.deleteShader(H),e.deleteShader(te)}let h={bg:T(qn,At),shapes:Gn.map(D=>T(D,Wn)),trailSim:T(Xn,At),trail:T(Nn),blur:Yn.map(D=>T(D)),bloom:$n.map(D=>T(D)),gmap:T(Kn,At)},b=e.createVertexArray();e.bindVertexArray(b);let d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let v=[];function a(D,q,H=!1){let te=e.createTexture();e.bindTexture(e.TEXTURE_2D,te),H&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,D,q,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,D,q,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let ne=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,ne),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let ie={tex:te,fb:ne,w:D,h:q};return v.push(ie),ie}function p(){v.forEach(D=>{e.deleteTexture(D.tex),e.deleteFramebuffer(D.fb)}),v.length=0}function g(D,q,H,te){e.useProgram(D.p);let ne=q?q.w:t.width,ie=q?q.h:t.height;e.bindFramebuffer(e.FRAMEBUFFER,q?q.fb:null),e.viewport(0,0,ne,ie);let K=D.loc;K.uMVMatrix&&e.uniformMatrix4fv(K.uMVMatrix,!1,Kt),K.uPMatrix&&e.uniformMatrix4fv(K.uPMatrix,!1,Kt),K.uTextureMatrix&&e.uniformMatrix4fv(K.uTextureMatrix,!1,Kt),K.uResolution&&e.uniform2f(K.uResolution,ne,ie),K.uArtboardResolution&&e.uniform2f(K.uArtboardResolution,1920,1920),K.uAspectRatio&&e.uniform1f(K.uAspectRatio,1),K.uMousePos&&e.uniform2f(K.uMousePos,w.x,w.y),K.uIsMask&&e.uniform1i(K.uIsMask,0),K.uParentTrackMouse&&e.uniform1f(K.uParentTrackMouse,0);let Ee=0;Object.keys(H).forEach(he=>{K[he]&&(e.activeTexture(e.TEXTURE0+Ee),e.bindTexture(e.TEXTURE_2D,H[he].tex),e.uniform1i(K[he],Ee),Ee++)}),Object.keys(te||{}).forEach(he=>{if(!K[he])return;let ye=te[he];Array.isArray(ye)?e.uniform2f(K[he],ye[0],ye[1]):e.uniform1f(K[he],ye)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let w={x:.5,y:.5},k={x:.5,y:.5},N=0,M=null,U=0;function A(){p();let D=Math.min(eo,window.devicePixelRatio||1),q=Math.max(1,Math.round(n.clientWidth*D)),H=Math.max(1,Math.round(n.clientHeight*D));t.width=q,t.height=H;let te=K=>[Math.max(1,Math.round(q*K)),Math.max(1,Math.round(H*K))];M={a:a(q,H),b:a(q,H),pp:[a(...te(.5),!0),a(...te(.5),!0)],trail:a(q,H),blur1:a(...te(1)),blur2:a(...te(1)),blur3:a(...te(1)),blur4:a(...te(1)),bth:a(...te(1)),bd1:a(...te(1)),bd2:a(...te(1)),bs1:a(...te(1)),bs2:a(...te(1)),bloom:a(q,H)},g(h.bg,M.a,{});let ne=M.a,ie=M.b;h.shapes.forEach(K=>{g(K,ie,{uBgTexture:ne});let Ee=ne;ne=ie,ie=Ee}),M.base=ne,U=0}function O(){if(!M)return;let D=M.pp[U],q=M.pp[1-U];g(h.trailSim,q,{uPingPongTexture:D},{uTime:N,uPreviousMousePos:[k.x,k.y]}),U=1-U,g(h.trail,M.trail,{uTexture:M.base,uPingPongTexture:q}),g(h.blur[0],M.blur1,{uTexture:M.trail}),g(h.blur[1],M.blur2,{uTexture:M.blur1}),g(h.blur[2],M.blur3,{uTexture:M.blur2}),g(h.blur[3],M.blur4,{uTexture:M.blur3});let H=M.blur4;g(h.bloom[0],M.bth,{uTexture:H}),g(h.bloom[1],M.bd1,{uTexture:M.bth}),g(h.bloom[2],M.bd2,{uTexture:M.bd1,uBgTexture:H}),g(h.bloom[3],M.bs1,{uTexture:M.bd2}),g(h.bloom[4],M.bs2,{uTexture:M.bs1,uBgTexture:H}),g(h.bloom[5],M.bloom,{uTexture:M.bs2,uBgTexture:H}),g(h.gmap,null,{uTexture:M.bloom},{uTime:0}),k.x=w.x,k.y=w.y}let m=Zn,$=Ne((D,q)=>{let H=t.getBoundingClientRect();!H.width||!H.height||(w.x=(D-H.left)/H.width,w.y=1-(q-H.top)/H.height,m=0,z())}),B=null,I=0,j=!1;function re(D){if(!j||m>=Zn){B=null;return}if(B=requestAnimationFrame(re),D-I<1e3/$t-1)return;let q=I?Math.min(D-I,100):1e3/$t;I=D,N+=to*(q/(1e3/$t)),O(),m++}function z(){f&&j&&!B&&(k.x=w.x,k.y=w.y,I=0,B=requestAnimationFrame(re))}let R=new IntersectionObserver(([D])=>{j=D.isIntersecting,j?z():B&&(cancelAnimationFrame(B),B=null)});R.observe(n);let P=null,c=new ResizeObserver(()=>{clearTimeout(P),P=setTimeout(()=>{f&&(A(),O())},60)});c.observe(n);let f=!1,x=null;function Y(){x=null,u.forEach(y),f=!0,A(),O()}function X(){u.every(D=>e.getProgramParameter(D.p,i.COMPLETION_STATUS_KHR))?Y():x=requestAnimationFrame(X)}return i?x=requestAnimationFrame(X):Y(),function(){x&&cancelAnimationFrame(x),B&&cancelAnimationFrame(B),B=null,clearTimeout(P),R.disconnect(),c.disconnect(),$(),p(),u.forEach(H=>e.deleteProgram(H.p)),e.deleteBuffer(d),e.deleteBuffer(s),e.deleteVertexArray(b);let q=e.getExtension("WEBGL_lose_context");q&&q.loseContext(),t.remove()}}var no="#BBC0C8",ro="#FFFFFF";var Zt='"Suisseintl Book", Arial, sans-serif';var Jn=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],oo=3,ao=1.325,ht=5,io=.4,Qn=20,so=2;function er(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let t=[],e=gsap.parseEase("power1.inOut"),o=i=>{let l=(i%ht+ht)%ht/ht;return l<.4?1-e(l/.4):l<.6?0:e((l-.6)/.4)};return n.forEach(i=>{let l=(i.getAttribute("data-text")||"").trim();if(!l)return;let u=Array.from(Array(oo).fill(l).join(" ").toUpperCase()),T=window.matchMedia("(prefers-reduced-motion: reduce)").matches,y=document.createElement("canvas");y.setAttribute("aria-hidden","true"),Object.assign(y.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(y);let h=y.getContext("2d"),b=[],d=0,s=new Map,v=2;function a(){h.font=`24px ${Zt}`,b=u.map(I=>h.measureText(I).width),d=(3363-b.reduce((I,j)=>I+j,0))/(u.length-1)}let p=null;function g(){s=new Map,h.font=`24px ${Zt}`;let B=24,I=24*.35,j=[...new Set(u)].filter(P=>P!==" ").map(P=>({ch:P,w:h.measureText(P).width})),re=Math.ceil((B+I+v*2)*w),z=0;j.forEach(P=>{P.sx=z,P.sw=Math.ceil((P.w+v*2)*w),z+=P.sw+2}),p=document.createElement("canvas"),p.width=Math.max(1,z),p.height=Math.max(1,re);let R=p.getContext("2d");R.font=`${24*w}px ${Zt}`,R.fillStyle=ro,R.textBaseline="alphabetic",j.forEach(P=>{R.fillText(P.ch,P.sx+v*w,(v+B)*w),s.set(P.ch,{sx:P.sx,sw:P.sw,x:-P.w/2-v,y:-B-v,w:P.sw/w,h:re/w})})}let w=1;function k(){let B=Math.min(so,window.devicePixelRatio||1),I=i.clientWidth;y.width=Math.max(1,Math.round(I*B)),y.height=Math.max(1,Math.round(i.clientHeight*B)),w=y.width/1920}let N=0;function M(){h.setTransform(1,0,0,1,0,0),h.fillStyle=no,h.fillRect(0,0,y.width,y.height);let B=T?0:e(N%Qn/Qn)*Math.PI*2;Jn.forEach((I,j)=>{let re=Jn.length-1-j,z=T?0:o(N-ht+re*io),R=d+z*ao*24,P=2*Math.PI*I.r,c=I.start*Math.PI/180+B,f=0;for(let x=0;x<u.length;x++){let Y=b[x];if(f+Y>P)break;let X=s.get(u[x]);if(X){let D=c+(f+Y/2)/I.r,q=Math.cos(D),H=Math.sin(D);h.setTransform(-H*w,q*w,-q*w,-H*w,(960+I.r*q)*w,(960+I.r*H)*w),h.drawImage(p,X.sx,0,X.sw,p.height,X.x,X.y,X.w,X.h)}f+=Y+R}})}let U=(B,I)=>{N+=I/1e3,M()},A=!1,O=()=>{!A&&!T&&(A=!0,gsap.ticker.add(U))},m=()=>{A&&(A=!1,gsap.ticker.remove(U))},L=new ResizeObserver(()=>{k(),g(),M()});L.observe(i),k(),a(),g(),M(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{a(),g(),M()});let $=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:B=>B.isActive?O():m()});$.isActive&&O(),t.push(()=>{m(),$.kill(),L.disconnect(),y.remove()})}),()=>t.forEach(i=>i())}var Je={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},tr=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},lo=r=>{let n=Math.floor(r),t=r-n,e=t*t*(3-2*t);return tr(n)*(1-e)+tr(n+1)*e};function nr(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px)").matches)return;let t=n.getAttribute("data-text");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=n.parentElement,o=[],i=null,l=0,u=18,T=0,y=0,h=0,b=-1e5,d=-1e5,s=!1,v=!1;function a(){i&&i.revert(),n.textContent="";let m=getComputedStyle(n);l=parseFloat(m.paddingTop),u=parseFloat(m.lineHeight),T=n.offsetHeight;let L=Math.max(1,Math.floor((T-l-parseFloat(m.paddingBottom))/u)),$=document.createDocumentFragment();for(let B=0;B<L;B++){let I=document.createElement("div");I.className="type-field__row",I.textContent=t,$.appendChild(I)}n.appendChild($),n.setAttribute("aria-hidden","true"),i=SplitText.create(n.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...n.children].map((B,I)=>({chars:B.querySelectorAll(".type-field__char"),cur:o[I]?o[I].cur:0,drawn:0}))}})}function p(m){let L=Math.max(0,Math.min(m.chars.length,Math.round(m.cur)));if(L===m.drawn)return;let $=Math.min(L,m.drawn),B=Math.max(L,m.drawn);for(let I=$;I<B;I++)m.chars[I].style.visibility=I<L?"visible":"hidden";m.drawn=L}function g(m,L){if(!o.length)return;let $=Math.min(L,50)/16.667,B=P=>1-Math.pow(1-P,$),I=pe.scroll,j=Math.min(Math.max(y-I,0),h-I-T);d+=(b-j-l-d)*B(Je.followEase);let re=Math.floor(d/u),z=I*.004,R=s&&b>=y-I&&b<=h-I;for(let P=0;P<o.length;P++){let c=o[P],f=c.chars.length,x=Math.abs(P-re),Y=0;if(R){if(x===0)Y=f;else if(x<=Je.radius){let X=1-x/(Je.radius+1);Y=1+Math.min(Je.maxSide,X*(1-Je.ragged/2+Je.ragged*lo(P*1.3+z)))*(f-1)}}c.cur+=(Y-c.cur)*B(Je.ease),p(c)}}function w(){v||(gsap.ticker.add(g),v=!0)}function k(){v&&(gsap.ticker.remove(g),v=!1)}let N=Ne((m,L)=>{d<-1e4&&(d=L),b=L,s=!0}),M=()=>{s=!1};document.documentElement.addEventListener("mouseleave",M),a();let U=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(m){y=m.start+window.innerHeight,h=m.end},onToggle(m){m.isActive?w():k()}});U.isActive&&w();let A,O=()=>{clearTimeout(A),A=setTimeout(()=>{Math.floor((n.offsetHeight-l-parseFloat(getComputedStyle(n).paddingBottom))/u)!==o.length&&(a(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",O),function(){k(),clearTimeout(A),N(),document.documentElement.removeEventListener("mouseleave",M),window.removeEventListener("resize",O),U.kill(),i&&i.revert(),n.textContent="",n.removeAttribute("aria-hidden")}}var rr={duration:.5,ease:"power3"};function or(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];if(n.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",rr),l=gsap.quickTo(o,"y",rr),u=0,T=0,y=!1,h=new ResizeObserver(()=>{u=o.offsetWidth,T=o.offsetHeight});h.observe(o),u=o.offsetWidth,T=o.offsetHeight;let d=Ne((v,a)=>{let p=e.getBoundingClientRect();if(!(v>=p.left&&v<=p.right&&a>=p.top&&a<=p.bottom)){y&&(y=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let w=gsap.utils.clamp(0,Math.max(0,p.width-u),v-p.left-u/2),k=gsap.utils.clamp(0,Math.max(0,p.height-T),a-p.top-T/2);if(!y){y=!0,i(w,w),l(k,k),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(w),l(k)}),s=()=>{y&&(y=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",s),t.push(()=>{d(),document.documentElement.removeEventListener("mouseleave",s),h.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!t.length)return()=>t.forEach(e=>e())}var co=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],uo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],vo="#FFFFFF";var ar="power3.out";function ir(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];return n.forEach(e=>{let o=[],i=[],l=[];function u(){if(i.length&&i[0].isConnected)return;let b=e.querySelectorAll(":scope > div > div");o=(b.length?[...b]:[e]).map(s=>SplitText.create(s,{type:"chars"})),i=o.flatMap(s=>s.chars),l=b.length?[...e.children].map(s=>({el:s,overflow:s.style.overflow})):[],i.forEach(s=>{s.dataset.orig=s.textContent})}function T(b){b.textContent=b.dataset.orig,b.style.border=""}let y=()=>{u(),l.forEach(d=>{d.el.style.overflow="visible"});let b=(i.length-1)/2;i.forEach((d,s)=>{gsap.to(d,{color:vo,ease:ar,duration:.3,delay:Math.abs(s-b)*.03,overwrite:"auto",onStart:()=>{let v=gsap.utils.random(["0","1"]),a=gsap.utils.random(["0","1","2"]);v==1&&(d.textContent=gsap.utils.random(uo)),a==1&&(d.style.border=`1px solid ${gsap.utils.random(co)}`)}})})},h=()=>{if(!i.length)return;let b=getComputedStyle(e).color,d=(i.length-1)/2;l.forEach(s=>{s.el.style.overflow=s.overflow}),i.forEach((s,v)=>{gsap.to(s,{color:b,ease:ar,duration:.3,delay:Math.abs(v-d)*.03,overwrite:"auto",onStart:()=>T(s)})})};e.addEventListener("mouseenter",y),e.addEventListener("mouseleave",h),t.push(()=>{e.removeEventListener("mouseenter",y),e.removeEventListener("mouseleave",h),gsap.killTweensOf(i),o.forEach(b=>b.revert()),o=[],i=[],l=[]})}),()=>t.forEach(e=>e())}function jt(r,n){let t=null;ue(gn(r)),ue(_n(r)),ue(ir(r)),ue(Dn(r)),ue(An(r)),ue(xn(r)),ue(Hn(r));let e=document.querySelector("[data-load-wrap]");return e&&(t=n&&!sessionStorage.getItem("visited")?bn(r):null,t?ue(function(){t.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ue(En(r)),ue(wn(r)),ue(yt(r)),bt(r),ue(Sn(r)),t}function Ct(r){if(ue(kn(r)),ue(Rn(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>Tn(r)),ue(()=>n.revert())}ue(rt(r.querySelector("[data-type-field]"),()=>nr(r))),ue(or(r)),ue(rt(r.querySelector("[data-pulse-dots]"),()=>Vn(r))),ue(jn(r)),ue(er(r)),ScrollTrigger.sort()}var fo={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Mt(r){var n=[];return r.querySelectorAll("[data-split]").forEach(function(t){var e=t.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(t,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,onSplit:function(i){gsap.set(t,{autoAlpha:1});var l=fo[e],u={yPercent:110,duration:l.duration,stagger:l.stagger,ease:"expo.out"};return t._splitInVP===void 0&&(t._splitInVP=ScrollTrigger.isInViewport(t)),t._splitInVP?u.delay=.5:u.scrollTrigger={trigger:t,start:"clamp(top 75%)",once:!0},gsap.from(i[e],u)}}))}),function(){n.forEach(function(t){t.revert()})}}var dr=wr(sr());var lr=window.matchMedia("(prefers-reduced-motion: reduce)"),en=.9;function cr(r){let n=document.querySelector("[data-transition-wrap]"),t=n&&n.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});return lr.matches||!t?e.set(r,{autoAlpha:0}):(e.set(n,{zIndex:2}),e.fromTo(t,{autoAlpha:0},{autoAlpha:xt,duration:en,ease:Ve},0),e.fromTo(r,{y:"0vh"},{y:"-25vh",duration:en,ease:Ve},0),e.set(t,{autoAlpha:0}),e)}function tn(r,n,t="100vh"){let e=gsap.timeline();return lr.matches?e.set(r,{autoAlpha:1}):(e.set(r,{zIndex:3},0),e.fromTo(r,{y:t},{y:"0vh",duration:en,ease:Ve},0)),e.add("pageReady"),e.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function nn(r,n,t){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");return e&&gsap.set(e,{zIndex:2}),gsap.set(r,{position:"relative"}),tn(r,n,t).then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Qe=null,rn=!1;function on(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),pe.scrollTo(0,{immediate:!0,force:!0}),pe.resize()}var ur={sync:!0,beforeLeave(){rn=_t({keepCurtain:!0}),pe.stop(),Qe||(Qe=Ut())},beforeEnter(r){Qe||(Qe=Ut()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),dn(),jt(r.next.container,!1)},leave(r){return cr(r.current.container,r.next.container)},enter(r){return rn&&(ln(),rn=!1),ue(Mt(r.next.container)),tn(r.next.container,on)},afterLeave(){Qe&&(Qe(),Qe=null)},afterEnter(r){vn(r),Ct(r.next.container),pe.start(),ScrollTrigger.refresh()}};document.addEventListener("DOMContentLoaded",function(){barba.use(dr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...ur,once(r){let n=document.querySelector("[data-menu-status]");cn(),un(),n&&(bt(n),yt(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let t=r.next.container,e=jt(t,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ue(Mt(t)),nn(t,function(i){on(i),Ct(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),pe.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(pe.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ue(Mt(t)),nn(t,function(o){on(o),Ct(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),pe.start()})})})}))}},{name:"self",...ur}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
//# sourceMappingURL=app.js.map
