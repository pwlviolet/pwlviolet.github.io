var I=Object.defineProperty;var X=(i,t,e)=>t in i?I(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var n=(i,t,e)=>(X(i,typeof t!="symbol"?t+"":t,e),e);import{cp as Y,b7 as G,b6 as Z,a5 as K,a4 as w,a3 as q,a0 as l,a8 as J,eB as D,b9 as u,Y as f,aS as A,b3 as U,b0 as _,b8 as N,b4 as $,aT as Q,a1 as j,ak as b,bi as ee,ad as x,aa as W,aA as te,$ as B,bm as re,cA as ne,bK as y,eC as M,aJ as E,aE as ie,c3 as ae,a6 as H,ae as oe}from"./index-81221b28.js";import{T as se}from"./TransformControls-7a046428.js";import{E as le,R as me}from"./RenderPass-ba7c07e6.js";import{FBXLoader as ce}from"./FBXLoader-851b243f.js";import{H as he}from"./HDRLoader-dc24b734.js";import"./Pass-f95b3f8b.js";import"./fflate.module-78568535.js";class de extends Y{constructor(e){super();n(this,"raycaster",new G);n(this,"mouse",new Z);n(this,"dom");n(this,"scene");n(this,"camera");n(this,"handleMouseDown",()=>{this.raycaster.setFromCamera(this.mouse,this.camera);const e=this.raycaster.intersectObjects(this.scene.children,!1);this.dispatchEvent({type:"mousedown",intersection:e}),e.length&&e[0].object.dispatchEvent({type:"mousedown"})});n(this,"handleMouseMove",e=>{this.mouse.x=e.offsetX/this.dom.offsetWidth*2-1,this.mouse.y=-e.offsetY/this.dom.offsetHeight*2+1,this.raycaster.setFromCamera(this.mouse,this.camera);const r=this.raycaster.intersectObjects(this.scene.children,!1);if(this.dispatchEvent({type:"mousemove",intersection:r}),r.length){const a=r[0].object;a!==this.cacheObject?(this.cacheObject&&this.cacheObject.dispatchEvent({type:"mouseleave"}),a.dispatchEvent({type:"mouseenter"})):a===this.cacheObject&&a.dispatchEvent({type:"mousemove"}),this.cacheObject=a}else this.cacheObject&&this.cacheObject.dispatchEvent({type:"mouseleave"}),this.cacheObject=null});n(this,"handleMouseUp",()=>{this.raycaster.setFromCamera(this.mouse,this.camera);const e=this.raycaster.intersectObjects(this.scene.children,!1);this.dispatchEvent({type:"mouseup",intersection:e}),e.length&&e[0].object.dispatchEvent({type:"mouseup"})});n(this,"handleClick",()=>{this.raycaster.setFromCamera(this.mouse,this.camera);const e=this.raycaster.intersectObjects(this.scene.children,!1);this.dispatchEvent({type:"click",intersection:e}),e.length&&e[0].object.dispatchEvent({type:"click"})});n(this,"cacheObject",null);this.dom=e.dom,this.scene=e.scene,this.camera=e.camera,e.dom.addEventListener("mousedown",this.handleMouseDown),e.dom.addEventListener("mousemove",this.handleMouseMove),e.dom.addEventListener("mouseup",this.handleMouseUp),e.dom.addEventListener("click",this.handleClick)}dispose(){this.dom.removeEventListener("mousedown",this.handleMouseDown),this.dom.removeEventListener("mousemove",this.handleMouseMove),this.dom.removeEventListener("mouseup",this.handleMouseUp),this.dom.removeEventListener("click",this.handleClick),this.cacheObject=null}}class ve{constructor(t){n(this,"dom");n(this,"renderer");n(this,"camera");n(this,"scene");n(this,"cameraControls");n(this,"transformControls");n(this,"raycaster");n(this,"orbitcontrols");n(this,"eventManager");n(this,"eventManagerstate",!1);n(this,"composer");n(this,"handleTransformMouseDown",()=>{console.log("mousedown"),this.isTransforming=!0});n(this,"handleKeyUp",t=>{if(t.key==="e")return this.transformControls.mode="scale",!1;if(t.key==="r")return this.transformControls.mode="rotate",!1;if(t.key==="t")return this.transformControls.mode="translate",!1});n(this,"isTransforming",!1);this.dom=t;const e=new K({antialias:!0});e.shadowMap.enabled=!0;const r=new w(75,window.innerWidth/window.innerHeight,.1,5e3),a=new q;e.setSize(t.clientWidth,t.clientHeight),e.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.appendChild(e.domElement),r.position.set(0,2,2),r.lookAt(0,0,0),r.up=new l(0,1,0);const o=new J(r,e.domElement);o.mouseButtons={LEFT:D.PAN,MIDDLE:D.DOLLY,RIGHT:D.ROTATE},o.enableDamping=!0,o.enablePan=!0,o.screenSpacePanning=!0,o.panSpeed=.55,o.minDistance=.9,o.maxDistance=14,o.minPolarAngle=.045,o.maxPolarAngle=Math.PI*.485,this.orbitcontrols=o;const m=new se(r,e.domElement);m.addEventListener("mouseDown",this.handleTransformMouseDown),document.addEventListener("keyup",this.handleKeyUp);const d=new de({dom:e.domElement,scene:a,camera:r});let s=null;d.addEventListener("mousemove",g=>{if(this.eventManagerstate===!0)if(g.intersection.length){const h=g.intersection[0].object;if(h==s)return;h!==s&&s&&(s.material instanceof u||s.material.color.multiplyScalar(.5)),h.material&&(h.material instanceof u||h.material.color.multiplyScalar(2),s=h)}else s&&(s.material instanceof u||s.material.color.multiplyScalar(.5)),s=null});let c=new le(e);c.setPixelRatio(window.devicePixelRatio),c.setSize(window.innerWidth,window.innerHeight),c.addPass(new me(a,r)),this.composer=c,this.renderer=e,this.camera=r,this.scene=a,this.transformControls=m,this.eventManager=d,this.orbitcontrols=o}onResize(t){window.addEventListener("resize",()=>{this.renderer.setSize(t.clientWidth,t.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()})}addObject(...t){t.forEach(e=>{this.scene.add(e)})}destroy(){var t;this.transformControls.removeEventListener("mouseDown",this.handleTransformMouseDown),document.removeEventListener("keyup",this.handleKeyUp),(t=this.eventManager)==null||t.dispose(),this.orbitcontrols.dispose(),this.transformControls.dispose()}}const pe=`precision mediump float;\r
\r
varying vec4 worldPosition;\r
varying vec2 vUv;\r
varying vec3 vWorldNormal;\r
varying vec3 vViewDir;\r
varying float vWaveHeight;\r
varying vec4 vReflectCoord;\r
\r
uniform sampler2D _RRT;\r
uniform sampler2D _waterNormal1;\r
uniform sampler2D _waterNormal2;\r
uniform float _Time;\r
uniform vec3 _BaseColor;\r
uniform vec3 _ShallowColor;\r
uniform vec3 _DeepColor;\r
uniform vec3 _FoamColor;\r
uniform float _DistortionStrength;\r
uniform float _FresnelPower;\r
uniform float _FresnelStrength;\r
uniform float _PlaneY;\r
uniform vec3 _CameraPosition;\r
\r
vec3 unpackNormal(vec3 normalSample) {\r
    return normalize(normalSample * 2.0 - 1.0);\r
}\r
\r
vec3 proceduralNormal(vec2 uv) {\r
    float n1 = sin(uv.x * 6.5 + _Time * 0.0016) * cos(uv.y * 5.8 - _Time * 0.0012);\r
    float n2 = sin(uv.x * 4.2 - _Time * 0.0010 + uv.y * 3.6);\r
    return normalize(vec3(n1 * 0.35 + n2 * 0.2, 1.0, n2 * 0.28 - n1 * 0.18));\r
}\r
\r
void main() {\r
    vec2 reflectUv = vReflectCoord.xy / max(vReflectCoord.w, 0.0001);\r
\r
    vec3 procedural = proceduralNormal(worldPosition.xz * 0.08);\r
    vec3 flowNormal = normalize(vec3(\r
        procedural.x * 0.16,\r
        1.0,\r
        procedural.z * 0.16\r
    ));\r
\r
    vec2 distortion = flowNormal.xz * _DistortionStrength;\r
    vec2 reflectedUv = clamp(reflectUv + distortion, 0.002, 0.998);\r
    vec3 reflectedColor = texture2D(_RRT, reflectedUv).rgb;\r
\r
    vec3 viewDir = normalize(vViewDir);\r
    vec3 surfaceNormal = normalize(vWorldNormal + flowNormal * 0.18 + vec3(0.0, vWaveHeight * 1.8, 0.0));\r
    float ndv = clamp(dot(surfaceNormal, viewDir), 0.0, 1.0);\r
    float fresnel = clamp(pow(1.0 - ndv, _FresnelPower) * _FresnelStrength + 0.14, 0.0, 1.0);\r
\r
    float viewDistance = length(_CameraPosition.xz - worldPosition.xz);\r
    float depthMask = smoothstep(1.5, 24.0, viewDistance);\r
    float shallowMask = 1.0 - depthMask;\r
\r
    vec3 waterTint = mix(_ShallowColor, _BaseColor, depthMask * 0.78);\r
    waterTint = mix(waterTint, _DeepColor, depthMask * 0.58);\r
    float reflectionWeight = clamp(0.28 + fresnel * 0.66, 0.0, 0.88);\r
    vec3 reflectedGameColor = mix(\r
        reflectedColor,\r
        reflectedColor * reflectedColor * 1.2,\r
        0.14\r
    );\r
    vec3 color = mix(waterTint, reflectedGameColor, reflectionWeight);\r
\r
    float crestFoam = smoothstep(0.024, 0.055, vWaveHeight);\r
    float grazingFoam = smoothstep(0.88, 0.995, 1.0 - ndv);\r
    float foamMask = clamp(crestFoam * 0.3 + grazingFoam * 0.18, 0.0, 1.0);\r
    color = mix(color, _FoamColor, foamMask * 0.16);\r
    color = mix(color, _ShallowColor * 0.78, shallowMask * (1.0 - fresnel) * 0.16);\r
    color *= mix(1.06,0.94,depthMask);\r
    float horizonBlend=smoothstep(32.0,120.0,viewDistance);\r
    vec3 horizonReflection=reflectedColor*vec3(1.06,1.035,0.99);\r
    color=mix(color,horizonReflection,horizonBlend*0.38);\r
\r
    gl_FragColor = vec4(color, 1.0);\r
}\r
`,fe=`precision mediump float;\r
\r
attribute vec3 position;\r
attribute vec2 uv;\r
attribute vec3 normal;\r
\r
uniform mat4 modelMatrix;\r
uniform mat4 viewMatrix;\r
uniform mat4 projectionMatrix;\r
uniform mat4 _TextureMatrix;\r
uniform vec3 _CameraPosition;\r
uniform float _Time;\r
\r
varying vec4 worldPosition;\r
varying vec2 vUv;\r
varying vec3 vWorldNormal;\r
varying vec3 vViewDir;\r
varying float vWaveHeight;\r
varying vec4 vReflectCoord;\r
\r
void main() {\r
    vUv = uv;\r
\r
    vec3 displaced = position;\r
    float waveA = sin(displaced.x * 0.72 + _Time * 0.00115) * cos(displaced.z * 0.58 + _Time * 0.0009);\r
    float waveB = sin(displaced.x * 0.31 - _Time * 0.0007 + displaced.z * 0.42) * 0.55;\r
    vWaveHeight = waveA * 0.011 + waveB * 0.007;\r
    displaced.y += vWaveHeight;\r
\r
    vec4 modelPosition = modelMatrix * vec4(displaced, 1.0);\r
    vWorldNormal = normalize(mat3(modelMatrix) * normal);\r
    vViewDir = normalize(_CameraPosition - modelPosition.xyz);\r
    worldPosition = modelPosition;\r
    vReflectCoord = _TextureMatrix * vec4(displaced, 1.0);\r
    gl_Position = projectionMatrix * viewMatrix * modelPosition;\r
}\r
`;class ue{constructor(t,e,r,a){n(this,"planeMesh",new f);n(this,"reflectRt",new A(1,1));n(this,"Material",new u);n(this,"Time",0);n(this,"clock",new U);n(this,"virtualCamera");n(this,"textureMatrix",new _);n(this,"reflectorWorldPosition",new l);n(this,"cameraWorldPosition",new l);n(this,"planeNormal",new l(0,1,0));n(this,"view",new l);n(this,"target",new l);n(this,"lookAtPosition",new l);n(this,"clipPlane",new N);n(this,"clipHelper",new N);n(this,"rotationMatrix",new _);n(this,"reflectorPlane",new $);n(this,"reflectionVisible",!0);this.planeMesh=t;const o=Math.min(window.devicePixelRatio,1.5);this.reflectRt=new A(Math.max(1,Math.round(a.domElement.clientWidth*o)),Math.max(1,Math.round(a.domElement.clientHeight*o)),{type:Q,depthBuffer:!0}),this.virtualCamera=e instanceof w?e.clone():new w;const m=new j,d=m.load("/shared/textures/normal/water_normal01.png"),s=m.load("/shared/textures/normal/water_normal03.png");[d,s].forEach(c=>{c.wrapS=b,c.wrapT=b,c.colorSpace=ee}),this.Material=new u({uniforms:{_RRT:{value:this.reflectRt.texture},_waterNormal1:{value:d},_waterNormal2:{value:s},_TextureMatrix:{value:new _},_Time:{value:this.Time},_BaseColor:{value:new x("#527f98")},_ShallowColor:{value:new x("#83adb8")},_DeepColor:{value:new x("#294f71")},_FoamColor:{value:new x("#e5edf0")},_DistortionStrength:{value:.008},_FresnelPower:{value:3.8},_FresnelStrength:{value:.82},_CameraPosition:{value:new l},_PlaneY:{value:t.position.y}},vertexShader:fe,fragmentShader:pe,side:2}),this.planeMesh.material=this.Material}render(t,e,r){this.Time=this.clock.getElapsedTime()*1e3,this.updateReflectionCamera(t);const a=Math.min(window.devicePixelRatio,1.5),o=Math.max(1,Math.round(r.domElement.clientWidth*a)),m=Math.max(1,Math.round(r.domElement.clientHeight*a));if((this.reflectRt.width!==o||this.reflectRt.height!==m)&&this.reflectRt.setSize(o,m),this.reflectionVisible){const d=this.planeMesh.visible,s=r.shadowMap.autoUpdate,c=r.xr.enabled,g=r.getRenderTarget(),h=r.autoClear;this.planeMesh.visible=!1,r.shadowMap.autoUpdate=!1,r.xr.enabled=!1,r.autoClear=!0,r.setRenderTarget(this.reflectRt),r.autoClear&&r.clear();const p=r.state;p==null||p.setFlipSided(!0),r.render(e,this.virtualCamera),p==null||p.setFlipSided(!1),r.setRenderTarget(g),this.planeMesh.visible=d,r.shadowMap.autoUpdate=s,r.xr.enabled=c,r.autoClear=h}this.Material.uniforms._RRT.value=this.reflectRt.texture,this.Material.uniforms._Time.value=this.Time,this.Material.uniforms._TextureMatrix.value.copy(this.textureMatrix),this.Material.uniforms._CameraPosition.value.copy(t.position),this.Material.uniforms._PlaneY.value=this.planeMesh.position.y,this.planeMesh.material=this.Material}dispose(){this.reflectRt.dispose(),this.Material.dispose()}updateReflectionCamera(t){if(!(t instanceof w)){this.reflectionVisible=!1;return}this.planeMesh.updateMatrixWorld(!0),this.reflectorWorldPosition.setFromMatrixPosition(this.planeMesh.matrixWorld),this.cameraWorldPosition.setFromMatrixPosition(t.matrixWorld),this.planeNormal.set(0,1,0),this.planeNormal.transformDirection(this.planeMesh.matrixWorld).normalize(),this.view.subVectors(this.reflectorWorldPosition,this.cameraWorldPosition),this.reflectionVisible=this.view.dot(this.planeNormal)<=0,this.reflectionVisible&&(this.view.reflect(this.planeNormal).negate(),this.view.add(this.reflectorWorldPosition),this.rotationMatrix.extractRotation(t.matrixWorld),this.lookAtPosition.set(0,0,-1),this.lookAtPosition.applyMatrix4(this.rotationMatrix),this.lookAtPosition.add(this.cameraWorldPosition),this.target.subVectors(this.reflectorWorldPosition,this.lookAtPosition),this.target.reflect(this.planeNormal).negate(),this.target.add(this.reflectorWorldPosition),this.virtualCamera.position.copy(this.view),this.virtualCamera.up.set(0,1,0),this.virtualCamera.up.applyMatrix4(this.rotationMatrix),this.virtualCamera.up.reflect(this.planeNormal),this.virtualCamera.lookAt(this.target),this.virtualCamera.near=t.near,this.virtualCamera.far=t.far,this.virtualCamera.updateMatrixWorld(!0),this.virtualCamera.projectionMatrix.copy(t.projectionMatrix),this.applyObliqueClipping(this.virtualCamera),this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse),this.textureMatrix.multiply(this.planeMesh.matrixWorld))}applyObliqueClipping(t){this.reflectorPlane.setFromNormalAndCoplanarPoint(this.planeNormal,this.reflectorWorldPosition),this.reflectorPlane.applyMatrix4(t.matrixWorldInverse),this.clipPlane.set(this.reflectorPlane.normal.x,this.reflectorPlane.normal.y,this.reflectorPlane.normal.z,this.reflectorPlane.constant);const e=t.projectionMatrix;this.clipHelper.x=(Math.sign(this.clipPlane.x)+e.elements[8])/e.elements[0],this.clipHelper.y=(Math.sign(this.clipPlane.y)+e.elements[9])/e.elements[5],this.clipHelper.z=-1,this.clipHelper.w=(1+e.elements[10])/e.elements[14],this.clipPlane.multiplyScalar(2/this.clipPlane.dot(this.clipHelper)),e.elements[2]=this.clipPlane.x,e.elements[6]=this.clipPlane.y,e.elements[10]=this.clipPlane.z+1,e.elements[14]=this.clipPlane.w}}const ge=`#define gamma 2.2\r
precision mediump float;\r
varying vec4 clipSpacePosition;\r
varying vec2 vUv;\r
varying vec2 vUv1;\r
varying vec3 vNormal;\r
varying vec4 worldPosition;\r
uniform float _Time;\r
uniform sampler2D _Diffuse;\r
uniform sampler2D _LightMap;\r
uniform sampler2D _rampMap;\r
uniform vec3 ambientLightColor;\r
uniform vec3 cameraPosition;\r
\r
uniform vec3 lightPosition;\r
uniform vec3 _CharacterForward;\r
// uniform vec3 directionalLights;\r
#if NUM_DIR_LIGHTS>0\r
struct DirectionalLight{\r
    vec3 direction;\r
    vec3 color;\r
};\r
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];\r
#endif\r
vec3 gammaCorrection(vec3 color){\r
    return pow(color,vec3(1./gamma));\r
}\r
void main(){\r
    //base color\r
    vec4 Diffuse_color=texture2D(_Diffuse,vec2(vUv.x-1.,vUv.y));\r
    //light map\r
    vec4 Light_map=texture2D(_LightMap,vec2(vUv1.x-1.,vUv.y));\r
    if(Light_map.a<0.01){\r
        Light_map.rgb=vec3(1.);\r
    }\r
    //main light\r
    // vec3 mainLightColor=directionalLights[0].color;\r
    // vec3 lDir=normalize(lightPosition - worldPosition.xyz);\r
    vec3 lDir=normalize(lightPosition - worldPosition.xyz);\r
    vec3 viewDir=normalize(cameraPosition-worldPosition.xyz);\r
    // dirction dot\r
    float ndotLRaw=dot(normalize(vNormal),lDir);\r
    float ndotL=max(0.,ndotLRaw);\r
    float ndotH=max(0.,dot(normalize(vNormal),normalize(viewDir+lDir)));\r
    float ndotV=max(0.,dot(normalize(vNormal),viewDir));\r
    float halfLambert=ndotL*0.5+0.5;\r
    //sample ramp\r
    float rampBand = smoothstep(0.34, 0.72, halfLambert);\r
    vec4 rampColor=texture2D(_rampMap,vec2(rampBand,clamp(Light_map.r,0.03,0.97)));\r
    //AO\r
    float ao=clamp(Light_map.r,0.0,1.0);\r
    float shadow=smoothstep(0.12,0.42,halfLambert);\r
    float noMask=step(.9,ao);\r
    shadow=mix(shadow,1.,noMask)*mix(0.72,1.0,ao);\r
    vec3 diffuseColor=(Diffuse_color.rgb*rampColor.rgb)*shadow;\r
    diffuseColor+=Diffuse_color.rgb*ambientLightColor*0.11;\r
\r
    // BodyA contains both clothing and exposed skin. Light-map-empty skin\r
    // texels are forced to AO=1 above, so the clothing ramp treats the neck as\r
    // fully lit and produces the saturated coral seam seen under the jaw.\r
    // Detect pale warm skin from the diffuse map and give it the same lighting\r
    // model as the SDF face instead of trying to correct the clothing ramp.\r
    float skinWarmth=Diffuse_color.r-Diffuse_color.b;\r
    float skinMask=\r
        smoothstep(0.015,0.075,skinWarmth)*\r
        smoothstep(0.56,0.78,Diffuse_color.g)*\r
        smoothstep(0.68,0.86,Diffuse_color.r);\r
    float characterFacingLight=dot(normalize(_CharacterForward),lDir);\r
    float skinDirect=smoothstep(-0.18,0.28,characterFacingLight);\r
    // Keep the neck in the same narrow value range as the face. It should\r
    // support the SDF transition, not create a second independent light band\r
    // directly below the jaw.\r
    float skinShade=mix(0.89,0.98,skinDirect);\r
    vec3 skinAmbient=ambientLightColor*vec3(1.08,0.96,0.92);\r
    // The body diffuse has a slightly redder skin grade than the head map.\r
    // Cool it very gently so the neck does not form a coral band under the jaw.\r
    vec3 neckBase=Diffuse_color.rgb*vec3(0.972,1.022,1.032);\r
    float underJaw=smoothstep(1.30,1.52,worldPosition.y);\r
    vec3 matchedSkin=\r
        neckBase*skinShade+\r
        neckBase*skinAmbient*0.14;\r
    // A soft contact shadow visually joins the independently-authored head\r
    // and body diffuse maps without drawing a hard band at the jaw seam.\r
    matchedSkin*=mix(1.0,0.955,underJaw);\r
    float lowerBody=1.0-smoothstep(0.48,0.88,worldPosition.y);\r
    float surfaceSkinLight=smoothstep(-0.20,0.36,ndotLRaw);\r
    vec3 surfaceSkin=\r
        neckBase*mix(0.76,0.97,surfaceSkinLight)+\r
        neckBase*skinAmbient*0.12;\r
    surfaceSkin*=mix(1.0,0.94,lowerBody);\r
    // Only the neck follows the face-facing light model. Legs and hands use\r
    // their own normals, so the moving key light remains visible on them.\r
    float neckRegion=smoothstep(1.20,1.38,worldPosition.y);\r
    vec3 resolvedSkin=mix(surfaceSkin,matchedSkin,neckRegion);\r
    diffuseColor=mix(diffuseColor,resolvedSkin,skinMask);\r
    //highlight\r
    float specMask = step(0.55, Light_map.b);\r
    float blinnPhong = pow(clamp(ndotH,0.,1.), 24.0);\r
    float nonMetalSpecular = blinnPhong * specMask * 0.16;\r
    float rim = pow(1.0 - ndotV, 4.0) * 0.08;\r
    // Clothing highlights must not leak back onto the matched neck skin.\r
    diffuseColor += vec3(nonMetalSpecular + rim)*(1.0-skinMask);\r
\r
    gl_FragColor=vec4(vec3(diffuseColor),1.);\r
}\r
`,we=`precision mediump float;\r
attribute vec3 position;\r
attribute vec2 uv;\r
attribute vec2 uv1;\r
attribute vec3 normal;\r
\r
uniform mat4 modelMatrix;\r
uniform mat4 viewMatrix;\r
uniform mat4 projectionMatrix;\r
uniform mat4 modelViewMatrix;\r
uniform mat3 normalMatrix;\r
varying vec4 clipSpacePosition;\r
varying vec4 worldPosition;\r
varying vec4 vVPositon;\r
varying vec2 vUv;\r
varying vec2 vUv1;\r
varying vec3 vNormal;\r
varying vec3 vVNormal;\r
\r
// highp  -2^16 - 2^16\r
// mediump -2^10 - 2^10\r
// lowp -2^8 - 2^8\r
mat3 transposeMat3(const in mat3 m){\r
    \r
    mat3 tmp;\r
    \r
    tmp[0]=vec3(m[0].x,m[1].x,m[2].x);\r
    tmp[1]=vec3(m[0].y,m[1].y,m[2].y);\r
    tmp[2]=vec3(m[0].z,m[1].z,m[2].z);\r
    \r
    return tmp;\r
    \r
}\r
mat3 inverse(mat3 m){\r
    float det=m[0][0]*(m[1][1]*m[2][2]-m[2][1]*m[1][2])-\r
    m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+\r
    m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);\r
    \r
    if(det==0.)return mat3(1.);// 返回单位矩阵或处理不可逆的情况\r
    \r
    float invDet=1./det;\r
    \r
    return mat3(\r
        (m[1][1]*m[2][2]-m[2][1]*m[1][2])*invDet,\r
        (m[0][2]*m[2][1]-m[0][1]*m[2][2])*invDet,\r
        (m[0][1]*m[1][2]-m[0][2]*m[1][1])*invDet,\r
        \r
        (m[1][2]*m[2][0]-m[1][0]*m[2][2])*invDet,\r
        (m[0][0]*m[2][2]-m[0][2]*m[2][0])*invDet,\r
        (m[1][0]*m[0][2]-m[0][0]*m[1][2])*invDet,\r
        \r
        (m[1][0]*m[2][1]-m[2][0]*m[1][1])*invDet,\r
        (m[2][0]*m[0][1]-m[0][0]*m[2][1])*invDet,\r
        (m[0][0]*m[1][1]-m[1][0]*m[0][1])*invDet\r
    );\r
}\r
void main(){\r
    vUv=uv;\r
    vUv1=uv1;\r
    vNormal=inverse(transposeMat3(mat3(modelMatrix)))*normal;\r
    vVNormal=normalMatrix*normal;\r
    vVPositon=modelViewMatrix*vec4(position,1.);\r
    vVPositon.xyz+=vVNormal;\r
\r
    // vNormal=normal;\r
    vec4 modelPosition=modelMatrix*vec4(position,1.);\r
    worldPosition=modelPosition;\r
    clipSpacePosition=projectionMatrix*viewMatrix*modelPosition;\r
    gl_Position=clipSpacePosition;\r
    \r
}`,xe=`#define gamma 2.2\r
precision lowp float;\r
varying vec4 clipSpacePosition;\r
varying vec2 vUv;\r
varying vec2 vUv1;\r
varying vec3 vNormal;\r
varying vec4 worldPosition;\r
uniform float _Time;\r
uniform sampler2D _Diffuse;\r
uniform sampler2D _LightMap;\r
uniform sampler2D _rampMap;\r
uniform vec3 ambientLightColor;\r
uniform vec3 cameraPosition;\r
\r
uniform vec3 lightPosition;\r
uniform float lightIntensity;\r
uniform vec3 lightColor;\r
// uniform vec3 directionalLights;\r
#if NUM_DIR_LIGHTS>0\r
struct DirectionalLight{\r
    vec3 direction;\r
    vec3 color;\r
};\r
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];\r
#endif\r
vec3 gammaCorrection(vec3 color){\r
    return pow(color,vec3(1./gamma));\r
}\r
void main(){\r
    \r
    //base color\r
    vec4 Diffuse_color=texture2D(_Diffuse,vec2(vUv.x,vUv.y));\r
    //light map\r
    vec4 Light_map=texture2D(_LightMap,vec2(vUv1.x,vUv.y));\r
    //main light\r
    vec3 lDir=normalize(lightPosition-worldPosition.xyz);\r
    vec3 viewDir=normalize(cameraPosition-worldPosition.xyz);\r
    // dirction dot\r
    float ndotLRaw=dot(normalize(vNormal),lDir);\r
    float ndotL=max(0.,ndotLRaw);\r
    float ndotH=max(0.,dot(vNormal,normalize(vNormal+lDir)));\r
    float ndotV=max(0.,dot(vNormal,viewDir));\r
    float halfLambert=max(0.,dot(vNormal,lDir))*.5+.5;\r
    //sample ramp\r
    vec4 rampColor=texture2D(_rampMap,vec2(halfLambert,Light_map.a));\r
    // vec3 diffuseColor=texture2D(_rampMap,vec2(halfLambert,halfLambert)).rgb;\r
    //AO\r
    float ao=Light_map.r;\r
    float shadow=halfLambert*smoothstep(-.1,.2,ao);\r
    float noMask=step(.9,ao);\r
    shadow=mix(shadow,1.,noMask);\r
    \r
    vec3 diffuseColor=(Diffuse_color*rampColor*shadow).rgb;\r
    diffuseColor+=Diffuse_color.rgb*ambientLightColor*0.11;\r
    float skinWarmth=Diffuse_color.r-Diffuse_color.b;\r
    float skinMask=\r
        smoothstep(0.015,0.075,skinWarmth)*\r
        smoothstep(0.56,0.78,Diffuse_color.g)*\r
        smoothstep(0.68,0.86,Diffuse_color.r);\r
    float lowerBody=1.0-smoothstep(0.48,0.88,worldPosition.y);\r
    float surfaceSkinLight=smoothstep(-0.20,0.36,ndotLRaw);\r
    vec3 surfaceSkin=\r
        Diffuse_color.rgb*mix(0.76,0.97,surfaceSkinLight)+\r
        Diffuse_color.rgb*ambientLightColor*vec3(1.08,0.96,0.92)*0.12;\r
    surfaceSkin*=mix(1.0,0.94,lowerBody);\r
    diffuseColor=mix(diffuseColor,surfaceSkin,skinMask);\r
    //highlight\r
    float blinnPhong=pow(clamp(ndotH,0.,1.),2.);\r
    //非金属的反射率一般为0.04\r
    float nonMetalSpecular=blinnPhong*Light_map.b*.04*2.;\r
    diffuseColor+=nonMetalSpecular*(1.0-skinMask);\r
    \r
    gl_FragColor=vec4(vec3(diffuseColor),1.);\r
}\r
`,ye=`precision mediump float;\r
attribute vec3 position;\r
attribute vec2 uv;\r
attribute vec2 uv1;\r
attribute vec3 normal;\r
\r
uniform mat4 modelMatrix;\r
uniform mat4 viewMatrix;\r
uniform mat4 projectionMatrix;\r
varying vec4 clipSpacePosition;\r
varying vec4 worldPosition;\r
\r
varying vec2 vUv;\r
varying vec2 vUv1;\r
varying vec3 vNormal;\r
\r
// highp  -2^16 - 2^16\r
// mediump -2^10 - 2^10\r
// lowp -2^8 - 2^8\r
mat3 transposeMat3( const in mat3 m ) {\r
\r
	mat3 tmp;\r
\r
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\r
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\r
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\r
\r
	return tmp;\r
\r
}\r
mat3 inverse(mat3 m) {\r
    float det = m[0][0] * (m[1][1] * m[2][2] - m[2][1] * m[1][2]) -\r
                m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +\r
                m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);\r
\r
    if (det == 0.0) return mat3(1.0); // 返回单位矩阵或处理不可逆的情况\r
\r
    float invDet = 1.0 / det;\r
\r
    return mat3(\r
        (m[1][1] * m[2][2] - m[2][1] * m[1][2]) * invDet,\r
        (m[0][2] * m[2][1] - m[0][1] * m[2][2]) * invDet,\r
        (m[0][1] * m[1][2] - m[0][2] * m[1][1]) * invDet,\r
\r
        (m[1][2] * m[2][0] - m[1][0] * m[2][2]) * invDet,\r
        (m[0][0] * m[2][2] - m[0][2] * m[2][0]) * invDet,\r
        (m[1][0] * m[0][2] - m[0][0] * m[1][2]) * invDet,\r
\r
        (m[1][0] * m[2][1] - m[2][0] * m[1][1]) * invDet,\r
        (m[2][0] * m[0][1] - m[0][0] * m[2][1]) * invDet,\r
        (m[0][0] * m[1][1] - m[1][0] * m[0][1]) * invDet\r
    );\r
}\r
void main(){\r
    vUv = uv;\r
    vUv1 = uv1;\r
    vNormal = inverse(transposeMat3(mat3(modelMatrix)))*normal;\r
    // vNormal=normal;\r
    vec4 modelPosition = modelMatrix * vec4( position, 1.0 );\r
    worldPosition = modelPosition;\r
    clipSpacePosition = projectionMatrix * viewMatrix * modelPosition;\r
    gl_Position = clipSpacePosition ;\r
}`,Me=`#define gamma 2.2\r
#define PI 3.1415\r
precision lowp float;\r
varying vec4 clipSpacePosition;\r
varying vec2 vUv;\r
varying vec4 worldPosition;\r
// varying vec3 forwardDirWs;\r
uniform vec3 _worldF;\r
uniform vec3 _worldR;\r
\r
uniform vec3 lightPosition;\r
uniform mat4 modelMatrix;\r
uniform sampler2D _Diffuse;\r
uniform sampler2D _SDF;\r
uniform vec3 ambientLightColor;\r
vec3 gammaCorrection(vec3 color){\r
    return pow(color,vec3(1./gamma));\r
}\r
struct DirectionalLight{\r
    vec3 direction;\r
    vec3 color;\r
};\r
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];\r
\r
void main(){\r
    //  world head dir\r
    vec3 forwardDirWS=_worldF;\r
    vec3 rightDirWS=_worldR;\r
\r
    //sample sdf\r
    vec2 faceShadowUV=vec2(1.0-vUv.x,vUv.y);\r
    //光在右侧\r
    float faceShadow_left=texture2D(_SDF,faceShadowUV).a;\r
    //光在左侧\r
    float faceShadow_right=texture2D(_SDF,vUv).a;\r
    vec3 lDir=normalize(lightPosition-worldPosition.xyz);\r
    // vec3 lDir=directionalLights[0].direction;\r
    float FdotL=clamp(dot(normalize(forwardDirWS),lDir),-1.0,1.0);\r
    float RdotL=clamp(dot(normalize(rightDirWS),lDir),-1.0,1.0);\r
    \r
    // 通过RdotL决定用哪张阴影图,当主光角度大于180选择右侧阴影图。\r
    float shadowTex=RdotL>0.0?faceShadow_right:faceShadow_left;\r
    float faceShadowThreshold=RdotL>0.0?(1.0-acos(RdotL)/PI*2.):(acos(RdotL)/PI*2.-1.);\r
    float shadowFront=smoothstep(\r
        faceShadowThreshold-0.035,\r
        faceShadowThreshold+0.035,\r
        shadowTex\r
    );\r
    \r
    float shadowBehind = smoothstep(-0.18,0.28,FdotL);\r
    float shadow=shadowFront*shadowBehind;\r
\r
    float eyeShadowMask=texture2D(_SDF,faceShadowUV).g;\r
    float eyeMask=step(.5,eyeShadowMask);\r
    shadow=mix(shadow,1.,eyeMask);\r
    vec4 Diffuse_color=texture2D(_Diffuse,vec2(vUv.x,vUv.y));\r
    // Preserve readable anime-style face planes while avoiding a fully black\r
    // unlit half of the face.\r
    shadow=mix(0.86,1.0,clamp(shadow,0.0,1.0));\r
\r
    vec3 diffuseColor=(Diffuse_color*shadow).rgb;\r
    // Keep the face fill slightly warm. A purely blue environment fill makes\r
    // the SDF face look grey next to the warmer skin ramp used by BodyA.\r
    vec3 faceAmbient=ambientLightColor*vec3(1.08,0.96,0.92);\r
    diffuseColor+=Diffuse_color.rgb*faceAmbient*0.14;\r
    gl_FragColor=vec4(vec3(diffuseColor),1.);\r
}\r
`,be=`precision lowp float;\r
attribute vec3 position;\r
attribute vec2 uv;\r
uniform mat4 modelMatrix;\r
uniform mat4 viewMatrix;\r
uniform mat4 projectionMatrix;\r
varying vec4 clipSpacePosition;\r
varying vec4 worldPosition;\r
varying vec3 forwardDirWs;\r
\r
varying vec2 vUv;\r
// highp  -2^16 - 2^16\r
// mediump -2^10 - 2^10\r
// lowp -2^8 - 2^8\r
void main(){\r
    vUv = uv;\r
    vec4 modelPosition = modelMatrix * vec4( position, 1.0 );\r
    forwardDirWs=mat3(modelMatrix)*vec3(0.0,0.0,1.0);\r
    worldPosition = modelPosition;\r
    clipSpacePosition = projectionMatrix * viewMatrix * modelPosition;\r
    gl_Position = clipSpacePosition ;\r
}`,Pe=`#define gamma 2.2\r
precision mediump float;\r
varying vec4 clipSpacePosition;\r
varying vec2 vUv;\r
varying vec2 vUv1;\r
varying vec3 vNormal;\r
varying vec4 worldPosition;\r
uniform float _Time;\r
uniform sampler2D _Diffuse;\r
uniform sampler2D _LightMap;\r
uniform sampler2D _rampMap;\r
uniform vec3 ambientLightColor;\r
uniform vec3 cameraPosition;\r
\r
uniform vec3 lightPosition;\r
uniform float lightIntensity;\r
uniform vec3 lightColor;\r
// uniform vec3 directionalLights;\r
#if NUM_DIR_LIGHTS>0\r
struct DirectionalLight{\r
    vec3 direction;\r
    vec3 color;\r
};\r
uniform DirectionalLight directionalLights[NUM_DIR_LIGHTS];\r
#endif\r
vec3 gammaCorrection(vec3 color){\r
    return pow(color,vec3(1./gamma));\r
}\r
void main(){\r
\r
    //base color\r
    vec4 Diffuse_color=texture2D(_Diffuse,vec2(vUv.x,vUv.y));\r
    //light map\r
    vec4 Light_map=texture2D(_LightMap,vec2(vUv1.x,vUv.y));\r
    //main light\r
    vec3 lDir=normalize(lightPosition - worldPosition.xyz);\r
    vec3 viewDir=normalize(cameraPosition-worldPosition.xyz);\r
    // dirction dot\r
    float ndotLRaw=dot(normalize(vNormal),lDir);\r
    float ndotL=max(0.,ndotLRaw);\r
    float ndotH=max(0.,dot(normalize(vNormal),normalize(viewDir+lDir)));\r
    float ndotV=max(0.,dot(normalize(vNormal),viewDir));\r
    float halfLambert=ndotL*0.5+0.5;\r
    //sample ramp\r
    float rampBand = smoothstep(0.28, 0.78, halfLambert);\r
    vec4 rampColor=texture2D(_rampMap,vec2(rampBand,clamp(Light_map.a,0.02,0.98)));\r
    //AO\r
    float ao=clamp(Light_map.r,0.0,1.0);\r
    float shadow=smoothstep(0.1,0.42,halfLambert);\r
    float noMask=step(.9,ao);\r
    shadow=mix(shadow,1.,noMask)*mix(0.72,1.0,ao);\r
\r
    vec3 diffuseColor=(Diffuse_color.rgb*rampColor.rgb)*shadow;\r
    diffuseColor+=Diffuse_color.rgb*ambientLightColor*0.13;\r
    float specMask = smoothstep(0.35, 0.85, Light_map.b);\r
    float anisotropicSpec = pow(clamp(ndotH,0.,1.), 42.0) * specMask * 0.22;\r
    float rim = pow(1.0 - ndotV, 3.6) * 0.14;\r
    diffuseColor += vec3(anisotropicSpec + rim);\r
    gl_FragColor=vec4(vec3(diffuseColor),1.);\r
}\r
`,De=`precision mediump float;\r
attribute vec3 position;\r
attribute vec2 uv;\r
attribute vec2 uv1;\r
attribute vec3 normal;\r
\r
uniform mat4 modelMatrix;\r
uniform mat4 viewMatrix;\r
uniform mat4 projectionMatrix;\r
varying vec4 clipSpacePosition;\r
varying vec4 worldPosition;\r
\r
varying vec2 vUv;\r
varying vec2 vUv1;\r
varying vec3 vNormal;\r
\r
// highp  -2^16 - 2^16\r
// mediump -2^10 - 2^10\r
// lowp -2^8 - 2^8\r
mat3 transposeMat3( const in mat3 m ) {\r
\r
	mat3 tmp;\r
\r
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\r
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\r
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\r
\r
	return tmp;\r
\r
}\r
mat3 inverse(mat3 m) {\r
    float det = m[0][0] * (m[1][1] * m[2][2] - m[2][1] * m[1][2]) -\r
                m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +\r
                m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);\r
\r
    if (det == 0.0) return mat3(1.0); // 返回单位矩阵或处理不可逆的情况\r
\r
    float invDet = 1.0 / det;\r
\r
    return mat3(\r
        (m[1][1] * m[2][2] - m[2][1] * m[1][2]) * invDet,\r
        (m[0][2] * m[2][1] - m[0][1] * m[2][2]) * invDet,\r
        (m[0][1] * m[1][2] - m[0][2] * m[1][1]) * invDet,\r
\r
        (m[1][2] * m[2][0] - m[1][0] * m[2][2]) * invDet,\r
        (m[0][0] * m[2][2] - m[0][2] * m[2][0]) * invDet,\r
        (m[1][0] * m[0][2] - m[0][0] * m[1][2]) * invDet,\r
\r
        (m[1][0] * m[2][1] - m[2][0] * m[1][1]) * invDet,\r
        (m[2][0] * m[0][1] - m[0][0] * m[2][1]) * invDet,\r
        (m[0][0] * m[1][1] - m[1][0] * m[0][1]) * invDet\r
    );\r
}\r
void main(){\r
    vUv = uv;\r
    vUv1 = uv1;\r
    vNormal = inverse(transposeMat3(mat3(modelMatrix)))*normal;\r
    // vNormal=normal;\r
    vec4 modelPosition = modelMatrix * vec4( position, 1.0 );\r
    worldPosition = modelPosition;\r
    clipSpacePosition = projectionMatrix * viewMatrix * modelPosition;\r
    gl_Position = clipSpacePosition ;\r
}`,_e=new j,O=new ce,Se=new he;async function Ce(){try{const i=await Se.loadAsync("/shared/textures/hdr/PaintedSky_Dawn.hdr"),t=i.clone();t.mapping=re,t.offset.y=.48,t.repeat.y=.5,t.wrapT=b;const e=i.clone();return e.mapping=ne,e.offset.y=.48,e.repeat.y=.5,e.wrapT=b,{environmentMap:t,skyMap:e}}catch(i){return console.warn("StarRailNPR HDR 加载失败，将回退到纯色环境。",i),{environmentMap:null,skyMap:null}}}function Le(i){i.onBeforeCompile=t=>{const e=`vec4 mvPosition = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
        #endif
        mvPosition = modelViewMatrix * mvPosition;
        vec4 propos = projectionMatrix * mvPosition;
        propos.z = propos.w * 0.999999;
        gl_Position = propos;`;t.vertexShader=t.vertexShader.replace("#include <project_vertex>",e),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
            diffuseColor.rgb *= 1.7;`)},i.needsUpdate=!0}async function ke(i){try{const t=await O.loadAsync("/shared/models/skybox/SM_SkySphere.FBX"),e=t.children[0];if(e instanceof f&&i){const r=e.material;r.map=i,r.color&&r.color.set(16777215),Le(r)}return t.scale.set(1e3,1e3,1e3),t.renderOrder=-10,t.frustumCulled=!1,t.name="StarRailSkySphere",t}catch(t){return console.warn("StarRailNPR 天空球模型加载失败。",t),null}}async function v(i,t=!1){const e=await _e.loadAsync(i);return t&&(e.colorSpace=H),e}async function Re(i){const t=await O.loadAsync("/shared/models/FBX/37_5.fbx");t.updateMatrixWorld(!0);const[e,r,a,o,m,d,s,c,g,h]=await Promise.all([v("/shared/textures/37/March7thBodyADiffuse.png",!0),v("/shared/textures/37/March7thBodyALightMap.png"),v("/shared/textures/37/March7thBodyAShadowRamp.jpg",!0),v("/shared/textures/37/March7thBodyBDiffuse.png",!0),v("/shared/textures/37/March7thBodyBLightMap.png"),v("/shared/textures/37/March7thHeadADiffuse.png",!0),v("/shared/textures/37/March7thHeadSDF.png"),v("/shared/textures/37/March7thHairADiffuse.png",!0),v("/shared/textures/37/March7thHairALightMap.png"),v("/shared/textures/37/March7thHairAShadowRamp.jpg")]);a.generateMipmaps=!1,h.generateMipmaps=!1,a.minFilter=y,a.magFilter=y,h.minFilter=y,h.magFilter=y,a.needsUpdate=!0,h.needsUpdate=!0;const p=new l(0,0,1).transformDirection(t.matrixWorld).normalize(),V=new l(-1,0,0).transformDirection(t.matrixWorld).normalize(),C=t.getObjectByName("March7thBodyA");C instanceof f&&(C.material=new u({vertexShader:we,fragmentShader:ge,uniforms:{...M.lights,_Diffuse:{value:e},_LightMap:{value:r},_rampMap:{value:a},lightPosition:{value:i},_CharacterForward:{value:p}},lights:!0,side:2}));const L=t.getObjectByName("March7thBodyB");L instanceof f&&(L.material=new u({vertexShader:ye,fragmentShader:xe,uniforms:{...M.lights,_Diffuse:{value:o},_LightMap:{value:m},_rampMap:{value:a},lightPosition:{value:i}},lights:!0,side:2}));const k=t.getObjectByName("March7thHeadA");k instanceof f&&(k.material=new u({vertexShader:be,fragmentShader:Me,uniforms:{...M.lights,_Diffuse:{value:d},_SDF:{value:s},lightPosition:{value:i},_worldF:{value:p},_worldR:{value:V}},lights:!0,side:2}));const P=t.getObjectByName("March7thHeadB");P instanceof f&&(P.material=new E({color:"#6b3c50",transparent:!0,opacity:.42,depthWrite:!1,alphaTest:.02,toneMapped:!1,side:2}),P.renderOrder=4);const R=t.getObjectByName("March7thHairA");R instanceof f&&(R.material=new u({vertexShader:De,fragmentShader:Pe,uniforms:{...M.lights,_Diffuse:{value:c},_LightMap:{value:g},_rampMap:{value:h},lightPosition:{value:i}},lights:!0,side:2})),t.updateMatrixWorld(!0);const T=new B().setFromObject(t),z=T.getCenter(new l);return t.position.x-=z.x,t.position.z-=z.z,t.position.y-=T.min.y,t.updateMatrixWorld(!0),t}function Te(i){const t=new ie(1e3,1e3,100,100);t.rotateX(-Math.PI/2);const e=new f(t,new E({side:0}));return e.renderOrder=3,e.position.y=i,e.name="StarRailWater",e}function S(i,t){i.forEach(e=>{e instanceof W&&e.position.copy(t)})}function F(i,t,e){if(!(i instanceof f)||!(i.material instanceof te))return;const r=i.material.uniforms;r.uSunDirection&&r.uSunDirection.value.copy(t).normalize(),r.uTime&&(r.uTime.value=e)}function ze(i){const t=new W("#fff1dc",2.15),e=new ae("#e3e8ff",1.38),r=[t,e];return S(r,i),r}async function Ae(){const i=new l(4.2,6.4,10.5),{environmentMap:t,skyMap:e}=await Ce(),r=await Re(i),a=new B().setFromObject(r),o=a.getSize(new l),m=Math.max(o.y,1),d=a.min.y-Math.max(m*.006,.012),s=new l(0,a.min.y+m*.52,0),c=new l(m*.1,s.y+m*.08,m*1.48),g=await ke(e);return{character:r,waterPlane:Te(d),lights:ze(i),lightPosition:i,skybox:g,environmentMap:t,cameraTarget:s,cameraPosition:c}}class Oe{constructor(){n(this,"engine",null);n(this,"container",null);n(this,"animationId",null);n(this,"glassReflect",null);n(this,"gui",null);n(this,"bundle",null);n(this,"clock",new U);n(this,"lightOrbitAngle",0);n(this,"previousElapsedTime",0);n(this,"panTargetAnchor",new l);n(this,"clampedPanTarget",new l);n(this,"params",{cameraX:0,cameraY:1.5,cameraZ:4,targetX:0,targetY:1,targetZ:0,lightX:0,lightY:1.7,lightZ:30,autoRotateLight:!1,lightPaused:!1,lightRotationSpeed:.28,lightOrbitRadius:9.2})}getStatsSource(){var e;const t=(e=this.engine)==null?void 0:e.renderer;return t?{kind:"three",renderer:t}:null}async init(t,e){this.engine&&this.destroy(),this.container=t,e&&e(10),this.engine=new ve(t),this.engine.renderer.outputColorSpace=H,this.engine.renderer.toneMapping=oe,this.engine.renderer.toneMappingExposure=1.4,this.engine.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.resize(t.clientWidth,t.clientHeight),e&&e(35),this.bundle=await Ae(),this.syncParamsFromBundle(),this.applyCameraPreset(),this.engine.addObject(this.bundle.character),this.engine.addObject(this.bundle.waterPlane),this.bundle.environmentMap&&(this.engine.scene.environment=this.bundle.environmentMap,this.engine.scene.environmentIntensity=1.58),this.bundle.skybox?(this.engine.scene.background=null,this.engine.scene.add(this.bundle.skybox)):this.bundle.environmentMap&&(this.engine.scene.background=this.bundle.environmentMap),this.engine.addObject(...this.bundle.lights),e&&e(70),this.glassReflect=new ue(this.bundle.waterPlane,this.engine.camera,this.engine.scene,this.engine.renderer),this.glassReflect.render(this.engine.camera,this.engine.scene,this.engine.renderer),e&&e(100),this.startLoop()}setDebug(t){this.gui=t;const e=t.addFolder("星穹角色渲染");e.add(this.params,"cameraX",-10,10,.01).name("相机 X").onChange(()=>this.applyCameraPreset()),e.add(this.params,"cameraY",-2,8,.01).name("相机 Y").onChange(()=>this.applyCameraPreset()),e.add(this.params,"cameraZ",1,12,.01).name("相机 Z").onChange(()=>this.applyCameraPreset()),e.add(this.params,"targetX",-5,5,.01).name("目标 X").onChange(()=>this.applyCameraPreset()),e.add(this.params,"targetY",-2,5,.01).name("目标 Y").onChange(()=>this.applyCameraPreset()),e.add(this.params,"targetZ",-5,5,.01).name("目标 Z").onChange(()=>this.applyCameraPreset()),e.add(this.params,"autoRotateLight").name("播放光照"),e.add(this.params,"lightPaused").name("暂停播放"),e.add(this.params,"lightRotationSpeed",.02,1.2,.01).name("旋转速度"),e.add(this.params,"lightOrbitRadius",2,30,.1).name("环绕半径"),e.add(this.params,"lightX",-30,30,.01).name("主光 X").listen().onChange(r=>{this.updateLightPosition("x",Number(r))}),e.add(this.params,"lightY",-30,30,.01).name("主光 Y").listen().onChange(r=>{this.updateLightPosition("y",Number(r))}),e.add(this.params,"lightZ",-30,30,.01).name("主光 Z").listen().onChange(r=>{this.updateLightPosition("z",Number(r))}),e.open()}resize(t,e){this.engine&&(!t||!e||(this.engine.renderer.setSize(t,e),this.engine.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.engine.camera.aspect=t/e,this.engine.camera.updateProjectionMatrix(),this.engine.composer.setSize(t,e)))}destroy(){var t,e;this.animationId!==null&&(cancelAnimationFrame(this.animationId),this.animationId=null),this.engine&&(this.engine.composer.dispose(),this.bundle&&(this.engine.scene.remove(this.bundle.character),this.engine.scene.remove(this.bundle.waterPlane),this.bundle.lights.forEach(r=>{var a;return(a=this.engine)==null?void 0:a.scene.remove(r)}),this.bundle.skybox&&this.engine.scene.remove(this.bundle.skybox)),this.engine.scene.background=null,this.engine.scene.environment=null,this.engine.renderer.domElement.parentElement===this.container&&((t=this.container)==null||t.removeChild(this.engine.renderer.domElement)),this.engine.renderer.dispose(),this.engine.destroy(),this.engine=null),(e=this.glassReflect)==null||e.dispose(),this.glassReflect=null,this.bundle=null,this.container=null,this.gui=null}getStats(){if(!this.engine)return{memory:0,drawCalls:0};const t=this.engine.renderer;return{memory:t.info.memory.geometries+t.info.memory.textures,drawCalls:t.info.render.calls}}captureScreenshot(){return this.engine?(this.engine.renderer.render(this.engine.scene,this.engine.camera),this.engine.renderer.domElement.toDataURL("image/png")):""}startLoop(){const t=()=>{if(!this.engine||!this.glassReflect||!this.bundle)return;const e=this.clock.getElapsedTime(),r=Math.min(Math.max(e-this.previousElapsedTime,0),.1);this.previousElapsedTime=e,this.params.autoRotateLight&&!this.params.lightPaused&&(this.lightOrbitAngle+=r*this.params.lightRotationSpeed,this.params.lightX=Math.cos(this.lightOrbitAngle)*this.params.lightOrbitRadius,this.params.lightZ=Math.sin(this.lightOrbitAngle)*this.params.lightOrbitRadius,this.bundle.lightPosition.set(this.params.lightX,this.params.lightY,this.params.lightZ),S(this.bundle.lights,this.bundle.lightPosition)),F(this.bundle.skybox,this.bundle.lightPosition,e),this.engine.orbitcontrols.update(),this.constrainOrbitTarget(),this.glassReflect.render(this.engine.camera,this.engine.scene,this.engine.renderer),this.engine.renderer.render(this.engine.scene,this.engine.camera),this.animationId=requestAnimationFrame(t)};t()}applyCameraPreset(){this.engine&&(this.engine.camera.position.set(this.params.cameraX,this.params.cameraY,this.params.cameraZ),this.engine.orbitcontrols.target.copy(new l(this.params.targetX,this.params.targetY,this.params.targetZ)),this.panTargetAnchor.copy(this.engine.orbitcontrols.target),this.engine.orbitcontrols.update(),this.engine.camera instanceof w&&this.engine.camera.lookAt(this.engine.orbitcontrols.target))}constrainOrbitTarget(){if(!this.engine)return;const t=this.engine.orbitcontrols;this.clampedPanTarget.set(Math.min(Math.max(t.target.x,this.panTargetAnchor.x-.7),this.panTargetAnchor.x+.7),Math.min(Math.max(t.target.y,this.panTargetAnchor.y-.32),this.panTargetAnchor.y+.45),Math.min(Math.max(t.target.z,this.panTargetAnchor.z-.6),this.panTargetAnchor.z+.6)),this.clampedPanTarget.equals(t.target)||(this.engine.camera.position.add(this.clampedPanTarget.clone().sub(t.target)),t.target.copy(this.clampedPanTarget))}syncParamsFromBundle(){this.bundle&&(this.params.cameraX=this.bundle.cameraPosition.x,this.params.cameraY=this.bundle.cameraPosition.y,this.params.cameraZ=this.bundle.cameraPosition.z,this.params.targetX=this.bundle.cameraTarget.x,this.params.targetY=this.bundle.cameraTarget.y,this.params.targetZ=this.bundle.cameraTarget.z,this.params.lightX=this.bundle.lightPosition.x,this.params.lightY=this.bundle.lightPosition.y,this.params.lightZ=this.bundle.lightPosition.z,this.params.lightOrbitRadius=Math.hypot(this.bundle.lightPosition.x,this.bundle.lightPosition.z),this.lightOrbitAngle=Math.atan2(this.bundle.lightPosition.z,this.bundle.lightPosition.x))}updateLightPosition(t,e){this.bundle&&(this.bundle.lightPosition[t]=e,(t==="x"||t==="z")&&(this.params.lightOrbitRadius=Math.max(Math.hypot(this.bundle.lightPosition.x,this.bundle.lightPosition.z),.01),this.lightOrbitAngle=Math.atan2(this.bundle.lightPosition.z,this.bundle.lightPosition.x)),S(this.bundle.lights,this.bundle.lightPosition),F(this.bundle.skybox,this.bundle.lightPosition,this.clock.getElapsedTime()))}}export{Oe as StarRailNPRWork};
