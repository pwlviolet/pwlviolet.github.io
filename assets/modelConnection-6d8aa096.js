import{K as n}from"./index-d3532452.js";/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var a={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=({size:t,strokeWidth:r=2,absoluteStrokeWidth:e,color:s,iconNode:c,name:h,class:w,...i},{slots:l})=>n("svg",{...a,width:t||a.width,height:t||a.height,stroke:s||a.stroke,"stroke-width":e?Number(r)*24/Number(t):r,class:["lucide",`lucide-${p(h??"icon")}`],...i},[...c.map(d=>n(...d)),...l.default?[l.default()]:[]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=(t,r)=>(e,{slots:s})=>n(y,{...e,iconNode:r,name:t},s);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=o("CheckIcon",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=o("EllipsisIcon",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=o("PlusIcon",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=o("Trash2Icon",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v=o("XIcon",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function I(){return{baseUrl:"",apiKey:"",model:""}}function b(t,r=!0){let e;try{e=new URL(t.baseUrl.trim())}catch{throw new Error("请输入完整的 API 地址，例如 https://api.example.com/v1")}if(!["http:","https:"].includes(e.protocol)||e.username||e.password||e.search||e.hash)throw new Error("API 地址只能使用 HTTP 或 HTTPS，不能包含账号、密码、查询参数或片段");if(/\/(?:chat\/completions|models|responses)\/?$/.test(e.pathname))throw new Error("请填写 API 根地址，不要包含 /chat/completions、/models 或 /responses");const s=t.apiKey.trim();if(/[\r\n]/.test(s))throw new Error("API Key 不能包含换行");const c=t.model.trim();if(r&&!c)throw new Error("请选择或填写模型 ID");return{baseUrl:e.href.replace(/\/+$/,""),apiKey:s,model:c}}export{u as C,k as E,f as P,x as T,v as X,I as a,o as c,b as v};
