var Ot=Object.defineProperty;var $t=(d,t,e)=>t in d?Ot(d,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):d[t]=e;var p=(d,t,e)=>($t(d,typeof t!="symbol"?t+"":t,e),e);import{aA as Ze,R as Ge,aB as qt,Q as Ce,h as u,aC as Yt,a as Qt,S as jt,as as Kt,u as W,aD as He,F as D,aE as O,f as w,a4 as A,J as m,G as F,l as C,K as B,q as U,a8 as P,ak as Je,ah as $,aF as Zt,ai as Jt,aG as X,aH as fe,aI as z,aJ as Xt,aK as Xe,b as et,aL as we}from"./three.tsl-3809ec71.js";import{cM as ee,cN as ei,cz as tt,be as ti,cO as ii,cP as si,a3 as We,a4 as q,a6 as it,ae as ni,au as ai,ap as te,a0 as N,br as re,bv as ve,Z as st,aC as ri,bR as oi,aE as nt,aF as ye,ad as Oe,bN as li,a8 as di,a9 as ci,aa as $e,bO as hi,af as qe,Y as ge,bb as ie,bQ as mi,ai as Ye,aj as be,aW as ui,bm as pi,bl as at,a1 as Qe,ax as se,bn as ne,ah as je}from"./index-d3532452.js";import{EXRLoader as fi}from"./EXRLoader-55417227.js";import{OBJLoader as gi}from"./OBJLoader-50247497.js";import"./fflate.module-78568535.js";class rt{constructor(t,e){this.uid=t,this.cid=t.match(/^(.*):f(\d+)$/)[1],this.name=e,this.timestamp=0,this.cpu=0,this.gpu=0,this.fps=0,this.children=[],this.parent=null}}class bi extends rt{constructor(t,e,i,s){let n=e.name;n===""&&(e.isScene?n="Scene":e.isQuadMesh&&(n="QuadMesh")),super(t,n),this.scene=e,this.camera=i,this.renderTarget=s,this.isRenderStats=!0}}class xi extends rt{constructor(t,e){super(t,e.name),this.computeNode=e,this.isComputeStats=!0}}class wi extends Ze{constructor(){super(),this.currentFrame=null,this.currentRender=null,this.currentNodes=null,this.lastFrame=null,this.frames=[],this.framesLib={},this.maxFrames=512,this._lastFinishTime=0,this._resolveTimestampPromise=null,this.isRendererInspector=!0}getParent(){return this.currentRender||this.getFrame()}begin(){this.currentFrame=this._createFrame(),this.currentRender=this.currentFrame,this.currentNodes=[]}finish(){const t=performance.now(),e=this.currentFrame;e.finishTime=t,e.deltaTime=t-(this._lastFinishTime>0?this._lastFinishTime:t),this.addFrame(e),this.fps=this._getFPS(),this.lastFrame=e,this.currentFrame=null,this.currentRender=null,this.currentNodes=null,this._lastFinishTime=t}_getFPS(){let t=0,e=0;for(let i=this.frames.length-1;i>=0;i--){const s=this.frames[i];if(t++,e+=s.deltaTime,e>=1e3)break}return t*1e3/e}_createFrame(){return{frameId:this.nodeFrame.frameId,resolvedCompute:!1,resolvedRender:!1,deltaTime:0,startTime:performance.now(),finishTime:0,miscellaneous:0,children:[],renders:[],computes:[]}}getFrame(){return this.currentFrame||this.lastFrame}getFrameById(t){return this.framesLib[t]||null}resolveViewer(){}resolveFrame(){}async resolveTimestamp(){return this._resolveTimestampPromise!==null?this._resolveTimestampPromise:(this._resolveTimestampPromise=new Promise(t=>{requestAnimationFrame(async()=>{const e=this.getRenderer();await e.resolveTimestampsAsync(ee.COMPUTE),await e.resolveTimestampsAsync(ee.RENDER);const i=e.backend.getTimestampFrames(ee.COMPUTE),s=e.backend.getTimestampFrames(ee.RENDER),n=[...new Set([...i,...s])];for(const a of n){const r=this.getFrameById(a);if(r!==null){if(r.resolvedCompute===!1)if(r.computes.length>0){if(i.includes(a)){for(const o of r.computes)e.backend.hasTimestamp(o.uid)?o.gpu=e.backend.getTimestamp(o.uid):(o.gpu=0,o.gpuNotAvailable=!0);r.resolvedCompute=!0}}else r.resolvedCompute=!0;if(r.resolvedRender===!1)if(r.renders.length>0){if(s.includes(a)){for(const o of r.renders)e.backend.hasTimestamp(o.uid)?o.gpu=e.backend.getTimestamp(o.uid):(o.gpu=0,o.gpuNotAvailable=!0);r.resolvedRender=!0}}else r.resolvedRender=!0;r.resolvedCompute===!0&&r.resolvedRender===!0&&this.resolveFrame(r)}}this._resolveTimestampPromise=null,t()})}),this._resolveTimestampPromise)}get isAvailable(){return this.getRenderer()!==null}addFrame(t){if(this.frames.length>=this.maxFrames){const e=this.frames.shift();delete this.framesLib[e.frameId]}this.frames.push(t),this.framesLib[t.frameId]=t,this.isAvailable&&(this.resolveViewer(),this.resolveTimestamp())}inspect(t){this.currentNodes.push(t)}beginCompute(t,e){const i=this.getFrame();if(!i)return;const s=new xi(t,e);s.timestamp=performance.now(),s.parent=this.currentCompute||this.getParent(),i.computes.push(s),this.currentRender!==null?this.currentRender.children.push(s):i.children.push(s),this.currentCompute=s}finishCompute(){if(!this.getFrame())return;const e=this.currentCompute;e.cpu=performance.now()-e.timestamp,this.currentCompute=e.parent.isComputeStats?e.parent:null}beginRender(t,e,i,s){const n=this.getFrame();if(!n)return;const a=new bi(t,e,i,s);a.timestamp=performance.now(),a.parent=this.getParent(),n.renders.push(a),this.currentRender!==null?this.currentRender.children.push(a):n.children.push(a),this.currentRender=a}finishRender(){if(!this.getFrame())return;const e=this.currentRender;e.cpu=performance.now()-e.timestamp,this.currentRender=e.parent}}class vi{static init(){if(document.getElementById("profiler-styles"))return;const t=`
:root {
	--profiler-bg: #1e1e24f5;
	--profiler-header-bg: #2a2a33aa;
	--profiler-header: #2a2a33;
	--profiler-border: #4a4a5a;
	--text-primary: #e0e0e0;
	--text-secondary: #9a9aab;
	--accent-color: #00aaff;
	--color-green: #4caf50;
	--color-yellow: #ffc107;
	--color-red: #f44336;
	--font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	--font-mono: 'Fira Code', 'Courier New', Courier, monospace;
}

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Fira+Code&display=swap');

#profiler-panel *, #profiler-toggle * {
	text-transform: initial;
	line-height: normal;
	box-sizing: border-box;
	-webkit-font-smoothing: antialiased;
	-moz-osx-font-smoothing: grayscale;
}

#profiler-toggle {
	position: fixed;
	top: 15px;
	right: 15px;
	background-color: rgba(30, 30, 36, 0.85);
	border: 1px solid #4a4a5a54;
	border-radius: 6px 12px 12px 6px;
	color: var(--text-primary);
	cursor: pointer;
	z-index: 1001;
	transition: all 0.2s ease-in-out;
	font-size: 14px;
	backdrop-filter: blur(8px);
	box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
	display: flex;
	align-items: stretch;
	padding: 0;
	overflow: hidden;
	font-family: var(--font-family);
}

#profiler-toggle:hover {
	border-color: var(--accent-color);
}

#profiler-toggle.hidden {
	opacity: 0;
	pointer-events: none;
}

#toggle-icon {
	display: flex;
	align-items: center;
	justify-content: center;
	width: 40px;
	font-size: 20px;
	transition: background-color 0.2s;
}

#profiler-toggle:hover #toggle-icon {
	background-color: rgba(255, 255, 255, 0.05);
}

.toggle-separator {
	width: 1px;
	background-color: var(--profiler-border);
}

#toggle-text {
	display: flex;
	align-items: baseline;
	padding: 8px 14px;
	min-width: 80px;
	justify-content: right;
}

#toggle-text .fps-label {
	font-size: 0.7em;
	margin-left: 10px;
    color: #999;
}

#profiler-panel {
	position: fixed;
	z-index: 1001 !important;
	bottom: 0;
	left: 0;
	right: 0;
	height: 350px;
	background-color: var(--profiler-bg);
	backdrop-filter: blur(8px);
	border-top: 2px solid var(--profiler-border);
	color: var(--text-primary);
	display: flex;
	flex-direction: column;
	z-index: 1000;
	/*box-shadow: 0 -5px 25px rgba(0, 0, 0, 0.5);*/
	transform: translateY(100%);
	transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), height 0.3s ease-out;
	font-family: var(--font-mono);
}

#profiler-panel.resizing {
	transition: none;
}

#profiler-panel.visible {
	transform: translateY(0);
}

#profiler-panel.maximized {
	height: 100vh;
}


.panel-resizer {
	position: absolute;
	top: -2px;
	left: 0;
	width: 100%;
	height: 5px;
	cursor: ns-resize;
	z-index: 1001;
}

.profiler-header {
	display: flex;
	background-color: var(--profiler-header-bg);
	border-bottom: 1px solid var(--profiler-border);
	flex-shrink: 0;
	justify-content: space-between;
	align-items: stretch;

	overflow-x: auto;
	overflow-y: hidden;
	width: calc(100% - 89px);
	height: 38px;
}

.profiler-tabs {
	display: flex;
}

.profiler-controls {
	display: flex;
	position: absolute;
	right: 0;
	top: 0;
	height: 38px;
	background: var(--profiler-header-bg);
	border-bottom: 1px solid var(--profiler-border);
}

.tab-btn {
	background: transparent;
	border: none;
	/*border-right: 1px solid var(--profiler-border);*/
	color: var(--text-secondary);
	padding: 8px 18px;
	cursor: pointer;
	display: flex;
	align-items: center;
	font-family: var(--font-family);
    font-weight: 600;
	font-size: 14px;
}

.tab-btn.active {
    border-bottom: 2px solid var(--accent-color);
	color: white;
}

#maximize-btn,
#hide-panel-btn {
	background: transparent;
	border: none;
	border-left: 1px solid var(--profiler-border);
	color: var(--text-secondary);
	width: 45px;
	cursor: pointer;
	transition: all 0.2s;
	display: flex;
	align-items: center;
	justify-content: center;
}

#maximize-btn:hover,
#hide-panel-btn:hover {
	background-color: rgba(255, 255, 255, 0.1);
	color: var(--text-primary);
}

.profiler-content-wrapper {
	flex-grow: 1;
	overflow: hidden;
	position: relative;
}

.profiler-content {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	overflow-y: auto;
	font-size: 13px;
	visibility: hidden;
	opacity: 0;
	transition: opacity 0.2s, visibility 0.2s;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
}

.profiler-content.active {
	visibility: visible;
	opacity: 1;
}

.profiler-content {
	overflow: auto; /* make sure scrollbars can appear */
}

.profiler-content::-webkit-scrollbar {
	width: 8px;
	height: 8px;
}

.profiler-content::-webkit-scrollbar-track {
	background: transparent;
}

.profiler-content::-webkit-scrollbar-thumb {
	background-color: rgba(0, 0, 0, 0.25);
	border-radius: 10px;
	transition: background 0.3s ease;
}

.profiler-content::-webkit-scrollbar-thumb:hover {
	background-color: rgba(0, 0, 0, 0.4);
}

.profiler-content::-webkit-scrollbar-corner {
	background: transparent;
}

.profiler-content {
	scrollbar-width: thin; /* "auto" | "thin" */
	scrollbar-color: rgba(0, 0, 0, 0.25) transparent;
}

.list-item-row {
	display: grid;
	align-items: center;
	padding: 4px 8px;
	border-radius: 3px;
	transition: background-color 0.2s;
	gap: 10px;
	border-bottom: none;
}

.list-item-wrapper {
	margin-top: 2px;
	margin-bottom: 2px;
}

.list-item-wrapper:first-child {
	/*margin-top: 0;*/
}

.list-item-wrapper:not(.header-wrapper):nth-child(odd) > .list-item-row {
	background-color: rgba(0,0,0,0.1);
}

.list-item-wrapper.header-wrapper>.list-item-row {
	color: var(--accent-color);
	background-color: rgba(0, 170, 255, 0.1);
}

.list-item-wrapper.header-wrapper>.list-item-row>.list-item-cell:first-child {
	font-weight: 600;
}

.list-item-row.collapsible,
.list-item-row.actionable {
	cursor: pointer;
}

.list-item-row.collapsible {
	background-color: rgba(0, 170, 255, 0.15) !important;
}

.list-item-row.collapsible.alert,
.list-item-row.alert {
	background-color: rgba(244, 67, 54, 0.1) !important;
}

@media (hover: hover) {

	.list-item-row:hover:not(.collapsible):not(.no-hover),
	.list-item-row:hover:not(.no-hover),
	.list-item-row.actionable:hover,
	.list-item-row.collapsible.actionable:hover {
		background-color: rgba(255, 255, 255, 0.05) !important;
	}

	.list-item-row.collapsible:hover {
		background-color: rgba(0, 170, 255, 0.25) !important;
	}

}

.list-item-cell {
	white-space: pre;
	display: flex;
	align-items: center;
}

.list-item-cell:not(:first-child) {
	justify-content: flex-end;
	font-weight: 600;
}

.list-header {
	display: grid;
	align-items: center;
	padding: 4px 8px;
	font-weight: 600;
	color: var(--text-secondary);
	padding-bottom: 6px;
	border-bottom: 1px solid var(--profiler-border);
	margin-bottom: 5px;
	gap: 10px;
}

.list-item-wrapper.section-start {
	margin-top: 5px;
	margin-bottom: 5px;
}

.list-header .list-header-cell:not(:first-child) {
	text-align: right;
}

.list-children-container {
	padding-left: 1.5em;
	overflow: hidden;
	transition: max-height 0.1s ease-out;
	margin-top: 2px;
}

.list-children-container.closed {
	max-height: 0;
}

.item-toggler {
	display: inline-block;
	margin-right: 0.8em;
	text-align: left;
}

.list-item-row.open .item-toggler::before {
	content: '-';
}

.list-item-row:not(.open) .item-toggler::before {
	content: '+';
}

.list-item-cell .value.good {
	color: var(--color-green);
}

.list-item-cell .value.warn {
	color: var(--color-yellow);
}

.list-item-cell .value.bad {
	color: var(--color-red);
}

.list-scroll-wrapper {
	overflow-x: auto;
	width: 100%;
}

.list-container.parameters .list-item-row:not(.collapsible) {
	height: 31px;
}

.graph-container {
	width: 100%;
	box-sizing: border-box;
	padding: 8px 0;
	position: relative;
}

.graph-svg {
	width: 100%;
	height: 80px;
	background-color: var(--profiler-header);
	border: 1px solid var(--profiler-border);
	border-radius: 4px;
}

.graph-path {
	stroke-width: 2;
	fill-opacity: 0.4;
}

.console-header {
	padding: 10px;
	border-bottom: 1px solid var(--profiler-border);
	display: flex;
	gap: 20px;
	flex-shrink: 0;
	align-items: center;
	justify-content: space-between;
}

.console-filters-group {
	display: flex;
	gap: 20px;
}

.console-filter-input {
	background-color: var(--profiler-bg);
	border: 1px solid var(--profiler-border);
	color: var(--text-primary);
	border-radius: 4px;
	padding: 4px 8px;
	font-family: var(--font-mono);
	flex-grow: 1;
	max-width: 300px;
	border-radius: 15px;
}

#console-log {
	display: flex;
	flex-direction: column;
	gap: 4px;
	padding: 10px;
	overflow-y: auto;
	flex-grow: 1;
}

.log-message {
	padding: 2px 5px;
	white-space: pre-wrap;
	word-break: break-all;
	border-radius: 3px;
	line-height: 1.5 !important;
}

.log-message.hidden {
	display: none;
}

.log-message.info {
	color: var(--text-primary);
}

.log-message.warn {
	color: var(--color-yellow);
}

.log-message.error {
	color: #f9dedc;
	background-color: rgba(244, 67, 54, 0.1);
}

.log-prefix {
	color: var(--text-secondary);
	margin-right: 8px;
}

.log-code {
	background-color: rgba(255, 255, 255, 0.1);
	border-radius: 3px;
	padding: 1px 4px;
}

.thumbnail-container {
	display: flex;
	align-items: center;
}

.thumbnail-svg {
	width: 40px;
	height: 22.5px;
	flex-shrink: 0;
	margin-right: 8px;
}

.param-control {
	display: flex;
	align-items: center;
	justify-content: flex-end;
	gap: 10px;
	width: 100%;
}

.param-control input,
.param-control select,
.param-control button {
	background-color: var(--profiler-bg);
	border: 1px solid var(--profiler-border);
	color: var(--text-primary);
	border-radius: 4px;
	padding: 4px 6px;
	padding-bottom: 2px;
	font-family: var(--font-mono);
	width: 100%;
	box-sizing: border-box;
}

.param-control select {
	padding-top: 3px;
	padding-bottom: 1px;
}

.param-control input[type="number"] {
	cursor: ns-resize;
}

.param-control input[type="color"] {
	padding: 2px;
}

.param-control button {
	cursor: pointer;
	transition: background-color 0.2s;
}

.param-control button:hover {
	background-color: var(--profiler-header);
}

.param-control-vector {
	display: flex;
	gap: 5px;
}

.custom-checkbox {
	display: inline-flex;
	align-items: center;
	cursor: pointer;
	gap: 8px;
}

.custom-checkbox input {
	display: none;
}

.custom-checkbox .checkmark {
	width: 14px;
	height: 14px;
	border: 1px solid var(--profiler-border);
	border-radius: 3px;
	display: inline-flex;
	justify-content: center;
	align-items: center;
	transition: background-color 0.2s, border-color 0.2s;
}

.custom-checkbox .checkmark::after {
	content: '';
	width: 8px;
	height: 8px;
	background-color: var(--accent-color);
	border-radius: 1px;
	display: block;
	transform: scale(0);
	transition: transform 0.2s;
}

.custom-checkbox input:checked+.checkmark {
	border-color: var(--accent-color);
}

.custom-checkbox input:checked+.checkmark::after {
	transform: scale(1);
}

.param-control input[type="range"] {
	-webkit-appearance: none;
	appearance: none;
	width: 100%;
	height: 16px;
	background: var(--profiler-header);
	border-radius: 5px;
	border: 1px solid var(--profiler-border);
	outline: none;
	padding: 0px;
	padding-top: 8px;
}

.param-control input[type="range"]::-webkit-slider-thumb {
	-webkit-appearance: none;
	appearance: none;
	width: 18px;
	height: 18px;
	background: var(--profiler-bg);
	border: 1px solid var(--accent-color);
	border-radius: 3px;
	cursor: pointer;
	margin-top: -8px;
}

.param-control input[type="range"]::-moz-range-thumb {
	width: 18px;
	height: 18px;
	background: var(--profiler-bg);
	border: 2px solid var(--accent-color);
	border-radius: 3px;
	cursor: pointer;
}

.param-control input[type="range"]::-moz-range-track {
	width: 100%;
	height: 16px;
	background: var(--profiler-header);
	border-radius: 5px;
	border: 1px solid var(--profiler-border);
}

@media screen and (max-width: 768px) and (orientation: portrait) {

	.console-filter-input {
		max-width: 100px;
	}

}
`,e=document.createElement("style");e.id="profiler-styles",e.textContent=t,document.head.appendChild(e)}}class yi{constructor(){this.tabs={},this.activeTabId=null,this.isResizing=!1,this.lastHeight=350,vi.init(),this.setupShell(),this.setupResizing()}setupShell(){this.domElement=document.createElement("div"),this.domElement.id="profiler-shell",this.toggleButton=document.createElement("button"),this.toggleButton.id="profiler-toggle",this.toggleButton.innerHTML=`
<span id="toggle-text">
	<span id="fps-counter">-</span>
	<span class="fps-label">FPS</span>
</span>
<!-- <span class="toggle-separator"></span> -->
<span id="toggle-icon">
	<svg  xmlns="http://www.w3.org/2000/svg"  width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-device-ipad-horizontal-search"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11.5 20h-6.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v5.5" /><path d="M9 17h2" /><path d="M18 18m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M20.2 20.2l1.8 1.8" /></svg>
</span>
`,this.toggleButton.onclick=()=>this.togglePanel(),this.panel=document.createElement("div"),this.panel.id="profiler-panel";const t=document.createElement("div");t.className="profiler-header",this.tabsContainer=document.createElement("div"),this.tabsContainer.className="profiler-tabs";const e=document.createElement("div");e.className="profiler-controls",this.maximizeBtn=document.createElement("button"),this.maximizeBtn.id="maximize-btn",this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',this.maximizeBtn.onclick=()=>this.toggleMaximize();const i=document.createElement("button");i.id="hide-panel-btn",i.textContent="-",i.onclick=()=>this.togglePanel(),e.append(this.maximizeBtn,i),t.append(this.tabsContainer,e),this.contentWrapper=document.createElement("div"),this.contentWrapper.className="profiler-content-wrapper";const s=document.createElement("div");s.className="panel-resizer",this.panel.append(s,t,this.contentWrapper),this.domElement.append(this.toggleButton,this.panel)}setupResizing(){const t=this.panel.querySelector(".panel-resizer"),e=i=>{this.isResizing=!0,this.panel.classList.add("resizing");const s=i.clientY||i.touches[0].clientY,n=this.panel.offsetHeight,a=o=>{if(!this.isResizing)return;o.preventDefault();const l=o.clientY||o.touches[0].clientY,f=n-(l-s);f>100&&f<window.innerHeight-50&&(this.panel.style.height=`${f}px`)},r=()=>{this.isResizing=!1,this.panel.classList.remove("resizing"),document.removeEventListener("mousemove",a),document.removeEventListener("mouseup",r),document.removeEventListener("touchmove",a),document.removeEventListener("touchend",r),this.panel.classList.contains("maximized")||(this.lastHeight=this.panel.offsetHeight)};document.addEventListener("mousemove",a),document.addEventListener("mouseup",r),document.addEventListener("touchmove",a,{passive:!1}),document.addEventListener("touchend",r)};t.addEventListener("mousedown",e),t.addEventListener("touchstart",e)}toggleMaximize(){this.panel.classList.contains("maximized")?(this.panel.classList.remove("maximized"),this.panel.style.height=`${this.lastHeight}px`,this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>'):(this.lastHeight=this.panel.offsetHeight,this.panel.classList.add("maximized"),this.panel.style.height="100vh",this.maximizeBtn.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>')}addTab(t){this.tabs[t.id]=t,t.button.onclick=()=>this.setActiveTab(t.id),this.tabsContainer.appendChild(t.button),this.contentWrapper.appendChild(t.content)}setActiveTab(t){this.activeTabId&&this.tabs[this.activeTabId].setActive(!1),this.activeTabId=t,this.tabs[t].setActive(!0)}togglePanel(){this.panel.classList.toggle("visible"),this.toggleButton.classList.toggle("hidden")}}class oe{constructor(t){this.id=t.toLowerCase(),this.button=document.createElement("button"),this.button.className="tab-btn",this.button.textContent=t,this.content=document.createElement("div"),this.content.id=`${this.id}-content`,this.content.className="profiler-content",this.isActive=!1,this.isVisible=!0}setActive(t){this.button.classList.toggle("active",t),this.content.classList.toggle("active",t),this.isActive=t}show(){this.content.style.display="",this.button.style.display="",this.isVisible=!0}hide(){this.content.style.display="none",this.button.style.display="none",this.isVisible=!1}}class Se{constructor(...t){this.headers=t,this.children=[],this.domElement=document.createElement("div"),this.domElement.className="list-container",this.domElement.style.padding="10px",this.id=`list-${Math.random().toString(36).substr(2,9)}`,this.domElement.dataset.listId=this.id,this.gridStyleElement=document.createElement("style"),this.domElement.appendChild(this.gridStyleElement);const e=document.createElement("div");e.className="list-header",this.headers.forEach(i=>{const s=document.createElement("div");s.className="list-header-cell",s.textContent=i,e.appendChild(s)}),this.domElement.appendChild(e)}setGridStyle(t){this.gridStyleElement.textContent=`
[data-list-id="${this.id}"] > .list-header,
[data-list-id="${this.id}"] .list-item-row {
	grid-template-columns: ${t};
}
`}add(t){t.parent!==null&&t.parent.remove(t),t.domElement.classList.add("header-wrapper","section-start"),t.parent=this,this.children.push(t),this.domElement.appendChild(t.domElement)}remove(t){const e=this.children.indexOf(t);return e!==-1&&(this.children.splice(e,1),this.domElement.removeChild(t.domElement),t.parent=null),this}}class Ci{constructor(t=512){this.maxPoints=t,this.lines={},this.limit=0,this.limitIndex=0,this.domElement=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.domElement.setAttribute("class","graph-svg")}addLine(t,e){const i=document.createElementNS("http://www.w3.org/2000/svg","path");i.setAttribute("class","graph-path"),i.style.stroke=`var(${e})`,i.style.fill=`var(${e})`,this.domElement.appendChild(i),this.lines[t]={path:i,color:e,points:[]}}addPoint(t,e){const i=this.lines[t];i&&(i.points.push(e),i.points.length>this.maxPoints&&i.points.shift(),e>this.limit&&(this.limit=e,this.limitIndex=0))}resetLimit(){this.limit=0,this.limitIndex=0}update(){const t=this.domElement.clientWidth,e=this.domElement.clientHeight;if(t===0)return;const i=t/(this.maxPoints-1);for(const s in this.lines){const n=this.lines[s];let a=`M 0,${e}`;for(let o=0;o<n.points.length;o++){const l=o*i,f=e-n.points[o]/this.limit*e;a+=` L ${l},${f}`}a+=` L ${(n.points.length-1)*i},${e} Z`;const r=t-(n.points.length-1)*i;n.path.setAttribute("transform",`translate(${r}, 0)`),n.path.setAttribute("d",a)}this.limitIndex++>this.maxPoints&&this.resetLimit()}}class L{constructor(...t){this.children=[],this.isOpen=!0,this.childrenContainer=null,this.parent=null,this.domElement=document.createElement("div"),this.domElement.className="list-item-wrapper",this.itemRow=document.createElement("div"),this.itemRow.className="list-item-row",this.userData={},this.data=t,this.data.forEach(e=>{const i=document.createElement("div");i.className="list-item-cell",e instanceof HTMLElement?i.appendChild(e):i.append(String(e)),this.itemRow.appendChild(i)}),this.domElement.appendChild(this.itemRow),this.onItemClick=this.onItemClick.bind(this)}onItemClick(t){t.target.closest("button, a, input, label")||this.toggle()}add(t,e=this.children.length){return t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.splice(e,0,t),this.itemRow.classList.add("collapsible"),this.childrenContainer||(this.childrenContainer=document.createElement("div"),this.childrenContainer.className="list-children-container",this.childrenContainer.classList.toggle("closed",!this.isOpen),this.domElement.appendChild(this.childrenContainer),this.itemRow.addEventListener("click",this.onItemClick)),this.childrenContainer.insertBefore(t.domElement,this.childrenContainer.children[e]||null),this.updateToggler(),this}remove(t){const e=this.children.indexOf(t);return e!==-1&&(this.children.splice(e,1),this.childrenContainer.removeChild(t.domElement),t.parent=null,this.children.length===0&&(this.itemRow.classList.remove("collapsible"),this.itemRow.removeEventListener("click",this.onItemClick),this.childrenContainer.remove(),this.childrenContainer=null),this.updateToggler()),this}updateToggler(){const t=this.itemRow.querySelector(".list-item-cell:first-child");let e=this.itemRow.querySelector(".item-toggler");this.children.length>0?(e||(e=document.createElement("span"),e.className="item-toggler",t.prepend(e)),this.isOpen&&this.itemRow.classList.add("open")):e&&e.remove()}toggle(){return this.isOpen=!this.isOpen,this.itemRow.classList.toggle("open",this.isOpen),this.childrenContainer&&this.childrenContainer.classList.toggle("closed",!this.isOpen),this}close(){return this.isOpen&&this.toggle(),this}}function S(d=null){const t=document.createElement("span");return t.className="value",d!==null&&(t.id=d),t}function R(d,t){const e=d instanceof HTMLElement?d:document.getElementById(d);e&&e.textContent!==t&&(e.textContent=t)}function Si(d){const t=d.lastIndexOf("/");if(t===-1)return{path:"",name:d.trim()};const e=d.substring(0,t).trim(),i=d.substring(t+1).trim();return{path:e,name:i}}function Ei(d){return d.replace(/([a-z0-9])([A-Z])/g,"$1 $2").trim()}class ki extends oe{constructor(){super("Performance");const t=new Se("Name","CPU","GPU","Total");t.setGridStyle("minmax(200px, 2fr) 80px 80px 80px"),t.domElement.style.minWidth="600px";const e=document.createElement("div");e.className="list-scroll-wrapper",e.appendChild(t.domElement),this.content.appendChild(e);const i=document.createElement("div");i.className="graph-container";const s=new Ci;s.addLine("fps","--accent-color"),i.append(s.domElement);const n=new L("Graph Stats",S(),S(),S("graph-fps-counter"));t.add(n);const a=new L(i);a.itemRow.childNodes[0].style.gridColumn="1 / -1",n.add(a);const r=new L("Frame Stats",S(),S(),S());t.add(r);const o=new L("Miscellaneous & Idle",S(),S(),S());o.domElement.firstChild.style.backgroundColor="#00ff0b1a",o.domElement.firstChild.classList.add("no-hover"),r.add(o),this.notInUse=new Map,this.frameStats=r,this.graphStats=n,this.graph=s,this.miscellaneous=o,this.currentRender=null,this.currentItem=null,this.frameItems=new Map}resolveStats(t,e){const i=t.getStatsData(e.cid);let s=i.item;if(s===void 0)s=new L(S(),S(),S(),S()),e.name?e.isComputeStats===!0&&(e.name=`${e.name} [ Compute ]`):e.name=`Unnamed ${e.cid}`,s.userData.name=e.name,this.currentItem.add(s),i.item=s;else{s.userData.name=e.name,this.notInUse.has(e.cid)&&(s.domElement.firstElementChild.classList.remove("alert"),this.notInUse.delete(e.cid));const r=e.parent.children.indexOf(e);(s.parent===null||s.parent.children.indexOf(s)!==r)&&this.currentItem.add(s,r)}let n=s.userData.name;e.isComputeStats&&(n+=" [ Compute ]"),R(s.data[0],n),R(s.data[1],i.cpu.toFixed(2)),R(s.data[2],e.gpuNotAvailable===!0?"-":i.gpu.toFixed(2)),R(s.data[3],i.total.toFixed(2));const a=this.currentItem;this.currentItem=s;for(const r of e.children)this.resolveStats(t,r);this.currentItem=a,this.frameItems.set(e.cid,s)}updateGraph(t){this.graph.addPoint("fps",t.fps),this.graph.update()}addNotInUse(t,e){e.domElement.firstElementChild.classList.add("alert"),this.notInUse.set(t,{item:e,time:performance.now()}),this.updateNotInUse(t)}updateNotInUse(t){const{item:e,time:i}=this.notInUse.get(t),s=performance.now(),a=5-Math.floor((s-i)/1e3);if(a>=0){const r="*".repeat(Math.max(0,a)),o=e.domElement.querySelector(".list-item-cell .value");R(o,e.userData.name+" (not in use) "+r)}else e.domElement.firstElementChild.classList.remove("alert"),e.parent.remove(e),this.notInUse.delete(t)}updateText(t,e){const i=new Map(this.frameItems);this.frameItems.clear(),this.currentItem=this.frameStats;for(const s of e.children)this.resolveStats(t,s);for(const[s,n]of i)this.frameItems.has(s)||(this.addNotInUse(s,n),i.delete(s));for(const s of this.notInUse.keys())this.updateNotInUse(s);R("graph-fps-counter",t.fps.toFixed()+" FPS"),R(this.frameStats.data[1],e.cpu.toFixed(2)),R(this.frameStats.data[2],e.gpu.toFixed(2)),R(this.frameStats.data[3],e.total.toFixed(2)),R(this.miscellaneous.data[1],e.miscellaneous.toFixed(2)),R(this.miscellaneous.data[2],"-"),R(this.miscellaneous.data[3],e.miscellaneous.toFixed(2)),this.currentItem=null}}class Fi extends oe{constructor(){super("Console"),this.filters={info:!0,warn:!0,error:!0},this.filterText="",this.buildHeader(),this.logContainer=document.createElement("div"),this.logContainer.id="console-log",this.content.appendChild(this.logContainer)}buildHeader(){const t=document.createElement("div");t.className="console-header";const e=document.createElement("input");e.type="text",e.className="console-filter-input",e.placeholder="Filter...",e.addEventListener("input",s=>{this.filterText=s.target.value.toLowerCase(),this.applyFilters()});const i=document.createElement("div");i.className="console-filters-group",Object.keys(this.filters).forEach(s=>{const n=document.createElement("label");n.className="custom-checkbox",n.style.color=`var(--${s==="info"?"text-primary":"color-"+(s==="warn"?"yellow":"red")})`;const a=document.createElement("input");a.type="checkbox",a.checked=this.filters[s],a.dataset.type=s;const r=document.createElement("span");r.className="checkmark",n.appendChild(a),n.appendChild(r),n.append(s.charAt(0).toUpperCase()+s.slice(1)),i.appendChild(n)}),i.addEventListener("change",s=>{const n=s.target.dataset.type;n in this.filters&&(this.filters[n]=s.target.checked,this.applyFilters())}),t.appendChild(e),t.appendChild(i),this.content.appendChild(t)}applyFilters(){this.logContainer.querySelectorAll(".log-message").forEach(e=>{const i=e.dataset.type,s=e.dataset.rawText.toLowerCase(),n=this.filters[i],a=s.includes(this.filterText);e.classList.toggle("hidden",!(n&&a))})}_getIcon(t,e){let i;return e==="tip"?i="💭":e==="tsl"?i="✨":e==="webgpurenderer"?i="🎨":t==="warn"?i="⚠️":t==="error"?i="🔴":t==="info"&&(i="ℹ️"),i}_formatMessage(t,e){const i=document.createDocumentFragment(),s=e.match(/^([\w\.]+:\s)/);let n=e;if(s){const r=s[0],o=r.slice(0,-2).split("."),l=(o.length>1?o[o.length-1]:o[0])+":",f=this._getIcon(t,l.split(":")[0].toLowerCase());i.appendChild(document.createTextNode(f+" "));const h=document.createElement("span");h.className="log-prefix",h.textContent=l,i.appendChild(h),n=e.substring(r.length)}const a=n.split(/(".*?"|'.*?'|`.*?`)/g).map(r=>r.trim()).filter(Boolean);return a.forEach((r,o)=>{if(/^("|'|`)/.test(r)){const l=document.createElement("span");l.className="log-code",l.textContent=r.slice(1,-1),i.appendChild(l)}else o>0&&(r=" "+r),o<a.length-1&&(r+=" "),i.appendChild(document.createTextNode(r))}),i}addMessage(t,e){const i=document.createElement("div");i.className=`log-message ${t}`,i.dataset.type=t,i.dataset.rawText=e,i.appendChild(this._formatMessage(t,e));const s=this.filters[t],n=e.toLowerCase().includes(this.filterText);i.classList.toggle("hidden",!(s&&n)),this.logContainer.appendChild(i),this.logContainer.scrollTop=this.logContainer.scrollHeight,this.logContainer.children.length>200&&this.logContainer.removeChild(this.logContainer.firstChild)}}class V extends ei{constructor(){super(),this.domElement=document.createElement("div"),this.domElement.className="param-control",this._onChangeFunction=null,this.addEventListener("change",t=>{requestAnimationFrame(()=>{this._onChangeFunction&&this._onChangeFunction(t.value)})})}setValue(){return this.dispatchChange(),this}getValue(){return null}dispatchChange(){this.dispatchEvent({type:"change",value:this.getValue()})}onChange(t){return this._onChangeFunction=t,this}}class ot extends V{constructor({value:t=0,step:e=.1,min:i=-1/0,max:s=1/0}){super(),this.input=document.createElement("input"),this.input.type="number",this.input.value=t,this.input.step=e,this.input.min=i,this.input.max=s,this.input.addEventListener("change",this._onChangeValue.bind(this)),this.domElement.appendChild(this.input),this.addDragHandler()}_onChangeValue(){const t=parseFloat(this.input.value),e=parseFloat(this.input.min),i=parseFloat(this.input.max);t>i?this.input.value=i:t<e?this.input.value=e:isNaN(t)&&(this.input.value=e),this.dispatchChange()}addDragHandler(){let t=!1,e,i;this.input.addEventListener("mousedown",s=>{t=!0,e=s.clientY,i=parseFloat(this.input.value),document.body.style.cursor="ns-resize"}),document.addEventListener("mousemove",s=>{if(t){const n=e-s.clientY,a=parseFloat(this.input.step)||1,r=parseFloat(this.input.min),o=parseFloat(this.input.max);let l=a;!isNaN(o)&&isFinite(r)&&(l=(o-r)/100);const f=n*l;let h=i+f;h=Math.max(r,Math.min(h,o));const g=(String(a).split(".")[1]||[]).length;this.input.value=h.toFixed(g),this.input.dispatchEvent(new Event("input")),this.dispatchChange()}}),document.addEventListener("mouseup",()=>{t&&(t=!1,document.body.style.cursor="default")})}getValue(){return parseFloat(this.input.value)}}class Li extends V{constructor({value:t=!1}){super();const e=document.createElement("label");e.className="custom-checkbox";const i=document.createElement("input");i.type="checkbox",i.checked=t,this.checkbox=i;const s=document.createElement("span");s.className="checkmark",e.appendChild(i),e.appendChild(s),this.domElement.appendChild(e),i.addEventListener("change",()=>{this.dispatchChange()})}getValue(){return this.checkbox.checked}}class Mi extends V{constructor({value:t=0,min:e=0,max:i=1,step:s=.01}){super(),this.slider=document.createElement("input"),this.slider.type="range",this.slider.min=e,this.slider.max=i,this.slider.step=s;const n=new ot({value:t,min:e,max:i,step:s});this.numberInput=n.input,this.numberInput.style.width="60px",this.numberInput.style.flexShrink="0",this.slider.value=t,this.domElement.append(this.slider,this.numberInput),this.slider.addEventListener("input",()=>{this.numberInput.value=this.slider.value,this.dispatchChange()}),n.addEventListener("change",()=>{this.slider.value=parseFloat(this.numberInput.value),this.dispatchChange()})}setValue(t){return this.slider.value=t,this.numberInput.value=t,super.setValue(t)}getValue(){return parseFloat(this.slider.value)}step(t){return this.slider.step=t,this.numberInput.step=t,this}}class Ti extends V{constructor({options:t=[],value:e=""}){super();const i=document.createElement("select"),s=(n,a)=>{const r=document.createElement("option");return r.value=n,r.textContent=n,a==e&&(r.selected=!0),i.appendChild(r),r};Array.isArray(t)?t.forEach(n=>s(n,n)):Object.entries(t).forEach(([n,a])=>s(n,a)),this.domElement.appendChild(i),i.addEventListener("change",()=>{this.dispatchChange()}),this.options=t,this.select=i}getValue(){const t=this.options;return Array.isArray(t)?t[this.select.selectedIndex]:t[this.select.value]}}class Ii extends V{constructor({value:t="#ffffff"}){super();const e=document.createElement("input");e.type="color",e.value=this._getColorHex(t),this.colorInput=e,this._value=t,e.addEventListener("input",()=>{const i=e.value;this._value.isColor?this._value.setHex(parseInt(i.slice(1),16)):this._value=i,this.dispatchChange()}),this.domElement.appendChild(e)}_getColorHex(t){return t.isColor&&(t=t.getHex()),typeof t=="number"?t=`#${t.toString(16)}`:t[0]!=="#"&&(t="#"+t),t}getValue(){let t=this._value;return typeof t=="string"&&(t=parseInt(t.slice(1),16)),t}}class Ri extends V{constructor({text:t="Button",value:e=()=>{}}){super();const i=document.createElement("button");i.textContent=t,i.onclick=e,this.domElement.appendChild(i)}}class Ee{constructor(t,e){this.parameters=t,this.name=e,this.paramList=new L(e)}close(){return this.paramList.close(),this}add(t,e,...i){const n=typeof t[e];let a=null;return typeof i[0]=="object"?a=this.addSelect(t,e,i[0]):n==="number"?i.length>=2?a=this.addSlider(t,e,...i):a=this.addNumber(t,e,...i):n==="boolean"?a=this.addBoolean(t,e):n==="function"&&(a=this.addButton(t,e,...i)),a}_addParameter(t,e,i,s){i.name=n=>(s.data[0].textContent=n,i),i.listen=()=>{const n=()=>{const a=i.getValue(),r=t[e];a!==r&&i.setValue(r),requestAnimationFrame(n)};return requestAnimationFrame(n),i}}addFolder(t){const e=new Ee(this.parameters,t);return this.paramList.add(e.paramList),e}addBoolean(t,e){const i=t[e],s=new Li({value:i});s.addEventListener("change",({value:o})=>{t[e]=o});const n=S();n.textContent=e;const a=new L(n,s.domElement);this.paramList.add(a);const r=a.domElement.firstChild;return r.classList.add("actionable"),r.addEventListener("click",o=>{if(o.target.closest("label"))return;const l=r.querySelector('input[type="checkbox"]');l&&(l.checked=!l.checked,l.dispatchEvent(new Event("change")))}),this._addParameter(t,e,s,a),s}addSelect(t,e,i){const s=t[e],n=new Ti({options:i,value:s});n.addEventListener("change",({value:l})=>{t[e]=l});const a=S();a.textContent=e;const r=new L(a,n.domElement);return this.paramList.add(r),r.domElement.firstChild.classList.add("actionable"),this._addParameter(t,e,n,r),n}addColor(t,e){const i=t[e],s=new Ii({value:i});s.addEventListener("change",({value:o})=>{t[e]=o});const n=S();n.textContent=e;const a=new L(n,s.domElement);return this.paramList.add(a),a.domElement.firstChild.classList.add("actionable"),this._addParameter(t,e,s,a),s}addSlider(t,e,i=0,s=1,n=.01){const a=t[e],r=new Mi({value:a,min:i,max:s,step:n});r.addEventListener("change",({value:h})=>{t[e]=h});const o=S();o.textContent=e;const l=new L(o,r.domElement);return this.paramList.add(l),l.domElement.firstChild.classList.add("actionable"),this._addParameter(t,e,r,l),r}addNumber(t,e,...i){const s=t[e],[n,a]=i,r=new ot({value:s,min:n,max:a});r.addEventListener("change",({value:h})=>{t[e]=h});const o=S();o.textContent=e;const l=new L(o,r.domElement);return this.paramList.add(l),l.domElement.firstChild.classList.add("actionable"),this._addParameter(t,e,r,l),r}addButton(t,e){const i=t[e],s=new Ri({text:e,value:i});s.addEventListener("change",({value:r})=>{t[e]=r});const n=new L(s.domElement);return n.itemRow.childNodes[0].style.gridColumn="1 / -1",this.paramList.add(n),n.domElement.firstChild.classList.add("actionable"),s.name=r=>(s.domElement.childNodes[0].textContent=r,s),s}}class Ui extends oe{constructor(){super("Parameters");const t=new Se("Property","Value");t.domElement.classList.add("parameters"),t.setGridStyle(".5fr 1fr"),t.domElement.style.minWidth="300px";const e=document.createElement("div");e.className="list-scroll-wrapper",e.appendChild(t.domElement),this.content.appendChild(e),this.paramList=t}createGroup(t){const e=new Ee(this,t);return this.paramList.add(e.paramList),e}}class Ni extends oe{constructor(){super("Viewer");const t=new Se("Viewer","Name");t.setGridStyle("150px minmax(200px, 2fr)"),t.domElement.style.minWidth="600px";const e=document.createElement("div");e.className="list-scroll-wrapper",e.appendChild(t.domElement),this.content.appendChild(e);const i=new L("Nodes");t.add(i),this.itemLibrary=new Map,this.folderLibrary=new Map,this.currentDataList=[],this.nodeList=t,this.nodes=i}getFolder(t){let e=this.folderLibrary.get(t);return e===void 0&&(e=new L(t),this.folderLibrary.set(t,e),this.nodeList.add(e)),e}addNodeItem(t){let e=this.itemLibrary.get(t.id);if(e===void 0){const i=t.name,s=t.canvasTarget.domElement;e=new L(s,i),e.itemRow.children[1].style["justify-content"]="flex-start",this.itemLibrary.set(t.id,e)}return e}update(t,e){if(!this.isActive)return;const i=[...this.currentDataList];for(const n of i)if(this.itemLibrary.has(n.id)&&e.indexOf(n)===-1){const a=this.itemLibrary.get(n.id),r=a.parent;r.remove(a),this.folderLibrary.has(r.data[0])&&r.children.length===0&&(r.parent.remove(r),this.folderLibrary.delete(r.data[0])),this.itemLibrary.delete(n.id)}const s={};for(const n of e){const a=this.addNodeItem(n),r=t.getCanvasTarget(),o=n.path;if(o){const f=this.getFolder(o);s[o]===void 0&&(s[o]=0),(f.parent===null||a.parent!==f||f.children.indexOf(a)!==s[o])&&f.add(a),s[o]++}else a.parent||this.nodes.add(a);this.currentDataList=e;const l=Ge.resetRendererState(t);t.toneMapping=tt,t.outputColorSpace=ti,t.setCanvasTarget(n.canvasTarget),n.quad.render(t),t.setCanvasTarget(r),Ge.restoreRendererState(t,l)}}}class Ai extends wi{constructor(){super();const t=new yi,e=new Ui;e.hide(),t.addTab(e);const i=new Ni;i.hide(),t.addTab(i);const s=new ki;t.addTab(s);const n=new Fi;t.addTab(n),t.setActiveTab(s.id),this.statsData=new Map,this.canvasNodes=new Map,this.profiler=t,this.performance=s,this.console=n,this.parameters=e,this.viewer=i,this.once={},this.displayCycle={text:{needsUpdate:!1,duration:.25,time:0},graph:{needsUpdate:!1,duration:.02,time:0}}}get domElement(){return this.profiler.domElement}resolveConsoleOnce(t,e){const i=t+e;this.once[i]!==!0&&(this.resolveConsole(t,e),this.once[i]=!0)}resolveConsole(t,e){switch(t){case"log":this.console.addMessage("info",e),console.log(e);break;case"warn":this.console.addMessage("warn",e),console.warn(e);break;case"error":this.console.addMessage("error",e),console.error(e);break}}init(){const t=this.getRenderer();let e=`THREE.WebGPURenderer: ${si} [ "`;t.backend.isWebGPUBackend?e+="WebGPU":t.backend.isWebGLBackend&&(e+="WebGL2"),e+='" ]',this.console.addMessage("info",e),t.inspector.domElement.parentElement===null&&t.domElement.parentElement!==null&&t.domElement.parentElement.appendChild(t.inspector.domElement)}setRenderer(t){return super.setRenderer(t),t!==null&&(ii(this.resolveConsole.bind(this)),this.isAvailable&&(t.backend.trackTimestamp=!0,t.init().then(()=>{t.hasFeature("timestamp-query")!==!0&&this.console.addMessage("error","THREE.Inspector: GPU Timestamp Queries not available.")}))),this}createParameters(t){return this.parameters.isVisible===!1&&(this.parameters.show(),this.profiler.setActiveTab(this.parameters.id)),this.parameters.createGroup(t)}getStatsData(t){let e=this.statsData.get(t);return e===void 0&&(e={},this.statsData.set(t,e)),e}resolveStats(t){const e=this.getStatsData(t.cid);e.initialized!==!0&&(e.cpu=t.cpu,e.gpu=t.gpu,e.stats=[],e.initialized=!0),e.stats.length>this.maxFrames&&e.stats.shift(),e.stats.push(t),e.cpu=this.getAverageDeltaTime(e,"cpu"),e.gpu=this.getAverageDeltaTime(e,"gpu"),e.total=e.cpu+e.gpu;for(const i of t.children){this.resolveStats(i);const s=this.getStatsData(i.cid);e.cpu+=s.cpu,e.gpu+=s.gpu,e.total+=s.total}}getCanvasDataByNode(t){let e=this.canvasNodes.get(t);if(e===void 0){const i=this.getRenderer(),s=document.createElement("canvas"),n=new qt(s);n.setPixelRatio(window.devicePixelRatio),n.setSize(140,140);const a=t.id,{path:r,name:o}=Si(Ei(t.getName()||"(unnamed)"));let l=Ce(u(t),1);l=Yt(l,tt,i.outputColorSpace),l=l.context({inspector:!0});const f=new Qt;f.outputNode=l;const h=new jt(f);h.name="Viewer - "+o,e={id:a,name:o,path:r,node:t,quad:h,canvasTarget:n,material:f},this.canvasNodes.set(t,e)}return e}resolveViewer(){const t=this.currentNodes,e=this.getRenderer();if(t.length===0)return;if(!e.backend.isWebGPUBackend){this.resolveConsoleOnce("warn","Inspector: Viewer is only available with WebGPU.");return}this.viewer.isVisible||this.viewer.show();const i=t.map(s=>this.getCanvasDataByNode(s));this.viewer.update(e,i)}getAverageDeltaTime(t,e,i=this.fps){const s=t.stats;let n=0,a=0;for(let r=s.length-1;r>=0&&a<i;r--){const l=s[r][e];l>0&&(n+=l,a++)}return a>0?n/a:0}resolveFrame(t){const e=this.getFrameById(t.frameId+1);if(e){t.cpu=0,t.gpu=0,t.total=0;for(const i of t.children){this.resolveStats(i);const s=this.getStatsData(i.cid);t.cpu+=s.cpu,t.gpu+=s.gpu,t.total+=s.total}t.deltaTime=e.startTime-t.startTime,t.miscellaneous=t.deltaTime-t.total,t.miscellaneous<0&&(t.miscellaneous=0),this.updateCycle(this.displayCycle.text),this.updateCycle(this.displayCycle.graph),this.displayCycle.text.needsUpdate&&(R("fps-counter",this.fps.toFixed()),this.performance.updateText(this,t)),this.displayCycle.graph.needsUpdate&&this.performance.updateGraph(this,t),this.displayCycle.text.needsUpdate=!1,this.displayCycle.graph.needsUpdate=!1}}updateCycle(t){t.time+=this.nodeFrame.deltaTime,t.time>=t.duration&&(t.needsUpdate=!0,t.time=0)}}class zi{constructor(){p(this,"scene",new We);p(this,"camera",new q(60,1,.1,1e3));p(this,"renderer",null);p(this,"container",null);p(this,"gui",null);p(this,"elapsedSeconds",0);p(this,"deltaSeconds",0);p(this,"destroyed",!0);p(this,"inspector",null);p(this,"animationId",null);p(this,"lastFrameTime",0);p(this,"errorPanel",null);p(this,"frame",t=>{this.destroyed||!this.renderer||(this.deltaSeconds=Math.min(Math.max((t-this.lastFrameTime)/1e3,0),.05),this.lastFrameTime=t,this.elapsedSeconds+=this.deltaSeconds,this.update(this.elapsedSeconds,this.deltaSeconds),this.renderer.render(this.scene,this.camera),this.onAfterRender(this.elapsedSeconds,this.deltaSeconds),this.animationId=requestAnimationFrame(this.frame))})}getStatsSource(){const t=this.renderer;return t?{kind:"three",renderer:t}:null}async init(t,e){if(this.destroy(),this.destroyed=!1,this.container=t,this.scene=this.createScene(),this.camera=this.createCamera(),e==null||e(5),!("gpu"in navigator)){this.showUnsupportedMessage(),e==null||e(100);return}const i=new Kt(this.getRendererParameters());this.renderer=i,this.inspector=new Ai,i.inspector=this.inspector,this.configureRenderer(i),i.domElement.style.width="100%",i.domElement.style.height="100%",i.domElement.style.display="block",t.appendChild(i.domElement),this.resize(t.clientWidth,t.clientHeight);try{await i.init(),this.positionInspectorBelowHeader()}catch(s){this.destroyed||this.showUnsupportedMessage(s),i.domElement.remove(),i.dispose(),this.renderer===i&&(this.renderer=null),e==null||e(100);return}this.destroyed||this.renderer!==i||(e==null||e(25),await this.onInit(e),!(this.destroyed||this.renderer!==i)&&(this.lastFrameTime=performance.now(),this.animationId=requestAnimationFrame(this.frame),e==null||e(100)))}createScene(){return new We}createCamera(){const t=new q(60,1,.1,1e3);return t.position.z=5,t}getRendererParameters(){return{antialias:!0,alpha:!1}}configureRenderer(t){t.outputColorSpace=it,t.toneMapping=ni,t.toneMappingExposure=1,t.setPixelRatio(Math.min(window.devicePixelRatio,1.5))}onDestroy(){}update(t,e){}onAfterRender(t,e){}setDebug(t){this.gui=t,this.onDebug(t)}onDebug(t){}resize(t,e){var i;if(!(t<=0||e<=0)){if(this.camera instanceof q)this.camera.aspect=t/e,this.camera.updateProjectionMatrix();else if(this.camera instanceof ai){const s=t/e,n=this.camera.top-this.camera.bottom;this.camera.left=-n*s*.5,this.camera.right=n*s*.5,this.camera.updateProjectionMatrix()}(i=this.renderer)==null||i.setSize(t,e,!1)}}getStats(){return this.renderer?{memory:this.estimateSceneBytes()/(1024*1024),drawCalls:this.renderer.info.render.drawCalls}:{memory:0,drawCalls:0}}captureScreenshot(){return this.renderer?(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")):""}destroy(){var t,e;this.destroyed=!0,this.animationId!==null&&(cancelAnimationFrame(this.animationId),this.animationId=null),this.onDestroy(),this.disposeScene(),this.renderer&&((t=this.inspector)==null||t.domElement.remove(),this.renderer.inspector=new Ze,this.renderer.setAnimationLoop(null),this.renderer.dispose(),this.renderer.domElement.remove(),this.renderer=null),(e=this.errorPanel)==null||e.remove(),this.errorPanel=null,this.inspector=null,this.gui=null,this.container=null,this.elapsedSeconds=0,this.deltaSeconds=0,this.lastFrameTime=0}disposeScene(){this.scene.traverse(t=>{var i,s;const e=t;(i=e.geometry)==null||i.dispose(),Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):(s=e.material)==null||s.dispose()}),this.scene.clear()}estimateSceneBytes(){let t=0;return this.scene.traverse(e=>{var s,n;const i=e.geometry;if(i){for(const a of Object.values(i.attributes))t+=((s=a.array)==null?void 0:s.byteLength)??0;t+=((n=i.index)==null?void 0:n.array.byteLength)??0}}),t}showUnsupportedMessage(t){var i;if(!this.container)return;(i=this.errorPanel)==null||i.remove(),this.errorPanel=document.createElement("div"),this.errorPanel.style.cssText=["position:absolute","inset:0","display:grid","place-items:center","padding:32px","background:linear-gradient(#062a42,#03131f)","color:#dff8ff","font:16px/1.7 system-ui,sans-serif","text-align:center"].join(";");const e=t instanceof Error?`<small>${this.escapeHtml(t.message)}</small>`:"";this.errorPanel.innerHTML=`<div><h2>WebGPU is required</h2><p>Please open this work in a current Chrome or Edge build<br>with hardware acceleration enabled.</p>${e}</div>`,this.container.appendChild(this.errorPanel)}escapeHtml(t){const e=document.createElement("span");return e.textContent=t,e.innerHTML}positionInspectorBelowHeader(){var e;const t=(e=this.inspector)==null?void 0:e.domElement.querySelector("#profiler-toggle");t&&(t.style.top="auto",t.style.bottom="24px",t.style.right="16px")}}const Bi={tornado:0,baitBall:1,doubleVortex:2,ring:3,helix:4,figure8:5,sphere:6,reefCloud:7},ae=[new te(-8.5,-3.1,-2.5,3.2),new te(8.2,-2.8,1.8,3.5),new te(-5.8,-3.8,8,2.8),new te(6.4,-3.6,-8.2,3)];class xe{constructor(t){p(this,"mesh");p(this,"count");p(this,"positionBuffer");p(this,"velocityBuffer");p(this,"computeUpdate");p(this,"deltaUniform",W(1/60));p(this,"timeUniform",W(0));p(this,"stormUniform",W(.72));p(this,"shapeUniform",W(0));p(this,"obstacleUniforms",ae.map(t=>W(t.clone())));p(this,"geometry");p(this,"material");this.count=t.count;const e=t.radius??15,i=t.height??8,s=t.center??new N,n=t.visualScale??1,a=t.brightness??1,r=new Float32Array(this.count*3),o=new Float32Array(this.count*3);for(let h=0;h<this.count;h+=1){const g=Math.random()*Math.PI*2,c=e*(.25+Math.pow(Math.random(),.65)*.75),x=(Math.random()-.5)*i,v=h*3;r[v]=s.x+Math.cos(g)*c,r[v+1]=s.y+x,r[v+2]=s.z+Math.sin(g)*c*.72;const E=1.2+Math.random()*1.8;o[v]=-Math.sin(g)*E,o[v+1]=(Math.random()-.5)*.12,o[v+2]=Math.cos(g)*E}this.positionBuffer=He(r,"vec3").setName("SardinePositions"),this.velocityBuffer=He(o,"vec3").setName("SardineVelocities"),this.computeUpdate=D(()=>{const h=this.positionBuffer.element(O),g=this.velocityBuffer.element(O),c=h.toVar(),x=g.toVar(),v=u(c.x,w(0),c.z),E=A(v).max(.001),b=v.div(E),M=u(b.z.negate(),w(0),b.x),y=w(O).mul(.017),I=w(e*.62).add(m(this.timeUniform.mul(.23).add(y)).mul(e*.16)),le=b.mul(I.sub(E).mul(.42)),de=m(y.mul(2.1).add(this.timeUniform.mul(.7)).add(E.mul(.22))).mul(.52),ke=M.mul(w(2.4).add(this.stormUniform.mul(2.5))).add(le).add(u(0,de,0)),T=y.mul(2.7).add(this.timeUniform.mul(.16)),Fe=u(F(T).mul(8.5),m(T.mul(.48)).mul(4.2),m(T).mul(8.5)),lt=C(u(m(T).negate(),F(T.mul(.48)).mul(.28),F(T))).mul(4.4).add(Fe.sub(c).mul(.58)),dt=u(m(T).mul(11),m(T.mul(3).add(this.timeUniform.mul(.3))).mul(1.8),m(T.mul(2)).mul(5.2)),ct=C(u(F(T).mul(11),F(T.mul(3).add(this.timeUniform.mul(.3))).mul(2.6),F(T.mul(2)).mul(10.4))).mul(4.1).add(dt.sub(c).mul(.62)),Le=C(c.add(u(1e-4,0,0))),ht=C(B(u(.24,1,.16),Le)).mul(4.2).add(Le.mul(w(9.5).sub(A(c)).mul(.72))).add(u(0,m(y.add(this.timeUniform)).mul(.35),0)),mt=u(m(this.timeUniform.mul(.19)).mul(1.4),1,F(this.timeUniform.mul(.16)).mul(1.1)),ce=c.sub(mt),Me=u(ce.x,0,ce.z),_=A(Me).max(.001),he=Me.div(_),ut=u(he.z.negate(),0,he.x),pt=U(c.y.add(4.4).div(11.8),0,1),ft=P(w(1.45),w(8.8),pt.pow(.68)).add(m(y.mul(5.17).add(this.timeUniform.mul(.31))).mul(1.05)).add(m(ce.y.mul(.73).sub(this.timeUniform.mul(.42))).mul(.55)),gt=_.lessThan(4.2).select(_.mul(1.2),w(21).div(_)),G=u(m(y.mul(13.1).add(c.y.mul(1.7)).add(this.timeUniform.mul(.8))),m(y.mul(7.7).add(c.x.mul(.61)).sub(this.timeUniform.mul(.57))),F(y.mul(9.3).add(c.z.mul(.68)).add(this.timeUniform.mul(.71)))).mul(.72),bt=w(1).add(m(y.mul(.37).add(this.timeUniform.mul(.17))).mul(5.35)),xt=ut.mul(gt.add(this.stormUniform.mul(2.2))).add(he.mul(ft.sub(_).mul(.92))).add(u(0,bt.sub(c.y).mul(.38),0)).add(G),wt=u(m(this.timeUniform.mul(.23)).mul(2.1),m(this.timeUniform.mul(.17)).mul(1.2),F(this.timeUniform.mul(.21)).mul(1.8)),Te=c.sub(wt),Ie=A(Te).max(.001),Re=Te.div(Ie),vt=C(u(.26,1,m(this.timeUniform.mul(.13)).mul(.42))),yt=C(B(vt,Re).add(u(1e-4,0,0))),Ct=w(6.5).add(m(this.timeUniform.mul(.48)).mul(1.15)).add(m(y.mul(3.7)).mul(1.4)),St=yt.mul(4.3).add(Re.mul(Ct.sub(Ie).mul(.88))).add(G.mul(.85)),H=m(y.mul(11.7)).sign(),Ue=u(H.mul(6.2).add(m(this.timeUniform.mul(.22)).mul(1.2)),m(this.timeUniform.mul(.31).add(H)).mul(1.3),H.mul(F(this.timeUniform.mul(.18))).mul(1.5)),Ne=c.sub(Ue),Ae=u(Ne.x,0,Ne.z),ze=A(Ae).max(.001),me=Ae.div(ze),Et=u(me.z.mul(H).negate(),0,me.x.mul(H)),kt=m(this.timeUniform.mul(.34).add(y.mul(.09))).max(0),Ft=Et.mul(4.6).add(me.mul(w(4.4).sub(ze).mul(.85))).add(Ue.sub(c).mul(kt.mul(.16))).add(G.mul(.7)),Y=u(w(s.x).add(m(this.timeUniform.mul(.14)).mul(1.8)),w(s.y+.7).add(m(this.timeUniform.mul(.11)).mul(.65)),w(s.z).add(F(this.timeUniform.mul(.12)).mul(1.2))),Q=c.sub(Y),Lt=u(Q.x.div(e*.84),Q.y.div(i*.4),Q.z.div(e*.46)),Mt=A(Lt).max(.001),Be=C(Q.add(u(1e-4,0,0))),Pe=m(y.mul(19.17)).greaterThan(.78),Tt=m(y.mul(8.31)).mul(.5).add(.5).pow(.7),It=w(.22).add(Tt.mul(.82)).add(m(y.mul(2.4).add(this.timeUniform.mul(.2))).mul(.08)),Rt=Pe.select(w(1.18),It),Ut=C(u(.12,1,.32)),Nt=C(B(Ut,Be).add(u(1e-4,0,0)));let De=u(0,0,0).toVar();const At=Y.add(u(m(this.timeUniform.mul(.31)).mul(e*.28),F(this.timeUniform.mul(.27)).mul(i*.18),F(this.timeUniform.mul(.22)).mul(e*.16))),zt=Y.add(u(F(this.timeUniform.mul(.19).add(2.1)).mul(e*.42),m(this.timeUniform.mul(.24).add(1.2)).mul(i*.23),m(this.timeUniform.mul(.28)).mul(e*.21))),Bt=Y.add(u(m(this.timeUniform.mul(.17).add(4.3)).mul(e*.34),m(this.timeUniform.mul(.21).add(2.7)).mul(i*.28),F(this.timeUniform.mul(.25).add(.8)).mul(e*.2))),ue=(j,K)=>{const Z=c.sub(j),J=A(Z).max(.001),Wt=U(w(1).sub(J.div(K)),0,1).pow(2);De.addAssign(C(Z).mul(Wt.mul(9.5)))};ue(At,e*.24),ue(zt,e*.19),ue(Bt,e*.17);const Pt=Pe.select(G.mul(1.8),G),Dt=Nt.mul(3.2).add(Be.mul(Rt.sub(Mt).mul(7.2))).add(u(.72,.08,-.16)).add(Pt.mul(1.05)).add(De);let k=xt;k=this.shapeUniform.equal(1).select(St,k),k=this.shapeUniform.equal(2).select(Ft,k),k=this.shapeUniform.equal(3).select(ke,k),k=this.shapeUniform.equal(4).select(lt,k),k=this.shapeUniform.equal(5).select(ct,k),k=this.shapeUniform.equal(6).select(ht,k),k=this.shapeUniform.equal(7).select(Dt,k);let pe=u(0,0,0).toVar();for(const j of this.obstacleUniforms){const K=c.sub(j.xyz),Z=A(K).sub(j.w),J=U(w(1).sub(Z.div(3.2)),0,1);pe.addAssign(C(K.add(u(1e-4,0,0))).mul(J.mul(J).mul(8.5)))}const Ve=U(w(-3.6).sub(c.y).div(2),0,1);pe.addAssign(u(0,1,0).mul(Ve.mul(Ve).mul(9)));const Vt=U(this.deltaUniform.mul(2.15),0,.15),_e=P(x,k.add(pe),Vt),_t=c.add(_e.mul(this.deltaUniform)),Gt=c.y.abs().sub(i*.5).max(0),Ht=c.y.sign().mul(Gt).mul(-.9);g.assign(_e.add(u(0,Ht,0).mul(this.deltaUniform))),h.assign(_t)})().compute(this.count).setName("Sardine Flow + Avoidance"),this.geometry=t.geometry??this.createFishGeometry(),this.material=new Je({color:8835042,roughness:.27,metalness:.18,side:re}),this.material.colorNode=D(()=>{const h=w(O).mul(1.618),g=$.x.mul(.24).add($.y.mul(.37)).add($.z.mul(.16)).add(h.mul(.13)).sub(this.timeUniform.mul(.42)),c=u(m(g).mul(.5).add(.5),m(g.add(2.1)).mul(.5).add(.5),m(g.add(4.2)).mul(.5).add(.5)),x=C(Zt.sub($)),v=Jt.dot(x).abs().pow(2.2),E=U(X.y.mul(.9).add(.28),0,1),b=U(w(1).sub(fe.y.add(.015).abs().mul(13)),0,1).pow(2),M=U(fe.x.negate().sub(.34).mul(8),0,1),y=U($.y.add(5).div(10),.18,1),I=m(h.mul(9.73)).mul(.5).add(.5),le=P(z(1059384),z(3233899),I),de=P(z(7312028),z(14216423),v.mul(.82).add(.18)),T=P(de,le,E.mul(.82)).add(z(9418942).mul(b.mul(.18)));return P(T,z(10987070),M.mul(.14)).mul(y).mul(a).add(c.mul(v).mul(u(.045,.035,.065)))})();const l=this.positionBuffer.toAttribute(),f=this.velocityBuffer.toAttribute();this.material.positionNode=D(()=>{const h=fe.toVar(),g=f.toVar(),c=C(g),x=C(B(u(0,1,0),c).add(u(1e-4,0,0))),v=C(B(c,x)),E=w(O).mul(1.618),b=U(h.x.negate().add(.18),0,1),M=m(this.timeUniform.mul(7.5).add(E).add(h.x.mul(-5.5))).mul(b.mul(b)).mul(.16),y=w(.62).add(m(E.mul(12.31)).mul(.5).add(.5).pow(2.2).mul(.45)).mul(n),I=u(h.x,h.y,h.z.add(M)).mul(y);return l.add(c.mul(I.x)).add(v.mul(I.y)).add(x.mul(I.z))})(),this.material.normalNode=D(()=>{const h=f.toVar(),g=C(h),c=C(B(u(0,1,0),g).add(u(1e-4,0,0))),x=C(B(g,c));return C(g.mul(X.x).add(x.mul(X.y)).add(c.mul(X.z)))})(),this.mesh=new ve(this.geometry,this.material,this.count),this.mesh.name="GPU Sardine Storm",this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1}update(t,e,i){this.timeUniform.value=e,this.deltaUniform.value=Math.min(i,1/30),t.compute(this.computeUpdate)}setStormStrength(t){this.stormUniform.value=st.clamp(t,0,1)}setFlowShape(t){this.shapeUniform.value=Bi[t]}dispose(){this.computeUpdate.dispose(),this.positionBuffer.dispose(),this.velocityBuffer.dispose(),this.geometry.dispose(),this.material.dispose()}createFishGeometry(){const t=new ri(.5,8,5);t.scale(1.15,.34,.44);const e=new oi(.28,.42,3,1);e.rotateZ(Math.PI/2),e.translate(-.72,0,0);const i=t.getAttribute("position"),s=e.getAttribute("position"),n=t.getAttribute("normal"),a=e.getAttribute("normal"),r=t.getIndex(),o=e.getIndex(),l=new Float32Array((i.count+s.count)*3),f=new Float32Array((n.count+a.count)*3);l.set(i.array,0),l.set(s.array,i.count*3),f.set(n.array,0),f.set(a.array,n.count*3);const h=r?Array.from(r.array):[],g=o?Array.from(o.array,x=>Number(x)+i.count):[],c=new nt;return c.setAttribute("position",new ye(l,3)),c.setAttribute("normal",new ye(f,3)),c.setIndex([...h,...g]),c.computeBoundingSphere(),t.dispose(),e.dispose(),c}}const Ke={low:{fishCount:5e3,particleCount:900,pixelRatio:.85},medium:{fishCount:14e3,particleCount:1800,pixelRatio:1.25},high:{fishCount:3e4,particleCount:4e3,pixelRatio:1.5}};function Pi(d){return d==="low"||d==="medium"||d==="high"}function Di(d){return d==="tornado"||d==="baitBall"||d==="doubleVortex"||d==="reefCloud"||d==="ring"||d==="helix"||d==="figure8"||d==="sphere"}function Vi(d,t,e){const i=new Xe({transparent:!0,depthWrite:!1,side:re,blending:at});return i.colorNode=D(()=>{const s=et(),n=U(m(s.x.mul(Math.PI)),0,1).pow(1.7),a=U(m(s.y.mul(Math.PI)),0,1).pow(.62),r=m(s.y.mul(15).sub(we.mul(.48)).add(e)).mul(.12).add(.88),o=n.mul(a).mul(r).mul(t);return Ce(z(d),o)})(),i}class ji extends zi{constructor(){super(...arguments);p(this,"controls",null);p(this,"simulation",null);p(this,"distantSimulation",null);p(this,"nearSimulation",null);p(this,"particles",null);p(this,"lightBeams",[]);p(this,"fishSourceGeometry",null);p(this,"floor",null);p(this,"vegetation",null);p(this,"waterCeiling",null);p(this,"sandTextures",[]);p(this,"causticFrames",[]);p(this,"causticFrame",-1);p(this,"hud",null);p(this,"params",{quality:"medium",flowShape:"reefCloud",fishCount:14e3,stormStrength:.72,autoCamera:!1,particleCount:1800});p(this,"onKeyDown",e=>{var a;const i=e.target;if(i!=null&&i.matches('input, textarea, select, [contenteditable="true"]'))return;const n={Digit1:"reefCloud",Digit2:"tornado",Digit3:"baitBall",Digit4:"doubleVortex",Digit5:"ring",Digit6:"helix",Digit7:"figure8",Digit8:"sphere"}[e.code];n&&(this.params.flowShape=n,(a=this.simulation)==null||a.setFlowShape(n))})}configureRenderer(e){super.configureRenderer(e),e.toneMappingExposure=1.05;const i=Ke[this.params.quality];e.setPixelRatio(Math.min(window.devicePixelRatio,i.pixelRatio))}createCamera(){const e=new q(54,1,.1,120);return e.position.set(-2.8,.7,27),e.lookAt(1.5,.9,0),e}async onInit(e){if(!this.renderer||!(this.camera instanceof q))return;this.applyQualityProfile(this.params.quality,!1),this.scene.background=new Oe(203564),this.scene.fog=new li(405833,.031),this.controls=new di(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.minDistance=7,this.controls.maxDistance=42,this.controls.target.set(1.5,.9,0),this.createEnvironment(),e==null||e(40);const[i]=await Promise.all([this.loadFishGeometry(),this.loadSandTerrain(),this.loadCausticSequence()]);this.fishSourceGeometry=i,e==null||e(72),this.simulation=this.createSimulation(this.params.fishCount),this.scene.add(this.simulation.mesh),this.simulation.setStormStrength(this.params.stormStrength),this.simulation.setFlowShape(this.params.flowShape),this.createSupportingFishLayers(),this.createHud(),window.addEventListener("keydown",this.onKeyDown),e==null||e(90)}onDebug(e){const i=e.addFolder("Sardine Storm / WebGPU");i.add(this.params,"quality",["low","medium","high"]).name("Quality").onChange(s=>{Pi(s)&&this.applyQualityProfile(s,!0)}),i.add(this.params,"flowShape",["reefCloud","tornado","baitBall","doubleVortex","ring","helix","figure8","sphere"]).name("Flow shape").onChange(s=>{var n;Di(s)&&((n=this.simulation)==null||n.setFlowShape(s))}),i.add(this.params,"stormStrength",0,1,.01).name("Storm strength").onChange(s=>{var n;(n=this.simulation)==null||n.setStormStrength(s)}),i.add(this.params,"autoCamera").name("Auto camera"),i.open()}getStats(){const e=super.getStats();return{memory:e.memory+this.getTotalFishCount()*24/(1024*1024),drawCalls:e.drawCalls}}onDestroy(){var e,i,s,n;if(window.removeEventListener("keydown",this.onKeyDown),(e=this.controls)==null||e.dispose(),this.controls=null,this.simulation&&this.scene.remove(this.simulation.mesh),(i=this.simulation)==null||i.dispose(),this.simulation=null,this.disposeSupportingFishLayers(),this.particles=null,this.lightBeams=[],(s=this.fishSourceGeometry)==null||s.dispose(),this.fishSourceGeometry=null,this.floor&&(this.scene.remove(this.floor),this.floor.geometry.dispose(),this.floor.material.dispose(),this.floor=null),this.sandTextures.forEach(a=>a.dispose()),this.sandTextures=[],this.vegetation){this.scene.remove(this.vegetation),this.vegetation.geometry.dispose();const a=this.vegetation.material;Array.isArray(a)?a.forEach(r=>r.dispose()):a.dispose(),this.vegetation=null}if(this.waterCeiling){this.scene.remove(this.waterCeiling),this.waterCeiling.geometry.dispose();const a=this.waterCeiling.material;Array.isArray(a)?a.forEach(r=>r.dispose()):a.dispose(),this.waterCeiling=null}this.causticFrames.forEach(a=>a.dispose()),this.causticFrames=[],(n=this.hud)==null||n.remove(),this.hud=null}update(e,i){var s,n,a;if(!(!this.renderer||!this.simulation)){if(this.simulation.update(this.renderer,e,i),(s=this.distantSimulation)==null||s.update(this.renderer,e,i),(n=this.nearSimulation)==null||n.update(this.renderer,e,i),this.params.autoCamera&&this.controls){const r=e*.035,o=23;this.camera.position.x+=(Math.sin(r)*o-this.camera.position.x)*i*.08,this.camera.position.z+=(Math.cos(r)*o-this.camera.position.z)*i*.08}(a=this.controls)==null||a.update(),this.updateLightBeams(),this.updateCaustics(e)}}onAfterRender(e,i){this.updateHud(i)}createEnvironment(){if(!this.scene)return;const e=new ci(8903935,200731,2.7);this.scene.add(e);const i=new $e(11135743,4.4);i.position.set(-8,18,7),this.scene.add(i);const s=new hi(2793410,18,32,2);s.position.set(14,0,4),this.scene.add(s);const n=new $e(5998756,1.15);n.position.set(4,2,18),this.scene.add(n);const a=new qe({color:7440253,roughness:.96,metalness:0}),r=new ge(new ie(180,180,160,160),a);r.rotation.x=-Math.PI/2,r.position.y=-5.2,r.receiveShadow=!0,this.floor=r,this.scene.add(r);const o=new Je({color:2378571,roughness:.88,metalness:.05}),l=new mi(1,2),f=0,h=new ve(l,o,f+ae.length),g=new Ye,c=new je,x=new N,v=new N;ae.forEach((b,M)=>{v.set(b.x,-4.75,b.z),c.setFromEuler(new be(M*.37,M*.81,M*.19)),x.set(b.w*.52,b.w*.24,b.w*.46),g.compose(v,c,x),h.setMatrixAt(M,g)});for(let b=0;b<f;b+=1){const M=b%2===0?1:-1;v.set(M*(9+Math.random()*11),-4.5+Math.random()*1.1,(Math.random()-.5)*34),c.setFromEuler(new be(Math.random(),Math.random()*Math.PI,Math.random()*.3)),x.set(1.2+Math.random()*2.8,.8+Math.random()*2.3,1.1+Math.random()*2.5),g.compose(v,c,x),h.setMatrixAt(b+ae.length,g)}this.scene.add(h),this.createVegetation(),this.createWaterCeiling(),this.particles=this.createParticles(this.params.particleCount),this.scene.add(this.particles);const E=[6414335,7913471,10390783,16765834,5628881,12160255,7655423];for(let b=0;b<7;b+=1){const M=2.8+Math.random()*2.4,y=Vi(E[b],b===3?.055:.072,b*1.73),I=new ge(new ie(M,22),y);I.position.set(-12+b*4.2,5.5,-5+Math.random()*10),I.userData.tilt=(Math.random()-.5)*.12,I.renderOrder=4,this.lightBeams.push(I),this.scene.add(I)}}createParticles(e){const i=new nt,s=new Float32Array(e*3);for(let a=0;a<e;a+=1){const r=a*3;s[r]=(Math.random()-.5)*45,s[r+1]=(Math.random()-.5)*18,s[r+2]=(Math.random()-.5)*45}i.setAttribute("position",new ye(s,3));const n=new Xt({color:10938083,size:.035,transparent:!0,opacity:.42,depthWrite:!1});return new ui(i,n)}createVegetation(){const e=[];for(let h=0;h<3;h+=1){const g=new ie(.34,2.45,2,7);g.translate(0,1.225,0);const c=g.getAttribute("position");for(let x=0;x<c.count;x+=1){const v=c.getY(x),E=st.clamp(v/2.45,0,1);c.setX(x,c.getX(x)*(1-E*.82)+Math.sin(v*1.55+h*1.7)*E*.2)}c.needsUpdate=!0,g.rotateY(h/3*Math.PI),e.push(g)}const i=pi(e,!1);if(e.forEach(h=>h.dispose()),!i)return;i.computeVertexNormals();const s=new qe({color:4684632,roughness:.82,metalness:0,side:re,transparent:!0,opacity:.82,vertexColors:!0}),n=58,a=new ve(i,s,n),r=new Ye,o=new je,l=new N,f=new N;for(let h=0;h<n;h+=1){const g=h%2===0?-1:1,c=15+Math.random()*30;f.set(g*c,-5.05,(Math.random()-.5)*70),o.setFromEuler(new be(0,Math.random()*Math.PI,(Math.random()-.5)*.18));const x=.55+Math.random()*1.15;l.set(.65+Math.random()*.8,x,.65+Math.random()*.8),r.compose(f,o,l),a.setMatrixAt(h,r),a.setColorAt(h,new Oe().setHSL(.31+Math.random()*.09,.28,.18+Math.random()*.16))}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.name="Instanced Edge Sea Grass",this.vegetation=a,this.scene.add(a)}createWaterCeiling(){const e=new Xe({transparent:!0,depthWrite:!1,side:re,blending:at});e.colorNode=D(()=>{const s=et(),n=m(s.x.mul(34).add(we.mul(.31))).add(m(s.y.mul(29).sub(we.mul(.27)))).mul(.5).add(.5),a=U(m(s.x.mul(Math.PI)).mul(m(s.y.mul(Math.PI))),0,1).pow(.55);return Ce(z(9365490).mul(n.mul(.34).add(.42)),a.mul(.48))})();const i=new ge(new ie(110,110),e);i.rotation.x=-Math.PI/2,i.position.y=9.8,i.renderOrder=1,i.name="Underwater Surface Glow",this.waterCeiling=i,this.scene.add(i)}async loadFishGeometry(){const e="/webgl-projects/sardine-storm/assets/fish/Animated Fish Pack by @Quaternius/OBJ/Fish1.obj";try{const i=await new gi().loadAsync(e),s=[];i.traverse(f=>{f.isMesh&&s.push(f)});const n=s[0];if(!n)throw new Error("Fish1.obj 中没有可渲染网格");n.updateWorldMatrix(!0,!1);const a=n.geometry.clone();a.applyMatrix4(n.matrixWorld),a.rotateY(Math.PI/2),a.computeBoundingBox();const r=a.boundingBox;if(!r)throw new Error("无法计算鱼模型包围盒");const o=r.getCenter(new N),l=r.getSize(new N);return a.translate(-o.x,-o.y,-o.z),a.scale(1.35/Math.max(l.x,.001),1.35/Math.max(l.x,.001),1.35/Math.max(l.x,.001)),a.clearGroups(),a.getAttribute("normal")||a.computeVertexNormals(),a.computeBoundingSphere(),a}catch(i){return console.warn("[SardineStorm] 低模鱼加载失败，使用程序化占位鱼。",i),null}}async loadSandTerrain(){if(!this.floor)return;const e="/webgl-projects/sardine-storm/assets/environment/coast_sand_03_1k.blend/textures/",i=new Qe,s=new fi;try{const[n,a,r,o]=await Promise.all([i.loadAsync(`${e}coast_sand_03_diff_1k.jpg`),i.loadAsync(`${e}coast_sand_03_disp_1k.png`),s.loadAsync(`${e}coast_sand_03_nor_gl_1k.exr`),s.loadAsync(`${e}coast_sand_03_rough_1k.exr`)]);this.sandTextures=[n,a,r,o],this.sandTextures.forEach(f=>{f.wrapS=se,f.wrapT=se,f.repeat.set(7,7),f.needsUpdate=!0}),n.colorSpace=it,a.colorSpace=ne,r.colorSpace=ne,o.colorSpace=ne;const l=this.floor.material;l.map=n,l.displacementMap=a,l.displacementScale=.34,l.displacementBias=-.14,l.normalMap=r,l.normalScale.set(.72,.72),l.roughnessMap=o,l.needsUpdate=!0}catch(n){this.sandTextures.forEach(a=>a.dispose()),this.sandTextures=[],console.warn("[SardineStorm] 沙地 PBR 贴图加载失败，使用基础海床材质。",n)}}async loadCausticSequence(){if(!this.floor)return;const e=new Qe;try{this.causticFrames=await Promise.all(Array.from({length:32},async(s,n)=>{const a=await e.loadAsync(`/webgl-projects/sardine-storm/assets/caustics/caust${String(n).padStart(2,"0")}.png`);return a.wrapS=se,a.wrapT=se,a.repeat.set(7,7),a.colorSpace=ne,a.needsUpdate=!0,a}));const i=this.floor.material;i.emissive.set(7524321),i.emissiveIntensity=.42,i.emissiveMap=this.causticFrames[0],i.needsUpdate=!0}catch(i){this.causticFrames.forEach(s=>s.dispose()),this.causticFrames=[],console.warn("[SardineStorm] 焦散序列加载失败，保留程序化焦散。",i)}}updateCaustics(e){if(!this.floor||this.causticFrames.length===0)return;const i=Math.floor(e*12)%this.causticFrames.length;i!==this.causticFrame&&(this.causticFrame=i,this.floor.material.emissiveMap=this.causticFrames[i])}createSimulation(e){var i;return new xe({count:e,radius:15,height:13,geometry:(i=this.fishSourceGeometry)==null?void 0:i.clone()})}createSupportingFishLayers(){if(this.disposeSupportingFishLayers(),!this.fishSourceGeometry)return;const e=Math.max(1200,Math.floor(this.params.fishCount*.22));this.distantSimulation=new xe({count:e,radius:24,height:14,center:new N(0,3.2,-18),visualScale:.38,brightness:.52,geometry:this.fishSourceGeometry.clone()}),this.distantSimulation.setFlowShape("reefCloud"),this.distantSimulation.setStormStrength(.54),this.distantSimulation.mesh.name="Distant Sardine Layer",this.scene.add(this.distantSimulation.mesh);const i=Math.max(18,Math.floor(this.params.fishCount/500));this.nearSimulation=new xe({count:i,radius:11,height:7,center:new N(-2.5,-.4,5.5),visualScale:1.72,brightness:1.08,geometry:this.fishSourceGeometry.clone()}),this.nearSimulation.setFlowShape("reefCloud"),this.nearSimulation.setStormStrength(.42),this.nearSimulation.mesh.name="Near Hero Fish Layer",this.scene.add(this.nearSimulation.mesh)}disposeSupportingFishLayers(){this.distantSimulation&&(this.scene.remove(this.distantSimulation.mesh),this.distantSimulation.dispose(),this.distantSimulation=null),this.nearSimulation&&(this.scene.remove(this.nearSimulation.mesh),this.nearSimulation.dispose(),this.nearSimulation=null)}getTotalFishCount(){var e,i,s;return(((e=this.simulation)==null?void 0:e.count)??0)+(((i=this.distantSimulation)==null?void 0:i.count)??0)+(((s=this.nearSimulation)==null?void 0:s.count)??0)}updateLightBeams(){for(const e of this.lightBeams)e.lookAt(this.camera.position.x,e.position.y,this.camera.position.z),e.rotateZ(Number(e.userData.tilt)||0)}createHud(){this.container&&(this.hud=document.createElement("div"),this.hud.style.cssText=["position:absolute","left:18px","top:18px","z-index:4","padding:12px 14px","border:1px solid rgba(146,224,255,.22)","border-radius:10px","background:rgba(1,18,30,.68)","backdrop-filter:blur(8px)","color:#d9f6ff","font:12px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace","pointer-events:none"].join(";"),this.container.appendChild(this.hud))}updateHud(e){if(!this.hud||!this.renderer)return;const i=e>0?Math.round(1/e):0;this.hud.innerHTML=['<strong style="font-size:14px">WebGPU Sardine Storm</strong>',`Fish: ${this.getTotalFishCount().toLocaleString()} (${this.params.fishCount.toLocaleString()} main)`,`Shape: ${this.params.flowShape}`,`FPS: ${i}`,`Draw calls: ${this.renderer.info.render.drawCalls}`,"1 Reef cloud · 2 Tornado · 3 Bait ball · 4 Double vortex","5 Ring · 6 Helix · 7 Figure 8 · 8 Sphere","Drag / wheel to orbit and zoom"].join("<br>")}applyQualityProfile(e,i){var n;const s=Ke[e];if(this.params.quality=e,this.params.fishCount=s.fishCount,this.params.particleCount=s.particleCount,(n=this.renderer)==null||n.setPixelRatio(Math.min(window.devicePixelRatio,s.pixelRatio)),this.container&&this.resize(this.container.clientWidth,this.container.clientHeight),!(!i||!this.renderer)){if(this.particles){this.scene.remove(this.particles),this.particles.geometry.dispose();const a=this.particles.material;Array.isArray(a)?a.forEach(r=>r.dispose()):a.dispose(),this.particles=this.createParticles(s.particleCount),this.scene.add(this.particles)}this.simulation&&(this.scene.remove(this.simulation.mesh),this.simulation.dispose()),this.simulation=this.createSimulation(s.fishCount),this.simulation.setStormStrength(this.params.stormStrength),this.simulation.setFlowShape(this.params.flowShape),this.scene.add(this.simulation.mesh),this.createSupportingFishLayers()}}}export{ji as SardineStormWork};
