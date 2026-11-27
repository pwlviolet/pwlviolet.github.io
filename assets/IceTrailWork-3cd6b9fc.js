var T=Object.defineProperty;var C=(n,r,e)=>r in n?T(n,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[r]=e;var t=(n,r,e)=>(C(n,typeof r!="symbol"?r+"":r,e),e);import{ak as s,aE as S,aF as h,au as _,a3 as z,aG as u,fa as i,Y as p,bg as b,bc as R,bf as w,cL as D,al as U,aD as F,ad as V,a0 as I,a8 as G,cA as L,aa as B,a1 as N,ax as x,bb as P,bl as A}from"./index-d3532452.js";const E=`
//	Classic Perlin 3D Noise 
//	by Stefan Gustavson (https://github.com/stegu/webgl-noise)
//
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
vec2 fade(vec2 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
vec4 fade(vec4 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}

float cnoise(vec2 P){
  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
  Pi = mod(Pi, 289.0); // To avoid truncation effects in permutation
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = 2.0 * fract(i * 0.0243902439) - 1.0; // 1/41 = 0.024...
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x,gy.x);
  vec2 g10 = vec2(gx.y,gy.y);
  vec2 g01 = vec2(gx.z,gy.z);
  vec2 g11 = vec2(gx.w,gy.w);
  vec4 norm = 1.79284291400159 - 0.85373472095314 * 
    vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
  g00 *= norm.x;
  g01 *= norm.y;
  g10 *= norm.z;
  g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
  return 2.3 * n_xy;
}

float cnoise(vec3 P){
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod(Pi0, 289.0);
  Pi1 = mod(Pi1, 289.0);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 / 7.0;
  vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 / 7.0;
  vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}
`,j=`
${E}

uniform vec2 uResolution; // 分辨率
uniform sampler2D uMap; // 上一帧的纹理
uniform vec2 uUVPointer; // 鼠标指针的UV坐标
uniform float uDt; // 时间增量
uniform float uTime; // 总时间

varying vec2 vUv; // 纹理坐标

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec2 texel = vec2(1.0) / uResolution; // 单个像素的大小

  float texelScale = 0.75;
  texel *= texelScale;

  // 采样周围的像素颜色进行扩散
  vec3 mapColor = texture(uMap,uv).rgb;
  vec3 mapColor1 = texture(uMap,uv + texel).rgb;
  vec3 mapColor2 = texture(uMap,uv - texel).rgb;
  vec3 mapColor3 = texture(uMap,uv + texel * vec2(-1,1)).rgb;
  vec3 mapColor4 = texture(uMap,uv + texel * vec2(1,-1)).rgb;
  
  // 计算平均颜色
  vec3 mapMix = (mapColor1 + mapColor2 + mapColor3 + mapColor4) / 4.0;
  // 计算最小颜色
  vec3 mapMin = min(min(mapColor1,mapColor2), min(mapColor3, mapColor4));

  // 简单的扩散算法
  if(mapMix.r < mapColor.r) {
    mapColor = mapMix;
  } else {
    mapColor = mapMin;
  }
  // 随时间衰减
  mapColor *= 1.0 - uDt * 1.;

  // 计算当前像素到鼠标指针的距离
  float d = distance(uv, uUVPointer);
  // 添加一些噪声使轨迹更自然
  d += cnoise(vec3(uv * 15., uTime)) * 0.03;
  d += cnoise(vec3(uv * 30. + 100., uTime)) * 0.02;

  // 根据距离生成轨迹强度
  float t = smoothstep(0.08,0.03,d);
  // 混合旧的轨迹和新的轨迹
  vec3 color = mix(mapColor, vec3(1.0), t);
  color = clamp(color,0.0,1.0);

  gl_FragColor = vec4(color, 1.0);
}
`,O=`
uniform vec2 uResolution;
uniform sampler2D uMap;
uniform vec2 uUVPointer;
uniform float uDt;
uniform float uSpeed;
uniform float uTime;

vec4 permute(vec4 x){return mod(x*x*34.+x,289.);}
float snoise(vec3 v){
  const vec2 C = 1./vec2(6,3);
  const vec4 D = vec4(0,.5,1,2);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1. - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );
  vec3 x1 = x0 - i1 + C.x;
  vec3 x2 = x0 - i2 + C.y;
  vec3 x3 = x0 - D.yyy;
  i = mod(i,289.);
  vec4 p = permute( permute( permute(
	  i.z + vec4(0., i1.z, i2.z, 1.))
	+ i.y + vec4(0., i1.y, i2.y, 1.))
	+ i.x + vec4(0., i1.x, i2.x, 1.));
  vec3 ns = .142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49. * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = floor(j - 7. * x_ ) *ns.x + ns.yyyy;
  vec4 h = 1. - abs(x) - abs(y);
  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );
  vec4 sh = -step(h, vec4(0));
  vec4 a0 = b0.xzyw + (floor(b0)*2.+ 1.).xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + (floor(b1)*2.+ 1.).xzyw*sh.zzww ;
  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);
  vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.);
  return .5 + 12. * dot( m * m * m, vec4( dot(p0,x0), dot(p1,x1),dot(p2,x2), dot(p3,x3) ) );
}

vec3 snoiseVec3( vec3 x ){
  return vec3(  snoise(vec3( x )*2.-1.),
								snoise(vec3( x.y - 19.1 , x.z + 33.4 , x.x + 47.2 ))*2.-1.,
								snoise(vec3( x.z + 74.2 , x.x - 124.5 , x.y + 99.4 )*2.-1.)
	);
}

vec3 curlNoise( vec3 p ){
  const float e = .1;
  vec3 dx = vec3( e   , 0.0 , 0.0 );
  vec3 dy = vec3( 0.0 , e   , 0.0 );
  vec3 dz = vec3( 0.0 , 0.0 , e   );

  vec3 p_x0 = snoiseVec3( p - dx );
  vec3 p_x1 = snoiseVec3( p + dx );
  vec3 p_y0 = snoiseVec3( p - dy );
  vec3 p_y1 = snoiseVec3( p + dy );
  vec3 p_z0 = snoiseVec3( p - dz );
  vec3 p_z1 = snoiseVec3( p + dz );

  float x = p_y1.z - p_y0.z - p_z1.y + p_z0.y;
  float y = p_z1.x - p_z0.x - p_x1.z + p_x0.z;
  float z = p_x1.y - p_x0.y - p_y1.x + p_y0.x;

  const float divisor = 1.0 / ( 2.0 * e );
  return normalize( vec3( x , y , z ) * divisor );
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  vec2 uv2 = uv + curlNoise(vec3(uv * 8. + uTime * 0.1, uTime * 0.1)).xy * uDt * 0.3;
  uv += curlNoise(vec3(uv * 4. + uTime * 0.1, uTime * 0.1)).xy * uDt * 0.15;

  vec3 mapColor = texture(uMap, uv).rgb;
  vec3 mapColor2 = texture(uMap, uv2).rgb;

  float d = distance(uv, uUVPointer);

  vec3 color = mix(mapColor, mapColor2, 0.5);
  color *= 1. - uDt * 0.5;
  float speed = clamp(uSpeed * 2.,0.05,0.25);
  float t = smoothstep(speed, 0., d);
  
  color += t * vec3(0.5, 0.5, 1.0); // Visualize smoke add
  color = clamp(color, 0.0, 1.0);
  
  gl_FragColor = vec4(color, 1.0);
}
`;class q{constructor(r,e,o){t(this,"renderer");t(this,"width");t(this,"height");t(this,"pointer");t(this,"uvPointer");t(this,"trailRT1");t(this,"trailRT2");t(this,"inputRT");t(this,"outputRT");t(this,"smokeRT1");t(this,"smokeRT2");t(this,"smokeInputRT");t(this,"smokeOutputRT");t(this,"geometry");t(this,"trailScene");t(this,"trailMaterial");t(this,"smokeScene");t(this,"smokeMaterial");t(this,"trailCamera");t(this,"disposed",!1);this.renderer=r,this.width=e,this.height=o,this.pointer=new s(0,0),this.uvPointer=new s(0,0),this.initRenderTargets(),this.initScene()}initRenderTargets(){const r=(e,o)=>new b(e,o,{type:R,minFilter:w,magFilter:w,depthBuffer:!1});this.trailRT1=r(this.width,this.height),this.trailRT2=r(this.width,this.height),this.inputRT=this.trailRT1,this.outputRT=this.trailRT2,this.smokeRT1=r(this.width*.25,this.height*.25),this.smokeRT2=r(this.width*.25,this.height*.25),this.smokeInputRT=this.smokeRT1,this.smokeOutputRT=this.smokeRT2}initScene(){this.geometry=new S,this.geometry.setAttribute("position",new h(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.geometry.setAttribute("uv",new h(new Float32Array([0,0,2,0,0,2]),2)),this.trailCamera=new _(-1,1,1,-1,0,1),this.trailScene=new z,this.trailMaterial=new u({vertexShader:`
                varying vec2 vUv;	
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position,1.0);
                }
            `,fragmentShader:j,uniforms:{uResolution:new i(new s(this.width,this.height)),uMap:new i(null),uUVPointer:new i(new s(0,0)),uDt:new i(0),uSpeed:new i(0),uTime:new i(0)}});const r=new p(this.geometry,this.trailMaterial);this.trailScene.add(r),this.smokeScene=new z,this.smokeMaterial=new u({vertexShader:`
                varying vec2 vUv;	
                void main() {
                    vUv = uv;
                    gl_Position = vec4(position,1.0);
                }
            `,fragmentShader:O,uniforms:{uResolution:{value:new s(this.width*.25,this.height*.25)},uMap:new i(null),uUVPointer:new i(new s(0,0)),uDt:new i(0),uSpeed:new i(0),uTime:new i(0)}});const e=new p(this.geometry,this.smokeMaterial);this.smokeScene.add(e)}update(r,e){const o=this.inputRT;this.inputRT=this.outputRT,this.outputRT=o;const a=this.smokeInputRT;this.smokeInputRT=this.smokeOutputRT,this.smokeOutputRT=a,this.trailMaterial.uniforms.uMap.value=this.inputRT.texture,this.trailMaterial.uniforms.uDt.value=r,this.trailMaterial.uniforms.uTime.value=e,this.trailMaterial.uniforms.uUVPointer.value=this.uvPointer;const c=this.pointer.length();this.trailMaterial.uniforms.uSpeed.value=c,this.renderer.setRenderTarget(this.outputRT),this.renderer.render(this.trailScene,this.trailCamera),this.smokeMaterial.uniforms.uMap.value=this.smokeInputRT.texture,this.smokeMaterial.uniforms.uDt.value=r,this.smokeMaterial.uniforms.uTime.value=e,this.smokeMaterial.uniforms.uUVPointer.value=this.uvPointer,this.smokeMaterial.uniforms.uSpeed.value=c,this.renderer.setRenderTarget(this.smokeOutputRT),this.renderer.render(this.smokeScene,this.trailCamera),this.renderer.setRenderTarget(null)}resize(r,e){this.width=r,this.height=e,this.trailRT1.setSize(r,e),this.trailRT2.setSize(r,e),this.smokeRT1.setSize(r*.25,e*.25),this.smokeRT2.setSize(r*.25,e*.25),this.trailMaterial.uniforms.uResolution.value.set(r,e),this.smokeMaterial.uniforms.uResolution.value.set(r*.25,e*.25)}dispose(){this.disposed||(this.disposed=!0,this.trailRT1.dispose(),this.trailRT2.dispose(),this.smokeRT1.dispose(),this.smokeRT2.dispose(),this.trailMaterial.dispose(),this.smokeMaterial.dispose(),this.geometry.dispose(),this.trailScene.clear(),this.smokeScene.clear())}}const H=`
//	Classic Perlin 3D Noise 
//	by Stefan Gustavson (https://github.com/stegu/webgl-noise)
//
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
vec2 fade(vec2 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}
vec4 fade(vec4 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}

float cnoise(vec2 P){
  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
  Pi = mod(Pi, 289.0); // To avoid truncation effects in permutation
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;
  vec4 i = permute(permute(ix) + iy);
  vec4 gx = 2.0 * fract(i * 0.0243902439) - 1.0; // 1/41 = 0.024...
  vec4 gy = abs(gx) - 0.5;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;
  vec2 g00 = vec2(gx.x,gy.x);
  vec2 g10 = vec2(gx.y,gy.y);
  vec2 g01 = vec2(gx.z,gy.z);
  vec2 g11 = vec2(gx.w,gy.w);
  vec4 norm = 1.79284291400159 - 0.85373472095314 * 
    vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
  g00 *= norm.x;
  g01 *= norm.y;
  g10 *= norm.z;
  g11 *= norm.w;
  float n00 = dot(g00, vec2(fx.x, fy.x));
  float n10 = dot(g10, vec2(fx.y, fy.y));
  float n01 = dot(g01, vec2(fx.z, fy.z));
  float n11 = dot(g11, vec2(fx.w, fy.w));
  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
  return 2.3 * n_xy;
}
`,W=`
//	Simplex 3D Noise 
//	by Ian McEwan, Stefan Gustavson (https://github.com/stegu/webgl-noise)
//
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

// First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

// Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //  x0 = x0 - 0. + 0.0 * C 
  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1. + 3.0 * C.xxx;

// Permutations
  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

// Gradients
// ( N*N points uniformly over a square, mapped onto an octahedron.)
  float n_ = 1.0/7.0; // N=7
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);  //  mod(p,N*N)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

//Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

// Mix final noise value
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}
`,$=`
uniform float uParallaxDistance;

varying vec2 vParallax;
varying vec2 vUv;

void main() {

  vUv = uv;

  vec3 pos = position;
  vec4 wPos = modelMatrix * vec4(pos, 1.0);

  mat3 tbn = mat3(vec3(1.,0,0), vec3(0,0.,-1.), vec3(0.,1.,0.));
  tbn = transpose(tbn);

  vec3 viewDir = normalize(wPos.xyz - cameraPosition);
  vec3 tbnViewDir = tbn * viewDir;

  vParallax = tbnViewDir.xy;
  vParallax *= uParallaxDistance / dot(-tbnViewDir, vec3(0.0,0.0,1.0));

  gl_Position = projectionMatrix * viewMatrix * wPos;

}
`,Y=`
${H}

uniform sampler2D uCracksMap;
uniform sampler2D uTrailMap;
uniform sampler2D uPerlin;

varying vec2 vParallax;
varying vec2 vUv;

void main() {

  float perlin = texture(uPerlin, vUv).r;
  float perlin2 = texture(uPerlin, vUv * 10.).r;
  vec3 trail = texture(uTrailMap, vUv).rgb;
  float cracks = texture(uCracksMap, vUv * 4.).r;
  float nomalization = 1.0;

  vec3 colorBlue = vec3(0.0,0.2,0.25);
  vec3 colorDeepBlue = vec3(0.0,0.01,0.03);
  vec3 colorGreen = vec3(0.1,0.2,0.35);

  float accumulateFrosted = 0.;

  for (int i = 0; i < 50; i++) {
    float aplitude = float(70 - i) / 1.;
    vec2 uv = vUv * 4. + vParallax * 0.002 * float(i + 1);

    float currCrack = (1. - texture(uCracksMap, uv ).r) * aplitude;

    float currTrail = texture(uTrailMap, vUv + vParallax * 0.0025 * float(i + 1)).r;

    currCrack = currCrack * step(0.7, 1. - pow(currTrail,0.7));

    cracks += currCrack;
    nomalization += aplitude;

    accumulateFrosted += currTrail * aplitude;
  }
  cracks /= nomalization;
  accumulateFrosted /= nomalization;
  cracks += pow(1. - texture(uCracksMap, vUv * 4.).r, 3.) * 3. * step(0.92, 1. - pow(trail.r,0.6));
  
  vec3 cracksParallax = texture(uCracksMap, vUv * 2. + vParallax * 0.1).rgb;
  
  vec3 frosted = colorBlue * 3. + perlin * 0.6 + perlin2 * 0.6;
  vec3 cracksColor = mix(colorBlue, colorGreen, pow(cracks,1.) * 1.);
  cracksColor += pow(cracks,1.) * 2.;
  cracksColor *= perlin * 8. * colorBlue;
  cracksColor += pow(cracks,1.) * 0.5;

  vec3 prxCracksColor = mix(colorDeepBlue, colorBlue, pow(1. - cracksParallax.r,3.) * 10.);
  prxCracksColor *= perlin;
  
  cracksColor = mix(cracksColor, prxCracksColor, 0.3);

  vec3 deepColor = mix(vec3(0.1,0.7,0.7),vec3(0., 0.3, 1.), 1. - pow(accumulateFrosted,1.5));
  cracksColor = mix(cracksColor, deepColor, pow(accumulateFrosted,1.5));
  vec3 color = mix(cracksColor, frosted, pow(trail.r,0.5) );

  vec2 uv = vUv - 0.5;
  uv *= 2.0;
  color = mix(color, vec3(0.0, 0.01, 0.02), smoothstep(0.2,1.,length(pow(abs(uv), vec2(1.)))));

  gl_FragColor = vec4(color,1.);

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,X=`
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  vec4 wPos = modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wPos;
}
`,J=`
${W}

uniform sampler2D uTrailSmokeMap; // 烟雾轨迹纹理
uniform sampler2D uPerlin; // Perlin 噪声纹理
uniform float uTime; // 时间

varying vec2 vUv; // 纹理坐标

float rand(vec2 n) { 
	return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
}

void main() {

  // 使用 Perlin 噪声生成动态的烟雾/冰霜纹理
  float perlin = texture(uPerlin, vUv * 2. + uTime * 0.05).r;
  float perlin2 = texture(uPerlin, vUv * 0.5 + uTime * 0.05).r;
  vec3 trail = texture(uTrailSmokeMap, vUv).rgb;

  vec3 colorBlue = vec3(0.0,0.2,0.25);
  vec3 colorDeepBlue = vec3(0.0,0.01,0.03);
  vec3 colorGreen = vec3(0.1,0.2,0.35);
  
  float t = perlin * 0.3 + perlin2 * 0.3;
  vec3 frosted = vec3(0.03,0.4,0.7) + t;

  // 生成闪烁效果 (Glitter)
  float glitter = snoise(vec3(vUv * 400. , uTime * 1.)) * 0.5 + 0.5;
  glitter = pow(glitter,32.);

  float a = pow(trail.r,0.3);

  vec3 color = frosted;
  float g = smoothstep(0.01,0.06,glitter) * 3.;
  color += g;

  // 边缘遮罩
  vec2 uv = vUv - 0.5;
  uv *= 2.0;
  color = mix(color, vec3(0.0, 0.01, 0.02), smoothstep(0.4,1.,length(pow(abs(uv), vec2(1.)))));

  // 设置最终颜色和透明度，限制透明度最大为 0.3
  gl_FragColor = vec4(color,clamp(a * 1., 0., 0.3));

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;class Z extends D{constructor(){super();t(this,"effect",null);t(this,"raycaster");t(this,"pointer");t(this,"plane",null);t(this,"controls",null);t(this,"clock");t(this,"pointerMoveHandler",null);t(this,"simulationMaxSize",1024);this.raycaster=new U,this.pointer=new s,this.clock=new F}getSimulationSize(e,o){const a=Math.max(1,Math.floor(e)),c=Math.max(1,Math.floor(o)),l=Math.max(a,c);if(l<=this.simulationMaxSize)return{width:a,height:c};const v=this.simulationMaxSize/l;return{width:Math.max(1,Math.floor(a*v)),height:Math.max(1,Math.floor(c*v))}}async onInit(e){this.scene.background=new V(0,.01,.02),this.camera.position.set(0,10,0),this.camera.lookAt(new I(0,0,0)),this.renderer&&(this.controls=new G(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI/2);const o=new L(16777215,1.5),a=new B(16777215,4.5);if(a.position.set(3,10,7),this.scene.add(o,a),this.renderer){const g=this.renderer.getSize(new s),y=this.getSimulationSize(g.x,g.y);this.effect=new q(this.renderer,y.width,y.height)}const c=new N,l=await c.loadAsync("/shared/textures/ice-trails/cracks-1.png");l.wrapS=x,l.wrapT=x;const v=await c.loadAsync("/shared/textures/ice-trails/super-perlin-1.png");v.wrapS=x,v.wrapT=x;const M=new P(20,20,1,1),f=new u({vertexShader:$,fragmentShader:Y,uniforms:{uCracksMap:new i(l),uTrailMap:new i(null),uPerlin:new i(v),uParallaxDistance:new i(1)},transparent:!0});this.plane=new p(M,f),this.plane.rotation.x=-Math.PI/2,this.scene.add(this.plane);const k=new P(20,20,1,1),d=new u({vertexShader:X,fragmentShader:J,uniforms:{uTrailSmokeMap:new i(null),uPerlin:new i(v),uTime:new i(0)},transparent:!0,depthWrite:!1,blending:A}),m=new p(k,d);m.position.y=.1,m.rotation.x=-Math.PI/2,this.scene.add(m),this.plane.userData.iceMaterial=f,this.plane.userData.smokeMaterial=d,this.renderer&&(this.pointerMoveHandler=this.onPointerMove.bind(this),this.renderer.domElement.addEventListener("pointermove",this.pointerMoveHandler))}onDebug(e){const o=e.addFolder("Ice Trail Effect"),a=o.addFolder("Ice Plane");if(!this.plane){o.open();return}const c=this.plane.userData.iceMaterial;a.add(c.uniforms.uParallaxDistance,"value",0,5).name("Parallax Dist"),this.effect&&this.effect.trailMaterial&&o.addFolder("Trail Simulation").add(this.effect.trailMaterial.uniforms.uSpeed,"value").name("Current Speed").listen(),o.open()}onPointerMove(e){if(!this.renderer)return;const o=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-o.left)/o.width*2-1,this.pointer.y=-((e.clientY-o.top)/o.height)*2+1}update(){const e=this.clock.getDelta(),o=this.clock.getElapsedTime();if(!this.effect||!this.plane)return;this.controls&&this.controls.update(),this.raycaster.setFromCamera(this.pointer,this.camera);const a=this.raycaster.intersectObject(this.plane);if(a.length>0){const c=a[0].uv;c&&(this.effect.uvPointer.copy(c),this.effect.pointer.copy(this.pointer))}this.effect.update(e,o),this.plane.userData.iceMaterial&&(this.plane.userData.iceMaterial.uniforms.uTrailMap.value=this.effect.outputRT.texture),this.plane.userData.smokeMaterial&&(this.plane.userData.smokeMaterial.uniforms.uTrailSmokeMap.value=this.effect.smokeOutputRT.texture,this.plane.userData.smokeMaterial.uniforms.uTime.value=o)}resize(e,o){if(super.resize(e,o),this.effect){const a=this.getSimulationSize(e,o);this.effect.resize(a.width,a.height)}}destroy(){var e,o;this.renderer&&this.pointerMoveHandler&&this.renderer.domElement.removeEventListener("pointermove",this.pointerMoveHandler),this.pointerMoveHandler=null,(e=this.controls)==null||e.dispose(),this.controls=null,(o=this.effect)==null||o.dispose(),this.effect=null,this.plane=null,super.destroy()}}export{Z as IceTrailWork};
