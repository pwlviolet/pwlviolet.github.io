var L=Object.defineProperty;var I=(g,u,t)=>u in g?L(g,u,{enumerable:!0,configurable:!0,writable:!0,value:t}):g[u]=t;var a=(g,u,t)=>(I(g,typeof u!="symbol"?u+"":u,t),t);import{an as R,ad as f,aA as A,a_ as M,as as z,Y as P,a$ as T,Z as d,aP as U,ay as v,aQ as x,ao as k,cm as O,b7 as B,b6 as _,b4 as q,a0 as E,b1 as X,a4 as Y,a8 as W,a6 as N,ae as V,af as Z,aE as G,cn as H,aJ as j,bl as K,a9 as Q,aI as $}from"./index-81221b28.js";const b=36,y=900,w=12,C={low:{strands:14,droplets:260,emission:22},medium:{strands:24,droplets:520,emission:36},high:{strands:36,droplets:900,emission:52}},J=`
attribute vec3 iOrigin;
attribute vec3 iColor;
attribute vec4 iShape;
attribute vec4 iLife;

uniform float uTime;

varying vec3 vColor;
varying float vSide;
varying float vT;
varying float vStrength;
varying float vProgress;
varying float vFade;
varying float vSeed;

void main() {
    float side = position.x;
    float t = position.y;
    float height = iShape.x;
    float width = iShape.y;
    float seed = iShape.z;
    float strength = iShape.w;
    float progress = iLife.x;
    float fade = iLife.y;

    // Two frequencies create a stable large bend and a smaller turbulent curl.
    float bend = sin(t * 8.5 + uTime * 1.85 + seed) * 0.18;
    bend += sin(t * 21.0 - uTime * 2.6 + seed * 2.37) * 0.065;
    bend += sin(t * 43.0 + uTime * 1.2 + seed * 0.71) * 0.022;
    float depthCurl = cos(t * 12.0 - uTime * 1.45 + seed * 1.3) * 0.12;
    depthCurl += sin(t * 31.0 + uTime * 1.1 + seed) * 0.035;

    // The ribbon becomes thinner at the source, at the head and during breakup.
    float sourceOpen = smoothstep(0.0, 0.08, t);
    float headTaper = 1.0 - smoothstep(max(0.0, progress - 0.16), progress, t);
    float breathing = 0.72 + 0.28 * sin(t * 29.0 - uTime * 4.0 + seed);
    float localWidth = width * sourceOpen * (0.62 + breathing * 0.38);
    localWidth *= mix(0.32, 1.0, headTaper);

    vec3 center = iOrigin + vec3(bend * strength, t * height, depthCurl * strength);
    vec4 mvPosition = modelViewMatrix * vec4(center, 1.0);

    // Expand in view space so each strip always faces the camera.
    mvPosition.x += side * localWidth;
    gl_Position = projectionMatrix * mvPosition;

    vColor = iColor;
    vSide = side;
    vT = t;
    vStrength = strength;
    vProgress = progress;
    vFade = fade;
    vSeed = seed;
}
`,tt=`
uniform float uTime;
uniform float uGlow;

varying vec3 vColor;
varying float vSide;
varying float vT;
varying float vStrength;
varying float vProgress;
varying float vFade;
varying float vSeed;

float hash(float n) {
    return fract(sin(n) * 43758.5453123);
}

void main() {
    float edge = 1.0 - abs(vSide);
    float halo = pow(max(edge, 0.0), 1.35);
    float core = pow(max(edge, 0.0), 8.0);

    // A moving density field breaks the ideal ribbon into fluid-like islands.
    float densityA = sin(vT * 47.0 - uTime * 7.0 + vSeed * 3.0);
    float densityB = sin(vT * 91.0 + uTime * 4.1 + vSeed * 7.0);
    float density = 0.72 + densityA * 0.18 + densityB * 0.10;
    density += (hash(floor(vT * 34.0) + vSeed) - 0.5) * 0.16;

    float reveal = 1.0 - smoothstep(vProgress - 0.035, vProgress + 0.025, vT);
    float head = smoothstep(vProgress - 0.12, vProgress, vT) * reveal;
    float source = smoothstep(0.0, 0.035, vT);
    float topBreakup = 1.0 - smoothstep(0.82, 1.0, vT);
    float alpha = (halo * 0.36 + core * 0.82) * density * reveal * source * vFade;
    alpha *= mix(topBreakup, 1.0, 1.0 - smoothstep(0.78, 1.0, vProgress));

    vec3 whiteCore = mix(vColor, vec3(0.86, 0.98, 1.0), 0.82);
    vec3 color = vColor * (0.75 + uGlow * 0.65);
    color += whiteCore * core * (1.4 + head * 1.8) * uGlow;
    color += vColor * halo * 0.65;

    if (alpha < 0.012) discard;
    gl_FragColor = vec4(color, alpha);
}
`,et=`
attribute float aSize;
attribute vec3 aColor;
attribute float aAlpha;

varying vec3 vColor;
varying float vAlpha;

void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (900.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
    vColor = aColor;
    vAlpha = aAlpha;
}
`,it=`
varying vec3 vColor;
varying float vAlpha;

void main() {
    vec2 p = gl_PointCoord - 0.5;
    float radius = length(p);
    if (radius > 0.5) discard;
    float soft = 1.0 - smoothstep(0.22, 0.5, radius);
    float rim = smoothstep(0.24, 0.42, radius) * (1.0 - smoothstep(0.42, 0.5, radius));
    vec3 color = vColor * (0.8 + soft * 1.6) + vec3(0.72, 0.95, 1.0) * rim;
    gl_FragColor = vec4(color, (soft * 0.72 + rim) * vAlpha);
}
`,ot=`
attribute float aSize;
attribute vec3 aColor;
attribute float aAlpha;

varying vec3 vColor;
varying float vAlpha;

void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (820.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
    vColor = aColor;
    vAlpha = aAlpha;
}
`,rt=`
varying vec3 vColor;
varying float vAlpha;

void main() {
    vec2 p = gl_PointCoord - 0.5;
    p.y *= 2.8;
    float d = length(p);
    if (d > 0.5) discard;
    float glow = pow(1.0 - smoothstep(0.0, 0.5, d), 2.0);
    gl_FragColor = vec4(vColor * (1.4 + glow * 2.5), glow * vAlpha);
}
`;class at extends R{constructor(){super();a(this,"strandStates");a(this,"dropletStates");a(this,"impactStates");a(this,"ribbonGeometry");a(this,"ribbonMaterial");a(this,"ribbons");a(this,"originAttribute");a(this,"ribbonColorAttribute");a(this,"shapeAttribute");a(this,"lifeAttribute");a(this,"dropletGeometry");a(this,"dropletMaterial");a(this,"droplets");a(this,"dropletPositions",new Float32Array(y*3));a(this,"dropletColors",new Float32Array(y*3));a(this,"dropletSizes",new Float32Array(y));a(this,"dropletAlphas",new Float32Array(y));a(this,"impactGeometry");a(this,"impactMaterial");a(this,"impacts");a(this,"impactPositions",new Float32Array(w*3));a(this,"impactColors",new Float32Array(w*3));a(this,"impactSizes",new Float32Array(w));a(this,"impactAlphas",new Float32Array(w));a(this,"elapsed",0);a(this,"quality","medium");a(this,"glow",1.2);this.name="LuminousFluidColumns",this.strandStates=Array.from({length:b},()=>({active:!1,age:0,life:1,originX:0,originZ:0,height:4,width:.2,seed:0,strength:1,color:new f,emissionCarry:0})),this.dropletStates=Array.from({length:y},()=>({active:!1,age:0,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,size:.05,color:new f})),this.impactStates=Array.from({length:w},()=>({active:!1,age:0,life:1,x:0,z:0,strength:1,color:new f}));const t=this.createRibbonGeometry(68);this.ribbonGeometry=t.geometry,this.originAttribute=t.origin,this.ribbonColorAttribute=t.color,this.shapeAttribute=t.shape,this.lifeAttribute=t.life,this.ribbonMaterial=new A({uniforms:{uTime:{value:0},uGlow:{value:this.glow}},vertexShader:J,fragmentShader:tt,transparent:!0,depthWrite:!1,depthTest:!0,blending:M,side:z}),this.ribbons=new P(this.ribbonGeometry,this.ribbonMaterial),this.ribbons.frustumCulled=!1,this.ribbons.renderOrder=5,this.add(this.ribbons),this.dropletGeometry=this.createPointGeometry(this.dropletPositions,this.dropletColors,this.dropletSizes,this.dropletAlphas),this.dropletMaterial=new A({vertexShader:et,fragmentShader:it,transparent:!0,depthWrite:!1,blending:M}),this.droplets=new T(this.dropletGeometry,this.dropletMaterial),this.droplets.frustumCulled=!1,this.droplets.renderOrder=6,this.add(this.droplets),this.impactGeometry=this.createPointGeometry(this.impactPositions,this.impactColors,this.impactSizes,this.impactAlphas),this.impactMaterial=new A({vertexShader:ot,fragmentShader:rt,transparent:!0,depthWrite:!1,depthTest:!0,blending:M}),this.impacts=new T(this.impactGeometry,this.impactMaterial),this.impacts.frustumCulled=!1,this.impacts.renderOrder=4,this.add(this.impacts)}setQuality(t){this.quality=t}setGlow(t){this.glow=t,this.ribbonMaterial.uniforms.uGlow.value=t}trigger(t){const o=C[this.quality],i=d.clamp(t.strength??1,.45,1.8),r=t.height??d.randFloat(3.5,5.2),e=new f(t.color),n=this.quality==="low"?2:3;for(let l=0;l<n;l+=1){const s=this.findFreeStrand(o.strands);if(!s)break;const h=l>0;s.active=!0,s.age=h?-l*.035:0,s.life=d.randFloat(2.7,4.1),s.originX=t.x+(h?d.randFloatSpread(.22):0),s.originZ=d.randFloatSpread(.13),s.height=r*(h?d.randFloat(.68,.9):1),s.width=(h?.13:.24)*i,s.seed=Math.random()*100,s.strength=i*(h?.72:1),s.color.copy(e).offsetHSL(d.randFloatSpread(.025),0,0),s.emissionCarry=0}const p=this.impactStates.find(l=>!l.active)??this.impactStates.reduce((l,s)=>s.age>l.age?s:l);p.active=!0,p.age=0,p.life=.72,p.x=t.x,p.z=0,p.strength=i,p.color.copy(e),this.spawnBurst(t.x,.08,0,e,Math.round(18*i))}update(t){this.elapsed+=t,this.ribbonMaterial.uniforms.uTime.value=this.elapsed,this.updateStrands(t),this.updateDroplets(t),this.updateImpacts(t)}getActiveCounts(){return{columns:this.strandStates.reduce((t,o)=>t+Number(o.active),0),droplets:this.dropletStates.reduce((t,o)=>t+Number(o.active),0)}}dispose(){this.ribbonGeometry.dispose(),this.ribbonMaterial.dispose(),this.dropletGeometry.dispose(),this.dropletMaterial.dispose(),this.impactGeometry.dispose(),this.impactMaterial.dispose(),this.clear()}createRibbonGeometry(t){const o=new Float32Array((t+1)*2*3),i=[];let r=0;for(let h=0;h<=t;h+=1){const c=h/t;if(o[r++]=-1,o[r++]=c,o[r++]=0,o[r++]=1,o[r++]=c,o[r++]=0,h<t){const m=h*2;i.push(m,m+1,m+2,m+1,m+3,m+2)}}const e=new U;e.setAttribute("position",new v(o,3)),e.setIndex(i);const n=new x(new Float32Array(b*3),3),p=new x(new Float32Array(b*3),3),l=new x(new Float32Array(b*4),4),s=new x(new Float32Array(b*4),4);return e.setAttribute("iOrigin",n),e.setAttribute("iColor",p),e.setAttribute("iShape",l),e.setAttribute("iLife",s),e.instanceCount=0,{geometry:e,origin:n,color:p,shape:l,life:s}}createPointGeometry(t,o,i,r){const e=new k;return e.setAttribute("position",new v(t,3)),e.setAttribute("aColor",new v(o,3)),e.setAttribute("aSize",new v(i,1)),e.setAttribute("aAlpha",new v(r,1)),e.setDrawRange(0,0),e}findFreeStrand(t){for(let i=0;i<t;i+=1)if(!this.strandStates[i].active)return this.strandStates[i];let o=this.strandStates[0];for(let i=1;i<t;i+=1)this.strandStates[i].age>o.age&&(o=this.strandStates[i]);return o}updateStrands(t){const o=C[this.quality];let i=0;for(let r=0;r<o.strands;r+=1){const e=this.strandStates[r];if(!e.active||(e.age+=t,e.age<0))continue;if(e.age>=e.life){e.active=!1;continue}const n=e.age/e.life,p=d.clamp(e.age*.9,0,1),l=d.smoothstep(e.age,0,.16),s=1-d.smoothstep(n,.68,1),h=l*s;this.originAttribute.setXYZ(i,e.originX,.035,e.originZ),this.ribbonColorAttribute.setXYZ(i,e.color.r,e.color.g,e.color.b),this.shapeAttribute.setXYZW(i,e.height,e.width,e.seed,e.strength),this.lifeAttribute.setXYZW(i,p,h,n,0),i+=1,e.emissionCarry+=t*o.emission*e.strength;const c=Math.min(4,Math.floor(e.emissionCarry));if(e.emissionCarry-=c,c>0){const m=Math.min(.96,p)*e.height;for(let F=0;F<c;F+=1){const D=Math.random()<.6?d.randFloat(.08,Math.max(.12,m)):m;this.spawnDroplet(e.originX,D,e.originZ,e.color,e.strength)}}}this.ribbonGeometry.instanceCount=i,this.originAttribute.needsUpdate=!0,this.ribbonColorAttribute.needsUpdate=!0,this.shapeAttribute.needsUpdate=!0,this.lifeAttribute.needsUpdate=!0}spawnBurst(t,o,i,r,e){for(let n=0;n<e;n+=1)this.spawnDroplet(t,o,i,r,d.randFloat(.8,1.35),!0)}spawnDroplet(t,o,i,r,e,n=!1){const p=C[this.quality].droplets;let l;for(let s=0;s<p;s+=1)if(!this.dropletStates[s].active){l=this.dropletStates[s];break}l&&(l.active=!0,l.age=0,l.life=d.randFloat(.85,1.75),l.x=t+d.randFloatSpread(n?.34:.28),l.y=o+d.randFloatSpread(.18),l.z=i+d.randFloatSpread(.28),l.vx=d.randFloatSpread(n?1.2:.48)*e,l.vy=d.randFloat(n?1.2:.35,n?2.9:1.45)*e,l.vz=d.randFloatSpread(n?.85:.4),l.size=d.randFloat(.022,n?.075:.055)*e,l.color.copy(r).offsetHSL(d.randFloatSpread(.018),0,.04))}updateDroplets(t){const o=C[this.quality].droplets;let i=0;for(let r=0;r<o;r+=1){const e=this.dropletStates[r];if(!e.active)continue;if(e.age+=t,e.age>=e.life||e.y>5.8){e.active=!1;continue}const n=Math.exp(-t*.65);e.vx=e.vx*n+Math.sin(this.elapsed*4+r)*t*.11,e.vy=e.vy*n+t*.28,e.vz*=n,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t;const p=e.age/e.life,l=(1-d.smoothstep(p,.55,1))*d.smoothstep(e.age,0,.08),s=i*3;this.dropletPositions[s]=e.x,this.dropletPositions[s+1]=e.y,this.dropletPositions[s+2]=e.z,this.dropletColors[s]=e.color.r,this.dropletColors[s+1]=e.color.g,this.dropletColors[s+2]=e.color.b,this.dropletSizes[i]=e.size,this.dropletAlphas[i]=l,i+=1}this.dropletGeometry.setDrawRange(0,i),this.markPointAttributesDirty(this.dropletGeometry)}updateImpacts(t){let o=0;for(const i of this.impactStates){if(!i.active)continue;if(i.age+=t,i.age>=i.life){i.active=!1;continue}const r=i.age/i.life,e=1-d.smoothstep(r,.3,1),n=o*3;this.impactPositions[n]=i.x,this.impactPositions[n+1]=.055,this.impactPositions[n+2]=i.z,this.impactColors[n]=i.color.r,this.impactColors[n+1]=i.color.g,this.impactColors[n+2]=i.color.b,this.impactSizes[o]=(.2+r*.75)*i.strength,this.impactAlphas[o]=e,o+=1}this.impactGeometry.setDrawRange(0,o),this.markPointAttributesDirty(this.impactGeometry)}markPointAttributesDirty(t){t.getAttribute("position").needsUpdate=!0,t.getAttribute("aColor").needsUpdate=!0,t.getAttribute("aSize").needsUpdate=!0,t.getAttribute("aAlpha").needsUpdate=!0}}const st=["a","s","d","f","j","k","l",";"],S=[-3.15,-2.25,-1.35,-.45,.45,1.35,2.25,3.15],nt=[2152703,2653695,2537983,8019199,3267839,4484607,11226623,7034367];class ht extends O{constructor(){super(...arguments);a(this,"controls",null);a(this,"fluid",null);a(this,"hud",null);a(this,"status",null);a(this,"autoButton",null);a(this,"rendererSnapshot",null);a(this,"lastFrameTime",performance.now());a(this,"autoElapsed",0);a(this,"statusElapsed",0);a(this,"autoPlay",!0);a(this,"quality","medium");a(this,"glow",1.2);a(this,"containerPosition","");a(this,"raycaster",new B);a(this,"pointer",new _);a(this,"interactionPlane",new q(new E(0,0,1),0));a(this,"hitPoint",new E);a(this,"pointerDownClient",null);a(this,"onPointerDown",t=>{const o=t.target;o!=null&&o.closest("[data-fluid-ui]")||(this.pointerDownClient={x:t.clientX,y:t.clientY})});a(this,"onPointerUp",t=>{if(!this.renderer||!this.container)return;const o=t.target;if(o!=null&&o.closest("[data-fluid-ui]")||!this.pointerDownClient)return;const i=Math.hypot(t.clientX-this.pointerDownClient.x,t.clientY-this.pointerDownClient.y);if(this.pointerDownClient=null,i>5)return;const r=this.renderer.domElement.getBoundingClientRect();if(this.pointer.x=(t.clientX-r.left)/r.width*2-1,this.pointer.y=-((t.clientY-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),!this.raycaster.ray.intersectPlane(this.interactionPlane,this.hitPoint))return;const e=this.findNearestSource(this.hitPoint.x);this.triggerSource(e,1.15)});a(this,"onKeyDown",t=>{if(t.repeat)return;const o=t.target;if(o!=null&&o.matches('input, textarea, select, [contenteditable="true"]'))return;const i=st.indexOf(t.key.toLowerCase());i<0||(t.preventDefault(),this.triggerSource(i,1.25))})}async onInit(t){var o,i;t==null||t(10),this.configureRenderer(),this.scene.background=new f(66573),this.scene.fog=new X(132884,.047),this.camera=new Y(48,Math.max(1,((o=this.container)==null?void 0:o.clientWidth)??1)/Math.max(1,((i=this.container)==null?void 0:i.clientHeight)??1),.05,80),this.camera.position.set(0,3.25,9.4),this.camera.lookAt(0,2.25,0),t==null||t(25),this.createStage(),this.fluid=new at,this.scene.add(this.fluid),t==null||t(55),this.renderer&&(this.controls=new W(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.target.set(0,2.25,0),this.controls.minDistance=5.4,this.controls.maxDistance=14,this.controls.minPolarAngle=.62,this.controls.maxPolarAngle=1.48,this.controls.enablePan=!1,this.renderer.domElement.addEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.addEventListener("pointerup",this.onPointerUp)),window.addEventListener("keydown",this.onKeyDown),this.createHud(),this.triggerSource(1,1.05),this.triggerSource(4,1.25),this.triggerSource(6,.9),this.lastFrameTime=performance.now(),t==null||t(100)}update(){var i,r;const t=performance.now(),o=Math.min((t-this.lastFrameTime)/1e3,.05);if(this.lastFrameTime=t,(i=this.controls)==null||i.update(),(r=this.fluid)==null||r.update(o),this.autoPlay&&(this.autoElapsed+=o,this.autoElapsed>=.52)){this.autoElapsed%=.52;const e=Math.floor(Math.random()*S.length);this.triggerSource(e,d.randFloat(.72,1.28))}if(this.statusElapsed+=o,this.statusElapsed>=.25&&this.status&&this.fluid){this.statusElapsed=0;const e=this.fluid.getActiveCounts();this.status.textContent=`${e.columns} STRANDS · ${e.droplets} DROPLETS · ${this.quality.toUpperCase()}`}}onDebug(t){const o={autoPlay:this.autoPlay,quality:this.quality,glow:this.glow,burst:()=>this.triggerChord()},i=t.addFolder("Luminous Fluid");i.add(o,"autoPlay").name("Auto play").onChange(r=>{this.setAutoPlay(r)}),i.add(o,"quality",["low","medium","high"]).name("Quality").onChange(r=>{var e;this.quality=r,(e=this.fluid)==null||e.setQuality(r)}),i.add(o,"glow",.5,2.2).name("Glow").onChange(r=>{var e;this.glow=r,(e=this.fluid)==null||e.setGlow(r)}),i.add(o,"burst").name("Trigger chord")}destroy(){var t,o,i,r,e;window.removeEventListener("keydown",this.onKeyDown),(t=this.renderer)==null||t.domElement.removeEventListener("pointerdown",this.onPointerDown),(o=this.renderer)==null||o.domElement.removeEventListener("pointerup",this.onPointerUp),(i=this.controls)==null||i.dispose(),this.controls=null,(r=this.hud)==null||r.remove(),this.hud=null,this.status=null,this.autoButton=null,(e=this.fluid)==null||e.dispose(),this.fluid=null,this.container&&(this.container.style.position=this.containerPosition),this.restoreRenderer(),super.destroy()}configureRenderer(){this.renderer&&(this.rendererSnapshot={pixelRatio:this.renderer.getPixelRatio(),clearColor:this.renderer.getClearColor(new f).clone(),clearAlpha:this.renderer.getClearAlpha(),outputColorSpace:this.renderer.outputColorSpace,toneMapping:this.renderer.toneMapping,toneMappingExposure:this.renderer.toneMappingExposure},this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setClearColor(66573,1),this.renderer.outputColorSpace=N,this.renderer.toneMapping=V,this.renderer.toneMappingExposure=1.28)}restoreRenderer(){!this.renderer||!this.rendererSnapshot||(this.renderer.setPixelRatio(this.rendererSnapshot.pixelRatio),this.renderer.setClearColor(this.rendererSnapshot.clearColor,this.rendererSnapshot.clearAlpha),this.renderer.outputColorSpace=this.rendererSnapshot.outputColorSpace,this.renderer.toneMapping=this.rendererSnapshot.toneMapping,this.renderer.toneMappingExposure=this.rendererSnapshot.toneMappingExposure,this.rendererSnapshot=null)}createStage(){const t=new Z({color:133143,roughness:.28,metalness:.74}),o=new P(new G(30,18),t);o.rotation.x=-Math.PI/2,o.position.y=0,o.receiveShadow=!0,this.scene.add(o);const i=new A({uniforms:{uColorA:{value:new f(66315)},uColorB:{value:new f(466236)}},vertexShader:`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,fragmentShader:`
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec2 vUv;
void main() {
    float horizon = exp(-pow((vUv.y - 0.24) * 4.2, 2.0));
    float radial = 1.0 - smoothstep(0.0, 0.72, abs(vUv.x - 0.5));
    vec3 color = mix(uColorA, uColorB, horizon * radial * 0.82);
    gl_FragColor = vec4(color, 1.0);
}
`}),r=new P(new G(24,10),i);r.position.set(0,4.5,-2.7),this.scene.add(r);const e=new H(18,36,745361,532796);e.position.y=.008,(Array.isArray(e.material)?e.material:[e.material]).forEach(h=>{h.transparent=!0,h.opacity=.22,h.depthWrite=!1}),this.scene.add(e);const p=new j({color:2084863,transparent:!0,opacity:.14,blending:M,depthWrite:!1,side:z});for(const h of[2.2,4.2,6.3]){const c=new P(new K(h,h+.018,128),p);c.rotation.x=-Math.PI/2,c.position.y=.018,this.scene.add(c)}const l=new Q(3835592,132107,1.15);this.scene.add(l);const s=new $(3783679,18,13,2);s.position.set(0,3.8,2.4),this.scene.add(s)}createHud(){var o,i;if(!this.container)return;this.containerPosition=this.container.style.position,getComputedStyle(this.container).position==="static"&&(this.container.style.position="relative");const t=document.createElement("div");t.dataset.fluidUi="true",t.style.cssText=["position:absolute","right:22px","top:22px","z-index:8","width:min(320px,calc(100% - 44px))","padding:16px 16px 14px","border:1px solid rgba(91,211,255,.28)","border-radius:14px","background:linear-gradient(145deg,rgba(4,15,34,.9),rgba(4,7,18,.72))","box-shadow:0 16px 48px rgba(0,0,0,.32),inset 0 1px rgba(255,255,255,.06)","backdrop-filter:blur(14px)","color:#dff8ff","font:12px/1.5 Inter,system-ui,sans-serif","pointer-events:auto","user-select:none"].join(";"),t.innerHTML=`
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                <span style="width:9px;height:9px;border-radius:50%;background:#47e7ff;box-shadow:0 0 14px #39dcff"></span>
                <div style="flex:1">
                    <div style="font-size:11px;letter-spacing:.18em;color:#69ddff">VFX LAB / PROTOTYPE</div>
                    <div style="font:600 17px/1.25 Georgia,serif;letter-spacing:.04em;color:white">LUMINOUS FLUID</div>
                </div>
            </div>
            <div data-status style="padding:8px 10px;border-left:2px solid #36d7ff;background:rgba(29,116,170,.09);font-size:10px;letter-spacing:.1em;color:#88dff8">INITIALIZING</div>
            <div style="display:flex;gap:8px;margin-top:12px">
                <button data-auto type="button" style="flex:1;border:1px solid rgba(70,211,255,.38);border-radius:8px;padding:8px;background:rgba(31,151,212,.16);color:#e8fbff;cursor:pointer">PAUSE AUTO</button>
                <button data-burst type="button" style="flex:1;border:1px solid rgba(145,102,255,.38);border-radius:8px;padding:8px;background:rgba(102,64,220,.14);color:#f0eaff;cursor:pointer">TRIGGER CHORD</button>
            </div>
            <div style="margin-top:11px;color:#7897aa">A S D F · J K L ;　触发流体柱<br>拖动旋转 · 滚轮缩放 · 点击选择发射位置</div>
        `,this.container.appendChild(t),this.hud=t,this.status=t.querySelector("[data-status]"),this.autoButton=t.querySelector("[data-auto]"),(o=this.autoButton)==null||o.addEventListener("click",()=>this.setAutoPlay(!this.autoPlay)),(i=t.querySelector("[data-burst]"))==null||i.addEventListener("click",()=>this.triggerChord())}setAutoPlay(t){this.autoPlay=t,this.autoButton&&(this.autoButton.textContent=t?"PAUSE AUTO":"START AUTO")}triggerChord(){const t=Math.floor(Math.random()*4);[t,t+2,t+4].forEach((o,i)=>{window.setTimeout(()=>this.triggerSource(o%S.length,1.1),i*65)})}triggerSource(t,o){if(!this.fluid)return;const i=d.clamp(t,0,S.length-1);this.fluid.trigger({x:S[i],color:nt[i],strength:o,height:d.randFloat(3.7,5.35)})}findNearestSource(t){let o=0,i=Number.POSITIVE_INFINITY;return S.forEach((r,e)=>{const n=Math.abs(t-r);n<i&&(o=e,i=n)}),o}}export{ht as LuminousFluidWork};
