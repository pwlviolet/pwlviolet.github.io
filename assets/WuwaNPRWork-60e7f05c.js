var Ct=Object.defineProperty;var Tt=(r,t,e)=>t in r?Ct(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var ce=(r,t,e)=>(Tt(r,typeof t!="symbol"?t+"":t,e),e);import{_ as Dt,c as Pt,e as _t,U as Vt,f as mt,F as zt,ad as Xe,ak as we,aG as Re,Y as Ut,bb as Rt,ai as Je,aM as Nt,aN as Ft,aO as Bt,bn as Ne,bf as Ye,bB as vt,bg as Qe,bc as gt,b7 as At,X as Et,cy as bt,a1 as Le,bU as wt,br as De,ax as Ke,a6 as $e,af as Lt,bo as jt,bp as qt,aA as We,cC as Ge,aF as je,Z as F,a0 as N,aU as Gt,cv as it,cD as st,b1 as xt,aE as et,aI as Ae,cE as lt,bs as Be,aB as It,aP as ft,cF as Ht,ah as nt,au as Ee,a4 as Oe,a5 as Wt,cz as Ot,bM as Xt,a3 as $t,a8 as Yt,aa as Kt}from"./index-d3532452.js";import{P as Zt,d as yt}from"./ProjectRuntime-f45965c9.js";import{S as kt,E as Jt,R as Qt}from"./RenderPass-bdce101a.js";import{U as eo,O as to}from"./OutputPass-3b73ff6e.js";import{P as oo,F as ao}from"./Pass-35967807.js";const no=`@font-face{font-family:WuwaNPR UI;src:url(/webgl-projects/wuwanpr/fonts/noto-sans-sc-ui-v80.woff) format("woff");font-style:normal;font-weight:400;font-display:swap}:host{color-scheme:dark;font-family:WuwaNPR UI,system-ui,-apple-system,Microsoft YaHei,sans-serif;color:#e7eaf2}*{box-sizing:border-box}:host{margin:0;height:100%;overflow:hidden;background:#101624}canvas{display:block;width:100%;height:100%}button,select,input{font:inherit}button,select{color:#e7eaf2;background:#263146;border:1px solid #48536a;border-radius:8px;padding:9px 12px;font-size:14px;cursor:pointer}button:hover{background:#35425b}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid #dfb980;outline-offset:3px}button.active{border-color:#d7b583;color:#f6d5a6;background:#3b3440}header{position:absolute;top:28px;left:32px;pointer-events:none}header small{font-size:12px;letter-spacing:3px;color:#c5a87e}h1{font-size:27px;font-weight:500;margin:5px 0 0;letter-spacing:3px}.panel{position:absolute;right:24px;top:24px;width:268px;max-height:calc(100% - 130px);overflow:auto;background:#151d2ee8;border:1px solid #46516b77;border-radius:14px;padding:20px;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);font-size:14px;box-shadow:0 14px 50px #0003}.panel h2{font-size:16px;font-weight:500;margin:0 0 14px;color:#f5d8af}.section{border-top:1px solid #394259;padding-top:16px;margin-top:16px}label{display:block;margin:12px 0;color:#c4cada}select{width:100%}.row{display:flex;gap:6px}.row>*{flex:1;min-width:0}input[type=range]{width:100%;accent-color:#dbb37d;margin-top:9px}input[type=checkbox]{accent-color:#dbb37d}#clock{font-size:12px;color:#98a5bb;text-align:right;margin-top:6px}.dock{position:absolute;bottom:28px;left:50%;transform:translate(-50%);display:flex;gap:7px;background:#151d2ed9;border:1px solid #49516a77;padding:8px;border-radius:12px;white-space:nowrap}#status{position:absolute;bottom:28px;left:32px;color:#acb7ca;font-size:13px;max-width:280px}.hint{font-size:13px;color:#a6b0c4;line-height:1.7;margin:0}.toggle{position:absolute;right:24px;bottom:28px}#loading{position:absolute;top:0;right:0;bottom:0;left:0;background:#101624;display:grid;place-content:center;text-align:center;z-index:3;color:#cdd6e8}#loading h2{font-size:22px;font-weight:400;letter-spacing:3px}#loadtext{font-size:14px;color:#9dabc2}.bar{width:220px;height:3px;background:#283248;margin:22px auto;overflow:hidden}.bar i{display:block;background:#deb881;width:30%;height:100%;animation:progress 1.3s infinite alternate}@keyframes progress{to{transform:translate(230%)}}.hidden{display:none!important}@media (max-width:760px){header{top:20px;left:20px}h1{font-size:23px}.panel{top:85px;right:12px;width:235px;max-height:calc(100% - 190px);padding:16px}#status{left:20px;bottom:86px;font-size:12px;max-width:190px}.dock{bottom:20px;left:14px;transform:none;gap:4px;padding:6px}.dock button{padding:8px;font-size:13px}.toggle{right:14px;bottom:22px;font-size:13px;padding:8px}.hint{font-size:12px}}:host{display:block}#app{position:absolute;top:0;right:0;bottom:0;left:0}
`,ro={};function io(r,t){return Pt(),_t(zt,null,[t[0]||(t[0]=Vt('<header class="overlay"><small>WUWA NPR</small><h1>鸣潮 NPR</h1></header><div id="loading"><h2>鸣潮 NPR</h2><div class="bar"><i></i></div><span id="loadtext">正在加载角色与材质…</span></div><aside class="panel overlay" id="panel"><h2>光影与动作</h2><div class="section"><label>展示背景<select id="background-style"><option value="starfield" selected>鸣潮风格星空</option><option value="gradient">原渐变背景</option></select></label><label><input id="background-motion" type="checkbox" checked> 背景缓慢流动</label><label>星云与星点强度<input id="background-strength" type="range" min="0" max="1.5" step=".05" value="1"></label></div><label>光影场景<select id="environment"><option value="studio">月色影棚</option><option value="game">游戏菜单冷光</option><option value="day">明亮影棚</option><option value="warm">暖色光影</option><option value="original">灰底查看</option></select></label><label><input id="perspective" type="checkbox"> 透视相机</label><label>光照方向<input id="light" type="range" min="-160" max="160" value="-28"></label><label><input id="outline" type="checkbox" checked> 角色细描边</label><label>描边宽度<input id="outline-width" type="range" min=".2" max="2" step=".05" value="1.10"></label><label>描边强度<input id="outline-opacity" type="range" min="0" max="1" step=".01" value=".78"></label><label><input id="hair-shadow" type="checkbox" checked> 发丝投影</label><label><input id="brow-through" type="checkbox"> 眉毛透视（旧版）</label><label>眉毛透视强度<input id="brow-strength" type="range" min="0" max=".9" step=".01" value=".90"></label><label>刘海下眉形<input id="brow-contour" type="range" min="0" max="1" step=".01" value=".25"></label><button id="brow-compare" type="button" aria-pressed="true">暂时关闭眉形</button><label>刘海下眼线<input id="eye-contour" type="range" min="0" max="1" step=".01" value=".45"></label><label>刘海透眼<input id="eye-through" type="range" min="0" max=".85" step=".01" value="0"></label><label>白发明暗柔化<input id="hair-polish" type="range" min="0" max="1" step=".01" value=".65"></label><label>毛发与饰品亮光<input id="surface-glow" type="range" min="0" max="1" step=".01" value=".65"></label><label>皮肤高光<input id="skin-glow" type="range" min="0" max="1" step=".01" value=".45"></label><label>皮肤法线细节<input id="skin-normal-detail" type="range" min="0" max="1" step=".01" value=".20"></label><label>肤色暖度<input id="skin-warmth" type="range" min="0" max="1" step=".01" value=".65"></label><label>衣料法线修正<input id="cloth-normal-soft" type="range" min="0" max="1" step=".01" value="1"></label><label>衣料层次<input id="cloth-depth" type="range" min="0" max="1" step=".01" value=".80"></label><label>丝绸高光<input id="fabric-sheen" type="range" min="0" max="1" step=".01" value=".65"></label><label><input id="metal-env" type="checkbox" checked> 金属环境反射</label><label>金属细节<input id="metal-detail" type="range" min="0" max="1" step=".01" value=".75"></label><label>环境补光<input id="fill" type="range" min="0" max=".3" step=".01" value=".11"></label><label>轮廓光<input id="rim" type="range" min="0" max="2" step=".01" value="1"></label><div class="section"><label>动作<select id="action"><option value="talk" selected>原始对话动作</option></select></label><div class="row"><button id="play">播放</button><select id="speed" aria-label="播放速度"><option value=".5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option></select></div><input id="seek" aria-label="动画进度" type="range" min="0" max="1000" value="0"><div id="clock"></div><label><input id="rotate" type="checkbox"> 自动旋转</label></div><div class="section"><label><input id="fur" type="checkbox" checked> 毛绒细节</label><label><input id="ear-edge-cards" type="checkbox" checked> 显示耳缘长毛束</label><label><input id="ear-edge-refine" type="checkbox" checked> 耳缘长毛束柔化</label><label>耳下毛束明暗<input id="ear-groom" type="range" min="0" max="1" step=".01" value=".8"></label><label>尾毛层次<input id="tail-sheen" type="range" min="0" max="1" step=".01" value="1"></label><label>毛长<input id="length" type="range" min=".5" max="1.8" step=".01" value="1"></label><label><input id="wind" type="checkbox"> 轻微风动</label></div><div class="section"><label><input id="post" type="checkbox" checked> 角色后期</label><label><input id="edge-aa" type="checkbox" checked> 边缘抗锯齿</label><label>色调映射<input id="film-strength" type="range" min="0" max="1" step=".01" value=".32"></label><label>曝光<input id="exposure" type="range" min=".8" max="1.3" step=".01" value="1.08"></label><label>接触阴影<input id="ao-strength" type="range" min="0" max=".8" step=".01" value=".28"></label><label>宝石微光<input id="gem-glow" type="range" min="0" max="1" step=".01" value=".4"></label><label><input id="bloom-enabled" type="checkbox" checked> 泛光 Bloom</label><label>泛光强度<input id="bloom-strength" type="range" min="0" max="1" step=".01" value=".28"></label><label>泛光阈值<input id="bloom-threshold" type="range" min=".5" max="2" step=".01" value=".76"></label><label>泛光范围<input id="bloom-radius" type="range" min="0" max="1" step=".01" value=".55"></label><label>LUT 强度<input id="grade-strength" type="range" min="0" max="1" step=".01" value=".7"></label></div><p class="hint">拖动旋转 · 滚轮缩放<br>右键平移 · 双指缩放</p><label><span>尾巴 / 毛坠自然毛流</span><input id="volume-fur" type="checkbox" checked></label></aside><nav class="dock overlay" aria-label="角色视角"><button data-view="full" class="active">全身</button><button data-view="close">近景</button><button data-view="angle">侧面</button><button data-view="fur">毛绒</button></nav>',4)),t[1]||(t[1]=mt("div",{id:"status",class:"overlay",role:"status"},"加载中…",-1)),t[2]||(t[2]=mt("button",{id:"toggle",class:"toggle overlay"},"收起设置",-1))],64)}const so=Dt(ro,[["render",io],["styles",[no]]]);class lo extends Zt{constructor(t){super(t,so,"header.overlay,#panel,#toggle,.dock,#status")}}function co(){const r={top:{value:new Xe("#0b131b")},bottom:{value:new Xe("#36545c")},time:{value:0},resolution:{value:new we(1280,720)},strength:{value:1},style:{value:1},motion:{value:1}},t=new Re({name:"ResonatorMenuBackground-v118",depthTest:!1,depthWrite:!1,uniforms:r,vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`
      varying vec2 vUv;
      uniform vec3 top,bottom;
      uniform float time,strength,style;
      uniform vec2 resolution;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
      }
      float fbm(vec2 p){
        float n=0.,a=.5;mat2 r=mat2(.80,.60,-.60,.80);
        for(int i=0;i<5;i++){n+=noise(p)*a;p=r*p*2.03+vec2(13.7,7.3);a*=.5;}
        return n;
      }
      // At most one star per cell. Pixel-based radius remains stable at export resolutions.
      vec3 stars(vec2 uv,float cells,float seed,float speed){
        float aspect=resolution.x/resolution.y;
        vec2 p=uv*vec2(aspect,1.)*cells;
        p+=vec2(time*speed,-time*speed*.12);
        vec2 id=floor(p),f=fract(p),center=.16+.68*vec2(hash(id+seed),hash(id+seed+19.4));
        float chance=hash(id+seed+43.1),starOn=step(.977,chance);
        vec2 d=(f-center)*resolution.y/cells;
        float bright=hash(id+seed+86.7),radius=mix(.22,.66,pow(bright,4.));
        float core=1.-smoothstep(radius*.20,radius+.60,length(d));
        float halo=exp(-dot(d,d)/(radius*radius*5.+.10))*.08;
        float blink=.72+.28*sin(time*(.24+hash(id+seed+50.)*.40)+hash(id+seed+73.)*6.28318);
        vec3 tint=mix(vec3(.30,.46,.58),vec3(.68,.76,.76),bright);
        return (core+halo)*starOn*(.10+.52*bright)*blink*tint;
      }
      void main(){
        float glow=exp(-length((vUv-vec2(.47,.44))*vec2(1.3,1.))*3.);
        vec3 previous=mix(top,bottom,glow);
        if(style<.5){gl_FragColor=vec4(previous,1.);return;}
        vec2 uv=vUv;
        float aspect=resolution.x/resolution.y;
        vec2 p=vec2((uv.x-.5)*aspect,uv.y);
        float t=time*.003;
        // Broad blue-grey lower haze, almost black upper field: character remains the focus.
  vec3 upper=vec3(.003,.005,.011),mid=vec3(.011,.022,.033);
      // Deep upper space, a low horizon, and asymmetric pools of mist.
      float low=1.-smoothstep(.02,.56,uv.y);
      vec3 col=mix(upper,mid,1.-smoothstep(.22,.90,uv.y));
      col+=vec3(.085,.117,.122)*pow(low,1.65);
      vec2 warp=vec2(fbm(p*2.1+vec2(t,-t*.2)),fbm(p*2.1+vec2(19.,7.)-t));
      float cloud=fbm(p*4.1+warp*1.5+vec2(t*.30,0.));
      float detail=fbm(p*9.2+warp*2.0-vec2(t*.45,t*.12));
      float veil=smoothstep(.24,.79,cloud)*(.65+.65*detail);
      float leftMask=exp(-pow((p.x+.64)/.67,2.))*exp(-pow((uv.y-.57)/.32,2.));
      float rightMask=exp(-pow((p.x-.72)/.73,2.))*exp(-pow((uv.y-.20)/.26,2.));
      float middleMask=exp(-pow((p.x+.12)/.75,2.))*exp(-pow((uv.y-.43)/.27,2.));
      // Broad indigo clouds and softly shredded filaments, not evenly lit fog.
      float fold=uv.y-.54-.095*sin(p.x*3.1+warp.x*3.3);
      float filament=exp(-pow(fold/.072,2.))*smoothstep(.32,.66,cloud);
      col+=vec3(.018,.032,.072)*(veil*leftMask*.95+filament*.32)*strength;
      col+=vec3(.007,.016,.032)*veil*middleMask*strength;
      col+=vec3(.050,.125,.133)*rightMask*(.42+.95*veil)*strength;
      float lowMist=fbm(p*3.0+warp*.65+vec2(4.,8.));
      col+=vec3(.021,.038,.047)*low*lowMist*strength;
      col*=1.-.22*smoothstep(.52,.76,detail)*middleMask*strength;
      float field=smoothstep(.17,.38,uv.y)*(1.-smoothstep(.96,1.,uv.y));
      col+=(stars(uv,54.,3.4,.0014)+stars(uv,31.,19.2,.0020)*.45)*field*strength;
      float vignette=1.-smoothstep(.20,1.35,length(vec2((uv.x-.5)*1.05,(uv.y-.45)*.65)));
        col*=mix(.77,1.,vignette);
        // Sub-8-bit dither hides gradient bands. Stable in time to avoid grain flicker.
        col+=(hash(floor(uv*resolution))-.5)/2048.;
        gl_FragColor=vec4(max(col,vec3(0.)),1.);
      }`}),e=new Ut(new Rt(2,2),t);return e.name="ResonatorMenuBackground",e.frustumCulled=!1,e.renderOrder=-1e3,{mesh:e,uniforms:r,update(i){r.style.value>.5&&r.motion.value>.5&&(r.time.value+=i)},setSize(i,n){r.resolution.value.set(i,n)},get dynamic(){return r.style.value>.5&&r.motion.value>.5},dispose(){e.removeFromParent(),e.geometry.dispose(),t.dispose()}}}const Ze="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",rt=r=>Math.max(0,Math.min(1,r));function uo(){const t=new Uint8Array(131072);for(let i=0;i<32;i++)for(let n=0;n<32;n++)for(let a=0;a<32;a++){const s=[a/31,n/31,i/31],v=s[0]*.2126+s[1]*.7152+s[2]*.0722,c=rt((v-.28)/.55),d=1-rt(v/.32),y=[1.035,1.014,.965];let u=s.map((h,k)=>h*(1+(y[k]-1)*(1-c*.5)));u=u.map((h,k)=>h+[-.002,.001,.004][k]*d);const o=u[0]*.2126+u[1]*.7152+u[2]*.0722;u=u.map(h=>o+(h-o)*1.035);const w=(n*32*32+i*32+a)*4;for(let h=0;h<3;h++)t[w+h]=Math.round(rt(u[h])*255);t[w+3]=255}const e=new Nt(t,32*32,32,Ft,Bt);return e.colorSpace=Ne,e.minFilter=e.magFilter=Ye,e.wrapS=e.wrapT=vt,e.generateMipmaps=!1,e.needsUpdate=!0,e}function po(r,t){const e=new kt({uniforms:{tDiffuse:{value:null},tDepth:{value:null},lookLUT:{value:uo()},amount:{value:.7},exposure:{value:1.08},filmStrength:{value:.32}},vertexShader:Ze,fragmentShader:`
 uniform sampler2D tDiffuse,tDepth,lookLUT;uniform float amount,exposure,filmStrength;varying vec2 vUv;
 vec3 lookup(vec3 c){
  vec3 p=clamp(c,0.,1.)*31.;float b0=floor(p.b),b1=min(31.,b0+1.);
  vec2 a=vec2((b0*32.+p.r+.5)/1024.,(p.g+.5)/32.);
  vec2 b=vec2((b1*32.+p.r+.5)/1024.,(p.g+.5)/32.);
  return mix(texture2D(lookLUT,a).rgb,texture2D(lookLUT,b).rgb,fract(p.b));
 }
 vec3 filmic(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
 void main(){
  vec4 src=texture2D(tDiffuse,vUv);vec3 c=max(src.rgb,vec3(0.));
  float mask=1.-step(.99999,texture2D(tDepth,vUv).r);
  vec3 exposed=c*mix(1.,exposure,mask);
  vec3 mapped=mix(exposed,filmic(exposed),filmStrength*mask);
  // Hue-preserving shoulder prevents white hair from clipping.
  float peak=max(mapped.r,max(mapped.g,mapped.b));float knee=.82;
  if(peak>knee){float shoulder=knee+.18*(1.-exp(-(peak-knee)/.18));mapped*=shoulder/peak;}
  vec3 result=mix(mapped,lookup(mapped),amount*mask);
  gl_FragColor=vec4(result,src.a);
 }`}),i=e.render.bind(e);return e.render=(n,a,s,v,c)=>{e.uniforms.tDepth.value=t(),i(n,a,s,v,c)},e}function mo(){return new kt({uniforms:{tDiffuse:{value:null},resolution:{value:new we(1,1)},blend:{value:.72}},vertexShader:Ze,fragmentShader:`
 uniform sampler2D tDiffuse;uniform vec2 resolution;uniform float blend;varying vec2 vUv;
 float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
 void main(){
  vec4 src=texture2D(tDiffuse,vUv);vec3 nw=texture2D(tDiffuse,vUv+vec2(-1.,-1.)*resolution).rgb;
  vec3 ne=texture2D(tDiffuse,vUv+vec2(1.,-1.)*resolution).rgb;
  vec3 sw=texture2D(tDiffuse,vUv+vec2(-1.,1.)*resolution).rgb;
  vec3 se=texture2D(tDiffuse,vUv+vec2(1.,1.)*resolution).rgb;
  float m=luma(src.rgb),a=luma(nw),b=luma(ne),c=luma(sw),d=luma(se);
  float lo=min(m,min(min(a,b),min(c,d))),hi=max(m,max(max(a,b),max(c,d)));
  if(hi-lo<max(.0312,hi*.125)){gl_FragColor=src;return;}
  vec2 dir=vec2(-((a+b)-(c+d)),(a+c)-(b+d));
  float reduce=max((a+b+c+d)*.03125,.0078125);
  float inv=1./(min(abs(dir.x),abs(dir.y))+reduce);
  dir=clamp(dir*inv,vec2(-4.),vec2(4.))*resolution;
  vec3 first=.5*(texture2D(tDiffuse,vUv+dir*(1./3.-.5)).rgb+texture2D(tDiffuse,vUv+dir*(2./3.-.5)).rgb);
  vec3 second=first*.5+.25*(texture2D(tDiffuse,vUv+dir*-.5).rgb+texture2D(tDiffuse,vUv+dir*.5).rgb);
  float l=luma(second);gl_FragColor=vec4(mix(src.rgb,(l<lo||l>hi)?first:second,blend),src.a);
 }`})}function fo(r){const t={uniforms:{tDiffuse:{value:null},tDepth:{value:null},invProjection:{value:new Je},resolution:{value:new we},radius:{value:.018},strength:{value:.24},projectionScale:{value:new we},perspective:{value:0}},vertexShader:Ze,fragmentShader:`
 uniform sampler2D tDiffuse,tDepth;uniform mat4 invProjection;uniform vec2 resolution,projectionScale;uniform float radius,strength,perspective;varying vec2 vUv;
 vec3 positionAt(vec2 uv,float d){vec4 p=invProjection*vec4(uv*2.-1.,d*2.-1.,1.);return p.xyz/p.w;}
 void main(){vec4 src=texture2D(tDiffuse,vUv);float depth=texture2D(tDepth,vUv).r;
 if(depth>.99999){gl_FragColor=vec4(0.,0.,0.,1.);return;}
 vec3 p=positionAt(vUv,depth);vec3 dx=dFdx(p),dy=dFdy(p);vec3 n=normalize(cross(dx,dy));if(dot(n,-p)<0.)n=-n;
 vec2 footprint=radius*projectionScale;
 if(perspective>.5)footprint/=max(-p.z,.05);float total=0.,weight=0.;
 for(int i=0;i<16;i++){
 float a=float(i)*2.39996323;float ring=sqrt((float(i)+.5)/16.);
 vec2 uv=vUv+vec2(cos(a),sin(a))*footprint*ring;
 if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))continue;
 float d=texture2D(tDepth,uv).r;if(d>.99999)continue;
 vec3 delta=positionAt(uv,d)-p;float dist=length(delta);
 float w=1.-smoothstep(radius*.65,radius*1.6,dist);
 // Bias and short support suppress self-shadow and foreground silhouette halos.
 float obscurance=max(0.,dot(n,delta)/max(dist,.0001)-.0018/max(dist,.0001));
 total+=obscurance*w;weight+=1.;}
 float ao=clamp(total/max(weight,1.)*3.2,0.,.65);
 gl_FragColor=vec4(ao,ao,ao,1.);}`};class e extends oo{constructor(){super();ce(this,"uniforms");ce(this,"aoTarget");ce(this,"aoMaterial");ce(this,"quad");ce(this,"composite");this.uniforms=t.uniforms,this.aoTarget=new Qe(1,1,{type:gt,depthBuffer:!1}),this.aoMaterial=new Re(t),this.quad=new ao(this.aoMaterial),this.composite=new Re({uniforms:{tDiffuse:{value:null},tAO:{value:this.aoTarget.texture},tDepth:this.uniforms.tDepth,invProjection:this.uniforms.invProjection,strength:this.uniforms.strength,texel:{value:new we}},vertexShader:Ze,fragmentShader:`
    uniform sampler2D tDiffuse,tAO,tDepth;uniform vec2 texel;uniform mat4 invProjection;uniform float strength;varying vec2 vUv;
    float viewZ(vec2 uv){float d=texture2D(tDepth,uv).r;vec4 p=invProjection*vec4(uv*2.-1.,d*2.-1.,1.);return p.z/p.w;}
    void main(){vec4 src=texture2D(tDiffuse,vUv);float z=viewZ(vUv),sum=0.,weights=0.;
     for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){
      vec2 uv=vUv+vec2(float(x),float(y))*texel;
      float spatial=exp(-float(x*x+y*y)*.35);float edge=exp(-abs(viewZ(uv)-z)*180.);
      float w=spatial*edge;sum+=texture2D(tAO,uv).r*w;weights+=w;}
     float ao=sum/max(weights,.0001);gl_FragColor=vec4(src.rgb*(1.-ao*strength),src.a);}`})}setSize(a,s){this.aoTarget.setSize(Math.max(1,Math.ceil(a*.5)),Math.max(1,Math.ceil(s*.5))),this.composite.uniforms.texel.value.set(1/this.aoTarget.width,1/this.aoTarget.height)}setCamera(a){r=a}render(a,s,v){this.uniforms.perspective.value=r.isPerspectiveCamera?1:0,this.uniforms.tDepth.value=v.depthTexture,this.uniforms.invProjection.value.copy(r.projectionMatrixInverse),this.uniforms.projectionScale.value.set(r.projectionMatrix.elements[0]*.5,r.projectionMatrix.elements[5]*.5),this.quad.material=this.aoMaterial,a.setRenderTarget(this.aoTarget),this.quad.render(a),this.composite.uniforms.tDiffuse.value=v.texture,this.quad.material=this.composite,a.setRenderTarget(this.renderToScreen?null:s),this.quad.render(a)}dispose(){this.aoTarget.dispose(),this.aoMaterial.dispose(),this.composite.dispose(),this.quad.dispose()}}return new e}class ct{constructor(t,e){ce(this,"disposed",!1);this.root=t,this.clips=e}static async load(t,e){const i=new At;i.onProgress=(v,c,d)=>t==null?void 0:t(Math.round(c/d*100));const a=await new Et(i).loadAsync("/webgl-projects/wuwanpr/character.gltf"),s=new ct(a.scene,a.animations);if(e!=null&&e.aborted)throw s.dispose(),new Error("WuwaNPR initialization cancelled");return s}dispose(){if(this.disposed)return;this.disposed=!0;const t=new Set,e=new Set,i=new Set;this.root.traverse(n=>{const a=n;if(a.geometry&&t.add(a.geometry),!!a.material)for(const s of Array.isArray(a.material)?a.material:[a.material]){e.add(s);for(const v of Object.values(s))v instanceof bt&&i.add(v)}});for(const n of i)n.dispose();for(const n of t)n.dispose();for(const n of e)n.dispose();this.root.removeFromParent(),this.root.clear()}}async function ho(r,t,e){const i=new Le,n=async c=>{const d=await i.loadAsync("/webgl-projects/wuwanpr/textures/"+c);return d.flipY=!1,d.wrapS=d.wrapT=Ke,d.colorSpace=Ne,d},[a,s]=await Promise.all([n("T_FurHeight_M.png"),n("T_Normal_Flowmap_40002.png")]);a.minFilter=wt,a.generateMipmaps=!0,a.anisotropy=4,r.geometry.setAttribute("furLayer",r.geometry.attributes._fur_layer),r.geometry.setAttribute("furNormal",r.geometry.attributes._fur_normal||r.geometry.attributes.normal);const v=new Re({name:"Original_64_Layer_Fur",side:De,alphaToCoverage:e.samples>0,alphaHash:e.samples===0,uniforms:{uEarGroom:e.earGroom,uSurfaceGlow:e.surfaceGlow,uCoolTone:e.coolTone||{value:0},uHeight:{value:a},uFlow:{value:s},uLight:{value:t},uTime:e.time,uLength:e.length,uWind:e.wind,uRim:e.rim},vertexShader:`
 #include <common>
 #include <morphtarget_pars_vertex>
 #include <skinning_pars_vertex>
 attribute float furLayer;attribute vec3 furNormal;
 uniform float uTime,uLength,uWind;
 varying vec2 vUV;varying float vLayer,vEar,vEarDetail;varying vec3 vN,vV,vAuthorPos;
 void main(){
 #include <skinbase_vertex>
 #include <beginnormal_vertex>
 vec3 restFurNormal=normalize(vec3(furNormal.x,furNormal.z,-furNormal.y));objectNormal=restFurNormal;
 #include <skinnormal_vertex>
 #include <defaultnormal_vertex>
 #include <begin_vertex>
 // Modest 2 mm shell reduction; cards are corrected independently.
 float ear=smoothstep(1.45,1.49,position.y);float clump=sin(uv.x*27.+uv.y*9.)*sin(uv.y*31.);
 transformed+=restFurNormal*ear*clump*(.0012+furLayer*.0028);
 // Groom only ear-root shells outward/upward; roots remain anchored.
 float tip=furLayer*furLayer*ear;transformed.x+=sign(position.x)*tip*.0045;transformed.y+=-tip*.0045;
 float detailEar=smoothstep(1.485,1.495,position.y);
 vec3 groom=vec3(sign(position.x)*mix(.32,mix(.18,.38,smoothstep(1.50,1.56,position.y)),detailEar),-.94,.10);groom-=restFurNormal*dot(groom,restFurNormal);transformed+=groom*ear*furLayer*.006;
 transformed-=restFurNormal*furLayer*.002;
 transformed+=restFurNormal*furLayer*.006*(uLength-1.);
 #include <skinning_vertex>
 transformed.x+=sin(uTime*1.7+position.y*13.)*.0013*furLayer*furLayer*uWind;
 #include <project_vertex>
 vAuthorPos=position;vUV=uv;vLayer=furLayer;vEar=ear;vEarDetail=detailEar;vN=normalize(transformedNormal);vV=-mvPosition.xyz;
 }`,fragmentShader:`
 uniform sampler2D uHeight,uFlow;uniform vec3 uLight;uniform float uEarGroom,uSurfaceGlow,uRim,uCoolTone;
 varying vec2 vUV;varying float vLayer,vEar,vEarDetail;varying vec3 vN,vV,vAuthorPos;
 void main(){
 if(vEar>.5&&vLayer>.55)discard;
 vec2 flow=(texture2D(uFlow,vUV*7.98).rg-.5)*2.;
 vec2 uv=(vUV+flow*.0214*pow(vLayer,2.))*76.17;uv.x*=mix(1.,1.10,vEarDetail);uv.y*=mix(mix(1.,.35,vEar),.30,vEarDetail);
 float cluster=texture2D(uHeight,vUV*12.+flow*.07).r;float h=texture2D(uHeight,uv,vEar*.55).r*mix(.92,1.,cluster);
 h*=mix(1.,mix(.58,1.,smoothstep(.25,.78,cluster)),vEar*smoothstep(.15,.85,vLayer));
 float threshold=max(pow(vLayer,mix(1.65,1.12,vEar)),.075);
 float aa=clamp(fwidth(h)*.95,.025,.16);float coverage=smoothstep(threshold-aa,threshold+aa,h);coverage=max(coverage,vEar*(1.-smoothstep(.015,.065,vLayer)));if(coverage<.01)discard;
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;
 vec3 L=normalize(mat3(viewMatrix)*uLight);vec3 V=normalize(vV);
 float lit=smoothstep(-.35,.80,dot(N,L));
 vec3 color=mix(mix(vec3(.62,.59,.54),vec3(.54,.62,.74),uCoolTone),mix(vec3(.94,.91,.84),vec3(.92,.97,1.),uCoolTone),lit)*mix(.91,1.,pow(vLayer,.65));
 color*=mix(mix(.95,.92,vEar),1.,cluster);
 color*=1.-vEarDetail*(1.-cluster)*.02;
 color*=mix(1.,mix(.91,1.,smoothstep(.06,.42,vLayer)),vEarDetail);
 // Broad bind-space lanes follow the downward/outward groom; unaffected by camera or UV seams.
 float lowerTuft=smoothstep(1.493,1.508,vAuthorPos.y)*(1.-smoothstep(1.568,1.582,vAuthorPos.y));
 float lane=(abs(vAuthorPos.x)-.24*(1.552-vAuthorPos.y))/.0085+vAuthorPos.z*24.;
 float valley=pow(.5+.5*cos(lane*6.283185),3.);
 float rootDepth=(1.-smoothstep(.06,.40,vLayer));
 color*=1.-uEarGroom*lowerTuft*(.12*valley+.075*rootDepth);
 color=mix(color,color*vec3(.95,.975,1.035),uEarGroom*lowerTuft*(.25+.35*valley));
 color+=vec3(.68,.66,.62)*pow(max(dot(-L,V),0.),3.)*.025*pow(vLayer,1.5);
 color+=vec3(.72,.71,.68)*pow(1.-abs(dot(N,V)),3.)*.028*uRim;
 // Coverage enters the MSAA render target; no stochastic temporal noise.
 color*=1.+uSurfaceGlow*mix(.22,.035,vEar)*lit;gl_FragColor=vec4(color,coverage);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});return r.material=v,r.frustumCulled=!1,v}const vo={left:.348,right:.447,top:.414,bottom:.443,feather:.003,cleanTop:.408,cleanBottom:.449,safeRight:.43},ke=r=>r.toFixed(6),fe=vo,go=`
#ifdef USE_MAP
// 仅覆盖颈部坏色块：不模糊整张皮肤贴图，不影响胸口纹样与服装。
float neckPatch = smoothstep(${ke(fe.left)}, ${ke(fe.left+fe.feather)}, vMapUv.x)
    * (1.0 - smoothstep(${ke(fe.right-fe.feather)}, ${ke(fe.right)}, vMapUv.x))
    * smoothstep(${ke(fe.top)}, ${ke(fe.top+fe.feather)}, vMapUv.y)
    * (1.0 - smoothstep(${ke(fe.bottom-fe.feather)}, ${ke(fe.bottom)}, vMapUv.y))
    * smoothstep(1.28, 1.32, vAuthorPos.y);
if (neckPatch > 0.0) {
    // 右侧扫描线夹在 UV 岛内，避免采到相邻蓝色衣料。
    float neckU = min(vMapUv.x, ${ke(fe.safeRight)});
    vec3 cleanAbove = texture2D(map, vec2(neckU, ${ke(fe.cleanTop)})).rgb;
    vec3 cleanBelow = texture2D(map, vec2(neckU, ${ke(fe.cleanBottom)})).rgb;
    float neckGradient = clamp((vMapUv.y - ${ke(fe.cleanTop)})
        / ${ke(fe.cleanBottom-fe.cleanTop)}, 0.0, 1.0);
    vec3 cleanAlbedo = mix(cleanAbove, cleanBelow, neckGradient);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuse * cleanAlbedo, neckPatch);
}
#endif
`;async function bo(r,t,e){const i=new Le,n=new Map;async function a(c,d=!1){const y=`${c}:${d?"srgb":"data"}`;return n.has(y)||n.set(y,i.loadAsync("/webgl-projects/wuwanpr/textures/"+c).then(u=>(u.flipY=!1,u.colorSpace=d?$e:Ne,u.wrapS=u.wrapT=Ke,u.anisotropy=4,u))),n.get(y)}const s=[],v=[];return r.traverse(c=>{c.isMesh&&v.push(c)}),await Promise.all(v.map(async c=>{const d=c.material.name.replace("MI_R2T1XinMd10011","");if(d==="FurShell"){s.push(await ho(c,t,e));return}const y=d==="FurCards",u=["Hair","Bangs"].includes(d),o=d==="Face",w=d==="Eye",h=d==="Tail"||y,k="T_R2T1XinMd10011"+(y?"Tail":d),p=d==="Cloth",m=d==="Cloth"?await i.loadAsync("/webgl-projects/wuwanpr/derived/Cloth_D_repaired_v75.png"):u?await i.loadAsync("/webgl-projects/wuwanpr/derived/"+d+"_padding_v58.png"):await a(k+"_D.webp",!0);(u||d==="Cloth")&&(m.flipY=!1,m.colorSpace=$e,m.anisotropy=4,m.wrapS=m.wrapT=Ke);let b=null;["Up","Down","Cloth","Tail"].includes(d)&&(b=await new Le().loadAsync("/webgl-projects/wuwanpr/derived/"+d+"_normal.png"),b.flipY=!1);const f=new Lt({name:c.material.name,map:m,normalMap:b,normalScale:new we(d==="Cloth"?.28:.38,d==="Cloth"?.28:.38),roughness:.7,metalness:0,side:De}),P=["Up","Down","Cloth","Hair","Bangs"].includes(d)?await a(k+"_FTM.png"):null,C=p?await i.loadAsync("/webgl-projects/wuwanpr/derived/Cloth_ear_white.png"):null;C&&(C.flipY=!1,C.colorSpace=$e,C.anisotropy=4);const D=u?await a(k+"_HM.png"):null,x=u?await a(k+"_HN.png"):null,M=u?await a("T_R2T1XinMd10011Bangs_HR.png",!0):null;M&&(M.wrapS=M.wrapT=vt,M.generateMipmaps=!1,M.minFilter=Ye);const E=o?await a("T_FemaleMFace_SDF.png"):null,q=["Up","Down","Cloth","Tail"].includes(d)?await a(k+"_N.png"):null,j=h?await a("T_R2T1XinMd10011_M.png"):null;u&&(f.alphaTest=.04,f.alphaToCoverage=e.samples>0,c.customDepthMaterial=new jt({depthPacking:qt,map:m,alphaTest:.04,side:De})),c.castShadow=u,c.receiveShadow=o||d==="Up";const O=o?await i.loadAsync("/webgl-projects/wuwanpr/derived/brow_ink_v82.png"):null;O&&(O.flipY=!1,O.colorSpace=Ne),u&&(f.transparent=!0,f.depthWrite=!1,f.alphaToCoverage=!1,f.forceSinglePass=!0,c.renderOrder=2);const Z={uHairPolish:e.hairPolish,uEarPanelRefine:e.earPanelRefine,uBrowViewWeight:e.browViewWeight,uBrowContour:e.browContour,uContourInvProjection:e.contourInvProjection,uEyeContour:e.eyeContour,uContourDepth:e.eyeContourDepth,uClothNormalSoft:e.clothNormalSoft,uHairRefine:{value:1},uClothDepth:e.clothDepth,uMetalDetail:e.metalDetail,uEyeThrough:e.eyeThrough,uBrowProjection:e.browProjection,uBrowResolution:e.browResolution,uBangsTranslucency:e.bangsTranslucency,uBrowMask:{value:O},uSurfaceGlow:e.surfaceGlow,uSkinNormalDetail:e.skinNormalDetail||{value:.2},uSkinGlow:e.skinGlow||{value:0},uCoolTone:e.coolTone||{value:0},uGemGlow:e.gemGlow||{value:.4},uEarBase:{value:C},uFabricSheen:e.fabricSheen||{value:.65},uMetalEnv:e.metalEnv||{value:1},uFill:e.fill||{value:.11},uSkinWarmth:e.skinWarmth||{value:.8},uHairShadow:e.hairShadow||{value:.14},uLight:{value:t},uGrade:e.grade,uRim:e.rim,uFaceForward:e.faceForward,uFaceRight:e.faceRight,uBaseOnly:{value:0},uFTM:{value:P},uHM:{value:D},uHN:{value:x},uRamp:{value:M},uSDF:{value:E},uNData:{value:q},uTailMask:{value:j}};if(h&&(f.alphaTest=.15),y&&(f.alphaTest=.02,f.alphaToCoverage=e.samples>0,f.alphaHash=!f.alphaToCoverage),c.frustumCulled=!1,f.onBeforeCompile=S=>{Object.assign(S.uniforms,Z),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAuthorPos;varying vec2 vAuxUv;
varying float vHeadFur;varying float vEarMask;
attribute vec2 uv2;`),p&&(S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float earPanelMask;varying float vEarPanel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEarPanel=earPanelMask;`)),S.vertexShader=S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAuthorPos=position;vAuxUv=uv2;vHeadFur=smoothstep(1.45,1.49,position.y);vEarMask=smoothstep(1.515,1.555,position.y);`),u&&(S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 hairSmoothNormal;attribute vec3 hairSoftNormal;uniform float uHairPolish;uniform float uClothNormalSoft;uniform float uHairRefine;uniform float uClothDepth;uniform float uMetalDetail;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
if(uHairRefine>0.)objectNormal=normalize(mix(objectNormal,normalize(mix(hairSoftNormal,hairSmoothNormal,uHairPolish)),uHairRefine));`)),d==="Up"&&(S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 skinSoftNormal;uniform float uSkinNormalDetail;`),S.vertexShader=S.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=normalize(mix(skinSoftNormal,objectNormal,uSkinNormalDetail));`)),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 vAuthorPos;varying vec2 vAuxUv;varying float vHeadFur;varying float vEarMask;
 ${p?"varying float vEarPanel;uniform float uEarPanelRefine;":""}
 uniform float uHairPolish;uniform vec3 uLight,uFaceForward,uFaceRight;uniform float uClothNormalSoft;uniform float uHairRefine;uniform float uClothDepth;uniform float uMetalDetail;uniform float uEyeContour;uniform float uEyeThrough;uniform float uBangsTranslucency,uSurfaceGlow,uSkinGlow,uCoolTone,uGemGlow,uBaseOnly,uGrade,uRim,uHairShadow,uSkinWarmth,uFill,uMetalEnv,uFabricSheen,uSkinNormalDetail;
 uniform mat4 uContourInvProjection;uniform float uBrowViewWeight,uBrowContour;uniform sampler2D uContourDepth;uniform vec2 uBrowResolution;uniform sampler2D uBrowProjection;
 uniform sampler2D uBrowMask,uEarBase,uFTM,uHM,uHN,uRamp,uSDF,uNData,uTailMask;
 float whiteEarSurface(vec3 c){float lo=min(c.r,min(c.g,c.b)),hi=max(c.r,max(c.g,c.b));return (1.-smoothstep(.035,.16,hi-lo))*smoothstep(.26,.55,lo);}
 `),["Face","Up","Down"].includes(d)&&(S.fragmentShader=S.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>`)),S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 ${d==="Up"?go:""}
 ${p?"float missingEar=(1.-smoothstep(.02,.12,diffuseColor.a))*vEarMask*smoothstep(.035,.12,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(uEarBase,vMapUv).rgb,missingEar);":""}
 
 float occlusion=clamp((diffuseColor.a-.02)/.23,0.,1.);
 float emitMask=clamp((diffuseColor.a-.5)*2.,0.,1.);
 diffuseColor.a=${u?"smoothstep(.04,.10,diffuseColor.a)":d==="Down"?"texture2D(uFTM,vMapUv).r":"1."};
 ${h?"diffuseColor.a=smoothstep(.07,.22,texture2D(uTailMask,vAuxUv).a);":""}
 ${y?`// Approximate the source Blender card-facing opacity curve.
 float cardMask=clamp((texture2D(uTailMask,vAuxUv).a-.01818)/.98182,0.,1.);
 float cardFacing=1.-abs(dot(normalize(vNormal),normalize(vViewPosition)));
 float cardFade=pow(smoothstep(.33,1.,cardFacing),1.68);
 cardFade=mix(cardFade,.015+.22*smoothstep(.12,.95,cardFacing),vHeadFur);diffuseColor.a=cardMask*cardFade;
 diffuseColor.rgb=mix(mix(vec3(.78,.81,.85),vec3(.64,.68,.74),cardMask),mix(vec3(.91,.88,.82),vec3(.80,.77,.71),cardMask),vHeadFur);`:""}
 `),["Up","Down"].includes(d)&&(S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 float skinNormalMask=smoothstep(.012,.065,diffuseColor.r-diffuseColor.b)*smoothstep(.30,.50,min(diffuseColor.g,diffuseColor.b))*(1.-smoothstep(.10,.22,abs(diffuseColor.g-diffuseColor.b)))*smoothstep(.97,1.,diffuseColor.a);
 normal=normalize(mix(nonPerturbedNormal,normal,mix(1.,uSkinNormalDetail,skinNormalMask)));
 `)),p&&(S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,max(vEarMask*whiteEarSurface(diffuseColor.rgb),vEarPanel*uEarPanelRefine)));`)),["Up","Down","Cloth"].includes(d)&&(S.fragmentShader=S.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 // Avoid carving baked dark-fabric folds into overly sharp lighting breaks.
 float clothNormalNeutral=1.-smoothstep(.025,.12,abs(diffuseColor.r-diffuseColor.b));
 float clothNormalValue=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
 float clothNormalGate=clothNormalNeutral*(1.-smoothstep(.12,.42,clothNormalValue));
 float clothNormalSkin=smoothstep(.012,.065,diffuseColor.r-diffuseColor.b)*smoothstep(.30,.50,min(diffuseColor.g,diffuseColor.b));
 clothNormalGate*=1.-clothNormalSkin;
 normal=normalize(mix(nonPerturbedNormal,normal,1.-clothNormalGate*uClothNormalSoft*.90));
 `)),u&&(S.fragmentShader=S.fragmentShader.replace("#include <alphatest_fragment>","if(diffuseColor.a<.005)discard;")),y&&(S.fragmentShader=S.fragmentShader.replace("#include <alphatest_fragment>","if(vHeadFur>.5||diffuseColor.a < .01) discard;")),S.fragmentShader=S.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 L=normalize(mat3(viewMatrix)*uLight);vec3 V=normalize(vViewPosition);vec3 N=normalize(normal);vec3 H=normalize(L+V);
 float nl=dot(N,L);float lit=smoothstep(${u?"-.12,.14":"-.16,.20"},nl);
 ${o?`float side=dot(uLight,uFaceRight);float front=dot(uLight,uFaceForward);vec2 faceUV=vMapUv;if(side<0.)faceUV.x=1.-faceUV.x;
 vec4 sd=texture2D(uSDF,faceUV);float sdfValue=(sd.r+sd.b+sd.a)/3.;
 float threshold=.5-.5*front/max(length(vec2(side,front)),.0001);
 lit=smoothstep(threshold-.075,threshold+.075,sdfValue);`:""}
 ${w?"lit=1.;":""}
 ${u?"lit=mix(lit,smoothstep(-.35,.90,nl),.85);lit=mix(lit,smoothstep(-.48,1.,nl),uHairPolish*.45);":""}
 lit=min(lit,mix(.68,1.,occlusion));
 vec3 shade=${o?"vec3(.83,.69,.61)":u?"vec3(.49,.49,.51)":"vec3(.57,.59,.69)"};
 ${u?"float hairPale=smoothstep(.15,.5,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));shade=mix(shade,mix(vec3(.50,.64,.83),vec3(.62,.69,.79),uHairRefine),hairPale);lit=mix(lit,.88,hairPale*.025);":""}
 vec3 lightTint=${o?"vec3(.98,.94,.86)":u?"vec3(1.015,1.015,1.01)":"vec3(1.01,1.,.98)"};
 ${p?"float panelWeight=vEarPanel*uEarPanelRefine;lit=mix(lit,smoothstep(-.45,.85,nl),panelWeight*.65);":""}
 float earWeight=${p?"max(vEarMask*whiteEarSurface(diffuseColor.rgb),panelWeight)":y?"vHeadFur":"0."};
 shade=mix(shade,vec3(.74,.72,.69),earWeight);lightTint=mix(lightTint,vec3(1.03,1.01,.96),earWeight);
 vec3 col=diffuseColor.rgb*mix(shade,lightTint,lit);
 // Art-directed sky fill, independent from the scene's background/exposure.
 vec3 worldN=normalize(inverseTransformDirection(N,viewMatrix));
 float sky=.5+.5*worldN.y;
 col+=diffuseColor.rgb*mix(vec3(.58,.57,.55),vec3(.74,.84,1.),sky)*uFill*(1.-lit*.7);
 ${["Up","Down","Cloth"].includes(d)?`
 float neutral=1.-smoothstep(.025,.12,abs(diffuseColor.r-diffuseColor.b));
 float darkCloth=neutral*(1.-smoothstep(.12,.35,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))));
 // A cooler dark textile base retains the painted folds and embroidery.
 col*=mix(vec3(1.),vec3(1.06,1.,1.02),darkCloth);
 float clothValue=dot(col,vec3(.2126,.7152,.0722));
 col=mix(col,clothValue*vec3(.98,.99,1.04),darkCloth*.30);
 `:""}
 ${q?`vec4 packedN=texture2D(uNData,vMapUv);float rough=clamp(packedN.a,.18,.95);
 // FTM.g is a shading response; N.b is packed metallic but nearly zero in this asset.
 float coating=0.;
 float gold=smoothstep(.035,.16,diffuseColor.g-diffuseColor.b)*smoothstep(.10,.32,diffuseColor.r)*(1.-smoothstep(.22,.50,diffuseColor.r-diffuseColor.g));
 // Normalize gold chroma so painted dark areas remain metallic.
 float goldSum=max(.015,diffuseColor.r+diffuseColor.g+diffuseColor.b);
 float chromaGold=smoothstep(.10,.17,(diffuseColor.g-diffuseColor.b)/goldSum)*(1.-smoothstep(.15,.30,(diffuseColor.r-diffuseColor.g)/goldSum))*smoothstep(.004,.025,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
 gold=mix(gold,chromaGold,uMetalDetail);
 float metal=max(packedN.b,gold);
 rough=mix(rough,min(rough,.23),gold);
 float spec=pow(max(dot(N,H),0.),mix(160.,12.,rough))*(.006+.070*coating+.44*metal)*smoothstep(0.,.3,nl);
 vec3 oldDirect=mix(vec3(.98,.97,.92),diffuseColor.rgb,metal*.55)*spec;
 // GGX with a restrained artistic gain; direct light is already radiance-scaled.
 float metalNV=max(dot(N,V),.04),metalNL=max(nl,0.),metalNH=max(dot(N,H),0.);
 float perceptualRough=max(.24,rough),aGGX=perceptualRough*perceptualRough,a2GGX=aGGX*aGGX;
 vec3 normalDx=dFdx(N),normalDy=dFdy(N);
 float specVariance=dot(normalDx,normalDx)+dot(normalDy,normalDy);
 a2GGX=max(a2GGX,min(.08,specVariance*.20));
 float denomGGX=metalNH*metalNH*(a2GGX-1.)+1.;
 float distribution=a2GGX/(3.141593*denomGGX*denomGGX);
 float gv=metalNL*sqrt(metalNV*metalNV*(1.-a2GGX)+a2GGX);
 float gl=metalNV*sqrt(metalNL*metalNL*(1.-a2GGX)+a2GGX);
 float visibility=.5/max(gv+gl,.0001);
 vec3 metalF0=mix(diffuseColor.rgb,vec3(.96,.79,.44),gold*.60);
 vec3 directF=metalF0+(1.-metalF0)*pow(1.-max(dot(V,H),0.),5.);
 vec3 refinedDirect=directF*min(1.8,distribution*visibility*metalNL*.32)*metal;
 col+=mix(oldDirect,oldDirect*(1.-metal)+refinedDirect,uMetalDetail)*(1.-earWeight);
 // Broad fabric response is confined to dark neutral cloth, excluding gold and skin.
 float fabric=${["Up","Down","Cloth"].includes(d)?"darkCloth":"0."}*(1.-metal);
 float fabricSpec=(pow(max(dot(N,H),0.),8.)*.035+pow(max(dot(N,H),0.),34.)*.020)*smoothstep(-.05,.35,nl);
 col+=mix(vec3(.90,.86,.82),diffuseColor.rgb,.35)*fabricSpec*fabric;
 ${["Up","Down","Cloth"].includes(d)?`// UV-aligned elliptical half-vector lobe, no extra texture or pass.
 vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
 vec2 dtdx=dFdx(vMapUv),dtdy=dFdy(vMapUv);
 vec3 tangentCandidate=dpdx*dtdy.y-dpdy*dtdx.y;
 vec3 silkT=tangentCandidate-N*dot(N,tangentCandidate);
 float silkValid=step(1.e-18,dot(silkT,silkT));
 silkT*=inversesqrt(max(dot(silkT,silkT),1.e-18));
 vec3 silkB=cross(N,silkT);
 float hT=dot(H,silkT),hB=dot(H,silkB),hN=max(dot(H,N),.05);
 float silkLobe=exp(-min(60.,(hT*hT/.0256+hB*hB/.2304)/(hN*hN)));
 float redFabric=smoothstep(.05,.22,diffuseColor.r-diffuseColor.g)*(1.-smoothstep(.04,.16,diffuseColor.g-diffuseColor.b))*(1.-smoothstep(.22,.40,min(diffuseColor.g,diffuseColor.b)));
 float silkFabric=max(fabric,redFabric*(1.-metal)*.50);
 vec3 silkColor=mix(vec3(.72,.80,.94),vec3(1.,.67,.59),redFabric);
 float silkEdge=pow(1.-max(dot(N,V),0.),3.)*smoothstep(-.2,.5,nl);
 col+=silkColor*(silkLobe*.14+silkEdge*.032)*silkFabric*uFabricSheen*silkValid;
 `:""}
 // Analytic environment reflection for isolated character preview (not SSR/GI).
 vec3 reflected=normalize(inverseTransformDirection(reflect(-V,N),viewMatrix));
 float skyReflection=smoothstep(-.25,.75,reflected.y);
 vec3 environment=mix(vec3(.12,.10,.08),vec3(.43,.56,.72),skyReflection);
 float panel=exp(-pow((reflected.y-.22)/(.09+rough*.18),2.));
 environment+=vec3(.68,.59,.44)*panel*.65;
 vec3 metalReflectance=mix(diffuseColor.rgb,vec3(.96,.79,.44),gold*.6);vec3 fresnel=mix(vec3(.04),metalReflectance,metal);
 fresnel+=(1.-fresnel)*pow(1.-max(dot(N,V),0.),5.);
 col*=1.-metal*.35*(1.-earWeight);
 environment+=vec3(.75,.86,1.)*exp(-pow((reflected.x+.35)/(.065+rough*.20),2.))*.35;
 vec3 oldEnvironment=environment*fresnel*(metal*.85+coating*.012)*(1.-rough*.45);
 // Broad sky, dark lower hemisphere, and bounded rectangular studio reflections.
 // Positions are expressed as world reflection directions, never screen coordinates.
 vec3 envRefined=mix(vec3(.045,.035,.028),vec3(.32,.40,.52),smoothstep(-.35,.80,reflected.y));
 float boxU=exp(-pow((reflected.x+.18)/(.16+rough*.16),4.));
 float boxV=exp(-pow((reflected.y-.18)/(.24+rough*.20),4.));
 float keyBox=boxU*boxV*smoothstep(-.15,.35,reflected.z);
 float coolBox=exp(-pow((reflected.x-.58)/(.07+rough*.15),2.))*exp(-pow((reflected.y-.12)/(.36+rough*.18),4.))*smoothstep(-.2,.2,reflected.z);
 envRefined+=vec3(1.36,1.25,1.08)*keyBox+vec3(.50,.65,.88)*coolBox*.48;
 vec3 refinedEnvironment=envRefined*fresnel*(metal*.95+coating*.012)*(1.-rough*.40);
 col+=mix(oldEnvironment,refinedEnvironment,uMetalDetail*metal)*uMetalEnv*(1.-earWeight);`:""}
 ${u?`vec3 hm=texture2D(uHM,vMapUv).rgb;vec2 hn=texture2D(uHN,vMapUv).rg;
 float shift=dot(V-L,vec3(0.,1.,0.))*.09+(hn.g-.5)*.08;
 float band=1.-smoothstep(mix(.105,.085,uHairRefine),mix(.28,.235,uHairRefine),abs(hm.r-.53+shift));
 vec3 rampColor=texture2D(uRamp,vec2(clamp(hm.r+shift,0.,1.),.125)).rgb;
 col+=rampColor*band*hm.g*mix(.18,.12,uHairPolish)*mix(.5,1.,lit);
 // Warm-white balance is confined to pale hair, preserving its black tips.
 float pale=smoothstep(.18,.58,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));
 float paintedHairValue=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));col*=mix(vec3(1.),mix(mix(vec3(.62,.76,.96),vec3(.75,.83,.96),uHairRefine),vec3(1.),smoothstep(.30,.80,paintedHairValue)),pale);col=mix(col,sqrt(max(col,vec3(0.))),pale*.035);`:""}
 float rim=pow(1.-max(dot(N,V),0.),4.0)*smoothstep(-.3,.6,nl);
 float backRim=pow(1.-abs(dot(N,V)),3.)*smoothstep(-.65,.25,dot(N,normalize(mat3(viewMatrix)*vec3(.7,.35,-.6))));
 col+=vec3(.52,.63,.82)*backRim*${o?".045":u?".055":".09"}*uRim;
 col+=vec3(1.,.80,.65)*rim*${o?".025":".035"}*uRim;
 col=mix(col,col*vec3(1.018,1.009,1.0),uGrade);
 col=mix(col,diffuseColor.rgb,emitMask*.3);
 ${["Up","Down","Cloth"].includes(d)?`
 // Large-area material grading after the source alpha's painted-color blend.
 // Classify in linear source albedo, preserving jewelry, skin and ear fur.
 float clothSkin=smoothstep(.012,.065,diffuseColor.r-diffuseColor.b)*smoothstep(.30,.50,min(diffuseColor.g,diffuseColor.b))*(1.-smoothstep(.10,.22,abs(diffuseColor.g-diffuseColor.b)));
 float clothNeutral=1.-smoothstep(.06,.20,abs(diffuseColor.r-diffuseColor.b));
 float sourceValue=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
 float clothGate=(1.-clothSkin)*(1.-metal)*(1.-earWeight);
 float deepCloth=clothNeutral*(1.-smoothstep(.30,.72,sourceValue))*clothGate;
 col*=mix(vec3(1.),vec3(.28,.27,.30),deepCloth*uClothDepth);
 col*=1.-deepCloth*uClothDepth*.16*(1.-lit);
 col*=mix(vec3(1.),vec3(1.035,.72,.70),redFabric*clothGate*uClothDepth*.65);
 float blueLining=smoothstep(.012,.080,diffuseColor.b-diffuseColor.r)*smoothstep(.12,.38,sourceValue);
 float lightLining=max(clothNeutral*smoothstep(.28,.60,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b))),blueLining)*clothGate*${d==="Cloth"?"1.":"0."};
 col*=mix(vec3(1.),vec3(.48,.90,1.32),lightLining*uClothDepth*.65);
 `:""}
 
 ${o||d==="Up"?`
 #ifdef USE_SHADOWMAP
 col*=mix(1.-uHairShadow*${d==="Up"?"mix(1.,.30,1.-smoothstep(-.025,.04,vAuthorPos.z))":"1."},1.,getShadowMask());
 #endif
