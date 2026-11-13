var Ee=Object.defineProperty;var Fe=(l,o,e)=>o in l?Ee(l,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[o]=e;var p=(l,o,e)=>(Fe(l,typeof o!="symbol"?o+"":o,e),e);import{Y as K,a0 as y,ad as d,bk as We,b4 as Ue,b0 as R,b8 as de,a4 as ke,aS as Be,cd as me,eC as pe,aA as ae,cH as _e,c_ as Ae,da as Ne,df as Ie,a1 as se,a6 as le,ak as V,aL as $,c5 as ge,a_ as Oe,eQ as Ge,dl as je,bI as Ve,bd as fe,bE as ve,bb as $e,a3 as Re,aX as Ke,aE as Q,b6 as te,aa as ye,Z as B,bi as ue,af as Ye,c7 as qe,c8 as Je,eR as Ze,an as Xe,X as Qe,cl as et,au as tt,ck as at,as as ot,cm as it,b1 as xe,a9 as nt,c4 as st,a8 as rt,aI as lt,ae as ct,a7 as ut,aq as ht,ap as dt,aJ as mt,aB as pt,b2 as gt}from"./index-81221b28.js";class ft extends K{constructor(o,e={}){super(o),this.isWater=!0;const t=this,a=e.textureWidth!==void 0?e.textureWidth:512,i=e.textureHeight!==void 0?e.textureHeight:512,n=e.clipBias!==void 0?e.clipBias:0,h=e.alpha!==void 0?e.alpha:1,m=e.time!==void 0?e.time:0,s=e.waterNormals!==void 0?e.waterNormals:null,D=e.sunDirection!==void 0?e.sunDirection:new y(.70707,.70707,0),u=new d(e.sunColor!==void 0?e.sunColor:16777215),c=new d(e.waterColor!==void 0?e.waterColor:8355711),b=e.eye!==void 0?e.eye:new y(0,0,0),C=e.distortionScale!==void 0?e.distortionScale:20,L=e.side!==void 0?e.side:We,N=e.fog!==void 0?e.fog:!1,T=new Ue,z=new y,k=new y,U=new y,_=new R,O=new y(0,0,-1),E=new de,F=new y,Y=new y,H=new de,G=new R,A=new ke,oe=new Be(a,i),q={name:"MirrorShader",uniforms:me.merge([pe.fog,pe.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new R},sunColor:{value:new d(8355711)},sunDirection:{value:new y(.70707,.70707,0)},eye:{value:new y},waterColor:{value:new d(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},r=new ae({name:q.name,uniforms:me.clone(q.uniforms),vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,lights:!0,side:L,fog:N});r.uniforms.mirrorSampler.value=oe.texture,r.uniforms.textureMatrix.value=G,r.uniforms.alpha.value=h,r.uniforms.time.value=m,r.uniforms.normalSampler.value=s,r.uniforms.sunColor.value=u,r.uniforms.waterColor.value=c,r.uniforms.sunDirection.value=D,r.uniforms.distortionScale.value=C,r.uniforms.eye.value=b,t.material=r,t.onBeforeRender=function(v,g,x){if(k.setFromMatrixPosition(t.matrixWorld),U.setFromMatrixPosition(x.matrixWorld),_.extractRotation(t.matrixWorld),z.set(0,0,1),z.applyMatrix4(_),F.subVectors(k,U),F.dot(z)>0)return;F.reflect(z).negate(),F.add(k),_.extractRotation(x.matrixWorld),O.set(0,0,-1),O.applyMatrix4(_),O.add(U),Y.subVectors(k,O),Y.reflect(z).negate(),Y.add(k),A.position.copy(F),A.up.set(0,1,0),A.up.applyMatrix4(_),A.up.reflect(z),A.lookAt(Y),A.far=x.far,A.updateMatrixWorld(),A.projectionMatrix.copy(x.projectionMatrix),G.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),G.multiply(A.projectionMatrix),G.multiply(A.matrixWorldInverse),T.setFromNormalAndCoplanarPoint(z,k),T.applyMatrix4(A.matrixWorldInverse),E.set(T.normal.x,T.normal.y,T.normal.z,T.constant);const w=A.projectionMatrix;H.x=(Math.sign(E.x)+w.elements[8])/w.elements[0],H.y=(Math.sign(E.y)+w.elements[9])/w.elements[5],H.z=-1,H.w=(1+w.elements[10])/w.elements[14],E.multiplyScalar(2/E.dot(H)),w.elements[2]=E.x,w.elements[6]=E.y,w.elements[10]=E.z+1-n,w.elements[14]=E.w,b.setFromMatrixPosition(x.matrixWorld);const S=v.getRenderTarget(),P=v.xr.enabled,f=v.shadowMap.autoUpdate;t.visible=!1,v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(oe),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(g,A),t.visible=!0,v.xr.enabled=P,v.shadowMap.autoUpdate=f,v.setRenderTarget(S);const M=x.viewport;M!==void 0&&v.state.viewport(M)}}}const J=[{hour:0,ambient:new d("#203754"),sky:new d("#426894"),ground:new d("#111a25"),sideBounce:new d("#27506a"),intensity:.94},{hour:6,ambient:new d("#8d99a7"),sky:new d("#c5d7e7"),ground:new d("#6d5a4d"),sideBounce:new d("#e6a26b"),intensity:.92},{hour:12,ambient:new d("#b8c9d2"),sky:new d("#d8ecf1"),ground:new d("#71806c"),sideBounce:new d("#9dc0b8"),intensity:1.02},{hour:18,ambient:new d("#69728a"),sky:new d("#9ba8c2"),ground:new d("#513f3f"),sideBounce:new d("#ed8f62"),intensity:.94},{hour:24,ambient:new d("#203754"),sky:new d("#426894"),ground:new d("#111a25"),sideBounce:new d("#27506a"),intensity:.94}],we=new d,Z=new d,X=new d,W=new d,re=new y;class vt{constructor(o){p(this,"probe",new _e(void 0,1));p(this,"enabled",!0);p(this,"stateIntensity",1);p(this,"strengthMultiplier",1);this.scene=o,o.add(this.probe),this.update(18.5)}setEnabled(o){this.enabled=o,this.applyIntensity()}setStrength(o){this.strengthMultiplier=o,this.applyIntensity()}update(o){const e=(o%24+24)%24;let t=J[0],a=J[1];for(let s=0;s<J.length-1;s+=1)if(e>=J[s].hour&&e<=J[s+1].hour){t=J[s],a=J[s+1];break}const i=Math.max(.001,a.hour-t.hour),n=(e-t.hour)/i,h=n*n*(3-2*n);we.copy(t.ambient).lerp(a.ambient,h),Z.copy(t.sky).lerp(a.sky,h),X.copy(t.ground).lerp(a.ground,h),W.copy(t.sideBounce).lerp(a.sideBounce,h);const m=this.probe.sh.coefficients;m.forEach(s=>s.set(0,0,0)),this.setCoefficient(0,we,1.28),re.set(Z.r-X.r,Z.g-X.g,Z.b-X.b),m[1].copy(re).multiplyScalar(.29),m[2].set(W.r,W.g,W.b).multiplyScalar(-.1),m[3].set(W.r,W.g,W.b).multiplyScalar(.21),re.set(Z.r+X.r,Z.g+X.g,Z.b+X.b),m[6].copy(re).multiplyScalar(.06),m[8].set(W.r,W.g,W.b).multiplyScalar(-.035),this.stateIntensity=t.intensity+(a.intensity-t.intensity)*h,this.applyIntensity()}dispose(){this.scene.remove(this.probe)}setCoefficient(o,e,t){this.probe.sh.coefficients[o].set(e.r,e.g,e.b).multiplyScalar(t)}applyIntensity(){this.probe.intensity=this.enabled?this.stateIntensity*this.strengthMultiplier:0}}class yt extends ae{constructor(){super({transparent:!1,blending:Ae,blendSrc:Ne,blendDst:Ie,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uSunDirection:{value:new y(.5,.7,-.3).normalize()},uMoonDirection:{value:new y(-.5,.7,.3).normalize()},uMoonTexture:{value:null},uGalaxyMaskTexture:{value:null},uDaylight:{value:1},uNight:{value:0},uTwilight:{value:0},uTime:{value:0},uSunAngularRadius:{value:.012},uMoonAngularRadius:{value:.024},uStarIntensity:{value:.82},uMoonPhase:{value:.5},uGalaxyIntensity:{value:.42}},vertexShader:`
                varying vec3 vRayDirection;
                uniform mat4 uInverseProjection;
                uniform mat4 uInverseView;

                void main() {
                    vec4 view = uInverseProjection * vec4(position.xy, 1.0, 1.0);
                    view /= view.w;
                    vRayDirection = normalize((uInverseView * vec4(view.xyz, 0.0)).xyz);
                    gl_Position = vec4(position.xy, 1.0, 1.0);
                }
            `,fragmentShader:`
                precision highp float;
                varying vec3 vRayDirection;
                uniform vec3 uSunDirection;
                uniform vec3 uMoonDirection;
                uniform sampler2D uMoonTexture;
                uniform sampler2D uGalaxyMaskTexture;
                uniform float uDaylight;
                uniform float uNight;
                uniform float uTwilight;
                uniform float uTime;
                uniform float uSunAngularRadius;
                uniform float uMoonAngularRadius;
                uniform float uStarIntensity;
                uniform float uMoonPhase;
                uniform float uGalaxyIntensity;

                float hash13(vec3 p3) {
                    p3 = fract(p3 * 0.1031);
                    p3 += dot(p3, p3.zyx + 31.32);
                    return fract((p3.x + p3.y) * p3.z);
                }

                float valueNoise3(vec3 p) {
                    vec3 cell = floor(p);
                    vec3 local = fract(p);
                    local = local * local * (3.0 - 2.0 * local);
                    float n000 = hash13(cell);
                    float n100 = hash13(cell + vec3(1.0, 0.0, 0.0));
                    float n010 = hash13(cell + vec3(0.0, 1.0, 0.0));
                    float n110 = hash13(cell + vec3(1.0, 1.0, 0.0));
                    float n001 = hash13(cell + vec3(0.0, 0.0, 1.0));
                    float n101 = hash13(cell + vec3(1.0, 0.0, 1.0));
                    float n011 = hash13(cell + vec3(0.0, 1.0, 1.0));
                    float n111 = hash13(cell + vec3(1.0, 1.0, 1.0));
                    float z0 = mix(mix(n000, n100, local.x), mix(n010, n110, local.x), local.y);
                    float z1 = mix(mix(n001, n101, local.x), mix(n011, n111, local.x), local.y);
                    return mix(z0, z1, local.z);
                }

                float galaxyFbm(vec3 direction) {
                    float result = 0.0;
                    float amplitude = 0.56;
                    vec3 p = direction * 4.8 + vec3(7.1, 13.7, 3.9);
                    for (int octave = 0; octave < 4; octave++) {
                        result += valueNoise3(p) * amplitude;
                        p = p * 2.03 + vec3(1.7, -2.1, 0.9);
                        amplitude *= 0.48;
                    }
                    return result;
                }

                float angularDisk(vec3 ray, vec3 direction, float radius, float softness) {
                    float cosineRadius = cos(radius);
                    return smoothstep(cosineRadius - softness, cosineRadius + softness,
                        dot(ray, normalize(direction)));
                }

                vec2 moonUv(vec3 ray, vec3 moonDirection, float radius) {
                    vec3 moon = normalize(moonDirection);
                    vec3 reference = abs(moon.y) > 0.94
                        ? vec3(1.0, 0.0, 0.0)
                        : vec3(0.0, 1.0, 0.0);
                    vec3 right = normalize(cross(reference, moon));
                    vec3 up = normalize(cross(moon, right));
                    float scale = max(sin(radius), 0.0001);
                    return vec2(dot(ray, right), dot(ray, up)) / scale * 0.5 + 0.5;
                }

                void main() {
                    vec3 ray = normalize(vRayDirection);
                    vec3 sunDirection = normalize(uSunDirection);
                    vec3 moonDirection = normalize(uMoonDirection);
                    vec3 color = vec3(0.0);
                    float alpha = 0.0;

                    // 手绘银河遮罩固定在世界空间的一块天空穹顶上。局部切平面
                    // 投影保留生成图的弯曲银道与中央暗裂，不会粘在屏幕上。
                    vec3 galaxyCenter = normalize(vec3(-0.08, 0.5, -0.86));
                    vec3 galaxyRight = normalize(cross(vec3(0.0, 1.0, 0.0), galaxyCenter));
                    vec3 galaxyUp = normalize(cross(galaxyCenter, galaxyRight));
                    float galaxyFacing = dot(ray, galaxyCenter);
                    vec2 galaxyLocal = vec2(
                        dot(ray, galaxyRight),
                        dot(ray, galaxyUp)
                    ) / max(galaxyFacing, 0.22);
                    // 纹理中的银道沿左下到右上延伸。分别缩放沿线与横向坐标，
                    // 保持它贯穿天空，同时将宽度压到参考图的细长比例。
                    float galaxyLocalAlong = (galaxyLocal.x + galaxyLocal.y) * 0.70710678;
                    float galaxyLocalAcross = (galaxyLocal.y - galaxyLocal.x) * 0.70710678;
                    vec2 galaxyUvDiagonal = vec2(
                        galaxyLocalAlong * 0.3,
                        galaxyLocalAcross * 0.74
                    );
                    vec2 galaxyUv = vec2(
                        galaxyUvDiagonal.x - galaxyUvDiagonal.y,
                        galaxyUvDiagonal.x + galaxyUvDiagonal.y
                    ) * 0.70710678 + 0.5;
                    // 两次缓慢滚动的噪声采样对应文章中的 GalaxyNoiseTex 双采样。
                    float galaxyNoiseLarge = galaxyFbm(ray + vec3(uTime * 0.0025, 0.0, 0.0));
                    float galaxyNoiseFine = galaxyFbm(
                        ray.zxy * 1.87 + vec3(0.21, -0.37 + uTime * 0.0035, 0.16)
                    );
                    galaxyUv += vec2(galaxyNoiseLarge - 0.5, galaxyNoiseFine - 0.5) * 0.028;
                    float galaxyUvBounds = smoothstep(0.0, 0.075, galaxyUv.x)
                        * smoothstep(0.0, 0.075, galaxyUv.y)
                        * smoothstep(0.0, 0.075, 1.0 - galaxyUv.x)
                        * smoothstep(0.0, 0.075, 1.0 - galaxyUv.y);
                    vec3 galaxyTextureColor = texture2D(
                        uGalaxyMaskTexture,
                        clamp(galaxyUv, 0.0, 1.0)
                    ).rgb;
                    // v3 是带深蓝底色的 sRGB 彩图。解码到线性空间后先扣除底色，
                    // 再用低阈值恢复星云范围；不能沿用灰度遮罩的 0.1~0.84 阈值。
                    vec3 galaxyTextureSignal = max(
                        galaxyTextureColor - vec3(0.0015, 0.004, 0.012),
                        vec3(0.0)
                    );
                    float galaxyTexturePeak = max(
                        galaxyTextureSignal.r,
                        max(galaxyTextureSignal.g, galaxyTextureSignal.b)
                    );
                    float galaxyBodyMask = smoothstep(0.018, 0.24, galaxyTexturePeak);
                    vec3 galaxyTextureHue = galaxyTextureSignal
                        / max(galaxyTexturePeak, 0.001);
                    galaxyBodyMask *= galaxyUvBounds * smoothstep(0.24, 0.5, galaxyFacing);

                    // 从同一张遮罩的横向邻域提取外晕、亮脊和中央尘埃带，避免再引入
                    // 一张颜色贴图。生成遮罩里的黑色裂隙会成为真正的吸光结构。
                    vec2 galaxyAcross = normalize(vec2(-0.72, 0.69));
                    vec3 galaxySideColorA = texture2D(
                        uGalaxyMaskTexture,
                        clamp(galaxyUv + galaxyAcross * 0.018, 0.0, 1.0)
                    ).rgb;
                    vec3 galaxySideColorB = texture2D(
                        uGalaxyMaskTexture,
                        clamp(galaxyUv - galaxyAcross * 0.018, 0.0, 1.0)
                    ).rgb;
                    vec3 galaxySideSignalA = max(
                        galaxySideColorA - vec3(0.0015, 0.004, 0.012),
                        vec3(0.0)
                    );
                    vec3 galaxySideSignalB = max(
                        galaxySideColorB - vec3(0.0015, 0.004, 0.012),
                        vec3(0.0)
                    );
                    float galaxySideA = smoothstep(
                        0.018,
                        0.24,
                        max(galaxySideSignalA.r, max(galaxySideSignalA.g, galaxySideSignalA.b))
                    );
                    float galaxySideB = smoothstep(
                        0.018,
                        0.24,
                        max(galaxySideSignalB.r, max(galaxySideSignalB.g, galaxySideSignalB.b))
                    );
                    float galaxyNeighbour = (galaxySideA + galaxySideB) * 0.5;
                    float galaxyDust = smoothstep(0.035, 0.3, galaxyNeighbour - galaxyBodyMask);
                    galaxyDust *= galaxyUvBounds * smoothstep(0.2, 0.46, galaxyFacing);
                    float galaxyHalo = smoothstep(0.18, 0.68, max(galaxyBodyMask, galaxyNeighbour));
                    float galaxyRidge = smoothstep(0.55, 0.94, galaxyBodyMask);

                    // 两次不同坐标与尺度的采样分别控制大星云和细碎结构，
                    // 相当于参考 Shader 中的两张滚动 GalaxyNoiseTex。
                    float galaxyStructure = smoothstep(0.28, 0.86, galaxyNoiseLarge)
                        * (0.48 + galaxyNoiseFine * 0.68);
                    // Debug 滑杆到 1.2 时也保持曝光稳定，避免线性放大把纹理冲成白块。
                    float galaxyExposure = 1.0 - exp(-uGalaxyIntensity * 1.35);
                    float galaxyCloud = galaxyBodyMask * galaxyStructure;
                    galaxyCloud *= smoothstep(0.01, 0.24, ray.y);
                    galaxyCloud *= uNight * galaxyExposure;
                    float galaxyHeightFade = smoothstep(0.01, 0.24, ray.y);
                    float galaxyVisibility = uNight * galaxyExposure * galaxyHeightFade;
                    vec3 galaxyOuterColor = vec3(0.08, 0.16, 0.34);
                    vec3 galaxyInnerColor = vec3(0.34, 0.51, 0.76);
                    vec3 galaxyCoreColor = vec3(0.82, 0.66, 0.48);
                    vec3 galaxyColor = mix(galaxyOuterColor, galaxyInnerColor, galaxyNoiseFine);
                    galaxyColor = mix(galaxyColor, galaxyCoreColor, galaxyRidge * 0.38);
                    // v3 素材已经包含更接近参考图的蓝青、钴蓝和少量紫色变化。
                    // 保留少量程序色作夜间统一色调，但不再覆盖素材本身的层次。
                    galaxyColor = mix(
                        galaxyColor,
                        galaxyTextureHue * vec3(0.34, 0.52, 0.92),
                        0.68
                    );
                    float galaxyHaloLight = galaxyHalo * (0.012 + galaxyNoiseLarge * 0.025)
                        * galaxyVisibility;
                    color += galaxyOuterColor * galaxyHaloLight;
                    color += galaxyColor * galaxyCloud * 1.12 * (1.0 - galaxyDust * 0.76);
                    alpha = max(alpha, galaxyHaloLight * 0.5 + galaxyCloud * 0.86);

                    // 银河内部使用两级星点：大量微弱尘星负责形成颗粒感，极少数亮星
                    // 负责打破均匀分布。两级星点都受暗带遮挡，避免尘埃裂隙中仍然满是星点。
                    vec3 galaxyStarCell = floor(ray * 920.0);
                    float galaxyStarSeed = hash13(galaxyStarCell + 91.7);
                    float galaxyStarRegion = smoothstep(0.06, 0.58, galaxyHalo)
                        * (1.0 - galaxyDust * 0.92)
                        * uNight
                        * galaxyExposure;
                    float galaxyDustStars = smoothstep(0.9938, 1.0, galaxyStarSeed)
                        * galaxyStarRegion
                        * 0.38;
                    float galaxyBrightStars = smoothstep(
                        0.99915,
                        1.0,
                        hash13(galaxyStarCell + 213.4)
                    ) * galaxyStarRegion;
                    float galaxyStar = galaxyDustStars + galaxyBrightStars;
                    float galaxyTwinkle = 0.78
                        + 0.22 * sin(uTime * 0.42 + galaxyStarSeed * 51.0);
                    vec3 galaxyStarColor = mix(
                        vec3(0.56, 0.76, 1.0),
                        vec3(0.94, 0.98, 1.0),
                        galaxyStarSeed
                    );
                    color += galaxyStarColor * galaxyStar * galaxyTwinkle;
                    alpha = max(alpha, galaxyStar * 0.9);

                    // 背景星空保持明显稀于银河。普通星只承担空间尺度，不与银河争夺视觉中心。
                    vec3 starCell = floor(ray * 510.0);
                    float starSeed = hash13(starCell);
                    float starMask = smoothstep(0.99875, 1.0, starSeed);
                    float starSize = smoothstep(0.25, 1.0, hash13(starCell + 17.4));
                    float twinkle = 0.78 + 0.22 * sin(uTime * 0.55 + starSeed * 38.0);
                    float stars = starMask * starSize * twinkle * uNight * uStarIntensity * 0.78;
                    stars *= smoothstep(0.015, 0.18, ray.y);
                    vec3 starColor = mix(vec3(0.58, 0.76, 1.0), vec3(1.0, 0.9, 0.72), starSeed);
                    color += starColor * stars;
                    alpha = max(alpha, stars);

                    // 极少数背景亮星提供节奏变化，但不使用大尺寸光晕，维持国风夜空的克制感。
                    float brightStar = smoothstep(
                        0.99972,
                        1.0,
                        hash13(starCell + 431.2)
                    ) * uNight * uStarIntensity;
                    brightStar *= smoothstep(0.04, 0.22, ray.y);
                    color += vec3(0.72, 0.86, 1.0) * brightStar * 0.72;
                    alpha = max(alpha, brightStar * 0.72);

                    // 太阳圆盘与日冕。日冕在黄昏增强，但避免覆盖大面积天空。
                    float sunDisk = angularDisk(ray, sunDirection, uSunAngularRadius, 0.00038);
                    float sunHalo = angularDisk(ray, sunDirection, uSunAngularRadius * 5.8, 0.016);
                    float sunVisibility = smoothstep(-0.08, 0.035, sunDirection.y);
                    vec3 sunColor = mix(vec3(1.0, 0.48, 0.22), vec3(1.0, 0.94, 0.78), uDaylight);
                    color += sunColor * sunHalo * (0.12 + uTwilight * 0.34) * sunVisibility;
                    color += vec3(1.0, 0.95, 0.84) * sunDisk * 1.35 * sunVisibility;
                    alpha = max(alpha, max(sunDisk, sunHalo * (0.16 + uTwilight * 0.32)) * sunVisibility);

                    // 月面纹理只在圆盘内部采样。NASA LRO 素材是完整的
                    // 2:1 经纬图，因此先从圆盘局部坐标恢复球面法线，再转 UV。
                    float moonDisk = angularDisk(ray, moonDirection, uMoonAngularRadius, 0.00055);
                    vec2 uv = moonUv(ray, moonDirection, uMoonAngularRadius);
                    vec2 moonLocal = uv * 2.0 - 1.0;
                    float moonNormalZ = sqrt(max(0.0, 1.0 - dot(moonLocal, moonLocal)));
                    vec3 moonNormal = normalize(vec3(moonLocal.x, moonLocal.y, moonNormalZ));
                    vec2 moonMapUv = vec2(
                        atan(moonNormal.x, moonNormal.z) / 6.28318530718 + 0.5,
                        asin(clamp(moonNormal.y, -1.0, 1.0)) / 3.14159265359 + 0.5
                    );
                    vec3 moonAlbedo = texture2D(uMoonTexture, moonMapUv).rgb;
                    float phaseAngle = uMoonPhase * 6.28318530718;
                    vec3 moonLightDirection = normalize(vec3(sin(phaseAngle), 0.0, -cos(phaseAngle)));
                    float phaseNdotL = dot(moonNormal, moonLightDirection);
                    float phaseLight = max(phaseNdotL, 0.0);
                    // 暗面不再输出蓝灰地照，而是直接变为透明。终止线保留少量
                    // 平滑宽度，避免月相变化时出现像素锯齿。
                    float illuminatedMask = smoothstep(-0.012, 0.045, phaseNdotL);
                    float moonVisibility = uNight * smoothstep(-0.08, 0.035, moonDirection.y);
                    vec3 moonColor = moonAlbedo * vec3(0.78, 0.88, 1.0)
                        * (0.42 + phaseLight * 0.72);
                    float moonAlpha = moonDisk * illuminatedMask * moonVisibility;
                    color += moonColor * moonAlpha * 1.18;
                    alpha = max(alpha, moonAlpha);

                    if (alpha < 0.001) discard;
                    // 上面累积的是预乘贡献；普通 Alpha 混合需要转回直通颜色，
                    // 否则低 Alpha 月晕会再次乘透明度并压暗天空形成暗圈。
                    gl_FragColor = vec4(color / max(alpha, 0.0001), clamp(alpha, 0.0, 1.0));
                }
            `});p(this,"moonTexture",null);p(this,"galaxyMaskTexture",null)}async load(){const e=new se;[this.moonTexture,this.galaxyMaskTexture]=await Promise.all([e.loadAsync("/pages/home/sky/celestial/lroc_color_2k.jpg"),e.loadAsync("/pages/home/sky/celestial/galaxy-band-color-v3-generated.png")]),this.moonTexture.colorSpace=le,this.moonTexture.wrapS=V,this.moonTexture.minFilter=$,this.materialUniform("uMoonTexture").value=this.moonTexture,this.galaxyMaskTexture.wrapS=ge,this.galaxyMaskTexture.wrapT=ge,this.galaxyMaskTexture.minFilter=$,this.galaxyMaskTexture.colorSpace=le,this.materialUniform("uGalaxyMaskTexture").value=this.galaxyMaskTexture}setEnvironment(e){this.materialUniform("uSunDirection").value.copy(e.sunDirection),this.materialUniform("uMoonDirection").value.copy(e.moonDirection),this.materialUniform("uDaylight").value=e.daylight,this.materialUniform("uNight").value=e.night,this.materialUniform("uTwilight").value=e.twilight,this.materialUniform("uTime").value=e.elapsedSeconds,this.materialUniform("uMoonPhase").value=e.moonPhase}setGalaxyIntensity(e){this.materialUniform("uGalaxyIntensity").value=Math.max(0,e)}onBeforeRender(e,t,a){this.materialUniform("uInverseProjection").value.copy(a.projectionMatrixInverse),this.materialUniform("uInverseView").value.copy(a.matrixWorld)}dispose(){var e,t;(e=this.moonTexture)==null||e.dispose(),this.moonTexture=null,(t=this.galaxyMaskTexture)==null||t.dispose(),this.galaxyMaskTexture=null,super.dispose()}materialUniform(e){return this.uniforms[e]}}class xt extends ae{constructor(){super({transparent:!1,blending:Oe,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uMoonDirection:{value:new y(-.5,.7,.3).normalize()},uMoonAngularRadius:{value:.024},uMoonPhase:{value:.5},uNight:{value:0},uHaloColor:{value:new d("#a9cfff")}},vertexShader:`
                varying vec3 vRayDirection;
                uniform mat4 uInverseProjection;
                uniform mat4 uInverseView;

                void main() {
                    vec4 view = uInverseProjection * vec4(position.xy, 1.0, 1.0);
                    view /= view.w;
                    vRayDirection = normalize((uInverseView * vec4(view.xyz, 0.0)).xyz);
                    gl_Position = vec4(position.xy, 1.0, 1.0);
                }
            `,fragmentShader:`
                precision highp float;
                varying vec3 vRayDirection;
                uniform vec3 uMoonDirection;
                uniform float uMoonAngularRadius;
                uniform float uMoonPhase;
                uniform float uNight;
                uniform vec3 uHaloColor;

                void main() {
                    vec3 ray = normalize(vRayDirection);
                    vec3 moonDirection = normalize(uMoonDirection);
                    float moonHeight = smoothstep(-0.08, 0.035, moonDirection.y);
                    float angle = acos(clamp(dot(ray, moonDirection), -1.0, 1.0));

                    // 建立与月面完全一致的局部坐标。光晕也要经过月相遮罩，
                    // 否则弦月外围仍会显露完整的圆形轮廓。
                    vec3 reference = abs(moonDirection.y) > 0.94
                        ? vec3(1.0, 0.0, 0.0)
                        : vec3(0.0, 1.0, 0.0);
                    vec3 right = normalize(cross(reference, moonDirection));
                    vec3 up = normalize(cross(moonDirection, right));
                    vec2 angularOffset = vec2(dot(ray, right), dot(ray, up));
                    float phaseAngle = uMoonPhase * 6.28318530718;
                    vec3 phaseLightDirection = normalize(vec3(
                        sin(phaseAngle),
                        0.0,
                        -cos(phaseAngle)
                    ));

                    // 两层软衰减：贴近圆盘的核心光与范围更大的空气辉光。
                    float core = 1.0 - smoothstep(
                        uMoonAngularRadius * 0.92,
                        uMoonAngularRadius * 2.0,
                        angle
                    );
                    float aura = 1.0 - smoothstep(
                        uMoonAngularRadius * 1.1,
                        uMoonAngularRadius * 4.6,
                        angle
                    );

                    // 分别把核心和外围辉光视作两个扩大的柔和球面，再用月相
                    // 光线裁切。暗侧 Alpha 为零，因此会显示真实天空。
                    vec2 coreLocal = angularOffset / max(sin(uMoonAngularRadius * 2.0), 0.0001);
                    float coreZ = sqrt(max(0.0, 1.0 - dot(coreLocal, coreLocal)));
                    float corePhase = smoothstep(
                        0.0,
                        0.1,
                        dot(vec3(coreLocal, coreZ), phaseLightDirection)
                    );
                    vec2 auraLocal = angularOffset / max(sin(uMoonAngularRadius * 4.6), 0.0001);
                    float auraZ = sqrt(max(0.0, 1.0 - dot(auraLocal, auraLocal)));
                    float auraPhase = smoothstep(
                        0.0,
                        0.12,
                        dot(vec3(auraLocal, auraZ), phaseLightDirection)
                    );

                    // 0 和 1 为朔月，0.5 为满月；光晕随可见受光面积变化。
                    float phaseBrightness = 0.5 - 0.5 * cos(uMoonPhase * 6.28318530718);
                    phaseBrightness = pow(clamp(phaseBrightness, 0.0, 1.0), 0.62);
                    float halo = (core * corePhase * 0.12 + aura * auraPhase * 0.055)
                        * phaseBrightness * uNight * moonHeight;

                    if (halo < 0.0005) discard;
                    // AdditiveBlending 会用 Alpha 调节增加量，不会替换背景颜色。
                    gl_FragColor = vec4(uHaloColor, halo);
                }
            `})}setEnvironment(o){this.uniforms.uMoonDirection.value.copy(o.moonDirection),this.uniforms.uMoonPhase.value=o.moonPhase,this.uniforms.uNight.value=o.night}onBeforeRender(o,e,t){this.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.uniforms.uInverseView.value.copy(t.matrixWorld)}}class wt extends ae{constructor(){super({glslVersion:Ge,transparent:!1,blending:je,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uCameraPosition:{value:new y},uBaseNoise:{value:null},uDetailNoise:{value:null},uWeatherMap:{value:null},uSunDirection:{value:new y(.5,.7,-.3).normalize()},uMoonDirection:{value:new y(-.5,.7,.3).normalize()},uWindDirection:{value:new y(.92,0,.38).normalize()},uTime:{value:0},uWindSpeed:{value:7.5},uCoverage:{value:.54},uDensity:{value:.78},uCloudScale:{value:1},uDetailStrength:{value:.14},uDaylight:{value:1},uNight:{value:0},uTwilight:{value:0},uCloudBottom:{value:72},uCloudTop:{value:132},uMaxDistance:{value:950}},vertexShader:`
                out vec3 vRayDirection;
                uniform mat4 uInverseProjection;
                uniform mat4 uInverseView;

                void main() {
                    vec4 view = uInverseProjection * vec4(position.xy, 1.0, 1.0);
                    view /= view.w;
                    vRayDirection = normalize((uInverseView * vec4(view.xyz, 0.0)).xyz);
                    gl_Position = vec4(position.xy, 1.0, 1.0);
                }
            `,fragmentShader:`
                precision highp float;
                precision highp sampler3D;

                in vec3 vRayDirection;
                out vec4 outColor;
                uniform vec3 uCameraPosition;
                uniform sampler3D uBaseNoise;
                uniform sampler3D uDetailNoise;
                uniform sampler2D uWeatherMap;
                uniform vec3 uSunDirection;
                uniform vec3 uMoonDirection;
                uniform vec3 uWindDirection;
                uniform float uTime;
                uniform float uWindSpeed;
                uniform float uCoverage;
                uniform float uDensity;
                uniform float uCloudScale;
                uniform float uDetailStrength;
                uniform float uDaylight;
                uniform float uNight;
                uniform float uTwilight;
                uniform float uCloudBottom;
                uniform float uCloudTop;
                uniform float uMaxDistance;

                float remap01(float value, float low, float high) {
                    return clamp((value - low) / max(high - low, 0.0001), 0.0, 1.0);
                }

                float hgPhase(float cosineTheta, float g) {
                    float g2 = g * g;
                    return (1.0 - g2) /
                        (12.56637 * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosineTheta), 1.5));
                }

                // 根据天气图 G 通道在层云和积云高度轮廓之间插值。
                float heightProfile(float h, float cloudType) {
                    float stratus = smoothstep(0.03, 0.16, h)
                        * (1.0 - smoothstep(0.42, 0.72, h));
                    float cumulus = smoothstep(0.02, 0.2, h)
                        * (1.0 - smoothstep(0.68, 0.98, h));
                    return mix(stratus, cumulus, cloudType);
                }

                float sampleCloudDensity(vec3 worldPosition) {
                    float thickness = max(1.0, uCloudTop - uCloudBottom);
                    float h = clamp((worldPosition.y - uCloudBottom) / thickness, 0.0, 1.0);

                    // Weather 最慢、Base 次之、Detail 最快，避免整片云机械平移。
                    vec2 wind = uWindDirection.xz * uTime * uWindSpeed;
                    vec2 weatherUv = worldPosition.xz * 0.00105 + wind * 0.000022;
                    vec4 weather = texture(uWeatherMap, weatherUv);

                    vec3 baseUv = worldPosition
                        * vec3(0.0052, 0.011, 0.0052)
                        * uCloudScale;
                    baseUv.xz += wind * 0.00019;
                    vec4 base = texture(uBaseNoise, fract(baseUv));

                    vec3 detailUv = worldPosition
                        * vec3(0.017, 0.026, 0.017)
                        * mix(0.75, 1.35, uCloudScale);
                    detailUv.xz += wind * 0.00043;
                    vec4 detail = texture(uDetailNoise, fract(detailUv));

                    float profile = heightProfile(h, weather.g);
                    // 当前 32^3 Base R 平均值约 0.74。覆盖率需要更强地参与
                    // 阈值，否则低覆盖夜间预设可能把所有密度裁掉。
                    float localCoverage = clamp(weather.r * 0.48 + uCoverage * 0.86, 0.0, 1.0);
                    float baseShape = base.r * 0.76 + base.g * 0.24;
                    float coveredShape = remap01(baseShape, 1.0 - localCoverage, 1.0);
                    float erosion = mix(detail.r, detail.g, clamp(h * 1.35, 0.0, 1.0));
                    float erosionStrength = mix(0.035, uDetailStrength, 1.0 - coveredShape);
                    return max(coveredShape * profile - (1.0 - erosion) * erosionStrength, 0.0)
                        * weather.b * uDensity;
                }

                void main() {
                    vec3 ray = normalize(vRayDirection);
                    if (ray.y <= 0.002) discard;

                    // 与水平云层上下边界相交，得到真实世界空间中的采样区间。
                    float enterDistance = (uCloudBottom - uCameraPosition.y) / ray.y;
                    float exitDistance = (uCloudTop - uCameraPosition.y) / ray.y;
                    float startDistance = max(min(enterDistance, exitDistance), 0.0);
                    float endDistance = min(max(enterDistance, exitDistance), uMaxDistance);
                    if (endDistance <= startDistance) discard;

                    // 半分辨率下使用 36 步主射线；起点抖动减少固定层状条纹。
                    float stepLength = (endDistance - startDistance) / 36.0;
                    // 使用确定性的交错梯度噪声分散射线起点。相比普通 sin 哈希，
                    // 相邻像素分布更均匀，半分辨率放大后不容易形成成团亮暗颗粒。
                    float jitter = fract(
                        52.9829189
                        * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))
                    );
                    float transmittance = 1.0;
                    vec3 accumulatedLight = vec3(0.0);
                    float accumulatedHeight = 0.0;
                    float accumulatedWeight = 0.0;
                    vec3 dominantLightDirection = normalize(mix(uMoonDirection, uSunDirection, uDaylight));
                    vec3 dayLightColor = mix(vec3(1.0, 0.58, 0.34), vec3(1.0, 0.94, 0.82), uDaylight);
                    vec3 nightLightColor = vec3(0.34, 0.52, 0.86);
                    vec3 lightColor = mix(nightLightColor, dayLightColor, uDaylight);
                    float viewLightCosine = dot(ray, dominantLightDirection);
                    float phase = hgPhase(viewLightCosine, 0.62) * 5.2 + 0.16;

                    for (int i = 0; i < 36; i++) {
                        float distanceAlongRay = startDistance + (float(i) + jitter) * stepLength;
                        vec3 samplePosition = uCameraPosition + ray * distanceAlongRay;
                        float density = sampleCloudDensity(samplePosition);
                        float alpha = 1.0 - exp(-density * stepLength * 0.026);

                        if (density > 0.002) {
                            // 四步主光透射：便宜但能建立云底、云腹与受光边缘层次。
                            float lightOpticalDepth = 0.0;
                            float lightStep = 13.0;
                            for (int lightIndex = 1; lightIndex <= 4; lightIndex++) {
                                vec3 lightPosition = samplePosition
                                    + dominantLightDirection * (float(lightIndex) * lightStep);
                                lightOpticalDepth += sampleCloudDensity(lightPosition) * lightStep;
                            }
                            float lightTransmittance = exp(-lightOpticalDepth * 0.032);
                            float powder = 1.0 - exp(-density * 2.4);
                            vec3 ambient = mix(vec3(0.055, 0.1, 0.18), vec3(0.35, 0.47, 0.62), uDaylight);
                            vec3 scattering = ambient
                                + lightColor * lightTransmittance * phase * (0.58 + powder * 0.52);
                            float sampleWeight = transmittance * alpha;
                            accumulatedLight += sampleWeight * scattering;
                            // 记录真正参与成像的平均云层高度，后续用它区分云底、云腹和云顶。
                            // 权重包含当前透射率，避免射线后段被遮挡的样本错误主导颜色。
                            float normalizedHeight = clamp(
                                (samplePosition.y - uCloudBottom)
                                / max(uCloudTop - uCloudBottom, 1.0),
                                0.0,
                                1.0
                            );
                            accumulatedHeight += sampleWeight * normalizedHeight;
                            accumulatedWeight += sampleWeight;
                        }
                        transmittance *= 1.0 - alpha;
                        if (transmittance < 0.04) break;
                    }

                    // 低仰角时平面云层交点趋向无限远。有限距离和地平线
                    // 淡出共同去除阶段 4 中出现的巨大斜三角与水平条纹。
                    float horizonFade = smoothstep(0.035, 0.12, ray.y);
                    float rawOpacity = 1.0 - transmittance;
                    // 厚云需要真正遮挡后方天体。此前统一乘以 0.94 且限制到 0.96，
                    // 会让最厚的云仍透出至少 4% 银河亮度。这里使用连续的光学压缩：
                    // 薄云保留透射，厚云快速趋近不透明，同时避免硬阈值造成云边锯齿。
                    float opticalOpacity = 1.0 - pow(max(1.0 - rawOpacity, 0.0), 1.35);
                    float opacity = opticalOpacity * horizonFade;
                    if (opacity < 0.003) discard;

                    vec3 cloudColor = accumulatedLight / max(rawOpacity, 0.001);
                    float averageHeight = accumulatedHeight / max(accumulatedWeight, 0.001);

                    // 月夜云不能整体染成同一种蓝色：云底保持深蓝灰，云腹略亮，
                    // 云顶才接收较冷的月光。柔和插值保留国风画面需要的有限明暗层。
                    vec3 nightCloudBottom = vec3(0.045, 0.075, 0.14);
                    vec3 nightCloudMiddle = vec3(0.11, 0.17, 0.3);
                    vec3 nightCloudTop = vec3(0.25, 0.36, 0.56);
                    vec3 nightVerticalTint = mix(
                        nightCloudBottom,
                        nightCloudMiddle,
                        smoothstep(0.08, 0.52, averageHeight)
                    );
                    nightVerticalTint = mix(
                        nightVerticalTint,
                        nightCloudTop,
                        smoothstep(0.48, 0.92, averageHeight)
                    );
                    cloudColor = mix(cloudColor, nightVerticalTint, uNight * 0.42);

                    // 月亮方向附近只在半透明云边增加柔和银边。厚云中心和远离月亮的
                    // 云边不会持续发光，从而避免霓虹描边抢过月亮本身。
                    float moonFacing = pow(max(dot(ray, normalize(uMoonDirection)), 0.0), 10.0);
                    float cloudEdge = clamp(opacity * (1.0 - opacity) * 4.0, 0.0, 1.0);
                    vec3 moonEdgeColor = vec3(0.34, 0.5, 0.82);
                    cloudColor += moonEdgeColor * moonFacing * cloudEdge * uNight * 0.2;
                    cloudColor = mix(cloudColor, vec3(0.82, 0.43, 0.38), uTwilight * 0.18);
                    outColor = vec4(cloudColor, clamp(opacity, 0.0, 0.995));
                }
            `});p(this,"baseNoise",null);p(this,"detailNoise",null);p(this,"weatherMap",null)}async load(e="/shared/textures/cloud-volume"){const[t,a,i,n]=await Promise.all([this.fetchJson(`${e}/base-noise.json`),this.fetchJson(`${e}/detail-noise.json`),this.fetchBytes(`${e}/base-noise.bytes`),this.fetchBytes(`${e}/detail-noise.bytes`)]);this.baseNoise=this.createVolumeTexture(i,t),this.detailNoise=this.createVolumeTexture(n,a),this.weatherMap=this.createWeatherMap(256),this.uniforms.uBaseNoise.value=this.baseNoise,this.uniforms.uDetailNoise.value=this.detailNoise,this.uniforms.uWeatherMap.value=this.weatherMap}setEnvironment(e){this.uniforms.uSunDirection.value.copy(e.sunDirection),this.uniforms.uMoonDirection.value.copy(e.moonDirection),this.uniforms.uWindDirection.value.set(e.windDirection.x,0,e.windDirection.y),this.uniforms.uTime.value=e.elapsedSeconds,this.uniforms.uWindSpeed.value=e.windSpeed,this.uniforms.uCoverage.value=e.cloudCoverage,this.uniforms.uDensity.value=e.cloudDensity,this.uniforms.uCloudScale.value=e.cloudScale,this.uniforms.uDetailStrength.value=e.cloudDetailStrength,this.uniforms.uCloudBottom.value=e.cloudBottom,this.uniforms.uCloudTop.value=e.cloudTop,this.uniforms.uDaylight.value=e.daylight,this.uniforms.uNight.value=e.night,this.uniforms.uTwilight.value=e.twilight}setCamera(e){e.updateMatrixWorld(),this.uniforms.uInverseProjection.value.copy(e.projectionMatrixInverse),this.uniforms.uInverseView.value.copy(e.matrixWorld),this.uniforms.uCameraPosition.value.copy(e.position)}dispose(){var e,t,a;(e=this.baseNoise)==null||e.dispose(),(t=this.detailNoise)==null||t.dispose(),(a=this.weatherMap)==null||a.dispose(),this.baseNoise=null,this.detailNoise=null,this.weatherMap=null,super.dispose()}async fetchJson(e){const t=await fetch(e);if(!t.ok)throw new Error(`无法加载 ${e}：HTTP ${t.status}`);return t.json()}async fetchBytes(e){const t=await fetch(e);if(!t.ok)throw new Error(`无法加载 ${e}：HTTP ${t.status}`);return new Uint8Array(await t.arrayBuffer())}createVolumeTexture(e,t){const a=t.width*t.height*t.depth*t.channels;if(e.byteLength!==a)throw new Error(`云体积数据为 ${e.byteLength} 字节，预期 ${a} 字节。`);const i=new Ve(e,t.width,t.height,t.depth);return i.format=fe,i.type=ve,i.minFilter=$,i.magFilter=$,i.wrapS=V,i.wrapT=V,i.wrapR=V,i.unpackAlignment=1,i.needsUpdate=!0,i}createWeatherMap(e){const t=new Uint8Array(e*e*4);for(let i=0;i<e;i+=1)for(let n=0;n<e;n+=1){const h=n/e,m=i/e,s=.5+Math.sin((h*2+m)*Math.PI*2)*.2+Math.sin((h*5-m*3)*Math.PI*2)*.12+Math.cos((h*9+m*7)*Math.PI*2)*.07,D=he((s-.25)/.62),u=he(.48+Math.sin((h*3-m*2)*Math.PI*2)*.34),c=he(.62+D*.34),b=(i*e+n)*4;t[b]=Math.round(D*255),t[b+1]=Math.round(u*255),t[b+2]=Math.round(c*255),t[b+3]=Math.round(u*D*255)}const a=new $e(t,e,e,fe,ve);return a.minFilter=$,a.magFilter=$,a.wrapS=V,a.wrapT=V,a.needsUpdate=!0,a}}function he(l){return Math.max(0,Math.min(1,l))}class St{constructor(){p(this,"compositeMesh");p(this,"passScene",new Re);p(this,"passCamera",new Ke(-1,1,1,-1,0,1));p(this,"cloudMaterial",new wt);p(this,"passMesh",new K(new Q(2,2),this.cloudMaterial));p(this,"target",new Be(2,2,{minFilter:$,magFilter:$,depthBuffer:!1,stencilBuffer:!1}));p(this,"resolutionScale",.5);p(this,"lastSize",new te);p(this,"clearColor",new d);this.target.texture.name="JiangnanHalfResolutionClouds",this.passScene.add(this.passMesh);const o=new ae({transparent:!1,blending:Ae,blendSrc:Ne,blendDst:Ie,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uCloudTexture:{value:this.target.texture},uCloudTexelSize:{value:new te(.5,.5)}},vertexShader:`
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position.xy, 1.0, 1.0);
                }
            `,fragmentShader:`
                varying vec2 vUv;
                uniform sampler2D uCloudTexture;
                uniform vec2 uCloudTexelSize;
                void main() {
                    vec4 center = texture2D(uCloudTexture, vUv);
                    vec4 left = texture2D(uCloudTexture, vUv - vec2(uCloudTexelSize.x, 0.0));
                    vec4 right = texture2D(uCloudTexture, vUv + vec2(uCloudTexelSize.x, 0.0));
                    vec4 down = texture2D(uCloudTexture, vUv - vec2(0.0, uCloudTexelSize.y));
                    vec4 up = texture2D(uCloudTexture, vUv + vec2(0.0, uCloudTexelSize.y));

                    // 半分辨率云使用五点上采样。邻域 Alpha 与中心差异越大，权重越低，
                    // 因此云内部能够平滑颗粒，而云边不会被普通双线性过滤扩散成一圈灰雾。
                    float leftWeight = exp(-abs(left.a - center.a) * 18.0) * 0.32;
                    float rightWeight = exp(-abs(right.a - center.a) * 18.0) * 0.32;
                    float downWeight = exp(-abs(down.a - center.a) * 18.0) * 0.32;
                    float upWeight = exp(-abs(up.a - center.a) * 18.0) * 0.32;
                    float totalWeight = 1.0 + leftWeight + rightWeight + downWeight + upWeight;
                    vec4 resolved = (
                        center
                        + left * leftWeight
                        + right * rightWeight
                        + down * downWeight
                        + up * upWeight
                    ) / totalWeight;
                    gl_FragColor = resolved;
                }
            `});this.compositeMesh=new K(new Q(2,2),o),this.compositeMesh.frustumCulled=!1,this.compositeMesh.renderOrder=-980}async load(){await this.cloudMaterial.load()}setEnvironment(o){this.cloudMaterial.setEnvironment(o)}render(o,e,t,a){this.resize(t,a),this.cloudMaterial.setCamera(e);const i=o.getRenderTarget(),n=o.autoClear,h=o.xr.enabled,m=o.getClearAlpha();o.getClearColor(this.clearColor),o.xr.enabled=!1,o.autoClear=!0,o.setClearColor(0,0),o.setRenderTarget(this.target),o.clear(!0,!1,!1),o.render(this.passScene,this.passCamera),o.setRenderTarget(i),o.setClearColor(this.clearColor,m),o.autoClear=n,o.xr.enabled=h}resize(o,e){const t=Math.max(2,Math.round(o*this.resolutionScale)),a=Math.max(2,Math.round(e*this.resolutionScale));if(this.lastSize.x===t&&this.lastSize.y===a)return;this.lastSize.set(t,a),this.target.setSize(t,a),this.compositeMesh.material.uniforms.uCloudTexelSize.value.set(1/t,1/a)}dispose(){this.passMesh.geometry.dispose(),this.cloudMaterial.dispose(),this.compositeMesh.geometry.dispose(),this.compositeMesh.material.dispose(),this.target.dispose()}}const Dt=new d("#ffd0a1"),Mt=new d("#fff3dc");class bt{constructor(o){p(this,"sunDirection",new y);p(this,"moonDirection",new y);p(this,"sunLight",new ye(16777215,0));p(this,"moonLight",new ye(10471935,0));p(this,"material");p(this,"mesh");p(this,"celestialMaterial",new yt);p(this,"celestialMesh",new K(new Q(2,2),this.celestialMaterial));p(this,"moonHaloMaterial",new xt);p(this,"moonHaloMesh",new K(new Q(2,2),this.moonHaloMaterial));p(this,"cloudPass",new St);this.scene=o,this.material=new ae({depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uSunDirection:{value:new y(.5,.7,-.3).normalize()},uDaylight:{value:1},uNight:{value:0},uTwilight:{value:0},uTime:{value:0},uExposure:{value:1}},vertexShader:`
                varying vec3 vRayDirection;
                uniform mat4 uInverseProjection;
                uniform mat4 uInverseView;

                void main() {
                    vec4 view = uInverseProjection * vec4(position.xy, 1.0, 1.0);
                    view /= view.w;
                    vRayDirection = normalize((uInverseView * vec4(view.xyz, 0.0)).xyz);
                    gl_Position = vec4(position.xy, 1.0, 1.0);
                }
            `,fragmentShader:`
                precision highp float;
                varying vec3 vRayDirection;
                uniform vec3 uSunDirection;
                uniform float uDaylight;
                uniform float uNight;
                uniform float uTwilight;
                uniform float uTime;
                uniform float uExposure;

                const float PI = 3.14159265359;

                float hash12(vec2 p) {
                    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
                    p3 += dot(p3, p3.yzx + 33.33);
                    return fract((p3.x + p3.y) * p3.z);
                }

                float rayleighPhase(float cosineTheta) {
                    return 3.0 / (16.0 * PI) * (1.0 + cosineTheta * cosineTheta);
                }

                float hgPhase(float cosineTheta, float g) {
                    float g2 = g * g;
                    return (1.0 - g2) /
                        (4.0 * PI * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosineTheta), 1.5));
                }

                vec3 evaluateDayAtmosphere(vec3 ray, vec3 sunDir) {
                    float height = clamp(ray.y, -0.08, 1.0);
                    float up = smoothstep(-0.04, 0.82, height);
                    float horizon = exp(-max(height, 0.0) * 5.2);
                    float mu = dot(ray, sunDir);

                    // Compact optical-depth approximation: more Rayleigh blue at
                    // the zenith, more Mie haze and warm extinction near horizon.
                    float opticalDepth = 0.32 + horizon * 2.35;
                    vec3 betaRayleigh = vec3(0.24, 0.48, 1.0);
                    vec3 betaMie = vec3(1.0, 0.72, 0.5);
                    vec3 rayleigh = betaRayleigh * rayleighPhase(mu) * (1.15 + up * 1.45);
                    vec3 mie = betaMie * hgPhase(mu, 0.76) * opticalDepth * 0.28;

                    vec3 zenith = vec3(0.12, 0.39, 0.88);
                    vec3 horizonBlue = vec3(0.62, 0.82, 0.96);
                    vec3 base = mix(horizonBlue, zenith, pow(up, 0.72));
                    return base + rayleigh * 0.26 + mie;
                }

                vec3 stylizeAtmosphere(vec3 physical, vec3 ray, vec3 sunDir) {
                    float up = smoothstep(-0.03, 0.82, ray.y);
                    float horizon = exp(-max(ray.y, 0.0) * 4.8);
                    float sunFacing = pow(max(dot(ray, sunDir), 0.0), 3.2);

                    vec3 dayTop = vec3(0.15, 0.43, 0.91);
                    vec3 dayHorizon = vec3(0.68, 0.88, 0.98);
                    vec3 dayPalette = mix(dayHorizon, dayTop, pow(up, 0.68));

                    vec3 duskHorizon = vec3(1.0, 0.39, 0.25);
                    vec3 duskUpper = vec3(0.36, 0.27, 0.62);
                    vec3 duskPalette = mix(duskHorizon, duskUpper, pow(up, 0.58));
                    duskPalette += vec3(1.0, 0.48, 0.22) * sunFacing * horizon * 0.48;

                    // Night retains cyan-blue air glow near the horizon and a
                    // slightly violet zenith instead of fading daytime to black.
                    vec3 nightHorizon = vec3(0.055, 0.16, 0.29);
                    vec3 nightTop = vec3(0.012, 0.025, 0.085);
                    vec3 nightPalette = mix(nightHorizon, nightTop, pow(up, 0.7));

                    vec3 palette = mix(nightPalette, dayPalette, uDaylight);
                    palette = mix(palette, duskPalette, uTwilight * 0.84);

                    // Soft luminance compression creates a restrained NPR value
                    // hierarchy without hard cel-shaded color bands.
                    float luminance = dot(physical, vec3(0.2126, 0.7152, 0.0722));
                    float compressed = smoothstep(0.02, 1.35, luminance);
                    palette *= 0.72 + compressed * 0.42;
                    return mix(physical, palette, 0.7);
                }

                void main() {
                    vec3 ray = normalize(vRayDirection);
                    vec3 sunDir = normalize(uSunDirection);
                    vec3 physical = evaluateDayAtmosphere(ray, sunDir);
                    vec3 color = stylizeAtmosphere(physical, ray, sunDir);

                    // Below the horizon is kept dark and desaturated; foreground
                    // fog and terrain will cover this transition in the final scene.
                    float aboveHorizon = smoothstep(-0.085, 0.018, ray.y);
                    vec3 belowHorizon = mix(
                        vec3(0.018, 0.035, 0.055),
                        vec3(0.075, 0.14, 0.16),
                        uDaylight
                    );
                    color = mix(belowHorizon, color, aboveHorizon);

                    // Subtle screen-space dither prevents visible gradient bands
                    // after browser color conversion and ACES tone mapping.
                    float dither = hash12(gl_FragCoord.xy + fract(uTime) * 17.0) - 0.5;
                    color += dither / 420.0;
                    vec3 exposed = max(color * uExposure, 0.0);
                    // Soft exponential compression preserves blue/cloud detail
                    // instead of clipping the non-tone-mapped sky to white.
                    vec3 displayColor = 1.0 - exp(-exposed * 0.92);
                    gl_FragColor = vec4(displayColor, 1.0);
                }
            `}),this.mesh=new K(new Q(2,2),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.mesh.onBeforeRender=(e,t,a)=>{this.material.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.material.uniforms.uInverseView.value.copy(a.matrixWorld)},this.celestialMesh.frustumCulled=!1,this.celestialMesh.renderOrder=-990,this.moonHaloMesh.frustumCulled=!1,this.moonHaloMesh.renderOrder=-989,this.configureDirectionalLight(this.sunLight),this.configureDirectionalLight(this.moonLight)}async init(){await Promise.all([this.celestialMaterial.load(),this.cloudPass.load()]),this.scene.add(this.mesh,this.celestialMesh,this.moonHaloMesh,this.cloudPass.compositeMesh,this.sunLight,this.sunLight.target,this.moonLight,this.moonLight.target)}setViewport(o,e){this.cloudPass.resize(o,e)}setGalaxyIntensity(o){this.celestialMaterial.setGalaxyIntensity(o)}update(o){const{daylight:e,night:t,twilight:a,elapsedSeconds:i,cloudLightTransmittance:n}=o;this.sunDirection.copy(o.sunDirection),this.moonDirection.copy(o.moonDirection);const h=this.material.uniforms;h.uSunDirection.value.copy(this.sunDirection),h.uDaylight.value=e,h.uNight.value=t,h.uTwilight.value=a,h.uTime.value=i,h.uExposure.value=.82+e*.05+a*.035,this.celestialMaterial.setEnvironment(o),this.moonHaloMaterial.setEnvironment(o),this.cloudPass.setEnvironment(o),this.sunLight.position.copy(this.sunDirection).multiplyScalar(135).add(this.sunLight.target.position);const m=.38+n*.62;return this.sunLight.intensity=e*(1.15+Math.max(0,this.sunDirection.y)*1.25)*m,this.sunLight.color.copy(Dt).lerp(Mt,B.smoothstep(this.sunDirection.y,.12,.72)),this.moonLight.position.copy(this.moonDirection).multiplyScalar(120).add(this.moonLight.target.position),this.moonLight.intensity=t*(.5+Math.max(0,this.moonDirection.y)*.68)*(.58+n*.42),this.sunLight.castShadow=e>=.42,this.moonLight.castShadow=e<.42,{daylight:e,night:t,twilight:a,sunDirection:this.sunDirection,moonDirection:this.moonDirection,cloudLightTransmittance:n}}renderClouds(o,e,t,a){this.cloudPass.render(o,e,t,a)}dispose(){var o,e;this.scene.remove(this.mesh,this.celestialMesh,this.moonHaloMesh,this.cloudPass.compositeMesh,this.sunLight,this.sunLight.target,this.moonLight,this.moonLight.target),this.mesh.geometry.dispose(),this.celestialMesh.geometry.dispose(),this.moonHaloMesh.geometry.dispose(),this.material.dispose(),this.celestialMaterial.dispose(),this.moonHaloMaterial.dispose(),this.cloudPass.dispose(),(o=this.sunLight.shadow.map)==null||o.dispose(),(e=this.moonLight.shadow.map)==null||e.dispose()}configureDirectionalLight(o){o.target.position.set(8,1.5,-6),o.shadow.mapSize.set(1536,1536),o.shadow.camera.near=20,o.shadow.camera.far=280,o.shadow.camera.left=-58,o.shadow.camera.right=58,o.shadow.camera.top=48,o.shadow.camera.bottom=-48,o.shadow.bias=-18e-5,o.shadow.normalBias=.028}}class Ct{constructor(){p(this,"state",{timeOfDay:21.15,elapsedSeconds:0,daylight:0,night:1,twilight:0,sunDirection:new y,moonDirection:new y,windDirection:new te(.92,.38).normalize(),windSpeed:7.5,cloudCoverage:.52,cloudDensity:.68,cloudScale:.72,cloudDetailStrength:.14,cloudBottom:68,cloudTop:112,cloudLightTransmittance:1,moonPhase:.5})}update(o,e,t=.5){const a=this.state;a.timeOfDay=(o%24+24)%24,a.elapsedSeconds=Math.max(0,e),a.moonPhase=B.clamp(t,0,1);const i=(a.timeOfDay-6)/24*Math.PI*2;a.sunDirection.set(.1,Math.sin(i)*.25,-Math.cos(i)*.83).normalize(),a.moonDirection.copy(a.sunDirection).negate(),a.daylight=B.smoothstep(a.sunDirection.y,-.08,.18),a.night=1-a.daylight,a.twilight=1-B.smoothstep(Math.abs(a.sunDirection.y),.015,.34);const n=a.cloudCoverage*a.cloudDensity*1.35;return a.cloudLightTransmittance=B.clamp(Math.exp(-n),.28,1),a}applyWeather(o){const e=this.state;o.windDirection&&e.windDirection.copy(o.windDirection).normalize(),o.windSpeed!==void 0&&(e.windSpeed=B.clamp(o.windSpeed,0,30)),o.cloudCoverage!==void 0&&(e.cloudCoverage=B.clamp(o.cloudCoverage,0,1)),o.cloudDensity!==void 0&&(e.cloudDensity=B.clamp(o.cloudDensity,0,1.5)),o.cloudScale!==void 0&&(e.cloudScale=B.clamp(o.cloudScale,.25,3)),o.cloudDetailStrength!==void 0&&(e.cloudDetailStrength=B.clamp(o.cloudDetailStrength,0,.5)),o.cloudBottom!==void 0&&(e.cloudBottom=B.clamp(o.cloudBottom,30,220)),o.cloudTop!==void 0&&(e.cloudTop=Math.max(e.cloudBottom+8,Math.min(280,o.cloudTop)))}}function Tt(l,o){const e=l instanceof ArrayBuffer?l:l.buffer,t=l.byteOffset??0,a=l.byteLength;if(a!==o.width*o.height*2)throw new Error("Unexpected R16 height-field size.");const i=new DataView(e,t,a),n=new Float64Array(o.width*o.height),h=o.heightMax-o.heightMin;for(let m=0;m<n.length;m++)n[m]=o.heightMin+i.getUint16(m*2,!0)/65535*h;return n}function Lt(l,o,{segments:e=l.defaultSegments}={}){const[t,a]=e;if(![t,a].every(u=>Number.isInteger(u)&&u>=1))throw new Error("Terrain segments must be positive integers.");const i=l.xMax-l.xMin,n=l.zMax-l.zMin,h=new Q(i,n,t,a);h.rotateX(-Math.PI/2),h.translate((l.xMin+l.xMax)/2,0,(l.zMin+l.zMax)/2);const m=h.attributes.position;function s(u,c){const b=B.clamp(u,0,1)*(l.width-1),C=B.clamp(c,0,1)*(l.height-1),L=Math.min(Math.floor(b),l.width-2),N=Math.min(Math.floor(C),l.height-2),T=b-L,z=C-N,k=N*l.width+L;return(o[k]*(1-T)+o[k+1]*T)*(1-z)+(o[k+l.width]*(1-T)+o[k+l.width+1]*T)*z}for(let u=0;u<=a;u++)for(let c=0;c<=t;c++)m.setY(u*(t+1)+c,s(c/t,u/a));m.needsUpdate=!0,h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h.setAttribute("uv1",h.attributes.uv.clone());function D(u,c){if(u<l.xMin||u>l.xMax||c<l.zMin||c>l.zMax)return;const b=(u-l.xMin)/i*t,C=(c-l.zMin)/n*a,L=Math.min(Math.floor(b),t-1),N=Math.min(Math.floor(C),a-1),T=b-L,z=C-N,k=N*(t+1)+L,U=k+t+1,_=U+1,O=k+1;return T+z<=1?m.getY(k)*(1-T-z)+m.getY(O)*T+m.getY(U)*z:m.getY(O)*(1-z)+m.getY(U)*(1-T)+m.getY(_)*(T+z-1)}return{geometry:h,sampleHeight:D}}async function zt({baseUrl:l="/lotus/terrain/",segments:o,manager:e}={}){var L;const t=new URL(l.endsWith("/")?l:`${l}/`,((L=globalThis.location)==null?void 0:L.href)??"http://localhost/");async function a(N){const T=await fetch(new URL(N,t));if(!T.ok)throw new Error(`${T.status}: ${T.url}`);return T}const i=await(await a("terrain.json")).json(),n=Tt(await(await a(i.heightBinary)).arrayBuffer(),i),{geometry:h,sampleHeight:m}=Lt(i,n,{segments:o}),s=new se(e),[D,u,c]=await Promise.all([i.maps.baseColor,i.maps.normalDetail,i.maps.orm].map(N=>s.loadAsync(new URL(N,t).href)));D.colorSpace=le,u.colorSpace=c.colorSpace=ue;const b=new Ye({map:D,normalMap:u,normalScale:new te(.4,.4),roughnessMap:c,metalnessMap:c,aoMap:c,metalness:1,roughness:1});b.name="Terrain mapped soil";const C=new K(h,b);return C.name="terrain__Heightfield_CPU",C.castShadow=C.receiveShadow=!0,{mesh:C,meta:i,sampleHeight:m}}async function Pt({noiseURL:l,strength:o=.65,direction:e=[1,.3],speed:t=1}={}){const a=await new se().loadAsync(l);a.wrapS=a.wrapT=V,a.colorSpace=ue;const i={lotusTime:{value:0},lotusStrength:{value:o},lotusSpeed:{value:t},lotusDirection:{value:new te(...e).normalize()},lotusNoise:{value:a}},n=new WeakSet;function h(s,{normals:D=!0,height:u=7.12}={}){if(n.has(s))return;n.add(s);const c=s.onBeforeCompile;s.onBeforeCompile=(b,C)=>{c.call(s,b,C),Object.assign(b.uniforms,i),b.uniforms.lotusHeight={value:u},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 _wind;
uniform float lotusTime, lotusStrength, lotusSpeed, lotusHeight;
uniform vec2 lotusDirection;
uniform sampler2D lotusNoise;
mat3 lotusWorldLinear() {
  mat3 m = mat3(modelMatrix);
  #ifdef USE_INSTANCING
    m = m * mat3(instanceMatrix);
  #endif
  return m;
}
vec3 lotusWorldRoot() {
  vec4 p = vec4(0.,0.,0.,1.);
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
  #endif
  return (modelMatrix * p).xyz;
}
vec3 lotusToLocal(vec3 v, mat3 m) {
  vec3 a=cross(m[1],m[2]), b=cross(m[2],m[0]), c=cross(m[0],m[1]);
  float det=dot(m[0],a);
  return vec3(dot(a,v),dot(b,v),dot(c,v))/det;
}
float lotusTrunkWave(vec3 root) {
  float t=lotusTime*lotusSpeed, phase=dot(root.xz,vec2(.27,.19));
  float gust=.72+texture2D(lotusNoise,root.xz*.025+vec2(t*.012,t*.006)).r*.62;
  return (.18*sin(t*1.13+phase)+.065*sin(t*.47+phase*.63))*gust;
}
vec3 lotusDisplacement(vec4 weights) {
  vec3 root=lotusWorldRoot();float t=lotusTime*lotusSpeed,phase=dot(root.xz,vec2(.27,.19));
  float sway=lotusTrunkWave(root)*weights.r;
  sway+=.043*weights.g*sin(t*2.35+phase+weights.a*2.2);
  float flutter=.014*weights.b*sin(t*8.4+weights.a*6.283+phase);
  vec3 worldDelta=vec3(lotusDirection.x*sway+lotusDirection.y*flutter,flutter*.36,lotusDirection.y*sway-lotusDirection.x*flutter)*lotusStrength;
  return lotusToLocal(worldDelta,lotusWorldLinear());
}
vec3 lotusBendNormal(vec3 n) {
  vec3 d=lotusToLocal(vec3(lotusDirection.x,0.,lotusDirection.y),lotusWorldLinear());
  float slope=lotusTrunkWave(lotusWorldRoot())*lotusStrength*2.*sqrt(max(0.,_wind.r))/lotusHeight;
  // Inverse-transpose Jacobian for the main bend. Small leaf flutter is approximate.
  n.y-=slope*dot(d,n)/(1.+d.y*slope);return normalize(n);
}`),b.vertexShader=b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += lotusDisplacement(_wind);`),D&&(b.vertexShader=b.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=lotusBendNormal(objectNormal);`)),s.userData.windCompiled=!0},s.customProgramCacheKey=()=>`lotus-wind-v3-${D}-${u}`,s.needsUpdate=!0}function m(s){var c;if(!((c=s.geometry)!=null&&c.getAttribute("_wind")))return!1;if(Array.isArray(s.material))throw new Error("Export one material per mesh primitive for wind.");const D=s.material.userData.assetFamily==="grass"?.6:7.12;h(s.material,{height:D});const u={map:s.material.map,alphaTest:s.material.alphaTest,side:s.material.side};return s.customDepthMaterial=new qe({...u,depthPacking:Je}),s.customDistanceMaterial=new Ze(u),h(s.customDepthMaterial,{normals:!1,height:D}),h(s.customDistanceMaterial,{normals:!1,height:D}),s.geometry.userData.windBoundsPadded||(s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere(),s.geometry.boundingBox.expandByScalar(.6),s.geometry.boundingSphere.radius+=.6,s.geometry.userData.windBoundsPadded=!0),s.isInstancedMesh&&(s.computeBoundingBox(),s.computeBoundingSphere(),s.boundingBox.expandByScalar(.6),s.boundingSphere.radius+=.6),!0}return{uniforms:i,attach:m,update(s){i.lotusTime.value=s},set strength(s){i.lotusStrength.value=B.clamp(s,0,1.5)},get strength(){return i.lotusStrength.value},setDirection(s,D){s*s+D*D>1e-8&&i.lotusDirection.value.set(s,D).normalize()},dispose(){a.dispose()}}}function ne(l,o){var e;return new URL(l,new URL(o.endsWith("/")?o:`${o}/`,((e=globalThis.location)==null?void 0:e.href)??"http://localhost/")).href}async function Se(l,o){const e=await fetch(ne(l,o));if(!e.ok)throw new Error(`${e.status} ${e.url}`);return e.json()}async function kt(l,{baseUrl:o="../",manifestFile:e="scene.json",shadows:t=!0,windStrength:a=.65,terrainSegments:i=[128,144],alphaToCoverage:n=!1,includeWater:h=!0,distantFoliageShadows:m=!1,onProgress:s}={}){const[D,u]=await Promise.all([Se(e,o),Se("instances.json",o)]);if(u.upAxis!=="Y"||u.matrixOrder!=="column-major")throw new Error("Expected glTF Y-up column-major instance data.");const c=new Xe;c.name="LotusRoot",l.add(c);const b=new Qe,C=new Map,L=new Map,N=[],T=[],z=await Pt({noiseURL:ne("assets/bamboo/wind/gust_noise.png",o),strength:a}),k={direction:{value:new y(.3,.8,-.6).normalize()},color:{value:new d(.42,.5,.48)}};function U(r){return r.userData.foliage&&(r.side=ot,r.transparent=!1,r.alphaTest=.45,r.depthWrite=!0,r.alphaToCoverage=n),r.map&&(r.map.anisotropy=4),r.normalMap&&(r.normalMap.anisotropy=4),r}function _(r){var S,P;const v=new Set,g=new Set;r.traverse(f=>{if(!f.isMesh)return;if(Array.isArray(f.material))throw new Error("Expected one material per primitive.");const M=f.material.name;if(C.has(M)){const I=f.material;if(f.material=C.get(M),I!==f.material){v.add(I);for(const j of Object.values(I))j!=null&&j.isTexture&&g.add(j)}}else C.set(M,U(f.material));f.castShadow=t&&!/background|water|terrain/.test(M),f.receiveShadow=t});const x=new Set;for(const f of C.values())for(const M of Object.values(f))M!=null&&M.isTexture&&x.add(M.image);const w=new Set;for(const f of g)f.dispose(),!x.has(f.image)&&!w.has(f.image)&&((P=(S=f.image)==null?void 0:S.close)==null||P.call(S),w.add(f.image));for(const f of v)f.dispose()}let O=0;for(const r of D.assets){if(r.id==="terrain"||r.id==="water"&&!h)continue;const v=[];for(const g of r.lods){const x=await b.loadAsync(ne(g.file,o));r.materialBindings&&x.scene.traverse(w=>{if(w.isMesh){const S=r.materialBindings[w.material.name];S&&Object.assign(w.material.userData,{assetFamily:r.family,...S})}}),_(x.scene),x.scene.updateMatrixWorld(!0),v.push(x.scene)}L.set(r.id,{def:r,levels:v}),s==null||s(++O,D.assets.length-(h?1:2))}for(const r of C.values()){if(!r.userData.thicknessMap)continue;const v=await new se().loadAsync(ne(r.userData.thicknessMap,o));v.flipY=!1,v.colorSpace=ue,r.userData.thicknessTexture=v;const g=r.onBeforeCompile;r.onBeforeCompile=(x,w)=>{g.call(r,x,w),x.uniforms.lotusThickness={value:v},x.uniforms.lotusBackDirection=k.direction,x.uniforms.lotusBackColor=k.color,x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D lotusThickness;
uniform vec3 lotusBackDirection,lotusBackColor;`),x.fragmentShader=x.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
vec3 lotusLightView=normalize((viewMatrix*vec4(lotusBackDirection,0.)).xyz);
float lotusBack=pow(max(0.,dot(-normal,lotusLightView)),1.4);
float lotusThin=1.-texture2D(lotusThickness,vMapUv).r;
reflectedLight.indirectDiffuse+=diffuseColor.rgb*lotusBackColor*lotusBack*lotusThin*.34;`)},r.customProgramCacheKey=()=>"lotus-thin-v1",r.needsUpdate=!0}function E(r){r.castShadow=t,r.receiveShadow=t,z.attach(r)}for(const{def:r,levels:v}of L.values()){if(r.kind!=="static")continue;const g=new et;g.name=r.id,g.visible=r.enabled!==!1;const x=new R().fromArray(r.pose.matrix);x.decompose(g.position,g.quaternion,g.scale);const w=r.id.startsWith("bridge")?[0,52,90]:r.id==="pavilion"?[0,36,70]:r.id==="background"?[0,85,135]:[0,27,58];v.forEach((S,P)=>{S.applyMatrix4(x.clone().invert()),g.addLevel(S,w[P],.12)}),c.add(g),T.push(g)}for(const{def:r,levels:v}of L.values()){if(r.kind!=="prototype")continue;const g=u.instances.filter(w=>w.prototypeId===r.id);if(!g.length)continue;const x={id:r.id,def:r,records:g,levels:[],last:new Int8Array(g.length).fill(-1)};for(let w=0;w<v.length;w++){const S=[];v[w].updateMatrixWorld(!0),v[w].traverse(P=>{if(!P.isMesh)return;const f=new tt(P.geometry,P.material,g.length);f.name=`${r.id}__L${w}__${P.material.userData.role}`,f.instanceMatrix.setUsage(at),f.count=0,f.userData.prototypeId=r.id,f.userData.lod=w,f.userData.relativePartMatrix=P.matrixWorld.clone(),f.userData.instanceIds=[],E(f),!m&&(w===2&&["bamboo","grass","trees"].includes(r.family)||w===1&&r.family==="grass")&&(f.castShadow=!1),c.add(f),S.push(f)}),x.levels.push(S)}N.push(x)}const F=await zt({baseUrl:ne("assets/terrain/",o),segments:i});F.mesh.castShadow=!1,c.add(F.mesh);const Y=new y(1/0,1/0,1/0);let H=-1;const G=new y,A=new y,oe=new R;function q(r,v=!1){if(r.getWorldPosition(G),c.updateMatrixWorld(!0),A.copy(G),c.worldToLocal(A),!(!v&&G.distanceToSquared(Y)<.25)){Y.copy(G);for(const g of N){const x=g.def.family==="bamboo"?[17,42]:g.def.family==="lotus"?[24,38]:g.def.family==="rocks"?[12,26]:[20,45];let w=v;const S=g.records.map((f,M)=>{const I=new y().fromArray(f.position);g.def.family==="bamboo"&&(I.y+=3);const j=I.distanceTo(A);let ee=Math.min(g.levels.length-1,H>=0?H:j<x[0]?0:j<x[1]?1:2);const ie=g.last[M];if(H<0&&ie>=0&&ie!==ee){const He=x[Math.min(ie,ee)];Math.abs(j-He)<1.1&&(ee=ie)}return w||(w=ie!==ee),g.last[M]=ee,ee});if(!w)continue;for(const f of g.levels)for(const M of f)M.count=0,M.userData.instanceIds=[];const P=new d;g.records.forEach((f,M)=>{for(const I of g.levels[S[M]])oe.fromArray(f.matrix).multiply(I.userData.relativePartMatrix),I.setMatrixAt(I.count,oe),I.setColorAt(I.count,P.fromArray(f.color??[1,1,1])),I.count++,I.userData.instanceIds.push(f.id)});for(const f of g.levels)for(const M of f)M.visible=M.count>0,M.instanceMatrix.needsUpdate=!0,M.instanceColor&&(M.instanceColor.needsUpdate=!0),M.count&&(M.computeBoundingBox(),M.computeBoundingSphere(),M.geometry.hasAttribute("_wind")&&(M.boundingBox.expandByScalar(.6),M.boundingSphere.radius+=.6))}for(const g of T)H<0?(g.autoUpdate=!0,g.update(r)):(g.autoUpdate=!1,g.levels.forEach((x,w)=>x.object.visible=w===H))}}return{root:c,manifest:D,data:u,assets:L,batches:N,materials:C,wind:z,terrain:F,backlight:k,update(r,v){z.update(r);const g=C.get("water__water");g!=null&&g.normalMap&&g.normalMap.offset.set(r*.015,r*.009),v&&q(v)},setLod(r,v){H=B.clamp(r,-1,2),q(v,!0)},sampleTerrainHeight:F.sampleHeight,dispose(){var x,w;c.removeFromParent(),z.dispose();const r=new Set,v=new Set(C.values()),g=new Set;for(const{levels:S}of L.values())for(const P of S)P.traverse(f=>{f.isMesh&&r.add(f.geometry)});c.traverse(S=>{S.isMesh&&(r.add(S.geometry),v.add(S.material),S.customDepthMaterial&&v.add(S.customDepthMaterial),S.customDistanceMaterial&&v.add(S.customDistanceMaterial),S.isInstancedMesh&&S.dispose())});for(const S of v){for(const P of Object.values(S))P!=null&&P.isTexture&&g.add(P);S.userData.thicknessTexture&&g.add(S.userData.thicknessTexture),S.dispose()}for(const S of r)S.dispose();for(const S of g)S.dispose(),(w=(x=S.image)==null?void 0:x.close)==null||w.call(x)}}}function De(l,{boatLanternPosition:o,lampPositions:e}={}){const t=[[-7.905,3.603,.158],[-4.442,3.603,.505],[-7.558,3.603,-3.305],[-4.095,3.603,-2.958],[7.33,1.6,2.5],[12.2,2,-12.1]].map(n=>new y(...n));o&&t[4].copy(o),e&&t.forEach((n,h)=>n.copy(e[h]));const a=[5.5,5.5,3.3,3.3,5.2,2.5].map(n=>new y(n,n*.46,n*.14));Object.assign(l.material.uniforms,{pondLampPositions:{value:t},pondLampPowers:{value:a},pondWarmGlints:{value:1}});let i=l.material.fragmentShader;return i=i.replace("uniform vec3 waterColor;",`uniform vec3 waterColor;
uniform vec3 pondLampPositions[6],pondLampPowers[6];
uniform float pondWarmGlints;
vec3 pondPointGlints(vec3 N,vec3 V,vec3 P){
 vec3 result=vec3(0.);
 for(int i=0;i<6;i++){
  vec3 delta=pondLampPositions[i]-P;float d2=max(.25,dot(delta,delta));
  vec3 L=delta*inversesqrt(d2),H=normalize(L+V);
  float nl=max(.001,dot(N,L)),nv=max(.001,dot(N,V)),nh=max(0.,dot(N,H));
  float alpha2=.012;float denominator=nh*nh*(alpha2-1.)+1.;
  float D=alpha2/(3.14159265*denominator*denominator);
  float Gv=nv/(nv*.88+.12),Gl=nl/(nl*.88+.12);
  float F=.02037+.97963*pow(1.-max(0.,dot(V,H)),5.);
  result+=pondLampPowers[i]*(F*D*Gv*Gl/(4.*nv*d2));
 }
 return result*pondWarmGlints;
}`),i=i.replace("float rf0 = 0.3;","float rf0 = 0.02037;"),i=i.replace("vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );",`vec2 pondXZ=worldPosition.xz;
vec2 uvA=pondXZ/24.+vec2(time*.009,time*.006);
vec2 uvB=mat2(.96,-.28,.28,.96)*pondXZ/11.1+vec2(-time*.008,time*.013);
vec3 sampleA=texture2D(normalSampler,uvA).xyz*2.-1.;
vec3 sampleB=texture2D(normalSampler,uvB).xyz*2.-1.;
vec2 slope=sampleA.xy/max(.2,sampleA.z)*.85+sampleB.xy/max(.2,sampleB.z)*.27;
slope+=vec2(.014*cos(pondXZ.x*.82+pondXZ.y*1.77+time),.024*cos(pondXZ.x*1.2-pondXZ.y*2.15-time*.7));
vec3 surfaceNormal=normalize(vec3(slope.x,1.,slope.y));`),i=i.replace("100.0, 2.0, 0.5","220.0, 2.0, 0.5"),i=i.replace("sunColor * diffuseLight * 0.3","waterColor * diffuseLight * 0.3"),i=i.replace("( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight )","( reflectionSample * .98 + specularLight * .25 )"),i=i.replace("vec3 outgoingLight = albedo;","vec3 outgoingLight = albedo + pondPointGlints(surfaceNormal,eyeDirection,worldPosition.xyz);"),l.material.fragmentShader=i,l.material.needsUpdate=!0,{setNight(n){l.material.uniforms.pondWarmGlints.value=n?1:0}}}const ce={heroCameraPosition:new y(0,9.8,56),heroCameraTarget:new y(0,8,-15),pavilionPosition:new y(24,0,-8),bridgePosition:new y(0,.2,-27),bridgeRotationY:0,boatPosition:new y(-12,.45,5),boatRotationY:-.18,distantVillagePosition:new y(0,0,-62),lanternPositions:[new y(16.8,5.25,-3.9),new y(31.2,5.25,-3.9),new y(16.8,5.25,-12.1),new y(31.2,5.25,-12.1),new y(-8.8,3.2,-26.2),new y(8.8,3.2,-26.2)]};function Bt(l,o){l.copy(ce.heroCameraPosition),o.copy(ce.heroCameraTarget)}const Me=new d,be=new d("#08192b"),At=new d("#a9c7c5"),Nt=new d("#8e5d60"),It=new d("#789fd3"),Rt=new d("#ffd9b8"),Ce=new d("#789bc9"),Ht=new d("#d8e8e8"),Te=new d("#172235"),Et=new d("#687064"),Ft=new d("#7898c7"),Le=new d("#d5e7df"),Wt=new d("#426b91"),ze=new d("#a8c9cf"),Ut=new d("#263a3b");function Pe(l=new Date){return l.getHours()+l.getMinutes()/60+l.getSeconds()/3600}class Gt extends it{constructor(e=!1){super();p(this,"environment",new Ct);p(this,"controls",null);p(this,"skySystem",null);p(this,"probeRig",null);p(this,"ambientFill",null);p(this,"leftFillLight",null);p(this,"water",null);p(this,"lotusKit",null);p(this,"pondController",null);p(this,"lanternLights",[]);p(this,"environmentTarget",null);p(this,"rendererState",null);p(this,"hud",null);p(this,"timeOutput",null);p(this,"phaseOutput",null);p(this,"elapsedSeconds",0);p(this,"lastFrameTime",performance.now());p(this,"probeStrengthOverride",1.12);p(this,"params",{useLocalTime:!0,autoCycle:!1,timeOfDay:Pe(),cycleSpeed:.42,giEnabled:!0,probeStrength:1.12,fogDensity:.0072,waterMotion:!0,cloudCoverage:.52,cloudDensity:.68,cloudScale:.72,cloudDetailStrength:.14,cloudBottom:68,cloudTop:112,windSpeed:5.2,windAngle:18,moonPhase:.5,showHud:!1,galaxyIntensity:.16});p(this,"onKeyDown",e=>{const t=e.target;t!=null&&t.matches('input, textarea, select, [contenteditable="true"]')||(e.code==="Space"&&(e.preventDefault(),this.params.autoCycle=!this.params.autoCycle,this.syncHud()),e.key.toLowerCase()==="g"&&this.setGIEnabled(!this.params.giEnabled),e.key.toLowerCase()==="r"&&this.resetHeroCamera())});this.fixedCamera=e,this.camera=new ke(47,window.innerWidth/window.innerHeight,.1,420),this.camera.position.copy(ce.heroCameraPosition)}async onInit(e){var a,i,n;if(!this.renderer)return;this.captureRendererState(),this.configureRenderer(),this.createOutdoorEnvironment(),this.scene.fog=new xe(be,this.params.fogDensity),e==null||e(12),this.skySystem=new bt(this.scene),await this.skySystem.init(),this.skySystem.setViewport(this.renderer.domElement.clientWidth||window.innerWidth,this.renderer.domElement.clientHeight||window.innerHeight),e==null||e(28),await this.createRound8Scene(e),e==null||e(68),this.probeRig=new vt(this.scene),this.probeRig.setStrength(this.params.probeStrength),this.ambientFill=new nt(Ce,Te,.18),this.ambientFill.name="Jiangnan ambient shadow fill",this.scene.add(this.ambientFill),this.leftFillLight=new st(Le,320,58,Math.PI*.3,.88,2),this.leftFillLight.name="Jiangnan left pavilion soft fill",this.leftFillLight.position.set(-15,12,15),this.leftFillLight.target.position.set(-7.4,2.4,-4.5),this.leftFillLight.castShadow=!1,this.scene.add(this.leftFillLight,this.leftFillLight.target),e==null||e(75),this.controls=new rt(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065;const t=(n=(i=(a=this.lotusKit)==null?void 0:a.manifest)==null?void 0:i.camera)==null?void 0:n.target;t?this.controls.target.fromArray(t):this.controls.target.copy(ce.heroCameraTarget),this.controls.enabled=!this.fixedCamera,this.controls.enableRotate=!this.fixedCamera,this.controls.enableZoom=!this.fixedCamera,this.controls.enablePan=!this.fixedCamera,this.controls.screenSpacePanning=!1,this.controls.update(),this.createHud(),window.addEventListener("keydown",this.onKeyDown),this.syncLocalTime(),this.syncEnvironment(),this.lastFrameTime=performance.now(),e==null||e(100)}update(){var a,i;const e=performance.now(),t=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)/1e3));if(this.lastFrameTime=e,this.elapsedSeconds+=t,this.params.useLocalTime?this.syncLocalTime():this.params.autoCycle&&(this.params.timeOfDay=(this.params.timeOfDay+t*this.params.cycleSpeed)%24),this.syncEnvironment(),(a=this.controls)==null||a.update(),(i=this.lotusKit)==null||i.update(this.elapsedSeconds,this.camera),this.renderer&&this.skySystem){const n=this.renderer.domElement;this.skySystem.renderClouds(this.renderer,this.camera,n.clientWidth||window.innerWidth,n.clientHeight||window.innerHeight)}this.params.showHud&&this.syncHud()}resize(e,t){var a;super.resize(e,t),(a=this.skySystem)==null||a.setViewport(e,t)}onDebug(e){const t=e.addFolder("Jiangnan GI Demo");t.add(this.params,"showHud").name("显示左下角 UI").onChange(i=>{this.setHudVisible(!!i)}),t.add(this.params,"useLocalTime").name("Follow local clock").onChange(i=>{this.params.useLocalTime=!!i,i&&(this.params.autoCycle=!1,this.syncLocalTime(),this.syncEnvironment(),this.syncHud())}),t.add(this.params,"autoCycle").name("Auto cycle"),t.add(this.params,"timeOfDay",0,24,.01).name("Time of day").listen().onChange(i=>{this.params.timeOfDay=Number(i),this.params.useLocalTime=!1,this.params.autoCycle=!1,this.syncEnvironment(),this.syncHud()}),t.add(this.params,"cycleSpeed",.05,2,.01).name("Hours / sec"),t.add(this.params,"giEnabled").name("SH probe GI").onChange(i=>{this.setGIEnabled(i)}),t.add(this.params,"probeStrength",0,2,.01).name("Probe strength").onChange(i=>{var n;this.probeStrengthOverride=Number(i),(n=this.probeRig)==null||n.setStrength(this.probeStrengthOverride)}),t.add(this.params,"fogDensity",.001,.02,1e-4).name("Fog density"),t.add(this.params,"waterMotion").name("Water motion");const a=e.addFolder("天空与云");a.add(this.params,"cloudCoverage",.15,.95,.01).name("云覆盖率"),a.add(this.params,"cloudDensity",.1,1.5,.01).name("云密度"),a.add(this.params,"cloudScale",.25,3,.01).name("云团尺度"),a.add(this.params,"cloudDetailStrength",0,.5,.01).name("边缘侵蚀"),a.add(this.params,"windSpeed",0,24,.1).name("风速"),a.add(this.params,"windAngle",-180,180,1).name("风向角度"),a.add(this.params,"cloudBottom",30,180,1).name("云底高度"),a.add(this.params,"cloudTop",45,240,1).name("云顶高度"),a.add(this.params,"moonPhase",0,1,.01).name("月相 0-1"),a.add(this.params,"galaxyIntensity",0,1.2,.01).name("银河强度").onChange(i=>{var n;return(n=this.skySystem)==null?void 0:n.setGalaxyIntensity(Number(i))}),a.add({apply:()=>this.applyReferenceNightCloudPreset()},"apply").name("应用参考夜云预设"),a.add({apply:()=>this.applyCloudDiagnosticPreset()},"apply").name("应用云诊断预设"),a.open(),t.open()}destroy(){var e,t,a,i,n,h,m,s,D,u;if(this.destroyed=!0,this.animationId!==null&&(cancelAnimationFrame(this.animationId),this.animationId=null),window.removeEventListener("keydown",this.onKeyDown),(e=this.controls)==null||e.dispose(),this.controls=null,(t=this.hud)==null||t.remove(),this.hud=null,this.timeOutput=null,this.phaseOutput=null,(a=this.probeRig)==null||a.dispose(),this.probeRig=null,(i=this.ambientFill)==null||i.removeFromParent(),this.ambientFill=null,this.leftFillLight&&(this.leftFillLight.target.removeFromParent(),this.leftFillLight.removeFromParent()),this.leftFillLight=null,(n=this.skySystem)==null||n.dispose(),this.skySystem=null,this.water){const c=this.water.material;(s=(m=(h=c.uniforms.normalSampler)==null?void 0:h.value)==null?void 0:m.dispose)==null||s.call(m),this.water.geometry.dispose(),c.dispose(),this.water.removeFromParent()}this.water=null,this.pondController=null;for(const c of this.lanternLights)c.removeFromParent();this.lanternLights=[],(D=this.lotusKit)==null||D.dispose(),this.lotusKit=null,this.scene.environment=null,(u=this.environmentTarget)==null||u.dispose(),this.environmentTarget=null,super.destroy(),this.restoreRendererState()}createHud(){var a,i;if(!this.container)return;const e=document.createElement("div");e.dataset.jiangnanUi="true",e.style.cssText=["position:absolute","left:22px","bottom:22px","z-index:9","width:min(390px,calc(100% - 44px))","box-sizing:border-box","padding:16px","border:1px solid rgba(171,215,220,.24)","border-radius:16px","background:linear-gradient(145deg,rgba(5,20,31,.88),rgba(9,14,24,.74))","box-shadow:0 20px 60px rgba(0,0,0,.32)","backdrop-filter:blur(16px)","color:#ecf7f5","font:12px/1.5 Inter,system-ui,sans-serif","pointer-events:auto","user-select:none"].join(";"),e.innerHTML=`
            <div style="display:flex;align-items:center;gap:11px">
                <span style="width:10px;height:10px;border-radius:50%;background:#a7e4d9;box-shadow:0 0 18px rgba(167,228,217,.85)"></span>
                <div style="flex:1">
                    <div style="font-size:10px;letter-spacing:.22em;color:#91c9c2">JIANGNAN NIGHT / SH9</div>
                    <div style="font:600 19px/1.25 Georgia,'Noto Serif SC',serif;color:#fff">昼夜调节</div>
                </div>
                <div data-phase style="font-size:11px;color:#a9cfff;letter-spacing:.12em">MOONLIGHT</div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-top:14px">
                <span data-time style="width:48px;font:600 15px/1 monospace;color:#dff8f4">21:09</span>
                <input data-time-slider aria-label="Time of day" type="range" min="0" max="24" step=".01" style="flex:1;accent-color:#8dd8cb">
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px">
                <button data-hour="6">DAWN</button><button data-hour="12">DAY</button>
                <button data-hour="18">DUSK</button><button data-hour="23">NIGHT</button>
            </div>
            <div style="display:flex;gap:8px;margin-top:9px">
                <button data-pause style="flex:1">PAUSE CYCLE</button>
                <button data-gi style="flex:1">GI · SH PROBE ON</button>
            </div>
        `,e.querySelectorAll("button").forEach(n=>{n.style.cssText="border:1px solid rgba(150,209,202,.22);border-radius:8px;padding:8px 7px;background:rgba(84,139,138,.11);color:#dff6f2;font:600 10px/1 Inter,sans-serif;cursor:pointer"}),this.container.appendChild(e),this.hud=e,this.timeOutput=e.querySelector("[data-time]"),this.phaseOutput=e.querySelector("[data-phase]");const t=e.querySelector("[data-time-slider]");t==null||t.addEventListener("input",()=>{this.params.timeOfDay=Number(t.value),this.params.useLocalTime=!1,this.params.autoCycle=!1,this.syncEnvironment(),this.syncHud()}),e.querySelectorAll("[data-hour]").forEach(n=>{n.addEventListener("click",()=>{this.params.timeOfDay=Number(n.dataset.hour??12),this.params.useLocalTime=!1,this.params.autoCycle=!1,this.syncEnvironment(),this.syncHud()})}),(a=e.querySelector("[data-pause]"))==null||a.addEventListener("click",()=>{this.params.useLocalTime?(this.params.useLocalTime=!1,this.params.autoCycle=!1):this.params.autoCycle=!this.params.autoCycle,this.syncHud()}),(i=e.querySelector("[data-gi]"))==null||i.addEventListener("click",()=>{this.setGIEnabled(!this.params.giEnabled)}),this.setHudVisible(this.params.showHud),this.syncHud()}setHudVisible(e){this.params.showHud=e,this.hud&&(this.hud.style.display=e?"block":"none")}syncHud(){if(!this.hud)return;const e=Math.floor(this.params.timeOfDay),t=Math.floor((this.params.timeOfDay-e)*60);this.timeOutput&&(this.timeOutput.textContent=`${e.toString().padStart(2,"0")}:${t.toString().padStart(2,"0")}`);const a=this.hud.querySelector("[data-time-slider]");a&&(a.value=this.params.timeOfDay.toFixed(2));const i=this.hud.querySelector("[data-pause]");i&&(i.textContent=this.params.useLocalTime?"LOCAL TIME":this.params.autoCycle?"PAUSE CYCLE":"RESUME CYCLE");const n=this.hud.querySelector("[data-gi]");n&&(n.textContent=this.params.giEnabled?"GI · SH PROBE ON":"GI · DIRECT ONLY"),this.phaseOutput&&(this.phaseOutput.textContent=this.getPhaseLabel(this.params.timeOfDay))}getPhaseLabel(e){return e>=5&&e<8?"DAWN":e>=8&&e<17?"DAY":e>=17&&e<20?"DUSK":"MOONLIGHT"}syncLocalTime(){this.params.timeOfDay=Pe()}captureRendererState(){this.renderer&&(this.rendererState={pixelRatio:this.renderer.getPixelRatio(),clearColor:this.renderer.getClearColor(new d).clone(),clearAlpha:this.renderer.getClearAlpha(),toneMapping:this.renderer.toneMapping,toneMappingExposure:this.renderer.toneMappingExposure,outputColorSpace:this.renderer.outputColorSpace,shadowMapEnabled:this.renderer.shadowMap.enabled,shadowMapType:this.renderer.shadowMap.type})}async createRound8Scene(e){var D;if(!this.renderer)return;this.lotusKit=await kt(this.scene,{baseUrl:"/webgl-projects/jiangnan-gi/",manifestFile:"scene.json",includeWater:!1,alphaToCoverage:!!((D=this.renderer.getContext().getContextAttributes())!=null&&D.antialias),onProgress:(u,c)=>{c>0&&(e==null||e(28+u/c*34))}}),this.lotusKit.root.updateMatrixWorld(!0);const t=new Map;for(const u of this.lotusKit.manifest.lightingAnchors??[]){const c=this.lotusKit.root.getObjectByName(u.assetId);if(!c)continue;const b=new y().fromArray(u.localPosition).applyMatrix4(c.matrixWorld);t.set(u.name,b);const C=u.name==="pavilion_fill"?24:u.name==="boat_lantern"?15:8,L=new lt(16760178,0,10,2);L.name=`round8_${u.name}`,L.position.copy(b),L.userData.baseIntensity=C,this.scene.add(L),this.lanternLights.push(L)}const a=await new se().loadAsync("/webgl-projects/jiangnan-gi/assets/water/textures/water/normal.png");a.wrapS=a.wrapT=V,a.colorSpace=ue;const i=new ft(new Q(64,72),{textureWidth:768,textureHeight:768,waterNormals:a,sunDirection:new y(.22,.34,-.914).normalize(),sunColor:12902399,waterColor:1062466,distortionScale:1.8,fog:!0});i.name="Round8_Pond",i.rotation.x=-Math.PI*.5,i.position.set(0,-.022,-14),i.material.uniforms.size.value=9;const n=[0,1,2,3].map(u=>t.get(`pavilion_lantern_${u}`)).filter(u=>!!u),h=t.get("boat_lantern"),m=t.get("house_01_lantern");h&&n.push(h),m&&n.push(m),this.pondController=n.length===6?De(i,{lampPositions:n}):De(i),this.scene.add(i),this.water=i;const s=this.lotusKit.manifest.camera;if(s){const u=this.camera;u.position.fromArray(s.position),u.fov=s.fov??40,u.near=s.near??.06,u.far=s.far??230,u.updateProjectionMatrix()}}configureRenderer(){this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setClearColor(397599,1),this.renderer.outputColorSpace=le,this.renderer.toneMapping=ct,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ut)}createOutdoorEnvironment(){if(!this.renderer)return;const e=new Re,t=new ht(10,32,20),a=[],i=new d,n=t.attributes.position;for(let s=0;s<n.count;s+=1){const D=n.getY(s)/10;D>=0?i.copy(ze).lerp(Wt,Math.pow(D,.58)):i.copy(ze).lerp(Ut,Math.min(1,-D*2.8)),a.push(i.r,i.g,i.b)}t.setAttribute("color",new dt(a,3));const h=new mt({vertexColors:!0,side:pt});e.add(new K(t,h));const m=new gt(this.renderer);this.environmentTarget=m.fromScene(e,.045,.1,30),this.scene.environment=this.environmentTarget.texture,t.dispose(),h.dispose(),m.dispose()}restoreRendererState(){!this.renderer||!this.rendererState||(this.renderer.setPixelRatio(this.rendererState.pixelRatio),this.renderer.setClearColor(this.rendererState.clearColor,this.rendererState.clearAlpha),this.renderer.toneMapping=this.rendererState.toneMapping,this.renderer.toneMappingExposure=this.rendererState.toneMappingExposure,this.renderer.outputColorSpace=this.rendererState.outputColorSpace,this.renderer.shadowMap.enabled=this.rendererState.shadowMapEnabled,this.renderer.shadowMap.type=this.rendererState.shadowMapType,this.rendererState=null)}syncEnvironment(){var D,u;if(!this.skySystem)return;this.environment.applyWeather({cloudCoverage:this.params.cloudCoverage,cloudDensity:this.params.cloudDensity,cloudScale:this.params.cloudScale,cloudDetailStrength:this.params.cloudDetailStrength,cloudBottom:this.params.cloudBottom,cloudTop:this.params.cloudTop,windSpeed:this.params.windSpeed,windDirection:new te(Math.cos(B.degToRad(this.params.windAngle)),Math.sin(B.degToRad(this.params.windAngle)))});const e=this.environment.update(this.params.timeOfDay,this.elapsedSeconds,this.params.moonPhase),t=this.skySystem.update(e);this.skySystem.setGalaxyIntensity(this.params.galaxyIntensity);const{daylight:a,night:i,twilight:n,sunDirection:h,moonDirection:m,cloudLightTransmittance:s}=t;if(this.scene.fog instanceof xe){Me.copy(be).lerp(At,a).lerp(Nt,n*.34),this.scene.fog.color.copy(Me);const c=1+(1-s)*.16;this.scene.fog.density=this.params.fogDensity*(.78+i*.42)*c}if((D=this.probeRig)==null||D.update(this.params.timeOfDay),this.probeRig){const c=.82+s*.18;this.probeRig.setStrength(this.probeStrengthOverride*c),this.probeRig.setEnabled(this.params.giEnabled)}if(this.ambientFill&&(this.ambientFill.color.copy(Ce).lerp(Ht,a),this.ambientFill.groundColor.copy(Te).lerp(Et,a),this.ambientFill.intensity=.27-a*.09+n*.025),this.scene.environmentIntensity=.64+a*.24+n*.06,this.leftFillLight){this.leftFillLight.color.copy(Ft).lerp(Le,a);const c=1+(1-s)*.18;this.leftFillLight.intensity=(165+a*250+n*28)*c}if(this.lotusKit){const c=B.degToRad(this.params.windAngle);this.lotusKit.wind.strength=B.clamp(this.params.windSpeed/12,0,1.5),this.lotusKit.wind.setDirection(Math.cos(c),Math.sin(c)),this.lotusKit.backlight.direction.value.copy(a>=.42?h:m),this.lotusKit.backlight.color.value.copy(It).lerp(Rt,a).multiplyScalar(.84+s*.16)}if(this.water){const c=this.water.material.uniforms;c.time.value=(this.params.waterMotion?this.elapsedSeconds:0)*.22,c.sunDirection.value.copy(a>=.42?h:m),c.sunColor.value.set(10471935).lerp(new d(16765600),a).multiplyScalar(.58+s*.42)}(u=this.pondController)==null||u.setNight(i>.25);for(const c of this.lanternLights)c.intensity=i*Number(c.userData.baseIntensity??8);this.renderer&&(this.renderer.toneMappingExposure=1.18+i*.1+n*.055)}applyReferenceNightCloudPreset(){this.params.cloudCoverage=.52,this.params.cloudDensity=.68,this.params.cloudScale=.72,this.params.cloudDetailStrength=.14,this.params.windSpeed=5.2,this.params.windAngle=18,this.params.cloudBottom=68,this.params.cloudTop=112,this.syncEnvironment()}applyCloudDiagnosticPreset(){this.params.cloudCoverage=.9,this.params.cloudDensity=1.4,this.params.cloudScale=.65,this.params.cloudDetailStrength=0,this.params.windSpeed=18,this.params.windAngle=20,this.params.cloudBottom=60,this.params.cloudTop=118,this.syncEnvironment()}setGIEnabled(e){var t;this.params.giEnabled=e,(t=this.probeRig)==null||t.setEnabled(e),this.syncHud()}resetHeroCamera(){var t,a;if(!this.controls)return;const e=(a=(t=this.lotusKit)==null?void 0:t.manifest)==null?void 0:a.camera;e?(this.camera.position.fromArray(e.position),this.controls.target.fromArray(e.target)):Bt(this.camera.position,this.controls.target),this.controls.update()}}export{Gt as JiangnanGIDemoWork};
