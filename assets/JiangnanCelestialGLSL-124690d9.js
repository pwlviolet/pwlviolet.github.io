import{Y as I,a0 as i,ad as w,b1 as X,am as Y,ai as S,ap as D,a4 as J,bg as K,an as b,ao as z,aG as O}from"./index-d3532452.js";class $ extends I{constructor(P,e={}){super(P),this.isWater=!0;const s=this,N=e.textureWidth!==void 0?e.textureWidth:512,W=e.textureHeight!==void 0?e.textureHeight:512,L=e.clipBias!==void 0?e.clipBias:0,F=e.alpha!==void 0?e.alpha:1,R=e.time!==void 0?e.time:0,T=e.waterNormals!==void 0?e.waterNormals:null,U=e.sunDirection!==void 0?e.sunDirection:new i(.70707,.70707,0),j=new w(e.sunColor!==void 0?e.sunColor:16777215),k=new w(e.waterColor!==void 0?e.waterColor:8355711),C=e.eye!==void 0?e.eye:new i(0,0,0),V=e.distortionScale!==void 0?e.distortionScale:20,A=e.side!==void 0?e.side:X,B=e.fog!==void 0?e.fog:!1,c=new Y,l=new i,u=new i,y=new i,d=new S,x=new i(0,0,-1),n=new D,f=new i,p=new i,v=new D,g=new S,o=new J,M=new K(N,W),h={name:"MirrorShader",uniforms:b.merge([z.fog,z.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new S},sunColor:{value:new w(8355711)},sunDirection:{value:new i(.70707,.70707,0)},eye:{value:new i},waterColor:{value:new w(5592405)}}]),vertexShader:`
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
				}`},t=new O({name:h.name,uniforms:b.clone(h.uniforms),vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,lights:!0,side:A,fog:B});t.uniforms.mirrorSampler.value=M.texture,t.uniforms.textureMatrix.value=g,t.uniforms.alpha.value=F,t.uniforms.time.value=R,t.uniforms.normalSampler.value=T,t.uniforms.sunColor.value=j,t.uniforms.waterColor.value=k,t.uniforms.sunDirection.value=U,t.uniforms.distortionScale.value=V,t.uniforms.eye.value=C,s.material=t,s.onBeforeRender=function(r,E,m){if(u.setFromMatrixPosition(s.matrixWorld),y.setFromMatrixPosition(m.matrixWorld),d.extractRotation(s.matrixWorld),l.set(0,0,1),l.applyMatrix4(d),f.subVectors(u,y),f.dot(l)>0)return;f.reflect(l).negate(),f.add(u),d.extractRotation(m.matrixWorld),x.set(0,0,-1),x.applyMatrix4(d),x.add(y),p.subVectors(u,x),p.reflect(l).negate(),p.add(u),o.position.copy(f),o.up.set(0,1,0),o.up.applyMatrix4(d),o.up.reflect(l),o.lookAt(p),o.far=m.far,o.updateMatrixWorld(),o.projectionMatrix.copy(m.projectionMatrix),g.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),g.multiply(o.projectionMatrix),g.multiply(o.matrixWorldInverse),c.setFromNormalAndCoplanarPoint(l,u),c.applyMatrix4(o.matrixWorldInverse),n.set(c.normal.x,c.normal.y,c.normal.z,c.constant);const a=o.projectionMatrix;v.x=(Math.sign(n.x)+a.elements[8])/a.elements[0],v.y=(Math.sign(n.y)+a.elements[9])/a.elements[5],v.z=-1,v.w=(1+a.elements[10])/a.elements[14],n.multiplyScalar(2/n.dot(v)),a.elements[2]=n.x,a.elements[6]=n.y,a.elements[10]=n.z+1-L,a.elements[14]=n.w,C.setFromMatrixPosition(m.matrixWorld);const G=r.getRenderTarget(),H=r.xr.enabled,q=r.shadowMap.autoUpdate;s.visible=!1,r.xr.enabled=!1,r.shadowMap.autoUpdate=!1,r.setRenderTarget(M),r.state.buffers.depth.setMask(!0),r.autoClear===!1&&r.clear(),r.render(E,o),s.visible=!0,r.xr.enabled=H,r.shadowMap.autoUpdate=q,r.setRenderTarget(G);const _=m.viewport;_!==void 0&&r.state.viewport(_)}}}const ee=`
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

vec3 moonSurfaceNormal(vec2 uv) {
    vec2 local = uv * 2.0 - 1.0;
    return normalize(vec3(local, sqrt(max(0.0, 1.0 - dot(local, local)))));
}

vec2 moonSurfaceUv(vec3 surfaceNormal) {
    return vec2(
        atan(surfaceNormal.x, surfaceNormal.z) / 6.28318530718 + 0.5,
        asin(clamp(surfaceNormal.y, -1.0, 1.0)) / 3.14159265359 + 0.5
    );
}
`;export{$ as W,ee as j};