`:""}
 ${["Face","Up","Down"].includes(d)?`float skinMask=smoothstep(.025,.12,diffuseColor.r-diffuseColor.b)*smoothstep(.28,.48,min(diffuseColor.g,diffuseColor.b))*(1.-smoothstep(.12,.24,abs(diffuseColor.g-diffuseColor.b)));col*=mix(vec3(1.),vec3(1.055,1.045,.84),skinMask*uSkinWarmth);
 // Soft skin volume with warm shadow color and restrained dual specular lobes.
 float skinShadow=1.;
 #ifdef USE_SHADOWMAP
 skinShadow=getShadowMask();
 #endif
 float skinCoverage=smoothstep(.012,.065,diffuseColor.r-diffuseColor.b)*smoothstep(.30,.50,min(diffuseColor.g,diffuseColor.b))*(1.-smoothstep(.10,.22,abs(diffuseColor.g-diffuseColor.b)))*smoothstep(.97,1.,diffuseColor.a);
 float bodyLit=smoothstep(-.40,.90,nl);
 float skinLit=${o?"lit":"bodyLit"};
 float legBand=${["Up","Down"].includes(d)?"1.-smoothstep(.80,.95,vAuthorPos.y)":"0."};
 vec3 skinShade=mix(mix(vec3(.72,.53,.48),vec3(.80,.61,.55),uSkinWarmth),vec3(.90,.80,.76),legBand);
 vec3 skinLight=mix(vec3(1.02,.97,.92),vec3(1.24,1.22,1.20),legBand);
 vec3 skinAlbedo=mix(diffuseColor.rgb,vec3(.97,.92,.90),legBand*.40);vec3 skinColor=skinAlbedo*mix(skinShade,skinLight,skinLit);
 skinColor+=diffuseColor.rgb*vec3(.70,.77,.86)*uFill*.42;
 // Warm wrap in shadow is an artistic scattering approximation.
 float softWrap=(1.-skinLit)*smoothstep(-.75,.25,nl);
 skinColor+=diffuseColor.rgb*vec3(1.,.35,.20)*softWrap*.055;
 float skinShadowStrength=uHairShadow*.50*${d==="Up"?"mix(1.,.30,1.-smoothstep(-.025,.04,vAuthorPos.z))":"1."};
 skinColor*=mix(1.-skinShadowStrength,1.,skinShadow);
 float nv=max(dot(N,V),0.);
 float skinFresnel=.035+.10*pow(1.-nv,5.);
 float nh=max(dot(N,H),0.);
 float skinSpec=(pow(nh,12.)*.09+pow(nh,70.)*.24)*smoothstep(-.05,.35,nl)*mix(1.,skinShadow,clamp(uHairShadow*5.,0.,1.));
 skinColor+=vec3(1.,.96,.91)*skinSpec*(.65+skinFresnel*3.)*uSkinGlow;
 col=mix(col,skinColor,skinCoverage*${o?".45":"1."});
 `:""}
 ${o?`
 float lidZone=max(1.-smoothstep(.65,1.,length((vMapUv-vec2(.30,.31))/vec2(.15,.075))),1.-smoothstep(.65,1.,length((vMapUv-vec2(.70,.31))/vec2(.15,.075))));
 lidZone=max(lidZone,smoothstep(.71,.74,vMapUv.y)*(1.-smoothstep(.84,.87,vMapUv.y))*smoothstep(.12,.2,vMapUv.x)*(1.-smoothstep(.8,.88,vMapUv.x)));
 float lidRed=smoothstep(.08,.20,diffuseColor.r-diffuseColor.g)*(1.-smoothstep(.30,.65,diffuseColor.g));
 col=mix(col,col*vec3(1.10,1.75,1.30)+vec3(.045,.045,.016),lidZone*lidRed*.65);
 float nativeBrow=clamp(texture2D(uBrowMask,vMapUv).r*2.,0.,1.);col=mix(col,vec3(.16,.025,.05),pow(nativeBrow,.70)*.95);
 `:""}
 ${w?`
