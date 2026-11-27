var Ae=Object.defineProperty;var Ie=(r,o,e)=>o in r?Ae(r,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[o]=e;var d=(r,o,e)=>(Ie(r,typeof o!="symbol"?o+"":o,e),e);import{ad as m,a0 as x,bJ as Ne,aG as q,dh as Te,du as Le,dz as Be,ai as R,a1 as Z,a6 as ae,ax as E,bf as F,bB as he,bl as Re,eY as He,dF as Ee,bh as Fe,aN as de,aO as pe,aM as We,a3 as ke,au as Ue,Y as G,bb as j,bg as Oe,ak as $,aa as me,Z as B,bn as ie,af as Ge,bo as je,bp as Ve,bq as _e,aT as $e,X as Ke,bu as Ye,bv as Je,bk as qe,br as Ze,cL as Xe,a4 as Qe,bN as ge,a9 as et,cB as tt,a8 as at,bO as ot,ae as it,a7 as st,aC as nt,aI as rt,aA as lt,aB as ct,bP as ut}from"./index-d3532452.js";import{j as ht,W as dt}from"./JiangnanCelestialGLSL-124690d9.js";const W=[{hour:0,ambient:new m("#203754"),sky:new m("#426894"),ground:new m("#111a25"),sideBounce:new m("#27506a"),intensity:.94},{hour:6,ambient:new m("#8d99a7"),sky:new m("#c5d7e7"),ground:new m("#6d5a4d"),sideBounce:new m("#e6a26b"),intensity:.92},{hour:12,ambient:new m("#b8c9d2"),sky:new m("#d8ecf1"),ground:new m("#71806c"),sideBounce:new m("#9dc0b8"),intensity:1.02},{hour:18,ambient:new m("#69728a"),sky:new m("#9ba8c2"),ground:new m("#513f3f"),sideBounce:new m("#ed8f62"),intensity:.94},{hour:24,ambient:new m("#203754"),sky:new m("#426894"),ground:new m("#111a25"),sideBounce:new m("#27506a"),intensity:.94}],fe=new m,U=new m,O=new m,N=new m,te=new x;class pt{constructor(o){d(this,"probe",new Ne(void 0,1));d(this,"enabled",!0);d(this,"stateIntensity",1);d(this,"strengthMultiplier",1);this.scene=o,o.add(this.probe),this.update(18.5)}setEnabled(o){this.enabled=o,this.applyIntensity()}setStrength(o){this.strengthMultiplier=o,this.applyIntensity()}update(o){const e=(o%24+24)%24;let t=W[0],a=W[1];for(let n=0;n<W.length-1;n+=1)if(e>=W[n].hour&&e<=W[n+1].hour){t=W[n],a=W[n+1];break}const i=Math.max(.001,a.hour-t.hour),s=(e-t.hour)/i,h=s*s*(3-2*s);fe.copy(t.ambient).lerp(a.ambient,h),U.copy(t.sky).lerp(a.sky,h),O.copy(t.ground).lerp(a.ground,h),N.copy(t.sideBounce).lerp(a.sideBounce,h);const p=this.probe.sh.coefficients;p.forEach(n=>n.set(0,0,0)),this.setCoefficient(0,fe,1.28),te.set(U.r-O.r,U.g-O.g,U.b-O.b),p[1].copy(te).multiplyScalar(.29),p[2].set(N.r,N.g,N.b).multiplyScalar(-.1),p[3].set(N.r,N.g,N.b).multiplyScalar(.21),te.set(U.r+O.r,U.g+O.g,U.b+O.b),p[6].copy(te).multiplyScalar(.06),p[8].set(N.r,N.g,N.b).multiplyScalar(-.035),this.stateIntensity=t.intensity+(a.intensity-t.intensity)*h,this.applyIntensity()}dispose(){this.scene.remove(this.probe)}setCoefficient(o,e,t){this.probe.sh.coefficients[o].set(e.r,e.g,e.b).multiplyScalar(t)}applyIntensity(){this.probe.intensity=this.enabled?this.stateIntensity*this.strengthMultiplier:0}}class mt extends q{constructor(){super({transparent:!1,blending:Te,blendSrc:Le,blendDst:Be,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uSunDirection:{value:new x(.5,.7,-.3).normalize()},uMoonDirection:{value:new x(-.5,.7,.3).normalize()},uMoonTexture:{value:null},uGalaxyMaskTexture:{value:null},uDaylight:{value:1},uNight:{value:0},uTwilight:{value:0},uTime:{value:0},uSunAngularRadius:{value:.012},uMoonAngularRadius:{value:.024},uStarIntensity:{value:.82},uMoonPhase:{value:.5},uGalaxyIntensity:{value:.42}},vertexShader:`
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

                ${ht}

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
                    vec3 moonNormal = moonSurfaceNormal(uv);
                    vec2 moonMapUv = moonSurfaceUv(moonNormal);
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
            `});d(this,"moonTexture",null);d(this,"galaxyMaskTexture",null)}async load(){const e=new Z;[this.moonTexture,this.galaxyMaskTexture]=await Promise.all([e.loadAsync("/pages/home/sky/celestial/lroc_color_2k.jpg"),e.loadAsync("/pages/home/sky/celestial/galaxy-band-color-v3-generated.png")]),this.moonTexture.colorSpace=ae,this.moonTexture.wrapS=E,this.moonTexture.minFilter=F,this.materialUniform("uMoonTexture").value=this.moonTexture,this.galaxyMaskTexture.wrapS=he,this.galaxyMaskTexture.wrapT=he,this.galaxyMaskTexture.minFilter=F,this.galaxyMaskTexture.colorSpace=ae,this.materialUniform("uGalaxyMaskTexture").value=this.galaxyMaskTexture}setEnvironment(e){this.materialUniform("uSunDirection").value.copy(e.sunDirection),this.materialUniform("uMoonDirection").value.copy(e.moonDirection),this.materialUniform("uDaylight").value=e.daylight,this.materialUniform("uNight").value=e.night,this.materialUniform("uTwilight").value=e.twilight,this.materialUniform("uTime").value=e.elapsedSeconds,this.materialUniform("uMoonPhase").value=e.moonPhase}setGalaxyIntensity(e){this.materialUniform("uGalaxyIntensity").value=Math.max(0,e)}onBeforeRender(e,t,a){this.materialUniform("uInverseProjection").value.copy(a.projectionMatrixInverse),this.materialUniform("uInverseView").value.copy(a.matrixWorld)}dispose(){var e,t;(e=this.moonTexture)==null||e.dispose(),this.moonTexture=null,(t=this.galaxyMaskTexture)==null||t.dispose(),this.galaxyMaskTexture=null,super.dispose()}materialUniform(e){return this.uniforms[e]}}class gt extends q{constructor(){super({transparent:!1,blending:Re,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uMoonDirection:{value:new x(-.5,.7,.3).normalize()},uMoonAngularRadius:{value:.024},uMoonPhase:{value:.5},uNight:{value:0},uHaloColor:{value:new m("#a9cfff")}},vertexShader:`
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
            `})}setEnvironment(o){this.uniforms.uMoonDirection.value.copy(o.moonDirection),this.uniforms.uMoonPhase.value=o.moonPhase,this.uniforms.uNight.value=o.night}onBeforeRender(o,e,t){this.uniforms.uInverseProjection.value.copy(t.projectionMatrixInverse),this.uniforms.uInverseView.value.copy(t.matrixWorld)}}class ft extends q{constructor(){super({glslVersion:He,transparent:!1,blending:Ee,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uCameraPosition:{value:new x},uBaseNoise:{value:null},uDetailNoise:{value:null},uWeatherMap:{value:null},uSunDirection:{value:new x(.5,.7,-.3).normalize()},uMoonDirection:{value:new x(-.5,.7,.3).normalize()},uWindDirection:{value:new x(.92,0,.38).normalize()},uTime:{value:0},uWindSpeed:{value:7.5},uCoverage:{value:.54},uDensity:{value:.78},uCloudScale:{value:1},uDetailStrength:{value:.14},uDaylight:{value:1},uNight:{value:0},uTwilight:{value:0},uCloudBottom:{value:72},uCloudTop:{value:132},uMaxDistance:{value:950}},vertexShader:`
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
            `});d(this,"baseNoise",null);d(this,"detailNoise",null);d(this,"weatherMap",null)}async load(e="/shared/textures/cloud-volume"){const[t,a,i,s]=await Promise.all([this.fetchJson(`${e}/base-noise.json`),this.fetchJson(`${e}/detail-noise.json`),this.fetchBytes(`${e}/base-noise.bytes`),this.fetchBytes(`${e}/detail-noise.bytes`)]);this.baseNoise=this.createVolumeTexture(i,t),this.detailNoise=this.createVolumeTexture(s,a),this.weatherMap=this.createWeatherMap(256),this.uniforms.uBaseNoise.value=this.baseNoise,this.uniforms.uDetailNoise.value=this.detailNoise,this.uniforms.uWeatherMap.value=this.weatherMap}setEnvironment(e){this.uniforms.uSunDirection.value.copy(e.sunDirection),this.uniforms.uMoonDirection.value.copy(e.moonDirection),this.uniforms.uWindDirection.value.set(e.windDirection.x,0,e.windDirection.y),this.uniforms.uTime.value=e.elapsedSeconds,this.uniforms.uWindSpeed.value=e.windSpeed,this.uniforms.uCoverage.value=e.cloudCoverage,this.uniforms.uDensity.value=e.cloudDensity,this.uniforms.uCloudScale.value=e.cloudScale,this.uniforms.uDetailStrength.value=e.cloudDetailStrength,this.uniforms.uCloudBottom.value=e.cloudBottom,this.uniforms.uCloudTop.value=e.cloudTop,this.uniforms.uDaylight.value=e.daylight,this.uniforms.uNight.value=e.night,this.uniforms.uTwilight.value=e.twilight}setCamera(e){e.updateMatrixWorld(),this.uniforms.uInverseProjection.value.copy(e.projectionMatrixInverse),this.uniforms.uInverseView.value.copy(e.matrixWorld),this.uniforms.uCameraPosition.value.copy(e.position)}dispose(){var e,t,a;(e=this.baseNoise)==null||e.dispose(),(t=this.detailNoise)==null||t.dispose(),(a=this.weatherMap)==null||a.dispose(),this.baseNoise=null,this.detailNoise=null,this.weatherMap=null,super.dispose()}async fetchJson(e){const t=await fetch(e);if(!t.ok)throw new Error(`无法加载 ${e}：HTTP ${t.status}`);return t.json()}async fetchBytes(e){const t=await fetch(e);if(!t.ok)throw new Error(`无法加载 ${e}：HTTP ${t.status}`);return new Uint8Array(await t.arrayBuffer())}createVolumeTexture(e,t){const a=t.width*t.height*t.depth*t.channels;if(e.byteLength!==a)throw new Error(`云体积数据为 ${e.byteLength} 字节，预期 ${a} 字节。`);const i=new Fe(e,t.width,t.height,t.depth);return i.format=de,i.type=pe,i.minFilter=F,i.magFilter=F,i.wrapS=E,i.wrapT=E,i.wrapR=E,i.unpackAlignment=1,i.needsUpdate=!0,i}createWeatherMap(e){const t=new Uint8Array(e*e*4);for(let i=0;i<e;i+=1)for(let s=0;s<e;s+=1){const h=s/e,p=i/e,n=.5+Math.sin((h*2+p)*Math.PI*2)*.2+Math.sin((h*5-p*3)*Math.PI*2)*.12+Math.cos((h*9+p*7)*Math.PI*2)*.07,v=re((n-.25)/.62),u=re(.48+Math.sin((h*3-p*2)*Math.PI*2)*.34),c=re(.62+v*.34),M=(i*e+s)*4;t[M]=Math.round(v*255),t[M+1]=Math.round(u*255),t[M+2]=Math.round(c*255),t[M+3]=Math.round(u*v*255)}const a=new We(t,e,e,de,pe);return a.minFilter=F,a.magFilter=F,a.wrapS=E,a.wrapT=E,a.needsUpdate=!0,a}}function re(r){return Math.max(0,Math.min(1,r))}class yt{constructor(){d(this,"compositeMesh");d(this,"passScene",new ke);d(this,"passCamera",new Ue(-1,1,1,-1,0,1));d(this,"cloudMaterial",new ft);d(this,"passMesh",new G(new j(2,2),this.cloudMaterial));d(this,"target",new Oe(2,2,{minFilter:F,magFilter:F,depthBuffer:!1,stencilBuffer:!1}));d(this,"resolutionScale",.5);d(this,"lastSize",new $);d(this,"clearColor",new m);this.target.texture.name="JiangnanHalfResolutionClouds",this.passScene.add(this.passMesh);const o=new q({transparent:!1,blending:Te,blendSrc:Le,blendDst:Be,depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uCloudTexture:{value:this.target.texture},uCloudTexelSize:{value:new $(.5,.5)}},vertexShader:`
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
            `});this.compositeMesh=new G(new j(2,2),o),this.compositeMesh.frustumCulled=!1,this.compositeMesh.renderOrder=-980}async load(){await this.cloudMaterial.load()}setEnvironment(o){this.cloudMaterial.setEnvironment(o)}render(o,e,t,a){this.resize(t,a),this.cloudMaterial.setCamera(e);const i=o.getRenderTarget(),s=o.autoClear,h=o.xr.enabled,p=o.getClearAlpha();o.getClearColor(this.clearColor),o.xr.enabled=!1,o.autoClear=!0,o.setClearColor(0,0),o.setRenderTarget(this.target),o.clear(!0,!1,!1),o.render(this.passScene,this.passCamera),o.setRenderTarget(i),o.setClearColor(this.clearColor,p),o.autoClear=s,o.xr.enabled=h}resize(o,e){const t=Math.max(2,Math.round(o*this.resolutionScale)),a=Math.max(2,Math.round(e*this.resolutionScale));if(this.lastSize.x===t&&this.lastSize.y===a)return;this.lastSize.set(t,a),this.target.setSize(t,a),this.compositeMesh.material.uniforms.uCloudTexelSize.value.set(1/t,1/a)}dispose(){this.passMesh.geometry.dispose(),this.cloudMaterial.dispose(),this.compositeMesh.geometry.dispose(),this.compositeMesh.material.dispose(),this.target.dispose()}}const vt=new m("#ffd0a1"),xt=new m("#fff3dc");class wt{constructor(o){d(this,"sunDirection",new x);d(this,"moonDirection",new x);d(this,"sunLight",new me(16777215,0));d(this,"moonLight",new me(10471935,0));d(this,"material");d(this,"mesh");d(this,"celestialMaterial",new mt);d(this,"celestialMesh",new G(new j(2,2),this.celestialMaterial));d(this,"moonHaloMaterial",new gt);d(this,"moonHaloMesh",new G(new j(2,2),this.moonHaloMaterial));d(this,"cloudPass",new yt);this.scene=o,this.material=new q({depthWrite:!1,depthTest:!1,toneMapped:!1,uniforms:{uInverseProjection:{value:new R},uInverseView:{value:new R},uSunDirection:{value:new x(.5,.7,-.3).normalize()},uDaylight:{value:1},uNight:{value:0},uTwilight:{value:0},uTime:{value:0},uExposure:{value:1}},vertexShader:`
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
            `}),this.mesh=new G(new j(2,2),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.mesh.onBeforeRender=(e,t,a)=>{this.material.uniforms.uInverseProjection.value.copy(a.projectionMatrixInverse),this.material.uniforms.uInverseView.value.copy(a.matrixWorld)},this.celestialMesh.frustumCulled=!1,this.celestialMesh.renderOrder=-990,this.moonHaloMesh.frustumCulled=!1,this.moonHaloMesh.renderOrder=-989,this.configureDirectionalLight(this.sunLight),this.configureDirectionalLight(this.moonLight)}async init(){await Promise.all([this.celestialMaterial.load(),this.cloudPass.load()]),this.scene.add(this.mesh,this.celestialMesh,this.moonHaloMesh,this.cloudPass.compositeMesh,this.sunLight,this.sunLight.target,this.moonLight,this.moonLight.target)}setViewport(o,e){this.cloudPass.resize(o,e)}setGalaxyIntensity(o){this.celestialMaterial.setGalaxyIntensity(o)}update(o){const{daylight:e,night:t,twilight:a,elapsedSeconds:i,cloudLightTransmittance:s}=o;this.sunDirection.copy(o.sunDirection),this.moonDirection.copy(o.moonDirection);const h=this.material.uniforms;h.uSunDirection.value.copy(this.sunDirection),h.uDaylight.value=e,h.uNight.value=t,h.uTwilight.value=a,h.uTime.value=i,h.uExposure.value=.82+e*.05+a*.035,this.celestialMaterial.setEnvironment(o),this.moonHaloMaterial.setEnvironment(o),this.cloudPass.setEnvironment(o),this.sunLight.position.copy(this.sunDirection).multiplyScalar(135).add(this.sunLight.target.position);const p=.38+s*.62;return this.sunLight.intensity=e*(1.15+Math.max(0,this.sunDirection.y)*1.25)*p,this.sunLight.color.copy(vt).lerp(xt,B.smoothstep(this.sunDirection.y,.12,.72)),this.moonLight.position.copy(this.moonDirection).multiplyScalar(120).add(this.moonLight.target.position),this.moonLight.intensity=t*(.5+Math.max(0,this.moonDirection.y)*.68)*(.58+s*.42),this.sunLight.castShadow=e>=.42,this.moonLight.castShadow=e<.42,{daylight:e,night:t,twilight:a,sunDirection:this.sunDirection,moonDirection:this.moonDirection,cloudLightTransmittance:s}}renderClouds(o,e,t,a){this.cloudPass.render(o,e,t,a)}dispose(){var o,e;this.scene.remove(this.mesh,this.celestialMesh,this.moonHaloMesh,this.cloudPass.compositeMesh,this.sunLight,this.sunLight.target,this.moonLight,this.moonLight.target),this.mesh.geometry.dispose(),this.celestialMesh.geometry.dispose(),this.moonHaloMesh.geometry.dispose(),this.material.dispose(),this.celestialMaterial.dispose(),this.moonHaloMaterial.dispose(),this.cloudPass.dispose(),(o=this.sunLight.shadow.map)==null||o.dispose(),(e=this.moonLight.shadow.map)==null||e.dispose()}configureDirectionalLight(o){o.target.position.set(8,1.5,-6),o.shadow.mapSize.set(1536,1536),o.shadow.camera.near=20,o.shadow.camera.far=280,o.shadow.camera.left=-58,o.shadow.camera.right=58,o.shadow.camera.top=48,o.shadow.camera.bottom=-48,o.shadow.bias=-18e-5,o.shadow.normalBias=.028}}class St{constructor(){d(this,"state",{timeOfDay:21.15,elapsedSeconds:0,daylight:0,night:1,twilight:0,sunDirection:new x,moonDirection:new x,windDirection:new $(.92,.38).normalize(),windSpeed:7.5,cloudCoverage:.52,cloudDensity:.68,cloudScale:.72,cloudDetailStrength:.14,cloudBottom:68,cloudTop:112,cloudLightTransmittance:1,moonPhase:.5})}update(o,e,t=.5){const a=this.state;a.timeOfDay=(o%24+24)%24,a.elapsedSeconds=Math.max(0,e),a.moonPhase=B.clamp(t,0,1);const i=(a.timeOfDay-6)/24*Math.PI*2;a.sunDirection.set(.1,Math.sin(i)*.25,-Math.cos(i)*.83).normalize(),a.moonDirection.copy(a.sunDirection).negate(),a.daylight=B.smoothstep(a.sunDirection.y,-.08,.18),a.night=1-a.daylight,a.twilight=1-B.smoothstep(Math.abs(a.sunDirection.y),.015,.34);const s=a.cloudCoverage*a.cloudDensity*1.35;return a.cloudLightTransmittance=B.clamp(Math.exp(-s),.28,1),a}applyWeather(o){const e=this.state;o.windDirection&&e.windDirection.copy(o.windDirection).normalize(),o.windSpeed!==void 0&&(e.windSpeed=B.clamp(o.windSpeed,0,30)),o.cloudCoverage!==void 0&&(e.cloudCoverage=B.clamp(o.cloudCoverage,0,1)),o.cloudDensity!==void 0&&(e.cloudDensity=B.clamp(o.cloudDensity,0,1.5)),o.cloudScale!==void 0&&(e.cloudScale=B.clamp(o.cloudScale,.25,3)),o.cloudDetailStrength!==void 0&&(e.cloudDetailStrength=B.clamp(o.cloudDetailStrength,0,.5)),o.cloudBottom!==void 0&&(e.cloudBottom=B.clamp(o.cloudBottom,30,220)),o.cloudTop!==void 0&&(e.cloudTop=Math.max(e.cloudBottom+8,Math.min(280,o.cloudTop)))}}function Dt(r,o){const e=r instanceof ArrayBuffer?r:r.buffer,t=r.byteOffset??0,a=r.byteLength;if(a!==o.width*o.height*2)throw new Error("Unexpected R16 height-field size.");const i=new DataView(e,t,a),s=new Float64Array(o.width*o.height),h=o.heightMax-o.heightMin;for(let p=0;p<s.length;p++)s[p]=o.heightMin+i.getUint16(p*2,!0)/65535*h;return s}function bt(r,o,{segments:e=r.defaultSegments}={}){const[t,a]=e;if(![t,a].every(u=>Number.isInteger(u)&&u>=1))throw new Error("Terrain segments must be positive integers.");const i=r.xMax-r.xMin,s=r.zMax-r.zMin,h=new j(i,s,t,a);h.rotateX(-Math.PI/2),h.translate((r.xMin+r.xMax)/2,0,(r.zMin+r.zMax)/2);const p=h.attributes.position;function n(u,c){const M=B.clamp(u,0,1)*(r.width-1),C=B.clamp(c,0,1)*(r.height-1),T=Math.min(Math.floor(M),r.width-2),z=Math.min(Math.floor(C),r.height-2),k=M-T,A=C-z,I=z*r.width+T;return(o[I]*(1-k)+o[I+1]*k)*(1-A)+(o[I+r.width]*(1-k)+o[I+r.width+1]*k)*A}for(let u=0;u<=a;u++)for(let c=0;c<=t;c++)p.setY(u*(t+1)+c,n(c/t,u/a));p.needsUpdate=!0,h.computeVertexNormals(),h.computeBoundingBox(),h.computeBoundingSphere(),h.setAttribute("uv1",h.attributes.uv.clone());function v(u,c){if(u<r.xMin||u>r.xMax||c<r.zMin||c>r.zMax)return;const M=(u-r.xMin)/i*t,C=(c-r.zMin)/s*a,T=Math.min(Math.floor(M),t-1),z=Math.min(Math.floor(C),a-1),k=M-T,A=C-z,I=z*(t+1)+T,K=I+t+1,se=K+1,X=I+1;return k+A<=1?p.getY(I)*(1-k-A)+p.getY(X)*k+p.getY(K)*A:p.getY(X)*(1-A)+p.getY(K)*(1-k)+p.getY(se)*(k+A-1)}return{geometry:h,sampleHeight:v}}async function Mt({baseUrl:r="/lotus/terrain/",segments:o,manager:e}={}){var T;const t=new URL(r.endsWith("/")?r:`${r}/`,((T=globalThis.location)==null?void 0:T.href)??"http://localhost/");async function a(z){const k=await fetch(new URL(z,t));if(!k.ok)throw new Error(`${k.status}: ${k.url}`);return k}const i=await(await a("terrain.json")).json(),s=Dt(await(await a(i.heightBinary)).arrayBuffer(),i),{geometry:h,sampleHeight:p}=bt(i,s,{segments:o}),n=new Z(e),[v,u,c]=await Promise.all([i.maps.baseColor,i.maps.normalDetail,i.maps.orm].map(z=>n.loadAsync(new URL(z,t).href)));v.colorSpace=ae,u.colorSpace=c.colorSpace=ie;const M=new Ge({map:v,normalMap:u,normalScale:new $(.4,.4),roughnessMap:c,metalnessMap:c,aoMap:c,metalness:1,roughness:1});M.name="Terrain mapped soil";const C=new G(h,M);return C.name="terrain__Heightfield_CPU",C.castShadow=C.receiveShadow=!0,{mesh:C,meta:i,sampleHeight:p}}async function Ct({noiseURL:r,strength:o=.65,direction:e=[1,.3],speed:t=1}={}){const a=await new Z().loadAsync(r);a.wrapS=a.wrapT=E,a.colorSpace=ie;const i={lotusTime:{value:0},lotusStrength:{value:o},lotusSpeed:{value:t},lotusDirection:{value:new $(...e).normalize()},lotusNoise:{value:a}},s=new WeakSet;function h(n,{normals:v=!0,height:u=7.12}={}){if(s.has(n))return;s.add(n);const c=n.onBeforeCompile;n.onBeforeCompile=(M,C)=>{c.call(n,M,C),Object.assign(M.uniforms,i),M.uniforms.lotusHeight={value:u},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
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
}`),M.vertexShader=M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += lotusDisplacement(_wind);`),v&&(M.vertexShader=M.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=lotusBendNormal(objectNormal);`)),n.userData.windCompiled=!0},n.customProgramCacheKey=()=>`lotus-wind-v3-${v}-${u}`,n.needsUpdate=!0}function p(n){var c;if(!((c=n.geometry)!=null&&c.getAttribute("_wind")))return!1;if(Array.isArray(n.material))throw new Error("Export one material per mesh primitive for wind.");const v=n.material.userData.assetFamily==="grass"?.6:7.12;h(n.material,{height:v});const u={map:n.material.map,alphaTest:n.material.alphaTest,side:n.material.side};return n.customDepthMaterial=new je({...u,depthPacking:Ve}),n.customDistanceMaterial=new _e(u),h(n.customDepthMaterial,{normals:!1,height:v}),h(n.customDistanceMaterial,{normals:!1,height:v}),n.geometry.userData.windBoundsPadded||(n.geometry.computeBoundingBox(),n.geometry.computeBoundingSphere(),n.geometry.boundingBox.expandByScalar(.6),n.geometry.boundingSphere.radius+=.6,n.geometry.userData.windBoundsPadded=!0),n.isInstancedMesh&&(n.computeBoundingBox(),n.computeBoundingSphere(),n.boundingBox.expandByScalar(.6),n.boundingSphere.radius+=.6),!0}return{uniforms:i,attach:p,update(n){i.lotusTime.value=n},set strength(n){i.lotusStrength.value=B.clamp(n,0,1.5)},get strength(){return i.lotusStrength.value},setDirection(n,v){n*n+v*v>1e-8&&i.lotusDirection.value.set(n,v).normalize()},dispose(){a.dispose()}}}function J(r,o){var e;return new URL(r,new URL(o.endsWith("/")?o:`${o}/`,((e=globalThis.location)==null?void 0:e.href)??"http://localhost/")).href}async function ye(r,o){const e=await fetch(J(r,o));if(!e.ok)throw new Error(`${e.status} ${e.url}`);return e.json()}async function Tt(r,{baseUrl:o="../",manifestFile:e="scene.json",shadows:t=!0,windStrength:a=.65,terrainSegments:i=[128,144],alphaToCoverage:s=!1,includeWater:h=!0,distantFoliageShadows:p=!1,onProgress:n}={}){const[v,u]=await Promise.all([ye(e,o),ye("instances.json",o)]);if(u.upAxis!=="Y"||u.matrixOrder!=="column-major")throw new Error("Expected glTF Y-up column-major instance data.");const c=new $e;c.name="LotusRoot",r.add(c);const M=new Ke,C=new Map,T=new Map,z=[],k=[],A=await Ct({noiseURL:J("assets/bamboo/wind/gust_noise.png",o),strength:a}),I={direction:{value:new x(.3,.8,-.6).normalize()},color:{value:new m(.42,.5,.48)}};function K(l){return l.userData.foliage&&(l.side=Ze,l.transparent=!1,l.alphaTest=.45,l.depthWrite=!0,l.alphaToCoverage=s),l.map&&(l.map.anisotropy=4),l.normalMap&&(l.normalMap.anisotropy=4),l}function se(l){var y,L;const S=new Set,g=new Set;l.traverse(f=>{if(!f.isMesh)return;if(Array.isArray(f.material))throw new Error("Expected one material per primitive.");const b=f.material.name;if(C.has(b)){const P=f.material;if(f.material=C.get(b),P!==f.material){S.add(P);for(const H of Object.values(P))H!=null&&H.isTexture&&g.add(H)}}else C.set(b,K(f.material));f.castShadow=t&&!/background|water|terrain/.test(b),f.receiveShadow=t});const w=new Set;for(const f of C.values())for(const b of Object.values(f))b!=null&&b.isTexture&&w.add(b.image);const D=new Set;for(const f of g)f.dispose(),!w.has(f.image)&&!D.has(f.image)&&((L=(y=f.image)==null?void 0:y.close)==null||L.call(y),D.add(f.image));for(const f of S)f.dispose()}let X=0;for(const l of v.assets){if(l.id==="terrain"||l.id==="water"&&!h)continue;const S=[];for(const g of l.lods){const w=await M.loadAsync(J(g.file,o));l.materialBindings&&w.scene.traverse(D=>{if(D.isMesh){const y=l.materialBindings[D.material.name];y&&Object.assign(D.material.userData,{assetFamily:l.family,...y})}}),se(w.scene),w.scene.updateMatrixWorld(!0),S.push(w.scene)}T.set(l.id,{def:l,levels:S}),n==null||n(++X,v.assets.length-(h?1:2))}for(const l of C.values()){if(!l.userData.thicknessMap)continue;const S=await new Z().loadAsync(J(l.userData.thicknessMap,o));S.flipY=!1,S.colorSpace=ie,l.userData.thicknessTexture=S;const g=l.onBeforeCompile;l.onBeforeCompile=(w,D)=>{g.call(l,w,D),w.uniforms.lotusThickness={value:S},w.uniforms.lotusBackDirection=I.direction,w.uniforms.lotusBackColor=I.color,w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D lotusThickness;
uniform vec3 lotusBackDirection,lotusBackColor;`),w.fragmentShader=w.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
vec3 lotusLightView=normalize((viewMatrix*vec4(lotusBackDirection,0.)).xyz);
float lotusBack=pow(max(0.,dot(-normal,lotusLightView)),1.4);
float lotusThin=1.-texture2D(lotusThickness,vMapUv).r;
reflectedLight.indirectDiffuse+=diffuseColor.rgb*lotusBackColor*lotusBack*lotusThin*.34;`)},l.customProgramCacheKey=()=>"lotus-thin-v1",l.needsUpdate=!0}function Pe(l){l.castShadow=t,l.receiveShadow=t,A.attach(l)}for(const{def:l,levels:S}of T.values()){if(l.kind!=="static")continue;const g=new Ye;g.name=l.id,g.visible=l.enabled!==!1;const w=new R().fromArray(l.pose.matrix);w.decompose(g.position,g.quaternion,g.scale);const D=l.id.startsWith("bridge")?[0,52,90]:l.id==="pavilion"?[0,36,70]:l.id==="background"?[0,85,135]:[0,27,58];S.forEach((y,L)=>{y.applyMatrix4(w.clone().invert()),g.addLevel(y,D[L],.12)}),c.add(g),k.push(g)}for(const{def:l,levels:S}of T.values()){if(l.kind!=="prototype")continue;const g=u.instances.filter(D=>D.prototypeId===l.id);if(!g.length)continue;const w={id:l.id,def:l,records:g,levels:[],last:new Int8Array(g.length).fill(-1)};for(let D=0;D<S.length;D++){const y=[];S[D].updateMatrixWorld(!0),S[D].traverse(L=>{if(!L.isMesh)return;const f=new Je(L.geometry,L.material,g.length);f.name=`${l.id}__L${D}__${L.material.userData.role}`,f.instanceMatrix.setUsage(qe),f.count=0,f.userData.prototypeId=l.id,f.userData.lod=D,f.userData.relativePartMatrix=L.matrixWorld.clone(),f.userData.instanceIds=[],Pe(f),!p&&(D===2&&["bamboo","grass","trees"].includes(l.family)||D===1&&l.family==="grass")&&(f.castShadow=!1),c.add(f),y.push(f)}),w.levels.push(y)}z.push(w)}const Q=await Mt({baseUrl:J("assets/terrain/",o),segments:i});Q.mesh.castShadow=!1,c.add(Q.mesh);const le=new x(1/0,1/0,1/0);let V=-1;const ee=new x,ne=new x,ce=new R;function ue(l,S=!1){if(l.getWorldPosition(ee),c.updateMatrixWorld(!0),ne.copy(ee),c.worldToLocal(ne),!(!S&&ee.distanceToSquared(le)<.25)){le.copy(ee);for(const g of z){const w=g.def.family==="bamboo"?[17,42]:g.def.family==="lotus"?[24,38]:g.def.family==="rocks"?[12,26]:[20,45];let D=S;const y=g.records.map((f,b)=>{const P=new x().fromArray(f.position);g.def.family==="bamboo"&&(P.y+=3);const H=P.distanceTo(ne);let _=Math.min(g.levels.length-1,V>=0?V:H<w[0]?0:H<w[1]?1:2);const Y=g.last[b];if(V<0&&Y>=0&&Y!==_){const ze=w[Math.min(Y,_)];Math.abs(H-ze)<1.1&&(_=Y)}return D||(D=Y!==_),g.last[b]=_,_});if(!D)continue;for(const f of g.levels)for(const b of f)b.count=0,b.userData.instanceIds=[];const L=new m;g.records.forEach((f,b)=>{for(const P of g.levels[y[b]])ce.fromArray(f.matrix).multiply(P.userData.relativePartMatrix),P.setMatrixAt(P.count,ce),P.setColorAt(P.count,L.fromArray(f.color??[1,1,1])),P.count++,P.userData.instanceIds.push(f.id)});for(const f of g.levels)for(const b of f)b.visible=b.count>0,b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0),b.count&&(b.computeBoundingBox(),b.computeBoundingSphere(),b.geometry.hasAttribute("_wind")&&(b.boundingBox.expandByScalar(.6),b.boundingSphere.radius+=.6))}for(const g of k)V<0?(g.autoUpdate=!0,g.update(l)):(g.autoUpdate=!1,g.levels.forEach((w,D)=>w.object.visible=D===V))}}return{root:c,manifest:v,data:u,assets:T,batches:z,materials:C,wind:A,terrain:Q,backlight:I,update(l,S){A.update(l);const g=C.get("water__water");g!=null&&g.normalMap&&g.normalMap.offset.set(l*.015,l*.009),S&&ue(S)},setLod(l,S){V=B.clamp(l,-1,2),ue(S,!0)},sampleTerrainHeight:Q.sampleHeight,dispose(){var w,D;c.removeFromParent(),A.dispose();const l=new Set,S=new Set(C.values()),g=new Set;for(const{levels:y}of T.values())for(const L of y)L.traverse(f=>{f.isMesh&&l.add(f.geometry)});c.traverse(y=>{y.isMesh&&(l.add(y.geometry),S.add(y.material),y.customDepthMaterial&&S.add(y.customDepthMaterial),y.customDistanceMaterial&&S.add(y.customDistanceMaterial),y.isInstancedMesh&&y.dispose())});for(const y of S){for(const L of Object.values(y))L!=null&&L.isTexture&&g.add(L);y.userData.thicknessTexture&&g.add(y.userData.thicknessTexture),y.dispose()}for(const y of l)y.dispose();for(const y of g)y.dispose(),(D=(w=y.image)==null?void 0:w.close)==null||D.call(w)}}}function ve(r,{boatLanternPosition:o,lampPositions:e}={}){const t=[[-7.905,3.603,.158],[-4.442,3.603,.505],[-7.558,3.603,-3.305],[-4.095,3.603,-2.958],[7.33,1.6,2.5],[12.2,2,-12.1]].map(s=>new x(...s));o&&t[4].copy(o),e&&t.forEach((s,h)=>s.copy(e[h]));const a=[5.5,5.5,3.3,3.3,5.2,2.5].map(s=>new x(s,s*.46,s*.14));Object.assign(r.material.uniforms,{pondLampPositions:{value:t},pondLampPowers:{value:a},pondWarmGlints:{value:1}});let i=r.material.fragmentShader;return i=i.replace("uniform vec3 waterColor;",`uniform vec3 waterColor;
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
vec3 surfaceNormal=normalize(vec3(slope.x,1.,slope.y));`),i=i.replace("100.0, 2.0, 0.5","220.0, 2.0, 0.5"),i=i.replace("sunColor * diffuseLight * 0.3","waterColor * diffuseLight * 0.3"),i=i.replace("( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight )","( reflectionSample * .98 + specularLight * .25 )"),i=i.replace("vec3 outgoingLight = albedo;","vec3 outgoingLight = albedo + pondPointGlints(surfaceNormal,eyeDirection,worldPosition.xyz);"),r.material.fragmentShader=i,r.material.needsUpdate=!0,{setNight(s){r.material.uniforms.pondWarmGlints.value=s?1:0}}}const oe={heroCameraPosition:new x(0,9.8,56),heroCameraTarget:new x(0,8,-15),pavilionPosition:new x(24,0,-8),bridgePosition:new x(0,.2,-27),bridgeRotationY:0,boatPosition:new x(-12,.45,5),boatRotationY:-.18,distantVillagePosition:new x(0,0,-62),lanternPositions:[new x(16.8,5.25,-3.9),new x(31.2,5.25,-3.9),new x(16.8,5.25,-12.1),new x(31.2,5.25,-12.1),new x(-8.8,3.2,-26.2),new x(8.8,3.2,-26.2)]};function Lt(r,o){r.copy(oe.heroCameraPosition),o.copy(oe.heroCameraTarget)}const xe=new m,we=new m("#08192b"),Bt=new m("#a9c7c5"),kt=new m("#8e5d60"),Pt=new m("#789fd3"),zt=new m("#ffd9b8"),Se=new m("#789bc9"),At=new m("#d8e8e8"),De=new m("#172235"),It=new m("#687064"),Nt=new m("#7898c7"),be=new m("#d5e7df"),Rt=new m("#426b91"),Me=new m("#a8c9cf"),Ht=new m("#263a3b");function Ce(r=new Date){return r.getHours()+r.getMinutes()/60+r.getSeconds()/3600}class Ut extends Xe{constructor(e=!1){super();d(this,"environment",new St);d(this,"controls",null);d(this,"skySystem",null);d(this,"probeRig",null);d(this,"ambientFill",null);d(this,"leftFillLight",null);d(this,"water",null);d(this,"lotusKit",null);d(this,"pondController",null);d(this,"lanternLights",[]);d(this,"environmentTarget",null);d(this,"rendererState",null);d(this,"hud",null);d(this,"timeOutput",null);d(this,"phaseOutput",null);d(this,"elapsedSeconds",0);d(this,"lastFrameTime",performance.now());d(this,"probeStrengthOverride",1.12);d(this,"params",{useLocalTime:!0,autoCycle:!1,timeOfDay:Ce(),cycleSpeed:.42,giEnabled:!0,probeStrength:1.12,fogDensity:.0072,waterMotion:!0,cloudCoverage:.52,cloudDensity:.68,cloudScale:.72,cloudDetailStrength:.14,cloudBottom:68,cloudTop:112,windSpeed:5.2,windAngle:18,moonPhase:.5,showHud:!1,galaxyIntensity:.16});d(this,"onKeyDown",e=>{const t=e.target;t!=null&&t.matches('input, textarea, select, [contenteditable="true"]')||(e.code==="Space"&&(e.preventDefault(),this.params.autoCycle=!this.params.autoCycle,this.syncHud()),e.key.toLowerCase()==="g"&&this.setGIEnabled(!this.params.giEnabled),e.key.toLowerCase()==="r"&&this.resetHeroCamera())});this.fixedCamera=e,this.camera=new Qe(47,window.innerWidth/window.innerHeight,.1,420),this.camera.position.copy(oe.heroCameraPosition)}async onInit(e){var a,i,s;if(!this.renderer)return;this.captureRendererState(),this.configureRenderer(),this.createOutdoorEnvironment(),this.scene.fog=new ge(we,this.params.fogDensity),e==null||e(12),this.skySystem=new wt(this.scene),await this.skySystem.init(),this.skySystem.setViewport(this.renderer.domElement.clientWidth||window.innerWidth,this.renderer.domElement.clientHeight||window.innerHeight),e==null||e(28),await this.createRound8Scene(e),e==null||e(68),this.probeRig=new pt(this.scene),this.probeRig.setStrength(this.params.probeStrength),this.ambientFill=new et(Se,De,.18),this.ambientFill.name="Jiangnan ambient shadow fill",this.scene.add(this.ambientFill),this.leftFillLight=new tt(be,320,58,Math.PI*.3,.88,2),this.leftFillLight.name="Jiangnan left pavilion soft fill",this.leftFillLight.position.set(-15,12,15),this.leftFillLight.target.position.set(-7.4,2.4,-4.5),this.leftFillLight.castShadow=!1,this.scene.add(this.leftFillLight,this.leftFillLight.target),e==null||e(75),this.controls=new at(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.065;const t=(s=(i=(a=this.lotusKit)==null?void 0:a.manifest)==null?void 0:i.camera)==null?void 0:s.target;t?this.controls.target.fromArray(t):this.controls.target.copy(oe.heroCameraTarget),this.controls.enabled=!this.fixedCamera,this.controls.enableRotate=!this.fixedCamera,this.controls.enableZoom=!this.fixedCamera,this.controls.enablePan=!this.fixedCamera,this.controls.screenSpacePanning=!1,this.controls.update(),this.createHud(),window.addEventListener("keydown",this.onKeyDown),this.syncLocalTime(),this.syncEnvironment(),this.lastFrameTime=performance.now(),e==null||e(100)}update(){var a,i;const e=performance.now(),t=Math.min(.05,Math.max(.001,(e-this.lastFrameTime)/1e3));if(this.lastFrameTime=e,this.elapsedSeconds+=t,this.params.useLocalTime?this.syncLocalTime():this.params.autoCycle&&(this.params.timeOfDay=(this.params.timeOfDay+t*this.params.cycleSpeed)%24),this.syncEnvironment(),(a=this.controls)==null||a.update(),(i=this.lotusKit)==null||i.update(this.elapsedSeconds,this.camera),this.renderer&&this.skySystem){const s=this.renderer.domElement;this.skySystem.renderClouds(this.renderer,this.camera,s.clientWidth||window.innerWidth,s.clientHeight||window.innerHeight)}this.params.showHud&&this.syncHud()}resize(e,t){var a;super.resize(e,t),(a=this.skySystem)==null||a.setViewport(e,t)}onDebug(e){const t=e.addFolder("Jiangnan GI Demo");t.add(this.params,"showHud").name("显示左下角 UI").onChange(i=>{this.setHudVisible(!!i)}),t.add(this.params,"useLocalTime").name("Follow local clock").onChange(i=>{this.params.useLocalTime=!!i,i&&(this.params.autoCycle=!1,this.syncLocalTime(),this.syncEnvironment(),this.syncHud())}),t.add(this.params,"autoCycle").name("Auto cycle"),t.add(this.params,"timeOfDay",0,24,.01).name("Time of day").listen().onChange(i=>{this.params.timeOfDay=Number(i),this.params.useLocalTime=!1,this.params.autoCycle=!1,this.syncEnvironment(),this.syncHud()}),t.add(this.params,"cycleSpeed",.05,2,.01).name("Hours / sec"),t.add(this.params,"giEnabled").name("SH probe GI").onChange(i=>{this.setGIEnabled(i)}),t.add(this.params,"probeStrength",0,2,.01).name("Probe strength").onChange(i=>{var s;this.probeStrengthOverride=Number(i),(s=this.probeRig)==null||s.setStrength(this.probeStrengthOverride)}),t.add(this.params,"fogDensity",.001,.02,1e-4).name("Fog density"),t.add(this.params,"waterMotion").name("Water motion");const a=e.addFolder("天空与云");a.add(this.params,"cloudCoverage",.15,.95,.01).name("云覆盖率"),a.add(this.params,"cloudDensity",.1,1.5,.01).name("云密度"),a.add(this.params,"cloudScale",.25,3,.01).name("云团尺度"),a.add(this.params,"cloudDetailStrength",0,.5,.01).name("边缘侵蚀"),a.add(this.params,"windSpeed",0,24,.1).name("风速"),a.add(this.params,"windAngle",-180,180,1).name("风向角度"),a.add(this.params,"cloudBottom",30,180,1).name("云底高度"),a.add(this.params,"cloudTop",45,240,1).name("云顶高度"),a.add(this.params,"moonPhase",0,1,.01).name("月相 0-1"),a.add(this.params,"galaxyIntensity",0,1.2,.01).name("银河强度").onChange(i=>{var s;return(s=this.skySystem)==null?void 0:s.setGalaxyIntensity(Number(i))}),a.add({apply:()=>this.applyReferenceNightCloudPreset()},"apply").name("应用参考夜云预设"),a.add({apply:()=>this.applyCloudDiagnosticPreset()},"apply").name("应用云诊断预设"),a.open(),t.open()}destroy(){var e,t,a,i,s,h,p,n,v,u;if(this.destroyed=!0,this.animationId!==null&&(cancelAnimationFrame(this.animationId),this.animationId=null),window.removeEventListener("keydown",this.onKeyDown),(e=this.controls)==null||e.dispose(),this.controls=null,(t=this.hud)==null||t.remove(),this.hud=null,this.timeOutput=null,this.phaseOutput=null,(a=this.probeRig)==null||a.dispose(),this.probeRig=null,(i=this.ambientFill)==null||i.removeFromParent(),this.ambientFill=null,this.leftFillLight&&(this.leftFillLight.target.removeFromParent(),this.leftFillLight.removeFromParent()),this.leftFillLight=null,(s=this.skySystem)==null||s.dispose(),this.skySystem=null,this.water){const c=this.water.material;(n=(p=(h=c.uniforms.normalSampler)==null?void 0:h.value)==null?void 0:p.dispose)==null||n.call(p),this.water.geometry.dispose(),c.dispose(),this.water.removeFromParent()}this.water=null,this.pondController=null;for(const c of this.lanternLights)c.removeFromParent();this.lanternLights=[],(v=this.lotusKit)==null||v.dispose(),this.lotusKit=null,this.scene.environment=null,(u=this.environmentTarget)==null||u.dispose(),this.environmentTarget=null,super.destroy(),this.restoreRendererState()}createHud(){var a,i;if(!this.container)return;const e=document.createElement("div");e.dataset.jiangnanUi="true",e.style.cssText=["position:absolute","left:22px","bottom:22px","z-index:9","width:min(390px,calc(100% - 44px))","box-sizing:border-box","padding:16px","border:1px solid rgba(171,215,220,.24)","border-radius:16px","background:linear-gradient(145deg,rgba(5,20,31,.88),rgba(9,14,24,.74))","box-shadow:0 20px 60px rgba(0,0,0,.32)","backdrop-filter:blur(16px)","color:#ecf7f5","font:12px/1.5 Inter,system-ui,sans-serif","pointer-events:auto","user-select:none"].join(";"),e.innerHTML=`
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
        `,e.querySelectorAll("button").forEach(s=>{s.style.cssText="border:1px solid rgba(150,209,202,.22);border-radius:8px;padding:8px 7px;background:rgba(84,139,138,.11);color:#dff6f2;font:600 10px/1 Inter,sans-serif;cursor:pointer"}),this.container.appendChild(e),this.hud=e,this.timeOutput=e.querySelector("[data-time]"),this.phaseOutput=e.querySelector("[data-phase]");const t=e.querySelector("[data-time-slider]");t==null||t.addEventListener("input",()=>{this.params.timeOfDay=Number(t.value),this.params.useLocalTime=!1,this.params.autoCycle=!1,this.syncEnvironment(),this.syncHud()}),e.querySelectorAll("[data-hour]").forEach(s=>{s.addEventListener("click",()=>{this.params.timeOfDay=Number(s.dataset.hour??12),this.params.useLocalTime=!1,this.params.autoCycle=!1,this.syncEnvironment(),this.syncHud()})}),(a=e.querySelector("[data-pause]"))==null||a.addEventListener("click",()=>{this.params.useLocalTime?(this.params.useLocalTime=!1,this.params.autoCycle=!1):this.params.autoCycle=!this.params.autoCycle,this.syncHud()}),(i=e.querySelector("[data-gi]"))==null||i.addEventListener("click",()=>{this.setGIEnabled(!this.params.giEnabled)}),this.setHudVisible(this.params.showHud),this.syncHud()}setHudVisible(e){this.params.showHud=e,this.hud&&(this.hud.style.display=e?"block":"none")}syncHud(){if(!this.hud)return;const e=Math.floor(this.params.timeOfDay),t=Math.floor((this.params.timeOfDay-e)*60);this.timeOutput&&(this.timeOutput.textContent=`${e.toString().padStart(2,"0")}:${t.toString().padStart(2,"0")}`);const a=this.hud.querySelector("[data-time-slider]");a&&(a.value=this.params.timeOfDay.toFixed(2));const i=this.hud.querySelector("[data-pause]");i&&(i.textContent=this.params.useLocalTime?"LOCAL TIME":this.params.autoCycle?"PAUSE CYCLE":"RESUME CYCLE");const s=this.hud.querySelector("[data-gi]");s&&(s.textContent=this.params.giEnabled?"GI · SH PROBE ON":"GI · DIRECT ONLY"),this.phaseOutput&&(this.phaseOutput.textContent=this.getPhaseLabel(this.params.timeOfDay))}getPhaseLabel(e){return e>=5&&e<8?"DAWN":e>=8&&e<17?"DAY":e>=17&&e<20?"DUSK":"MOONLIGHT"}syncLocalTime(){this.params.timeOfDay=Ce()}captureRendererState(){this.renderer&&(this.rendererState={pixelRatio:this.renderer.getPixelRatio(),clearColor:this.renderer.getClearColor(new m).clone(),clearAlpha:this.renderer.getClearAlpha(),toneMapping:this.renderer.toneMapping,toneMappingExposure:this.renderer.toneMappingExposure,outputColorSpace:this.renderer.outputColorSpace,shadowMapEnabled:this.renderer.shadowMap.enabled,shadowMapType:this.renderer.shadowMap.type})}async createRound8Scene(e){var v;if(!this.renderer)return;this.lotusKit=await Tt(this.scene,{baseUrl:"/webgl-projects/jiangnan-gi/",manifestFile:"scene.json",includeWater:!1,alphaToCoverage:!!((v=this.renderer.getContext().getContextAttributes())!=null&&v.antialias),onProgress:(u,c)=>{c>0&&(e==null||e(28+u/c*34))}}),this.lotusKit.root.updateMatrixWorld(!0);const t=new Map;for(const u of this.lotusKit.manifest.lightingAnchors??[]){const c=this.lotusKit.root.getObjectByName(u.assetId);if(!c)continue;const M=new x().fromArray(u.localPosition).applyMatrix4(c.matrixWorld);t.set(u.name,M);const C=u.name==="pavilion_fill"?24:u.name==="boat_lantern"?15:8,T=new ot(16760178,0,10,2);T.name=`round8_${u.name}`,T.position.copy(M),T.userData.baseIntensity=C,this.scene.add(T),this.lanternLights.push(T)}const a=await new Z().loadAsync("/webgl-projects/jiangnan-gi/assets/water/textures/water/normal.png");a.wrapS=a.wrapT=E,a.colorSpace=ie;const i=new dt(new j(64,72),{textureWidth:768,textureHeight:768,waterNormals:a,sunDirection:new x(.22,.34,-.914).normalize(),sunColor:12902399,waterColor:1062466,distortionScale:1.8,fog:!0});i.name="Round8_Pond",i.rotation.x=-Math.PI*.5,i.position.set(0,-.022,-14),i.material.uniforms.size.value=9;const s=[0,1,2,3].map(u=>t.get(`pavilion_lantern_${u}`)).filter(u=>!!u),h=t.get("boat_lantern"),p=t.get("house_01_lantern");h&&s.push(h),p&&s.push(p),this.pondController=s.length===6?ve(i,{lampPositions:s}):ve(i),this.scene.add(i),this.water=i;const n=this.lotusKit.manifest.camera;if(n){const u=this.camera;u.position.fromArray(n.position),u.fov=n.fov??40,u.near=n.near??.06,u.far=n.far??230,u.updateProjectionMatrix()}}configureRenderer(){this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setClearColor(397599,1),this.renderer.outputColorSpace=ae,this.renderer.toneMapping=it,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=st)}createOutdoorEnvironment(){if(!this.renderer)return;const e=new ke,t=new nt(10,32,20),a=[],i=new m,s=t.attributes.position;for(let n=0;n<s.count;n+=1){const v=s.getY(n)/10;v>=0?i.copy(Me).lerp(Rt,Math.pow(v,.58)):i.copy(Me).lerp(Ht,Math.min(1,-v*2.8)),a.push(i.r,i.g,i.b)}t.setAttribute("color",new rt(a,3));const h=new lt({vertexColors:!0,side:ct});e.add(new G(t,h));const p=new ut(this.renderer);this.environmentTarget=p.fromScene(e,.045,.1,30),this.scene.environment=this.environmentTarget.texture,t.dispose(),h.dispose(),p.dispose()}restoreRendererState(){!this.renderer||!this.rendererState||(this.renderer.setPixelRatio(this.rendererState.pixelRatio),this.renderer.setClearColor(this.rendererState.clearColor,this.rendererState.clearAlpha),this.renderer.toneMapping=this.rendererState.toneMapping,this.renderer.toneMappingExposure=this.rendererState.toneMappingExposure,this.renderer.outputColorSpace=this.rendererState.outputColorSpace,this.renderer.shadowMap.enabled=this.rendererState.shadowMapEnabled,this.renderer.shadowMap.type=this.rendererState.shadowMapType,this.rendererState=null)}syncEnvironment(){var v,u;if(!this.skySystem)return;this.environment.applyWeather({cloudCoverage:this.params.cloudCoverage,cloudDensity:this.params.cloudDensity,cloudScale:this.params.cloudScale,cloudDetailStrength:this.params.cloudDetailStrength,cloudBottom:this.params.cloudBottom,cloudTop:this.params.cloudTop,windSpeed:this.params.windSpeed,windDirection:new $(Math.cos(B.degToRad(this.params.windAngle)),Math.sin(B.degToRad(this.params.windAngle)))});const e=this.environment.update(this.params.timeOfDay,this.elapsedSeconds,this.params.moonPhase),t=this.skySystem.update(e);this.skySystem.setGalaxyIntensity(this.params.galaxyIntensity);const{daylight:a,night:i,twilight:s,sunDirection:h,moonDirection:p,cloudLightTransmittance:n}=t;if(this.scene.fog instanceof ge){xe.copy(we).lerp(Bt,a).lerp(kt,s*.34),this.scene.fog.color.copy(xe);const c=1+(1-n)*.16;this.scene.fog.density=this.params.fogDensity*(.78+i*.42)*c}if((v=this.probeRig)==null||v.update(this.params.timeOfDay),this.probeRig){const c=.82+n*.18;this.probeRig.setStrength(this.probeStrengthOverride*c),this.probeRig.setEnabled(this.params.giEnabled)}if(this.ambientFill&&(this.ambientFill.color.copy(Se).lerp(At,a),this.ambientFill.groundColor.copy(De).lerp(It,a),this.ambientFill.intensity=.27-a*.09+s*.025),this.scene.environmentIntensity=.64+a*.24+s*.06,this.leftFillLight){this.leftFillLight.color.copy(Nt).lerp(be,a);const c=1+(1-n)*.18;this.leftFillLight.intensity=(165+a*250+s*28)*c}if(this.lotusKit){const c=B.degToRad(this.params.windAngle);this.lotusKit.wind.strength=B.clamp(this.params.windSpeed/12,0,1.5),this.lotusKit.wind.setDirection(Math.cos(c),Math.sin(c)),this.lotusKit.backlight.direction.value.copy(a>=.42?h:p),this.lotusKit.backlight.color.value.copy(Pt).lerp(zt,a).multiplyScalar(.84+n*.16)}if(this.water){const c=this.water.material.uniforms;c.time.value=(this.params.waterMotion?this.elapsedSeconds:0)*.22,c.sunDirection.value.copy(a>=.42?h:p),c.sunColor.value.set(10471935).lerp(new m(16765600),a).multiplyScalar(.58+n*.42)}(u=this.pondController)==null||u.setNight(i>.25);for(const c of this.lanternLights)c.intensity=i*Number(c.userData.baseIntensity??8);this.renderer&&(this.renderer.toneMappingExposure=1.18+i*.1+s*.055)}applyReferenceNightCloudPreset(){this.params.cloudCoverage=.52,this.params.cloudDensity=.68,this.params.cloudScale=.72,this.params.cloudDetailStrength=.14,this.params.windSpeed=5.2,this.params.windAngle=18,this.params.cloudBottom=68,this.params.cloudTop=112,this.syncEnvironment()}applyCloudDiagnosticPreset(){this.params.cloudCoverage=.9,this.params.cloudDensity=1.4,this.params.cloudScale=.65,this.params.cloudDetailStrength=0,this.params.windSpeed=18,this.params.windAngle=20,this.params.cloudBottom=60,this.params.cloudTop=118,this.syncEnvironment()}setGIEnabled(e){var t;this.params.giEnabled=e,(t=this.probeRig)==null||t.setEnabled(e),this.syncHud()}resetHeroCamera(){var t,a;if(!this.controls)return;const e=(a=(t=this.lotusKit)==null?void 0:t.manifest)==null?void 0:a.camera;e?(this.camera.position.fromArray(e.position),this.controls.target.fromArray(e.target)):Lt(this.camera.position,this.controls.target),this.controls.update()}}export{Ut as JiangnanGIDemoWork};
