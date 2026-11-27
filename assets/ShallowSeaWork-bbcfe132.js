var na=Object.defineProperty;var ra=(s,t,r)=>t in s?na(s,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):s[t]=r;var C=(s,t,r)=>(ra(s,typeof t!="symbol"?t+"":t,r),r);import{P as sa,c as Dt,d as kt}from"./ProjectRuntime-f45965c9.js";import{_ as la,c as ca,e as ua,U as da,f as d,h as R,F as pa,aG as $,bg as Ce,aN as Ft,aM as va,b9 as dt,aP as qe,bB as Qe,aC as pt,aE as Le,aI as Ue,a0 as E,ap as Xe,bc as Ve,a1 as jt,ad as vt,br as xe,Y as ce,Z as ve,aH as ma,bz as rt,bk as st,ax as Ot,a6 as mt,ak as J,bv as pe,at as Ht,cy as fa,bn as ha,aT as Et,bw as ga,aF as Ae,a5 as xa,ae as ya,a3 as Ee,a4 as lt,ai as ba,bU as ct,bf as Se,bj as wa,bb as Re,bl as Rt,aB as Sa,aW as Ca,al as Ta,cv as Ma,cD as za,an as Pa,au as Da,aj as ka,bu as Fa,aD as Ea,ah as Ra}from"./index-d3532452.js";import{F as Va}from"./Pass-35967807.js";const Ua=`*{box-sizing:border-box}:host,#app{margin:0;width:100%;height:100%;overflow:hidden;background:#062831}:host{font-family:PingFang SC,Microsoft Yahei,sans-serif;color:#def4f1}canvas{display:block;touch-action:none}button,select,input{font:inherit}button{cursor:pointer;color:inherit}#hud{position:absolute;left:32px;bottom:34px;pointer-events:none;text-shadow:0 2px 12px #00252b88}.eyebrow{font-size:10px;letter-spacing:.22em;opacity:.65}h1{font-weight:200;font-size:32px;letter-spacing:.3em;margin:8px 0 10px}.hint{font-size:12px;letter-spacing:.08em;opacity:.75}#views{position:absolute;top:24px;left:50%;transform:translate(-50%);display:flex;gap:3px;padding:5px;border:1px solid #d0f4ee26;background:#082b3560;border-radius:30px;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}#views button{background:none;border:0;padding:10px 18px;font-size:13px;border-radius:22px;white-space:nowrap;color:#dbf2eed0}#views button.active{background:#def8ed;color:#173e42;box-shadow:0 1px 12px #caefe222}#toggle{position:absolute;top:28px;right:24px;padding:10px 14px;font-size:13px;border-radius:20px;border:1px solid #d0f4ee35;background:#082b3560;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}#panel{position:absolute;right:24px;top:80px;width:270px;padding:20px;background:#06272ee8;border:1px solid #c6e9e22b;border-radius:14px;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);display:none}#panel.open{display:block}header{display:flex;align-items:center;justify-content:space-between;font-size:16px;margin-bottom:18px}header button{background:none;border:0;font-size:24px;line-height:1}label{display:block;font-size:14px;margin:18px 0}output{float:right;font-size:12px;color:#afd9d5}input[type=range]{display:block;width:100%;margin-top:12px;accent-color:#b5e5d7}.check{display:flex;gap:9px;align-items:center}input[type=checkbox]{accent-color:#b5e5d7}#panel p{font-size:12px;color:#90b7b7;line-height:1.7;margin-bottom:0}#loading{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;background:#062831;color:#bce1dc;transition:opacity .8s;pointer-events:none;font-size:15px}@media (max-width:700px){#views{top:16px;max-width:calc(100% - 16px);width:max-content}#views button{padding:9px 10px;font-size:12px}#toggle{top:78px;right:12px}#panel{top:127px;right:12px}#hud{left:20px;bottom:22px}h1{font-size:26px}.hint{font-size:11px}.eyebrow{font-size:9px}}.fish-settings{border-top:1px solid #c6e9e22b;border-bottom:1px solid #c6e9e22b;margin-top:18px;padding:0 0 14px}#fishStatus{font-size:12px;color:#9bc6bf;line-height:1.6}#panel{max-height:calc(100dvh - 100px);overflow-y:auto}@media (max-width:700px){#panel{max-height:calc(100dvh - 145px)}}#fishMode{display:block;width:100%;margin-top:10px;padding:8px;background:#0a3942;color:#def4f1;border:1px solid #c6e9e244;border-radius:6px}#fishMode option{background:#0a3942}#fishReplay{width:100%;padding:9px;border:1px solid #c6e9e244;border-radius:6px;background:#164c53;margin-bottom:12px;font-size:14px}.reef-settings{border-top:1px solid #c6e9e22b;margin-top:18px}.scene-actions{display:grid;gap:8px}.scene-actions button{padding:9px;border:1px solid #c6e9e244;border-radius:6px;background:#164c53;font-size:14px}#views{max-width:calc(100% - 220px);overflow-x:auto}#views button,#toggle{font-size:14px}.eyebrow{font-size:12px}.hint{font-size:14px}output{font-size:14px}@media (max-width:700px){#views{max-width:calc(100% - 16px);width:calc(100% - 16px);left:8px;transform:none;border-radius:18px}#views button{padding:9px 10px;font-size:14px}.hint{font-size:13px}.eyebrow{font-size:12px}}.water-color{display:flex;align-items:center;justify-content:space-between}.water-color input{width:58px;height:34px;padding:3px;border:1px solid #c6e9e244;border-radius:6px;background:#0a3942;cursor:pointer}#waterColorReset{width:100%;padding:8px;border:1px solid #c6e9e244;border-radius:6px;background:#0a3942;font-size:13px}input:focus-visible,button:focus-visible,select:focus-visible{outline:2px solid #b5e5d7;outline-offset:3px}.fish-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.fish-presets button{padding:7px 0;background:#164c53;border:1px solid #c6e9e244;border-radius:5px;font-size:12px}#performance{position:absolute;left:16px;top:18px;pointer-events:none;white-space:pre-line;color:#c1e5ec;font-size:12px;line-height:1.7;padding:8px 11px;background:#06272ec9;border-radius:8px;font-variant-numeric:tabular-nums}@media (max-width:1050px){#performance{top:auto;bottom:105px;font-size:11px}}:host{display:block}#app{position:absolute;top:0;right:0;bottom:0;left:0}
`,Aa={};function La(s,t){return ca(),ua(pa,null,[t[0]||(t[0]=da('<div id="app"></div><div id="hud"><div class="eyebrow">PROCEDURAL OCEAN · THREE.JS</div><h1>浅 海</h1><div class="hint">划过驱散 · 点击冲击波 · 拖动观察</div></div><nav id="views" aria-label="选择视角"><button data-view="cruise" class="active">水下巡游</button><button data-view="reference">参考视角</button><button data-view="floor">海底近景</button><button data-view="up">仰望水面</button><button data-view="surface">水面上方</button><button data-view="meadow">海草观察</button><button data-view="rear">后方礁区</button></nav><button id="toggle" aria-label="环境调节">环境调节</button>',4)),t[1]||(t[1]=d("aside",{id:"panel"},[d("header",null,[R("环境调节"),d("button",{id:"close","aria-label":"关闭"},"×")]),d("label",{class:"water-color"},[R("海水颜色"),d("input",{id:"waterColor",type:"color",value:"#3c90bc","aria-label":"海水颜色"})]),d("label",null,[R("海水颜色强度 "),d("output",{id:"waterColorMixOut"},"0%"),d("input",{id:"waterColorMix",type:"range",min:"0",max:"1",step:"0.01",value:"0"})]),d("button",{id:"waterColorReset",type:"button"},"恢复默认海水颜色"),d("label",null,[R("海水清澈度 "),d("output",{id:"clarityOut"},"1.0"),d("input",{id:"clarity",type:"range",min:"0.4",max:"2",step:"0.1",value:"1"})]),d("label",null,[R("焦散强度 "),d("output",{id:"causticsOut"},"1.0"),d("input",{id:"caustics",type:"range",min:"0",max:"2",step:"0.1",value:"1"})]),d("label",null,[R("光柱强度 "),d("output",{id:"raysOut"},"1.0"),d("input",{id:"rays",type:"range",min:"0",max:"2",step:"0.1",value:"1"})]),d("label",null,[R("高光辉光 "),d("output",{id:"bloomOut"},"0.6"),d("input",{id:"bloom",type:"range",min:"0",max:"2",step:"0.1",value:"0.6"})]),d("label",null,[R("波浪幅度 "),d("output",{id:"wavesOut"},"1.0"),d("input",{id:"waves",type:"range",min:"0",max:"2",step:"0.1",value:"1"})]),d("div",{class:"reef-settings"},[d("label",{class:"check"},[d("input",{id:"vegetation",type:"checkbox",checked:""}),R(" 海草与褐藻")]),d("label",null,[R("植被密度 "),d("output",{id:"densityOut"},"0.85"),d("input",{id:"density",type:"range",min:"0",max:"1",step:"0.05",value:"0.85"})]),d("label",null,[R("水流强度 "),d("output",{id:"currentOut"},"0.8"),d("input",{id:"current",type:"range",min:"0",max:"2",step:"0.1",value:"0.8"})]),d("label",{class:"check"},[d("input",{id:"reefDetails",type:"checkbox",checked:""}),R(" 碎石、贝壳与海绵")]),d("label",{class:"check"},[d("input",{id:"particlesEnabled",type:"checkbox",checked:""}),R(" 悬浮颗粒")]),d("div",{class:"scene-actions"},[d("button",{id:"pause",type:"button"},"暂停动画"),d("button",{id:"capture",type:"button"},"保存场景截图")])]),d("div",{class:"fish-settings"},[d("label",{class:"check"},[d("input",{id:"fishEnabled",type:"checkbox",checked:""}),R(" 显示鱼群")]),d("label",null,[R("显示数量 "),d("output",{id:"fishCountOut"},"2048 条"),d("input",{id:"fishCount",type:"range",min:"0",max:"32768",step:"1",value:"2048"})]),d("div",{class:"fish-presets","aria-label":"鱼群数量档位"},[d("button",{type:"button","data-fish-count":"2048"},"2048"),d("button",{type:"button","data-fish-count":"8192"},"8192"),d("button",{type:"button","data-fish-count":"16384"},"16384"),d("button",{type:"button","data-fish-count":"32768"},"32768")]),d("label",{class:"check"},[d("input",{id:"fishInteraction",type:"checkbox",checked:""}),R(" 鼠标驱散 / 点击冲击波")]),d("label",null,[R("游动方式"),d("select",{id:"fishMode"},[d("option",{value:"0",selected:""},"自由游动"),d("option",{value:"1"},"路径游动")])]),d("label",null,[R("随机程度 "),d("output",{id:"fishWanderOut"},"0.65"),d("input",{id:"fishWander",type:"range",min:"0",max:"2.5",step:"0.05",value:"0.65"})]),d("label",null,[R("聚群程度 "),d("output",{id:"fishCohesionOut"},"1.0"),d("input",{id:"fishCohesion",type:"range",min:"0",max:"2",step:"0.1",value:"1"})]),d("label",null,[R("游动速度 "),d("output",{id:"fishSpeedOut"},"1.0"),d("input",{id:"fishSpeed",type:"range",min:"0.4",max:"2",step:"0.1",value:"1"})]),d("label",null,[R("摆尾幅度 "),d("output",{id:"fishTailOut"},"1.0"),d("input",{id:"fishTail",type:"range",min:"0.3",max:"1.8",step:"0.1",value:"1"})]),d("label",null,[R("方向一致性 "),d("output",{id:"fishAlignmentOut"},"0.65"),d("input",{id:"fishAlignment",type:"range",min:"0",max:"2",step:"0.05",value:"0.65"})]),d("button",{id:"fishReplay",type:"button"},"重播鱼群入场"),d("div",{id:"fishStatus",role:"status"},"正在初始化 GPU 鱼群…")]),d("label",{class:"check"},[d("input",{id:"auto",type:"checkbox",checked:""}),R(" 自动巡游")]),d("p",null,"折射焦散随水面波浪变化。将波幅调为 0，可观察聚焦亮纹消失。")],-1)),t[2]||(t[2]=d("div",{id:"performance","aria-label":"实时性能"},"正在统计性能…",-1)),t[3]||(t[3]=d("div",{id:"loading"},"正在潜入浅海…",-1))],64)}const _a=la(Aa,[["render",La],["styles",[Ua]]]);class Na extends sa{constructor(t){super(t,_a,"#hud,#panel,#toggle,#views,#performance")}}class Ga{constructor(t,r,p){this.variables=[],this.currentTextureIndex=0;let w=dt;const b={passThruTexture:{value:null}},e=g(u(),b),h=new Va(e);this.setDataType=function(i){return w=i,this},this.addVariable=function(i,n,m){const c=this.createShaderMaterial(n),f={name:i,initialValueTexture:m,material:c,dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:qe,magFilter:qe};return this.variables.push(f),f},this.setVariableDependencies=function(i,n){i.dependencies=n},this.init=function(){if(p.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let i=0;i<this.variables.length;i++){const n=this.variables[i];n.renderTargets[0]=this.createRenderTarget(t,r,n.wrapS,n.wrapT,n.minFilter,n.magFilter),n.renderTargets[1]=this.createRenderTarget(t,r,n.wrapS,n.wrapT,n.minFilter,n.magFilter),this.renderTexture(n.initialValueTexture,n.renderTargets[0]),this.renderTexture(n.initialValueTexture,n.renderTargets[1]);const m=n.material,c=m.uniforms;if(n.dependencies!==null)for(let f=0;f<n.dependencies.length;f++){const v=n.dependencies[f];if(v.name!==n.name){let S=!1;for(let F=0;F<this.variables.length;F++)if(v.name===this.variables[F].name){S=!0;break}if(!S)return"Variable dependency not found. Variable="+n.name+", dependency="+v.name}c[v.name]={value:null},m.fragmentShader=`
uniform sampler2D `+v.name+`;
`+m.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const i=this.currentTextureIndex,n=this.currentTextureIndex===0?1:0;for(let m=0,c=this.variables.length;m<c;m++){const f=this.variables[m];if(f.dependencies!==null){const v=f.material.uniforms;for(let S=0,F=f.dependencies.length;S<F;S++){const V=f.dependencies[S];v[V.name].value=V.renderTargets[i].texture}}this.doRenderTarget(f.material,f.renderTargets[n])}this.currentTextureIndex=n},this.getCurrentRenderTarget=function(i){return i.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(i){return i.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){h.dispose();const i=this.variables;for(let n=0;n<i.length;n++){const m=i[n];m.initialValueTexture&&m.initialValueTexture.dispose();const c=m.renderTargets;for(let f=0;f<c.length;f++)c[f].dispose()}};function o(i){i.defines.resolution="vec2( "+t.toFixed(1)+", "+r.toFixed(1)+" )"}this.addResolutionDefine=o;function g(i,n){n=n||{};const m=new $({name:"GPUComputationShader",uniforms:n,vertexShader:l(),fragmentShader:i});return o(m),m}this.createShaderMaterial=g,this.createRenderTarget=function(i,n,m,c,f,v){return i=i||t,n=n||r,m=m||Qe,c=c||Qe,f=f||qe,v=v||qe,new Ce(i,n,{wrapS:m,wrapT:c,minFilter:f,magFilter:v,format:Ft,type:w,depthBuffer:!1})},this.createTexture=function(){const i=new Float32Array(t*r*4),n=new va(i,t,r,Ft,dt);return n.needsUpdate=!0,n},this.renderTexture=function(i,n){b.passThruTexture.value=i,this.doRenderTarget(e,n),b.passThruTexture.value=null},this.doRenderTarget=function(i,n){const m=p.getRenderTarget(),c=p.xr.enabled,f=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,h.material=i,p.setRenderTarget(n),h.render(p),h.material=e,p.xr.enabled=c,p.shadowMap.autoUpdate=f,p.setRenderTarget(m)};function l(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function u(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}}const ie=`
precision highp float;
uniform float uTime,uClarity,uCaustics,uWaves;
uniform vec3 uEye;
uniform vec3 uWaterTint;uniform float uWaterTintMix;
uniform float uUnderwater,uReflectionPass;
const vec3 SUN=vec3(-0.386,0.884,-0.265);
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return noise(p)*.53+noise(p*2.03+11.)*.27+noise(p*4.07-7.)*.13+noise(p*8.1)*.07;}
float bed(vec2 p){return -13.5+2.2*sin(p.x*.055+.4)*sin(p.y*.071)+1.1*sin(p.x*.12+p.y*.083)+.24*sin(p.x*.32+p.y*.16);}
vec3 seaColor(vec3 dir){vec3 col=mix(vec3(.005,.041,.095),vec3(.045,.28,.50),smoothstep(-.6,.8,dir.y));float luminance=dot(col,vec3(.2126,.7152,.0722));vec3 tint=uWaterTint/max(dot(uWaterTint,vec3(.2126,.7152,.0722)),.01);return mix(col,luminance*tint,uWaterTintMix);}
vec3 waterTransmittance(float distanceInWater){return exp(-vec3(.032,.021,.014)*distanceInWater/max(uClarity,.1));}
vec3 absorb(vec3 col,vec3 pos){float d=length(uEye-pos);vec3 fog=seaColor(normalize(pos-uEye));vec3 tr=waterTransmittance(d);return col*tr+fog*(1.-tr);}
// The irradiance map is rasterized from refracted light triangles every frame.
uniform sampler2D uCausticMap,uNearCausticMap;
uniform vec2 uNearCausticCenter;
uniform float uNearCausticExtent;
uniform vec2 uCausticCenter;
uniform float uCausticExtent;
float caustic(vec3 p){
 vec3 flatRay=refract(-normalize(SUN),vec3(0.,1.,0.),1./1.333);
 // Heightfield receivers are exact for this map; elevated objects use a depth correction.
 float floorY=bed(p.xz);
 vec2 receiver=p.xz+flatRay.xz*((floorY-p.y)/flatRay.y);
 vec2 uv=(receiver-uCausticCenter)/uCausticExtent+.5;
 float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
 float mask=smoothstep(.015,.065,edge);
 vec2 t=vec2(.65/1536.);
 float energy=texture2D(uCausticMap,clamp(uv,0.,1.)).r*.4;
 energy+=texture2D(uCausticMap,clamp(uv+t,0.,1.)).r*.15;
 energy+=texture2D(uCausticMap,clamp(uv-t,0.,1.)).r*.15;
 energy+=texture2D(uCausticMap,clamp(uv+vec2(t.x,-t.y),0.,1.)).r*.15;
 energy+=texture2D(uCausticMap,clamp(uv+vec2(-t.x,t.y),0.,1.)).r*.15;
 float farEnergy=mix(1.,min(energy,10.),mask);
 vec2 nearUV=(receiver-uNearCausticCenter)/uNearCausticExtent+.5;
 float nearEdge=min(min(nearUV.x,nearUV.y),min(1.-nearUV.x,1.-nearUV.y));
 float nearWeight=smoothstep(.025,.12,nearEdge);
 float nearEnergy=texture2D(uNearCausticMap,clamp(nearUV,0.,1.)).r;
 float e=mix(farEnergy,min(nearEnergy,10.),nearWeight);
 // Compress only intense peaks to preserve a fine luminous core after tone mapping.
 return e/(1.+max(e-1.,0.)*.18);
}
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(.66,.84,.86),vec3(.11,.39,.61),pow(h,.45));float sun=max(dot(d,SUN),0.);c+=vec3(1.,.91,.69)*(pow(sun,850.)*12.+pow(sun,20.)*.25);vec2 uv=d.xz/max(d.y,.04)*.23;float cloud=smoothstep(.54,.76,fbm(uv+uTime*.003));c=mix(c,vec3(.94,.98,.94),cloud*smoothstep(.05,.3,h)*.5);return c;}
// One height function and its analytic derivative drive both water and light refraction.
float largeWave(vec2 p){return uWaves*(sin(dot(p,vec2(.27,.13))+uTime*.9)*.25+sin(dot(p,vec2(-.18,.36))+uTime*1.15)*.15+sin(dot(p,vec2(.64,-.22))+uTime*1.6)*.055);}
float wave(vec2 p){return largeWave(p)+uWaves*(0.041*sin(dot(p,vec2(1.23,0.68))+uTime*1.63+0.2+.7*sin(dot(p,vec2(0.090,-0.170))+uTime*.11))+0.028*sin(dot(p,vec2(-0.91,1.54))+uTime*-1.81+1.7+.7*sin(dot(p,vec2(0.107,-0.141))+uTime*.11))+0.025*sin(dot(p,vec2(1.86,-0.42))+uTime*2.13+2.4+.7*sin(dot(p,vec2(0.124,-0.112))+uTime*.11))+0.017*sin(dot(p,vec2(0.34,2.08))+uTime*1.94+4.1+.7*sin(dot(p,vec2(0.141,-0.083))+uTime*.11))+0.021*sin(dot(p,vec2(-1.67,-1.04))+uTime*-2.23+3.2+.7*sin(dot(p,vec2(0.158,-0.054))+uTime*.11))+0.018*sin(dot(p,vec2(0.96,-1.83))+uTime*2.41+5.4+.7*sin(dot(p,vec2(0.175,-0.025))+uTime*.11))+0.012*sin(dot(p,vec2(-2.31,0.61))+uTime*2.69+1.1+.7*sin(dot(p,vec2(0.192,0.004))+uTime*.11)));}
vec2 slope(vec2 p){return uWaves*(cos(dot(p,vec2(.27,.13))+uTime*.9)*.25*vec2(.27,.13)+cos(dot(p,vec2(-.18,.36))+uTime*1.15)*.15*vec2(-.18,.36)+cos(dot(p,vec2(.64,-.22))+uTime*1.6)*.055*vec2(.64,-.22)+0.041*cos(dot(p,vec2(1.23,0.68))+uTime*1.63+0.2+.7*sin(dot(p,vec2(0.090,-0.170))+uTime*.11))*(vec2(1.23,0.68)+.7*cos(dot(p,vec2(0.090,-0.170))+uTime*.11)*vec2(0.090,-0.170))+0.028*cos(dot(p,vec2(-0.91,1.54))+uTime*-1.81+1.7+.7*sin(dot(p,vec2(0.107,-0.141))+uTime*.11))*(vec2(-0.91,1.54)+.7*cos(dot(p,vec2(0.107,-0.141))+uTime*.11)*vec2(0.107,-0.141))+0.025*cos(dot(p,vec2(1.86,-0.42))+uTime*2.13+2.4+.7*sin(dot(p,vec2(0.124,-0.112))+uTime*.11))*(vec2(1.86,-0.42)+.7*cos(dot(p,vec2(0.124,-0.112))+uTime*.11)*vec2(0.124,-0.112))+0.017*cos(dot(p,vec2(0.34,2.08))+uTime*1.94+4.1+.7*sin(dot(p,vec2(0.141,-0.083))+uTime*.11))*(vec2(0.34,2.08)+.7*cos(dot(p,vec2(0.141,-0.083))+uTime*.11)*vec2(0.141,-0.083))+0.021*cos(dot(p,vec2(-1.67,-1.04))+uTime*-2.23+3.2+.7*sin(dot(p,vec2(0.158,-0.054))+uTime*.11))*(vec2(-1.67,-1.04)+.7*cos(dot(p,vec2(0.158,-0.054))+uTime*.11)*vec2(0.158,-0.054))+0.018*cos(dot(p,vec2(0.96,-1.83))+uTime*2.41+5.4+.7*sin(dot(p,vec2(0.175,-0.025))+uTime*.11))*(vec2(0.96,-1.83)+.7*cos(dot(p,vec2(0.175,-0.025))+uTime*.11)*vec2(0.175,-0.025))+0.012*cos(dot(p,vec2(-2.31,0.61))+uTime*2.69+1.1+.7*sin(dot(p,vec2(0.192,0.004))+uTime*.11))*(vec2(-2.31,0.61)+.7*cos(dot(p,vec2(0.192,0.004))+uTime*.11)*vec2(0.192,0.004)));}

`,Wa=`
varying vec3 vP,vN;
void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;vec3 nv=normalMatrix*normal;vN=normalize(vec3(dot(viewMatrix[0].xyz,nv),dot(viewMatrix[1].xyz,nv),dot(viewMatrix[2].xyz,nv)));gl_Position=projectionMatrix*viewMatrix*p;}`,Ia=ie+`
uniform float uRock,uSurfaceReady;
uniform sampler2D uSurfaceAlbedo,uSurfaceNormal;
uniform vec4 uContactRocks[24];
uniform float uContactCount;
varying vec3 vP,vN;
// Geometry carries the broad ridges; this layer only adds filtered fine grains.
float sandRelief(vec2 p){
 float grainFade=1.-smoothstep(.45,1.8,length(fwidth(p*22.)));
 return (noise(p*22.)-.5)*.0018*grainFade;
}
void main(){
 vec3 n=normalize(vN);vec2 p=vP.xz;
 float ripple=sin(vP.x*5.5+sin(vP.z*.46)*1.8+noise(vP.xz*.23)*2.);
 float bump=mix(sandRelief(p),(fbm(vP.xy*5.)+fbm(vP.yz*5.7)+fbm(vP.zx*6.3))*.027,uRock);
 vec3 dx=dFdx(vP),dy=dFdy(vP),r1=cross(dy,n),r2=cross(n,dx);
 float det=dot(dx,r1);
 vec3 gradient=sign(det)*(dFdx(bump)*r1+dFdy(bump)*r2);
 n=normalize(max(abs(det),1e-8)*n-gradient);
 float grains=noise(p*72.);float rip=sin(p.x*5.5+sin(p.y*.46)*1.8+noise(p*.23)*2.);
 float dune=.92+.08*rip;vec3 sand=mix(vec3(.41,.39,.29),vec3(.69,.66,.49),fbm(p*.22));sand*=dune*(.94+grains*.12);
 float stone=fbm(vP.xz*1.5+vP.y*.4);vec3 rock=mix(vec3(.16,.20,.18),vec3(.43,.44,.36),stone);
 float crack=pow(1.-abs(sin(vP.x*2.+fbm(vP.zy*1.3)*7.)),12.);rock*=1.-crack*.25;
 float algae=smoothstep(.34,.77,fbm(vP.xz*.65+vP.y))*smoothstep(.2,.8,n.y);rock=mix(rock,vec3(.14,.22,.11),algae*.68);
 float encrusting=smoothstep(.72,.91,stone)*(1.-algae*.7)*smoothstep(-.1,.75,n.y);rock=mix(rock,vec3(.28,.23,.13),encrusting*.45);
 vec3 weights=pow(abs(n),vec3(4.));weights/=max(dot(weights,vec3(1.)),.0001);
 vec2 uvX=vP.yz*.36,uvY=p*mix(.25,.36,uRock),uvZ=vP.xy*.36;
 vec3 albedo=texture2D(uSurfaceAlbedo,uvY).rgb;
 vec4 mapped=texture2D(uSurfaceNormal,uvY);
 vec3 detail=vec3(mapped.x*2.-1.,0.,mapped.y*2.-1.);
 float roughness=mapped.a;
 if(uRock>.5){
  vec3 albedoX=texture2D(uSurfaceAlbedo,uvX).rgb,albedoZ=texture2D(uSurfaceAlbedo,uvZ).rgb;
  vec4 nx=texture2D(uSurfaceNormal,uvX),nz=texture2D(uSurfaceNormal,uvZ);
  albedo=albedoX*weights.x+albedo*weights.y+albedoZ*weights.z;
  detail=vec3(0.,nx.x*2.-1.,nx.y*2.-1.)*weights.x+detail*weights.y+vec3(nz.x*2.-1.,nz.y*2.-1.,0.)*weights.z;
  roughness=nx.a*weights.x+roughness*weights.y+nz.a*weights.z;
 }
 n=normalize(n+uSurfaceReady*(detail-n*dot(n,detail))*mix(.70,.55,uRock));
 vec3 base=mix(sand,rock,uRock);
 // Keep sediment grain subtle and fade it when subpixel.
 float grainVisibility=1.-smoothstep(.25,1.,length(fwidth(p*24.)));
 float sediment=noise(p*24.);
 vec3 textured=albedo*mix(vec3(1.15,1.14,1.10),vec3(1.05),uRock);
 float mineral=noise(p*47.+vec2(12.3,4.7));
 float grainFade=1.-smoothstep(.3,1.1,length(fwidth(p*47.)));
 float deposits=smoothstep(.39,.76,fbm(p*.19+vec2(13.,6.)));
 float sandPhase=p.x*6.8+p.y*1.35+sin(p.y*.28)*1.6+sin(p.x*.19+p.y*.17)*1.2;
 float sandRidge=sin(sandPhase)*(1.-smoothstep(.8,3.,fwidth(sandPhase)));
 vec3 cleanSand=vec3(1.34,1.10,.93)*(1.+sandRidge*.018);
 vec3 silt=vec3(.88,.90,.88);
 textured*=mix(mix(cleanSand,silt,deposits*.40)*(1.+grainVisibility*(sediment-.5)*.24+grainFade*(mineral-.5)*.09),vec3(1.),uRock);
 textured=mix(textured,vec3(.12,.19,.065),algae*uRock*.35);
 base=mix(base,textured,uSurfaceReady*.85);
 // Soft footprint-based contact shading, not a shadow map or true SSAO.
 float contact=0.;
 for(int i=0;i<24;i++){
  if(float(i)>=uContactCount)break;
  vec4 o=uContactRocks[i];float d=length(vP.xz-o.xz)/max(o.w,.01);
  contact=max(contact,1.-smoothstep(.72,1.40,d));
 }
 contact*=1.-smoothstep(.05,.8,max(vP.y-bed(p),0.));
 // Warm, darker settled material in stone skirts; the open sandy corridor stays clean.
 base*=mix(vec3(1.),vec3(.91,.87,.78),contact*(1.-uRock)*.42);
 float lit=max(dot(n,SUN),0.);float occlusion=.78+.22*smoothstep(-15.,-9.,vP.y);
 float c=mix(1.,caustic(vP),uCaustics*mix(1.,.16,uReflectionPass));
 vec3 col=base*(vec3(.20,.29,.32)+vec3(.88,.93,.89)*mix(1.14,.96,uRock)*lit*max(c,0.))*occlusion*(1.-contact*.24);
 // Broad dielectric glints; roughness is packed in the normal texture alpha.
 vec3 V=normalize(uEye-vP),H=normalize(V+SUN);
 float r=mix(.88,roughness,uSurfaceReady),a=max(r*r,.12),nh=max(dot(n,H),0.);
 float D=a*a/(3.14159*pow(nh*nh*(a*a-1.)+1.,2.));
 col+=mix(vec3(.009,.009,.007),vec3(.025,.03,.028),uRock)*D*lit;
 col*=exp(-vec3(.018,.015,.011)*max(-vP.y,0.));
 if(uUnderwater>.5)col=absorb(col,vP);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Ba=ie+`
varying vec3 vP;
void main(){vec3 p=position;p.y=largeWave(p.xz);vP=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,ja=ie+`
uniform sampler2D uReflection;
uniform mat4 uReflectionMatrix;
varying vec3 vP;
void main(){
 vec3 I=normalize(vP-uEye);vec2 s=slope(vP.xz);
 vec3 N=normalize(vec3(-s.x,1.,-s.y));vec3 col;
 if(uUnderwater>.5){
  float cosI=clamp(dot(I,N),0.,1.);
  float eta=1.333;float k=1.-eta*eta*(1.-cosI*cosI);
  float cosT=sqrt(max(k,0.));
  // Exact dielectric Fresnel approaches 1 continuously at the critical angle.
  float rs=(eta*cosI-cosT)/max(eta*cosI+cosT,.0001);
  float rp=(cosI-eta*cosT)/max(cosI+eta*cosT,.0001);
  float F=clamp(.5*(rs*rs+rp*rp),0.,1.);
  float aa=max(fwidth(k)*2.,.035);
  float transmission=(1.-F)*smoothstep(0.,aa,k);
  vec3 T=normalize(eta*(I-N*cosI)+N*cosT);
  vec3 above=sky(T);
  // Projective reflection of the actual seabed, rocks and vegetation.
  vec4 projected=uReflectionMatrix*vec4(vP+vec3(s.x,0.,s.y)*(5.+length(vP-uEye)*.10),1.);
  vec2 ruv=projected.xy/projected.w*.5+.5;
  vec3 R=reflect(I,-N);
  float edge=min(min(ruv.x,ruv.y),min(1.-ruv.x,1.-ruv.y));
  // Short waves integrate many reflected directions within each pixel.
  // Filter the reflected scene so it cannot read as a sharp second seabed.
  float roughLod=2.3+smoothstep(5.,50.,length(vP-uEye))*1.8;
  vec3 reflected=texture2D(uReflection,clamp(ruv,.002,.998),roughLod).rgb;
  float distanceToSurface=length(vP-uEye);
  vec3 veil=seaColor(R)*vec3(.85,1.05,1.08);
  reflected=mix(reflected,veil,.22+.18*smoothstep(8.,65.,distanceToSurface));
  reflected=mix(seaColor(R),reflected,smoothstep(0.,.055,edge));
  // Reflection already contains attenuation over the mirrored view path.
  col=mix(reflected,absorb(above,vP),transmission);

 }else{
  float cosI=max(dot(-I,N),0.);float F=.02+.98*pow(1.-cosI,5.);
  vec3 R=reflect(I,N);vec3 T=refract(I,N,1./1.333);
  // Estimate the same terrain depth instead of using a fixed green deep-water color.
  float dist=max(.1,-bed(vP.xz))/max(-T.y,.05);
  for(int i=0;i<3;i++)dist=max(.1,vP.y-bed((vP+T*dist).xz))/max(-T.y,.05);
  vec3 hit=vP+T*dist;float depth=max(-hit.y,0.);
  vec3 floorCol=vec3(.22,.25,.28)*waterTransmittance(depth/max(SUN.y,.1));
  vec3 tr=waterTransmittance(dist);
  // Same sea palette and tint controls as the underwater scattering path.
  vec3 through=floorCol*tr+seaColor(-T)*(1.-tr);
  col=mix(through,sky(R),F);float spec=pow(max(dot(R,SUN),0.),1700.);col+=vec3(1.,.93,.76)*spec*6.;
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Oa="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ha=ie+`
uniform sampler2D tColor,tDepth;
uniform mat4 uInvProjection,uCameraWorld;
uniform float uRays,uBloom;
uniform vec2 uResolution;
varying vec2 vUv;
void main(){
 float depth=texture2D(tDepth,vUv).x;vec4 eyeP=uInvProjection*vec4(vUv*2.-1.,depth*2.-1.,1.);eyeP/=eyeP.w;
 vec3 endP=(uCameraWorld*eyeP).xyz;vec3 dir=normalize(endP-uEye);float dist=min(length(endP-uEye),85.);
 vec2 uv=vUv; // No full-screen underwater warp: it softened every seabed detail.
 vec3 col=texture2D(tColor,uv).rgb;
 // Compact HDR bloom: preserve original sharp image and add bright pixels only.
 vec3 glow=vec3(0.);float weightSum=0.;
 for(int i=0;i<12;i++){
  float angle=float(i)*2.399963;float radius=2.+float(i)*.8;
  vec3 sampleColor=texture2D(tColor,uv+vec2(cos(angle),sin(angle))*radius/uResolution).rgb;
  float bright=max(max(sampleColor.r,sampleColor.g),sampleColor.b);
  float weight=1./(1.+radius*.2);
  glow+=sampleColor*smoothstep(1.1,2.5,bright)*weight;weightSum+=weight;
 }
 col+=glow/max(weightSum,.001)*uBloom*.28;
 if(uUnderwater>.5){
  float stepSize=dist/28.;float jitter=hash(gl_FragCoord.xy);vec3 sum=vec3(0.);
  for(int i=0;i<28;i++){
   float travel=(float(i)+jitter)*stepSize;vec3 p=uEye+dir*travel;
   if(p.y<0.){float h=-p.y;vec2 entry=p.xz+SUN.xz*h/SUN.y;
    float mask=pow(max(0.,.5+.5*sin(entry.x*.34+sin(entry.y*.21+uTime*.19)*2.7)),7.);
    mask*=.3+.7*noise(entry*.17+uTime*.045);
    vec3 attenuation=exp(-vec3(.045,.023,.018)*(travel+h/SUN.y)/uClarity);
    sum+=attenuation*mask*stepSize;
   }
  }
  float mu=dot(dir,SUN);float phase=.32/(pow(1.36-1.2*mu,1.5)*12.566);
  col+=sum*vec3(.36,.67,.91)*(.018+phase*.22)*uRays;
 }
 float vignette=1.-smoothstep(.28,.9,length((vUv-.5)*vec2(1.05,1.)))*.24;
 col*=vignette;
 if(uUnderwater>.5){
  // Grade scene-linear HDR before the existing ACES / sRGB output transform.
  float luminance=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(luminance),col,1.035);
  col*=mix(vec3(.96,.99,1.04),vec3(1.025,1.005,.975),smoothstep(.10,.95,luminance));
 }
 col+=((hash(gl_FragCoord.xy+fract(uTime))-.5)/255.);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Vt=ie+`
varying vec3 vOld,vNew;
varying float vTransmission;
void main(){
 vec3 flatRay=refract(-normalize(SUN),vec3(0.,1.,0.),1./1.333);
 vec2 launch=position.xz+uCausticCenter-flatRay.xz*(-13.5/flatRay.y);
 vec3 origin=vec3(launch.x,wave(launch),launch.y);
 vec2 grad=slope(launch);vec3 n=normalize(vec3(-grad.x,1.,-grad.y));
 vec3 ray=refract(-normalize(SUN),n,1./1.333);
 float dist=(-13.5-origin.y)/ray.y;
 // Newton solve ray / analytic seabed intersection (rather than only a flat floor).
 for(int i=0;i<5;i++){
  vec3 p=origin+ray*dist;
  float eps=.05;
  vec2 g=vec2(bed(p.xz+vec2(eps,0.))-bed(p.xz-vec2(eps,0.)),bed(p.xz+vec2(0.,eps))-bed(p.xz-vec2(0.,eps)))/(2.*eps);
  float derivative=ray.y-dot(g,ray.xz);
  dist-=clamp((p.y-bed(p.xz))/min(derivative,-.15),-5.,5.);
 }
 vec3 hit=origin+ray*dist;
 vOld=vec3(launch.x,0.,launch.y);vNew=vec3(hit.x,0.,hit.z);
 float cosI=max(dot(normalize(SUN),n),0.);
 vTransmission=(1.-(.02037+.97963*pow(1.-cosI,5.)))/.97963;
 gl_Position=vec4((hit.xz-uCausticCenter)/(uCausticExtent*.5),0.,1.);
}`,Ut=`
precision highp float;
varying vec3 vOld,vNew;
varying float vTransmission;
void main(){
 float oldArea=length(cross(dFdx(vOld),dFdy(vOld)));
 float newArea=length(cross(dFdx(vNew),dFdy(vNew)));
 float irradiance=min(oldArea/max(newArea,1e-6),12.)*vTransmission;
 gl_FragColor=vec4(vec3(irradiance),1.);
}`,ft=`
uniform float uDelta, uTime, uInteraction,uCurrent;
uniform float uMode,uWander,uCohesion,uSpeed,uAlignment,uEntryAge;
uniform vec3 uRayOrigin, uRayDirection;
uniform float uPointer;
uniform float uGroupSize,uSeparationSamples;
uniform vec4 uGroupCounts;
float groupCount(float g){return g<.5?uGroupCounts.x:g<1.5?uGroupCounts.y:g<2.5?uGroupCounts.z:uGroupCounts.w;}
float stateId(){return floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*resolution.x;}
bool inactive(float id){return mod(id,uGroupSize)>=groupCount(floor(id/uGroupSize));}
uniform vec4 uObstacles[24];
uniform vec3 uEntryHeadings[4];
uniform vec3 uBurstCenter;
uniform float uBurstAge;
float random1(float x){return fract(sin(x*127.1+311.7)*43758.5453);}
float seabed(vec2 p){return -13.5+2.2*sin(p.x*.055+.4)*sin(p.y*.071)+1.1*sin(p.x*.12+p.y*.083)+.24*sin(p.x*.32+p.y*.16);}
vec3 smoothRandom(float key,float t){
 float step=floor(t),f=fract(t);f=f*f*(3.-2.*f);
 vec3 a=vec3(random1(key+step*7.13),random1(key+step*7.13+37.),random1(key+step*7.13+91.))*2.-1.;
 vec3 b=vec3(random1(key+(step+1.)*7.13),random1(key+(step+1.)*7.13+37.),random1(key+(step+1.)*7.13+91.))*2.-1.;
 return mix(a,b,f);
}
vec3 schoolAnchor(float group){
 return group>2.5?vec3(2.,-6.2,10.):vec3((group-1.)*10.,-5.5,-17.-group*3.);
}
vec3 schoolCenter(float group){
 if(uMode<.5)return schoolAnchor(group)+smoothRandom(group*83.+13.,uTime*.075)*vec3(group>2.5?3.:6.,1.1,group>2.5?2.5:5.);
 float a=uTime*.12+group*2.094;
 if(group>2.5)return vec3(2.+sin(uTime*.10)*2.2,-6.2+sin(uTime*.16)*.6,10.+sin(uTime*.13)*2.);
 return vec3((group-1.)*10.+sin(a)*3.,-5.5+sin(a*.7)*.9,-17.-group*3.+cos(a*.83)*3.);
}
// Curl of an analytic vector potential: smooth divergence-free local flow.
vec3 curlFlow(vec3 p,float t){
 vec3 q=p*.32+vec3(t*.19,t*.13,-t*.17);
 return vec3(-sin(q.y)+cos(q.z),-sin(q.z)+cos(q.x),-sin(q.x)+cos(q.y))*.18*(uCurrent/.8);
}
vec3 pathOffset(float a,float group){
 if(group>2.5)return vec3(3.8*sin(a),.95*sin(2.*a),2.2*cos(a));
 return vec3(6.8*sin(a),1.25*sin(2.*a+.5),3.6*sin(2.*a));
}
vec3 pathTangent(float a,float group){
 if(group>2.5)return vec3(3.8*cos(a),1.9*cos(2.*a),-2.2*sin(a));
 return vec3(6.8*cos(a),2.5*cos(2.*a+.5),7.2*cos(2.*a));
}
`,qa=ft+`
uniform sampler2D uPreviousVelocity;
void main(){
 vec2 uv=gl_FragCoord.xy/resolution.xy;
 vec4 old=texture2D(textureWander,uv);
 if(inactive(stateId())){gl_FragColor=old;return;}
 float id=floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*resolution.x;
 vec3 target=smoothRandom(id*1.37+211.,uTime*(.07+random1(id)*.08));
 vec3 direction=normalize(mix(old.xyz,target,1.-exp(-uDelta*.5))+vec3(.0001));
 vec3 before=normalize(texture2D(uPreviousVelocity,uv).xyz+vec3(.0001));
 vec3 current=normalize(texture2D(textureVelocity,uv).xyz+vec3(.0001));
 float turn=cross(before,current).y/max(uDelta,.001);
 float targetBank=clamp(-turn*.16,-.28,.28);
 float bank=mix(old.w,targetBank,1.-exp(-uDelta*4.));
 gl_FragColor=vec4(direction,bank);
}`,Xa=ft+`
void main(){
 vec2 uv=gl_FragCoord.xy/resolution.xy;
 vec4 state=texture2D(texturePosition,uv);
 vec4 velocity=texture2D(textureVelocity,uv);
 if(inactive(stateId())){gl_FragColor=velocity;return;}
 vec3 p=state.xyz,v=velocity.xyz;
 float individuality=random1(dot(uv,vec2(719.,311.)));
 float id=floor(gl_FragCoord.x)+floor(gl_FragCoord.y)*resolution.x;
 vec3 separation=vec3(0.),alignment=vec3(0.),attraction=vec3(0.);
 float repelWeight=0.,orientWeight=0.,attractWeight=0.;
 vec3 forward=normalize(v+vec3(.001));
 // Local-index candidates plus broad samples; still approximate, not a spatial hash.
 for(int j=0;j<96;j++){
  float sampleSeed=random1(id*.037+float(j)*19.73);
  float members=groupCount(state.w),broadGroup=floor(sampleSeed*4.);
  float candidate=j<24?state.w*uGroupSize+mod(mod(id,uGroupSize)+float(j)-12.+members,members):j<88?state.w*uGroupSize+floor(sampleSeed*members):broadGroup*uGroupSize+floor(random1(id+float(j)*7.3)*groupCount(broadGroup));
  if(j>=88&&groupCount(broadGroup)<.5)continue;
  vec2 otherUV=(vec2(mod(candidate,resolution.x),floor(candidate/resolution.x))+.5)/resolution.xy;
  vec4 other=texture2D(texturePosition,otherUV);
  vec3 away=p-other.xyz;float distance=length(away);
  if(distance<.001)continue;
  // The broad candidate pass only adds cross-school separation.
  if(abs(other.w-state.w)>.1){
   float repulsion=1.-smoothstep(.65,1.5,distance);
   separation+=away/distance*repulsion/max(distance,.22);repelWeight+=repulsion;
  }
  float visibility=smoothstep(-.8,-.25,dot(forward,-away/distance));
  if(abs(other.w-state.w)<.1){
   float orientation=(1.-smoothstep(3.5,6.,distance))*smoothstep(.7,1.4,distance)*visibility;
   float attractionWeight=smoothstep(1.5,3.5,distance)*(1.-smoothstep(6.,9.,distance))*visibility;
   alignment+=texture2D(textureVelocity,otherUV).xyz*orientation;orientWeight+=orientation;
   attraction-=away/distance*attractionWeight;attractWeight+=attractionWeight;
  }
 }
 // Exact separation at the original capacity; bounded samples for larger schools.
 for(int k=0;k<512;k++){
  if(float(k)>=uSeparationSamples)break;
  float members=groupCount(state.w);
  if(uSeparationSamples>128.&&float(k)>=members)break;
  float slot=uSeparationSamples>128.?float(k):floor(random1(id*.17+float(k)*29.7+floor(uTime*2.)*.71)*members);
  float candidate=state.w*uGroupSize+slot;
  vec2 otherUV=(vec2(mod(candidate,resolution.x),floor(candidate/resolution.x))+.5)/resolution.xy;
  vec3 away=p-texture2D(texturePosition,otherUV).xyz;
  float distanceSquared=dot(away,away);
  if(distanceSquared<.000001||distanceSquared>6.76)continue;
  float distance=sqrt(distanceSquared);
  vec3 futureAway=away+(v-texture2D(textureVelocity,otherUV).xyz)*.35;
  float futureDistance=length(futureAway);
  vec3 avoidDirection=futureDistance<distance?futureAway:away;
  float avoidDistance=max(min(distance,futureDistance),.08);
  float repulsion=1.-smoothstep(.65,1.5,avoidDistance);
  separation+=normalize(avoidDirection+vec3(.0001))*repulsion/max(avoidDistance,.22);repelWeight+=repulsion;
 }
 // Entrance headings are captured once from the off-camera spawn volumes.
 // Fade by progress through a plane, so crossing the destination cannot reverse steering.
 float release=10.+individuality*8.;
 vec3 ingress=uEntryHeadings[int(state.w)];
 vec3 arrival=schoolAnchor(state.w)+vec3(sin(id*1.73)*5.,sin(id*2.31)*1.3,cos(id*1.17)*4.);
 vec3 toArrival=arrival-p;float remaining=dot(toArrival,ingress);
 float entry=(1.-smoothstep(release,release+5.,uEntryAge))*smoothstep(-2.,9.,remaining);
 vec3 lateral=toArrival-ingress*remaining;
 vec3 entryDirection=normalize(ingress+clamp(lateral,vec3(-4.),vec3(4.))*.035+vec3(.0001));
 vec3 acceleration=separation/max(repelWeight,1.)*6.;
 float crowd=clamp(repelWeight/5.,0.,.85);
 if(orientWeight>.001){
  vec3 alignSteer=uMode>.5?alignment/orientWeight-v:normalize(alignment/orientWeight+vec3(.0001))-forward;
  acceleration+=alignSteer*uAlignment*1.4*(1.-crowd);
 }
 if(attractWeight>.001)acceleration+=attraction/attractWeight*uCohesion*.5*(1.-crowd);
 if(uMode>.5){
  // Optional art-directed curves. Switching modes preserves existing GPU state.
  float phase=mod(id,uGroupSize)/uGroupSize*6.283185+state.w*.7;
  float rate=(state.w>2.5?.25:.18)*uSpeed;
  float a=uTime*rate+phase;
  vec3 target=schoolCenter(state.w)+pathOffset(a,state.w);
  float spread=state.w>2.5?.65:.95;
  target+=vec3(sin(phase*13.),cos(phase*17.),sin(phase*19.))*spread;
  acceleration+=(pathTangent(a,state.w)*rate+(target-p)*.85-v)*1.25;
 }else{
  // Every fish owns a persistent independent direction in a third ping-pong texture.
  vec3 individual=texture2D(textureWander,uv).xyz;
  vec3 desiredDirection=normalize(forward*2.2+vec3(individual.x,individual.y*.38,individual.z)*uWander*.8+vec3(.001));
  desiredDirection=normalize(mix(desiredDirection,entryDirection,entry*.8));
  // Steering changes direction; a separate smooth propulsion controller keeps forward motion.
  acceleration+=(desiredDirection-forward)*2.*(1.-crowd*.45);
  // No common group heading and no moving-center attraction.
  // Soft habitat containment acts only near the boundary, not as an orbit.
  vec3 delta=p-schoolAnchor(state.w);
  vec3 radii=state.w>2.5?vec3(15.,5.,15.):vec3(23.,5.,21.);
  float boundary=length(delta/radii);
  if(boundary>.85)acceleration-=normalize(delta+vec3(.001))*smoothstep(.85,1.35,boundary)*2.3;
 }
 acceleration+=curlFlow(p,uTime)*uWander*.5;
 // Preserve optional path mode ingress, using the same non-reversing entrance heading.
 if(uMode>.5)acceleration=mix(acceleration,(entryDirection*(2.1+individuality*.45)*uSpeed-v)*1.1,entry*.75)+separation/max(repelWeight,1.)*entry*2.;
 float obstruction=0.;
 // Look ahead along velocity before hitting sea floor or a rock.
 vec3 predicted=p+v*1.2;
 float floorY=max(seabed(p.xz),seabed(predicted.xz))+1.4;
 acceleration.y+=(1.-smoothstep(floorY,floorY+2.,predicted.y))*2.8;
 acceleration.y-=smoothstep(-2.2,-.7,predicted.y)*3.;
 for(int k=0;k<24;k++){
  vec4 obstacle=uObstacles[k];
  vec3 delta=obstacle.xyz-p;
  float ahead=clamp(dot(delta,v)/max(dot(v,v),.05),0.,1.8);
  vec3 away=p+v*ahead-obstacle.xyz;float r=length(away);
  float danger=1.-smoothstep(obstacle.w+.5,obstacle.w+2.8,r);
  if(obstacle.w>0.){
   acceleration+=normalize(away+vec3(.001,.15,.001))*danger*4.;
   obstruction=max(obstruction,danger);
  }
 }
 float frightened=0.;
 if(uInteraction>.5&&uBurstAge>=0.&&uBurstAge<2.4){
  vec3 away=p-uBurstCenter;float r=length(away),wave=uBurstAge*8.;
  float shell=exp(-pow((r-wave)/2.3,2.))*exp(-uBurstAge*.8);
  frightened=shell;
  acceleration+=normalize(away+vec3(.001,.05,0.))*shell*24.;
 }

 if(uPointer>.01&&uInteraction>.5){
  vec3 rayDelta=p-uRayOrigin;float along=dot(rayDelta,uRayDirection);
  vec3 away=rayDelta-uRayDirection*along;float r=length(away);
  if(along>0.&&along<90.&&r<4.5){
   frightened=max(frightened,(1.-smoothstep(.0,4.5,r))*uPointer);
   vec3 fallback=normalize(cross(uRayDirection,vec3(.31,.87,.39)));
   acceleration+=normalize(away+fallback*.12)*frightened*18.;
  }
 }
 float accel=length(acceleration);if(accel>12.)acceleration*=12./accel;
 v+=acceleration*uDelta;
 v*=exp(-uDelta*.27);
 if(uMode<.5){
  float cruiseSpeed=(1.7+individuality*.35+.08*sin(uTime*.37+id*.17))*uSpeed;
  float swimSpeed=mix(cruiseSpeed,(2.+individuality*.25)*uSpeed,entry);
  swimSpeed*=mix(1.,.78,obstruction);
  swimSpeed=mix(swimSpeed,4.3*uSpeed,frightened);
  float easedSpeed=mix(length(velocity.xyz),swimSpeed,1.-exp(-uDelta*mix(.7,3.2,frightened)));
  vec3 direction=length(v)>.04?normalize(v):forward;
  v=direction*easedSpeed;
 }
 float speed=length(v),maxSpeed=mix(mix(2.5,2.8,entry),5.2,frightened)*uSpeed;
 if(speed>maxSpeed)v*=maxSpeed/speed;
 if(speed<.65*uSpeed)v=normalize(v+vec3(.01,0.,0.))*.65*uSpeed;
 // Bound heading change; Rodrigues rotation handles even opposite headings.
 vec3 oldDirection=normalize(velocity.xyz+vec3(.0001)),newDirection=normalize(v+vec3(.0001));
 float angle=acos(clamp(dot(oldDirection,newDirection),-1.,1.));
 float maxTurn=mix(mix(1.2,2.1,obstruction),3.8,frightened)*uDelta;
 if(angle>maxTurn){
  vec3 axis=cross(oldDirection,newDirection);
  if(length(axis)<.0001)axis=cross(oldDirection,abs(oldDirection.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.));
  axis=normalize(axis);
  v=(oldDirection*cos(maxTurn)+cross(axis,oldDirection)*sin(maxTurn)+axis*dot(axis,oldDirection)*(1.-cos(maxTurn)))*length(v);
 }
 // Integrate phase, so speed changes do not jump the tail animation.
 gl_FragColor=vec4(v,mod(velocity.w+uDelta*(6.5+length(v)*2.4),6.283185));
}`,Qa=ft+`
void main(){
 vec2 uv=gl_FragCoord.xy/resolution.xy;
 vec4 p=texture2D(texturePosition,uv);
 if(inactive(stateId())){gl_FragColor=p;return;}
 vec3 v=texture2D(textureVelocity,uv).xyz;
 p.xyz+=v*uDelta;
 // Emergency floor/surface safety constraints, in addition to anticipatory steering.
 p.y=clamp(p.y,seabed(p.xz)+.65,-.65);
 p.xz=clamp(p.xz,vec2(-60.,-75.),vec2(60.,40.));
 gl_FragColor=p;
}`,Ya=`
uniform sampler2D uPositions,uVelocities,uBehavior,uPrevPositions,uPrevVelocities,uPrevBehavior;
uniform float uInterpolation;
uniform float uTime,uTail;
attribute vec2 aStateUV;
attribute float aFishScale;
attribute float aPart;
attribute float aVariation;
varying vec2 vUv;
varying float vVariation;
varying vec3 vP,vN,vLocal;
varying float vPart,vPhase;
void main(){
 vec4 state=mix(texture2D(uPrevPositions,aStateUV),texture2D(uPositions,aStateUV),uInterpolation);
 vec4 oldVelocity=texture2D(uPrevVelocities,aStateUV);
 vec4 currentVelocity=texture2D(uVelocities,aStateUV);
 vec4 velocity=mix(oldVelocity,currentVelocity,uInterpolation);
 float phaseDelta=mod(currentVelocity.w-oldVelocity.w+3.14159265,6.2831853)-3.14159265;
 velocity.w=oldVelocity.w+phaseDelta*uInterpolation;
 vec3 forward=normalize(velocity.xyz+vec3(.001,0.,0.));
 vec3 reference=normalize(vec3(0.,1.,smoothstep(.85,.999,abs(forward.y))));
 vec3 side=normalize(cross(reference,forward));
 vec3 up=cross(forward,side);
 // Small banking into the group turn; avoid the singular world-up basis.
 float bank=mix(texture2D(uPrevBehavior,aStateUV).w,texture2D(uBehavior,aStateUV).w,uInterpolation);
 vec3 bankUp=up*cos(bank)+side*sin(bank);
 vec3 bankSide=side*cos(bank)-up*sin(bank);
 mat3 orientation=mat3(forward,bankUp,bankSide);
 vec3 p=position;
 float tail=clamp(-p.x+.08,0.,1.35);
 float theta=velocity.w+p.x*3.5;
 float amplitude=(.135+min(length(velocity.xyz),4.)*.008)*uTail;
 p.z+=sin(theta)*tail*tail*amplitude;
 if(aPart>.5&&aPart<1.5&&p.x>-.5)p.z+=sin(velocity.w*2.+position.y*8.)*.018*uTail;
 // Bend the shading normal with the same local deformation derivative.
 float tailDerivative=(-p.x+.08>0.&&-p.x+.08<1.35)?-1.:0.;
 float derivative=amplitude*(cos(theta)*3.5*tail*tail+sin(theta)*2.*tail*tailDerivative);
 vec3 n=normalize(vec3(normal.x-derivative*normal.z,normal.y,normal.z));
 p*=aFishScale;
 vP=state.xyz+orientation*p;vN=normalize(orientation*n);
 vLocal=position;vPart=aPart;vPhase=velocity.w;vUv=uv;vVariation=aVariation;
 gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,$a=ie+`
varying vec3 vP,vN,vLocal;
varying float vPart,vPhase;
varying vec2 vUv;
varying float vVariation;
uniform sampler2D uAlbedo;
uniform vec3 uFishTint;
uniform float uFishTintMix;
void main(){
 vec3 n=normalize(vN),view=normalize(uEye-vP);
 // Head-to-tail side UV; both sides share the anatomical diffuse texture.
 vec2 bodyUV=vUv;
 vec3 base=texture2D(uAlbedo,bodyUV).rgb;
 // Small staggered scales, filtered before they become subpixel patterns.
 vec2 scaleUV=vUv*vec2(48.,24.);
 float row=floor(scaleUV.y);vec2 cell=fract(scaleUV+vec2(mod(row,2.)*.5,0.))-.5;
 float footprint=max(length(dFdx(scaleUV)),length(dFdy(scaleUV)));
 float detail=(1.-smoothstep(.35,1.2,footprint))*(1.-smoothstep(.3,.55,vLocal.x));
 float rim=1.-smoothstep(.035,.035+max(.025,footprint*.4),abs(length(cell*vec2(1.,1.35))-.47));
 float flank=1.-smoothstep(.04,.19,abs(vLocal.y));
 base*=mix(.96,1.04,vVariation);
 base*=1.-rim*.035*detail*flank;
 base*=mix(vec3(.9,.97,1.04),vec3(1.02,1.,.94),vVariation);
 float gill=exp(-pow((vLocal.x-(.36-.65*vLocal.y*vLocal.y))*95.,2.));base*=1.-gill*.28;
 float lateral=exp(-pow((vLocal.y+.012)*100.,2.));base*=1.-lateral*.10;
 // Small curved mouth and smooth silver operculum: no painted black blocks.
 float mouth=exp(-pow((vLocal.y+.013+(vLocal.x-.7)*.055)*210.,2.))*smoothstep(.62,.74,vLocal.x);
 if(vPart<.5){base=mix(base,base*vec3(1.07,1.035,1.015),smoothstep(.30,.52,vLocal.x)*.35);}
 float roughness=mix(.25,.38,rim*detail);
 roughness=mix(roughness,.23,smoothstep(.25,.6,vLocal.x));
 vec3 q1=dFdx(vP),q2=dFdy(vP);vec2 st1=dFdx(vUv),st2=dFdy(vUv);
 vec3 T=q1*st2.y-q2*st1.y,B=-q1*st2.x+q2*st1.x;
 float invFrame=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));
 if(vPart<.5)n=normalize(n+(T*cell.x+B*cell.y)*invFrame*.045*rim*detail*flank);
 if(!gl_FrontFacing)n=-n;
 float caudal=1.-smoothstep(-.92,-.80,vLocal.x);
 float ribCoordinate=mix(vUv.x*75.398, vUv.x*226.195,caudal);
 float ribFilter=1.-smoothstep(.5,2.,fwidth(ribCoordinate));
 float finRay=mix(.2,pow(.5+.5*cos(ribCoordinate),6.),ribFilter);
 float finEdge=smoothstep(.0,.15,vUv.y);
 vec4 fin=vec4(vec3(.58+.22*finRay),mix(.94,.72,finEdge));
 if(vPart>.5&&vPart<1.5){base=mix(vec3(.20,.27,.29),vec3(.48,.57,.59),fin.r);roughness=.42;}
 if(vPart>1.5){base=vPart>3.5?vec3(.13,.16,.17):vPart>2.5?vec3(.48,.56,.53):vec3(.009,.016,.022);roughness=vPart<2.5?.11:.27;}
 // Tint the body and fins before lighting; leave eyes and mouth unchanged.
 if(vPart<1.5){
  float luminance=dot(base,vec3(.2126,.7152,.0722));
  vec3 tint=uFishTint/max(dot(uFishTint,vec3(.2126,.7152,.0722)),.10);
  base=mix(base,clamp(luminance*tint,0.,1.),uFishTintMix);
 }
 // GGX direct reflection with Schlick Fresnel and Smith masking.
 float NoL=max(dot(n,SUN),0.),NoV=max(dot(n,view),.001);
 vec3 H=normalize(view+SUN);float NoH=max(dot(n,H),0.),VoH=max(dot(view,H),0.);
 float pixelVariance=dot(dFdx(n),dFdx(n))+dot(dFdy(n),dFdy(n));
 roughness=clamp(sqrt(roughness*roughness+min(pixelVariance*.35,.18)),.18,.72);
 float a=roughness*roughness,a2=a*a;
 float denominator=NoH*NoH*(a2-1.)+1.;
 float D=a2/(3.14159265*denominator*denominator);
 float k=(roughness+1.)*(roughness+1.)*.125;
 float G=NoV/(NoV*(1.-k)+k)*NoL/max(NoL*(1.-k)+k,.001);
 float metallic=vPart<.5?mix(.25,.68,flank):vPart>2.5&&vPart<3.5?.45:0.;
 vec3 F0=mix(vec3(.04),base,metallic);
 vec3 F=F0+(1.-F0)*pow(1.-VoH,5.);
 vec3 specular=D*G*F/max(4.*NoL*NoV,.001);
 vec3 diffuse=(1.-F)*(1.-metallic)*base/3.14159265;
 float c=mix(1.,min(caustic(vP),3.),uCaustics*.28);
 float eyeReflection=vPart>1.5&&vPart<2.5?.28:1.;
 vec3 color=(diffuse+specular*eyeReflection)*NoL*vec3(2.4,2.7,2.85)*c;
 float hemisphere=n.y*.5+.5;
 vec3 ambient=mix(vec3(.10,.17,.19),vec3(.34,.46,.52),hemisphere);
 color+=base*ambient*(1.-metallic*.55);
 // One broad sky band replaces overlapping white glint lobes.
 vec3 reflected=reflect(-view,n);
 float band=exp(-pow((reflected.y-.35)/(roughness*.45+.10),2.));
 vec3 environmentF=F0+(1.-F0)*pow(1.-NoV,5.);
 vec3 environment=mix(vec3(.045,.10,.12),vec3(.32,.47,.57),smoothstep(-.35,.65,reflected.y));
 environment+=vec3(.60,.70,.76)*band*(1.-roughness*.55);
 float environmentWeight=vPart<.5?mix(.30,.85,flank):vPart>1.5&&vPart<2.5?.12:vPart>3.5?.20:.55;
 color+=environment*environmentF*environmentWeight;
 if(vPart>.5&&vPart<1.5)color+=base*max(dot(-n,SUN),0.)*.30;
 color*=exp(-vec3(.04,.016,.009)*max(-vP.y,0.));
 if(uUnderwater>.5)color=absorb(color,vP);
 float alpha=1.;
 if(vPart>.5&&vPart<1.5){alpha=fin.a; if(alpha<.08)discard; color+=vec3(.07,.15,.12)*pow(max(dot(-n,SUN),0.),2.);}
 gl_FragColor=vec4(color,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Za(s=28,t=20){const r=[],p=[],w=[],b=[],e=(u,i,n,m=0,c=0,f=0)=>(r.push(u,i,n),p.push(m),b.push(c,f),p.length-1);for(let u=0;u<=s;u++){let i=function(v){return Math.min(1,v*2.1)};const n=u/s,m=-.82+n*1.65,c=Math.pow(Math.max(Math.sin(Math.PI*n),.001),.7),f=.42+.58*i(n);for(let v=0;v<=t;v++){const S=v/t*Math.PI*2;e(m,Math.cos(S)*c*.185*f,Math.sin(S)*c*.115*f,0,n,v/t)}}for(let u=0;u<s;u++)for(let i=0;i<t;i++){const n=u*(t+1)+i,m=n+1,c=n+t+1,f=m+t+1;w.push(n,m,c,m,f,c)}const h=t>=20?5:2,o=u=>{const i=new E(...u[0]),n=new E(...u[1]),m=new E(...u[2]),c=new E().crossVectors(n.clone().sub(i),m.clone().sub(i)).normalize(),f=[];for(let v=0;v<=h;v++){const S=[];for(let F=0;F<=v;F++){const V=(v-F)/h,U=F/h,Z=1-V-U,A=i.clone().multiplyScalar(Z).addScaledVector(n,V).addScaledVector(m,U);A.addScaledVector(c,Math.sin(Math.PI*(V+U))*Math.sin(Math.PI*(v?F/v:0))*.018),S.push(e(A.x,A.y,A.z,1,.5*Z+U,V+U))}f.push(S)}for(let v=0;v<h;v++)for(let S=0;S<=v;S++)w.push(f[v][S],f[v+1][S],f[v+1][S+1]),S<v&&w.push(f[v][S],f[v+1][S+1],f[v][S+1])};o([[-.65,0,0],[-1.2,.36,0],[-1.02,0,0]]),o([[-.65,0,0],[-1.02,0,0],[-1.2,-.36,0]]),o([[-.32,.15,0],[-.12,.32,0],[.18,.17,0]]),o([[-.55,-.1,0],[-.48,-.25,0],[-.2,-.16,0]]),o([[.32,-.03,.11],[.02,-.13,.23],[-.07,-.02,.1]]),o([[.32,-.03,-.11],[-.07,-.02,-.1],[.02,-.13,-.23]]);for(const u of[-1,1])for(const i of t>=20?[!1,!0]:[!0]){const n=new pt(i?.023:.034,8,6),m=p.length,c=n.attributes.position;for(let f=0;f<c.count;f++)e(c.getX(f)+.57,c.getY(f)+.035,c.getZ(f)*.36+u*(i?.075:.065),i?2:3);for(const f of n.index.array)w.push(m+f);n.dispose()}const g=new Le;g.setAttribute("position",new Ue(r,3)),g.setAttribute("uv",new Ue(b,2)),g.setAttribute("aPart",new Ue(p,1)),g.setIndex(w),g.computeVertexNormals();const l=g.attributes.normal;for(let u=0;u<=s;u++){const i=u*(t+1),n=i+t,m=new E().fromBufferAttribute(l,i).add(new E().fromBufferAttribute(l,n)).normalize();l.setXYZ(i,m.x,m.y,m.z),l.setXYZ(n,m.x,m.y,m.z)}return g}const Ka=2048,At=1/30,Ja=2,Lt=512,eo=32768;function qt(s){return s<=2048?2048:s<=8192?8192:32768}function _t(s){const t=Math.max(0,Math.min(eo,Math.round(s)));return Array.from({length:4},(r,p)=>Math.floor(t/4)+(p<t%4?1:0))}class Nt{constructor(t,r,p,w,b,e,h=2048){C(this,"params");C(this,"renderer");C(this,"enabled");C(this,"interaction");C(this,"pointer");C(this,"entryAge");C(this,"burstCenter");C(this,"burstTime");C(this,"pointerSmooth");C(this,"rayOrigin");C(this,"rayDirection");C(this,"capacity");C(this,"groupSize");C(this,"width");C(this,"height");C(this,"groupCounts");C(this,"gpu");C(this,"gpuMilliseconds",null);C(this,"cpuSubmitMilliseconds");C(this,"timerQueries",[]);C(this,"gl");C(this,"timerExtension");C(this,"accumulator");C(this,"simulationTime");C(this,"initialPositions");C(this,"initialVelocities");C(this,"initialWander");C(this,"wanderVariable");C(this,"positionVariable");C(this,"velocityVariable");C(this,"entryHeadings",[]);C(this,"stateUVs");C(this,"variations");C(this,"scales");C(this,"geometry");C(this,"farGeometry");C(this,"textures",[]);C(this,"uniforms");C(this,"material");C(this,"mesh");C(this,"farMesh");C(this,"displayCount",0);C(this,"disposed",!1);this.params={mode:0,wander:.65,cohesion:1,speed:1,tail:1,alignment:.65},this.renderer=t,this.enabled=!0,this.interaction=!0,this.pointer=0,this.entryAge=0,this.burstCenter=new E,this.burstTime=-100,this.pointerSmooth=0,this.rayOrigin=new E,this.rayDirection=new E(0,0,-1),this.capacity=qt(h),this.groupSize=this.capacity/4,this.width=Math.sqrt(this.capacity*2),this.height=this.width/2;const o=this.capacity,g=this.width,l=this.height,u=this.groupSize;this.groupCounts=new Xe,this.groupCounts.fromArray(_t(h)),this.gpu=new Ga(g,l,t),this.gpuMilliseconds=null,this.cpuSubmitMilliseconds=0,this.timerQueries=[],this.gl=t.getContext(),this.timerExtension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2"),this.gpu.setDataType(t.extensions.has("EXT_color_buffer_float")?dt:Ve),this.accumulator=0,this.simulationTime=0;const i=this.gpu.createTexture(),n=this.gpu.createTexture(),m=this.gpu.createTexture(),c=Dt(39217),f=new Float32Array(o),v=new Float32Array(o),S=new Float32Array(o*2);for(let k=0;k<o;k++){const L=Math.floor(k/u),z=L===3,X=z?2:(L-1)*10,ue=z?-6.2:-5.5,K=z?10:-17-L*3,O=c()*2-1,ee=c()*Math.PI*2,Q=Math.cbrt(c()),te=Math.sqrt(1-O*O);i.image.data.set([X+Math.cos(ee)*te*Q*(z?3.7:6.5),ue+O*Q*1.8,K+Math.sin(ee)*te*Q*(z?2.8:4.5),L],k*4);const ae=L*1.5+.4,me=1.25+c()*.6;n.image.data.set([Math.cos(ae)*me,(c()-.5)*.2,Math.sin(ae)*me,c()*Math.PI*2],k*4),f[k]=c(),v[k]=z?.42+c()*.21:.3+c()*.23,S[k*2]=(k%g+.5)/g,S[k*2+1]=(Math.floor(k/g)+.5)/l}this.initialPositions=i,this.initialVelocities=n,this.initialWander=m,this.fillEntrance(b),this.wanderVariable=this.gpu.addVariable("textureWander",qa,m),this.positionVariable=this.gpu.addVariable("texturePosition",Qa,i),this.velocityVariable=this.gpu.addVariable("textureVelocity",Xa,n);for(const k of[this.positionVariable,this.velocityVariable,this.wanderVariable])this.gpu.setVariableDependencies(k,[this.positionVariable,this.velocityVariable,this.wanderVariable]),Object.assign(k.material.uniforms,{uGroupSize:{value:u},uGroupCounts:{value:this.groupCounts},uSeparationSamples:{value:this.capacity<=2048?512:64},uDelta:{value:0},uTime:{value:0},uCurrent:p.uCurrent||{value:.8},uMode:{value:0},uAlignment:{value:.65},uEntryAge:{value:0},uEntryHeadings:{value:this.entryHeadings},uWander:{value:.65},uCohesion:{value:1},uSpeed:{value:1},uInteraction:{value:1},uPointer:{value:0},uRayOrigin:{value:this.rayOrigin},uRayDirection:{value:this.rayDirection},uObstacles:{value:w},uBurstCenter:{value:this.burstCenter},uBurstAge:{value:-100}});this.wanderVariable.material.uniforms.uPreviousVelocity={value:null};const F=this.gpu.init();if(F)throw this.gpu.dispose(),new Error(F);this.stateUVs=S,this.variations=f,this.scales=v;const V=(k,L)=>{const z=new ma;z.index=k.index.clone();for(const[X,ue]of Object.entries(k.attributes))z.setAttribute(X,ue.clone());return z.setAttribute("aStateUV",new rt(new Float32Array(L*2),2).setUsage(st)),z.setAttribute("aVariation",new rt(new Float32Array(L),1).setUsage(st)),z.setAttribute("aFishScale",new rt(new Float32Array(L),1).setUsage(st)),z};this.geometry=V(e.near,Lt);const U=this.capacity>2048?Za(6,5):e.far;this.farGeometry=V(U,o),this.capacity>2048&&U.dispose();const Z=new jt;this.textures=[];const A=(k,L=!1)=>{const z=Z.load("/webgl-projects/shallow-sea/textures/"+k);return z.wrapS=z.wrapT=Ot,z.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),L&&(z.colorSpace=mt,z.flipY=!1,z.wrapS=z.wrapT=Qe),this.textures.push(z),{value:z}};this.uniforms={...p,uFishTint:{value:new vt("#78b3d4")},uFishTintMix:{value:0},uTail:{value:1},uInterpolation:{value:0},uPrevPositions:{value:i},uPrevVelocities:{value:n},uPrevBehavior:{value:m},uBehavior:{value:this.gpu.getCurrentRenderTarget(this.wanderVariable).texture},uAlbedo:A("sardine-albedo-v16.jpg",!0),uPositions:{value:this.gpu.getCurrentRenderTarget(this.positionVariable).texture},uVelocities:{value:this.gpu.getCurrentRenderTarget(this.velocityVariable).texture}},this.material=new $({uniforms:this.uniforms,vertexShader:Ya,fragmentShader:$a,alphaToCoverage:t.capabilities.maxSamples>0,side:xe}),this.mesh=new ce(this.geometry,this.material),this.mesh.frustumCulled=!1,r.add(this.mesh),this.farMesh=new ce(this.farGeometry,this.material),this.farMesh.frustumCulled=!1,r.add(this.farMesh),this.setDisplayCount(h)}burst(t,r){if(!this.enabled||!this.interaction)return;let p=25,w=1/0;for(let b=0;b<4;b++){const e=r*.12+b*2.094,o=(b===3?new E(2+Math.sin(r*.1)*2.2,-6.2+Math.sin(r*.16)*.6,10+Math.sin(r*.13)*2):new E((b-1)*10+Math.sin(e)*3,-5.5+Math.sin(e*.7)*.9,-17-b*3+Math.cos(e*.83)*3)).sub(t.origin),g=o.dot(t.direction);if(g<0)continue;const u=o.addScaledVector(t.direction,-g).length()/(b===3?4:7)+g*.004;u<w&&(w=u,p=ve.clamp(g,4,70))}this.burstCenter.copy(t.origin).addScaledVector(t.direction,p),this.burstTime=r}fillEntrance(t){this.entryHeadings.length||(this.entryHeadings=Array.from({length:4},()=>new E));for(const l of this.entryHeadings)l.set(0,0,0);t.updateMatrixWorld();const r=new E;t.getWorldDirection(r);const p=new E().setFromMatrixColumn(t.matrixWorld,0),w=new E().setFromMatrixColumn(t.matrixWorld,1),b=Math.tan(ve.degToRad(t.fov)*.5),e=Dt(17013),h=this.capacity||Ka,o=this.groupSize||512,g=Math.ceil(o/64);for(let l=0;l<h;l++){const u=Math.floor(l/o),i=l%o,n=i%8,m=Math.floor(i/8)%8,c=Math.floor(i/64)*8/g,f=u<2?14+c*.8:-7-c*.8,v=t.position.clone().addScaledVector(r,f),S=(Math.max(f,0)*b*t.aspect+5+n*.7)*(u%2===0?-1:1);v.addScaledVector(p,S),v.addScaledVector(w,(m-3.5)*.6),v.add(new E((e()-.5)*.08,(e()-.5)*.08,(e()-.5)*.08));const F=v.x,V=v.z,U=-13.5+2.2*Math.sin(F*.055+.4)*Math.sin(V*.071)+1.1*Math.sin(F*.12+V*.083)+.24*Math.sin(F*.32+V*.16);v.y=ve.clamp(v.y,U+.8,-.8);const Z=u===3?new E(2,-6.2,10):new E((u-1)*10,-5.5,-17-u*3);Z.add(new E((n-3.5)*.75,(m-3.5)*.4,(c-3.5)*.6));const A=Z.sub(v).normalize();this.entryHeadings[u].add(A),this.initialPositions.image.data.set([v.x,v.y,v.z,u],l*4),this.initialVelocities.image.data.set([A.x*2,A.y*2,A.z*2,e()*Math.PI*2],l*4);const k=e()*2-1,L=e()*Math.PI*2,z=Math.sqrt(1-k*k);this.initialWander.image.data.set([Math.cos(L)*z,k,Math.sin(L)*z,0],l*4)}for(const l of this.entryHeadings)l.normalize();for(const l of[this.initialPositions,this.initialVelocities,this.initialWander])l.needsUpdate=!0}replayEntrance(t){this.fillEntrance(t),this.accumulator=0,this.entryAge=0,this.burstTime=-100,this.pointer=0,this.pointerSmooth=0;for(const r of[this.positionVariable,this.velocityVariable,this.wanderVariable])for(const p of r.renderTargets)this.gpu.renderTexture(r.initialValueTexture,p)}setDisplayCount(t){if(!Number.isFinite(Number(t)))return this.displayCount;this.displayCount=ve.clamp(Math.round(Number(t)),0,this.capacity);const r=_t(this.displayCount);this.groupCounts.fromArray(r);const p=Math.min(Lt,r[3]),w=(e,h)=>{const o=e.getAttribute("aStateUV"),g=e.getAttribute("aVariation"),l=e.getAttribute("aFishScale");h.forEach((u,i)=>{o.array.set(this.stateUVs.subarray(u*2,u*2+2),i*2),g.array[i]=this.variations[u],l.array[i]=this.scales[u]}),o.needsUpdate=g.needsUpdate=l.needsUpdate=!0,e.instanceCount=h.length};w(this.geometry,Array.from({length:p},(e,h)=>3*this.groupSize+h));const b=[];for(let e=0;e<Math.max(...r);e++)for(let h=0;h<4;h++)e<r[h]&&(h!==3||e>=p)&&b.push(h*this.groupSize+e);return w(this.farGeometry,b),this.setEnabled(this.enabled),this.displayCount}pollGpuTimer(){if(!this.timerExtension)return;const t=this.gl,r=this.timerExtension;if(t.getParameter(r.GPU_DISJOINT_EXT)){for(const{query:p}of this.timerQueries)t.deleteQuery(p);this.timerQueries=[],this.gpuMilliseconds=null;return}for(;this.timerQueries.length&&t.getQueryParameter(this.timerQueries[0].query,t.QUERY_RESULT_AVAILABLE);){const{query:p,steps:w}=this.timerQueries.shift(),b=t.getQueryParameter(p,t.QUERY_RESULT)/1e6/w;this.gpuMilliseconds=this.gpuMilliseconds===null?b:this.gpuMilliseconds*.8+b*.2,t.deleteQuery(p)}}setColor(t,r){!/^#[0-9a-f]{6}$/i.test(t)||!Number.isFinite(Number(r))||(this.uniforms.uFishTint.value.set(t),this.uniforms.uFishTintMix.value=ve.clamp(Number(r),0,1))}setEnabled(t){this.enabled=t,this.mesh.visible=t&&this.geometry.instanceCount>0,this.farMesh.visible=t&&this.farGeometry.instanceCount>0}update(t,r){if(this.pollGpuTimer(),!this.enabled||this.displayCount===0)return;t>0&&(this.accumulator=Math.min(this.accumulator+t,Ja*At));const p=At,w=performance.now();let b=null,e=0;for(this.accumulator>=p&&this.timerExtension&&this.timerQueries.length<4&&(b=this.gl.createQuery(),b&&this.gl.beginQuery(this.timerExtension.TIME_ELAPSED_EXT,b));this.accumulator>=p;){e++,this.accumulator-=p,this.entryAge+=p,this.simulationTime+=p,this.pointerSmooth+=(this.pointer-this.pointerSmooth)*(1-Math.exp(-p*8));for(const h of[this.positionVariable,this.velocityVariable,this.wanderVariable]){const o=h.material.uniforms;o.uEntryAge.value=this.entryAge,o.uAlignment.value=this.params.alignment,o.uMode.value=this.params.mode,o.uWander.value=this.params.wander,o.uCohesion.value=this.params.cohesion,o.uSpeed.value=this.params.speed,o.uDelta.value=p,o.uTime.value=this.simulationTime,o.uPointer.value=this.pointerSmooth,o.uBurstAge.value=r-this.burstTime,o.uInteraction.value=this.interaction?1:0}this.wanderVariable.material.uniforms.uPreviousVelocity.value=this.gpu.getAlternateRenderTarget(this.velocityVariable).texture,this.gpu.compute()}b&&(this.gl.endQuery(this.timerExtension.TIME_ELAPSED_EXT),this.timerQueries.push({query:b,steps:e})),e&&(this.cpuSubmitMilliseconds=(performance.now()-w)/e),this.uniforms.uTail.value=this.params.tail,this.uniforms.uInterpolation.value=this.accumulator/p,this.uniforms.uPrevPositions.value=this.gpu.getAlternateRenderTarget(this.positionVariable).texture,this.uniforms.uPrevVelocities.value=this.gpu.getAlternateRenderTarget(this.velocityVariable).texture,this.uniforms.uPrevBehavior.value=this.gpu.getAlternateRenderTarget(this.wanderVariable).texture,this.uniforms.uBehavior.value=this.gpu.getCurrentRenderTarget(this.wanderVariable).texture,this.uniforms.uPositions.value=this.gpu.getCurrentRenderTarget(this.positionVariable).texture,this.uniforms.uVelocities.value=this.gpu.getCurrentRenderTarget(this.velocityVariable).texture}dispose(){if(!this.disposed){this.disposed=!0;for(const{query:t}of this.timerQueries)this.gl.deleteQuery(t);this.timerQueries=[],this.mesh.removeFromParent(),this.farMesh.removeFromParent(),this.farGeometry.dispose(),this.geometry.dispose(),this.material.dispose(),this.gpu.dispose(),this.textures.forEach(t=>t.dispose())}}}async function to(s){const t={};return await Promise.all(["near","far"].map(async r=>{const p=await fetch("/webgl-projects/shallow-sea/models/sardine-"+r+"-v22.json",{signal:s});if(!p.ok)throw new Error("鱼模型加载失败 "+p.status);const w=await p.json(),b=new Le;for(const[h,o]of[["position",3],["normal",3],["uv",2],["aPart",1]]){const g=w.attributes[h];if(!g||g.some(l=>!Number.isFinite(l)))throw new Error("鱼模型属性异常");b.setAttribute(h,new Ue(g,o))}const e=b.attributes.position.count;if(w.index.some(h=>h<0||h>=e)||b.attributes.normal.count!==e||b.attributes.uv.count!==e||b.attributes.aPart.count!==e)throw new Error("鱼模型索引异常");b.setIndex(w.index),b.computeBoundingSphere(),t[r]=b})),t}const ut={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new J(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};let Ye;async function ao(s){const t=await fetch("/webgl-projects/shallow-sea/models/reef-v25.json",{signal:s});if(!t.ok)throw new Error("珊瑚模型加载失败 "+t.status);Ye=await t.json()}function Xt(s){const t=new Le;for(const[r,p]of[["position",3],["normal",3],["uv",2]])t.setAttribute(r,new Ue(s[r],p));return t.setIndex(s.index),t.computeBoundingSphere(),t}const oo=()=>Ye.rocks.map(s=>s.map(Xt)),io=s=>Xt(s?Ye.kelp:Ye.grass);function no(s,t,r,p,w){let b=251104;const e=()=>(b=Math.imul(b,1664525)+1013904223>>>0,b/4294967296),h=r.clone();h.uniforms=r.uniforms,h.vertexShader=`varying vec3 vP,vN;
 void main(){mat3 b=mat3(instanceMatrix);vec3 n=b[0]*normal.x/dot(b[0],b[0])+b[1]*normal.y/dot(b[1],b[1])+b[2]*normal.z/dot(b[2],b[2]);
 vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`;const o=new pe(t[3][2],h,1e3),g=new Ht;let l=0;for(let n=0;n<2500&&l<1e3;n++){const m=(e()-.5)*104,c=e()*110-70;if(w.some(S=>Math.hypot(m-S.x,c-S.z)<S.w*.78))continue;const f=Math.abs(m-Math.sin(c*.075)*3)>5,v=(.065+e()*.19)*(f?1.65:.6);g.position.set(m,p(m,c)+v*.08,c),g.rotation.set(e()*.22,e()*6.28,e()*.18),g.scale.set(v*(.7+e()*.5),v*(.28+e()*.25),v*(.65+e()*.5)),g.updateMatrix(),o.setMatrixAt(l++,g.matrix)}o.name="pebbles",o.count=l,o.computeBoundingSphere(),s.add(o);const u=new pe(t[3][2],h,3600);let i=0;for(let n=0;n<24e3&&i<3600;n++){const m=(e()-.5)*60,c=e()*60-25;if(w.some(F=>Math.hypot(m-F.x,c-F.z)<F.w*.82))continue;const f=Math.abs(m-Math.sin(c*.075)*3)>5,v=.5+.5*Math.sin(m*.83+Math.sin(c*.42)*2)*Math.sin(c*.63);if(e()>(f?.35+.65*v:.22))continue;const S=(.023+e()**3*.115)*(f?1:.7);g.position.set(m,p(m,c)+S*.09,c),g.rotation.set(e()*.4,e()*6.28,e()*.3),g.scale.set(S*(.8+e()*.7),S*(.32+e()*.25),S*(.7+e()*.5)),g.updateMatrix(),u.setMatrixAt(i++,g.matrix)}return u.name="sand-fragments-v29",u.count=i,u.computeBoundingSphere(),s.add(u),o}function $e(s,t,{directory:r="reef-v25",albedoExtension:p="jpg",repeat:w=!0}={}){const b=typeof document<"u";let e=0;const h={value:b?0:1};s.uniforms.uSurfaceReady=h;for(const[o,g,l]of[["uSurfaceAlbedo","albedo."+p,!0],["uSurfaceNormal","normal-roughness.png",!1]]){const u="/webgl-projects/shallow-sea/textures/"+r+"/"+t+"-"+g,i=b?new jt().load(u,()=>{++e===2&&(h.value=1)},void 0,n=>console.warn("Surface texture unavailable; using procedural material:",u,n)):new fa;i.userData.previewImage=u,i.userData.previewRepeat=w,i.wrapS=i.wrapT=w?Ot:Qe,i.anisotropy=4,i.colorSpace=l?mt:ha,s.uniforms[o]={value:i}}}const Gt=ie+`
uniform float uCurrent;
varying vec3 vP,vN;varying vec2 vUv;varying float vSeed;
void main(){
 vec3 p=position;vUv=uv;vec3 root=instanceMatrix[3].xyz;vSeed=hash(root.xz);
 mat3 basis=mat3(instanceMatrix);vec3 flow=vec3(.92,0.,.38);
 float phase=uTime*.65+root.x*.09+root.z*.06;
 float amplitude=uCurrent*(.20+.12*sin(phase)+.06*sin(phase*1.61+vSeed*6.28));
 float h=max(p.y,0.);float lengthY=length(basis[1]);
 vec3 localFlow=vec3(dot(flow,basis[0])/dot(basis[0],basis[0]),0.,dot(flow,basis[2])/dot(basis[2],basis[2]));
 float bend=h*h*amplitude*pow(lengthY,.8);
 p+=localFlow*bend;
 vec3 n=normal;n.y-=2.*h*amplitude*pow(lengthY,.8)*dot(n,localFlow);
 n=normalize(basis[0]*n.x/dot(basis[0],basis[0])+basis[1]*n.y/dot(basis[1],basis[1])+basis[2]*n.z/dot(basis[2],basis[2]));
 vec4 world=modelMatrix*instanceMatrix*vec4(p,1.);vP=world.xyz;vN=mat3(modelMatrix)*n;
 gl_Position=projectionMatrix*viewMatrix*world;
}`,Wt=ie+`
uniform float uKelp,uSurfaceReady;
uniform sampler2D uSurfaceAlbedo,uSurfaceNormal;
varying vec3 vP,vN;varying vec2 vUv;varying float vSeed;
void main(){
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
 vec4 leaf=texture2D(uSurfaceAlbedo,vUv),mapped=texture2D(uSurfaceNormal,vUv);
 vec3 dp1=dFdx(vP),dp2=dFdy(vP);vec2 uv1=dFdx(vUv),uv2=dFdy(vUv);
 float det=uv1.x*uv2.y-uv1.y*uv2.x;
 vec3 tangent=(dp1*uv2.y-dp2*uv1.y)*sign(det),bitangent=(dp2*uv1.x-dp1*uv2.x)*sign(det);
 tangent=normalize(tangent-n*dot(n,tangent)+vec3(.000001));bitangent=normalize(bitangent-n*dot(n,bitangent)+vec3(.000001));
 n=normalize(n+uSurfaceReady*.38*(tangent*(mapped.x*2.-1.)+bitangent*(mapped.y*2.-1.)));
 float veinCoordinate=vUv.x*30.+vUv.y*5.;
 float veins=.5+.5*sin(veinCoordinate)*(1.-smoothstep(.5,2.,fwidth(veinCoordinate)));
 float midrib=exp(-pow((vUv.x-.5)*30.,2.));
 vec3 green=mix(vec3(.075,.18,.025),vec3(.35,.48,.11),vUv.y);
 vec3 brown=mix(vec3(.12,.10,.035),vec3(.35,.25,.065),vUv.y);
 vec3 base=mix(green,brown,uKelp)*(mix(.72,1.22,vSeed)+veins*.04+midrib*.08);
 base=mix(base,leaf.rgb*mix(.80,1.28,vSeed),uSurfaceReady*.88);
 float transmission=mix(.72,leaf.a,uSurfaceReady);
 float front=max(dot(n,SUN),0.),back=max(dot(-n,SUN),0.);
 float c=mix(1.,min(caustic(vP),3.),uCaustics*.45);
 vec3 color=base*(vec3(.21,.29,.27)+vec3(.95,1.,.73)*front*c+vec3(.64,.72,.30)*back*transmission);
 vec3 V=normalize(uEye-vP),H=normalize(V+SUN);
 float exponent=mix(32.,mix(65.,15.,mapped.a),uSurfaceReady);
 float spec=pow(max(dot(n,H),0.),exponent)*.09;
 color+=vec3(.48,.58,.33)*spec;
 color*=exp(-vec3(.030,.014,.009)*max(-vP.y,0.));
 if(uUnderwater>.5)color=absorb(color,vP);
 gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function It(s=!1){return io(s)}function ro(s,t,r,p){let w=98241;const b=()=>(w=Math.imul(w,1664525)+1013904223>>>0,w/4294967296),e=(T,P)=>T+(P-T)*b(),h=new Ht,o={value:.8},g=new Et;s.add(g);const l=new $({uniforms:{...t,uCurrent:o,uKelp:{value:0}},vertexShader:Gt,fragmentShader:Wt,side:xe}),u=new $({uniforms:{...t,uCurrent:o,uKelp:{value:1}},vertexShader:Gt,fragmentShader:Wt,side:xe}),i=new pe(It(),l,5400),n=new pe(It(!0),u,150);$e(l,"grass",{directory:"reef-v30",albedoExtension:"png",repeat:!1}),$e(u,"kelp",{directory:"reef-v30",albedoExtension:"png",repeat:!1});function m(T,P,D,W,I,_,G){h.position.set(D,r(D,W)-.035,W),h.rotation.set(0,G,e(-.12,.12)),h.scale.set(_,I,_),h.updateMatrix(),T.setMatrixAt(P,h.matrix)}function c(T,P){return!p.some(D=>D.w>1.8&&Math.hypot(T-D.x,P-D.z)<D.w*.8)}let f=0;for(let T=0;T<160;T++){const P=e(-48,48),D=e(-65,36),W=Math.sin(D*.075)*3;if(Math.abs(P-W)<4.2||!c(P,D))continue;const I=e(.8,2.5),_=e(.5,1.5),G=e(0,6.28);for(let B=0;B<45&&f<5400;B++){const H=e(0,6.28),Y=Math.sqrt(b())*I,q=P+Math.cos(H)*Y,x=D+Math.sin(H)*Y;c(q,x)&&m(i,f++,q,x,_*e(.65,1.45),e(.6,1.5),G+e(-.9,.9))}}i.count=f;let v=0;for(let T=0;T<240&&v<150;T++){const P=(T%2?1:-1)*e(13,45),D=e(-65,12);c(P,D)&&m(n,v++,P,D,e(2.2,5.8),e(1.2,2.8),e(0,6.28))}n.count=v,g.add(i,n);const S=new Et;s.add(S);function F(T){return new $({uniforms:{...t,uColor:{value:new vt(T)}},side:xe,vertexShader:ie+`
 varying vec3 vP,vN;void main(){mat3 b=mat3(instanceMatrix);vN=normalize(b[0]*normal.x/dot(b[0],b[0])+b[1]*normal.y/dot(b[1],b[1])+b[2]*normal.z/dot(b[2],b[2]));vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:ie+`
 uniform vec3 uColor;varying vec3 vP,vN;void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float c=mix(1.,min(caustic(vP),3.),uCaustics*.4);vec3 color=uColor*(.7+noise(vP.xz*18.)*.3)*(vec3(.25,.38,.39)+max(dot(n,SUN),0.)*c);if(uUnderwater>.5)color=absorb(color,vP);gl_FragColor=vec4(color,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}const V=new pt(1,12,6,0,Math.PI*2,0,Math.PI*.55),U=new pe(V,F("#ada588"),260),Z=new ga([new J(.16,0),new J(.24,.2),new J(.22,.5),new J(.19,.62),new J(.12,.62),new J(.11,.52),new J(.08,.12)],12),A=new pe(Z,F("#806a35"),90);for(const[T,P,D]of[[U,260,!1],[A,90,!0]]){let W=0;for(let I=0;I<P*8&&W<P;I++){const _=p[Math.floor(b()*p.length)];if(!_||_.w<1.8)continue;const G=e(0,6.28),B=_.w*e(1.12,1.48),H=_.x+Math.cos(G)*B,Y=_.z+Math.sin(G)*B;if(!c(H,Y))continue;h.position.set(H,r(H,Y)+.018,Y),h.rotation.set(0,G,0);const q=e(.12,.38);h.scale.set(q,D?q*e(1.1,2.5):q*.26,q),h.updateMatrix(),T.setMatrixAt(W++,h.matrix)}T.count=W,S.add(T)}const k=new pe(i.geometry,l,540),L=[[-7,11,1.5],[11,12,1.3],[-12,6,1.2],[18,-1,1.05],[-17,-6,1],[24,-9,1]];let z=72401;const X=()=>(z=Math.imul(z,1664525)+1013904223>>>0,z/4294967296);let ue=0;for(let T=0;T<540;T++){const[P,D,W]=L[T%L.length],I=X()*6.28318,_=Math.sqrt(X())*1.4,G=P+Math.cos(I)*_,B=D+Math.sin(I)*_;if(!c(G,B))continue;h.position.set(G,r(G,B)-.035,B),h.rotation.set(0,I+X()*1.5,(X()-.5)*.16);const H=.65+X()*.7;h.scale.set(H,W*(.7+X()*.7),H),h.updateMatrix(),k.setMatrixAt(ue++,h.matrix)}k.name="foreground-grass-v27",k.count=ue,g.add(k);const K=new pe(i.geometry,l,2600),O=new pe(n.geometry,u,90);K.name="rear-grass-v35",O.name="rear-kelp-v35",w=35091;let ee=0,Q=0;for(let T=0;T<100&&ee<2600;T++){const P=e(-44,44),D=e(33,88);if(Math.abs(P-5)<5||!c(P,D))continue;const W=e(.9,2.6),I=e(.8,1.8),_=e(0,6.28);for(let G=0;G<38&&ee<2600;G++){const B=e(0,6.28),H=Math.sqrt(b())*W,Y=P+Math.cos(B)*H,q=D+Math.sin(B)*H;Math.abs(Y-5)<4||!c(Y,q)||m(K,ee++,Y,q,I*e(.65,1.3),e(.65,1.35),_+e(-.8,.8))}}for(let T=0;T<240&&Q<90;T++){const P=(T%2?1:-1)*e(14,43),D=e(35,85);c(P,D)&&m(O,Q++,P,D,e(2.5,5.4),e(1.2,2.4),e(0,6.28))}K.count=ee,O.count=Q,g.add(K,O);for(const T of[i,n,U,A,k,K,O])T.computeBoundingSphere(),T.boundingSphere.radius+=5;const te=i.count,ae=n.count,me=k.count;return{group:g,details:S,grass:i,kelp:n,shells:U,sponges:A,foregroundGrass:k,rearGrass:K,rearKelp:O,current:o,setDensity(T){const P=ve.clamp(T,0,1);i.count=Math.floor(te*P),n.count=Math.floor(ae*P),k.count=Math.floor(me*P),K.count=Math.floor(ee*P),O.count=Math.floor(Q*P)},stats:{rearGrass:ee,rearKelp:Q,grass:te,foregroundGrass:me,kelp:ae,shells:U.count,sponges:A.count},dispose(){var T,P;for(const D of[i,n,U,A]){for(const W of["uSurfaceAlbedo","uSurfaceNormal"])(P=(T=D.material.uniforms[W])==null?void 0:T.value)==null||P.dispose();D.geometry.dispose(),D.material.dispose()}K.removeFromParent(),O.removeFromParent(),k.removeFromParent(),g.removeFromParent(),S.removeFromParent()}}}const Bt=(s,t,r)=>{const p=Math.min(1,Math.max(0,(r-s)/(t-s)));return p*p*(3-2*p)};function so(s,t){const r=(1-Bt(26,32,Math.abs(s)))*(1-Bt(26,32,Math.abs(t))),p=s*6.8+t*1.35+Math.sin(t*.28)*1.6+Math.sin(s*.19+t*.17)*1.2,w=.6+.4*Math.sin(s*.13-t*.11)**2;return r*w*(Math.sin(p)*.031+Math.sin(p*2+.7)*.008)}function lo(s){const t=[];for(let o=-160;o<-32;o+=1.25)t.push(o);t.at(-1)!==-32&&t.push(-32);for(let o=-31.75;o<=32;o+=.25)t.push(o);for(let o=33.25;o<160;o+=1.25)t.push(o);t.push(160);const r=t.length,p=new Float32Array(r*r*3),w=new Float32Array(r*r*3),b=new Uint32Array((r-1)*(r-1)*6);let e=0;for(let o=0;o<r;o++)for(let g=0;g<r;g++){const l=t[g],u=t[o],i=(o*r+g)*3,n=.015;p.set([l,s(l,u),u],i);const m=-(s(l+n,u)-s(l-n,u))/(2*n),c=-(s(l,u+n)-s(l,u-n))/(2*n),f=Math.hypot(m,1,c);if(w.set([m/f,1/f,c/f],i),g<r-1&&o<r-1){const v=o*r+g;b.set([v,v+r,v+1,v+1,v+r,v+r+1],e),e+=6}}const h=new Le;return h.setAttribute("position",new Ae(p,3)),h.setAttribute("normal",new Ae(w,3)),h.setIndex(new Ae(b,1)),h.computeBoundingSphere(),h}async function co(s){if(await ao(s.abort.signal),s.abort.signal.aborted)throw new Error("Shallow sea initialization cancelled");let t=s.host.clientWidth,r=s.host.clientHeight;const p=globalThis.devicePixelRatio;s.onResize(()=>{t=s.host.clientWidth,r=s.host.clientHeight});const w=a=>s.requestFrame(a),b=(a,y)=>s.setTimer(a,y),e=a=>s.query(a),h=e("#loading");let o;try{o=new xa({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0})}catch(a){throw h.textContent="无法初始化 WebGL，请启用浏览器硬件加速后刷新。",a}s.own(()=>{o.dispose(),o.forceContextLoss()}),o.setPixelRatio(Math.min(p,2)),o.setSize(t,r),o.toneMapping=ya,o.toneMappingExposure=1.22,o.outputColorSpace=mt,e("#app").appendChild(o.domElement),o.info.autoReset=!1;const g=new Ee;s.own(()=>kt(g));const l=new lt(64,t/r,.08,350),u={clarity:1,caustics:1,rays:1,bloom:.6,waves:1,auto:!0,particles:!0,density:.85,current:.8},i={uWaterTint:{value:new vt("#3c90bc")},uWaterTintMix:{value:0},uTime:{value:0},uClarity:{value:1},uCaustics:{value:1},uWaves:{value:1},uEye:{value:l.position},uUnderwater:{value:1},uReflectionPass:{value:0},uReflection:{value:null},uReflectionMatrix:{value:new ba},uNearCausticMap:{value:null},uNearCausticCenter:{value:new J(0,2)},uNearCausticExtent:{value:48},uCausticMap:{value:null},uCausticCenter:{value:new J(0,-10)},uCausticExtent:{value:110}};let n=8145;const m=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),c=(a,y)=>a+(y-a)*m(),f=(a,y)=>-13.5+2.2*Math.sin(a*.055+.4)*Math.sin(y*.071)+1.1*Math.sin(a*.12+y*.083)+.24*Math.sin(a*.32+y*.16)+so(a,y);function v(a){return new $({uniforms:{...i,uRock:{value:a}},vertexShader:Wa,fragmentShader:Ia})}const S=v(0),F=v(1);$e(S,"sand"),$e(F,"rock",{directory:"reef-v30",albedoExtension:"png"});const V=new Ce(1536,1536,{type:Ve,minFilter:ct,magFilter:Se,depthBuffer:!1});s.own(()=>V.dispose()),V.texture.generateMipmaps=!0,V.texture.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),i.uCausticMap.value=V.texture;const U=new Ee,Z=new wa,A=new Re(124,124,384,384);A.rotateX(-Math.PI/2);const k=new $({uniforms:{...i,uCausticMap:{value:null}},vertexShader:Vt,fragmentShader:Ut,side:xe,transparent:!0,blending:Rt,depthTest:!1,depthWrite:!1,toneMapped:!1}),L=new ce(A,k);L.frustumCulled=!1,U.add(L);const z=new Ce(2048,2048,{type:Ve,minFilter:ct,magFilter:Se,depthBuffer:!1});s.own(()=>z.dispose()),z.texture.generateMipmaps=!0,z.texture.anisotropy=Math.min(8,o.capabilities.getMaxAnisotropy()),i.uNearCausticMap.value=z.texture;const X=new Ee,ue=new Re(54,54,640,640);ue.rotateX(-Math.PI/2);const K=new $({uniforms:{...i,uCausticMap:{value:null},uNearCausticMap:{value:null},uCausticCenter:i.uNearCausticCenter,uCausticExtent:i.uNearCausticExtent},vertexShader:Vt,fragmentShader:Ut,side:xe,transparent:!0,blending:Rt,depthTest:!1,depthWrite:!1,toneMapped:!1}),O=new ce(ue,K);O.frustumCulled=!1,X.add(O);const ee=lo(f);g.add(new ce(ee,S));const Q=oo();s.own(()=>Q.flat().forEach(a=>a.dispose()));const te=[];function ae(a,y,M,j=1){const Fe=Q[Math.floor(m()*7)],le=new Fa;for(let ge=0;ge<Fe.length;ge++)le.addLevel(new ce(Fe[ge],F),[0,35,75][ge],.12);le.position.set(a,f(a,y)+M*.2,y),le.scale.set(M*j,M*c(.48,.85),M*c(.65,1)),le.rotation.y=c(0,6.28),g.add(le),M>1.8&&te.push(new Xe(a,le.position.y,y,M*j*.85))}for(const[a,y,M]of[[-13,-2,5.1],[-20,-11,4.8],[17,-19,5.3],[23,-27,6.2],[-31,-38,7],[8,-45,4.8],[36,-6,6.5]]){ae(a,y,M,1.2);for(let j=0;j<7;j++)ae(a+c(-8,8),y+c(-7,7),c(.6,2.6))}for(let a=0;a<95;a++){const y=c(-100,100),M=c(-100,70);Math.abs(y)<10&&M>-35&&M<20||ae(y,M,c(.25,1.8))}const me=te.slice(),T=n;n=35017;for(const[a,y,M]of[[-11,38,3.4],[18,43,4.5],[-26,52,5.7],[30,64,6],[-17,77,5],[9,88,4.2],[-43,36,5],[46,39,5.6]]){ae(a,y,M,1.15);for(let j=0;j<6;j++)ae(a+c(-5,5),y+c(-5,5),c(.5,2.1))}n=T;const P=te.slice().sort((a,y)=>Math.hypot(a.x,a.z-12)-Math.hypot(y.x,y.z-12)).slice(0,24);for(const a of[S,F])a.uniforms.uContactCount={value:P.length},a.uniforms.uContactRocks={value:Array.from({length:24},(y,M)=>P[M]||new Xe)};const D=ro(g,i,f,te);no(D.details,Q,F,f,te),D.setDensity(u.density),i.uCurrent=D.current;const W=new Re(360,360,240,240);W.rotateX(-Math.PI/2);const I=new ce(W,new $({uniforms:i,vertexShader:Ba,fragmentShader:ja,side:xe}));g.add(I);const _=new ce(new pt(250,32,16),new $({side:Sa,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vP;void main(){vec4 p=modelMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:ie+`varying vec3 vP;void main(){vec3 d=normalize(vP-uEye);vec3 c=uUnderwater>.5?seaColor(d):sky(d);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));g.add(_);const G=new Le,B=new Float32Array(1600*3),H=new Float32Array(1600);for(let a=0;a<1600;a++)B[a*3]=c(-65,65),B[a*3+1]=c(-15,-.5),B[a*3+2]=c(-85,65),H[a]=c(1,4);G.setAttribute("position",new Ae(B,3)),G.setAttribute("aSize",new Ae(H,1));const Y=new Ca(G,new $({uniforms:i,transparent:!0,depthWrite:!1,vertexShader:"uniform float uTime,uCurrent;attribute float aSize;varying float vDepth;void main(){vec3 p=position;p.x+=sin(uTime*.13+p.z)*.25*uCurrent;p.z+=sin(uTime*.11+p.x)*.1*uCurrent;p.y+=sin(uTime*.17+p.x)*.16;vec4 mv=modelViewMatrix*vec4(p,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*45./max(vDepth,1.),1.,7.);}",fragmentShader:"varying float vDepth;void main(){float r=length(gl_PointCoord-.5)*2.;float a=exp(-r*r*5.)*(1.-smoothstep(.6,1.,r))*.20*exp(-vDepth*.025);gl_FragColor=vec4(.66,.87,.83,a);}"}));g.add(Y);const q=me.sort((a,y)=>y.w-a.w).slice(0,24);for(;q.length<24;)q.push(new Xe(0,0,0,0));let x,de;s.own(()=>{x==null||x.dispose(),de==null||de.near.dispose(),de==null||de.far.dispose()});async function Qt(){try{const a=de=await to(s.abort.signal),y=new lt(64,t/r,.1,200);if(y.position.set(4,-6.5,24),y.lookAt(-3,-8,-20),s.abort.signal.aborted){a.near.dispose(),a.far.dispose();return}x=new Nt(o,g,i,q,y,a,+e("#fishCount").value),x.setEnabled(e("#fishEnabled").checked),x.interaction=e("#fishInteraction").checked;for(const[M,j]of[["fishMode","mode"],["fishWander","wander"],["fishCohesion","cohesion"],["fishSpeed","speed"],["fishTail","tail"],["fishAlignment","alignment"]])x.params[j]=+e("#"+M).value;x.setDisplayCount(+e("#fishCount").value),Te()}catch(a){console.error("GPU fish initialization:",a),e("#fishStatus").textContent="GPU 鱼群初始化失败："+String(a),e("#fishEnabled").checked=!1,e("#fishEnabled").disabled=!0,e("#fishInteraction").disabled=!0}}if(await Qt(),s.abort.signal.aborted)throw new Error("Shallow sea initialization cancelled");function Te(){x&&(e("#fishStatus").textContent=x.enabled?`${x.displayCount} 条参与模拟 · ${x.width}×${x.height} 状态纹理 · 精细模型 ${x.geometry.instanceCount} / 简模 ${x.farGeometry.instanceCount}`:"鱼群已隐藏")}let _e=!1;function ht(a){if(e("#fishCount").value=String(a),e("#fishCountOut").textContent=a+" 条",!(!x||_e)){if(qt(a)===x.capacity){x.setDisplayCount(a),Te();return}_e=!0,e("#fishCount").disabled=!0,e("#fishStatus").textContent="正在切换鱼群规模…",w(()=>w(()=>{const y=x;if(!(!y||!de))try{const M=new Nt(o,g,i,q,l,de,a);Object.assign(M.params,y.params),M.interaction=y.interaction,M.setEnabled(e("#fishEnabled").checked),x=M,y.dispose(),Te()}catch(M){e("#fishCount").value=String(y.displayCount),e("#fishCountOut").textContent=y.displayCount+" 条",e("#fishStatus").textContent="规模切换失败，请选择较低数量："+String(M)}finally{_e=!1,e("#fishCount").disabled=!1}}))}}e("#fishCount").oninput=a=>{e("#fishCountOut").textContent=a.target.value+" 条（松开应用）"},e("#fishCount").onchange=a=>ht(+a.target.value);for(const a of s.queryAll("[data-fish-count]"))a.onclick=()=>{_e||ht(+a.dataset.fishCount)};function Ze(){i.uWaterTint.value.set(e("#waterColor").value),i.uWaterTintMix.value=+e("#waterColorMix").value,e("#waterColorMixOut").textContent=Math.round(i.uWaterTintMix.value*100)+"%"}e("#waterColor").oninput=()=>{+e("#waterColorMix").value==0&&(e("#waterColorMix").value="1"),Ze()},e("#waterColorMix").oninput=Ze,e("#waterColorReset").onclick=()=>{e("#waterColor").value="#3c90bc",e("#waterColorMix").value="0",Ze()},e("#fishEnabled").onchange=a=>{x==null||x.setEnabled(a.target.checked),Te()},e("#fishInteraction").onchange=a=>{x&&(x.interaction=a.target.checked)},e("#fishMode").onchange=a=>{x&&(x.params.mode=+a.target.value)};for(const[a,y]of[["fishWander","wander"],["fishCohesion","cohesion"],["fishSpeed","speed"],["fishTail","tail"],["fishAlignment","alignment"]])e("#"+a).oninput=M=>{const j=+M.target.value;x&&(x.params[y]=j),e("#"+a+"Out").textContent=j.toFixed(a==="fishWander"||a==="fishAlignment"?2:1)};e("#fishReplay").onclick=()=>{if(x){ze="cruise",Be=Pe=0,we=1,l.position.set(...fe.cruise.eye),ke.fromArray(fe.cruise.look),l.fov=64,l.lookAt(ke),l.updateProjectionMatrix(),l.updateMatrixWorld();for(const a of s.queryAll("[data-view]"))a.classList.toggle("active",a.dataset.view==="cruise");x.setEnabled(!0),e("#fishEnabled").checked=!0,x.replayEntrance(l),Te()}};const Me=new Ta,Ne=new J;o.domElement.addEventListener("pointermove",a=>{Ne.set((a.clientX-o.domElement.getBoundingClientRect().left)/t*2-1,-(a.clientY-o.domElement.getBoundingClientRect().top)/r*2+1),x&&(x.pointer=1)}),o.domElement.addEventListener("pointerleave",()=>{x&&(x.pointer=0)}),o.domElement.addEventListener("pointerup",a=>{x&&a.pointerType!=="mouse"&&(x.pointer=0)}),o.domElement.addEventListener("pointercancel",()=>{x&&(x.pointer=0)});const N=o.getDrawingBufferSize(new J),ye=new Ce(N.x,N.y,{minFilter:Se,magFilter:Se,depthBuffer:!0,type:Ve,samples:Math.min(4,o.capabilities.maxSamples)});ye.depthTexture=new Ma(N.x,N.y,za),s.own(()=>ye.dispose());const be=new Ce(Math.max(1,Math.floor(N.x*.75)),Math.max(1,Math.floor(N.y*.75)),{type:Ve,samples:Math.min(4,o.capabilities.maxSamples)});s.own(()=>be.dispose()),be.texture.minFilter=ct,be.texture.generateMipmaps=!0;const oe=new lt;i.uReflection.value=be.texture;const ne=new E,Ge=new Ce(N.x,N.y,{minFilter:Se,magFilter:Se});s.own(()=>Ge.dispose());const Ke=new Ee,We=new $({uniforms:Pa.clone(ut.uniforms),vertexShader:ut.vertexShader,fragmentShader:ut.fragmentShader.replace("_SubpixelBlending = 1.0","_SubpixelBlending = 0.25").replace("_RelativeThreshold = 0.063","_RelativeThreshold = 0.125"),depthTest:!1,depthWrite:!1,toneMapped:!1});We.uniforms.tDiffuse.value=Ge.texture,We.uniforms.resolution.value.set(1/N.x,1/N.y),Ke.add(new ce(new Re(2,2),We));const Je={...i,tColor:{value:ye.texture},tDepth:{value:ye.depthTexture},uInvProjection:{value:l.projectionMatrixInverse},uCameraWorld:{value:l.matrixWorld},uRays:{value:1},uBloom:{value:.6},uResolution:{value:N}},et=new Ee,gt=new Da(-1,1,1,-1,0,1);et.add(new ce(new Re(2,2),new $({uniforms:Je,vertexShader:Oa,fragmentShader:(`#include <tonemapping_pars_fragment>
`+Ha).replace("#include <tonemapping_fragment>","gl_FragColor.rgb=ACESFilmicToneMapping(gl_FragColor.rgb);").replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);"),depthTest:!1,depthWrite:!1,toneMapped:!1})));const fe={rear:{eye:[4,-6.5,24],look:[11,-9,68]},reference:{eye:[4,-9.2,24],look:[-3,-2,-20],fov:74},cruise:{eye:[4,-6.5,24],look:[-3,-8,-20]},floor:{eye:[3,-10.4,13],look:[-10,-11,-8]},up:{eye:[2,-7,11],look:[-6,0,-7]},surface:{eye:[8,5.5,21],look:[0,-.1,-10]},meadow:{eye:[1,-9.5,15],look:[-10,-11.5,-8]}};let xt=0,yt=0,Ie=0,ze="cruise",Be=0,Pe=0,we=1,je=!1,tt=0,at=0,re=0,se=!1;const he=new E,De=new E,ke=new E(...fe.cruise.look),ot=new E,bt=new Ra,wt=new ka;l.position.set(...fe.cruise.eye),l.lookAt(ke);for(const a of s.queryAll("[data-view]"))a.onclick=()=>{ze=a.dataset.view,Be=Pe=0,we=1;for(const y of s.queryAll("[data-view]"))y.classList.toggle("active",y===a)};const it=e("#panel");e("#toggle").onclick=()=>it.classList.toggle("open"),e("#close").onclick=()=>it.classList.remove("open");for(const a of["clarity","caustics","rays","waves","bloom"])e("#"+a).oninput=y=>{u[a]=+y.target.value,e("#"+a+"Out").textContent=u[a].toFixed(1)};e("#auto").onchange=a=>u.auto=a.target.checked,e("#vegetation").onchange=a=>D.group.visible=a.target.checked,e("#reefDetails").onchange=a=>D.details.visible=a.target.checked,e("#particlesEnabled").onchange=a=>u.particles=a.target.checked,e("#density").oninput=a=>{u.density=+a.target.value,D.setDensity(u.density),e("#densityOut").textContent=u.density.toFixed(2)},e("#current").oninput=a=>{u.current=+a.target.value,D.current.value=u.current,e("#currentOut").textContent=u.current.toFixed(1)},e("#pause").onclick=()=>{se=!se,e("#pause").textContent=se?"继续播放":"暂停动画"};let nt=!1;e("#capture").onclick=()=>{nt=!0,e("#capture").disabled=!0,e("#capture").textContent="正在保存…"};function Yt(){o.domElement.toBlob(a=>{if(!s.abort.signal.aborted){if(a){const y=URL.createObjectURL(a),M=globalThis.document.createElement("a");M.href=y,M.download="shallow-reef.png",M.click(),globalThis.setTimeout(()=>URL.revokeObjectURL(y),1e4)}e("#capture").disabled=!1,e("#capture").textContent="保存场景截图"}},"image/png")}o.domElement.addEventListener("pointerdown",a=>{je=!0,xt=tt=a.clientX,yt=at=a.clientY,Ie=0,o.domElement.setPointerCapture(a.pointerId)}),o.domElement.addEventListener("pointermove",a=>{je&&(Ie=Math.max(Ie,Math.hypot(a.clientX-xt,a.clientY-yt)),Be-=(a.clientX-tt)*.004,Pe=ve.clamp(Pe+(a.clientY-at)*.003,-1.1,1.1),tt=a.clientX,at=a.clientY)}),o.domElement.addEventListener("pointerup",a=>{je=!1,Ie<8&&x&&(Ne.set((a.clientX-o.domElement.getBoundingClientRect().left)/t*2-1,-(a.clientY-o.domElement.getBoundingClientRect().top)/r*2+1),Me.setFromCamera(Ne,l),x.burst(Me.ray,re))}),o.domElement.addEventListener("pointercancel",()=>je=!1),o.domElement.addEventListener("wheel",a=>{we=ve.clamp(we*Math.exp(a.deltaY*7e-4),.45,1.6)},{passive:!0}),s.listen(globalThis.window,"keydown",a=>{const y=a,M=a.composedPath()[0];M instanceof HTMLElement&&M.matches('input,select,textarea,[contenteditable="true"]')||(y.code==="Space"&&y.target===s.host&&(y.preventDefault(),se=!se,e("#pause").textContent=se?"继续播放":"暂停动画"),y.key.toLowerCase()==="h"&&it.classList.toggle("open"))}),s.onResize(()=>{l.aspect=t/r,l.updateProjectionMatrix(),o.setSize(t,r),o.getDrawingBufferSize(N),ye.setSize(N.x,N.y),Ge.setSize(N.x,N.y),be.setSize(Math.max(1,Math.floor(N.x*.75)),Math.max(1,Math.floor(N.y*.75))),We.uniforms.resolution.value.set(1/N.x,1/N.y)}),s.own(()=>kt(U,X,et,Ke));const $t=new Ea;let St=!0,Ct=-1,Tt=-1,Oe=performance.now(),He=0;function Zt(){const a=performance.now();if(He++,a-Oe<500)return;const y=(a-Oe)/He,M=1e3/y,j=!(x!=null&&x.enabled)||(x==null?void 0:x.displayCount)===0?"鱼群未运行":se?"已暂停":(x==null?void 0:x.gpuMilliseconds)!=null?`模拟 GPU ${x.gpuMilliseconds.toFixed(2)} ms / 步`:x!=null&&x.timerExtension?"模拟 GPU 计时中…":`模拟 CPU 提交 ${((x==null?void 0:x.cpuSubmitMilliseconds)||0).toFixed(2)} ms / 步（GPU 计时不可用）`;e("#performance").textContent=`${M.toFixed(0)} FPS · ${y.toFixed(1)} ms / 帧
${(x==null?void 0:x.displayCount)||0} 条鱼 · ${j}`,He=0,Oe=a}s.listen(globalThis.document,"visibilitychange",()=>{Oe=performance.now(),He=0});function Kt(){i.uTime.value=re,i.uClarity.value=u.clarity,i.uCaustics.value=u.caustics,i.uWaves.value=u.waves,Je.uRays.value=u.rays,Je.uBloom.value=u.bloom}function Jt(a){he.fromArray(fe[ze].eye),De.fromArray(fe[ze].look),u.auto&&!se&&(he.x+=Math.sin(re*.055)*2.5,he.z+=Math.sin(re*.042)*2,he.y+=Math.sin(re*.19)*.12,De.x+=Math.sin(re*.065)*2),ot.copy(De).sub(he).multiplyScalar(we),wt.set(Pe,Be,0,"YXZ"),bt.setFromEuler(wt),ot.applyQuaternion(bt),De.copy(he).add(ot),l.position.lerp(he,1-Math.exp(-a*2.3)),ke.lerp(De,1-Math.exp(-a*3)),l.lookAt(ke);const y=(fe[ze].fov||64)*we;l.fov!==y&&(l.fov=y,l.updateProjectionMatrix()),l.updateMatrixWorld()}function ea(a){x&&(Me.setFromCamera(Ne,l),x.rayOrigin.copy(Me.ray.origin),x.rayDirection.copy(Me.ray.direction),x.update(se?0:a,re))}function ta(){l.getWorldDirection(ne),ne.y=0,ne.normalize();const a=ne.x+7/Math.hypot(7,44),y=ne.z+44/Math.hypot(7,44),M=l.position.x-4,j=l.position.z-24;let Fe=!1;for(const[le,ge,ia]of[[i.uCausticCenter,34,-10],[i.uNearCausticCenter,22,2]]){const zt=Math.round((M+a*ge)*32)/32,Pt=Math.round((ia+j+y*ge)*32)/32;(le.value.x!==zt||le.value.y!==Pt)&&(le.value.set(zt,Pt),Fe=!0)}(Fe||re!==Ct||u.waves!==Tt)&&(o.setRenderTarget(V),o.setClearColor(0,0),o.clear(),o.render(U,Z),o.setRenderTarget(z),o.clear(),o.render(X,Z),Ct=re,Tt=u.waves)}function aa(){if(i.uUnderwater.value=l.position.y<0?1:0,l.position.y<0){oe.copy(l),oe.position.set(l.position.x,-l.position.y,l.position.z),l.getWorldDirection(ne),ne.y=-ne.y,ne.add(oe.position),oe.up.set(0,-1,0),oe.lookAt(ne),oe.updateMatrixWorld(),i.uReflectionMatrix.value.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse);const a=I.visible;I.visible=!1,i.uReflectionPass.value=1,i.uEye.value=oe.position,_.position.copy(oe.position);try{o.setRenderTarget(be),o.render(g,oe)}finally{I.visible=a,i.uReflectionPass.value=0,i.uEye.value=l.position,_.position.copy(l.position)}}}function oa(){o.setRenderTarget(ye),o.render(g,l),o.setRenderTarget(Ge),o.render(et,gt),o.setRenderTarget(null),o.render(Ke,gt)}function Mt(){w(Mt);const a=Math.min($t.getDelta(),.04);globalThis.document.hidden||(o.info.reset(),se||(re+=a),Kt(),Jt(a),ea(a),_.position.copy(l.position),Y.visible=u.particles&&l.position.y<0,ta(),aa(),oa(),Zt(),nt&&(nt=!1,Yt()),St&&(St=!1,h.style.opacity="0",b(()=>h.remove(),900)))}return Mt(),{renderer:o,scene:g,camera:l}}class fo{constructor(){C(this,"controls",null);C(this,"scene",null);C(this,"generation",0)}getStatsSource(){var r;const t=(r=this.scene)==null?void 0:r.renderer;return t?{kind:"three",renderer:t}:null}async init(t,r){this.destroy();const p=this.generation;r==null||r(10);const w=new Na(t);this.controls=w;try{const b=await co(w);if(p!==this.generation)return;this.scene=b,r==null||r(100)}catch(b){if(w.dispose(),p!==this.generation)return;throw this.controls=null,b}}resize(){var t;(t=this.controls)==null||t.resize()}setDebugVisible(t){var r;(r=this.controls)==null||r.setVisible(t)}getStats(){var r;const t=(r=this.scene)==null?void 0:r.renderer.info;return{memory:t?t.memory.geometries+t.memory.textures:0,drawCalls:(t==null?void 0:t.render.calls)??0}}captureScreenshot(){var t;return((t=this.scene)==null?void 0:t.renderer.domElement.toDataURL("image/png"))??""}destroy(){var t;this.generation++,(t=this.controls)==null||t.dispose(),this.controls=null,this.scene=null}}export{fo as ShallowSeaWork};
