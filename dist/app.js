(()=>{var hr=Object.create;var rn=Object.defineProperty;var gr=Object.getOwnPropertyDescriptor;var xr=Object.getOwnPropertyNames;var br=Object.getPrototypeOf,yr=Object.prototype.hasOwnProperty;var Pr=(r,n)=>()=>(n||r((n={exports:{}}).exports,n),n.exports);var Er=(r,n,t,e)=>{if(n&&typeof n=="object"||typeof n=="function")for(let o of xr(n))!yr.call(r,o)&&o!==t&&rn(r,o,{get:()=>n[o],enumerable:!(e=gr(n,o))||e.enumerable});return r};var wr=(r,n,t)=>(t=r!=null?hr(br(r)):{},Er(n||!r||!r.__esModule?rn(t,"default",{value:r,enumerable:!0}):t,r));var ar=Pr((Zt,jt)=>{(function(r,n){typeof Zt=="object"&&typeof jt!="undefined"?jt.exports=n():typeof define=="function"&&define.amd?define(n):(r||self).barbaPrefetch=n()})(Zt,function(){var r=window.requestIdleCallback||function(n){var t=Date.now();return setTimeout(function(){n({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-t))}})},1)};return new((function(){function n(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var t=n.prototype;return t.install=function(e,o){var s=o===void 0?{}:o,l=s.root,u=l===void 0?document.body:l,S=s.timeout,P=S===void 0?2e3:S,g=s.limit,y=g===void 0?0:g;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=u,this.timeout=P,this.limit=y},t.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(s){if(s.isIntersecting){var l=s.target,u=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(l));e.toPrefetch.has(u)&&(e.observer.unobserve(l),e.barba.cache.has(u)?e.barba.cache.update(u,{action:"prefetch"}):e.barba.cache.set(u,e.barba.request(u,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(S){e.logger.error(S)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},t.observe=function(){var e=this;r(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(s){var l=s,u=e.barba.dom.getHref(l);e.barba.cache.has(u)||e.barba.prevent.checkHref(u)||e.barba.prevent.checkLink(l,{},u)||(e.observer.observe(s),e.toPrefetch.add(u))})},{timeout:this.timeout})},n})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var pe=new Lenis({lerp:.08,wheelMultiplier:1});pe.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{pe.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var kt=[];function le(r){typeof r=="function"&&kt.push(r)}function It(){let r=kt,n=ScrollTrigger.getAll();return kt=[],function(){r.forEach(function(e){try{e()}catch(o){console.error(o)}}),n.forEach(function(e){e.kill()}),window._flipProgress=0}}var Sr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Sr);var Ve="parallax",xt=.8;var Tr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",on="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Ze=null,Ht=function(){return!1};function an(){Ze&&gsap.timeline().to(Ze,{clipPath:on,duration:.9,ease:Ve,overwrite:!0},0).fromTo(Ze,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Ve},0).set(Ze,{clearProps:"filter"})}function sn(){let r=document.querySelector("[data-menu-button]"),n=document.querySelector("[data-menu-status]");if(!r||!n)return;Ze=n.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),n.setAttribute("id","mobile-navigation"),n.setAttribute("role","navigation"),n.setAttribute("aria-label","Main navigation");function t(o){n.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(pe.stop(),document.body.style.overflow="hidden"):(pe.start(),document.body.style.overflow="")}function e(o){Ze&&gsap.to(Ze,{clipPath:o?Tr:on,duration:.9,ease:Ve,overwrite:!0})}r.addEventListener("click",function(){let o=n.dataset.menuStatus!=="open";t(o),e(o)}),Ht=function(o){return n.dataset.menuStatus!=="open"?!1:(t(!1),o&&o.keepCurtain||e(!1),!0)}}function ln(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var n=r.target.closest&&r.target.closest(".heading-link");n&&(n.style.animation="none",n.offsetHeight,n.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function cn(){let r=function(t){return t.replace(/\/$/,"")||"/"},n=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(t){let e=new URL(t.href,location.href),o=e.origin===location.origin&&r(e.pathname)===n&&!e.hash;t.classList.toggle("w--current",o),o?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")})}function un(r){let t=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(t&&document.documentElement.setAttribute("data-wf-page",t),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(r){let n=r.querySelectorAll(".copy-email-button");if(!n.length)return;let t=o=>{let s=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!s)return;let l=()=>{window.location.href="mailto:"+s};if(!navigator.clipboard||!navigator.clipboard.writeText){l();return}navigator.clipboard.writeText(s).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},l)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),t(o.currentTarget))};n.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function yt(r){let n=r.querySelector("[data-clock]");if(!n)return;function t(){let o=new Date,s=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),u=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();n.textContent=s+" "+u}t();let e=setInterval(t,1e3);return function(){clearInterval(e)}}function nt(r,n,t="100% 0px"){if(!r)return;let e=!1,o=null,s=new IntersectionObserver(l=>{e||!l.some(u=>u.isIntersecting)||(e=!0,s.disconnect(),o=n())},{rootMargin:t});return s.observe(r),()=>{s.disconnect(),typeof o=="function"&&o()}}var Je={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{Je.x=r.clientX,Je.y=r.clientY,Je.known=!0},{passive:!0});function Pt(){return Je}function Ne(r){let n=e=>r(e.clientX,e.clientY),t=()=>{Je.known&&r(Je.x,Je.y)};return window.addEventListener("pointermove",n,{passive:!0}),window.addEventListener("scroll",t,{passive:!0}),function(){window.removeEventListener("pointermove",n),window.removeEventListener("scroll",t)}}var rt=new Map;function Ar(r,n){var t=512,e=document.createElement("canvas");e.width=e.height=t;var o=e.getContext("2d"),s=new DOMParser().parseFromString(r,"image/svg+xml"),l=s.querySelector("svg");if(!l)return new Float32Array(0);var u=parseFloat(l.getAttribute("width")||512),S=parseFloat(l.getAttribute("height")||512),P=l.getAttribute("viewBox");if(P){var g=P.split(/[\s,]+/);u=+g[2],S=+g[3]}var y=Math.min(t/u,t/S)*.9,d=(t-u*y)/2,i=(t-S*y)/2;o.save(),o.translate(d,i),o.scale(y,y),o.fillStyle="white",s.querySelectorAll("path,rect,circle").forEach(function(h){if(h.tagName==="path"){var L=h.getAttribute("d");L&&o.fill(new Path2D(L))}else h.tagName==="rect"?o.fillRect(+h.getAttribute("x")||0,+h.getAttribute("y")||0,+h.getAttribute("width")||0,+h.getAttribute("height")||0):h.tagName==="circle"&&(o.beginPath(),o.arc(+h.getAttribute("cx")||0,+h.getAttribute("cy")||0,+h.getAttribute("r")||0,0,Math.PI*2),o.fill())}),o.restore();for(var v=o.getImageData(0,0,t,t).data,a=new Uint32Array(t*t),p=0,x=0;x<t*t;x++)v[x*4+3]>30&&(a[p++]=x);if(!p)return new Float32Array(0);for(var w=new Float32Array(n*4),z=0;z<n;z++){var N=a[Math.floor(Math.random()*p)],C=N%t,U=(N-C)/t,A=v[N*4+3]/255,_=z*4;w[_]=(C-t/2)*1.2+(Math.random()-.5)*1.65,w[_+1]=-(U-t/2)*1.2+(Math.random()-.5)*1.65,w[_+2]=(Math.random()-.5)*37*A,w[_+3]=A}return w}function at(r,n){var t=n+"|"+r;if(!rt.has(t)){var e;try{e=Ar(r,n)}catch(o){console.error(o),e=new Float32Array(0)}if(!e.length)return Promise.resolve(e);rt.size>=4&&rt.delete(rt.keys().next().value),rt.set(t,Promise.resolve(e))}return rt.get(t)}var wt={};function it(r,n,t){for(var e=wt[r]||(wt[r]=[]),o=null;e.length&&!o;){var s=e.pop();s.renderer.getContext().isContextLost()?dn(s):o=s}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var l=o.renderer;return l.setPixelRatio(Math.min(devicePixelRatio,2)),l.setSize(n,t,!1),l.setClearColor(0,1),l.toneMapping=THREE.ACESFilmicToneMapping,l.toneMappingExposure=1.4,l.domElement.style.width="100%",l.domElement.style.height="100%",o}function st(r,n){var t=n.renderer;t.domElement.parentNode&&t.domElement.parentNode.removeChild(t.domElement),t.renderLists.dispose();var e=wt[r]||(wt[r]=[]);if(e.length>=1){dn(n);return}t.setSize(1,1,!1),e.push(n)}function dn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Cr=.03,Mr=.95,Rr=.005,ot=Math.PI*2,Fr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Lr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Dr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),kr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Ir=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(r,n){var t=new THREE.DataTexture(r,n,n,THREE.RGBAFormat,THREE.FloatType);return t.minFilter=t.magFilter=THREE.NearestFilter,t.needsUpdate=!0,t}function lt(r,n){if(r.sim!==void 0)return r.sim;var t=r.renderer;if(!t.capabilities.isWebGL2||!t.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;for(var e=Math.ceil(Math.sqrt(n)),o=e*e,s=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},l=[s(),s()],u=[s(),s()],S=0,P=new Float32Array(o*4),g=new Float32Array(o*4),y=new Float32Array(n*2),d=0;d<o;d++){var i=d*1.37,v=d*4;P[v]=i%ot,P[v+1]=i*.7%ot,P[v+2]=i*2.3%ot,P[v+3]=i*1.5%ot,g[v]=i*1.1%ot,g[v+1]=(d*2654435761&65535)/65535,g[v+2]=(d*48271&65535)/65535,g[v+3]=(d*16807&65535)/65535,d<n&&(y[d*2]=(d%e+.5)/e,y[d*2+1]=(Math.floor(d/e)+.5)/e)}var a=Et(P,e),p=Et(g,e),x=new Float32Array(o*4),w=Et(x,e),z=new Float32Array(o*4),N=Et(z,e),C=new THREE.Scene,U=new THREE.Camera,A=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);A.frustumCulled=!1,C.add(A);var _=function(I,R){return new THREE.ShaderMaterial({vertexShader:Fr,fragmentShader:I,uniforms:R,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},h=_(zr,{tPos:{value:null},tVel:{value:null},tTgt:{value:w},tP1:{value:a},tP2:{value:p},time:{value:0},gravity:{value:Cr},wind:{value:Rr},friction:{value:Mr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),L=_(Lr,{tPos:{value:null},tVel:{value:null}}),$=_(Dr,{tSrc:{value:null}}),V=new THREE.ShaderMaterial({vertexShader:kr,fragmentShader:Ir,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:w},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function D(I,R){A.material=I,t.setRenderTarget(R),t.render(C,U)}function j(){V.uniforms.tPos.value=l[S].texture,V.uniforms.tVel.value=u[S].texture}var oe={material:V,refAttribute:function(){return new THREE.BufferAttribute(y,2)},setPoints:function(I,R){z.fill(0),x.fill(0);for(var E=0;E<R;E++){var c=E*4;z[c]=I[c],z[c+1]=I[c+1]+40,z[c+2]=I[c+2],x[c]=I[c],x[c+1]=I[c+1],x[c+2]=I[c+2],x[c+3]=E*.01%ot}N.needsUpdate=!0,w.needsUpdate=!0;var f=t.getRenderTarget();S=0,$.uniforms.tSrc.value=N,D($,l[0]),t.setRenderTarget(u[0]),t.clear(!0,!1,!1),t.setRenderTarget(f),j()},step:function(I,R){var E=t.getRenderTarget(),c=h.uniforms;c.time.value=I,R?(c.mouseOn.value=1,c.radius.value=R.radius,c.mousePos.value.copy(R.pos),c.mouseVel.value.set(R.vel.x,R.vel.y),c.mouseVelLen.value=R.vel.length()):c.mouseOn.value=0;var f=1-S;c.tPos.value=l[S].texture,c.tVel.value=u[S].texture,D(h,u[f]),L.uniforms.tPos.value=l[S].texture,L.uniforms.tVel.value=u[f].texture,D(L,l[f]),S=f,t.setRenderTarget(E),V.uniforms.uTime.value=I,j()},dispose:function(){l.concat(u).forEach(function(I){I.dispose()}),[a,p,w,N].forEach(function(I){I.dispose()}),[h,L,$,V].forEach(function(I){I.dispose()}),A.geometry.dispose()}};return r.sim=oe,oe}var Ut={};function ft(r){return Ut[r]||(Ut[r]=new Promise(function(n,t){let e=document.createElement("script");e.src=r,e.onload=n,e.onerror=t,document.head.appendChild(e)})),Ut[r]}function vn(r){var n=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,t=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),s=o.renderer,l=null;r.appendChild(s.domElement),t.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),t.add(u);var S=new THREE.PointLight(13931578,2.4,1200);S.position.set(-300,-100,300),t.add(S);var P=new THREE.PointLight(5913114,1.2,900);P.position.set(0,200,-300),t.add(P);var g=new THREE.PointLight(16750916,1.3,600);g.position.set(0,-250,200),t.add(g);var y=0,d=0,i=0,v=0,a=!1,p=0,x=0,w=Math.PI*2/6,z=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,C=120,U=new THREE.Vector3(9999,9999,0),A=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3,h=!1,L=0,$=0,V=8e4,D=.03,j=.95,oe=.005,I=12e4,R=null,E,c,f,b,X,W,F=0,q=!1,k=0,ne=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function re(){var O=new THREE.BufferGeometry;E=new Float32Array(I*3),c=new Float32Array(I*3),f=new Float32Array(I*3),b=new Float32Array(I*3),X=new Float32Array(I),W=new Float32Array(I),O.setAttribute("position",new THREE.BufferAttribute(E,3)),O.setAttribute("color",new THREE.BufferAttribute(b,3)),O.setAttribute("size",new THREE.BufferAttribute(X,1)),O.setAttribute("alpha",new THREE.BufferAttribute(W,1)),O.setAttribute("velocity",new THREE.BufferAttribute(c,3));var Y=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,m=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;l=lt(o,I),l&&O.setAttribute("ref",l.refAttribute());var K=l?l.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:Y,fragmentShader:m,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));R=new THREE.Points(O,K),l&&(R.frustumCulled=!1),t.add(R)}function se(O,Y){return at(O,Y)}function Z(O){F=O.length/4;for(var Y=0;Y<F;Y++){var m=Y*3,K=Y*4,ie=O[K],Ce=O[K+1],Me=O[K+2],Re=O[K+3];E[m]=ie,E[m+1]=Ce+40,E[m+2]=Me,c[m]=c[m+1]=c[m+2]=0,f[m]=ie,f[m+1]=Ce,f[m+2]=Me;var M=ne[Math.floor(Math.random()*ne.length)],B=.7+Math.random()*.4;b[m]=M.r*B,b[m+1]=M.g*B,b[m+2]=M.b*B,X[Y]=1.8+Math.random()*3.8,W[Y]=.3+(Re||.7)*.75}l&&l.setPoints(O,F),R.geometry.setDrawRange(0,F),["position","color","size","alpha"].forEach(function(T){R.geometry.attributes[T].needsUpdate=!0}),q=!0}function Pe(O){return se(O,Math.min(I,V)).then(function(Y){Y.length&&R&&Z(Y)})}function he(O){if(!(!q||!F)){if(k+=O,l){l.step(k,h?{pos:U,vel:_,radius:C}:null);return}for(var Y=0;Y<F;Y++){var m=Y*3,K=Y*1.37;if(c[m]+=Math.sin(k*.4+K)*.008+Math.sin(k*1.1+K*2.3)*.003,c[m+1]+=Math.cos(k*.35+K*.7)*.008+Math.sin(k*.9+K*1.5)*.004,c[m+2]+=Math.sin(k*.25+K*1.1)*.004,c[m+1]-=D*.06,c[m]+=Math.sin(k*.25+E[m+1]*.008)*oe*.6,c[m+2]+=Math.cos(k*.3+E[m]*.008)*oe*.3,h){var ie=E[m]-U.x,Ce=E[m+1]-U.y,Me=E[m+2]-U.z,Re=ie*ie+Ce*Ce+Me*Me,M=C*C;if(Re<M&&Re>.25){var B=Math.sqrt(Re),T=B/C,ee=(Y*2654435761&65535)/65535,ve=.6+ee*.8,fe=Math.pow(1-T,1.5+ee),ke=1+Math.min(_.length()*.12,1),we=fe*ve*1.2*ke,Fe=1/B;c[m]+=ie*Fe*we,c[m+1]+=Ce*Fe*we,c[m+2]+=Me*Fe*we*.2;var ye=.02+ee*.06;c[m]+=_.x*fe*ye,c[m+1]+=_.y*fe*ye;var We=fe*.15;c[m]+=(ee-.5)*We,c[m+1]+=((Y*48271&65535)/65535-.5)*We}}var Oe=f[m],Rt=f[m+1]+40,tt=f[m+2],ct=Oe-E[m],Ye=Rt-E[m+1],$e=tt-E[m+2],ht=Math.sqrt(ct*ct+Ye*Ye+$e*$e),gt=(Y*48271&65535)/65535,Ft=.003+gt*.003,zt=1+Math.min(ht*.002,.5),ut=Ft*zt;c[m]+=ct*ut,c[m+1]+=Ye*ut,c[m+2]+=$e*ut;var dt=(Y*16807&65535)/65535,Ke=j*(.92+dt*.06);c[m]*=Ke,c[m+1]*=Ke,c[m+2]*=Ke,E[m]+=c[m],E[m+1]+=c[m+1],E[m+2]+=c[m+2];var vt=Math.sqrt(Math.pow(E[m]-f[m],2)+Math.pow(E[m+1]-f[m+1],2)+Math.pow(E[m+2]-f[m+2],2));W[Y]=.15+.55*(1-Math.min(vt*.005,1))+Math.sin(k*1.5+Y*.01)*.05}R.geometry.attributes.position.needsUpdate=!0,R.geometry.attributes.alpha.needsUpdate=!0,R.geometry.attributes.velocity.needsUpdate=!0}}var be=new THREE.Matrix4,ze=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Le=new THREE.Vector3;function te(O,Y){var m=s.domElement.getBoundingClientRect();if(!(m.width===0||m.height===0)&&(z.set((O-m.left)/m.width*2-1,-((Y-m.top)/m.height)*2+1),N.setFromCamera(z,e),N.ray.intersectPlane(ze,Le))){A.copy(U),R&&U.copy(Le).applyMatrix4(be.copy(R.matrixWorld).invert()),_.subVectors(U,A);var K=_.length();K>15&&_.multiplyScalar(15/K)}}function Q(O,Y){var m=r.getBoundingClientRect();return O>=m.left&&O<=m.right&&Y>=m.top&&Y<=m.bottom}var H=r.querySelector("#logo-coords"),ue=r.querySelector("#logo-drag-label"),xe=!1;if(!n){var Te=function(O){L=O.clientX,$=O.clientY;var Y=Q(O.clientX,O.clientY);if(Y){h=!0,te(O.clientX,O.clientY);var m=r.getBoundingClientRect(),K=Math.round(O.clientX-m.left),ie=Math.round(O.clientY-m.top);H&&(H.textContent="X: "+K+"PX    Y: "+ie+"PX")}else h=!1,U.set(9999,9999,0);a&&(y+=(O.clientX-p)*.005,i+=(O.clientY-x)*.005,i=Math.max(-Math.PI/2,Math.min(Math.PI/2,i)),p=O.clientX,x=O.clientY)},Ee=function(O){Q(O.clientX,O.clientY)&&(a=!0,p=O.clientX,x=O.clientY)},ce=function(){a=!1,y=0,i=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2)};window.addEventListener("mousemove",Te),window.addEventListener("mousedown",Ee),window.addEventListener("mouseup",ce)}function me(){for(var O=4e3,Y=new THREE.BufferGeometry,m=new Float32Array(O*3),K=new Float32Array(O*3),ie=0;ie<O;ie++){m[ie*3]=(Math.random()-.5)*2200,m[ie*3+1]=(Math.random()-.5)*1800,m[ie*3+2]=-200-Math.random()*1800;var Ce=ne[Math.floor(Math.random()*ne.length)],Me=.2+Math.random()*.3;K[ie*3]=Ce.r*Me,K[ie*3+1]=Ce.g*Me,K[ie*3+2]=Ce.b*Me}Y.setAttribute("position",new THREE.BufferAttribute(m,3)),Y.setAttribute("color",new THREE.BufferAttribute(K,3));var Re=document.createElement("canvas");Re.width=Re.height=32;var M=Re.getContext("2d"),B=M.createRadialGradient(16,16,0,16,16,16);B.addColorStop(0,"rgba(255,255,255,1)"),B.addColorStop(.3,"rgba(255,255,255,0.6)"),B.addColorStop(.7,"rgba(255,255,255,0.15)"),B.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=B,M.fillRect(0,0,32,32);var T=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(Re),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ee=new THREE.Points(Y,T);return ee.userData={positions:m,count:O},t.add(ee),ee}re();var de=n?null:me(),De='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Pe(De);var qe=new THREE.Clock,Ae=!0,He=new IntersectionObserver(function(O){Ae=O[0].isIntersecting,O[0].isIntersecting&&!xe&&!n&&(xe=!0,H&&(H.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});He.observe(r);var ge=!1,Ue=null,G=0;function J(){if(ge=!0,clearTimeout(Ue),Ue=setTimeout(function(){ge=!1},150),!n){var O=Pt();O.known&&(L=O.x,$=O.y);var Y=Q(L,$);Y?(h=!0,te(L,$)):(h=!1,U.set(9999,9999,0))}}window.addEventListener("scroll",J,{passive:!0});var ae=null;function Xe(){if(ae=requestAnimationFrame(Xe),!!Ae){G++;var O=Math.min(qe.getDelta(),.05),Y=qe.elapsedTime;if(n)d+=w*O;else{var m=y-d;m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2),d+=m*.12,v+=(i-v)*.12}if(R&&(R.rotation.x=v,R.rotation.y=d,R.position.y=-15),de){for(var K=de.userData.positions,ie=0;ie<de.userData.count;ie++)K[ie*3+1]+=Math.sin(Y*.2+ie)*.05,K[ie*3]+=Math.cos(Y*.15+ie*.5)*.03;de.geometry.attributes.position.needsUpdate=!0,de.rotation.y+=1e-4,de.position.x=-d*35*.35,de.position.y=v*28*.35}u.position.x=300+Math.sin(Y*.3)*100,u.position.y=350+Math.cos(Y*.2)*80,S.intensity=2+Math.sin(Y*.5)*.4,g.intensity=.8+Math.sin(Y*.4+1)*.3,!(n&&ge&&G%4!==0)&&(he(O),s.render(t,e))}}return Xe(),function(){cancelAnimationFrame(ae),n||(window.removeEventListener("mousemove",Te),window.removeEventListener("mousedown",Ee),window.removeEventListener("mouseup",ce)),window.removeEventListener("scroll",J),clearTimeout(Ue),He.disconnect(),t.traverse(function(O){O.geometry&&O.geometry.dispose()}),st("case",o),R=null}}function fn(r){var n=new THREE.Scene,t=new THREE.PerspectiveCamera(50,1,1,5e3);t.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,s=null;r.appendChild(o.domElement),n.add(new THREE.AmbientLight(2760464,1));var l=new THREE.PointLight(16107370,3,1400);l.position.set(300,350,400),n.add(l);var u=new THREE.PointLight(13931578,2.4,1200);u.position.set(-300,-100,300),n.add(u);var S=new THREE.PointLight(5913114,1.2,900);S.position.set(0,200,-300),n.add(S);var P=new THREE.PointLight(16750916,1.3,600);P.position.set(0,-250,200),n.add(P);var g=0,y=Math.PI*2/6,d=8e4,i=.03,v=.95,a=.005,p=12e4,x=null,w,z,N,C,U,A,_=0,h=!1,L=0,$=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function V(){var te=new THREE.BufferGeometry;w=new Float32Array(p*3),z=new Float32Array(p*3),N=new Float32Array(p*3),C=new Float32Array(p*3),U=new Float32Array(p),A=new Float32Array(p),te.setAttribute("position",new THREE.BufferAttribute(w,3)),te.setAttribute("color",new THREE.BufferAttribute(C,3)),te.setAttribute("size",new THREE.BufferAttribute(U,1)),te.setAttribute("alpha",new THREE.BufferAttribute(A,1)),te.setAttribute("velocity",new THREE.BufferAttribute(z,3));var Q=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,H=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;s=lt(e,p),s&&te.setAttribute("ref",s.refAttribute());var ue=s?s.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Q,fragmentShader:H,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));x=new THREE.Points(te,ue),s&&(x.frustumCulled=!1),n.add(x)}function D(te,Q){return at(te,Q)}function j(te){_=te.length/4;for(var Q=0;Q<_;Q++){var H=Q*3,ue=Q*4,xe=te[ue],Te=te[ue+1],Ee=te[ue+2],ce=te[ue+3];w[H]=xe,w[H+1]=Te+40,w[H+2]=Ee,z[H]=z[H+1]=z[H+2]=0,N[H]=xe,N[H+1]=Te,N[H+2]=Ee;var me=$[Math.floor(Math.random()*$.length)],de=.7+Math.random()*.4;C[H]=me.r*de,C[H+1]=me.g*de,C[H+2]=me.b*de,U[Q]=1.8+Math.random()*3.8,A[Q]=.3+(ce||.7)*.75}s&&s.setPoints(te,_),x.geometry.setDrawRange(0,_),["position","color","size","alpha"].forEach(function(De){x.geometry.attributes[De].needsUpdate=!0}),h=!0}function oe(te){return D(te,Math.min(p,d)).then(function(Q){Q.length&&x&&j(Q)})}function I(te){if(!(!h||!_)){if(L+=te,s){s.step(L,null);return}for(var Q=0;Q<_;Q++){var H=Q*3,ue=Q*1.37;z[H]+=Math.sin(L*.4+ue)*.008+Math.sin(L*1.1+ue*2.3)*.003,z[H+1]+=Math.cos(L*.35+ue*.7)*.008+Math.sin(L*.9+ue*1.5)*.004,z[H+2]+=Math.sin(L*.25+ue*1.1)*.004,z[H+1]-=i*.06,z[H]+=Math.sin(L*.25+w[H+1]*.008)*a*.6,z[H+2]+=Math.cos(L*.3+w[H]*.008)*a*.3;var xe=N[H],Te=N[H+1]+40,Ee=N[H+2],ce=xe-w[H],me=Te-w[H+1],de=Ee-w[H+2],De=Math.sqrt(ce*ce+me*me+de*de),qe=(Q*48271&65535)/65535,Ae=.003+qe*.003,He=1+Math.min(De*.002,.5),ge=Ae*He;z[H]+=ce*ge,z[H+1]+=me*ge,z[H+2]+=de*ge;var Ue=(Q*16807&65535)/65535,G=v*(.92+Ue*.06);z[H]*=G,z[H+1]*=G,z[H+2]*=G,w[H]+=z[H],w[H+1]+=z[H+1],w[H+2]+=z[H+2];var J=Math.sqrt(Math.pow(w[H]-N[H],2)+Math.pow(w[H+1]-N[H+1],2)+Math.pow(w[H+2]-N[H+2],2));A[Q]=.15+.55*(1-Math.min(J*.005,1))+Math.sin(L*1.5+Q*.01)*.05}x.geometry.attributes.position.needsUpdate=!0,x.geometry.attributes.alpha.needsUpdate=!0,x.geometry.attributes.velocity.needsUpdate=!0}}V();for(var R=4e3,E=new THREE.BufferGeometry,c=new Float32Array(R*3),f=new Float32Array(R*3),b=0;b<R;b++){c[b*3]=(Math.random()-.5)*2200,c[b*3+1]=(Math.random()-.5)*1800,c[b*3+2]=-200-Math.random()*1800;var X=$[Math.floor(Math.random()*$.length)],W=.2+Math.random()*.3;f[b*3]=X.r*W,f[b*3+1]=X.g*W,f[b*3+2]=X.b*W}E.setAttribute("position",new THREE.BufferAttribute(c,3)),E.setAttribute("color",new THREE.BufferAttribute(f,3));var F=document.createElement("canvas");F.width=F.height=32;var q=F.getContext("2d"),k=q.createRadialGradient(16,16,0,16,16,16);k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.3,"rgba(255,255,255,0.6)"),k.addColorStop(.7,"rgba(255,255,255,0.15)"),k.addColorStop(1,"rgba(255,255,255,0)"),q.fillStyle=k,q.fillRect(0,0,32,32);var ne=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(F),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),re=new THREE.Points(E,ne);n.add(re);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';oe(se);var Z=new THREE.Clock,Pe=!1,he=new IntersectionObserver(function(te){Pe=te[0].isIntersecting},{threshold:0});he.observe(r);var be=r.querySelectorAll("#logo-coords, #logo-drag-label");be.forEach(function(te){te.parentElement.style.display="none"});var ze=null;function Le(){if(ze=requestAnimationFrame(Le),!!Pe){var te=Math.min(Z.getDelta(),.05),Q=Z.elapsedTime;g+=y*te,x&&(x.rotation.y=g,x.position.y=5,x.scale.setScalar(.85));for(var H=0;H<R;H++)c[H*3+1]+=Math.sin(Q*.2+H)*.05,c[H*3]+=Math.cos(Q*.15+H*.5)*.03;E.attributes.position.needsUpdate=!0,re.rotation.y+=1e-4,re.position.x=-g*35*.35,l.position.x=300+Math.sin(Q*.3)*100,l.position.y=350+Math.cos(Q*.2)*80,u.intensity=2+Math.sin(Q*.5)*.4,P.intensity=.8+Math.sin(Q*.4+1)*.3,I(te),o.render(n,t)}}return Le(),function(){cancelAnimationFrame(ze),he.disconnect(),n.traverse(function(te){te.geometry&&te.geometry.dispose()}),st("card",e),x=null}}var pn="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function mn(r){let n=r.querySelector("#logo-canvas-container");if(!n)return;let t=!!n.closest('[data-flip-element="target"]');function e(){let o=!1,s=null;return ft(pn).then(function(){o||(s=t?Hr(n):vn(n))}),function(){o=!0,s&&s()}}return t?e():nt(n,e)}function hn(r){let n=r.querySelector("#axion-card");if(n)return nt(n,function(){let t=!1,e=null;return ft(pn).then(function(){t||(e=fn(n))}),function(){t=!0,e&&e()}})}function Hr(r){var n="ontouchstart"in window||navigator.maxTouchPoints>0,t=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),s=o.renderer,l=null;r.appendChild(s.domElement),t.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),t.add(u);var S=new THREE.PointLight(13931578,2.4,1200);S.position.set(-300,-100,300),t.add(S);var P=new THREE.PointLight(5913114,1.2,900);P.position.set(0,200,-300),t.add(P);var g=new THREE.PointLight(16750916,1.3,600);g.position.set(0,-250,200),t.add(g);var y=0,d=0,i=0,v=0,a=!1,p=0,x=0,w=Math.PI*2/6,z=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,C=120,U=new THREE.Vector3(9999,9999,0),A=new THREE.Vector3(9999,9999,0),_=new THREE.Vector3,h=!1,L=0,$=0,V=8e4,D=.03,j=.95,oe=.005,I=12e4,R=null,E,c,f,b,X,W,F=0,q=!1,k=!1,ne=0,re=0,se=null,Z=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var M=new THREE.BufferGeometry;E=new Float32Array(I*3),c=new Float32Array(I*3),f=new Float32Array(I*3),b=new Float32Array(I*3),X=new Float32Array(I),W=new Float32Array(I),M.setAttribute("position",new THREE.BufferAttribute(E,3)),M.setAttribute("color",new THREE.BufferAttribute(b,3)),M.setAttribute("size",new THREE.BufferAttribute(X,1)),M.setAttribute("alpha",new THREE.BufferAttribute(W,1)),M.setAttribute("velocity",new THREE.BufferAttribute(c,3));var B=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,T=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;l=lt(o,I),l&&M.setAttribute("ref",l.refAttribute());var ee=l?l.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:B,fragmentShader:T,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));R=new THREE.Points(M,ee),l&&(R.frustumCulled=!1),t.add(R)}function he(M,B){return at(M,B)}function be(M){F=M.length/4;for(var B=0;B<F;B++){var T=B*3,ee=B*4,ve=M[ee],fe=M[ee+1],ke=M[ee+2],we=M[ee+3];E[T]=ve,E[T+1]=fe+40,E[T+2]=ke,c[T]=c[T+1]=c[T+2]=0,f[T]=ve,f[T+1]=fe,f[T+2]=ke;var Fe=Z[Math.floor(Math.random()*Z.length)],ye=.7+Math.random()*.4;b[T]=Fe.r*ye,b[T+1]=Fe.g*ye,b[T+2]=Fe.b*ye,X[B]=1.8+Math.random()*3.8,W[B]=.3+(we||.7)*.75}l&&l.setPoints(M,F),R.geometry.setDrawRange(0,F),["position","color","size","alpha"].forEach(function(We){R.geometry.attributes[We].needsUpdate=!0}),q=!0,k=!1,ne=1}function ze(M){return he(M,Math.min(I,V)).then(function(B){B.length&&R&&be(B)})}function Le(M){if(!(!q||!F)){if(re+=M,l){l.step(re,h&&J==="interactive"?{pos:U,vel:_,radius:C}:null);return}for(var B=0;B<F;B++){var T=B*3,ee=B*1.37;if(c[T]+=Math.sin(re*.4+ee)*.008+Math.sin(re*1.1+ee*2.3)*.003,c[T+1]+=Math.cos(re*.35+ee*.7)*.008+Math.sin(re*.9+ee*1.5)*.004,c[T+2]+=Math.sin(re*.25+ee*1.1)*.004,c[T+1]-=D*.06,c[T]+=Math.sin(re*.25+E[T+1]*.008)*oe*.6,c[T+2]+=Math.cos(re*.3+E[T]*.008)*oe*.3,h&&J==="interactive"){var ve=E[T]-U.x,fe=E[T+1]-U.y,ke=E[T+2]-U.z,we=ve*ve+fe*fe+ke*ke,Fe=C*C;if(we<Fe&&we>.25){var ye=Math.sqrt(we),We=ye/C,Oe=(B*2654435761&65535)/65535,Rt=.6+Oe*.8,tt=Math.pow(1-We,1.5+Oe),ct=1+Math.min(_.length()*.12,1),Ye=tt*Rt*1.2*ct,$e=1/ye;c[T]+=ve*$e*Ye,c[T+1]+=fe*$e*Ye,c[T+2]+=ke*$e*Ye*.2;var ht=.02+Oe*.06;c[T]+=_.x*tt*ht,c[T+1]+=_.y*tt*ht;var gt=tt*.15;c[T]+=(Oe-.5)*gt,c[T+1]+=((B*48271&65535)/65535-.5)*gt}}var Ft=f[T],zt=f[T+1]+40,ut=f[T+2],dt=Ft-E[T],Ke=zt-E[T+1],vt=ut-E[T+2],ur=Math.sqrt(dt*dt+Ke*Ke+vt*vt),dr=(B*48271&65535)/65535,vr=.003+dr*.003,fr=1+Math.min(ur*.002,.5),Lt=vr*fr;c[T]+=dt*Lt,c[T+1]+=Ke*Lt,c[T+2]+=vt*Lt;var pr=(B*16807&65535)/65535,Dt=j*(.92+pr*.06);c[T]*=Dt,c[T+1]*=Dt,c[T+2]*=Dt,E[T]+=c[T],E[T+1]+=c[T+1],E[T+2]+=c[T+2];var mr=Math.sqrt(Math.pow(E[T]-f[T],2)+Math.pow(E[T+1]-f[T+1],2)+Math.pow(E[T+2]-f[T+2],2));W[B]=.15+.55*(1-Math.min(mr*.005,1))+Math.sin(re*1.5+B*.01)*.05}R.geometry.attributes.position.needsUpdate=!0,R.geometry.attributes.alpha.needsUpdate=!0,R.geometry.attributes.velocity.needsUpdate=!0}}var te=new THREE.Matrix4,Q=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),H=new THREE.Vector3;function ue(M,B){var T=s.domElement.getBoundingClientRect();if(!(T.width===0||T.height===0)&&(z.set((M-T.left)/T.width*2-1,-((B-T.top)/T.height)*2+1),N.setFromCamera(z,e),N.ray.intersectPlane(Q,H))){A.copy(U),R&&U.copy(H).applyMatrix4(te.copy(R.matrixWorld).invert()),_.subVectors(U,A);var ee=_.length();ee>15&&_.multiplyScalar(15/ee)}}var xe=null;function Te(){return xe||(xe=r.closest('[data-flip-element="target"]')||r),xe}function Ee(M,B){var T=Te().getBoundingClientRect();return M>=T.left&&M<=T.right&&B>=T.top&&B<=T.bottom}var ce=r.querySelector("#logo-coords"),me=r.querySelector("#logo-drag-label"),de=!1;function De(M){if(L=M.clientX,$=M.clientY,n||J!=="interactive"){h=!1,U.set(9999,9999,0);return}var B=Ee(M.clientX,M.clientY);if(B){h=!0,ue(M.clientX,M.clientY);var T=Te().getBoundingClientRect(),ee=Math.round(M.clientX-T.left),ve=Math.round(M.clientY-T.top);ce&&(ce.textContent="X: "+ee+"PX    Y: "+ve+"PX")}else h=!1,U.set(9999,9999,0);a&&(y+=(M.clientX-p)*.005,i+=(M.clientY-x)*.005,i=Math.max(-Math.PI/2,Math.min(Math.PI/2,i)),p=M.clientX,x=M.clientY)}function qe(M){n||J!=="interactive"||Ee(M.clientX,M.clientY)&&(a=!0,p=M.clientX,x=M.clientY)}function Ae(){n||(a=!1,y=0,i=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2))}window.addEventListener("mousemove",De),window.addEventListener("mousedown",qe),window.addEventListener("mouseup",Ae);function He(){for(var M=4e3,B=new THREE.BufferGeometry,T=new Float32Array(M*3),ee=new Float32Array(M*3),ve=0;ve<M;ve++){T[ve*3]=(Math.random()-.5)*2200,T[ve*3+1]=(Math.random()-.5)*1800,T[ve*3+2]=-200-Math.random()*1800;var fe=Z[Math.floor(Math.random()*Z.length)],ke=.2+Math.random()*.3;ee[ve*3]=fe.r*ke,ee[ve*3+1]=fe.g*ke,ee[ve*3+2]=fe.b*ke}B.setAttribute("position",new THREE.BufferAttribute(T,3)),B.setAttribute("color",new THREE.BufferAttribute(ee,3));var we=document.createElement("canvas");we.width=we.height=32;var Fe=we.getContext("2d"),ye=Fe.createRadialGradient(16,16,0,16,16,16);ye.addColorStop(0,"rgba(255,255,255,1)"),ye.addColorStop(.3,"rgba(255,255,255,0.6)"),ye.addColorStop(.7,"rgba(255,255,255,0.15)"),ye.addColorStop(1,"rgba(255,255,255,0)"),Fe.fillStyle=ye,Fe.fillRect(0,0,32,32);var We=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(we),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Oe=new THREE.Points(B,We);return Oe.userData={positions:T,count:M},t.add(Oe),Oe}Pe();var ge=He(),Ue='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';ze(Ue);var G=new THREE.Clock,J="spin",ae=null;function Xe(){if(n){J="spin";return}if(ae===null){var M=document.querySelector(".scaling-element-video");ae=M&&getComputedStyle(M).display!=="none"}if(!ae){J="spin";return}var B=window._flipProgress||0;B>.85?J="interactive":B>.7?J="transition":J="spin"}var O="spin",Y=!0,m=new IntersectionObserver(function(M){Y=M[0].isIntersecting},{threshold:0});m.observe(r);var K=!1,ie=null,Ce=0;function Me(){K=!0,clearTimeout(ie),ie=setTimeout(function(){K=!1},150);var M=Pt();M.known&&(L=M.x,$=M.y);var B=Ee(L,$);B?(h=!0,ue(L,$)):(h=!1,U.set(9999,9999,0))}window.addEventListener("scroll",Me,{passive:!0});function Re(){if(se=requestAnimationFrame(Re),!!Y){Ce++;var M=Math.min(G.getDelta(),.05),B=G.elapsedTime;Xe(),O==="interactive"&&J!=="interactive"&&(h=!1,U.set(9999,9999,0),a=!1);var T=J==="transition"||J==="interactive";if(T&&!de?(de=!0,me&&(me.style.transform="translateY(0)"),ce&&(ce.style.transform="translateY(0)")):!T&&de&&(de=!1,me&&(me.style.transform="translateY(100%)"),ce&&(ce.style.transform="translateY(100%)")),O=J,h&&!Ee(L,$)&&(h=!1,U.set(9999,9999,0)),J==="spin")d+=w*M,v+=(0-v)*.05;else if(J==="transition")d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2),d+=(0-d)*.025,v+=(0-v)*.025;else{var ee=y-d;ee=ee%(Math.PI*2),ee>Math.PI&&(ee-=Math.PI*2),ee<-Math.PI&&(ee+=Math.PI*2),d+=ee*.12,v+=(i-v)*.12}R&&(R.rotation.x=v,R.rotation.y=d,R.scale.setScalar(1),R.position.y=-15);for(var ve=ge.userData.positions,fe=0;fe<ge.userData.count;fe++)ve[fe*3+1]+=Math.sin(B*.2+fe)*.05,ve[fe*3]+=Math.cos(B*.15+fe*.5)*.03;ge.geometry.attributes.position.needsUpdate=!0,ge.rotation.y+=1e-4,ge.position.x=-d*35*.35,ge.position.y=v*28*.35,u.position.x=300+Math.sin(B*.3)*100,u.position.y=350+Math.cos(B*.2)*80,S.intensity=2+Math.sin(B*.5)*.4,g.intensity=.8+Math.sin(B*.4+1)*.3,!(n&&K&&Ce%4!==0)&&(Le(M),s.render(t,e))}}return Re(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",De),window.removeEventListener("mousedown",qe),window.removeEventListener("mouseup",Ae),window.removeEventListener("scroll",Me),clearTimeout(ie),m.disconnect(),t.traverse(function(M){M.geometry&&M.geometry.dispose()}),st("home",o),R=null}}function gn(r){let n=document.querySelector("[data-load-wrap]");if(!n)return null;pe.stop();let t=n.querySelector("[data-load-bg]"),e=n.querySelector("[data-load-progress]"),o=n.querySelector("[data-load-logo]"),s=Array.from(n.querySelectorAll("[data-load-text]")),l=Array.from(n.querySelectorAll("[data-load-reset]:not([data-load-text])")),u=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(n,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(n.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(n,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Ve},"hideContent").set(n,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(l.length&&u.set(l,{autoAlpha:1},0),s.length>=2){let S=new SplitText(s[0],{type:"lines,chars",mask:"lines"}),P=new SplitText(s[1],{type:"lines,chars",mask:"lines"});gsap.set([S.chars,P.chars],{autoAlpha:0,yPercent:125}),gsap.set(s,{autoAlpha:1}),u.to(S.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),u.to(S.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),u.to(P.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),u.to(P.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return u}var Se={duration:.8,ease:"expo.out"},_t=.08,Ur={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},xn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function bn(r,n){var t=(1-n)*100+"%";return r==="left"?"inset(0% 0% 0% "+t+")":r==="up"?"inset("+t+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+t+" 0%)":"inset(0% "+t+" 0% 0%)"}function _r(r,n){var t=document.createElement("div");return t.className="highlight-marker-bar",Object.assign(t.style,{backgroundColor:r,transformOrigin:n}),t}function yn(r){var n=r.querySelectorAll("[data-highlight-marker-reveal]");if(!n.length)return function(){};var t=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return n.forEach(function(o){var s=o.getAttribute("data-marker-direction")||"right",l=o.getAttribute("data-marker-theme")||"#000000",u=o.getAttribute("data-marker-scroll-start")||"top 90%",S=l.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(l).trim()||l,P=xn[s]||xn.right,g=Ur[o.getAttribute("data-highlight-marker-reveal")]||null;g&&(S=g.bar);var y=o.closest("[data-cursor-label]"),d={timeline:null,scrollTrigger:null,split:null,listeners:[]},i=!1,v=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",autoSplit:!0,onSplit:function(a){d.timeline&&d.timeline.kill(),d.scrollTrigger&&d.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(A){A.remove()}),d.listeners.forEach(function(A){A.el.removeEventListener(A.type,A.fn)}),d.listeners=[],i=!1;var p=a.lines,x=gsap.timeline({paused:!0,onComplete:function(){i=!0}});if(p.forEach(function(A,_){gsap.set(A,{position:"relative",overflow:"hidden"});var h=_r(S,P.origin);gsap.set(h,{[P.prop]:0}),A.appendChild(h),g&&(gsap.set(A,{zIndex:0,color:g.text}),gsap.set(h,{zIndex:-1})),x.to(h,{[P.prop]:1,duration:Se.duration,ease:Se.ease},_*_t);var L=function(){i&&(gsap.to(h,{[P.prop]:0,duration:Se.duration,ease:Se.ease}),g&&gsap.to(A,{color:g.hoverText,duration:Se.duration,ease:Se.ease}))},$=function(){i&&(gsap.to(h,{[P.prop]:1,duration:Se.duration,ease:Se.ease}),g&&gsap.to(A,{color:g.text,duration:Se.duration,ease:Se.ease}))};!g&&e&&(A.addEventListener("mouseenter",L),A.addEventListener("mouseleave",$),d.listeners.push({el:A,type:"mouseenter",fn:L},{el:A,type:"mouseleave",fn:$}))}),d.timeline=x,y){x.kill();var w=o.querySelectorAll(".highlight-marker-bar");gsap.set(p,{clipPath:bn(s,0)});var z=function(A){gsap.to(w,{[P.prop]:A,duration:Se.duration,ease:Se.ease,stagger:_t,overwrite:!0}),gsap.to(p,{clipPath:bn(s,A),duration:Se.duration,ease:Se.ease,stagger:_t,overwrite:!0})},N=function(){z(1)},C=function(){z(0)};y.addEventListener("cursorlabel:enter",N),y.addEventListener("cursorlabel:leave",C),d.listeners.push({el:y,type:"cursorlabel:enter",fn:N},{el:y,type:"cursorlabel:leave",fn:C});return}var U=ScrollTrigger.create({trigger:o,start:u,once:!0,onEnter:function(){x.play()}});d.scrollTrigger=U}});d.split=v,t.push(d)}),function(){t.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(s){s.el.removeEventListener(s.type,s.fn)}),o.split&&o.split.revert()})}}function Pn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=.4,t=.4,e=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let s=o.querySelectorAll("[data-cursor-marquee-text-target]"),l=r.querySelectorAll("[data-cursor-marquee-text]");if(!l.length)return;let u=gsap.quickTo(o,"x",{duration:t,ease:"power3"}),S=gsap.quickTo(o,"y",{duration:t,ease:"power3"}),P=null,g=y=>{u(y.clientX),S(y.clientY)};return window.addEventListener("pointermove",g,{passive:!0}),l.forEach(y=>{y.addEventListener("mouseenter",()=>{P&&clearTimeout(P);let d=y.getAttribute("data-cursor-marquee-text")||"",i=(d.length||1)/e;s.forEach(v=>{v.textContent=d,v.style.animationPlayState="running",v.style.animationDuration=i+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),y.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),P&&clearTimeout(P),P=setTimeout(()=>{s.forEach(d=>{d.style.animationPlayState="paused"})},n*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",g),clearTimeout(P),gsap.killTweensOf(o)}}function En(r){let n=[...r.querySelectorAll("video[autoplay]")].filter(o=>!o.closest("[data-bunny-player-init]"));if(!n.length)return;let t=o=>{let s=o.play();s&&s.catch&&s.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(s=>{let l=s.target;s.isIntersecting?t(l):l.paused||l.pause()})},{rootMargin:"100% 0px"});return n.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function wn(r){let n=r.querySelectorAll("[data-flip-element='wrapper']"),t=r.querySelector("[data-flip-element='target']");if(n.length<2||!t)return;let e;function o(){e&&(e.kill(),gsap.set(t,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:n[0],start:"center center",endTrigger:n[n.length-1],end:"center center",scrub:.25,onUpdate:function(u){window._flipProgress=u.progress}}}),n.forEach(function(u,S){let P=S+1;if(P<n.length){let g=n[P],y=g.getBoundingClientRect(),d=u.getBoundingClientRect(),i=y.top+window.pageYOffset+g.offsetHeight/2,v=d.top+window.pageYOffset+u.offsetHeight/2,a=i-v;e.add(Flip.fit(t,g,{duration:a,ease:"none"}))}})}o();let s,l=function(){clearTimeout(s),s=setTimeout(function(){o()},100)};return window.addEventListener("resize",l),function(){clearTimeout(s),window.removeEventListener("resize",l),e&&e.kill(),window._flipProgress=0}}var Or="150%";function Vr(r){let n=[];return r.querySelectorAll("textPath").forEach(function(t){let e=t.textContent;t.textContent="";for(let o of e){if(o===" "){t.append(" ");continue}let s=document.createElementNS("http://www.w3.org/2000/svg","tspan");s.textContent=o,t.append(s),n.push(s)}}),n}var St=new WeakMap;function Sn(r){let n=r.querySelector('[data-circular-text="wrap"]');if(!n)return function(){};let t=Array.from(n.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!t.length)return function(){};let e=t.map(function(s){return Array.from(s.querySelectorAll("textPath")).map(function(l){return l.textContent})}),o=t.map(Vr);return o.forEach(function(s){gsap.set(s,{fillOpacity:0})}),St.set(r,{wrap:n,lines:t,lineChars:o}),function(){St.delete(r),t.forEach(function(s,l){s.querySelectorAll("textPath").forEach(function(u,S){u.textContent=e[l][S]})})}}function Tn(r,n){return r.lines.forEach(function(t,e){let o=r.lineChars[e];o.length&&n.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(t.dataset.at)||0)*.7)}),n}function An(r,n){let t=St.get(r);return t&&n.contains(t.wrap)?Tn(t,gsap.timeline()):null}function Cn(r){let n=St.get(r);if(!n||n.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let t=Tn(n,gsap.timeline({scrollTrigger:{trigger:n.wrap,start:"top top",end:"+="+Or,pin:!0,scrub:!0}}));return function(){t.scrollTrigger&&t.scrollTrigger.kill(!0),t.kill()}}var Ge=170,Bt=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Mn="sine.inOut",Rn={start:"top 25%"},Ot={duration:510,stagger:40},qr=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],Tt={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},Gr=100,Vt=1190,Fn="http://www.w3.org/2000/svg",qt=new WeakMap;function zn(r){let n=r.querySelector('[data-scroll-driven="wrap"]'),t=n&&n.querySelector('[data-scroll-driven="stage"]');if(!t||getComputedStyle(n).display==="none")return function(){};let e=document.createElementNS(Fn,"svg");e.setAttribute("viewBox","0 0 1360 680"),e.setAttribute("aria-hidden","true"),e.setAttribute("preserveAspectRatio","none"),e.style.cssText="display:block;width:100%;height:100%;overflow:visible";let o=document.createElementNS(Fn,"path");o.setAttribute("fill","currentColor"),e.appendChild(o),t.appendChild(e);let s=document.createElement("div");s.style.cssText="position:absolute;inset:0;background:#fff;pointer-events:none;clip-path:circle(0px at 75% 50%)",t.appendChild(s);let l=Bt.map(([,d])=>({x:d[0]*Ge,y:-Ge,o:d.length===2})),u={v:0},S={v:0};function P(){let d="";for(let v=0;v<l.length;v++){let a=l[v],p=a.o&&u.v>0,x=p?a.y-u.v:Math.max(a.y,0),w=(p?a.y-u.v:a.y)+Ge;w-x<.01||(d+="M"+a.x.toFixed(2)+" "+x.toFixed(2)+"H"+(a.x+Ge).toFixed(2)+"V"+w.toFixed(2)+"H"+a.x.toFixed(2)+"Z")}o.setAttribute("d",d);let i=S.v*Math.hypot(t.clientWidth*.75,t.clientHeight*.5)*1.01;s.style.clipPath="circle("+i.toFixed(1)+"px at 75% 50%)"}P();let g=Array.from(n.querySelectorAll('[data-scroll-driven="om"]')).map(function(d){return SplitText.create(d,{type:"lines",mask:"lines"})}),y=g.flatMap(function(d){return d.lines});return gsap.set(y,{yPercent:110}),qt.set(r,{wrap:n,stage:t,blocks:l,lift:u,white:S,omLines:y,render:P}),function(){qt.delete(r),gsap.killTweensOf(l.concat(u,S,y)),e.remove(),s.remove(),g.forEach(function(d){d.revert()})}}function Ln(r){let n=qt.get(r);if(!n)return function(){};let t=gsap.timeline({paused:!0,onUpdate:n.render}),e=An(r,n.wrap),o=0,s=1;function l(){let P=n.stage.getBoundingClientRect();s=P.width/1360;let g=P.height/680;o=parseFloat(Rn.start.split(" ")[1])/100*window.innerHeight/s,t.clear(),Bt.forEach(function([a,p],x){t.fromTo(n.blocks[x],{y:-Ge},{y:a*Ge,duration:o+Ot.duration-3*Ot.stagger,ease:Mn,immediateRender:!1},p[0]*Ot.stagger)});let y=gsap.timeline();qr.forEach(function(a,p){Bt.forEach(function([x,w],z){if(w.length<p+2||w[p]===w[p+1])return;let[N,C]=a.cols[w[p+1]];(p?y:t).fromTo(n.blocks[z],{x:w[p]*Ge},{x:w[p+1]*Ge,duration:C,ease:Mn,immediateRender:!1},(p?0:o)+a.at+N)})});let d=4*Ge+Math.max(0,window.innerHeight-P.height)/g+20,i=d*g/s;t.fromTo(n.lift,{v:0},{v:d,duration:i,ease:"none",immediateRender:!1},o+Vt),t.add(y,o+Vt+i);let v=o+Vt+i+y.duration();t.fromTo(n.white,{v:0},{v:1,duration:Tt.duration,ease:Tt.ease,immediateRender:!1},v),n.omLines.length&&t.fromTo(n.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},v+pt.at*Tt.duration),e&&(e.duration(1.5*window.innerHeight/s),t.add(e,v+pt.at*Tt.duration+Gr))}l(),ScrollTrigger.addEventListener("refreshInit",l);let u=ScrollTrigger.create({trigger:n.wrap,start:"top top",end:()=>"+="+(t.duration()-o)*s,pin:!0}),S=ScrollTrigger.create({animation:t,trigger:n.wrap,start:Rn.start,end:()=>"+="+t.duration()*s,scrub:!0});return function(){ScrollTrigger.removeEventListener("refreshInit",l),S.kill(),u.kill(!0),t.kill()}}function Gt(r){var n=[];function t(i,v,a,p){i.addEventListener(v,a,p),n.push(function(){i.removeEventListener(v,a,p)})}r.querySelectorAll("[data-bunny-player-init]").forEach(function(i){var v=i.getAttribute("data-player-src");if(!v)return;var a=i.querySelector("video");if(!a)return;try{a.pause()}catch(G){}try{a.removeAttribute("src"),a.load()}catch(G){}function p(G){i.getAttribute("data-player-status")!==G&&i.setAttribute("data-player-status",G)}function x(G){a.muted=!!G,i.setAttribute("data-player-muted",a.muted?"true":"false")}function w(G){i.setAttribute("data-player-fullscreen",G?"true":"false")}function z(G){i.setAttribute("data-player-activated",G?"true":"false")}i.hasAttribute("data-player-activated")||z(!1);var N=i.querySelector("[data-player-timeline]"),C=i.querySelector("[data-player-progress]"),U=i.querySelector("[data-player-buffered]"),A=i.querySelector("[data-player-timeline-handle]"),_=i.querySelectorAll("[data-player-time-duration]"),h=i.querySelectorAll("[data-player-time-progress]"),L=i.getAttribute("data-player-update-size"),$=i.getAttribute("data-player-lazy"),V=$==="true",D=$==="meta",j=i.getAttribute("data-player-autoplay")==="true",oe=i.getAttribute("data-player-muted")==="true",I=!1;j?(x(!0),a.loop=!0):x(oe),a.setAttribute("muted",""),a.setAttribute("playsinline",""),a.setAttribute("webkit-playsinline",""),a.playsInline=!0,typeof a.disableRemotePlayback!="undefined"&&(a.disableRemotePlayback=!0),j&&(a.autoplay=!1);var R=!!a.canPlayType("application/vnd.apple.mpegurl"),E=R&&"ManagedMediaSource"in window,c=!!(window.Hls&&Hls.isSupported())&&!E;if(L==="true"&&!D&&!V){var f=a.preload;a.preload="metadata";var b=function(){P(i,L,a.videoWidth,a.videoHeight),a.removeEventListener("loadedmetadata",b),a.preload=f||""};t(a,"loadedmetadata",b,{once:!0}),a.src=v}function X(){d(v,c).then(function(G){G.width&&G.height&&P(i,L,G.width,G.height),_.length&&isFinite(G.duration)&&G.duration>0&&s(_,o(G.duration)),S(i,I)})}var W=!1,F=!1,q="";function k(){if(!W){if(W=!0,i._hls){try{i._hls.destroy()}catch(J){}i._hls=null}if(E)a.preload=V||D?"auto":a.preload,a.src=v,t(a,"loadedmetadata",function(){S(i,I),L==="true"&&P(i,L,a.videoWidth,a.videoHeight),_.length&&s(_,o(a.duration))},{once:!0});else if(c){var G=new Hls({maxBufferLength:10});G.attachMedia(a),G.on(Hls.Events.MEDIA_ATTACHED,function(){G.loadSource(v)}),G.on(Hls.Events.MANIFEST_PARSED,function(){if(S(i,I),L==="true"){var J=G.levels||[],ae=l(J);ae&&ae.width&&ae.height&&P(i,L,ae.width,ae.height)}}),G.on(Hls.Events.LEVEL_LOADED,function(J,ae){ae&&ae.details&&isFinite(ae.details.totalduration)&&_.length&&s(_,o(ae.details.totalduration))}),i._hls=G}else a.src=v}}D?(X(),a.preload="none"):V?a.preload="none":k();function ne(){F=!0,a.paused||a.ended?((V||D)&&!W&&k(),I=!0,q="",p("loading"),u(a)):(q="manual",a.pause())}function re(){a.muted=!a.muted,i.setAttribute("data-player-muted",a.muted?"true":"false")}function se(){return!!(document.fullscreenElement||document.webkitFullscreenElement)}function Z(){if(i.requestFullscreen)return i.requestFullscreen();if(a.requestFullscreen)return a.requestFullscreen();if(a.webkitSupportsFullscreen&&typeof a.webkitEnterFullscreen=="function")return a.webkitEnterFullscreen()}function Pe(){if(document.exitFullscreen)return document.exitFullscreen();if(document.webkitExitFullscreen)return document.webkitExitFullscreen();if(a.webkitDisplayingFullscreen&&typeof a.webkitExitFullscreen=="function")return a.webkitExitFullscreen()}function he(){se()||a.webkitDisplayingFullscreen?Pe():Z()}t(document,"fullscreenchange",function(){w(se())}),t(document,"webkitfullscreenchange",function(){w(se())}),t(a,"webkitbeginfullscreen",function(){w(!0)}),t(a,"webkitendfullscreen",function(){w(!1)}),t(i,"click",function(G){var J=G.target.closest("[data-player-control]");if(!(!J||!i.contains(J))){var ae=J.getAttribute("data-player-control");ae==="play"||ae==="pause"||ae==="playpause"?ne():ae==="mute"?re():ae==="fullscreen"&&he()}});function be(){_.length&&s(_,o(a.duration)),h.length&&s(h,o(a.currentTime))}t(a,"timeupdate",be),t(a,"loadedmetadata",function(){be(),g(i,L,a)}),t(a,"loadeddata",function(){g(i,L,a)}),t(a,"playing",function(){g(i,L,a)}),t(a,"durationchange",be);var ze;function Le(){if(a.duration){var G=a.currentTime/a.duration*100;C&&(C.style.transform="translateX("+(-100+G)+"%)"),A&&(A.style.left=G+"%")}}function te(){Le(),!a.paused&&!a.ended&&(ze=requestAnimationFrame(te))}function Q(){if(!(!U||!a.duration||!a.buffered.length)){var G=a.buffered.end(a.buffered.length-1),J=G/a.duration*100;U.style.transform="translateX("+(-100+J)+"%)"}}if(t(a,"progress",Q),t(a,"loadedmetadata",Q),t(a,"durationchange",Q),t(a,"play",function(){z(!0),cancelAnimationFrame(ze),te(),p("playing")}),t(a,"playing",function(){I=!1,p("playing")}),t(a,"pause",function(){I=!1,cancelAnimationFrame(ze),Le(),p("paused")}),t(a,"waiting",function(){p("loading")}),t(a,"canplay",function(){S(i,I)}),t(a,"ended",function(){I=!1,cancelAnimationFrame(ze),Le(),p("paused"),z(!1)}),N){let G=function(m){ce||(ce=N.getBoundingClientRect());var K=(m-ce.left)/ce.width;return K<0&&(K=0),K>1&&(K=1),K},J=function(m){if(a.duration){var K=m*100;C&&(C.style.transform="translateX("+(-100+K)+"%)"),A&&(A.style.left=K+"%"),h.length&&s(h,o(m*a.duration))}},ae=function(m){a.duration&&(m-Te<Ee||(Te=m,a.currentTime=xe))},Xe=function(m){if(a.duration){H=!0,ue=!a.paused&&!a.ended,ue&&a.pause(),i.setAttribute("data-timeline-drag","true"),ce=N.getBoundingClientRect();var K=G(m.clientX);xe=K*a.duration,J(K),ae(performance.now()),N.setPointerCapture&&N.setPointerCapture(m.pointerId),window.addEventListener("pointermove",O,{passive:!1}),window.addEventListener("pointerup",Y,{passive:!0}),m.preventDefault()}},O=function(m){if(H){var K=G(m.clientX);xe=K*a.duration,J(K),ae(performance.now()),m.preventDefault()}},Y=function(){H&&(H=!1,i.setAttribute("data-timeline-drag","false"),ce=null,a.currentTime=xe,ue?u(a):(Le(),be()),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",Y))};var H=!1,ue=!1,xe=0,Te=0,Ee=180,ce=null;t(window,"resize",function(){H||(ce=null)}),t(N,"pointerdown",Xe,{passive:!1}),A&&t(A,"pointerdown",Xe,{passive:!1})}var me,de=3e3;function De(G){i.getAttribute("data-player-hover")!==G&&i.setAttribute("data-player-hover",G)}function qe(){clearTimeout(me),me=setTimeout(function(){De("idle")},de)}function Ae(){De("active"),qe()}t(i,"pointerdown",Ae),t(document,"fullscreenchange",Ae),t(document,"webkitfullscreenchange",Ae);var He=!1;function ge(G){var J=i.getBoundingClientRect();G.clientX>=J.left&&G.clientX<=J.right&&G.clientY>=J.top&&G.clientY<=J.bottom&&Ae()}if(t(i,"pointerenter",function(){Ae(),He||(He=!0,t(window,"pointermove",ge,{passive:!0}))}),t(i,"pointerleave",function(){De("idle"),clearTimeout(me),He&&(He=!1,window.removeEventListener("pointermove",ge))}),j){var Ue=new IntersectionObserver(function(G){G.forEach(function(J){var ae=J.isIntersecting&&J.intersectionRatio>0;ae?((V||D)&&!W&&k(),a.paused?(q="",I=!0,p("loading"),u(a)):p("playing")):!a.paused&&!a.ended&&(q="io",a.pause(),p("paused"))})},{threshold:.1});Ue.observe(i)}n.push(function(){if(cancelAnimationFrame(ze),clearTimeout(me),Ue&&Ue.disconnect(),i._hls){try{i._hls.destroy()}catch(G){}i._hls=null}try{a.pause(),a.removeAttribute("src"),a.load()}catch(G){}})});function e(i){return(i<10?"0":"")+i}function o(i){if(!isFinite(i)||i<0)return"00:00";var v=Math.floor(i),a=Math.floor(v/3600),p=Math.floor(v%3600/60),x=v%60;return a>0?a+":"+e(p)+":"+e(x):e(p)+":"+e(x)}function s(i,v){i.forEach(function(a){a.textContent=v})}function l(i){return!i||!i.length?null:i.reduce(function(v,a){return(a.width||0)>(v.width||0)?a:v},i[0])}function u(i){var v=i.play();v&&typeof v.then=="function"&&v.catch(function(){})}function S(i,v){!v&&i.getAttribute("data-player-activated")!=="true"&&i.getAttribute("data-player-status")==="idle"&&i.setAttribute("data-player-status","ready")}function P(i,v,a,p){if(!(v!=="true"||!a||!p)){var x=i.querySelector("[data-player-before]");x&&(x.style.paddingTop=p/a*100+"%")}}function g(i,v,a){if(v==="true"){var p=i.querySelector("[data-player-before]");if(p){var x=p.style.paddingTop&&p.style.paddingTop!=="0%";!x&&a.videoWidth&&a.videoHeight&&P(i,v,a.videoWidth,a.videoHeight)}}}function y(i,v){try{return new URL(v,i).toString()}catch(a){return v}}function d(i,v){return new Promise(function(a){if(v&&window.Hls&&Hls.isSupported())try{var p=new Hls,x={width:0,height:0,duration:NaN},w=!1,z=!1;p.on(Hls.Events.MANIFEST_PARSED,function(U,A){var _=A&&A.levels||p.levels||[],h=l(_);h&&h.width&&h.height&&(x.width=h.width,x.height=h.height,w=!0)}),p.on(Hls.Events.LEVEL_LOADED,function(U,A){A&&A.details&&isFinite(A.details.totalduration)&&(x.duration=A.details.totalduration,z=!0)}),p.on(Hls.Events.ERROR,function(){try{p.destroy()}catch(U){}a(x)}),p.on(Hls.Events.LEVEL_LOADED,function(){try{p.destroy()}catch(U){}a(x)}),p.loadSource(i);return}catch(U){a({width:0,height:0,duration:NaN});return}function N(U){for(var A=U.split(/\r?\n/),_=0,h=0,L=null,$=null,V=0;V<A.length;V++){var D=A[V];if(D.indexOf("#EXT-X-STREAM-INF:")===0)$=D;else if($&&D&&D[0]!=="#"){L||(L=D.trim());var j=/RESOLUTION=(\d+)x(\d+)/.exec($);if(j){var oe=parseInt(j[1],10),I=parseInt(j[2],10);oe>_&&(_=oe,h=I)}$=null}}return{bestW:_,bestH:h,media:L}}function C(U){for(var A=0,_=/#EXTINF:([\d.]+)/g,h;h=_.exec(U);)A+=parseFloat(h[1]);return A}fetch(i,{credentials:"omit",cache:"no-store"}).then(function(U){if(!U.ok)throw new Error("master");return U.text()}).then(function(U){var A=N(U);if(!A.media){a({width:A.bestW||0,height:A.bestH||0,duration:NaN});return}var _=y(i,A.media);return fetch(_,{credentials:"omit",cache:"no-store"}).then(function(h){if(!h.ok)throw new Error("media");return h.text()}).then(function(h){a({width:A.bestW||0,height:A.bestH||0,duration:C(h)})})}).catch(function(){a({width:0,height:0,duration:NaN})})})}return function(){n.forEach(function(i){i()}),n=[]}}var Wr="https://cdn.jsdelivr.net/npm/hls.js@1.6.11",Nr="(min-width: 768px)";function kn(r){if(!r.querySelector("[data-bunny-player-init]"))return;let n=null,t=null;if(window.Hls)n=Gt(r),t=Dn(r);else{let e=!1;return ft(Wr).catch(function(){}).then(function(){e||(n=Gt(r),t=Dn(r))}),function(){e=!0,t&&t(),n&&n()}}return function(){t&&t(),n&&n()}}function Dn(r){if(!r.querySelector("[data-mini-showreel-open]"))return function(){};var n=1,t="expo.inOut",e=999;let o="",s=!1,l,u,S,P,g,y,d="",i="",v="",a=(f,b=r)=>b.querySelector(f),p=f=>a(`[data-mini-showreel-lightbox="${f}"]`),x=f=>a(`[data-mini-showreel-player="${f}"]`),w=f=>f.closest("[data-mini-showreel-safearea]")||a("[data-mini-showreel-safearea]",f)||f,z=(f,b)=>{let X=f.width,W=X/b;return W>f.height&&(W=f.height,X=W*b),{left:f.left+(f.width-X)/2,top:f.top+(f.height-W)/2,width:X,height:W}},N=f=>{let b=w(f).getBoundingClientRect(),X=f.getBoundingClientRect(),W=X.width>0&&X.height>0?X.width/X.height:16/9;return z(b,W)},C=(f,b)=>gsap.set(f,{position:"fixed",left:b.left,top:b.top,width:b.width,height:b.height,margin:0,x:0,y:0});function U(f){o&&r.querySelectorAll(`[data-mini-showreel-lightbox="${o}"], [data-mini-showreel-player="${o}"]`).forEach(b=>b.setAttribute("data-mini-showreel-status",f))}function A(){i=(l==null?void 0:l.style.zIndex)||"",v=(u==null?void 0:u.style.zIndex)||"",l&&(l.style.zIndex=String(e)),u&&(u.style.zIndex=String(e))}function _(){l&&(l.style.zIndex=i),u&&(u.style.zIndex=v)}function h(f){let b=x(f);if(!b)return;let X=b.querySelector("[data-bunny-player-init]"),W=b.querySelector("video");if(W){if(X){let F=X.querySelector('[data-player-control="play"], [data-player-control="playpause"]');F&&(W.paused||W.ended)&&F.click();return}try{W.play()}catch(F){}}}function L(f){let b=x(f);if(!b)return;let X=b.querySelector("[data-bunny-player-init]"),W=b.querySelector("video");W&&(W.muted=!0,X&&X.setAttribute("data-player-muted","true"),(W.paused||W.ended)&&h(f))}function $(){_(),o="",s=!1,l=u=S=P=g=y=null,d="",i="",v="",pe.start()}function V(f){if(!f||s||(l=p(f),u=x(f),!l||!u)||(S=a("[data-mini-showreel-target]",l),!S))return;o=f,s=!0,pe.stop(),u.dataset.flipId=o,d=u.style.cssText||"",P=u.parentElement,g=u.nextSibling,A(),U("active"),h(o);let b=Flip.getState(u),X=N(S);l.appendChild(u),C(u,X),y=Flip.from(b,{duration:n,ease:t,absolute:!0,scale:!1})}function D(f){!s||!u||f&&f!==o||(L(o),U("not-active"),y&&y.kill(),y=Flip.fit(u,P,{duration:n,ease:t,scale:!1,onComplete:()=>{P.insertBefore(u,g),u.style.cssText=d,$()}}))}function j(){!s||!u||(y&&y.kill(),L(o),U("not-active"),P.insertBefore(u,g),u.style.cssText=d,$())}function oe(){!s||!u||!S||C(u,N(S))}function I(f){let b=f.target.closest("[data-mini-showreel-open]");b&&(f.preventDefault(),V(b.getAttribute("data-mini-showreel-open")||""))}function R(f){let b=f.target.closest("[data-mini-showreel-close]");b&&(f.preventDefault(),D(b.getAttribute("data-mini-showreel-close")||""))}function E(f){f.key==="Escape"&&D("")}let c=gsap.matchMedia();return c.add(Nr,function(){return r.addEventListener("click",I),document.addEventListener("click",R),window.addEventListener("keydown",E),window.addEventListener("resize",oe),function(){j(),r.removeEventListener("click",I),document.removeEventListener("click",R),window.removeEventListener("keydown",E),window.removeEventListener("resize",oe)}}),function(){c.revert(),j()}}var Ie=1920,_e=1080,Wt="#E5E5E5",Nt="#000000",In="http://www.w3.org/2000/svg";function Hn(r){let n=r.querySelector("[data-house]");if(!n)return;let t=document.createElementNS(In,"svg");t.setAttribute("viewBox",`0 0 ${Ie} ${_e}`),t.setAttribute("preserveAspectRatio","none"),t.setAttribute("aria-hidden","true"),t.style.cssText="display:block;width:100%;height:100%;";let e=(c,f)=>{let b=document.createElementNS(In,c);return b.setAttribute("fill",f),t.appendChild(b),b},o=e("polygon",Wt),s=e("polygon",Nt),l=e("rect",Nt),u=e("rect",Wt),S=e("rect",Wt),P=e("rect",Nt);[l,u,S,P].forEach(c=>c.setAttribute("shape-rendering","crispEdges")),n.appendChild(t);let g=(c,f,b,X,W)=>{c.setAttribute("x",f),c.setAttribute("y",b),c.setAttribute("width",Math.max(0,X)),c.setAttribute("height",Math.max(0,W))},y={x:Ie*(2/3),y:_e*(1/3)},d=.1,i=.9,v={x:y.x,y:y.y},a={x:y.x,y:y.y},p={x:y.x,y:y.y},x=!1,w=()=>gsap.to(p,{x:gsap.utils.random(Ie*.327,Ie*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:w}),z=()=>gsap.to(p,{y:gsap.utils.random(_e*.193,_e*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:z});w(),z();function N(){let c=gsap.utils.clamp(Ie*d,Ie*i,v.x),f=Ie-c,b=gsap.utils.clamp(_e*d,_e*i,v.y),X=_e-b;o.setAttribute("points",`0,${b} ${c},0 ${Ie},${b} ${Ie},${_e} 0,${_e}`),s.setAttribute("points",`${Ie},${b} ${c},0 ${c},${b}`),g(l,0,b,c,X);let W=c*.25,F=X*(2/3);g(u,c/2-W/2,b+X-F,W,F),g(S,c,b,f,X);let q=f*.5,k=X/3;g(P,c+f/2-q/2,b+X/2-k/2,q,k)}let C=.1,U=.03;function A(){let f=1-Math.pow(1-(x?C:U),gsap.ticker.deltaRatio(60)),b=x?a:p;v.x+=(b.x-v.x)*f,v.y+=(b.y-v.y)*f,N()}let _=(c,f)=>{let b=n.getBoundingClientRect();!b.width||!b.height||(a.x=gsap.utils.clamp(0,Ie,(c-b.left)/b.width*Ie),a.y=gsap.utils.clamp(0,_e,(f-b.top)/b.height*_e),x=!0)},h=()=>{x=!1},L=(c,f)=>{let b=n.getBoundingClientRect();c>=b.left&&c<=b.right&&f>=b.top&&f<=b.bottom?_(c,f):h()},V=window.matchMedia("(hover: hover) and (pointer: fine)").matches?Ne(L):null,D=c=>{let f=c.touches[0];f&&_(f.clientX,f.clientY)},j={passive:!0};n.addEventListener("touchstart",D,j),n.addEventListener("touchmove",D,j),n.addEventListener("touchend",h,j),n.addEventListener("touchcancel",h,j);let oe=!1,I=()=>{oe||(oe=!0,gsap.ticker.add(A))},R=()=>{oe&&(oe=!1,gsap.ticker.remove(A))},E=ScrollTrigger.create({trigger:n,start:"top bottom",end:"bottom top",onToggle:c=>c.isActive?I():R()});return N(),I(),function(){R(),E.kill(),gsap.killTweensOf(p),V&&V(),n.removeEventListener("touchstart",D,j),n.removeEventListener("touchmove",D,j),n.removeEventListener("touchend",h,j),n.removeEventListener("touchcancel",h,j),t.remove()}}var Xr="http://www.w3.org/2000/svg";var Yr=4.1343749999999995,$r="#AFAFAF",Kr="#000000",Zr=5e3,jr=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],Jr=0,Un=(r,n)=>{if(r<0||n<0||r>=20||n>=20)return!1;let t=20/2;return Math.hypot(r+.5-t,n+.5-t)<=t},Be=(r,n)=>{let t=document.createElementNS(Xr,r);return Object.keys(n).forEach(e=>t.setAttribute(e,n[e])),t};function _n(r){let n=r.querySelectorAll("[data-pulse-dots]");if(!n.length)return;let t=[];return n.forEach(e=>{let o="pulse-dots-liquid-"+ ++Jr;e.setAttribute("data-pulse-dots-paused","");let s=Be("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});s.style.setProperty("--pd-step",`${31.5}px`);let l=Be("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});l.append(Be("feGaussianBlur",{in:"SourceGraphic",stdDeviation:Yr.toFixed(2)}),Be("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let u=Be("defs",{});u.appendChild(l);let S=Be("rect",{width:1e3,height:1e3,fill:$r}),P=Be("g",{filter:`url(#${o})`,fill:Kr});for(let y=0;y<20;y++)for(let d=0;d<20;d++){if(!Un(d,y))continue;let i=jr.filter(w=>Un(d+w.dx,y+w.dy)),v=i[Math.floor(Math.random()*i.length)],a=185+d*31.5+27.5625/2,p=185+y*31.5+27.5625/2,x=Be("g",{transform:`rotate(${v.deg} ${a} ${p})`});x.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*Zr)}ms`),x.append(Be("circle",{class:"pulse-dots__dot is--first",cx:a,cy:p,r:27.5625/2}),Be("circle",{class:"pulse-dots__dot is--last",cx:a,cy:p,r:27.5625/2})),P.appendChild(x)}s.append(u,S,P),e.appendChild(s);let g=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:y=>e.toggleAttribute("data-pulse-dots-paused",!y.isActive)});e.toggleAttribute("data-pulse-dots-paused",!g.isActive),t.push(()=>{g.kill(),e.removeAttribute("data-pulse-dots-paused"),s.remove()})}),()=>t.forEach(e=>e())}var At=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,On=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Vn=`#version 300 es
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
}`,Bn=[`#version 300 es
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
}`],qn=`#version 300 es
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
}`,Gn=`#version 300 es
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
}fragColor = color;}`,Wn=`#version 300 es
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
}`,Nn=[`#version 300 es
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
fragColor = color;}`],Xn=[`#version 300 es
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
}`],Yn=`#version 300 es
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
}`;var Xt=60,eo=1.5,to=1,$n=150,Yt=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function Kn(r){let n=r.querySelector("[data-dots-fx]");if(!n||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=document.createElement("canvas");t.setAttribute("aria-hidden","true"),Object.assign(t.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.appendChild(t);let e=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){t.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),s=e.getExtension("KHR_parallel_shader_compile");function l(F,q){let k=e.createShader(F);return e.shaderSource(k,q),e.compileShader(k),k}let u=[];function S(F,q=On){let k=e.createProgram(),ne=l(e.VERTEX_SHADER,q),re=l(e.FRAGMENT_SHADER,F);e.attachShader(k,ne),e.attachShader(k,re),e.bindAttribLocation(k,0,"aVertexPosition"),e.bindAttribLocation(k,1,"aTextureCoord"),e.linkProgram(k);let se={p:k,v:ne,f:re,loc:{}};return u.push(se),se}function P(F){let{p:q,v:k,f:ne}=F;e.getProgramParameter(q,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(q),e.getShaderInfoLog(k),e.getShaderInfoLog(ne));let re=e.getProgramParameter(q,e.ACTIVE_UNIFORMS);for(let se=0;se<re;se++){let Z=e.getActiveUniform(q,se);F.loc[Z.name]=e.getUniformLocation(q,Z.name)}e.deleteShader(k),e.deleteShader(ne)}let g={bg:S(Vn,At),shapes:Bn.map(F=>S(F,qn)),trailSim:S(Wn,At),trail:S(Gn),blur:Nn.map(F=>S(F)),bloom:Xn.map(F=>S(F)),gmap:S(Yn,At)},y=e.createVertexArray();e.bindVertexArray(y);let d=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let v=[];function a(F,q,k=!1){let ne=e.createTexture();e.bindTexture(e.TEXTURE_2D,ne),k&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,F,q,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,F,q,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let re=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,re),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:ne,fb:re,w:F,h:q};return v.push(se),se}function p(){v.forEach(F=>{e.deleteTexture(F.tex),e.deleteFramebuffer(F.fb)}),v.length=0}function x(F,q,k,ne){e.useProgram(F.p);let re=q?q.w:t.width,se=q?q.h:t.height;e.bindFramebuffer(e.FRAMEBUFFER,q?q.fb:null),e.viewport(0,0,re,se);let Z=F.loc;Z.uMVMatrix&&e.uniformMatrix4fv(Z.uMVMatrix,!1,Yt),Z.uPMatrix&&e.uniformMatrix4fv(Z.uPMatrix,!1,Yt),Z.uTextureMatrix&&e.uniformMatrix4fv(Z.uTextureMatrix,!1,Yt),Z.uResolution&&e.uniform2f(Z.uResolution,re,se),Z.uArtboardResolution&&e.uniform2f(Z.uArtboardResolution,1920,1920),Z.uAspectRatio&&e.uniform1f(Z.uAspectRatio,1),Z.uMousePos&&e.uniform2f(Z.uMousePos,w.x,w.y),Z.uIsMask&&e.uniform1i(Z.uIsMask,0),Z.uParentTrackMouse&&e.uniform1f(Z.uParentTrackMouse,0);let Pe=0;Object.keys(k).forEach(he=>{Z[he]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,k[he].tex),e.uniform1i(Z[he],Pe),Pe++)}),Object.keys(ne||{}).forEach(he=>{if(!Z[he])return;let be=ne[he];Array.isArray(be)?e.uniform2f(Z[he],be[0],be[1]):e.uniform1f(Z[he],be)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let w={x:.5,y:.5},z={x:.5,y:.5},N=0,C=null,U=0;function A(){p();let F=Math.min(eo,window.devicePixelRatio||1),q=Math.max(1,Math.round(n.clientWidth*F)),k=Math.max(1,Math.round(n.clientHeight*F));t.width=q,t.height=k;let ne=Z=>[Math.max(1,Math.round(q*Z)),Math.max(1,Math.round(k*Z))];C={a:a(q,k),b:a(q,k),pp:[a(...ne(.5),!0),a(...ne(.5),!0)],trail:a(q,k),blur1:a(...ne(1)),blur2:a(...ne(1)),blur3:a(...ne(1)),blur4:a(...ne(1)),bth:a(...ne(1)),bd1:a(...ne(1)),bd2:a(...ne(1)),bs1:a(...ne(1)),bs2:a(...ne(1)),bloom:a(q,k)},x(g.bg,C.a,{});let re=C.a,se=C.b;g.shapes.forEach(Z=>{x(Z,se,{uBgTexture:re});let Pe=re;re=se,se=Pe}),C.base=re,U=0}function _(){if(!C)return;let F=C.pp[U],q=C.pp[1-U];x(g.trailSim,q,{uPingPongTexture:F},{uTime:N,uPreviousMousePos:[z.x,z.y]}),U=1-U,x(g.trail,C.trail,{uTexture:C.base,uPingPongTexture:q}),x(g.blur[0],C.blur1,{uTexture:C.trail}),x(g.blur[1],C.blur2,{uTexture:C.blur1}),x(g.blur[2],C.blur3,{uTexture:C.blur2}),x(g.blur[3],C.blur4,{uTexture:C.blur3});let k=C.blur4;x(g.bloom[0],C.bth,{uTexture:k}),x(g.bloom[1],C.bd1,{uTexture:C.bth}),x(g.bloom[2],C.bd2,{uTexture:C.bd1,uBgTexture:k}),x(g.bloom[3],C.bs1,{uTexture:C.bd2}),x(g.bloom[4],C.bs2,{uTexture:C.bs1,uBgTexture:k}),x(g.bloom[5],C.bloom,{uTexture:C.bs2,uBgTexture:k}),x(g.gmap,null,{uTexture:C.bloom},{uTime:0}),z.x=w.x,z.y=w.y}let h=$n,$=Ne((F,q)=>{let k=t.getBoundingClientRect();!k.width||!k.height||(w.x=(F-k.left)/k.width,w.y=1-(q-k.top)/k.height,h=0,I())}),V=null,D=0,j=!1;function oe(F){if(!j||h>=$n){V=null;return}if(V=requestAnimationFrame(oe),F-D<1e3/Xt-1)return;let q=D?Math.min(F-D,100):1e3/Xt;D=F,N+=to*(q/(1e3/Xt)),_(),h++}function I(){f&&j&&!V&&(z.x=w.x,z.y=w.y,D=0,V=requestAnimationFrame(oe))}let R=new IntersectionObserver(([F])=>{j=F.isIntersecting,j?I():V&&(cancelAnimationFrame(V),V=null)});R.observe(n);let E=null,c=new ResizeObserver(()=>{clearTimeout(E),E=setTimeout(()=>{f&&(A(),_())},60)});c.observe(n);let f=!1,b=null;function X(){b=null,u.forEach(P),f=!0,A(),_()}function W(){u.every(F=>e.getProgramParameter(F.p,s.COMPLETION_STATUS_KHR))?X():b=requestAnimationFrame(W)}return s?b=requestAnimationFrame(W):X(),function(){b&&cancelAnimationFrame(b),V&&cancelAnimationFrame(V),V=null,clearTimeout(E),R.disconnect(),c.disconnect(),$(),p(),u.forEach(k=>e.deleteProgram(k.p)),e.deleteBuffer(d),e.deleteBuffer(i),e.deleteVertexArray(y);let q=e.getExtension("WEBGL_lose_context");q&&q.loseContext(),t.remove()}}var no="#BBC0C8",ro="#FFFFFF";var $t='"Suisseintl Book", Arial, sans-serif';var Zn=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],oo=3,ao=1.325,mt=5,io=.4,jn=20,so=2;function Jn(r){let n=r.querySelectorAll("[data-text-rings]");if(!n.length)return;let t=[],e=gsap.parseEase("power1.inOut"),o=s=>{let l=(s%mt+mt)%mt/mt;return l<.4?1-e(l/.4):l<.6?0:e((l-.6)/.4)};return n.forEach(s=>{let l=(s.getAttribute("data-text")||"").trim();if(!l)return;let u=Array.from(Array(oo).fill(l).join(" ").toUpperCase()),S=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=document.createElement("canvas");P.setAttribute("aria-hidden","true"),Object.assign(P.style,{display:"block",width:"100%",height:"100%"}),s.appendChild(P);let g=P.getContext("2d"),y=[],d=0,i=new Map,v=2;function a(){g.font=`24px ${$t}`,y=u.map(D=>g.measureText(D).width),d=(3363-y.reduce((D,j)=>D+j,0))/(u.length-1)}let p=null;function x(){i=new Map,g.font=`24px ${$t}`;let V=24,D=24*.35,j=[...new Set(u)].filter(E=>E!==" ").map(E=>({ch:E,w:g.measureText(E).width})),oe=Math.ceil((V+D+v*2)*w),I=0;j.forEach(E=>{E.sx=I,E.sw=Math.ceil((E.w+v*2)*w),I+=E.sw+2}),p=document.createElement("canvas"),p.width=Math.max(1,I),p.height=Math.max(1,oe);let R=p.getContext("2d");R.font=`${24*w}px ${$t}`,R.fillStyle=ro,R.textBaseline="alphabetic",j.forEach(E=>{R.fillText(E.ch,E.sx+v*w,(v+V)*w),i.set(E.ch,{sx:E.sx,sw:E.sw,x:-E.w/2-v,y:-V-v,w:E.sw/w,h:oe/w})})}let w=1;function z(){let V=Math.min(so,window.devicePixelRatio||1),D=s.clientWidth;P.width=Math.max(1,Math.round(D*V)),P.height=Math.max(1,Math.round(s.clientHeight*V)),w=P.width/1920}let N=0;function C(){g.setTransform(1,0,0,1,0,0),g.fillStyle=no,g.fillRect(0,0,P.width,P.height);let V=S?0:e(N%jn/jn)*Math.PI*2;Zn.forEach((D,j)=>{let oe=Zn.length-1-j,I=S?0:o(N-mt+oe*io),R=d+I*ao*24,E=2*Math.PI*D.r,c=D.start*Math.PI/180+V,f=0;for(let b=0;b<u.length;b++){let X=y[b];if(f+X>E)break;let W=i.get(u[b]);if(W){let F=c+(f+X/2)/D.r,q=Math.cos(F),k=Math.sin(F);g.setTransform(-k*w,q*w,-q*w,-k*w,(960+D.r*q)*w,(960+D.r*k)*w),g.drawImage(p,W.sx,0,W.sw,p.height,W.x,W.y,W.w,W.h)}f+=X+R}})}let U=(V,D)=>{N+=D/1e3,C()},A=!1,_=()=>{!A&&!S&&(A=!0,gsap.ticker.add(U))},h=()=>{A&&(A=!1,gsap.ticker.remove(U))},L=new ResizeObserver(()=>{z(),x(),C()});L.observe(s),z(),a(),x(),C(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{a(),x(),C()});let $=ScrollTrigger.create({trigger:s,start:"top bottom",end:"bottom top",onToggle:V=>V.isActive?_():h()});$.isActive&&_(),t.push(()=>{h(),$.kill(),L.disconnect(),P.remove()})}),()=>t.forEach(s=>s())}var Qe={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},Qn=r=>{let n=Math.sin(r*127.1+311.7)*43758.5453;return n-Math.floor(n)},lo=r=>{let n=Math.floor(r),t=r-n,e=t*t*(3-2*t);return Qn(n)*(1-e)+Qn(n+1)*e};function er(r){let n=r.querySelector("[data-type-field]");if(!n||!window.matchMedia("(min-width: 992px)").matches)return;let t=n.getAttribute("data-text");if(!t||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=n.parentElement,o=[],s=null,l=0,u=18,S=0,P=0,g=0,y=-1e5,d=-1e5,i=!1,v=!1;function a(){s&&s.revert(),n.textContent="";let h=getComputedStyle(n);l=parseFloat(h.paddingTop),u=parseFloat(h.lineHeight),S=n.offsetHeight;let L=Math.max(1,Math.floor((S-l-parseFloat(h.paddingBottom))/u)),$=document.createDocumentFragment();for(let V=0;V<L;V++){let D=document.createElement("div");D.className="type-field__row",D.textContent=t,$.appendChild(D)}n.appendChild($),n.setAttribute("aria-hidden","true"),s=SplitText.create(n.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...n.children].map((V,D)=>({chars:V.querySelectorAll(".type-field__char"),cur:o[D]?o[D].cur:0,drawn:0}))}})}function p(h){let L=Math.max(0,Math.min(h.chars.length,Math.round(h.cur)));if(L===h.drawn)return;let $=Math.min(L,h.drawn),V=Math.max(L,h.drawn);for(let D=$;D<V;D++)h.chars[D].style.visibility=D<L?"visible":"hidden";h.drawn=L}function x(h,L){if(!o.length)return;let $=Math.min(L,50)/16.667,V=E=>1-Math.pow(1-E,$),D=pe.scroll,j=Math.min(Math.max(P-D,0),g-D-S);d+=(y-j-l-d)*V(Qe.followEase);let oe=Math.floor(d/u),I=D*.004,R=i&&y>=P-D&&y<=g-D;for(let E=0;E<o.length;E++){let c=o[E],f=c.chars.length,b=Math.abs(E-oe),X=0;if(R){if(b===0)X=f;else if(b<=Qe.radius){let W=1-b/(Qe.radius+1);X=1+Math.min(Qe.maxSide,W*(1-Qe.ragged/2+Qe.ragged*lo(E*1.3+I)))*(f-1)}}c.cur+=(X-c.cur)*V(Qe.ease),p(c)}}function w(){v||(gsap.ticker.add(x),v=!0)}function z(){v&&(gsap.ticker.remove(x),v=!1)}let N=Ne((h,L)=>{d<-1e4&&(d=L),y=L,i=!0}),C=()=>{i=!1};document.documentElement.addEventListener("mouseleave",C),a();let U=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(h){P=h.start+window.innerHeight,g=h.end},onToggle(h){h.isActive?w():z()}});U.isActive&&w();let A,_=()=>{clearTimeout(A),A=setTimeout(()=>{Math.floor((n.offsetHeight-l-parseFloat(getComputedStyle(n).paddingBottom))/u)!==o.length&&(a(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",_),function(){z(),clearTimeout(A),N(),document.documentElement.removeEventListener("mouseleave",C),window.removeEventListener("resize",_),U.kill(),s&&s.revert(),n.textContent="",n.removeAttribute("aria-hidden")}}var tr={duration:.5,ease:"power3"};function nr(r){let n=r.querySelectorAll("[data-cursor-label]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];if(n.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let s=gsap.quickTo(o,"x",tr),l=gsap.quickTo(o,"y",tr),u=0,S=0,P=!1,g=new ResizeObserver(()=>{u=o.offsetWidth,S=o.offsetHeight});g.observe(o),u=o.offsetWidth,S=o.offsetHeight;let d=Ne((v,a)=>{let p=e.getBoundingClientRect();if(!(v>=p.left&&v<=p.right&&a>=p.top&&a<=p.bottom)){P&&(P=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let w=gsap.utils.clamp(0,Math.max(0,p.width-u),v-p.left-u/2),z=gsap.utils.clamp(0,Math.max(0,p.height-S),a-p.top-S/2);if(!P){P=!0,s(w,w),l(z,z),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}s(w),l(z)}),i=()=>{P&&(P=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",i),t.push(()=>{d(),document.documentElement.removeEventListener("mouseleave",i),g.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!t.length)return()=>t.forEach(e=>e())}var co=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],uo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],vo="#FFFFFF";var rr="power3.out";function or(r){let n=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!n.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=[];return n.forEach(e=>{let o=[],s=[],l=[];function u(){if(s.length&&s[0].isConnected)return;let y=e.querySelectorAll(":scope > div > div");o=(y.length?[...y]:[e]).map(i=>SplitText.create(i,{type:"chars"})),s=o.flatMap(i=>i.chars),l=y.length?[...e.children].map(i=>({el:i,overflow:i.style.overflow})):[],s.forEach(i=>{i.dataset.orig=i.textContent})}function S(y){y.textContent=y.dataset.orig,y.style.border=""}let P=()=>{u(),l.forEach(d=>{d.el.style.overflow="visible"});let y=(s.length-1)/2;s.forEach((d,i)=>{gsap.to(d,{color:vo,ease:rr,duration:.3,delay:Math.abs(i-y)*.03,overwrite:"auto",onStart:()=>{let v=gsap.utils.random(["0","1"]),a=gsap.utils.random(["0","1","2"]);v==1&&(d.textContent=gsap.utils.random(uo)),a==1&&(d.style.border=`1px solid ${gsap.utils.random(co)}`)}})})},g=()=>{if(!s.length)return;let y=getComputedStyle(e).color,d=(s.length-1)/2;l.forEach(i=>{i.el.style.overflow=i.overflow}),s.forEach((i,v)=>{gsap.to(i,{color:y,ease:rr,duration:.3,delay:Math.abs(v-d)*.03,overwrite:"auto",onStart:()=>S(i)})})};e.addEventListener("mouseenter",P),e.addEventListener("mouseleave",g),t.push(()=>{e.removeEventListener("mouseenter",P),e.removeEventListener("mouseleave",g),gsap.killTweensOf(s),o.forEach(y=>y.revert()),o=[],s=[],l=[]})}),()=>t.forEach(e=>e())}function Kt(r,n){let t=null;le(mn(r)),le(Hn(r)),le(or(r)),le(zn(r)),le(Sn(r)),le(hn(r)),le(kn(r));let e=document.querySelector("[data-load-wrap]");return e&&(t=n&&!sessionStorage.getItem("visited")?gn(r):null,t?le(function(){t.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),le(yn(r)),le(Pn(r)),le(yt(r)),bt(r),le(En(r)),t}function Ct(r){if(le(Ln(r)),le(Cn(r)),r.querySelector("[data-flip-element]")){let n=gsap.matchMedia();n.add("(min-width: 992px)",()=>wn(r)),le(()=>n.revert())}le(nt(r.querySelector("[data-type-field]"),()=>er(r))),le(nr(r)),le(nt(r.querySelector("[data-pulse-dots]"),()=>_n(r))),le(Kn(r)),le(Jn(r)),ScrollTrigger.sort()}var fo={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Mt(r){var n=[];return r.querySelectorAll("[data-split]").forEach(function(t){var e=t.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(t,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,onSplit:function(s){gsap.set(t,{autoAlpha:1});var l=fo[e],u={yPercent:110,duration:l.duration,stagger:l.stagger,ease:"expo.out"};return t._splitInVP===void 0&&(t._splitInVP=ScrollTrigger.isInViewport(t)),t._splitInVP?u.delay=.5:u.scrollTrigger={trigger:t,start:"clamp(top 75%)",once:!0},gsap.from(s[e],u)}}))}),function(){n.forEach(function(t){t.revert()})}}var cr=wr(ar());var ir=window.matchMedia("(prefers-reduced-motion: reduce)"),Jt=.9;function sr(r){let n=document.querySelector("[data-transition-wrap]"),t=n&&n.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{r.remove(),n&&gsap.set(n,{clearProps:"zIndex"})}});return ir.matches||!t?e.set(r,{autoAlpha:0}):(e.set(n,{zIndex:2}),e.fromTo(t,{autoAlpha:0},{autoAlpha:xt,duration:Jt,ease:Ve},0),e.fromTo(r,{y:"0vh"},{y:"-25vh",duration:Jt,ease:Ve},0),e.set(t,{autoAlpha:0}),e)}function Qt(r,n,t="100vh"){let e=gsap.timeline();return ir.matches?e.set(r,{autoAlpha:1}):(e.set(r,{zIndex:3},0),e.fromTo(r,{y:t},{y:"0vh",duration:Jt,ease:Ve},0)),e.add("pageReady"),e.call(function(){gsap.set(r,{clearProps:"zIndex"}),n(r)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function en(r,n,t){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");return e&&gsap.set(e,{zIndex:2}),gsap.set(r,{position:"relative"}),Qt(r,n,t).then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var et=null,tn=!1;function nn(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),pe.scrollTo(0,{immediate:!0,force:!0}),pe.resize()}var lr={sync:!0,beforeLeave(){tn=Ht({keepCurtain:!0}),pe.stop(),et||(et=It())},beforeEnter(r){et||(et=It()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),cn(),Kt(r.next.container,!1)},leave(r){return sr(r.current.container,r.next.container)},enter(r){return tn&&(an(),tn=!1),le(Mt(r.next.container)),Qt(r.next.container,nn)},afterLeave(){et&&(et(),et=null)},afterEnter(r){un(r),Ct(r.next.container),pe.start(),ScrollTrigger.refresh()}};document.addEventListener("DOMContentLoaded",function(){barba.use(cr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let n=new URL(r.href,location.href);return!!n.hash&&n.pathname===location.pathname},transitions:[{name:"default",...lr,once(r){let n=document.querySelector("[data-menu-status]");sn(),ln(),n&&(bt(n),yt(n)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let t=r.next.container,e=Kt(t,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");le(Mt(t)),en(t,function(s){nn(s),Ct(s),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),pe.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(pe.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),le(Mt(t)),en(t,function(o){nn(o),Ct(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),pe.start()})})})}))}},{name:"self",...lr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();
//# sourceMappingURL=app.js.map