// The source eye atlas already contains the pupil, iris gradient and glints.
// Preserve this artwork instead of remapping its warm colors through luminance.
col=diffuseColor.rgb*vec3(1.025,1.018,1.);float redLid=smoothstep(.06,.22,diffuseColor.r-diffuseColor.g)*(1.-smoothstep(.18,.42,diffuseColor.g));col=mix(col,col*vec3(1.12,1.34,1.32),redLid*.55);float warmIris=smoothstep(.10,.28,col.r-col.g)*(1.-smoothstep(.65,.9,col.g));col=mix(col,vec3(col.r,max(col.g,col.r*.62),col.b),warmIris*.65);
`:""}
${d==="Down"?"float jewel=1.-smoothstep(.70,1.,length((vMapUv-vec2(.364,.702))/vec2(.034,.058)));col+=diffuseColor.rgb*jewel*uGemGlow;":""}
float paleSurface=smoothstep(.18,.60,min(col.r,min(col.g,col.b)));col*=mix(vec3(1.),vec3(.965,1.01,1.065),uCoolTone*paleSurface);// Lit white hair and ornament highlights contribute to the shared HDR bloom.
 ${u?"float whiteHair=smoothstep(.30,.65,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));col+=diffuseColor.rgb*whiteHair*smoothstep(.0,.65,nl)*uSurfaceGlow*.22;":""}
 ${!u&&!o&&!w?"float brightSurface=smoothstep(.40,.85,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));col+=diffuseColor.rgb*brightSurface*pow(max(dot(N,H),0.),24.)*smoothstep(.0,.4,nl)*uSurfaceGlow*.30;":""}
 ${d==="Up"?`// Local HDR highlight feeds the existing bloom before tone mapping.
 float chestBand=smoothstep(1.20,1.25,vAuthorPos.y)*(1.-smoothstep(1.38,1.43,vAuthorPos.y));
 float chestCenter=1.-smoothstep(.10,.19,abs(vAuthorPos.x));
 float chestSkin=smoothstep(.025,.10,diffuseColor.r-diffuseColor.b)*smoothstep(.32,.52,min(diffuseColor.g,diffuseColor.b));
 float chestLight=pow(max(dot(N,H),0.),10.)*smoothstep(-.05,.35,nl);
 float chestGold=smoothstep(.06,.20,diffuseColor.r-diffuseColor.b)*smoothstep(.06,.24,diffuseColor.g)*(1.-chestSkin);
 col+=vec3(1.,.93,.85)*chestBand*chestCenter*(chestSkin*chestLight*.48+chestGold*pow(max(dot(N,H),0.),28.)*.65)*uSurfaceGlow;
 `:""}
 outgoingLight=mix(col,diffuseColor.rgb,uBaseOnly);
 ${u?`vec2 browUV=gl_FragCoord.xy/uBrowResolution;float bangsBand=clamp(texture2D(uBrowProjection,browUV).r*3.,0.,1.);float frontView=smoothstep(.25,.80,dot(normalize(inverseTransformDirection(V,viewMatrix)),uFaceForward));// G is the depth-tested, animated eye silhouette. B stores eye depth.
 vec4 eyeMask=texture2D(uBrowProjection,browUV);
 vec2 px=1.5/uBrowResolution;
 float eyeBand=eyeMask.g;
 if(uEyeThrough>0.){eyeBand=eyeMask.g*.40;eyeBand+=.15*(texture2D(uBrowProjection,browUV+vec2(px.x,0.)).g+texture2D(uBrowProjection,browUV-vec2(px.x,0.)).g+texture2D(uBrowProjection,browUV+vec2(0.,px.y)).g+texture2D(uBrowProjection,browUV-vec2(0.,px.y)).g);}
 float eyeFront=smoothstep(.40,.85,dot(normalize(inverseTransformDirection(V,viewMatrix)),uFaceForward));
 float inFrontOfEye=1.-step(eyeMask.b+.002,gl_FragCoord.z);
 ${d==="Bangs"?`if(uEyeContour>0.||uBrowContour>0.){
  float contourFront=smoothstep(.45,.90,dot(normalize(inverseTransformDirection(V,viewMatrix)),uFaceForward));
  float faceContourDepth=texture2D(uContourDepth,browUV).r;
  float contourDepth=step(gl_FragCoord.z,faceContourDepth+.000005)*step(faceContourDepth,.99999);
  float contourReveal=eyeMask.a*contourFront*contourDepth*uEyeContour;
  outgoingLight=mix(outgoingLight,vec3(.11,.030,.045),contourReveal);
  if(uBrowContour>0.&&uBrowViewWeight>0.){
  vec2 browPixel=.75/uBrowResolution;
  float softBrow=eyeMask.r*.50;
  if(uBrowContour>0.)softBrow+=.125*(texture2D(uBrowProjection,browUV+vec2(browPixel.x,0.)).r+texture2D(uBrowProjection,browUV-vec2(browPixel.x,0.)).r+texture2D(uBrowProjection,browUV+vec2(0.,browPixel.y)).r+texture2D(uBrowProjection,browUV-vec2(0.,browPixel.y)).r);
  vec4 browView=uContourInvProjection*vec4(browUV*2.-1.,faceContourDepth*2.-1.,1.);
  vec4 hairView=uContourInvProjection*vec4(browUV*2.-1.,gl_FragCoord.z*2.-1.,1.);
  float hairGap=max(0.,hairView.z/hairView.w-browView.z/browView.w);
  float browThicknessFade=mix(1.,.28,smoothstep(.003,.024,hairGap))*(1.-smoothstep(.022,.050,hairGap));
  float browReveal=softBrow*uBrowViewWeight*contourDepth*uBrowContour*browThicknessFade*smoothstep(.35,.90,diffuseColor.a);
  vec3 browTint=outgoingLight*vec3(.62,.34,.39)+vec3(.045,.009,.013);
  outgoingLight=mix(outgoingLight,browTint,browReveal);
  }
 }`:""}
 diffuseColor.a*=1.-max(uBangsTranslucency*bangsBand*frontView,uEyeThrough*eyeBand*eyeFront*inFrontOfEye);`:""}
 #include <opaque_fragment>`)},f.customProgramCacheKey=()=>d+"-wuwanpr-neck-repair-v1",f.userData.uniforms=Z,c.material=f,s.push(f),u){const S=new We({map:m,alphaTest:.04,side:De,transparent:!0,depthWrite:!0,colorWrite:!1});S.forceSinglePass=!0;const U=new Ge(c.geometry,S);U.name=c.name+"_TransparencyDepth",U.position.copy(c.position),U.quaternion.copy(c.quaternion),U.scale.copy(c.scale),U.bind(c.skeleton,c.bindMatrix.clone()),U.morphTargetDictionary=c.morphTargetDictionary,U.morphTargetInfluences=c.morphTargetInfluences,U.frustumCulled=!1,U.renderOrder=1,c.parent.add(U)}if(d==="Down"&&P){let S=function(re,B){const he=Math.floor((re%1+1)%1*U.width),J=Math.floor((B%1+1)%1*U.height);return Me[(J*U.width+he)*4]/255};const U=document.createElement("canvas"),Y=P.image;U.width=Y.width,U.height=Y.height;const H=U.getContext("2d",{willReadFrequently:!0});H.drawImage(Y,0,0);const Me=H.getImageData(0,0,U.width,U.height).data,Q=c.geometry,L=Q.attributes.uv,X=Q.index.array,ee=[],ae=[];for(let re=0;re<X.length;re+=3){const B=X[re],he=X[re+1],J=X[re+2],oe=(L.getX(B)+L.getX(he)+L.getX(J))/3,ve=(L.getY(B)+L.getY(he)+L.getY(J))/3;(S(oe,ve)<.985?ae:ee).push(B,he,J)}Q.setIndex(new je(new Uint32Array([...ee,...ae]),1)),Q.clearGroups(),Q.addGroup(0,ee.length,0),Q.addGroup(ee.length,ae.length,1);const V=f.clone();V.transparent=!0,V.depthWrite=!1,V.onBeforeCompile=f.onBeforeCompile,V.customProgramCacheKey=()=>d+"-transparent-v2",V.userData.uniforms=Z,c.material=[f,V],s.push(V)}})),s}async function wo(r){const t=await(await fetch("/webgl-projects/wuwanpr/derived/ear-root-smoothing-v94.json")).json(),e=r.getObjectByName(t.mesh);if(!e||e.geometry.attributes.position.count!==t.vertexCount)throw Error("Ear root topology mismatch");e.geometry=e.geometry.clone();const i=e.geometry.attributes;for(const[n,a,s,v,c,d,y]of t.records)i.position.setXYZ(n,a,s,v),i.normal.setXYZ(n,c,d,y);return i.position.needsUpdate=!0,i.normal.needsUpdate=!0,e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere(),{vertices:t.records.length,maxDisplacement:t.maxDisplacement}}function xo(r){const t=[],e=(i,n)=>{const a=i.x<0?-1:1,s=new N(a*.0865,1.531,-.036),v=i.clone().sub(s),c=F.smoothstep(i.y,1.493,1.512)*(1-F.smoothstep(i.y,1.561,1.581)),d=Math.atan2(v.z/.03,a*v.x/.028),y=F.clamp((i.y-1.5)/.07,0,1),u=Math.cos(d*3-y*2.5),o=c*(.15*u+.02*Math.cos(d*5+1)),w=i.clone().addScaledVector(v,o);w.x+=a*.0025*c*y,w.y+=.002*c*y;const k=.82-.12*F.smoothstep(y,.4,.95);w.x=s.x+(w.x-s.x)*(1+c*(k-1)),w.y=s.y+(w.y-s.y)*(1+c*.08),w.z=s.z+(w.z-s.z)*(1-c*.24)-c*.003,w.x+=a*.003*c*y;const p=1-F.smoothstep(a*v.x,-.008,.012);w.x-=a*.004*c*p,w.z+=.003*c*p;const m=n?.15:.12;w.x=s.x+(w.x-s.x)*(1-c*m),w.z=s.z+(w.z-s.z)*(1-c*(n?.15:.05)),n&&(w.x+=a*.007*c*(1-y),w.y-=.003*c*(1-y));const f=(1-F.smoothstep(i.y,1.504,1.536))*c;w.x=a*(.065+(a*w.x-.065)*(1-.22*f)),w.z=s.z+(w.z-s.z)*(1-.12*f),w.x-=a*5e-4*f,w.y-=.003*f;const P=(i.y-1.548)/.02,D=(Math.abs(P)<1?(1-P*P)**2:0)*p*c;w.x-=a*.0058*D,w.z+=.0035*D;const x=F.smoothstep(i.y,1.497,1.511)*(1-F.smoothstep(i.y,1.54,1.559)),M=.5+.5*Math.cos(d*6+y*1.7),E=x*.8;return w.x+=a*v.x*.09*(M-.5)*E,w.z+=v.z*.11*(M-.5)*E,w.y-=.0026*E*M,w};return r.traverse(i=>{var y;if(!i.isSkinnedMesh||!["MI_R2T1XinMd10011FurShell","MI_R2T1XinMd10011FurCards"].includes((y=i.material)==null?void 0:y.name))return;i.geometry=i.geometry.clone();const n=i.geometry,a=n.attributes.position;let s=0;for(let u=0;u<a.count;u++){const o=F.smoothstep(a.getY(u),1.45,1.49);if(!o)continue;s++;const w=a.getX(u),h=a.getY(u),k=a.getZ(u),p=w<0?-1:1,m=F.clamp((h-1.5)/.09,0,1),b=m*m*(3-2*m),f=1+o*(.22-.48*b),P=1-.1*o,C=1+.06*o,D=(w-p*.0765)*(-.48*o*6*m*(1-m)/.09);a.setXYZ(u,p*(.0765+.01*o)+(w-p*.0765)*f+p*.004*o*F.smoothstep(h,1.53,1.59),1.53+(h-1.53)*P-.008*o,-.036+(k+.036)*C);const x=new N;for(const M of["normal","_fur_normal"]){const E=n.attributes[M];if(!E)continue;x.fromBufferAttribute(E,u),M==="_fur_normal"&&x.set(x.x,x.z,-x.y);const q=x.x/f;x.set(q,(x.y-D*q)/P,x.z/C).normalize(),M==="_fur_normal"&&x.set(x.x,-x.z,x.y),E.setXYZ(u,x.x,x.y,x.z),E.needsUpdate=!0}}const v=1e-5,c=[new N(1,0,0),new N(0,1,0),new N(0,0,1)];for(let u=0;u<a.count;u++){if(a.getY(u)<1.493||a.getY(u)>1.581)continue;const o=i.material.name.endsWith("FurShell"),w=new N().fromBufferAttribute(a,u),h=e(w,o),k=c.map(m=>e(w.clone().addScaledVector(m,v),o).sub(e(w.clone().addScaledVector(m,-v),o)).multiplyScalar(.5/v)),p=new Gt().set(k[0].x,k[1].x,k[2].x,k[0].y,k[1].y,k[2].y,k[0].z,k[1].z,k[2].z).invert().transpose();for(const m of["normal","_fur_normal"]){const b=n.attributes[m];if(!b)continue;const f=new N().fromBufferAttribute(b,u);m==="_fur_normal"&&f.set(f.x,f.z,-f.y),f.applyMatrix3(p).normalize(),m==="_fur_normal"&&f.set(f.x,-f.z,f.y),b.setXYZ(u,f.x,f.y,f.z)}a.setXYZ(u,h.x,h.y,h.z)}let d=0;if(i.material.name.endsWith("FurShell")){const u=n.index,o=n.attributes._fur_layer,w=[];for(let h=0;h<u.count;h+=3){const k=[u.getX(h),u.getX(h+1),u.getX(h+2)];if(k.every(p=>a.getY(p)>1.49&&o.getX(p)>.55)){d++;continue}w.push(...k)}n.setIndex(new je(new Uint32Array(w),1))}a.needsUpdate=!0,n.computeBoundingBox(),n.computeBoundingSphere(),t.push({mesh:i.name,vertices:s,trianglesRemoved:d})}),t}async function yo(r,t,e,i,n){const a=r.getObjectByName("MI_R2T1XinMd10011Eye"),s=r.getObjectByName("MI_R2T1XinMd10011Face"),v=await new Le().loadAsync("/webgl-projects/wuwanpr/derived/brow_reveal_v82.png");v.flipY=!1,v.colorSpace=Ne;const c=await new Le().loadAsync("/webgl-projects/wuwanpr/derived/eye-contour-v108.png");c.flipY=!1,c.colorSpace=Ne;const d=new Qe(1,1,{minFilter:Ye,magFilter:Ye});d.depthTexture=new it(1,1,st),n.browViewWeight={value:1},n.eyeContourDepth={value:d.depthTexture},n.contourInvProjection={value:new Je},n.browProjection={value:d.texture},n.browResolution={value:new we(1,1)};const y=new Re({side:xt,uniforms:{uBrowViewWeight:n.browViewWeight,uNativeBrows:n.browContour,uMask:{value:v},uContour:{value:c}},vertexShader:`
 #include <common>
 #include <morphtarget_pars_vertex>
 #include <skinning_pars_vertex>
 varying vec2 vUV;varying vec3 vRest;
 void main(){
 #include <skinbase_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 #include <project_vertex>
 vUV=uv;vRest=position;
 }`,fragmentShader:`uniform float uBrowViewWeight,uNativeBrows;uniform sampler2D uMask,uContour;varying vec2 vUV;varying vec3 vRest;
 void main(){
  // Actual eyebrow ribbons are UV islands inside the original Face mesh.
  float browUV=step(.245,vUV.x)*step(vUV.x,.755)*step(.698,vUV.y)*step(vUV.y,.709);
  float browZone=step(1.460,vRest.y)*step(vRest.y,1.469)*step(.012,abs(vRest.x))*step(abs(vRest.x),.055)*step(.01,vRest.z);
  float m=mix(texture2D(uMask,vUV).r,browUV*browZone,step(.0001,uNativeBrows*uBrowViewWeight));
  float eyeZone=smoothstep(1.423,1.434,vRest.y)*(1.-smoothstep(1.463,1.473,vRest.y));
  eyeZone*=smoothstep(.006,.012,abs(vRest.x))*(1.-smoothstep(.055,.063,abs(vRest.x)))*smoothstep(.005,.017,vRest.z);
  float contour=texture2D(uContour,vUV).r*eyeZone;
  gl_FragColor=vec4(m,0.,gl_FragCoord.z,contour);
 }`}),u=y.clone();u.side=De,u.fragmentShader="varying vec2 vUV;void main(){gl_FragColor=vec4(0.,1.,gl_FragCoord.z,0.);}";const o=new we,w=new N;let h=0;function k(){i().getWorldDirection(w),n.browViewWeight.value=F.smoothstep(-w.dot(n.faceForward.value),.45,.9),n.contourInvProjection.value.copy(i().projectionMatrixInverse),e.getDrawingBufferSize(o),(d.width!==o.x||d.height!==o.y)&&d.setSize(o.x,o.y),n.browResolution.value.copy(o);const p=[];t.traverse(q=>{const j=q;j.isMesh&&(p.push([j,j.visible]),j.visible=j===s||j===a&&n.eyeThrough.value>0)});const m=s.material,b=a.material,f=s.renderOrder,P=a.renderOrder,C=e.getRenderTarget(),D=e.getClearColor(new Xe),x=e.getClearAlpha(),M=t.background,E=e.shadowMap.enabled;try{s.material=y,a.material=u,s.renderOrder=0,a.renderOrder=1,t.background=null,e.shadowMap.enabled=!1,e.setRenderTarget(d),e.setClearColor(0,0),e.clear(),e.render(t,i()),h++}finally{s.material=m,a.material=b,s.renderOrder=f,a.renderOrder=P;for(const[q,j]of p)q.visible=j;t.background=M,e.shadowMap.enabled=E,e.setClearColor(D,x),e.setRenderTarget(C)}}return{target:d,prepare:k,get frames(){return h},dispose(){d.dispose(),y.dispose(),u.dispose(),v.dispose(),c.dispose()}}}async function ko(r){const t=await fetch("/webgl-projects/wuwanpr/derived/skin-soft-normals-v100.json");if(!t.ok)throw Error("皮肤法线数据加载失败");const e=await t.json(),i=r.getObjectByName(e.mesh);if(!i||i.geometry.attributes.normal.count!==e.sourceVertices)throw Error("皮肤法线与模型不匹配");const n=i.geometry.attributes.normal.clone();for(const[a,s,v,c]of e.records)n.setXYZ(a,s,v,c);return i.geometry.setAttribute("skinSoftNormal",n),{vertices:e.records.length,maxAngleDegrees:e.maxAngleDegrees}}function Mo(r){const t=[];return r.traverse(e=>{var k;if(!e.isSkinnedMesh||!/(?:Hair|Bangs)$/.test(e.material.name))return;const i=e.geometry,n=i.attributes.position,a=i.attributes.normal,s=[],v=new Map,c=[];for(let p=0;p<n.count;p++){const m=[n.getX(p),n.getY(p),n.getZ(p)].map(C=>Math.round(C*1e5)).join(","),b=new N().fromBufferAttribute(a,p).normalize();let f=v.get(m);f||(f=[],v.set(m,f));let P=f.find(C=>s[C].normal.dot(b)>.96);P===void 0&&(P=s.length,s.push({normal:b,neighbors:new Set}),f.push(P)),c.push(P)}const d=((k=i.index)==null?void 0:k.array)||Array.from({length:n.count},(p,m)=>m);for(let p=0;p<d.length;p+=3)for(let m=0;m<3;m++)for(let b=m+1;b<3;b++){const f=c[d[p+m]],P=c[d[p+b]];f!==P&&s[f].normal.dot(s[P].normal)>.85&&(s[f].neighbors.add(P),s[P].neighbors.add(f))}let y=s.map(p=>p.normal.clone());for(let p=0;p<3;p++)y=s.map((m,b)=>{if(!m.neighbors.size)return m.normal.clone();const f=new N;for(const P of m.neighbors)f.add(y[P]);return m.normal.clone().multiplyScalar(.35).addScaledVector(f.normalize(),.65).normalize()});const u=a.clone(),o=F.degToRad(9);let w=0,h=0;for(let p=0;p<n.count;p++){const m=new N().fromBufferAttribute(a,p).normalize(),b=y[c[p]].clone();m.angleTo(b)>o&&b.copy(m).applyAxisAngle(new N().crossVectors(m,y[c[p]]).normalize(),o),m.distanceTo(b)>1e-5&&(u.setXYZ(p,b.x,b.y,b.z),w++,h=Math.max(h,m.angleTo(b)))}i.setAttribute("hairSoftNormal",u),t.push({mesh:e.name,vertices:n.count,changed:w,maxAngleDegrees:F.radToDeg(h)})}),t}function So(r){Mo(r);const t=[];return r.traverse(e=>{var k;if(!e.isSkinnedMesh||!/(?:Hair|Bangs)$/.test(e.material.name))return;const i=e.geometry,n=i.attributes.position,a=i.attributes.normal,s=[],v=new Map,c=[];for(let p=0;p<n.count;p++){const m=[n.getX(p),n.getY(p),n.getZ(p)].map(C=>Math.round(C*1e5)).join(","),b=new N().fromBufferAttribute(a,p).normalize();let f=v.get(m);f||(f=[],v.set(m,f));let P=f.find(C=>s[C].normal.dot(b)>.96);P===void 0&&(P=s.length,s.push({normal:b,neighbors:new Set}),f.push(P)),c.push(P)}const d=((k=i.index)==null?void 0:k.array)||Array.from({length:n.count},(p,m)=>m);for(let p=0;p<d.length;p+=3)for(let m=0;m<3;m++)for(let b=m+1;b<3;b++){const f=c[d[p+m]],P=c[d[p+b]];f!==P&&s[f].normal.dot(s[P].normal)>.85&&(s[f].neighbors.add(P),s[P].neighbors.add(f))}let y=s.map(p=>p.normal.clone());for(let p=0;p<3;p++)y=s.map((m,b)=>{if(!m.neighbors.size)return m.normal.clone();const f=new N;for(const P of m.neighbors)f.add(y[P]);return m.normal.clone().multiplyScalar(.35).addScaledVector(f.normalize(),.65).normalize()});const u=a.clone(),o=F.degToRad(18);let w=0,h=0;for(let p=0;p<n.count;p++){const m=new N().fromBufferAttribute(a,p).normalize(),b=y[c[p]].clone();m.angleTo(b)>o&&b.copy(m).applyAxisAngle(new N().crossVectors(m,y[c[p]]).normalize(),o),m.distanceTo(b)>1e-5&&(u.setXYZ(p,b.x,b.y,b.z),w++,h=Math.max(h,m.angleTo(b)))}i.setAttribute("hairSmoothNormal",u),t.push({mesh:e.name,vertices:n.count,changed:w,maxAngleDegrees:F.radToDeg(h)})}),t}function ht(r,t,e,i=!1){let n;if(r.traverse(L=>{var X;L.isSkinnedMesh&&(i?((X=L.material)==null?void 0:X.name)==="MI_R2T1XinMd10011Cloth":L.geometry.attributes._fur_layer&&L.geometry.attributes.position.count>1e4)&&(n=L)}),!n)throw Error("Native shell geometry missing");const a=n.geometry.attributes,s=a.position,v=a._fur_normal||a.normal,c=a.skinIndex,d=a.skinWeight,y=a._fur_layer;let u=0;if(!i){u=1/0;for(let L=0;L<s.count;L++)s.getY(L)>1.49&&(u=Math.min(u,y.getX(L)))}const o=[];for(let L=0;L<s.count;L++)(i?s.getY(L)>1.59&&s.getY(L)<1.708&&v.getZ(L)>.65&&Math.abs(s.getX(L))>.045:s.getY(L)>1.49&&y.getX(L)<u+.003)&&o.push(L);if(!o.length)throw Error("Ear follicles missing");const w=[];let h=new Uint8ClampedArray;const k=[],p=[];let m=0;if(!i){const L=n.geometry.index,X=new Set(o);for(let ee=0;ee<L.count;ee+=3){const ae=[L.getX(ee),L.getX(ee+1),L.getX(ee+2)];if(!ae.every(J=>X.has(J)))continue;const V=new N().fromBufferAttribute(s,ae[0]),re=new N().fromBufferAttribute(s,ae[1]),B=new N().fromBufferAttribute(s,ae[2]),he=re.sub(V).cross(B.sub(V)).length()*.5;he<1e-12||(m+=he,k.push(ae),p.push(m))}if(!k.length)throw Error("Ear base triangles missing")}if(i){const L=n.material.map.image,X=document.createElement("canvas");X.width=L.width,X.height=L.height;const ee=X.getContext("2d");ee.drawImage(L,0,0),h=ee.getImageData(0,0,L.width,L.height).data;const ae=n.geometry.index;for(let V=0;V<ae.count;V+=3){const re=[ae.getX(V),ae.getX(V+1),ae.getX(V+2)];re.every(B=>s.getY(B)>1.59&&s.getY(B)<1.65&&v.getZ(B)>.72)&&w.push(re)}}let b=73145;const f=()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296),P=[],C=[],D=[],x=[],M=[],E=[],q=new N,j=new N,O=new N,Z=new N,S=new N,U=new N,Y=new N;for(let L=0;L<(i?7600:1800);L++){let X=o[Math.floor(f()*o.length)],ee=null;if(q.fromBufferAttribute(s,X),j.fromBufferAttribute(v,X),!i){const J=f()*m;let oe=0,ve=p.length-1;for(;oe<ve;){const $=oe+ve>>1;p[$]<J?oe=$+1:ve=$}const se=k[oe],ue=Math.sqrt(f()),le=f(),de=[1-ue,ue*(1-le),ue*le];q.set(0,0,0),j.set(0,0,0);const xe=new Map;for(let $=0;$<3;$++){q.addScaledVector(new N().fromBufferAttribute(s,se[$]),de[$]),j.addScaledVector(new N().fromBufferAttribute(v,se[$]),de[$]);for(let ge=0;ge<4;ge++){const ze=c.getComponent(se[$],ge),Pe=d.getComponent(se[$],ge)*de[$];xe.set(ze,(xe.get(ze)||0)+Pe)}}const ye=[...xe].filter(([,$])=>$>0).sort(($,ge)=>ge[1]-$[1]).slice(0,4),pe=ye.reduce(($,[,ge])=>$+ge,0);ee=Array.from({length:4},($,ge)=>{var ze,Pe;return[((ze=ye[ge])==null?void 0:ze[0])||0,(((Pe=ye[ge])==null?void 0:Pe[1])||0)/pe]})}if(i){const J=w[Math.floor(f()*w.length)];if(!J)continue;const oe=Math.sqrt(f()),ve=f(),se=[1-oe,oe*(1-ve),oe*ve];q.set(0,0,0),j.set(0,0,0);let ue=0,le=0;for(let pe=0;pe<3;pe++){const $=J[pe];q.addScaledVector(new N().fromBufferAttribute(s,$),se[pe]),j.addScaledVector(new N().fromBufferAttribute(v,$),se[pe]),ue+=a.uv.getX($)*se[pe],le+=a.uv.getY($)*se[pe]}X=J[se.indexOf(Math.max(...se))];const de=n.material.map.image,xe=(Math.min(de.height-1,Math.max(0,Math.floor(le*de.height)))*de.width+Math.min(de.width-1,Math.max(0,Math.floor(ue*de.width))))*4,ye=[h[xe],h[xe+1],h[xe+2]];if(Math.abs(q.x)>.088||q.z<-.005||Math.min(...ye)<125||Math.max(...ye)-Math.min(...ye)>45)continue}a._fur_normal&&j.set(j.x,j.z,-j.y),j.normalize();const ae=q.x<0?-1:1;if(O.set(ae*(.2+f()*.18),.72+(q.y-1.522)*5,.32+(f()-.5)*.18).addScaledVector(j,.45).normalize(),!i){const J=new N(ae*.105,1.495,-.012).sub(q);J.addScaledVector(j,-J.dot(j)),J.lengthSq()>1e-8&&O.lerp(J.normalize().addScaledVector(j,.4).normalize(),.72).normalize()}Z.crossVectors(O,j),Z.lengthSq()<.01&&Z.set(0,0,1).cross(O),Z.normalize(),S.crossVectors(O,Z).normalize(),q.addScaledVector(j,.001),q.addScaledVector(Z,(f()-.5)*.0015).addScaledVector(S,(f()-.5)*.0015);const V=.5+.5*Math.sin(q.y*120+Math.abs(q.x)*150);let re=.0035+Math.pow(f(),1.8)*.01*(.65+.35*V),B=55e-6+f()*55e-6,he=(f()-.5)*.005;i&&(re=(.0015+f()*.004)*(1-F.smoothstep(q.y,1.632,1.65)),B=35e-6+f()*4e-5,he*=.3,O.set(ae*.08,1,.25).addScaledVector(j,.2).normalize(),Z.crossVectors(O,j).normalize(),S.crossVectors(O,Z).normalize());for(const J of[Z,S])for(let oe=0;oe<3;oe++)for(const[ve,se]of[[oe,-1],[oe,1],[oe+1,-1],[oe+1,-1],[oe,1],[oe+1,1]]){const ue=ve/3;Y.copy(q).addScaledVector(O,re*ue).addScaledVector(j,he*ue*ue),U.copy(Y).addScaledVector(J,se*B*(1-ue*.92)),P.push(U.x,U.y,U.z),C.push(q.x,q.y,q.z),D.push(j.x,j.y,j.z),x.push((se+1)/2,ue);for(let le=0;le<4;le++)M.push(ee?ee[le][0]:c.getComponent(X,le)),E.push(ee?ee[le][1]:d.getComponent(X,le))}}const H=new et;H.setAttribute("strandRoot",new Ae(C,3)),H.setAttribute("position",new Ae(P,3)),H.setAttribute("normal",new Ae(D,3)),H.setAttribute("uv",new Ae(x,2)),H.setAttribute("skinIndex",new lt(M,4)),H.setAttribute("skinWeight",new Ae(E,4));const Me=new Re({name:"EarGroomedStrands",side:De,alphaToCoverage:e.samples>0,uniforms:{uEarGroom:e.earGroom,uSurfaceGlow:e.surfaceGlow,uCoolTone:e.coolTone||{value:0},uLight:{value:t},uLength:e.length},vertexShader:`
 #include <common>
 #include <skinning_pars_vertex>
 attribute vec3 strandRoot;uniform float uLength;varying vec2 vUV;varying vec3 vN;
 void main(){
 #include <skinbase_vertex>
 #include <beginnormal_vertex>
 #include <skinnormal_vertex>
 #include <defaultnormal_vertex>
 #include <begin_vertex>
 transformed=mix(strandRoot,transformed,uLength);
 #include <skinning_vertex>
 #include <project_vertex>
 vUV=uv;vN=normalize(transformedNormal);
 }`,fragmentShader:`uniform float uEarGroom,uSurfaceGlow,uCoolTone;uniform vec3 uLight;varying vec2 vUV;varying vec3 vN;
 void main(){float edge=abs(vUV.x*2.-1.);float alpha=(1.-smoothstep(.30,1.,edge))*(1.-smoothstep(.55,1.,vUV.y));alpha*=${i?".68":".36"};alpha*=1.-uEarGroom*${i?"0.":".28"};if(alpha<.02)discard;
 float lighting=.5+.5*dot(normalize(vN),normalize(mat3(viewMatrix)*uLight));
 vec3 color=mix(mix(vec3(.65,.62,.57),vec3(.58,.64,.71),uCoolTone),mix(vec3(.96,.93,.86),vec3(.92,.96,1.),uCoolTone),.45+.55*lighting)*mix(.76,1.,smoothstep(0.,.7,vUV.y));
 color*=1.+uSurfaceGlow*.10*smoothstep(.45,.95,lighting);gl_FragColor=vec4(color,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),Q=new Ge(H,Me);return Q.name=i?"EarInnerStrands":"EarGroomedStrands",Q.position.copy(n.position),Q.quaternion.copy(n.quaternion),Q.scale.copy(n.scale),Q.bind(n.skeleton,n.bindMatrix.clone()),Q.frustumCulled=!1,n.parent.add(Q),{source:n.name,minimum:u,strands:P.length/108,follicles:o.length,surfaceTriangles:k.length,sampling:i?"texture-masked triangles":"area-weighted barycentric",mesh:Q}}function Co(r){let t;if(r.traverse(x=>{var M;x.isSkinnedMesh&&((M=x.material)==null?void 0:M.name)==="MI_R2T1XinMd10011Cloth"&&(t=x)}),!t)throw Error("Ear panel mesh missing");const e=t.geometry.clone(),i=e.clone(),n=i.attributes.position,a=i.index,s=Array.from({length:n.count},(x,M)=>M),v=x=>{for(;s[x]!==x;)s[x]=s[s[x]],x=s[x];return x};for(let x=0;x<a.count;x+=3){const M=v(a.getX(x));for(let E=1;E<3;E++)s[v(a.getX(x+E))]=M}const c=new Map;for(let x=0;x<n.count;x++){const M=v(x);c.has(M)||c.set(M,[]),c.get(M).push(x)}const d=[];for(const x of c.values()){const M=new N(1/0,1/0,1/0),E=new N(-1/0,-1/0,-1/0);for(const S of x){const U=new N().fromBufferAttribute(n,S);M.min(U),E.max(U)}const q=Math.max(Math.abs(M.x),Math.abs(E.x)),j=Math.min(Math.abs(M.x),Math.abs(E.x)),O=x.length===94&&M.y>1.5&&E.y<1.61&&E.z<-.055&&q>.1&&j>.055,Z=x.length===14&&M.y>1.56&&E.y<1.61&&E.z<-.065&&q<.09&&j>.07;(O||Z)&&d.push({ids:x,lo:M.toArray(),hi:E.toArray(),side:M.x<0?"left":"right"})}if(d.length!==4||new Set(d.map(x=>x.side)).size!==2)throw Error("Expected both lower ear panels and their folded edges");const y=new Set(d.flatMap(x=>x.ids)),u=x=>[n.getX(x),n.getY(x),n.getZ(x)].map(M=>Math.round(M*1e6)).join(","),o=new Set([...y].map(u));for(let x=0;x<n.count;x++)o.has(u(x))&&y.add(x);const w=[],h={left:0,right:0};for(let x=0;x<a.count;x+=3){const M=[a.getX(x),a.getX(x+1),a.getX(x+2)];M.every(E=>y.has(E))?h[n.getX(M[0])<0?"left":"right"]++:w.push(...M)}if(h.left!==h.right)throw Error("Ear panel symmetry mismatch");const k=new je(new Uint32Array(w),1);t.geometry=i;const p={maxDisplacement:0,refined:!0,visible:!0,selectedVertices:y.size,mesh:t.name,components:d.map(({ids:x,...M})=>({...M,vertices:x.length})),removedTriangles:h,originalTriangles:a.count/3,remainingTriangles:w.length/3,attributesPreserved:Object.keys(i.attributes).every(x=>i.attributes[x].array.every((M,E)=>M===e.attributes[x].array[E]))},m=e.clone(),b=m.attributes.position,f=new Float32Array(n.count);let P=0;for(const x of y){f[x]=1;const M=n.getX(x),E=n.getY(x),q=n.getZ(x),j=F.smoothstep(E,1.553,1.585),O=F.smoothstep(Math.abs(M),.078,.1),Z=-Math.sign(M)*.009*j*O,S=-.01*j*O,U=.002*j*O;b.setXYZ(x,M+Z,E+S,q+U),P=Math.max(P,Math.hypot(Z,S,U))}for(const x of[e,i,m])x.setAttribute("earPanelMask",new je(f.slice(),1));m.computeBoundingSphere(),i.setIndex(k),p.maxDisplacement=P,p.refined=!0;function C(x){t.geometry=x?p.refined?m:e:i,p.visible=!!x}function D(x){p.refined=!!x,C(p.visible)}return C(!0),{mesh:t,report:p,setVisible:C,setRefined:D,original:e,refined:m}}async function To(r,t,e){const i=r.getObjectByName("MI_R2T1XinMd10011Tail"),n=i.skeleton,a=await new Le().loadAsync("/webgl-projects/wuwanpr/textures/T_FurHeight_M.png");a.flipY=!1,a.generateMipmaps=!0,a.minFilter=wt,a.colorSpace=Ne,a.wrapS=a.wrapT=Ke;const s=o=>n.bones.findIndex(w=>w.name===o),v=o=>new N().setFromMatrixPosition(n.boneInverses[o].clone().invert()),c=[{name:"TailVolume",bones:Array.from({length:10},(o,w)=>s(`Bone_Tail${String(w+1).padStart(3,"0")}_M`)),radii:[.018,.038,.055,.068,.078,.078,.067,.048,.032,.015],length:.006,tip:.065,tail:!0}];for(const o of["L","R"])c.push({name:"PendantVolume_"+o,bones:[44,45,46,47].map(w=>s(`Bone_Piao${String(w).padStart(3,"0")}_${o}`)),radii:[.004,.01,.018,.016],length:.0035,tip:.1,tail:!1});const d=new Set(c.flatMap(o=>o.bones)),y={value:1};r.traverse(o=>{var m;if(!o.isSkinnedMesh||!["MI_R2T1XinMd10011Tail","MI_R2T1XinMd10011FurCards","Original_64_Layer_Fur"].includes((m=o.material)==null?void 0:m.name))return;const w=o.geometry.attributes.skinIndex,h=o.geometry.attributes.skinWeight,k=new Float32Array(w.count);for(let b=0;b<k.length;b++)for(let f=0;f<4;f++)d.has(w.array[b*4+f])&&(k[b]+=h.array[b*4+f]);o.geometry.setAttribute("volumeRegion",new je(k,1));const p=b=>{b.uniforms.uVolumeEnabled=y,b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
attribute float volumeRegion;varying float vVolumeRegion;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVolumeRegion=volumeRegion;`),b.fragmentShader=b.fragmentShader.replace("void main(){",`void main(){
if(uVolumeEnabled>.5&&vVolumeRegion>.005)discard;`).replace("#include <common>",`#include <common>
varying float vVolumeRegion;uniform float uVolumeEnabled;`),b.fragmentShader.includes("uniform float uVolumeEnabled;")||(b.fragmentShader=`varying float vVolumeRegion;uniform float uVolumeEnabled;
`+b.fragmentShader),b.fragmentShader.includes("if(uVolumeEnabled>.5")||(b.fragmentShader=b.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(uVolumeEnabled>.5&&vVolumeRegion>.08)discard;`))};if(o.material.isShaderMaterial)p(o.material);else{const b=o.material.onBeforeCompile;o.material.onBeforeCompile=(f,P)=>{b(f,P),p(f)}}o.material.customProgramCacheKey=()=>o.material.name+"-layered-coat-v11",o.material.needsUpdate=!0});const u=[];for(const o of c){let w=function(g){const z=F.clamp(g,0,1)*(b.length-1),_=Math.min(Math.floor(z),b.length-2);return[C[_],C[_+1],z-_]},h=function(g){const z=Math.min(g,.99999)*(P.length-1),_=Math.floor(z),T=z-_,I=P[_+1]-P[_],ie=(ne,te)=>ne*te<=0?0:2*ne*te/(ne+te),l=_===0?I:ie(P[_]-P[_-1],I),A=_===P.length-2?I:ie(I,P[_+2]-P[_+1]),R=(2*T*T*T-3*T*T+1)*P[_]+(T*T*T-2*T*T+T)*l+(-2*T*T*T+3*T*T)*P[_+1]+(T*T*T-T*T)*A,G=o.tail?1+.48*F.smoothstep(g,.025,.25)*(1-F.smoothstep(g,.72,1)):1,K=o.tail?.0035*F.smoothstep(g,0,.055)*(1-F.smoothstep(g,.13,.26)):0;return(R*G+K)*(o.tail?1+.18*F.smoothstep(g,.4,.68)*(1-F.smoothstep(g,.86,1)):1)},k=function(g,z){const _=Math.min(200,Math.round(F.clamp(g,0,1)*200));return x.normals[_].clone().multiplyScalar(Math.cos(z)).addScaledVector(x.binormals[_],Math.sin(z))},p=function(g,z){if(!o.tail)return h(g)*(1+.02*Math.sin(z*7+g*9)*Math.pow(Math.sin(Math.PI*g),.7));const _=z*9+Math.sin(g*5.3)*1.15+g*2.4,T=Math.pow(.5+.5*Math.cos(_),2.4);return h(g)*(1+(.045+.125*F.smoothstep(g,.28,.7))*(T-.35)*Math.pow(Math.sin(Math.PI*g),.65))},m=function(g,z,_,T,I,ie,l,A,R,G=0){const K=g.computeFrenetFrames(T,!1),ne=M.length/3;for(let te=0;te<ie;te++)for(let me=0;me<=T;me++){const W=me/T,be=F.lerp(l,A,W),Se=g.getPoint(W),Ce=w(be),qe=R===0?1:o.tail&&R===5?Math.max(.002,Math.pow(1-W,.85)*(.65+.65*Math.sin(Math.PI*W))):Math.max(.002,Math.pow(1-W,o.tail&&R>=4?1.12:1.6)*(o.tail&&R>=4?.48+.62*Math.sin(Math.PI*W):.3+.5*Math.sin(Math.PI*W))),Te=typeof z=="function"?z(W):z*qe,Ie=ie===1?0:te/(ie-1);for(let Ue=0;Ue<=I;Ue++){const Fe=Ue/I*Math.PI*2,tt=K.normals[me].clone().multiplyScalar(Math.cos(Fe)).addScaledVector(K.binormals[me],Math.sin(Fe)/_).normalize(),Mt=o.tail?.02:.1,dt=R===0?p(W,Fe)*(.78+.22*F.smoothstep(W,0,.045))*(1-Mt*F.smoothstep(W,.015,.12)*(1-F.smoothstep(W,.86,1)))*(o.tail?1-.32*F.smoothstep(W,.8,.985):1):Te;let pt=K.normals[me],He=K.binormals[me];if(R===3||R>=4){He=Se.clone().sub(D.getPoint(be));const Ve=D.getTangent(be);He.addScaledVector(Ve,-He.dot(Ve)).normalize(),pt=new N().crossVectors(He,Ve).normalize()}const St=pt.clone().multiplyScalar(Math.cos(Fe)*dt).addScaledVector(He,Math.sin(Fe)*dt*_),ot=Se.clone().add(St),at=K.tangents[me];if(M.push(ot.x,ot.y,ot.z),E.push(tt.x,tt.y,tt.z),q.push(at.x,at.y,at.z),j.push(Ue/I,W),O.push(Ie),Z.push(Ce[0],Ce[1],0,0),S.push(1-Ce[2],Ce[2],0,0),U.push(be),Y.push(W),H.push(R),Me.push(B(G+42)),me<T&&Ue<I){const Ve=ne+te*(T+1)*(I+1)+me*(I+1)+Ue;Q.push(Ve,Ve+1,Ve+I+1,Ve+1,Ve+I+2,Ve+I+1)}}}};const b=o.bones.map(v),f=b.length-1;b.push(b[f].clone().add(b[f].clone().sub(b[f-1]).normalize().multiplyScalar(o.tip)));const P=[...o.radii,.001],C=[...o.bones,o.bones[f]],D=new Be(b,!1,"centripetal"),x=D.computeFrenetFrames(200,!1),M=[],E=[],q=[],j=[],O=[],Z=[],S=[],U=[],Y=[],H=[],Me=[],Q=[];let L=0,X=0,ee=0,ae=0,V=0,re=0;const B=g=>{const z=Math.sin(g*127.1+311.7)*43758.5453;return z-Math.floor(z)};m(D,h,1,(b.length-1)*8,48,o.tail?4:8,0,1,0);for(let g=0;g<5;g++)for(let z=0;z<16;z++){const _=3e3+g*16+z,T=.003+(g+B(_)*.75)/5*(o.tail?.16:.22),I=z*2.3999632297+g*1.53,ie=(o.tail?.045:.055)+B(_+2)*(o.tail?.05:.08),l=Math.min(1,T+ie),A=[];for(let R=0;R<5;R++){const G=R/4,K=F.lerp(T,l,G),ne=k(K,I+(B(_+3)-.5)*G*.35),te=F.smoothstep(G,0,.7);A.push(D.getPoint(K).addScaledVector(ne,p(K,I+(B(_+3)-.5)*G*.35)*(.76+.26*te)+(o.tail?.0022:.0012)*Math.sin(Math.PI*G*.7)))}g===0&&A[0].addScaledVector(D.getTangent(T),-(o.tail?.003:.0015)),m(new Be(A,!1,"centripetal"),(o.tail?.0017:.00105)*(.65+B(_+4)*.6),.92,8,6,1,T,l,3,_),ae++}const he=o.tail?12:24,J=o.tail?20:28;for(let g=0;g<he;g++)for(let z=0;z<J;z++){const _=5e3+g*J+z,T=.025+(g+B(_)*.7)/he*.88,I=Math.min(.99,T+(o.tail?.018:.035)+B(_+1)*(o.tail?.028:.04)),ie=z*2.3999632297+g*1.51,l=[];for(let A=0;A<5;A++){const R=A/4,G=F.lerp(T,I,R),K=ie+(B(_+3)-.5)*R*.22,ne=k(G,K),te=F.smoothstep(R,0,.48);l.push(D.getPoint(G).addScaledVector(ne,p(G,K)*(o.tail?.92+.045*te:.88+.12*te)+(o.tail?7e-4:.001)*Math.sin(Math.PI*R)))}m(new Be(l,!1,"centripetal"),(o.tail?.0014:.00125)*(.65+B(_+5)*.7),.88,6,6,1,T,I,3,_),V++}const oe=o.tail?3:10,ve=o.tail?9:16;for(let g=0;g<oe;g++)for(let z=0;z<ve;z++){const _=9e3+g*ve+z,T=o.tail?.012+g*.225+B(_)*.045:.004+(g+B(_)*.65)/oe*.85,I=Math.min(.98,T+(o.tail?.43:.12)+B(_+1)*(o.tail?.16:.14)),ie=z*Math.PI*2/ve+(o.tail?g*.025:g*.37)+(B(_+2)-.5)*.08,l=[];for(let A=0;A<7;A++){const R=A/6,G=F.lerp(T,I,R),K=ie+(B(_+3)-.5)*Math.sin(Math.PI*R)*.12-(o.tail?(Math.sin(G*5.3)*1.15+G*2.4)/9:0),ne=k(G,K),te=D.getPoint(G).addScaledVector(ne,p(G,K)*(o.tail?.76+.265*F.smoothstep(R,0,.75):.86+.145*F.smoothstep(R,0,.42))+(o.tail?.0015+.003*F.smoothstep(T,.35,.65):.0012)*Math.sin(Math.PI*R));if(o.tail){const me=new N().crossVectors(ne,D.getTangent(G)).normalize();te.addScaledVector(me,(B(_+8)-.5)*.018*Math.pow(Math.sin(Math.PI*R),2)),te.addScaledVector(ne,.003*Math.pow(R,2)*Math.sin(Math.PI*R))}A===0&&g===0&&te.addScaledVector(D.getTangent(G),-(o.tail?.004:.002)),l.push(te)}m(new Be(l,!1,"centripetal"),(o.tail?.026+.023*F.smoothstep(T,.35,.65):.0038)*(.75+B(_+5)*.5),o.tail?.6:.65,o.tail?36:16,o.tail?16:12,1,T,I,4,_),re++}if(o.tail)for(let g=0;g<8;g++){const z=g>=5,_=15e3+g,T=(z?.66:.58)+B(_)*.09,I=(z?.86:.89)+B(_+1)*(z?.07:.105),ie=z?((g-5)*2+1)*Math.PI*2/5+.3:g*Math.PI*2/5+.14,l=[];for(let A=0;A<9;A++){const R=A/8,G=F.lerp(T,I,R),K=ie-(Math.sin(G*5.3)*1.15+G*2.4)/9+(B(_+7)-.5)*.35*Math.pow(R,2),ne=k(G,K),te=new N().crossVectors(ne,D.getTangent(G)).normalize(),me=Math.pow(R,1.75),W=D.getPoint(G).addScaledVector(ne,p(G,K)*(.8+.22*F.smoothstep(R,0,.65))+(z?.036+B(_+4)*.028:.026+B(_+4)*.026)*me);W.addScaledVector(te,(B(_+2)-.5)*(z?.11:.085)*me).addScaledVector(D.getTangent(G),(.002+B(_+5)*.028)*me),z&&(W.addScaledVector(te,.012*Math.pow(Math.sin(Math.PI*R),2)-.015*Math.pow(R,4)),W.addScaledVector(D.getTangent(G),-.032*Math.pow(R,5))),l.push(W)}m(new Be(l,!1,"centripetal"),z?.016+B(_+3)*.005:.023+B(_+3)*.006,.65,z?24:36,z?12:16,1,T,I,5,_),L++}const se=o.tail?4:10,ue=o.tail?12:16;for(let g=0;g<se;g++)for(let z=0;z<ue;z++){const T=g*ue+z+1+(o.tail?0:130),I=Math.max(.006,(o.tail?.025:.012)+(g+(B(T)-.25)*.95)/se*(o.tail?.845:.765)),ie=z*2.3999632297+g*1.37+(B(T+5)-.5)*.85,l=o.tail?F.smoothstep(I,.035,.25):1,A=((o.tail?.065:.095)+B(T+7)*(o.tail?.13:.18))*(.72+.28*l),R=Math.min(1,I+A),G=(o.tail?.0012:.0055)*(.45+B(T+11))*(.55+.45*l),K=[];for(let W=0;W<5;W++){const be=W/4,Se=F.lerp(I,R,be);let Ce=ie+Math.sin(be*Math.PI*(.55+B(T+3)*.45))*(B(T+13)-.3)*.85;if(o.tail){const Fe=Math.round(ie/(Math.PI/3))*(Math.PI/3)+(B(T+37)-.5)*.16;Ce=F.lerp(Ce,Fe,F.smoothstep(Se,.78,.98)*F.smoothstep(be,.35,1)*.85)}const qe=k(Se,Ce),Te=D.getPoint(Se),Ie=F.smoothstep(be,0,.32);Te.addScaledVector(qe,p(Se,Ce)*(o.tail?.92+.045*Ie:.82+.15*Ie)+G*Math.sin(be*Math.PI*.65)*Ie);const Ue=new N().crossVectors(D.getTangent(Se),qe).normalize();Te.addScaledVector(Ue,(B(T+17)-.5)*(o.tail?.003:.0065)*be*be*(.4+.6*l)),be>.5&&(Te.y-=Math.pow((be-.5)*2,2)*(o.tail?.002:.015)),W===4&&g>=se-2&&(Te.addScaledVector(D.getTangent(R),(o.tail?.004:.018)*(.35+B(T+23))),Te.addScaledVector(Ue,(B(T+31)-.5)*(o.tail?.003:.014))),K.push(Te)}const ne=new Be(K,!1,"centripetal"),te=B(T+101)>.78,me=(o.tail?te?.0045:.0018:te?.002:.0012)*(.55+B(T+19)*.9);m(ne,me,.86,te?14:12,te?8:6,1,I,R,1,T),X++;for(let W=0;W<(B(T+73)>(o.tail?.8:.38)?1:0);W++){const be=o.tail?F.lerp(ie,Math.round(ie/(Math.PI/3))*(Math.PI/3),F.smoothstep(R,.78,.98)*.85):ie,Se=K.slice(2).map((qe,Te)=>qe.clone().addScaledVector(k(F.lerp(I,R,.5+Te*.25),be+(B(T+W+81)-.5)*.7),((o.tail?8e-4:5e-4)+B(T+W+58)*(o.tail?.0015:.0012))*Te)),Ce=Se[2].clone().addScaledVector(ne.getTangent(1),(o.tail?.004:.003)*(.3+B(T+W+29)*1.2));Se.push(Ce),m(new Be(Se),(o.tail?32e-5:24e-5)*(.5+B(T+W+91)),1,10,5,1,(I+R)*.5,Math.min(1,R+.03),2,T+W),ee++}}const le=new et;for(const[g,z,_]of[["position",M,3],["normal",E,3],["furTangent",q,3],["uv",j,2],["furLayer",O,1],["skinWeight",S,4],["furTone",U,1],["furStrand",Y,1],["furKind",H,1],["furSeed",Me,1]])le.setAttribute(g,new Ae(z,_));le.setAttribute("skinIndex",new lt(Z,4)),le.setIndex(Q),le.computeVertexNormals();const de=le.attributes.normal,xe=new Map;for(let g=0;g<M.length/3;g++){const z=[Math.round(M[g*3]*1e7),Math.round(M[g*3+1]*1e7),Math.round(M[g*3+2]*1e7),H[g]].join(",");let _=xe.get(z);_||(_={n:new N,ids:[]},xe.set(z,_)),_.n.add(new N().fromBufferAttribute(de,g)),_.ids.push(g)}for(const g of xe.values()){g.n.normalize();for(const z of g.ids)de.setXYZ(z,g.n.x,g.n.y,g.n.z)}let ye=0,pe=0;for(let g=0;g<M.length/3;g++)if(H[g]>=4&&Y[g]>.15&&Y[g]<.85&&Math.sin(j[g*2]*Math.PI*2)>.7){const z=new N(M[g*3],M[g*3+1],M[g*3+2]).sub(D.getPoint(U[g])),_=D.getTangent(U[g]);z.addScaledVector(_,-z.dot(_)),new N().fromBufferAttribute(de,g).dot(z)>=0?ye++:pe++}for(let g=0;g<M.length/3;g++)if(H[g]>0){const z=new N(M[g*3],M[g*3+1],M[g*3+2]).sub(D.getPoint(U[g])),_=D.getTangent(U[g]);z.addScaledVector(_,-z.dot(_)).normalize();const T=H[g]===3?.95:H[g]>=4?o.tail?.88-F.smoothstep(Y[g],.08,.55)*.45:.85:.22+(1-F.smoothstep(Y[g],.12,.52))*.68,I=new N().fromBufferAttribute(de,g).lerp(z,T).normalize();de.setXYZ(g,I.x,I.y,I.z)}let $=0,ge=0;for(let g=0;g<M.length/3;g++)if(H[g]===0&&U[g]>.02&&U[g]<.98){const z=new N(M[g*3],M[g*3+1],M[g*3+2]).sub(D.getPoint(U[g]));new N().fromBufferAttribute(de,g).dot(z)>=0?$++:ge++}const ze={coreOutward:$,coreInward:ge,clumpOutward:ye,clumpInward:pe},Pe=new Re({name:o.name,side:De,alphaToCoverage:!0,uniforms:{uTailSheen:e.tailSheen||{value:1},uFill:e.fill||{value:.11},uDebugKind:{value:-1},uSurfaceGlow:e.surfaceGlow,uCoolTone:e.coolTone||{value:0},uHeight:{value:a},uLight:{value:t},uTime:e.time,uLength:e.length,uWind:e.wind,uRim:e.rim,uFurLength:{value:o.length}},vertexShader:`
   #include <common>
   #include <skinning_pars_vertex>
   attribute float furLayer,furTone,furStrand,furKind,furSeed;attribute vec3 furTangent;
   uniform float uTime,uLength,uWind,uFurLength;
   varying vec2 vUV;varying float vLayer,vTone,vStrand,vKind,vSeed;varying vec3 vN,vV,vT,vCoatPosition;
   void main(){
    #include <skinbase_vertex>
    #include <beginnormal_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
    #include <begin_vertex>
    float reach=uFurLength*uLength*(furKind>.5?.42:1.);
    transformed+=normal*furLayer*reach+furTangent*reach*furLayer*furLayer*.55;
    #include <skinning_vertex>
    transformed.x+=sin(uTime*1.6+position.y*15.)*reach*.16*(furLayer*furLayer+furStrand*furStrand*.3)*uWind;
    #include <project_vertex>
    vCoatPosition=position;vUV=uv;vLayer=furLayer;vTone=furTone;vStrand=furStrand;vKind=furKind;vSeed=furSeed;vN=normalize(transformedNormal);vV=-mvPosition.xyz;
    vT=normalize(normalMatrix*(bindMatrixInverse*skinMatrix*bindMatrix*vec4(furTangent,0.)).xyz);
   }`,fragmentShader:`
   uniform float uTailSheen;uniform float uFill;uniform float uDebugKind;uniform sampler2D uHeight;uniform vec3 uLight;uniform float uSurfaceGlow,uRim,uCoolTone;
   varying vec2 vUV;varying float vLayer,vTone,vStrand,vKind,vSeed;varying vec3 vN,vV,vT,vCoatPosition;
   void main(){
    if(uDebugKind>=0.&&abs(vKind-uDebugKind)>.25)discard;
    vec2 sampleUV=vUV*vec2(vKind>.5?1.4:5.,vKind>.5?3.:.75)-vec2(0.,vLayer*.012);
    float h=texture2D(uHeight,sampleUV).r;
    float coverage=1.;
    if(vLayer>.001){float threshold=pow(vLayer,2.25);float aa=clamp(fwidth(h)*.5,.012,.08);coverage=smoothstep(threshold-aa,threshold+aa,h);if(coverage<.01)discard;}
    // Fade the last third into fine coverage instead of exposing a hard blade cap.
    ${o.tail?"if(vKind>3.5){coverage*=smoothstep(.015,.12,vStrand)*(1.-smoothstep(vKind>4.5?.82:.62,1.,vStrand));if(coverage<.02)discard;}":""}
    // Medium locks retain a continuous central surface.
    vec3 N=normalize(vN),V=normalize(vV),T=normalize(vT),L=normalize(mat3(viewMatrix)*uLight),H=normalize(L+V);
    if(!gl_FrontFacing)N=-N;
    // Derivative-filtered fibers alter both shading and micro-normal direction.
    // Their pattern follows the material coordinates, so it stays on the fur.
    float phase=vUV.x*(vKind>.5?155.:1700.)+sin(vUV.y*19.+vSeed*6.)*1.2;
    float secondaryPhase=phase*.731+sin(vUV.y*53.+vSeed*4.)*2.;
    float envelope=.60+.40*sin(vUV.x*210.+vUV.y*49.+vSeed*5.);
    float wave=(sin(phase)*.65+sin(secondaryPhase)*.35)*envelope/(1.+fwidth(phase)*fwidth(phase));
    vec3 B=cross(T,N);B/=max(length(B),.001);
    N=normalize(N+B*wave*(vKind>.5?.045:.030));
    // Charcoal coloration follows strand progress with fine uneven transitions.
    float tone=vTone+(vKind>.5?(vSeed-.5)*.035:0.);
    ${o.tail?`// Uneven pigment ends follow each lock, rather than a ring around the coat.
    float pigmentFlow=sin(dot(vCoatPosition,vec3(61.,0.,43.))+vTone*12.);
    tone+=pigmentFlow*.010*uTailSheen*sin(clamp(vTone,0.,1.)*3.141593);`:""}
    float darkTip=smoothstep(${o.tail?".30,.66":".51,.91"},tone);
    vec3 lightBase=mix(vec3(.88,.855,.805),vec3(.76,.89,1.02),uCoolTone);vec3 base=mix(lightBase,${o.tail?"mix(vec3(.039,.045,.053),vec3(.033,.040,.051),uTailSheen)":"vec3(.048,.057,.073)"},darkTip);
    float nl=dot(N,L);float tl=dot(T,L);
    float strandDiffuse=sqrt(max(0.,1.-tl*tl));
    float wrap=pow(clamp(.5+.5*nl,0.,1.),1.5);
    float lit=mix(smoothstep(.16,.78,wrap),strandDiffuse,vKind>2.5&&vKind<3.5?.30:(vKind<.5||vKind>3.5)?.25:.25);
    // Local attachment occlusion approximation, not a screen-space AO pass.
    float attachmentShade=mix(.80,1.,smoothstep(0.,.16,vTone));
    float rootShade=(vKind>3.5?.94:vKind>2.5?mix(.95,.98,smoothstep(.05,.6,vStrand)):vKind>.5?mix(.86,.96,smoothstep(.05,.65,vStrand)):.94)*attachmentShade;
    float fiber=1.+(vKind>3.5?.018:vKind>.5?.023:.025)*wave;
    if(vKind>3.5)fiber*=mix(1.,.86+.14*pow(.5+.5*sin(vUV.x*6.283185),.75),smoothstep(.08,.45,vStrand));
    // Broad, directional valleys prevent the core reading as a uniform tube.
    float groove=vKind<.5?(.91+.09*cos(vUV.x*56.54867+sin(vTone*5.3)*1.15+vTone*2.4)):1.;

    float undercoatShade=vKind<.5?mix(.92,1.,pow(vLayer,.65)):1.;
    vec3 col=base*groove*mix(vec3(.48,.53,.61),vec3(1.02,1.,.96),lit)*rootShade*fiber*undercoatShade*mix(.96,1.02,vSeed);
    float th=clamp(dot(T,H),-1.,1.);
    float anis=pow(sqrt(max(0.,1.-th*th)),32.)*smoothstep(-.1,.3,dot(N,L));
    col+=mix(vec3(.80,.82,.86),vec3(.13,.16,.21),darkTip)*anis*.025;
    float broadSheen=pow(sqrt(max(0.,1.-th*th)),10.)*smoothstep(-.12,.5,dot(N,L));
    ${o.tail?`// Two tangent-shifted lobes separate soft coat sheen from the narrower fiber response.
    vec3 sheenT=normalize(T+N*.16);
    float shiftedTH=clamp(dot(sheenT,H),-1.,1.);
    float fiberSheen=pow(max(0.,1.-shiftedTH*shiftedTH),28.);
    float lightGate=smoothstep(-.12,.50,nl);
    float lockFacing=pow(max(dot(N,H),0.),1.5);
    float lockVariation=mix(.88,1.10,vSeed);
    vec3 oldSheen=vec3(.21,.23,.27)*broadSheen*.42*pow(max(dot(N,H),0.),2.);
    vec3 newSheen=vec3(.20,.245,.31)*(broadSheen*.24+fiberSheen*lightGate*.65)*lockFacing*lockVariation;
    col+=mix(oldSheen,newSheen,uTailSheen)*darkTip;`:"col+=vec3(.21,.23,.27)*broadSheen*.42*pow(max(dot(N,H),0.),2.)*darkTip;"}
    // Broad back/sky reflection preserves readable black locks in rear views.
    vec3 skyL=normalize(mat3(viewMatrix)*vec3(.42,.58,-.70)),skyH=normalize(skyL+V);
    float skyTH=clamp(dot(T,skyH),-1.,1.);
    float skySheen=pow(sqrt(max(0.,1.-skyTH*skyTH)),9.)*pow(max(dot(N,skyH),0.),2.);
    col+=vec3(.34,.37,.42)*skySheen*uFill*${o.tail?"mix(1.12,1.04,uTailSheen)":"1.12"}*darkTip;
    ${o.tail?`float skyShiftTH=clamp(dot(normalize(T+N*.12),skyH),-1.,1.);
    float skyFiber=pow(max(0.,1.-skyShiftTH*skyShiftTH),24.)*pow(max(dot(N,skyH),0.),1.5);
    col+=vec3(.24,.27,.32)*skyFiber*uFill*.80*darkTip*uTailSheen;`:""}
    float rim=pow(1.-abs(dot(N,V)),3.8);
    float transmission=pow(max(dot(V,-normalize(L+N*.25)),0.),4.);
    col+=base*transmission*.045;
    col+=mix(vec3(.42,.46,.52),vec3(.09,.12,.17),darkTip)*rim*.04*uRim;
    col+=base*uSurfaceGlow*.15*lit*(1.-darkTip);gl_FragColor=vec4(col,coverage);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),_e=new Ge(le,Pe);_e.name=o.name,_e.frustumCulled=!1,_e.userData.normalDiagnostics=ze,_e.userData.furStats={locks:X,wisps:ee,rootTufts:ae,undercoat:V,clumps:re,tipLocks:L,vertices:M.length/3},i.parent.add(_e),_e.bind(n,i.bindMatrix.clone()),u.push(_e)}return r.userData.setVolumeFur=o=>{y.value=o?1:0;for(const w of u)w.visible=o},u}function Do(r){var o,w;const t=new et;t.setIndex(r.index);for(const[h,k]of Object.entries(r.attributes))t.setAttribute(h,k);t.morphAttributes=r.morphAttributes,t.morphTargetsRelative=r.morphTargetsRelative,t.groups=r.groups.map(h=>({...h})),t.setDrawRange(r.drawRange.start,r.drawRange.count),t.boundingBox=((o=r.boundingBox)==null?void 0:o.clone())||null,t.boundingSphere=((w=r.boundingSphere)==null?void 0:w.clone())||null;const e=t.attributes.position,i=t.attributes.normal,n=t.attributes.skinIndex,a=t.attributes.skinWeight,s=new Map,v=h=>[Math.round(e.getX(h)*1e5),Math.round(e.getY(h)*1e5),Math.round(e.getZ(h)*1e5),...Array.from({length:4},(k,p)=>n?n.getComponent(h,p):0),...Array.from({length:4},(k,p)=>a?Math.round(a.getComponent(h,p)*1e3):0)].join(",");for(let h=0;h<e.count;h++){const k=v(h);s.has(k)||s.set(k,[]),s.get(k).push(h)}const c=new Float32Array(e.count*3),d=new N,y=new N,u=new N;for(let h=0;h<e.count;h++){d.fromBufferAttribute(i,h).normalize(),u.set(0,0,0);for(const k of s.get(v(h)))y.fromBufferAttribute(i,k).normalize(),d.dot(y)>.5&&u.add(y);u.normalize().toArray(c,h*3)}return t.setAttribute("outlineNormal",new je(c,3)),t}function Po(r,t){const e={Hair:{color:"#4f627b",scale:1.15},Bangs:{color:"#586d87",scale:1},Cloth:{color:"#6b6477",scale:.85},Up:{color:"#85636b",scale:.55},Down:{color:"#656073",scale:.8},Face:{color:"#a67578",scale:.3}},i=[];r.traverse(c=>{const d=Array.isArray(c.material)?c.material[0]:c.material,y=d==null?void 0:d.name.replace("MI_R2T1XinMd10011","");c.isSkinnedMesh&&e[y]&&i.push({source:c,part:y,mat:d})});const n={value:1.1},a={value:.78},s={value:new we(1,1)},v=[];t.outlineWidth=n,t.outlineOpacity=a;for(const{source:c,part:d,mat:y}of i){const u=e[d],o=["Hair","Bangs"].includes(d),w=new We({name:"CharacterOutline",color:u.color,side:It,map:o?y.map:null,alphaTest:o?.04:0,transparent:!0,opacity:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});w.forceSinglePass=!0,w.onBeforeCompile=m=>{Object.assign(m.uniforms,{uOutlineWidth:n,uOutlineOpacity:a,uOutlineResolution:s,uBrowProjection:t.browProjection,uBrowResolution:t.browResolution}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uOutlineWidth;uniform vec2 uOutlineResolution;attribute vec3 outlineNormal;attribute float outlineWeight;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=outlineNormal;`).replace("#include <project_vertex>",`#include <project_vertex>
vec2 outlineDirection=-vec2(projectionMatrix[0][0]*transformedNormal.x,projectionMatrix[1][1]*transformedNormal.y)*uOutlineResolution;
float outlineLength=length(outlineDirection);
if(outlineLength>.00001)gl_Position.xy+=outlineDirection/outlineLength*(2.*uOutlineWidth*outlineWeight*${u.scale.toFixed(3)}/uOutlineResolution)*gl_Position.w;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
uniform float uOutlineOpacity;uniform sampler2D uBrowProjection;uniform vec2 uBrowResolution;`).replace("#include <map_fragment>",`#ifdef USE_MAP
diffuseColor.a*=smoothstep(.04,.10,texture2D(map,vMapUv).a);
#endif
diffuseColor.a*=uOutlineOpacity;`+(o?`
if(texture2D(uBrowProjection,gl_FragCoord.xy/uBrowResolution).r>.01)discard;`:""))},w.customProgramCacheKey=()=>"character-outline-v82-"+d;const h=Do(c.geometry),k=new Float32Array(h.attributes.position.count);if(k.fill(1),o){const m=y.map.image,b=document.createElement("canvas");b.width=m.width,b.height=m.height;const f=b.getContext("2d",{willReadFrequently:!0});f.drawImage(m,0,0);const P=f.getImageData(0,0,m.width,m.height).data,C=h.attributes.uv;for(let D=0;D<k.length;D++){const x=Math.max(0,Math.min(m.width-1,Math.floor((C.getX(D)%1+1)%1*m.width))),M=Math.max(0,Math.min(m.height-1,Math.floor((C.getY(D)%1+1)%1*m.height))),E=P[(M*m.width+x)*4+3]/255;k[D]=.35+.65*F.smoothstep(E,.04,.3)}}if(h.setAttribute("outlineWeight",new je(k,1)),h.userData.sharedBaseAttributes=!0,d==="Down"&&h.groups.length){const m=h.groups.find(b=>b.materialIndex===0);m&&h.setDrawRange(m.start,m.count),h.clearGroups()}const p=new Ge(h,w);p.name=c.name+"_GameContour",p.userData.outlinePart=d,p.position.copy(c.position),p.quaternion.copy(c.quaternion),p.scale.copy(c.scale),p.bind(c.skeleton,c.bindMatrix.clone()),p.morphTargetDictionary=c.morphTargetDictionary,p.morphTargetInfluences=c.morphTargetInfluences,p.frustumCulled=!1,p.renderOrder=3,c.parent.add(p),v.push(p)}return{meshes:v,width:n,opacity:a,resolution:s,setResolution:(c,d)=>s.value.set(c,d),setEnabled:c=>{for(const d of v)d.visible=c},dispose:()=>{for(const c of v){c.removeFromParent();for(const d of Object.keys(c.geometry.attributes))["outlineNormal","outlineWeight"].includes(d)||c.geometry.deleteAttribute(d);c.geometry.setIndex(null),c.geometry.morphAttributes={},c.geometry.dispose(),c.material.dispose()}}}}function _o(r,t,e,i){const n=r.getObjectByName(t.source),a=n.geometry.attributes,s=a.position,v=a._fur_normal||a.normal,c=[];for(let b=0;b<s.count;b++)s.getY(b)>1.493&&s.getY(b)<1.574&&a._fur_layer.getX(b)<t.minimum+.003&&c.push(b);const d=[],y=[],u=[],o=[],w=[],h=[];for(const b of[-1,1])for(let f=0;f<10;f++){const P=(f-4.5)/4.5,C=new N(b*(.084+P*.012),1.55-f%5*.009,-.012+f%2*.002);let D=-1,x=1/0;for(const S of c){const U=new N().fromBufferAttribute(s,S).distanceToSquared(C);U<x&&(D=S,x=U)}if(D<0)throw Error("Macro lock root missing");const M=new N().fromBufferAttribute(s,D),E=new N().fromBufferAttribute(v,D);E.set(E.x,E.z,-E.y).normalize(),M.addScaledVector(E,.001);const q=new N(b*(.16+P*.3),-.93,.15).normalize(),j=new N().crossVectors(q,E).normalize(),O=.008+.006*(1-Math.abs(P))+f%2*.001,Z=65e-5+35e-5*(1-Math.abs(P));for(let S=0;S<5;S++)for(const[U,Y]of[[S,-1],[S,1],[S+1,-1],[S+1,-1],[S,1],[S+1,1]]){const H=U/5,Me=M.clone().addScaledVector(q,O*H).addScaledVector(E,.0025*Math.sin(Math.PI*H)).addScaledVector(j,Y*Z*(1-H)**.85*(.72+.4*Math.sin(Math.PI*H)));Me.x+=b*.003*H*H,d.push(...Me),y.push(...M);const Q=Math.PI*.0025*Math.cos(Math.PI*H)/O,L=E.clone().addScaledVector(q,-Q).normalize();u.push(...L),o.push((Y+1)/2,H);for(let X=0;X<4;X++)w.push(a.skinIndex.getComponent(D,X)),h.push(a.skinWeight.getComponent(D,X))}}const k=new et;for(const[b,f,P]of[["position",d,3],["clumpRoot",y,3],["normal",u,3],["uv",o,2],["skinWeight",h,4]])k.setAttribute(b,new Ae(f,P));k.setAttribute("skinIndex",new lt(w,4));const p=new Re({name:"EarMacroClumps",side:De,alphaToCoverage:i.samples>0,uniforms:{uEarGroom:i.earGroom,uLight:{value:e},uCoolTone:i.coolTone,uSurfaceGlow:i.surfaceGlow,uLength:i.length},vertexShader:`
 #include <common>
 #include <skinning_pars_vertex>
 attribute vec3 clumpRoot;uniform float uLength;varying vec2 vUV;varying vec3 vN;
 void main(){
 #include <skinbase_vertex>
 #include <beginnormal_vertex>
 #include <skinnormal_vertex>
 #include <defaultnormal_vertex>
 #include <begin_vertex>
 transformed=mix(clumpRoot,transformed,uLength);
 #include <skinning_vertex>
 #include <project_vertex>
 vUV=uv;vN=normalize(transformedNormal);
 }`,fragmentShader:`uniform vec3 uLight;uniform float uEarGroom,uCoolTone,uSurfaceGlow;varying vec2 vUV;varying vec3 vN;
 void main(){float edge=abs(vUV.x*2.-1.),alpha=(1.-smoothstep(.25,.95,edge))*(1.-smoothstep(.65,.99,vUV.y));if(alpha<.02)discard;
 float lighting=.5+.5*dot(normalize(vN),normalize(mat3(viewMatrix)*uLight));vec3 color=mix(mix(vec3(.65,.62,.57),vec3(.58,.64,.71),uCoolTone),mix(vec3(.96,.93,.86),vec3(.92,.96,1.),uCoolTone),.45+.55*lighting);
 color*=mix(.82-.07*uEarGroom,1.,smoothstep(0.,.7,vUV.y))*mix(.94,1.,1.-edge)*(.975+.025*sin(vUV.x*24.+vUV.y*5.));color*=1.+uSurfaceGlow*.10*smoothstep(.45,.95,lighting);gl_FragColor=vec4(color,alpha*.35);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),m=new Ge(k,p);return m.name="EarMacroClumps",m.position.copy(n.position),m.quaternion.copy(n.quaternion),m.scale.copy(n.scale),m.bind(n.skeleton,n.bindMatrix.clone()),m.frustumCulled=!1,m.userData.clumps=20,n.parent.add(m),m}async function Vo(r,t,e,i,n){var C;const a=r.getObjectByName("MI_R2T1XinMd10011Face");if(!(a!=null&&a.isSkinnedMesh))throw Error("Face mesh missing");const s=await new Le().loadAsync("/webgl-projects/wuwanpr/derived/brow_mask.png");s.flipY=!1,s.colorSpace=Ne,s.anisotropy=4;const v=new Qe(1,1,{minFilter:ft,magFilter:ft});v.depthTexture=new it(1,1,st);const c={uMask:{value:s},uID:{value:v.texture},uDepth:{value:v.depthTexture},uInvProjection:{value:new Je},uSize:{value:new we},uFacing:{value:1},uStrength:n.browStrength,uColor:{value:new Xe("#aa8980")}},d=new Re({name:"BrowThroughBangs",transparent:!0,depthTest:!1,depthWrite:!1,side:xt,uniforms:c,vertexShader:`
 #include <common>
 #include <morphtarget_pars_vertex>
 #include <skinning_pars_vertex>
 varying vec2 vUV;
 void main(){
 #include <skinbase_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 #include <project_vertex>
 vUV=uv;
 }`,fragmentShader:`
 uniform sampler2D uMask,uID,uDepth;uniform mat4 uInvProjection;uniform vec2 uSize;uniform vec3 uColor;uniform float uFacing,uStrength;varying vec2 vUV;
 float distanceAt(vec2 uv,float d){vec4 p=uInvProjection*vec4(uv*2.-1.,d*2.-1.,1.);return -p.z/p.w;}
 void main(){
 float mask=texture2D(uMask,vUV).r;if(mask<.005||uFacing<.001||uStrength<.001)discard;
 vec2 uv=gl_FragCoord.xy/uSize;float id=texture2D(uID,uv).r;if(id<.99)discard;
 float gap=distanceAt(uv,gl_FragCoord.z)-distanceAt(uv,texture2D(uDepth,uv).r);
 float hairGate=smoothstep(.0004,.0015,gap)*(1.-smoothstep(.035,.060,gap));
 float alpha=min(.28,pow(mask,1.25)*uFacing*uStrength*hairGate*exp(-max(gap,0.)*18.));if(alpha<.002)discard;
 gl_FragColor=vec4(uColor,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),y=new Ge(a.geometry,d);y.name="BrowThroughBangs",y.position.copy(a.position),y.quaternion.copy(a.quaternion),y.scale.copy(a.scale),y.bind(a.skeleton,a.bindMatrix.clone()),y.morphTargetDictionary=a.morphTargetDictionary,y.morphTargetInfluences=a.morphTargetInfluences,y.frustumCulled=!1,y.renderOrder=1e3,a.parent.add(y);const u=[];r.traverse(D=>{D.isMesh&&D.uuid!==y.uuid&&u.push(D)});const o=new We({color:16777215,side:De}),w=new We({color:0,side:De});o.toneMapped=w.toneMapped=!1;const h=new Map;for(const D of u)if(["MI_R2T1XinMd10011Hair","MI_R2T1XinMd10011Bangs"].includes((C=D.material)==null?void 0:C.name)){const x=new We({color:16777215,map:D.material.map,alphaTest:.04,side:De});x.toneMapped=!1,x.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>","if(texture2D(map,vMapUv).a<.04)discard;")},h.set(D,x)}const k=new we,p=new N,m=new N,b=new N;let f=0;function P(){const D=i();if(D.getWorldPosition(p),r.getObjectByName("Bip001Head").getWorldPosition(m),b.subVectors(p,m).normalize(),c.uFacing.value=F.smoothstep(b.dot(n.faceForward.value),.2,.8),y.visible=n.browStrength.value>0&&c.uFacing.value>0,!y.visible)return;e.getDrawingBufferSize(k),(v.width!==k.x||v.height!==k.y)&&v.setSize(k.x,k.y),c.uSize.value.copy(k),c.uInvProjection.value.copy(D.projectionMatrixInverse);const x=[],M=[];t.traverse(S=>{const U=S;{if(!U.isMesh)return;const Y=Array.isArray(U.material)?U.material:[U.material];U===y||Y.every(H=>H.depthTest===!1)?(M.push({m:U,visible:U.visible}),U.visible=!1):x.push({m:U,material:U.material,visible:U.visible})}});const E=e.getRenderTarget(),q=e.getClearColor(new Xe),j=e.getClearAlpha(),O=t.background,Z=e.shadowMap.enabled;try{for(const{m:S,material:U}of x){const Y=Array.isArray(U)?"":U.name;S.material=["MI_R2T1XinMd10011Hair","MI_R2T1XinMd10011Bangs"].includes(Y)?h.get(S)||o:w}t.background=null,e.shadowMap.enabled=!1,e.setRenderTarget(v),e.setClearColor(0,1),e.clear(),e.render(t,D),f++}finally{for(const S of x)S.m.material=S.material,S.m.visible=S.visible;for(const S of M)S.m.visible=S.visible;t.background=O,e.shadowMap.enabled=Z,e.setClearColor(q,j),e.setRenderTarget(E)}}return{overlay:y,uniforms:c,target:v,prepare:P,hairIDMaterials:h,get preparedFrames(){return f},dispose(){y.removeFromParent(),d.dispose(),s.dispose(),v.dispose(),o.dispose(),w.dispose();for(const D of h.values())D.dispose()}}}class ut{constructor(t,e,i,n,a,s,v){this.browProjection=t,this.outlines=e,this.browOverlay=i,this.earStrands=n,this.earInnerStrands=a,this.earEdgeCards=s,this.earClumps=v}static async create(t,e,i,n,a,s,v){const c=()=>{if(v.abort.signal.aborted)throw yt(t),new Error("WuwaNPR initialization cancelled")};await wo(t),c(),xo(t);const d=await yo(t,e,i,n,s);v.own(()=>d.dispose()),c(),await ko(t),c(),So(t),await bo(t,a,s),c();const y=ht(t,a,s),u=ht(t,a,s,!0),o=Co(t);v.own(()=>{o.original.dispose(),o.refined.dispose()}),await To(t,a,s),c();const w=Po(t,s);v.own(()=>w.dispose());const h=_o(t,y,a,s),k=await Vo(t,e,i,n,s);return v.own(()=>k.dispose()),c(),new ut(d,w,k,y,u,o,h)}prepare(t,e){this.outlines.setResolution(t,e),this.browProjection.prepare(),this.browOverlay.prepare()}}class zo{constructor(t,e,i){ce(this,"mixer");ce(this,"mode","talk");ce(this,"time",64/30);ce(this,"playing",!1);ce(this,"speed",1);ce(this,"head");ce(this,"inverseRestHead");ce(this,"faceRotation",new nt);var n;this.root=t,this.clip=e,this.uniforms=i,this.head=t.getObjectByName("Bip001Head"),this.mixer=new Ht(t),this.mixer.clipAction(e).play(),this.mixer.setTime(0),t.updateMatrixWorld(!0),this.inverseRestHead=((n=this.head)==null?void 0:n.getWorldQuaternion(new nt).invert())??new nt,this.setTime(this.time)}setTime(t){this.evaluate(F.clamp(t,0,this.clip.duration))}update(t){if(!this.playing)return;const e=F.clamp(t,0,.05),i=this.clip.duration>0?(this.time+e*this.speed)%this.clip.duration:0;this.evaluate(i)}evaluate(t){this.time=t,this.mixer.setTime(t),this.root.updateMatrixWorld(!0),this.faceRotation.identity(),this.head&&this.head.getWorldQuaternion(this.faceRotation).multiply(this.inverseRestHead),this.uniforms.faceForward.value.set(0,0,1).applyQuaternion(this.faceRotation),this.uniforms.faceRight.value.set(1,0,0).applyQuaternion(this.faceRotation),this.uniforms.time.value=t}dispose(){this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.root)}}function Uo(r){const t=new TextEncoder,e=[],i=[];let n=0,a=0;const s=Uint32Array.from({length:256},(d,y)=>{let u=y;for(let o=0;o<8;o++)u=u&1?3988292384^u>>>1:u>>>1;return u>>>0});for(const[d,y]of Object.entries(r)){const u=t.encode(d);let o=4294967295;for(const m of y)o=s[(o^m)&255]^o>>>8;o=(o^4294967295)>>>0;const w=new Uint8Array(30+u.length),h=new DataView(w.buffer);h.setUint32(0,67324752,!0),h.setUint16(4,20,!0),h.setUint16(6,2048,!0),h.setUint16(12,33,!0),h.setUint32(14,o,!0),h.setUint32(18,y.length,!0),h.setUint32(22,y.length,!0),h.setUint16(26,u.length,!0),w.set(u,30);const k=new Uint8Array(46+u.length),p=new DataView(k.buffer);p.setUint32(0,33639248,!0),p.setUint16(4,20,!0),p.setUint16(6,20,!0),p.setUint16(8,2048,!0),p.setUint16(14,33,!0),p.setUint32(16,o,!0),p.setUint32(20,y.length,!0),p.setUint32(24,y.length,!0),p.setUint16(28,u.length,!0),p.setUint32(42,n,!0),k.set(u,46),e.push(w,y),i.push(k),n+=w.length+y.length,a+=k.length}const v=new Uint8Array(22),c=new DataView(v.buffer);return c.setUint32(0,101010256,!0),c.setUint16(8,i.length,!0),c.setUint16(10,i.length,!0),c.setUint32(12,a,!0),c.setUint32(16,n,!0),new Blob([...e,...i,v],{type:"application/zip"})}class Ro{constructor(t,e){ce(this,"busy",!1);ce(this,"initial");this.ui=t,this.context=e;const i=document.createElement("section");i.className="section",i.innerHTML=`<h2>视角与输出</h2>
<label>视角预设<select id="output-view"><option value="front">正面全身</option><option value="left">左侧</option><option value="right">右侧</option><option value="back">背面</option><option value="front45">前侧 45°</option><option value="back45">后侧 45°</option><option value="head">头部</option><option value="tail">尾巴近景</option></select></label>
<label>截图长边<select id="output-size"><option value="1280">1280 像素</option><option value="2048">2048 像素</option></select></label>
<div class="row"><button id="output-png">导出 PNG</button><button id="output-six">六角度 ZIP</button></div>
<h2>参数预设</h2><div class="row"><button id="preset-save">保存本机</button><button id="preset-load">读取本机</button></div>
<div class="row"><button id="preset-export">导出 JSON</button><button id="preset-import">导入 JSON</button></div><button id="preset-reset">恢复初始参数</button><input id="preset-file" type="file" accept=".json" class="hidden">
<label>游戏参考<select id="output-reference"><option value="none">隐藏参考</option><option value="front">坐姿正面</option><option value="rear">坐姿侧后方</option></select></label><img id="output-reference-image" alt="游戏角色参考" style="display:none;width:100%">
<p id="output-message" role="status"></p>`,t.query("#panel").appendChild(i),this.initial=this.snapshot();const n=(a,s)=>{t.query(a).onclick=()=>{Promise.resolve().then(s).catch(v=>this.message(String(v)))}};t.query("#output-view").onchange=a=>this.view(a.target.value),n("#output-png",()=>this.exportPNG(Number(t.query("#output-size").value))),n("#output-six",()=>this.exportViews()),n("#preset-save",()=>{localStorage.setItem("wuwanpr-native-settings",JSON.stringify(this.snapshot())),this.message("参数已保存")}),n("#preset-load",()=>{const a=localStorage.getItem("wuwanpr-native-settings")??localStorage.getItem("xinyuehu-native-settings");if(!a)throw new Error("本机尚未保存参数");this.apply(JSON.parse(a)),this.message("参数已恢复")}),n("#preset-export",()=>this.download(new Blob([JSON.stringify(this.snapshot(),null,2)],{type:"application/json"}),"wuwanpr-settings.json")),n("#preset-import",()=>t.query("#preset-file").click()),t.query("#preset-file").onchange=()=>{(async()=>{var s;const a=(s=t.query("#preset-file").files)==null?void 0:s[0];if(a){if(a.size>1048576)throw new Error("参数文件过大");this.apply(JSON.parse(await a.text())),t.query("#preset-file").value=""}})().catch(a=>this.message(String(a)))},n("#preset-reset",()=>this.apply(this.initial)),t.query("#output-reference").onchange=()=>{const a=t.query("#output-reference").value,s=t.query("#output-reference-image");s.style.display=a==="none"?"none":"block",a!=="none"&&(s.src=`/webgl-projects/wuwanpr/references/${a==="front"?"game_seated_front.jpg":"game_side_rear.jpg"}`)},t.listen(window,"keydown",a=>{const s=a,v=a.composedPath()[0];if(this.busy||s.repeat||s.altKey||s.ctrlKey||s.metaKey||v instanceof HTMLElement&&v.matches('input,select,textarea,[contenteditable="true"]'))return;const c={1:"front",2:"left",3:"right",4:"back",h:"head",t:"tail"};if(c[s.key.toLowerCase()])s.preventDefault(),this.view(c[s.key.toLowerCase()]);else if(s.code==="Space")s.preventDefault(),e.setPlaying(!e.playback().playing);else if(s.code==="KeyO"||s.code==="KeyB"){const d=t.query(s.code==="KeyO"?"#outline":"#brow-through");s.preventDefault(),d.checked=!d.checked,d.dispatchEvent(new Event("change"))}})}snapshot(){const t={};for(const i of this.ui.queryAll("#panel input[id],#panel select[id]")){const n=i;n.type!=="file"&&(t[n.id]=n.type==="checkbox"?n.checked:n.value)}const e=this.context.camera();return{version:1,controls:t,playback:this.context.playback(),camera:{position:e.position.toArray(),target:this.context.controls.target.toArray(),zoom:e.zoom,height:e instanceof Ee?e.top-e.bottom:void 0,fov:e instanceof Oe?e.fov:void 0}}}apply(t){if(!this.ui.abort.signal.aborted){if((t==null?void 0:t.version)!==1||!t.controls||!t.camera||!t.playback)throw new Error("不支持的参数文件");if(![...t.camera.position,...t.camera.target,t.camera.zoom,t.playback.time].every(Number.isFinite))throw new Error("参数包含无效数值");this.context.batch(()=>{for(const n of this.ui.queryAll("#panel input[id],#panel select[id]")){const a=n,s=t.controls[a.id];s===void 0||a.type==="file"||(a.type==="checkbox"?a.checked=s===!0:a.value=String(s),a.dispatchEvent(new Event("input",{bubbles:!0})),a.dispatchEvent(new Event("change",{bubbles:!0})))}const e=this.context.camera(),i=t.camera;if(e.position.fromArray(i.position),this.context.controls.target.fromArray(i.target),e.zoom=i.zoom,e instanceof Ee&&i.height){const n=this.ui.host.clientWidth/this.ui.host.clientHeight;e.top=i.height/2,e.bottom=-e.top,e.right=e.top*n,e.left=-e.right}e instanceof Oe&&i.fov&&(e.fov=i.fov),e.lookAt(this.context.controls.target),e.updateProjectionMatrix(),this.context.setTime(t.playback.time),this.context.setPlaying(t.playback.playing),this.context.controls.update(),this.context.render()})}}view(t){const e={front:0,left:-Math.PI/2,right:Math.PI/2,back:Math.PI,front45:Math.PI/4,back45:Math.PI*.75,head:0,tail:Math.PI},i=new N(0,.94,0);let n=2.22;t==="head"&&(i.set(0,1.51,0),n=.63),t==="tail"&&(i.set(0,.7,-.12),n=.85);const a=this.context.camera(),s=e[t]??0;let v=4;a instanceof Ee?(a.top=n/2,a.bottom=-n/2,a.right=n/2*this.ui.host.clientWidth/this.ui.host.clientHeight,a.left=-a.right):v=n/(2*Math.tan(F.degToRad(a.fov/2))),a.zoom=1,a.position.copy(i).add(new N(Math.sin(s)*v,0,Math.cos(s)*v)),this.context.controls.target.copy(i),a.lookAt(i),a.updateProjectionMatrix(),this.context.controls.update(),this.context.render()}async exportPNG(t){if(this.busy)return;this.busy=!0;const{renderer:e,composer:i}=this.context,n=e.getSize(new we),a=e.getPixelRatio(),s=this.snapshot(),v=this.ui.query("#panel"),c=v.inert,d=this.context.controls.enabled;v.inert=!0,this.context.controls.enabled=!1;try{this.context.setPlaying(!1),this.ui.query("#rotate").checked=!1;const y=t/Math.max(n.x,n.y);e.setPixelRatio(1),i.setPixelRatio(1),e.setSize(Math.round(n.x*y),Math.round(n.y*y),!1),i.setSize(Math.round(n.x*y),Math.round(n.y*y)),this.context.render();const u=await new Promise((o,w)=>e.domElement.toBlob(h=>h?o(h):w(new Error("截图生成失败")),"image/png"));this.ui.abort.signal.aborted||this.download(u,"wuwanpr.png")}finally{this.ui.abort.signal.aborted||(e.setPixelRatio(a),i.setPixelRatio(a),e.setSize(n.x,n.y,!1),i.setSize(n.x,n.y),this.apply(s),v.inert=c,this.context.controls.enabled=d),this.busy=!1}}async exportViews(){if(this.busy)return;this.busy=!0;const{renderer:t,composer:e}=this.context,i=this.snapshot(),n=t.getSize(new we),a=t.getPixelRatio(),s=this.ui.query("#panel"),v=s.inert,c=this.context.controls.enabled,d={};s.inert=!0,this.context.controls.enabled=!1;try{this.context.setPlaying(!1),this.ui.query("#rotate").checked=!1,t.setPixelRatio(1),e.setPixelRatio(1);const y=960/Math.max(n.x,n.y),u=Math.round(n.x*y),o=Math.round(n.y*y);t.setSize(u,o,!1),e.setSize(u,o);for(const w of["front","left","right","back","front45","back45"]){if(this.ui.abort.signal.aborted)return;this.view(w);const h=await new Promise((k,p)=>t.domElement.toBlob(m=>m?k(m):p(new Error("截图生成失败")),"image/png"));d[w+".png"]=new Uint8Array(await h.arrayBuffer())}d["settings.json"]=new TextEncoder().encode(JSON.stringify(i,null,2)),this.ui.abort.signal.aborted||this.download(Uo(d),"wuwanpr-views.zip")}finally{this.ui.abort.signal.aborted||(t.setPixelRatio(a),e.setPixelRatio(a),t.setSize(n.x,n.y,!1),e.setSize(n.x,n.y),this.apply(i),s.inert=v,this.context.controls.enabled=c),this.busy=!1}}message(t){this.ui.query("#output-message").textContent=t}download(t,e){const i=URL.createObjectURL(t),n=document.createElement("a");n.href=i,n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(i),1e4)}}function No(r){return{samples:r,hairPolish:{value:.65},earPanelRefine:{value:1},earGroom:{value:.8},tailSheen:{value:1},length:{value:1},wind:{value:0},clothNormalSoft:{value:1},clothDepth:{value:.8},metalDetail:{value:.75},surfaceGlow:{value:.65},skinNormalDetail:{value:.2},skinGlow:{value:.45},gemGlow:{value:.4},fabricSheen:{value:.65},metalEnv:{value:1},skinWarmth:{value:.8},hairShadow:{value:.2},fill:{value:.11},rim:{value:1},grade:{value:1},coolTone:{value:0},time:{value:0},faceForward:{value:new N(0,0,1)},faceRight:{value:new N(1,0,0)},browContour:{value:.25},eyeContour:{value:.45},eyeThrough:{value:0},bangsTranslucency:{value:0},browStrength:{value:0},browViewWeight:{value:1},browProjection:{value:null},browResolution:{value:new we(1,1)},eyeContourDepth:{value:null},contourInvProjection:{value:new Je},outlineWidth:{value:1.1},outlineOpacity:{value:.78}}}async function Fo(r,t){let e=r.host.clientWidth,i=r.host.clientHeight;const n=globalThis.devicePixelRatio;let a=null;r.onResize(()=>{e=r.host.clientWidth,i=r.host.clientHeight});const s=l=>r.requestFrame(l),v=new Wt({antialias:!0,preserveDrawingBuffer:!0});v.setPixelRatio(Math.min(n,2)),v.setSize(e,i),v.outputColorSpace=$e,v.toneMapping=Ot,r.root.appendChild(v.domElement),v.shadowMap.enabled=!0,v.shadowMap.type=Xt,v.info.autoReset=!1,r.own(()=>{v.dispose(),v.forceContextLoss()});const c=new $t;c.background=null,r.own(()=>yt(c));const d=co(),y=d.uniforms;c.add(d.mesh);let u=new Ee(-1,1,1,-1,.01,30);const o=new Yt(u,v.domElement);r.own(()=>o.dispose());const w=new Qe(e,i,{type:gt});w.samples=Math.min(4,v.capabilities.maxSamples),w.depthTexture=new it(e,i,st);const h=new Jt(v,w),k=new Qt(c,u);h.addPass(k);const p=fo(u);h.addPass(p);const m=new eo(new we(e,i),.28,.55,.76);m.highPassUniforms.smoothWidth.value=.15,h.addPass(m);const b=po(u,()=>p.uniforms.tDepth.value);h.addPass(b),h.addPass(new to);const f=mo();f.enabled=!0,h.addPass(f),h.setSize(e,i),r.own(()=>{for(const l of h.passes)l.dispose();h.dispose()}),r.own(()=>{for(const l of Object.values(b.uniforms))l.value instanceof bt&&!l.value.isRenderTargetTexture&&l.value.dispose()});const P=new N(-.47,.52,.8).normalize(),C=No(w.samples),D=new Kt(16777215,1);D.castShadow=!0,D.target.position.set(0,1.4,0),c.add(D,D.target),D.shadow.mapSize.set(1024,1024),Object.assign(D.shadow.camera,{left:-.55,right:.55,top:.55,bottom:-.55,near:.1,far:6}),D.shadow.bias=-4e-5,D.shadow.normalBias=5e-4,D.shadow.radius=1.25;const x=await ct.load(l=>{r.query("#loadtext").textContent="加载角色 "+l+"%",t==null||t(10+l*.35)},r.abort.signal),M=x.root;c.add(M);const E=await ut.create(M,c,v,()=>u,P,C,r);t==null||t(80);const{outlines:q,earInnerStrands:j,earEdgeCards:O,earClumps:Z}=E,S=x.clips[0];if(!S)throw new Error("WuwaNPR animation clip missing");const U=new zo(M,S,C);r.own(()=>U.dispose());let Y=U.time,H=U.playing;const Me=[];M.traverse(l=>{l.isMesh&&Me.push(l)});const Q={seek:r.query("#seek"),clock:r.query("#clock"),play:r.query("#play"),speed:r.query("#speed"),rotate:r.query("#rotate")},L=new we;let X=0,ee=!1;function ae(l){X++;try{return l()}finally{X--,!X&&ee&&V()}}function V(){if(X){ee=!0;return}ee=!1,d.setSize(e,i),D.position.copy(P).multiplyScalar(3).add(D.target.position),v.info.reset(),v.getDrawingBufferSize(L),f.uniforms.resolution.value.set(1/L.x,1/L.y),E.prepare(L.x/v.getPixelRatio(),L.y/v.getPixelRatio()),h.render()}function re(){Q.seek.value=String(Y/S.duration*1e3),Q.clock.textContent=`${Y.toFixed(1)} / ${S.duration.toFixed(1)} s`,Q.play.textContent=H?"暂停":"播放"}function B(l){Y=Math.max(0,Math.min(S.duration,l)),U.setTime(Y),V(),re()}function he(l){let A=2.22,R=new N(0,.94,0),G=new N(0,.94,4);l==="close"&&(A=.85,R.set(0,1.4,0),G.set(0,1.4,4)),l==="fur"&&(A=.38,R.set(-.21,1.3,0),G.set(-.21,1.3,4)),l==="angle"&&G.set(2,1.1,3.7),e<760&&l==="full"&&(A=2.55);const K=e/i;if(u instanceof Oe){u.aspect=K;const ne=A/(2*Math.tan(F.degToRad(u.fov)/2));G.sub(R).normalize().multiplyScalar(ne).add(R)}u instanceof Ee&&(u.left=-A*K/2,u.right=A*K/2,u.top=A/2,u.bottom=-A/2),u.zoom=1,u.updateProjectionMatrix(),u.position.copy(G),o.minZoom=.4,o.maxZoom=5,o.target.copy(R),o.update();for(const ne of r.queryAll("[data-view]"))ne.classList.toggle("active",ne.dataset.view===l);V()}let J=!1;o.addEventListener("change",()=>{J||V()});for(const l of r.queryAll("[data-view]"))l.onclick=()=>he(l.dataset.view);r.query("#play").onclick=()=>{H=!H,re()},r.query("#seek").oninput=l=>{H=!1,B(+l.target.value/1e3*S.duration)},r.query("#action").onchange=()=>{r.query("#action").value="talk"};function oe(){const l=r.query("#fur").checked;M.userData.setVolumeFur(l&&r.query("#volume-fur").checked),Z.visible=l,j.mesh.visible=l;for(const A of Me)["Original_64_Layer_Fur","MI_R2T1XinMd10011FurCards","EarGroomedStrands"].includes(Array.isArray(A.material)?A.material[0].name:A.material.name)&&(A.visible=l);V()}r.query("#fur").onchange=oe,r.query("#length").oninput=l=>{C.length.value=+l.target.value,V()},r.query("#wind").onchange=l=>C.wind.value=l.target.checked?1:0,r.query("#light").oninput=l=>{const A=F.degToRad(+l.target.value);P.set(Math.sin(A),.52,Math.cos(A)).normalize(),V()},r.onResize(()=>ae(()=>{v.setSize(e,i),h.setSize(e,i);const l=e/i;if(u instanceof Oe)u.aspect=l;else{const A=u.top-u.bottom;u.left=-A*l/2,u.right=A*l/2}u.updateProjectionMatrix(),V()})),B(Y),he("full"),r.query("#status").textContent="材质与光影校准 · 物理已暂停",r.query("#loading").classList.add("hidden");let ve=performance.now(),se=0,ue=0;const le=1e3/24,de=100;function xe(l){Y=(Y+l*Number(Q.speed.value))%S.duration,U.evaluate(Y)}function ye(l){s(ye);const A=Math.min((l-ve)/1e3,.05);if(ve=l,globalThis.document.hidden||a!=null&&a.busy)return;J=!0;let R=!1;d.dynamic&&(d.update(A),l-ue>le&&(R=!0,ue=l)),o.autoRotate=Q.rotate.checked,o.autoRotateSpeed=.55,o.autoRotate&&(o.update(),R=!0),H&&(xe(A),R=!0,l-se>de&&(re(),se=l)),J=!1,R&&V()}s(ye);let pe=null,$=.11,ge=.8;const ze={game:["#0b131b","#36545c",1,.8,.1],studio:["#101624","#29394f",1,1,.12],day:["#9aa9bd","#e0e6ed",1,.6,.06],warm:["#20151c","#624739",1,.85,.1],original:["#dfe3ea","#dfe3ea",0,.25,0]};r.query("#environment").onchange=l=>{const A=l.target.value==="game";A&&pe===null&&(pe=P.clone(),$=C.fill.value,ge=C.skinWarmth.value),A?(C.coolTone.value=1,C.fill.value=.18,C.skinWarmth.value=.55,P.set(-.35,.75,.56).normalize()):(C.coolTone.value=0,pe&&(P.copy(pe),C.fill.value=$,C.skinWarmth.value=ge,pe=null)),r.query("#fill").value=String(C.fill.value),r.query("#skin-warmth").value=String(C.skinWarmth.value);const R=ze[l.target.value];y.top.value.set(R[0]),y.bottom.value.set(R[1]),C.grade.value=R[2],C.rim.value=R[3],r.query("#rim").value=String(R[3]),m.strength=Math.max(R[4],.28),r.query("#bloom-strength").value=String(m.strength),V()},r.query("#surface-glow").oninput=l=>{C.surfaceGlow.value=+l.target.value,V()},r.query("#tail-sheen").oninput=l=>{C.tailSheen.value=+l.target.value,V()},r.query("#skin-normal-detail").oninput=l=>{C.skinNormalDetail.value=+l.target.value,V()},r.query("#skin-glow").oninput=l=>{C.skinGlow.value=+l.target.value,V()},r.query("#skin-warmth").oninput=l=>{C.skinWarmth.value=+l.target.value,V()},r.query("#rim").oninput=l=>{C.rim.value=+l.target.value,V()};const Pe=r.query("#panel");e<760&&(Pe.classList.add("hidden"),r.query("#toggle").textContent="光影设置"),r.query("#toggle").onclick=l=>{Pe.classList.toggle("hidden"),l.target.textContent=Pe.classList.contains("hidden")?"光影设置":"收起设置"},r.query("#volume-fur").onchange=oe,r.query("#edge-aa").onchange=l=>{f.enabled=l.target.checked,V()},r.query("#fabric-sheen").oninput=l=>{C.fabricSheen.value=+l.target.value,V()},r.query("#metal-env").onchange=l=>{C.metalEnv.value=l.target.checked?1:0,V()},r.query("#fill").oninput=l=>{C.fill.value=+l.target.value,V()};const _e=()=>{const l=r.query("#post").checked;b.enabled=l,m.enabled=l&&r.query("#bloom-enabled").checked,p.enabled=l,V()};r.query("#post").onchange=_e,r.query("#bloom-enabled").onchange=_e,r.query("#bloom-threshold").oninput=l=>{m.threshold=+l.target.value,V()},r.query("#bloom-radius").oninput=l=>{m.radius=+l.target.value,V()},r.query("#bloom-strength").oninput=l=>{m.strength=+l.target.value,V()},r.query("#grade-strength").oninput=l=>{b.uniforms.amount.value=+l.target.value,V()},r.query("#ao-strength").oninput=l=>{p.uniforms.strength.value=+l.target.value,V()},r.query("#exposure").oninput=l=>{b.uniforms.exposure.value=+l.target.value,V()},r.query("#outline-width").oninput=l=>{q.width.value=+l.target.value,V()},r.query("#outline-opacity").oninput=l=>{q.opacity.value=+l.target.value,V()},r.query("#outline").onchange=l=>{q.setEnabled(l.target.checked),V()},r.query("#hair-shadow").onchange=l=>{C.hairShadow.value=l.target.checked?.2:0,V()};const g=r.query("#film-strength");g.disabled=!b.uniforms.filmStrength,g.oninput=l=>{b.uniforms.filmStrength&&(b.uniforms.filmStrength.value=+l.target.value,V())},r.query("#edge-aa").checked=f.enabled,r.query("#exposure").value=String(b.uniforms.exposure.value),r.query("#ao-strength").value=String(p.uniforms.strength.value),r.query("#bloom-strength").value=String(m.strength);function z(l){const A=u,R=A.position.clone().sub(o.target),G=A instanceof Ee?(A.top-A.bottom)/A.zoom:2*R.length()*Math.tan(F.degToRad(A.fov)/2)/A.zoom;u=l?new Oe(28,e/i,.01,30):new Ee(-G*e/i/2,G*e/i/2,G/2,-G/2,.01,30),l&&R.normalize().multiplyScalar(G/(2*Math.tan(F.degToRad(14)))),u.position.copy(o.target).add(R),u.lookAt(o.target),u.updateProjectionMatrix(),o.object=u,k.camera=u,p.setCamera(u),o.update(),V()}r.query("#perspective").onchange=l=>z(l.target.checked),r.query("#gem-glow").oninput=l=>{C.gemGlow.value=+l.target.value,V()},r.query("#brow-through").onchange=l=>{C.bangsTranslucency.value=l.target.checked?+r.query("#brow-strength").value:0,V()},r.query("#brow-strength").oninput=l=>{C.bangsTranslucency.value=r.query("#brow-through").checked?+l.target.value:0,V()},r.query("#cloth-depth").oninput=l=>{C.clothDepth.value=+l.target.value,V()},r.query("#metal-detail").oninput=l=>{C.metalDetail.value=+l.target.value,V()},r.query("#eye-through").oninput=l=>{C.eyeThrough.value=+l.target.value,V()};const _=r.query("#environment");_.value="game",_.dispatchEvent(new Event("change")),r.query("#background-style").onchange=l=>{d.uniforms.style.value=l.target.value==="starfield"?1:0,V()},r.query("#background-motion").onchange=l=>{d.uniforms.motion.value=+l.target.checked,V()},r.query("#background-strength").oninput=l=>{d.uniforms.strength.value=+l.target.value,V()},r.query("#cloth-normal-soft").oninput=l=>{C.clothNormalSoft.value=+l.target.value,V()},r.query("#eye-contour").oninput=l=>{C.eyeContour.value=+l.target.value,V()};const T=r.query("#brow-contour"),I=r.query("#brow-compare");let ie=+T.value;return T.oninput=l=>{C.browContour.value=+l.target.value;const A=C.browContour.value>0;I.textContent=A?"暂时关闭眉形":"恢复眉形",I.setAttribute("aria-pressed",String(A)),V()},I.onclick=()=>{const l=+T.value;l>0?(ie=l,T.value="0"):T.value=String(ie||.25),T.dispatchEvent(new Event("input"))},r.query("#ear-groom").oninput=l=>{C.earGroom.value=+l.target.value,V()},r.query("#ear-edge-cards").checked=O.report.visible,r.query("#ear-edge-cards").onchange=l=>{O.setVisible(l.target.checked),V()},r.query("#ear-edge-refine").onchange=l=>{O.setRefined(l.target.checked),C.earPanelRefine.value=+l.target.checked,V()},r.query("#hair-polish").oninput=l=>{C.hairPolish.value=+l.target.value,V()},r.own(()=>{d.dispose(),D.shadow.dispose()}),a=new Ro(r,{renderer:v,composer:h,controls:o,camera:()=>u,render:V,batch:ae,playback:()=>({time:Y,playing:H}),setTime:B,setPlaying:l=>{H=l,re()}}),t==null||t(100),{renderer:v,get camera(){return u},render:V,controls:o}}class Go{constructor(){ce(this,"controls",null);ce(this,"scene",null);ce(this,"generation",0)}getStatsSource(){var e;const t=(e=this.scene)==null?void 0:e.renderer;return t?{kind:"three",renderer:t}:null}async init(t,e){this.destroy();const i=this.generation,n=new lo(t);this.controls=n;try{const a=await Fo(n,e);i===this.generation&&(this.scene=a)}catch(a){if(n.dispose(),i!==this.generation)return;throw this.controls=null,a}}resize(){var t;(t=this.controls)==null||t.resize()}setDebugVisible(t){var e;(e=this.controls)==null||e.setVisible(t)}getStats(){var e;const t=(e=this.scene)==null?void 0:e.renderer.info;return{memory:t?t.memory.geometries+t.memory.textures:0,drawCalls:(t==null?void 0:t.render.calls)??0}}captureScreenshot(){return this.scene?(this.scene.render(),this.scene.renderer.domElement.toDataURL("image/png")):""}destroy(){var t;this.generation++,(t=this.controls)==null||t.dispose(),this.controls=null,this.scene=null}}export{Go as WuwaNPRWork};
