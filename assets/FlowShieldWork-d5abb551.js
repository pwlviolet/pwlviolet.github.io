var f=Object.defineProperty;var c=(u,r,a)=>r in u?f(u,r,{enumerable:!0,configurable:!0,writable:!0,value:a}):u[r]=a;var s=(u,r,a)=>(c(u,typeof r!="symbol"?r+"":r,a),a);import{cL as v,al as g,ak as x,ad as m,a0 as y,aG as S,b1 as w,bl as M,Y as H,aC as C,Z as I}from"./index-d3532452.js";const p=6,R=`
varying vec3 vObjPos;
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
    vObjPos = position;
    vec4 viewPos = modelViewMatrix * vec4(position, 1.0);
    vNormalW = normalize(normalMatrix * normal);
    vViewDir = normalize(-viewPos.xyz);
    gl_Position = projectionMatrix * viewPos;
}
`,F=`
#define MAX_HITS 6
uniform float uTime;
uniform vec3 uColor;
uniform float uLife;
uniform float uEdgeWidth;
uniform float uReveal;
uniform float uFlashSpeed;
uniform float uFlashIntensity;
uniform float uNoiseScale;
uniform vec3 uNoiseEdgeColor;
uniform float uNoiseEdgeWidth;
uniform float uNoiseEdgeIntensity;
uniform float uNoiseEdgeSmoothness;
uniform float uHexOpacity;
uniform float uOpacity;
uniform float uHexScale;
uniform float uFresnelPower;
uniform float uFresnelStrength;
uniform float uFlowScale;
uniform float uFlowSpeed;
uniform float uFlowIntensity;
uniform float uShowHex;
uniform vec3 uHitPos[MAX_HITS];
uniform float uHitTime[MAX_HITS];
uniform float uHitRingSpeed;
uniform float uHitRingWidth;
uniform float uHitMaxRadius;
uniform float uHitDuration;
uniform float uHitIntensity;
uniform float uHitImpactRadius;
uniform float uFadeStart;
varying vec3 vObjPos;
varying vec3 vNormalW;
varying vec3 vViewDir;

vec3 mod289v3(vec3 x){ return x - floor(x*(1./289.))*289.; }
vec4 mod289v4(vec4 x){ return x - floor(x*(1./289.))*289.; }
vec4 permute(vec4 x){ return mod289v4(((x*34.)+1.)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314*r; }

float snoise(vec3 v){
  const vec2 C = vec2(1./6., 1./3.);
  const vec4 D = vec4(0., 0.5, 1., 2.);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g  = step(x0.yzx, x0.xyz);
  vec3 l  = 1. - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289v3(i);
  vec4 p = permute(permute(permute(
    i.z+vec4(0.,i1.z,i2.z,1.))
   +i.y+vec4(0.,i1.y,i2.y,1.))
   +i.x+vec4(0.,i1.x,i2.x,1.));
  float n_ = 0.142857142857;
  vec3  ns = n_*D.wyz - D.xzx;
  vec4 j   = p - 49.*floor(p*ns.z*ns.z);
  vec4 x_  = floor(j*ns.z);
  vec4 y_  = floor(j - 7.*x_);
  vec4 x   = x_*ns.x + ns.yyyy;
  vec4 y   = y_*ns.x + ns.yyyy;
  vec4 h   = 1. - abs(x) - abs(y);
  vec4 b0  = vec4(x.xy, y.xy);
  vec4 b1  = vec4(x.zw, y.zw);
  vec4 s0  = floor(b0)*2.+1.;
  vec4 s1  = floor(b1)*2.+1.;
  vec4 sh  = -step(h, vec4(0.));
  vec4 a0  = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1  = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0  = vec3(a0.xy, h.x);
  vec3 p1  = vec3(a0.zw, h.y);
  vec3 p2  = vec3(a1.xy, h.z);
  vec3 p3  = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m = max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
  m = m*m;
  return 42.*dot(m*m, vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

vec3 lifeColor(float life){
    return mix(vec3(1.0, 0.08, 0.04), uColor, life);
}

float hexPattern(vec2 p){
    p *= uHexScale;
    const vec2 s = vec2(1., 1.7320508);
    vec4 hC = floor(vec4(p, p-vec2(0.5,1.))/s.xyxy) + 0.5;
    vec4 h = vec4(p-hC.xy*s, p-(hC.zw+0.5)*s);
    vec2 cell = (dot(h.xy,h.xy) < dot(h.zw,h.zw)) ? h.xy : h.zw;
    cell = abs(cell);
    float d = max(dot(cell, s*0.5), cell.x);
    return smoothstep(0.5-uEdgeWidth, 0.5, d);
}

vec2 hexCellId(vec2 p){
    p *= uHexScale;
    const vec2 s = vec2(1., 1.7320508);
    vec4 hC = floor(vec4(p, p-vec2(0.5,1.))/s.xyxy) + 0.5;
    vec4 h = vec4(p-hC.xy*s, p-(hC.zw+0.5)*s);
    return (dot(h.xy,h.xy) < dot(h.zw,h.zw)) ? hC.xy : hC.zw+0.5;
}

float cellFlash(vec2 cellId){
    float rnd = fract(sin(dot(cellId, vec2(127.1,311.7)))*43758.5453);
    float phase = rnd * 6.2831;
    float speed = 0.5 + rnd * 1.5;
    return smoothstep(0.6, 1.0, sin(uTime*uFlashSpeed*speed+phase)) * uFlashIntensity;
}

void main() {
    float noise = snoise(vObjPos * uNoiseScale) * 0.5 + 0.5;
    float revealMask = smoothstep(uReveal - uNoiseEdgeWidth, uReveal, noise);
    if (revealMask < 0.001) discard;

    float innerFade = mix(0.98, 0.15, uNoiseEdgeSmoothness);
    float edgeLow = smoothstep(uReveal-uNoiseEdgeWidth, uReveal-uNoiseEdgeWidth*innerFade, noise);
    float edgeHigh = smoothstep(uReveal-uNoiseEdgeWidth*0.15, uReveal, noise);
    float revealEdge = edgeLow * (1.0 - edgeHigh);

    float fresnel = pow(1.0 - dot(vNormalW, vViewDir), uFresnelPower) * uFresnelStrength;

    float t = uTime * uFlowSpeed;
    float fn1 = snoise(vObjPos*uFlowScale + vec3(t, t*0.6, t*0.4));
    float fn2 = snoise(vObjPos*uFlowScale*2.1 + vec3(-t*0.5, t*0.9, t*0.3));
    float flowNoise = (fn1*0.6 + fn2*0.4)*0.5 + 0.5;

    vec3 absN = abs(normalize(vObjPos));
    float dominance = max(absN.x, max(absN.y, absN.z));
    float hexFade = smoothstep(0.65, 0.85, dominance);

    vec2 faceUV;
    if (absN.x > absN.y && absN.x > absN.z) {
        faceUV = vObjPos.yz;
    } else if (absN.y > absN.z) {
        faceUV = vObjPos.xz;
    } else {
        faceUV = vObjPos.xy;
    }

    float hex = hexPattern(faceUV) * hexFade;
    vec2 cId = hexCellId(faceUV);
    float flash = cellFlash(cId) * hexFade;

    vec3 normPos = normalize(vObjPos);
    float ringContrib = 0.0;
    float hexHitBoost = 0.0;
    for (int i = 0; i < MAX_HITS; i++) {
        float ht = uHitTime[i];
        float elapsed = uTime - ht;
        float isActive = step(0.0, ht) * step(0.0, elapsed) * step(elapsed, uHitDuration);
        float dist = acos(clamp(dot(normPos, normalize(uHitPos[i])), -1.0, 1.0));
        float ringR = min(elapsed * uHitRingSpeed, uHitMaxRadius);
        float noiseD = snoise(normPos*5.0 + vec3(elapsed*2.0)) * 0.05;
        float ring = smoothstep(uHitRingWidth, 0.0, abs(dist + noiseD - ringR));
        float fade = 1.0 - smoothstep(uHitDuration*0.5, uHitDuration, elapsed);
        float radialFade = 1.0 - smoothstep(uHitMaxRadius*0.75, uHitMaxRadius, ringR);
        ringContrib += ring * fade * radialFade * isActive;

        float zone = smoothstep(uHitImpactRadius, 0.0, dist);
        float zoneFade = 1.0 - smoothstep(0.0, uHitDuration*0.35, elapsed);
        hexHitBoost += zone * zoneFade * isActive;
    }
    ringContrib = min(ringContrib, 2.0);
    hexHitBoost = min(hexHitBoost, 1.0);

    vec3 lColor = lifeColor(uLife);
    float effectiveHexOpacity = (uHexOpacity + hexHitBoost * uHitIntensity) * uShowHex;
    float intensity = hex * effectiveHexOpacity * (0.3 + fresnel*0.7) + fresnel*0.4 + flash * uShowHex + 0.08;
    vec3 shieldColor = lColor * intensity * 2.35;
    shieldColor += lColor * (flowNoise * fresnel * uFlowIntensity * 1.15);
    shieldColor += lColor * ringContrib * uHitIntensity;
    vec3 edgeColor = mix(uNoiseEdgeColor, lColor, 1.0 - uLife);
    vec3 edgeGlow = edgeColor * revealEdge * uNoiseEdgeIntensity;
    float alpha = clamp(intensity*uOpacity*revealMask + revealEdge*uNoiseEdgeIntensity, 0.0, 1.0);
    float normY = vObjPos.y / 1.8;
    alpha *= smoothstep(-1.0, uFadeStart, normY);
    gl_FragColor = vec4(shieldColor + edgeGlow, alpha);
}
`;class P extends v{constructor(){super(...arguments);s(this,"shield",null);s(this,"shieldMaterial",null);s(this,"raycaster",new g);s(this,"pointer",new x);s(this,"hitCursor",0);s(this,"elapsed",0);s(this,"lastTimestamp",performance.now());s(this,"reveal",1);s(this,"life",1);s(this,"onPointerDownHandler",null);s(this,"params",{showShield:!0,manualReveal:!1,revealProgress:0,revealSpeed:3.5,color:"#26aeff",posX:0,posY:.2,posZ:0,scale:1,opacity:.76,hexScale:3,hexOpacity:.13,showHex:!0,edgeWidth:.06,fadeStart:-1,flashSpeed:.6,flashIntensity:.14,noiseScale:1.3,noiseEdgeColor:"#26aeff",noiseEdgeWidth:.02,noiseEdgeIntensity:10,noiseEdgeSmoothness:.5,hitDuration:1.8,hitRingSpeed:1.75,hitRingWidth:.12,hitMaxRadius:.85,hitImpactRadius:.3,hitIntensity:4.1,hitDamage:5,flowScale:2.4,flowSpeed:1.13,flowIntensity:4,fresnelPower:1.8,fresnelStrength:1.75,rotateSpeed:.22});s(this,"actions",{applyDefault:()=>{this.applyPreset("default")},applyDroideka:()=>{this.applyPreset("droideka")},resetLife:()=>{this.life=1}})}async onInit(a){var t;a&&a(20),this.scene.background=new m(462882),this.camera.position.set(0,.6,6.4),this.camera.lookAt(0,.4,0),a&&a(45);const i=Array.from({length:p},()=>new y(0,1.8,0)),o=new Array(p).fill(-999);this.shieldMaterial=new S({uniforms:{uTime:{value:0},uColor:{value:new m(this.params.color)},uLife:{value:1},uEdgeWidth:{value:this.params.edgeWidth},uReveal:{value:1},uFlashSpeed:{value:this.params.flashSpeed},uFlashIntensity:{value:this.params.flashIntensity},uNoiseScale:{value:this.params.noiseScale},uNoiseEdgeColor:{value:new m(this.params.noiseEdgeColor)},uNoiseEdgeWidth:{value:this.params.noiseEdgeWidth},uNoiseEdgeIntensity:{value:this.params.noiseEdgeIntensity},uNoiseEdgeSmoothness:{value:this.params.noiseEdgeSmoothness},uHexOpacity:{value:this.params.hexOpacity},uOpacity:{value:this.params.opacity},uHexScale:{value:this.params.hexScale},uFresnelPower:{value:this.params.fresnelPower},uFresnelStrength:{value:this.params.fresnelStrength},uFlowScale:{value:this.params.flowScale},uFlowSpeed:{value:this.params.flowSpeed},uFlowIntensity:{value:this.params.flowIntensity},uShowHex:{value:this.params.showHex?1:0},uHitPos:{value:i},uHitTime:{value:o},uHitRingSpeed:{value:this.params.hitRingSpeed},uHitRingWidth:{value:this.params.hitRingWidth},uHitMaxRadius:{value:this.params.hitMaxRadius},uHitDuration:{value:this.params.hitDuration},uHitIntensity:{value:this.params.hitIntensity},uHitImpactRadius:{value:this.params.hitImpactRadius},uFadeStart:{value:this.params.fadeStart}},vertexShader:R,fragmentShader:F,transparent:!0,depthWrite:!1,side:w,blending:M}),this.shield=new H(new C(1.8,64,64),this.shieldMaterial),this.shield.position.set(this.params.posX,this.params.posY,this.params.posZ),this.shield.scale.setScalar(this.params.scale),this.scene.add(this.shield),this.onPointerDownHandler=n=>{if(!this.shield||!this.renderer)return;const h=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(n.clientX-h.left)/h.width*2-1,this.pointer.y=-((n.clientY-h.top)/h.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const d=this.raycaster.intersectObject(this.shield,!1);if(!d.length||!this.shieldMaterial)return;const l=this.shield.worldToLocal(d[0].point.clone()),e=this.hitCursor%p;this.hitCursor+=1,this.shieldMaterial.uniforms.uHitPos.value[e].copy(l),this.shieldMaterial.uniforms.uHitTime.value[e]=this.elapsed,this.life=Math.max(0,this.life-this.params.hitDamage/100)},(t=this.renderer)==null||t.domElement.addEventListener("pointerdown",this.onPointerDownHandler),this.syncUniforms(),this.lastTimestamp=performance.now(),a&&a(70),a&&a(100)}update(){const a=performance.now(),i=Math.min((a-this.lastTimestamp)/1e3,.05);this.lastTimestamp=a,this.elapsed+=i;const o=this.params.manualReveal?this.params.revealProgress:this.params.showShield?0:1,t=1-Math.exp(-this.params.revealSpeed*i);this.reveal=I.lerp(this.reveal,o,t),this.params.showShield&&this.reveal<.005&&(this.reveal=0),!this.params.showShield&&this.reveal>.995&&(this.reveal=1),this.shieldMaterial&&(this.shieldMaterial.uniforms.uTime.value=this.elapsed,this.shieldMaterial.uniforms.uReveal.value=this.reveal,this.shieldMaterial.uniforms.uLife.value=this.life,this.shieldMaterial.visible=this.reveal<1),this.shield&&(this.shield.position.set(this.params.posX,this.params.posY,this.params.posZ),this.shield.scale.setScalar(this.params.scale),this.shield.rotation.y+=this.params.rotateSpeed*.0024)}onDebug(a){const i=a.addFolder("Flow Shield");i.add(this.params,"showShield").name("Show Shield"),i.add(this.params,"manualReveal").name("Manual Reveal"),i.add(this.params,"revealProgress",0,1).name("Reveal").onChange(()=>{this.syncUniforms()}),i.add(this.params,"revealSpeed",.5,6).name("Reveal Speed"),i.add(this.actions,"applyDefault").name("Preset Default"),i.add(this.actions,"applyDroideka").name("Preset Droideka"),i.add(this.actions,"resetLife").name("Reset Life"),i.addColor(this.params,"color").name("Color").onChange(e=>{this.shieldMaterial&&this.shieldMaterial.uniforms.uColor.value.set(e)}),i.addColor(this.params,"noiseEdgeColor").name("Edge Color").onChange(e=>{this.shieldMaterial&&this.shieldMaterial.uniforms.uNoiseEdgeColor.value.set(e)});const o=i.addFolder("Transform");o.add(this.params,"posX",-10,10).name("Pos X"),o.add(this.params,"posY",-10,10).name("Pos Y"),o.add(this.params,"posZ",-10,10).name("Pos Z"),o.add(this.params,"scale",.1,5).name("Scale"),o.add(this.params,"rotateSpeed",0,1.2).name("Rotate");const t=i.addFolder("Hex");t.add(this.params,"showHex").name("Show Hex").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uShowHex.value=e?1:0)}),t.add(this.params,"hexScale",1,20).name("Scale").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHexScale.value=e)}),t.add(this.params,"hexOpacity",0,1).name("Opacity").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHexOpacity.value=e)}),t.add(this.params,"edgeWidth",.01,.2).name("Edge Width").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uEdgeWidth.value=e)}),t.add(this.params,"flashSpeed",.5,8).name("Flash Speed").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFlashSpeed.value=e)}),t.add(this.params,"flashIntensity",0,1).name("Flash Int").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFlashIntensity.value=e)});const n=i.addFolder("Fresnel");n.add(this.params,"fresnelPower",.5,5).name("Power").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFresnelPower.value=e)}),n.add(this.params,"fresnelStrength",0,3).name("Strength").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFresnelStrength.value=e)}),n.add(this.params,"opacity",0,1).name("Opacity").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uOpacity.value=e)}),n.add(this.params,"fadeStart",-1,1).name("Fade Start").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFadeStart.value=e)});const h=i.addFolder("Flow");h.add(this.params,"flowScale",.1,8).name("Scale").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFlowScale.value=e)}),h.add(this.params,"flowSpeed",0,2).name("Speed").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFlowSpeed.value=e)}),h.add(this.params,"flowIntensity",0,6).name("Intensity").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uFlowIntensity.value=e)});const d=i.addFolder("Reveal Edge");d.add(this.params,"noiseScale",.5,10).name("Noise Scale").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uNoiseScale.value=e)}),d.add(this.params,"noiseEdgeWidth",.01,.5).name("Edge Width").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uNoiseEdgeWidth.value=e)}),d.add(this.params,"noiseEdgeIntensity",0,10).name("Edge Int").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uNoiseEdgeIntensity.value=e)}),d.add(this.params,"noiseEdgeSmoothness",0,1).name("Smooth").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uNoiseEdgeSmoothness.value=e)});const l=i.addFolder("Hit");l.add(this.params,"hitRingSpeed",.1,6).name("Ring Speed").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHitRingSpeed.value=e)}),l.add(this.params,"hitRingWidth",.01,.5).name("Ring Width").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHitRingWidth.value=e)}),l.add(this.params,"hitMaxRadius",.2,3.14).name("Max Radius").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHitMaxRadius.value=e)}),l.add(this.params,"hitDuration",.5,6).name("Duration").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHitDuration.value=e)}),l.add(this.params,"hitImpactRadius",.1,1.5).name("Impact Radius").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHitImpactRadius.value=e)}),l.add(this.params,"hitIntensity",0,8).name("Intensity").onChange(e=>{this.shieldMaterial&&(this.shieldMaterial.uniforms.uHitIntensity.value=e)}),l.add(this.params,"hitDamage",1,100).name("Damage %"),i.open()}destroy(){this.onPointerDownHandler&&this.renderer&&this.renderer.domElement.removeEventListener("pointerdown",this.onPointerDownHandler),this.onPointerDownHandler=null,this.shield&&(this.scene.remove(this.shield),this.shield.geometry.dispose(),this.shield=null),this.shieldMaterial&&(this.shieldMaterial.dispose(),this.shieldMaterial=null),super.destroy()}syncUniforms(){if(!this.shieldMaterial)return;const a=this.shieldMaterial.uniforms;a.uColor.value.set(this.params.color),a.uHexScale.value=this.params.hexScale,a.uHexOpacity.value=this.params.hexOpacity,a.uShowHex.value=this.params.showHex?1:0,a.uEdgeWidth.value=this.params.edgeWidth,a.uFresnelPower.value=this.params.fresnelPower,a.uFresnelStrength.value=this.params.fresnelStrength,a.uOpacity.value=this.params.opacity,a.uFadeStart.value=this.params.fadeStart,a.uFlashSpeed.value=this.params.flashSpeed,a.uFlashIntensity.value=this.params.flashIntensity,a.uNoiseScale.value=this.params.noiseScale,a.uNoiseEdgeColor.value.set(this.params.noiseEdgeColor),a.uNoiseEdgeWidth.value=this.params.noiseEdgeWidth,a.uNoiseEdgeIntensity.value=this.params.noiseEdgeIntensity,a.uNoiseEdgeSmoothness.value=this.params.noiseEdgeSmoothness,a.uFlowScale.value=this.params.flowScale,a.uFlowSpeed.value=this.params.flowSpeed,a.uFlowIntensity.value=this.params.flowIntensity,a.uHitRingSpeed.value=this.params.hitRingSpeed,a.uHitRingWidth.value=this.params.hitRingWidth,a.uHitMaxRadius.value=this.params.hitMaxRadius,a.uHitDuration.value=this.params.hitDuration,a.uHitIntensity.value=this.params.hitIntensity,a.uHitImpactRadius.value=this.params.hitImpactRadius}applyPreset(a){a==="default"?(this.params.color="#26aeff",this.params.opacity=.76,this.params.showHex=!0,this.params.hexScale=3,this.params.hexOpacity=.13,this.params.edgeWidth=.06,this.params.fresnelPower=1.8,this.params.fresnelStrength=1.75,this.params.flashSpeed=.6,this.params.flashIntensity=.11,this.params.noiseScale=1.3,this.params.noiseEdgeColor="#26aeff",this.params.noiseEdgeWidth=.02,this.params.noiseEdgeIntensity=10,this.params.noiseEdgeSmoothness=.5,this.params.flowScale=2.4,this.params.flowSpeed=1.13,this.params.flowIntensity=4,this.params.hitRingSpeed=1.75,this.params.hitRingWidth=.12,this.params.hitMaxRadius=.85,this.params.fadeStart=-1):(this.params.color="#5992f7",this.params.opacity=.29,this.params.showHex=!1,this.params.hexScale=3,this.params.hexOpacity=.27,this.params.edgeWidth=.2,this.params.fresnelPower=1.8,this.params.fresnelStrength=1.75,this.params.flashSpeed=.6,this.params.flashIntensity=.11,this.params.noiseScale=1,this.params.noiseEdgeColor="#7faaf5",this.params.noiseEdgeWidth=.1,this.params.noiseEdgeIntensity=.6,this.params.noiseEdgeSmoothness=.5,this.params.flowScale=6.2,this.params.flowSpeed=1.08,this.params.flowIntensity=4,this.params.hitRingSpeed=.8,this.params.hitRingWidth=.12,this.params.hitMaxRadius=2.1,this.params.fadeStart=1),this.syncUniforms()}}export{P as FlowShieldWork};
