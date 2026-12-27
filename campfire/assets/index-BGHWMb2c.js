import{E as A,Y as is,z as ti,ai as ri,at as j,ay as fe,V as R,az as Ce,aA as ke,as as pe,aB as Gi,C as T,g as v,aC as Ct,R as Me,f as ye,aD as ss,aE as at,aF as nt,aG as li,aH as hi,aI as os,aJ as as,aK as ns,aL as rs,p as ci,aM as ls,aN as hs,aq as xe,x as Oe,aO as cs,a7 as us,aP as ds,aQ as ms,aR as ps,aS as fs,aT as Ui,aU as gs,aV as vs,aW as bs,Q as ae,am as ii,i as ws,S as ys,aX as xs,r as St,o as de,aY as Ms,aZ as Ve,a_ as Le,a$ as ui,b0 as Ss,b1 as si,X as V,W as Ni,U as H,b2 as Ts,b3 as Ie,b4 as oi,b5 as Ps,D as _s,P as yt,b6 as Cs,b7 as Hi,b8 as Be,v as E,b9 as qi,ba as oe,ax as ks,I as Se,O as qt,B as xt,w as ot,bb as Mt,a8 as Rs,bc as ei,ac as As,ar as _e,bd as ji,aa as Tt,K as Ds,be as di,bf as Es,bg as mi,bh as pi,bi as zs,bj as Fs,bk as fi}from"./three-CtDMZgKl.js";import{G as Pt,c as De,u as Bs}from"./particles-CwKU8V5M.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Re={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ae{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ls=new is(-1,1,1,-1,0,1);class Is extends ti{constructor(){super(),this.setAttribute("position",new ri([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ri([0,2,0,0,2,0],2))}}const Vs=new Is;class kt{constructor(e){this._mesh=new A(Vs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ls)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Os extends Ae{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof j?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new j({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new kt(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gi extends Ae{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,n;this.inverse?(a=0,n=1):(a=1,n=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(n),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Ws extends Ae{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Gs{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new R);this._width=i.width,this._height=i.height,t=new Ce(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ke}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Os(Re),this.copyPass.material.blending=pe,this.clock=new Gi}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}gi!==void 0&&(a instanceof gi?i=!0:a instanceof Ws&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Us extends Ae{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new T}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const rt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new R},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ye},cameraProjectionMatrixInverse:{value:new ye},cameraWorldMatrix:{value:new ye},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new v(-1,-1,-1)},sceneBoxMax:{value:new v(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},lt={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},jt={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ns(f=5){const e=Math.floor(f)%2===0?Math.floor(f)+1:Math.floor(f),t=Hs(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){const n=t[a],l=2*Math.PI*n/i,h=new v(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(h.x*.5+.5)*255,s[a*4+1]=(h.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const o=new Ct(s,e,e);return o.wrapS=Me,o.wrapT=Me,o.needsUpdate=!0,o}function Hs(f){const e=Math.floor(f)%2===0?Math.floor(f)+1:Math.floor(f),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),o=e-1;for(let a=1;a<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),i[s*e+o]!==0){o-=2,s++;continue}else i[s*e+o]=a++;o++,s--}return i}const ht={defines:{SAMPLES:16,SAMPLE_VECTORS:Zi(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new R},cameraProjectionMatrixInverse:{value:new ye},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Zi(f,e,t){const i=qs(f,e,t);let s="vec3[SAMPLES](";for(let o=0;o<f;o++){const a=i[o];s+=`vec3(${a.x}, ${a.y}, ${a.z})${o<f-1?",":")"}`}return s}function qs(f,e,t){const i=[];for(let s=0;s<f;s++){const o=2*Math.PI*e*s/f,a=Math.pow(s/(f-1),t);i.push(new v(Math.cos(o),Math.sin(o),a))}return i}class js{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,o;const a=.5*(Math.sqrt(3)-1),n=(e+t)*a,l=Math.floor(e+n),h=Math.floor(t+n),r=(3-Math.sqrt(3))/6,u=(l+h)*r,c=l-u,d=h-u,p=e-c,m=t-d;let g,w;p>m?(g=1,w=0):(g=0,w=1);const b=p-g+r,y=m-w+r,x=p-1+2*r,S=m-1+2*r,P=l&255,_=h&255,D=this.perm[P+this.perm[_]]%12,C=this.perm[P+g+this.perm[_+w]]%12,k=this.perm[P+1+this.perm[_+1]]%12;let I=.5-p*p-m*m;I<0?i=0:(I*=I,i=I*I*this._dot(this.grad3[D],p,m));let F=.5-b*b-y*y;F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[C],b,y));let O=.5-x*x-S*S;return O<0?o=0:(O*=O,o=O*O*this._dot(this.grad3[k],x,S)),70*(i+s+o)}noise3d(e,t,i){let s,o,a,n;const h=(e+t+i)*.3333333333333333,r=Math.floor(e+h),u=Math.floor(t+h),c=Math.floor(i+h),d=1/6,p=(r+u+c)*d,m=r-p,g=u-p,w=c-p,b=e-m,y=t-g,x=i-w;let S,P,_,D,C,k;b>=y?y>=x?(S=1,P=0,_=0,D=1,C=1,k=0):b>=x?(S=1,P=0,_=0,D=1,C=0,k=1):(S=0,P=0,_=1,D=1,C=0,k=1):y<x?(S=0,P=0,_=1,D=0,C=1,k=1):b<x?(S=0,P=1,_=0,D=0,C=1,k=1):(S=0,P=1,_=0,D=1,C=1,k=0);const I=b-S+d,F=y-P+d,O=x-_+d,M=b-D+2*d,G=y-C+2*d,B=x-k+2*d,q=b-1+3*d,X=y-1+3*d,z=x-1+3*d,Q=r&255,te=u&255,ne=c&255,K=this.perm[Q+this.perm[te+this.perm[ne]]]%12,re=this.perm[Q+S+this.perm[te+P+this.perm[ne+_]]]%12,ge=this.perm[Q+D+this.perm[te+C+this.perm[ne+k]]]%12,le=this.perm[Q+1+this.perm[te+1+this.perm[ne+1]]]%12;let U=.6-b*b-y*y-x*x;U<0?s=0:(U*=U,s=U*U*this._dot3(this.grad3[K],b,y,x));let ve=.6-I*I-F*F-O*O;ve<0?o=0:(ve*=ve,o=ve*ve*this._dot3(this.grad3[re],I,F,O));let be=.6-M*M-G*G-B*B;be<0?a=0:(be*=be,a=be*be*this._dot3(this.grad3[ge],M,G,B));let we=.6-q*q-X*X-z*z;return we<0?n=0:(we*=we,n=we*we*this._dot3(this.grad3[le],q,X,z)),32*(s+o+a+n)}noise4d(e,t,i,s){const o=this.grad4,a=this.simplex,n=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let r,u,c,d,p;const m=(e+t+i+s)*l,g=Math.floor(e+m),w=Math.floor(t+m),b=Math.floor(i+m),y=Math.floor(s+m),x=(g+w+b+y)*h,S=g-x,P=w-x,_=b-x,D=y-x,C=e-S,k=t-P,I=i-_,F=s-D,O=C>k?32:0,M=C>I?16:0,G=k>I?8:0,B=C>F?4:0,q=k>F?2:0,X=I>F?1:0,z=O+M+G+B+q+X,Q=a[z][0]>=3?1:0,te=a[z][1]>=3?1:0,ne=a[z][2]>=3?1:0,K=a[z][3]>=3?1:0,re=a[z][0]>=2?1:0,ge=a[z][1]>=2?1:0,le=a[z][2]>=2?1:0,U=a[z][3]>=2?1:0,ve=a[z][0]>=1?1:0,be=a[z][1]>=1?1:0,we=a[z][2]>=1?1:0,ni=a[z][3]>=1?1:0,Rt=C-Q+h,At=k-te+h,Dt=I-ne+h,Et=F-K+h,zt=C-re+2*h,Ft=k-ge+2*h,Bt=I-le+2*h,Lt=F-U+2*h,It=C-ve+3*h,Vt=k-be+3*h,Ot=I-we+3*h,Wt=F-ni+3*h,Gt=C-1+4*h,Ut=k-1+4*h,Nt=I-1+4*h,Ht=F-1+4*h,Ge=g&255,Ue=w&255,Ne=b&255,He=y&255,Qi=n[Ge+n[Ue+n[Ne+n[He]]]]%32,$i=n[Ge+Q+n[Ue+te+n[Ne+ne+n[He+K]]]]%32,Ji=n[Ge+re+n[Ue+ge+n[Ne+le+n[He+U]]]]%32,es=n[Ge+ve+n[Ue+be+n[Ne+we+n[He+ni]]]]%32,ts=n[Ge+1+n[Ue+1+n[Ne+1+n[He+1]]]]%32;let qe=.6-C*C-k*k-I*I-F*F;qe<0?r=0:(qe*=qe,r=qe*qe*this._dot4(o[Qi],C,k,I,F));let je=.6-Rt*Rt-At*At-Dt*Dt-Et*Et;je<0?u=0:(je*=je,u=je*je*this._dot4(o[$i],Rt,At,Dt,Et));let Ze=.6-zt*zt-Ft*Ft-Bt*Bt-Lt*Lt;Ze<0?c=0:(Ze*=Ze,c=Ze*Ze*this._dot4(o[Ji],zt,Ft,Bt,Lt));let Xe=.6-It*It-Vt*Vt-Ot*Ot-Wt*Wt;Xe<0?d=0:(Xe*=Xe,d=Xe*Xe*this._dot4(o[es],It,Vt,Ot,Wt));let Ye=.6-Gt*Gt-Ut*Ut-Nt*Nt-Ht*Ht;return Ye<0?p=0:(Ye*=Ye,p=Ye*Ye*this._dot4(o[ts],Gt,Ut,Nt,Ht)),27*(r+u+c+d+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,o){return e[0]*t+e[1]*i+e[2]*s+e[3]*o}}class se extends Ae{constructor(e,t,i=512,s=512,o,a,n){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ns(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ce(this.width,this.height,{type:ke}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new j({defines:Object.assign({},rt.defines),uniforms:fe.clone(rt.uniforms),vertexShader:rt.vertexShader,fragmentShader:rt.fragmentShader,blending:pe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ss,this.normalMaterial.blending=pe,this.pdMaterial=new j({defines:Object.assign({},ht.defines),uniforms:fe.clone(ht.uniforms),vertexShader:ht.vertexShader,fragmentShader:ht.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new j({defines:Object.assign({},lt.defines),uniforms:fe.clone(lt.uniforms),vertexShader:lt.vertexShader,fragmentShader:lt.fragmentShader,blending:pe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new j({uniforms:fe.clone(Re.uniforms),vertexShader:Re.vertexShader,fragmentShader:Re.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:hi,blendDst:nt,blendEquation:at,blendSrcAlpha:li,blendDstAlpha:nt,blendEquationAlpha:at}),this.blendMaterial=new j({uniforms:fe.clone(jt.uniforms),vertexShader:jt.vertexShader,fragmentShader:jt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:os,blendSrc:hi,blendDst:nt,blendEquation:at,blendSrcAlpha:li,blendDstAlpha:nt,blendEquationAlpha:at}),this._fsQuad=new kt(null),this._originalClearColor=new T,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),n!==void 0&&this.updatePdMaterial(n)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new as,this.depthTexture.format=ns,this.depthTexture.type=rs,this.normalRenderTarget=new Ce(this.width,this.height,{minFilter:ci,magFilter:ci,type:ke,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Zi(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case se.OUTPUT.Off:break;case se.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case se.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case se.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case se.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case se.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case se.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,o){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,o){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new js,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let n=0;n<e;n++){const l=a,h=n;s[(a*e+n)*4]=(t.noise(l,h)*.5+.5)*255,s[(a*e+n)*4+1]=(t.noise(l+e,h)*.5+.5)*255,s[(a*e+n)*4+2]=(t.noise(l,h+e)*.5+.5)*255,s[(a*e+n)*4+3]=(t.noise(l+e,h+e)*.5+.5)*255}const o=new Ct(s,e,e,ls,hs);return o.wrapS=Me,o.wrapT=Me,o.needsUpdate=!0,o}}se.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Zs={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new T(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class We extends Ae{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new R(e.x,e.y):new R(256,256),this.clearColor=new T(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ce(o,a,{type:ke}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this.nMips;r++){const u=new Ce(o,a,{type:ke});u.texture.name="UnrealBloomPass.h"+r,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const c=new Ce(o,a,{type:ke});c.texture.name="UnrealBloomPass.v"+r,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),o=Math.round(o/2),a=Math.round(a/2)}const n=Zs;this.highPassUniforms=fe.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new j({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let r=0;r<this.nMips;r++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[r])),this.separableBlurMaterials[r].uniforms.invSize.value=new R(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fe.clone(Re.uniforms),this.blendMaterial=new j({uniforms:this.copyUniforms,vertexShader:Re.vertexShader,fragmentShader:Re.fragmentShader,premultipliedAlpha:!0,blending:xe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new T,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new kt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new R(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=We.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=We.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);return new j({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new j({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}We.BlurDirectionX=new R(1,0);We.BlurDirectionY=new R(0,1);const ct={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Xs extends Ae{constructor(){super(),this.isOutputPass=!0,this.uniforms=fe.clone(ct.uniforms),this.material=new cs({name:ct.name,uniforms:this.uniforms,vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader}),this._fsQuad=new kt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},us.getTransfer(this._outputColorSpace)===ds&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ms?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ps?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fs?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ui?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bs&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ys{listeners=new Map;on(e,t){let i=this.listeners.get(e);return i||(i=new Set,this.listeners.set(e,i)),i.add(t),()=>{i?.delete(t)}}emit(e,t){const i=this.listeners.get(e);if(i)for(const s of i)s(t)}clear(){this.listeners.clear()}}const Ks={high:{tier:"high",maxPixelRatio:2,shadowMapSize:1024,fireSliceSpacing:.045,secondaryFireVolumes:2,particleMultiplier:1,enableBloom:!0,bloomStrength:.42,enableGTAO:!0,planarReflectionSize:[512,256],waterSegments:96,rockDetail:3,leafCount:160},medium:{tier:"medium",maxPixelRatio:1.5,shadowMapSize:512,fireSliceSpacing:.06,secondaryFireVolumes:2,particleMultiplier:.75,enableBloom:!0,bloomStrength:.36,enableGTAO:!1,planarReflectionSize:[384,192],waterSegments:64,rockDetail:2,leafCount:110},mobile:{tier:"mobile",maxPixelRatio:1.35,shadowMapSize:512,fireSliceSpacing:.075,secondaryFireVolumes:1,particleMultiplier:.55,enableBloom:!0,bloomStrength:.32,enableGTAO:!1,planarReflectionSize:[256,128],waterSegments:48,rockDetail:2,leafCount:75}};function Qs(){if(typeof window>"u")return{isMobile:!1,isPortrait:!1,tier:"high"};const f=navigator.userAgent||"",e=window.matchMedia?.("(pointer: coarse)")?.matches??!1,t=Math.min(window.innerWidth,window.innerHeight)<768,i=/Android|iPhone|iPad|iPod|Mobile/i.test(f)||e&&t,s=window.innerHeight>window.innerWidth,o=navigator.hardwareConcurrency||4,a=navigator.deviceMemory??8;let n="high";return(i||a<=4||o<=4)&&(n=i?"mobile":"medium"),{isMobile:i,isPortrait:s,tier:n}}function $s(f){return Ks[f]}function Js(f){const e=Qs(),t={masterMuted:!1,masterVolume:.85,fire:{enabled:!0,volume:.9},river:{enabled:!0,volume:.58},wind:{enabled:!0,volume:.45},nature:{enabled:!0,volume:.42}};return{metrics:{phase:"burning",intensity:.86,emberHeat:.78,keroseneFuel:0,paperFlare:0,blowBoost:0,steamLevel:0,smokeLevel:.25,ashLevel:.22,fireCenterX:0,fireCenterZ:0,fireSpreadX:.35,fireSpreadZ:.35,pilePeakY:.25,sideHotspots:[],freshFuelSurge:0,activeWoodCount:6,sideRockWoodCount:0,fuelRemaining:1},wind:{dirX:.35,dirZ:-.2,strength:.28,pan:.1},burnSpeed:1,mode:"idle",cameraOrbitEnabled:!1,qualityTier:e.tier,isPortrait:e.isPortrait,isMobile:e.isMobile,isBlowing:!1,sound:t,audioUnlocked:!1,activeRelightStep:null,...f}}function ee(f){const e=typeof import.meta<"u"&&"/campfire/"||"/";return`${e.endsWith("/")?e:`${e}/`}${f.replace(/^\/+/,"")}`}const Y={sticks:{id:"sticks",name:"Dry Twigs",subtitle:"Fast ignition • High crackle",thumbnail:ee("thumbnails/sticks.webp"),baseBurnSeconds:240,heatOutput:.65,ignitionRate:.96,crackleFactor:1.5,sparkFactor:1.25,mass:.35,radius:.024,length:.44,barkColor:"#5c4430",barkAccent:"#7b5f43",innerColor:"#c9a679",barkRoughness:.92,isCluster:!0},birch:{id:"birch",name:"Split Birch",subtitle:"Bright flame • Papery bark",thumbnail:ee("thumbnails/birch.webp"),baseBurnSeconds:510,heatOutput:1.15,ignitionRate:.78,crackleFactor:1.2,sparkFactor:1.1,mass:1.45,radius:.056,length:.56,barkColor:"#c4bfb6",barkAccent:"#3d3733",innerColor:"#d9bc92",barkRoughness:.82},oak:{id:"oak",name:"Seasoned Oak",subtitle:"10 min burn • Deep embers",thumbnail:ee("thumbnails/oak.webp"),baseBurnSeconds:600,heatOutput:1.32,ignitionRate:.52,crackleFactor:.85,sparkFactor:.75,mass:2.6,radius:.072,length:.62,barkColor:"#4e3b2b",barkAccent:"#32251b",innerColor:"#b5885b",barkRoughness:.94},pine:{id:"pine",name:"Resinous Pine",subtitle:"Sap pops • High sparks",thumbnail:ee("thumbnails/pine.webp"),baseBurnSeconds:480,heatOutput:1.24,ignitionRate:.84,crackleFactor:1.8,sparkFactor:1.9,mass:1.7,radius:.062,length:.58,barkColor:"#69462f",barkAccent:"#42291a",innerColor:"#d6ae76",barkRoughness:.88},driftwood:{id:"driftwood",name:"River Driftwood",subtitle:"Slow burn • Rich coals",thumbnail:ee("thumbnails/driftwood.webp"),baseBurnSeconds:660,heatOutput:.98,ignitionRate:.45,crackleFactor:.95,sparkFactor:.9,mass:1.95,radius:.064,length:.64,barkColor:"#7b756c",barkAccent:"#524e47",innerColor:"#9e9282",barkRoughness:.96}},eo=[Y.sticks,Y.birch,Y.oak,Y.pine,Y.driftwood],to=[.5,1,2,5,10,30],io=[{x:-.52,y:.06,z:.18,rx:.33,ry:.2,rz:.27},{x:-.88,y:.1,z:-.08,rx:.37,ry:.23,rz:.32},{x:.58,y:.08,z:.14,rx:.35,ry:.22,rz:.3},{x:.54,y:.14,z:-.34,rx:.31,ry:.24,rz:.27},{x:.04,y:.02,z:-.56,rx:.27,ry:.14,rz:.21},{x:-.46,y:.09,z:-.44,rx:.29,ry:.2,rz:.25},{x:-.38,y:.22,z:-.4,rx:.36,ry:.11,rz:.14}],so=-9.81,Zt=3,oo=6,ao=.965,no=.88,ro=.82,lo=.72,ho=.018,co=.08,uo=.0045,vi=.16,ie=new v,Te=new v,bi=new v,wi=new v,yi=new v,xi=new v,ut=new v,Xt=new v,W=new v,$=new v,he=new v,Mi=new v,Si=new v,dt=new v,ce=new v,Ti=new v,Z=new ae,Pi=new ae,Ke=new ae,mt=new ii;function mo(f,e,t,i,s,o){const a=e.x-f.x,n=e.y-f.y,l=e.z-f.z,h=i.x-t.x,r=i.y-t.y,u=i.z-t.z,c=f.x-t.x,d=f.y-t.y,p=f.z-t.z,m=a*a+n*n+l*l,g=h*h+r*r+u*u,w=h*c+r*d+u*p;let b=0,y=0;if(m<=1e-8&&g<=1e-8)return s.copy(f),o.copy(t),s.distanceTo(o);if(m<=1e-8)y=Math.max(0,Math.min(1,w/g));else{const x=a*c+n*d+l*p;if(g<=1e-8)b=Math.max(0,Math.min(1,-x/m));else{const S=a*h+n*r+l*u,P=m*g-S*S;b=P!==0?Math.max(0,Math.min(1,(S*w-x*g)/P)):0,y=(S*b+w)/g,y<0?(y=0,b=Math.max(0,Math.min(1,-x/m))):y>1&&(y=1,b=Math.max(0,Math.min(1,(S-x)/m)))}}return s.set(f.x+a*b,f.y+n*b,f.z+l*b),o.set(t.x+h*y,t.y+r*y,t.z+u*y),s.distanceTo(o)}function _i(f,e){const t=Math.hypot(f,e);let i=0;if(t<.48){const o=1-t/.48;i=.025+o*o*.055}else t<.72&&(i=-.02*(1-(t-.48)/.24));const s=-.68+Math.sin(f*1.15)*.18+Math.cos(f*2.7)*.09;if(e<s){const o=Math.min(1,(s-e)/.72);i-=o*o*.48}return e>.9&&(i+=(e-.9)*.06),i}function st(f){const e=Y[f.speciesId],t=1-Math.max(0,f.burnProgress-.3)*.5,i=1-f.burnProgress*.18,s=Math.max(.016,e.radius*(e.isCluster?1.45:1)*t),o=Math.max(.08,e.length*.5*i-s*.5),a=Math.max(.15,e.mass*(1-f.burnProgress*.75)),n=o*2,l=1/12*a*(3*s*s+n*n);return{radius:s,halfLen:o,invMass:1/a,invInertia:1/Math.max(.002,l)}}class po{sleepCounters=new Map;awakeContactCounters=new Map;wakeAll(e){for(const t of e)t.isDiscarded||(t.isSleeping=!1,this.sleepCounters.set(t.id,0),this.awakeContactCounters.set(t.id,0))}wakeNear(e,t,i,s,o=.85){for(const a of e){if(a.isDiscarded)continue;Math.hypot(a.position.x-t,a.position.y-i,a.position.z-s)<=o&&(a.isSleeping=!1,this.sleepCounters.set(a.id,0),this.awakeContactCounters.set(a.id,0))}}forceSleepAll(e){for(const t of e)t.isDiscarded||t.isGrabbed||(t.isSleeping=!0,t.velocity.x=t.velocity.y=t.velocity.z=0,t.angularVelocity.x=t.angularVelocity.y=t.angularVelocity.z=0,this.sleepCounters.set(t.id,20),this.awakeContactCounters.set(t.id,0))}getStackHeightAt(e,t,i,s=.34){let o=_i(t,i)+.04;for(const a of e){if(a.isDiscarded||a.isGrabbed)continue;if(Math.hypot(a.position.x-t,a.position.z-i)<=s){const l=st(a),h=a.position.y+l.radius+l.halfLen*.45;h>o&&(o=h)}}return o}step(e,t,i,s){const o=e.filter(l=>!l.isDiscarded&&l.burnProgress<1);if(o.length===0)return;const a=Math.min(t,.05)/Zt,n=new Set;for(let l=0;l<Zt;l++){for(const r of o){if(r.isGrabbed||r.isSleeping)continue;r.velocity.y+=so*a,r.velocity.x=Math.max(-6,Math.min(6,r.velocity.x)),r.velocity.y=Math.max(-8,Math.min(6,r.velocity.y)),r.velocity.z=Math.max(-6,Math.min(6,r.velocity.z)),r.position.x+=r.velocity.x*a,r.position.y+=r.velocity.y*a,r.position.z+=r.velocity.z*a;const u=Math.max(-10,Math.min(10,r.angularVelocity.x)),c=Math.max(-10,Math.min(10,r.angularVelocity.y)),d=Math.max(-10,Math.min(10,r.angularVelocity.z));Z.set(r.quaternion.x,r.quaternion.y,r.quaternion.z,r.quaternion.w),Ke.set(u*a*.5,c*a*.5,d*a*.5,0).multiply(Z),Z.x+=Ke.x,Z.y+=Ke.y,Z.z+=Ke.z,Z.w+=Ke.w,Z.normalize(),r.quaternion.x=Z.x,r.quaternion.y=Z.y,r.quaternion.z=Z.z,r.quaternion.w=Z.w}const h=new Set;if(l===Zt-1)for(const r of o)!r.isSleeping&&!r.isGrabbed&&(r.isOnSideRock=!1);for(let r=0;r<oo;r++){for(let u=0;u<o.length;u++){const c=o[u],d=st(c);Z.set(c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w),ie.set(0,1,0).applyQuaternion(Z),bi.set(c.position.x-ie.x*d.halfLen,c.position.y-ie.y*d.halfLen,c.position.z-ie.z*d.halfLen),wi.set(c.position.x+ie.x*d.halfLen,c.position.y+ie.y*d.halfLen,c.position.z+ie.z*d.halfLen);for(let p=u+1;p<o.length;p++){const m=o[p];if(c.isSleeping&&m.isSleeping||c.isGrabbed&&m.isGrabbed)continue;const g=st(m),w=d.halfLen+d.radius+g.halfLen+g.radius,b=c.position.x-m.position.x,y=c.position.y-m.position.y,x=c.position.z-m.position.z;if(b*b+y*y+x*x>w*w)continue;Pi.set(m.quaternion.x,m.quaternion.y,m.quaternion.z,m.quaternion.w),Te.set(0,1,0).applyQuaternion(Pi),yi.set(m.position.x-Te.x*g.halfLen,m.position.y-Te.y*g.halfLen,m.position.z-Te.z*g.halfLen),xi.set(m.position.x+Te.x*g.halfLen,m.position.y+Te.y*g.halfLen,m.position.z+Te.z*g.halfLen);const S=mo(bi,wi,yi,xi,ut,Xt),P=d.radius+g.radius;if(S<P){const _=P-S;S>1e-5?W.subVectors(ut,Xt).multiplyScalar(1/S):W.set((u-p)*.15,1,.08).normalize();const D=c.isGrabbed?0:d.invMass,C=m.isGrabbed?0:g.invMass;if(D+C<=0)continue;const I=c.velocity.x*c.velocity.x+c.velocity.y*c.velocity.y+c.velocity.z*c.velocity.z,F=m.velocity.x*m.velocity.x+m.velocity.y*m.velocity.y+m.velocity.z*m.velocity.z;c.isSleeping&&!m.isSleeping&&F>vi?(c.isSleeping=!1,this.sleepCounters.set(c.id,0)):m.isSleeping&&!c.isSleeping&&I>vi&&(m.isSleeping=!1,this.sleepCounters.set(m.id,0));const O=c.isGrabbed||c.isSleeping?0:D,M=m.isGrabbed||m.isSleeping?0:C,G=O+M;if(G<=0)continue;h.add(c.id),h.add(m.id);const B=Math.max(0,_-uo)*.62/G;c.position.x+=W.x*B*O,c.position.y+=W.y*B*O,c.position.z+=W.z*B*O,m.position.x-=W.x*B*M,m.position.y-=W.y*B*M,m.position.z-=W.z*B*M,$.subVectors(ut,new v(c.position.x,c.position.y,c.position.z)),he.subVectors(Xt,new v(m.position.x,m.position.y,m.position.z)),Mi.set(c.velocity.x+(c.angularVelocity.y*$.z-c.angularVelocity.z*$.y),c.velocity.y+(c.angularVelocity.z*$.x-c.angularVelocity.x*$.z),c.velocity.z+(c.angularVelocity.x*$.y-c.angularVelocity.y*$.x)),Si.set(m.velocity.x+(m.angularVelocity.y*he.z-m.angularVelocity.z*he.y),m.velocity.y+(m.angularVelocity.z*he.x-m.angularVelocity.x*he.z),m.velocity.z+(m.angularVelocity.x*he.y-m.angularVelocity.y*he.x)),dt.subVectors(Mi,Si);const q=dt.dot(W);if(q<0){r===0&&-q>.5&&i&&!n.has(c.id)&&(n.add(c.id),i({woodId:c.id,speciesId:c.speciesId,speed:-q,pan:Math.max(-.75,Math.min(.75,ut.x*1.1)),onRock:!1}));const X=O>0?d.invInertia:0,z=M>0?g.invInertia:0,Q=Ti.copy($).cross(W).lengthSq()*X,te=Ti.copy(he).cross(W).lengthSq()*z,K=-(1+(-q>1.35?.1:0))*q/(G+Q+te);this.applyImpulse(c,W.x*K,W.y*K,W.z*K,$,O,X),this.applyImpulse(m,-W.x*K,-W.y*K,-W.z*K,he,M,z),ce.copy(dt).addScaledVector(W,-q);const re=ce.length();if(re>1e-4){ce.multiplyScalar(1/re);const ge=dt.dot(ce),le=re>.22?.48:.92,U=Math.max(-K*le,Math.min(K*le,-ge/(G+(Q+te)*.5)));this.applyImpulse(c,ce.x*U,ce.y*U,ce.z*U,$,O,X),this.applyImpulse(m,-ce.x*U,-ce.y*U,-ce.z*U,he,M,z)}}}}}for(const u of o){if(u.isGrabbed||u.isSleeping)continue;const c=st(u);Z.set(u.quaternion.x,u.quaternion.y,u.quaternion.z,u.quaternion.w),ie.set(0,1,0).applyQuaternion(Z);const d=[-c.halfLen,0,c.halfLen];for(const p of d){const m=u.position.x+ie.x*p,g=u.position.y+ie.y*p,w=u.position.z+ie.z*p,b=_i(m,w)+c.radius;if(g<b){h.add(u.id);const y=b-g;u.position.y+=y*.96,$.set(m-u.position.x,g-u.position.y,w-u.position.z),this.resolveStaticContact(u,0,1,0,$,c.invMass,c.invInertia,.94,r===0?i:void 0,n,!1)}for(const y of io){const x=(m-y.x)/(y.rx+c.radius),S=(g-y.y)/(y.ry+c.radius),P=(w-y.z)/(y.rz+c.radius),_=x*x+S*S+P*P;if(_<1&&_>1e-6){h.add(u.id);const D=Math.sqrt(_);W.set(x/(y.rx+c.radius),S/(y.ry+c.radius),P/(y.rz+c.radius)).normalize();const C=(1-D)*Math.min(y.rx,y.ry,y.rz);u.position.x+=W.x*C*.72,u.position.y+=W.y*C*.72,u.position.z+=W.z*C*.72,W.y>.25&&Math.hypot(u.position.x,u.position.z)>.36&&(u.isOnSideRock=!0),$.set(m-u.position.x,g-u.position.y,w-u.position.z),this.resolveStaticContact(u,W.x,W.y,W.z,$,c.invMass,c.invInertia,.9,r===0?i:void 0,n,!0)}}}u.position.z>.72&&(u.position.z=.72,u.velocity.z>0&&(u.velocity.z*=-.2)),u.position.z<-1.15&&!u.isDiscarded&&(u.isDiscarded=!0,s?.(u))}}for(const r of o){if(r.isGrabbed||r.isSleeping||r.isDiscarded)continue;const u=r.velocity.x*r.velocity.x+r.velocity.y*r.velocity.y+r.velocity.z*r.velocity.z,c=r.angularVelocity.x*r.angularVelocity.x+r.angularVelocity.y*r.angularVelocity.y+r.angularVelocity.z*r.angularVelocity.z,d=h.has(r.id),p=u<.035&&c<.16;let m=p?ro:ao,g=p?lo:no;d&&p&&(m=.72,g=.6),r.velocity.x*=m,r.velocity.y*=m,r.velocity.z*=m,r.angularVelocity.x*=g,r.angularVelocity.y*=g,r.angularVelocity.z*=g;const w=r.velocity.x*r.velocity.x+r.velocity.y*r.velocity.y+r.velocity.z*r.velocity.z,b=r.angularVelocity.x*r.angularVelocity.x+r.angularVelocity.y*r.angularVelocity.y+r.angularVelocity.z*r.angularVelocity.z;if(d&&w<.1){const y=(this.awakeContactCounters.get(r.id)??0)+1;if(this.awakeContactCounters.set(r.id,y),y>90&&(r.velocity.x*=.65,r.velocity.y*=.65,r.velocity.z*=.65,r.angularVelocity.x*=.55,r.angularVelocity.y*=.55,r.angularVelocity.z*=.55),y>=180){r.isSleeping=!0,r.velocity.x=r.velocity.y=r.velocity.z=0,r.angularVelocity.x=r.angularVelocity.y=r.angularVelocity.z=0,this.sleepCounters.set(r.id,12),this.awakeContactCounters.set(r.id,0);continue}}else d||this.awakeContactCounters.set(r.id,0);if(w<ho&&b<co&&d){const y=(this.sleepCounters.get(r.id)??0)+1;this.sleepCounters.set(r.id,y),y>=10&&(r.isSleeping=!0,r.velocity.x=r.velocity.y=r.velocity.z=0,r.angularVelocity.x=r.angularVelocity.y=r.angularVelocity.z=0,this.awakeContactCounters.set(r.id,0))}else this.sleepCounters.set(r.id,0)}}for(const l of o)Z.set(l.quaternion.x,l.quaternion.y,l.quaternion.z,l.quaternion.w),mt.setFromQuaternion(Z),l.rotation.x=mt.x,l.rotation.y=mt.y,l.rotation.z=mt.z}applyImpulse(e,t,i,s,o,a,n){a<=0||(e.velocity.x+=t*a,e.velocity.y+=i*a,e.velocity.z+=s*a,e.angularVelocity.x+=(o.y*s-o.z*i)*n*.7,e.angularVelocity.y+=(o.z*t-o.x*s)*n*.7,e.angularVelocity.z+=(o.x*i-o.y*t)*n*.7)}resolveStaticContact(e,t,i,s,o,a,n,l,h,r,u){const c=e.velocity.x+(e.angularVelocity.y*o.z-e.angularVelocity.z*o.y),d=e.velocity.y+(e.angularVelocity.z*o.x-e.angularVelocity.x*o.z),p=e.velocity.z+(e.angularVelocity.x*o.y-e.angularVelocity.y*o.x),m=c*t+d*i+p*s;if(m>=0)return;h&&-m>.5&&!r.has(e.id)&&(r.add(e.id),h({woodId:e.id,speciesId:e.speciesId,speed:-m,pan:Math.max(-.8,Math.min(.8,e.position.x*1.1)),onRock:u}));const g=o.y*s-o.z*i,w=o.z*t-o.x*s,b=o.x*i-o.y*t,y=g*g+w*w+b*b,S=-(1+(-m>1.35?.08:0))*m/(a+y*n);this.applyImpulse(e,t*S,i*S,s*S,o,a,n);const P=c-t*m,_=d-i*m,D=p-s*m,C=Math.hypot(P,_,D);if(C>1e-4){const k=1/C,I=P*k,F=_*k,O=D*k,M=c*I+d*F+p*O,G=C>.25?Math.min(l,.52):l,B=Math.max(-S*G,Math.min(S*G,-M/(a+y*n*.5)));this.applyImpulse(e,I*B,F*B,O*B,o,a,n)}}}const Ci=26,fo=.85;let go=1;const pt=[{atSeconds:.35,action:"add_sticks",label:"Placing dry kindling..."},{atSeconds:1.45,action:"add_sticks",label:"Stacking dry twigs..."},{atSeconds:2.6,action:"add_birch",label:"Leaning split birch log..."},{atSeconds:3.85,action:"add_oak",label:"Adding seasoned oak..."},{atSeconds:5,action:"strike_match",label:"Striking a matchstick..."},{atSeconds:6.1,action:"ignite",label:"Tossing lit match into kindling..."},{atSeconds:7.4,action:"complete",label:"Fire rekindled"}],ki=new ii,Qe=new ae;class vo{constructor(e,t=Math.random){this.bus=e,this.rng=t,this.metrics={phase:"burning",intensity:.85,emberHeat:.8,keroseneFuel:0,paperFlare:0,blowBoost:0,steamLevel:0,smokeLevel:.24,ashLevel:.22,fireCenterX:0,fireCenterZ:0,fireSpreadX:.35,fireSpreadZ:.35,pilePeakY:.24,sideHotspots:[],freshFuelSurge:0,activeWoodCount:0,sideRockWoodCount:0,fuelRemaining:1},this.seedInitialCampfire()}woods=[];metrics;physics=new po;burnSpeed=1;isBlowing=!1;relightElapsed=0;relightStepIndex=0;rng;lastImpactAudioAt=0;makeWoodState(e,t,i,s,o,a=0,n=0){return ki.set(i.x,i.y,i.z),Qe.setFromEuler(ki),{id:`wood_${go++}`,speciesId:e,burnProgress:a,wetness:0,glowIntensity:n,position:{...t},rotation:{...i},quaternion:{x:Qe.x,y:Qe.y,z:Qe.z,w:Qe.w},velocity:{...s},angularVelocity:{...o},isSleeping:!1,isOnSideRock:!1,isGrabbed:!1,isDiscarded:!1,distanceToCore:Math.hypot(t.x,t.z),seed:this.rng()*100}}seedInitialCampfire(){this.woods=[];const e=[{species:"oak",x:-.1,y:.14,z:.04,rx:1.48,ry:.35,rz:.42,burn:.16},{species:"driftwood",x:.1,y:.14,z:-.04,rx:1.46,ry:-.45,rz:-.38,burn:.24},{species:"birch",x:.04,y:.28,z:.06,rx:1.38,ry:1.25,rz:.18,burn:.12},{species:"pine",x:-.04,y:.3,z:-.08,rx:1.42,ry:-1.1,rz:-.22,burn:.18},{species:"sticks",x:-.06,y:.42,z:.04,rx:1.32,ry:.8,rz:-.3,burn:.2},{species:"sticks",x:.07,y:.45,z:-.02,rx:1.35,ry:-.7,rz:.28,burn:.18}];for(const t of e)this.woods.push(this.makeWoodState(t.species,{x:t.x,y:t.y,z:t.z},{x:t.rx,y:t.ry,z:t.rz},{x:0,y:0,z:0},{x:0,y:0,z:0},t.burn,.55));for(let t=0;t<120;t++)this.physics.step(this.woods,1/60);this.physics.forceSleepAll(this.woods),this.recomputeWoodAggregates()}canRelight(){return this.metrics.phase==="extinguished"}setBurnSpeed(e){this.burnSpeed=Math.max(.25,Math.min(60,e)),this.bus.emit("burn_speed:changed",{speed:this.burnSpeed})}addWood(e,t){const i=this.getActiveWoods();if(i.length>=Ci){i.sort((y,x)=>x.burnProgress-y.burnProgress);const b=i[0];b.burnProgress=1,b.isDiscarded=!0,this.metrics.ashLevel=Math.min(1,this.metrics.ashLevel+.05),this.physics.wakeNear(this.woods,b.position.x,b.position.y,b.position.z,.7),this.bus.emit("wood:collapsed",{id:b.id,speciesId:b.speciesId})}const s=Y[e],o=Math.max(0,(i.length-5)/8),a=this.rng()*Math.PI*2,n=.04+this.rng()*(.16+Math.min(.42,o*.34)),l=t?t.x:this.metrics.fireCenterX*.4+Math.cos(a)*n,h=t?t.z:this.metrics.fireCenterZ*.4+Math.sin(a)*n*.78,r=this.physics.getStackHeightAt(this.woods,l,h,.36),u=t?t.y:Math.min(1.15,r+s.radius+.26),c=this.rng()*Math.PI*2,d=Math.PI*.5+(this.rng()-.5)*.45,p=(this.rng()-.5)*.4,m=t?{x:0,y:0,z:0}:{x:(l-.15)*.4+(this.rng()-.5)*.25,y:-.35,z:-.25+(this.rng()-.5)*.2},g=t?{x:0,y:0,z:0}:{x:(this.rng()-.5)*1.4,y:(this.rng()-.5)*1.8,z:(this.rng()-.5)*1.4},w=this.makeWoodState(e,{x:l,y:u,z:h},{x:d,y:c,z:p},m,g,0,0);if(this.woods.push(w),this.physics.wakeNear(this.woods,l,r,h,.52),this.metrics.phase==="burning"){const b=(.28+s.ignitionRate*.24)*(.75+Math.min(.65,i.length*.05));this.metrics.freshFuelSurge=Math.min(1.1,this.metrics.freshFuelSurge+b),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.06)}else this.metrics.phase==="smoldering"&&this.metrics.emberHeat>.22&&(this.metrics.intensity=Math.min(.55,this.metrics.intensity+.18*s.ignitionRate),this.metrics.freshFuelSurge=Math.min(.7,this.metrics.freshFuelSurge+.25*s.ignitionRate),this.metrics.intensity>.18&&this.transitionPhase("burning"));return this.recomputeWoodAggregates(),this.bus.emit("wood:added",{id:w.id,speciesId:e,impactForce:Math.min(1,.35+s.mass*.25),pan:Math.max(-.6,Math.min(.6,l*1.4))}),w}addWastePaper(){if(this.metrics.phase==="extinguished"){this.bus.emit("paper:added",{count:3}),this.bus.emit("ui:toast",{message:"Paper added to pit — light the fire to ignite it."});return}this.metrics.paperFlare=Math.min(1,this.metrics.paperFlare+.72),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.1),this.metrics.phase==="smoldering"&&(this.metrics.intensity=Math.max(this.metrics.intensity,.42),this.transitionPhase("burning")),this.bus.emit("paper:added",{count:3})}addKerosene(){if(this.metrics.phase==="extinguished"){this.metrics.keroseneFuel=Math.min(1,this.metrics.keroseneFuel+.65),this.bus.emit("kerosene:poured",{amount:.65}),this.bus.emit("ui:toast",{message:"Kerosene soaked into the pit — light the fire carefully!"});return}this.metrics.keroseneFuel=Math.min(1.2,this.metrics.keroseneFuel+.95),this.metrics.intensity=Math.min(1.85,Math.max(this.metrics.intensity+.65,1.35)),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.25),this.metrics.phase==="smoldering"&&this.transitionPhase("burning"),this.bus.emit("kerosene:poured",{amount:1})}setBlowing(e){this.isBlowing!==e&&(this.isBlowing=e,e?this.bus.emit("blow:start",{}):this.bus.emit("blow:stop",{}))}extinguishWithWater(){if(this.metrics.phase==="relighting")return;const e=this.metrics.intensity;this.isBlowing=!1,this.metrics.intensity=0,this.metrics.keroseneFuel=0,this.metrics.paperFlare=0,this.metrics.blowBoost=0,this.metrics.freshFuelSurge=0,this.metrics.sideHotspots=[],this.metrics.emberHeat=Math.min(.04,this.metrics.emberHeat*.05),this.metrics.steamLevel=Math.min(1,.55+e*.5),this.metrics.smokeLevel=.72;for(const t of this.woods)t.isDiscarded||(t.wetness=1,t.glowIntensity=0);this.transitionPhase("extinguished"),this.bus.emit("water:extinguish",{intensityBefore:e})}startRelight(){if(!this.canRelight())return!1;this.relightElapsed=0,this.relightStepIndex=0,this.metrics.steamLevel=Math.min(this.metrics.steamLevel,.15);for(const e of this.woods)e.isDiscarded||(e.wetness=Math.min(e.wetness,.35));return this.transitionPhase("relighting"),this.bus.emit("relight:start",{}),!0}grabWood(e){const t=this.woods.find(i=>i.id===e&&!i.isDiscarded);return t?(t.isGrabbed=!0,t.isSleeping=!1,t.velocity.x=t.velocity.y=t.velocity.z=0,t.angularVelocity.x=t.angularVelocity.y=t.angularVelocity.z=0,this.physics.wakeNear(this.woods,t.position.x,t.position.y,t.position.z,.8),t):null}moveWoodPosition(e,t,i,s,o){const a=this.woods.find(n=>n.id===e&&!n.isDiscarded);a&&(a.position.x=t,a.position.y=i,a.position.z=s,a.distanceToCore=Math.hypot(t-this.metrics.fireCenterX,s-this.metrics.fireCenterZ),this.metrics.phase==="burning"&&o>.15&&(this.metrics.blowBoost=Math.min(.45,this.metrics.blowBoost+o*.04)),o>.25&&this.bus.emit("wood:moved",{id:a.id,speciesId:a.speciesId,speed:o,pan:Math.max(-.85,Math.min(.85,t*1.1))}),this.recomputeWoodAggregates())}releaseWood(e,t){const i=this.woods.find(n=>n.id===e&&!n.isDiscarded);if(!i)return{thrown:!1,intoRiver:!1};i.isGrabbed=!1,i.isSleeping=!1;const s=Math.hypot(i.position.x,i.position.z),o=t?Math.hypot(t.x,t.y,t.z):0;if(s>fo*1.28||o>2.2){i.isDiscarded=!0,i.glowIntensity=0;const n=t&&t.z<-.5||i.position.z<-.45;return this.physics.wakeAll(this.woods),this.recomputeWoodAggregates(),this.bus.emit("wood:thrown",{id:i.id,speciesId:i.speciesId,intoRiver:n,pan:Math.max(-.9,Math.min(.9,i.position.x*.85))}),{thrown:!0,intoRiver:n}}i.velocity.x=(t?.x??0)*.35,i.velocity.y=Math.min(.5,(t?.y??0)*.2),i.velocity.z=(t?.z??0)*.35,this.physics.wakeNear(this.woods,i.position.x,i.position.y,i.position.z,.8),i.distanceToCore=Math.hypot(i.position.x-this.metrics.fireCenterX,i.position.z-this.metrics.fireCenterZ),this.recomputeWoodAggregates();const a=Y[i.speciesId];return this.bus.emit("wood:dropped",{id:i.id,speciesId:i.speciesId,impactForce:Math.min(1,.35+a.mass*.25),pan:Math.max(-.7,Math.min(.7,i.position.x*1.3))}),{thrown:!1,intoRiver:!1}}getActiveWoods(){return this.woods.filter(e=>!e.isDiscarded&&e.burnProgress<1)}getSpeciesCrackleFactor(){const e=this.getActiveWoods();if(e.length===0)return .3;let t=0;for(const i of e){const s=Y[i.speciesId],o=Math.max(.15,1-i.burnProgress*.85);t+=s.crackleFactor*o}return t/e.length}getSpeciesSparkFactor(){const e=this.getActiveWoods();if(e.length===0)return .2;let t=0;for(const i of e)t+=Y[i.speciesId].sparkFactor;return t/e.length}update(e,t){const i=Math.min(e,.1);this.metrics.phase==="relighting"&&this.updateRelightSequence(i);const s=typeof performance<"u"?performance.now():Date.now();this.physics.step(this.woods,i,M=>{s-this.lastImpactAudioAt>75&&(this.lastImpactAudioAt=s,this.bus.emit("wood:dropped",{id:M.woodId,speciesId:M.speciesId,impactForce:Math.min(1,.25+M.speed*.32),pan:M.pan}))},M=>{this.bus.emit("wood:thrown",{id:M.id,speciesId:M.speciesId,intoRiver:!0,pan:Math.max(-.85,Math.min(.85,M.position.x))})});const o=this.isBlowing&&this.metrics.phase!=="extinguished"?1:0,a=o>this.metrics.blowBoost?3.2:1.5;this.metrics.blowBoost+=(o-this.metrics.blowBoost)*Math.min(1,i*a),(this.metrics.phase==="burning"||this.metrics.phase==="relighting")&&(this.metrics.keroseneFuel=Math.max(0,this.metrics.keroseneFuel-i*.095),this.metrics.paperFlare=Math.max(0,this.metrics.paperFlare-i*.19),this.metrics.freshFuelSurge=Math.max(0,this.metrics.freshFuelSurge-i*.14)),this.metrics.steamLevel>0&&(this.metrics.steamLevel=Math.max(0,this.metrics.steamLevel-i*.065));const n=this.getActiveWoods();let l=0,h=0,r=0,u=0,c=0,d=.28,p=.28,m=.2,g=0,w=0,b=0,y=0,x=0,S=0,P=0,_=0,D=0,C=0,k=0;const I=.5+Math.max(this.metrics.fireSpreadX,this.metrics.fireSpreadZ)*.65;for(const M of n){const G=Y[M.speciesId],B=st(M),q=Math.hypot(M.position.x-this.metrics.fireCenterX,M.position.z-this.metrics.fireCenterZ);if(M.distanceToCore=q,!M.isGrabbed){const z=B.radius+B.halfLen*.32;d=Math.max(d,Math.abs(M.position.x-this.metrics.fireCenterX)+z),p=Math.max(p,Math.abs(M.position.z-this.metrics.fireCenterZ)+z),m=Math.max(m,M.position.y+B.radius+B.halfLen*.35)}(M.isOnSideRock||q>.36)&&g++;const X=Math.max(.28,1-Math.max(0,q-.16)/Math.max(.55,I));if(this.metrics.phase==="extinguished")M.glowIntensity=Math.max(0,M.glowIntensity-i*.9),M.wetness=Math.max(.25,M.wetness-i*.015);else{M.wetness>0&&(M.wetness=Math.max(0,M.wetness-i*(.15+this.metrics.emberHeat*.25)),this.metrics.steamLevel=Math.min(1,this.metrics.steamLevel+i*.15*M.wetness));const z=1-M.wetness*.85,Q=this.metrics.phase==="burning"?.78:.22,te=Math.max(Q,this.metrics.intensity*.82+this.metrics.emberHeat*.32),ne=1+this.metrics.blowBoost*1.45+this.metrics.keroseneFuel*.9+this.metrics.freshFuelSurge*.35+t*.2;if(!M.isGrabbed&&(this.metrics.phase==="burning"||this.metrics.phase==="smoldering")){const U=i*this.burnSpeed*X*z*te*ne/G.baseBurnSeconds;M.burnProgress=Math.min(1,M.burnProgress+U)}const K=Math.sin(Math.min(1,M.burnProgress*1.15)*Math.PI),re=Math.max(.16,K)*z*X*Math.min(1.6,this.metrics.emberHeat+this.metrics.blowBoost*.85+this.metrics.intensity*.4+this.metrics.freshFuelSurge*.4);M.glowIntensity+=(re-M.glowIntensity)*Math.min(1,i*2.5);const ge=M.burnProgress<.85?1-M.burnProgress*.55:(1-M.burnProgress)*2.5,le=G.heatOutput*ge*X*z*(M.isGrabbed?.35:1);if(l+=le,!M.isGrabbed&&(M.isOnSideRock||Math.abs(M.position.x)>.32)){const U=le*Math.min(1.2,this.metrics.intensity*.75+this.metrics.freshFuelSurge*.5);M.position.x<-.24?(w+=M.position.x,b+=M.position.y+B.radius,y+=M.position.z,x+=U,S++):M.position.x>.24&&(P+=M.position.x,_+=M.position.y+B.radius,D+=M.position.z,C+=U,k++)}M.burnProgress>=1&&(M.isDiscarded=!0,this.metrics.ashLevel=Math.min(1,this.metrics.ashLevel+.08),this.physics.wakeNear(this.woods,M.position.x,M.position.y,M.position.z,.75),this.bus.emit("wood:collapsed",{id:M.id,speciesId:M.speciesId}))}if(!M.isDiscarded&&(h+=Math.max(0,1-M.burnProgress),!M.isGrabbed)){const z=Math.max(.1,(1-M.burnProgress*.7)*G.heatOutput);r+=M.position.x*z,u+=M.position.z*z,c+=z}}const F=1-Math.exp(-i*2.5);this.metrics.fireSpreadX+=(Math.min(1.05,d)-this.metrics.fireSpreadX)*F,this.metrics.fireSpreadZ+=(Math.min(.85,p)-this.metrics.fireSpreadZ)*F,this.metrics.pilePeakY+=(Math.min(.95,m)-this.metrics.pilePeakY)*F,this.metrics.sideRockWoodCount=g;const O=[];if(this.metrics.phase==="burning"&&(S>0&&x>.35&&O.push({x:w/S,y:b/S,z:y/S,heat:Math.min(1.2,x*.38)}),k>0&&C>.35&&O.push({x:P/k,y:_/k,z:D/k,heat:Math.min(1.2,C*.38)})),this.metrics.sideHotspots=O,c>.01){const M=Math.max(-.42,Math.min(.42,r/c)),G=Math.max(-.35,Math.min(.35,u/c)),B=1-Math.exp(-i*2.2);this.metrics.fireCenterX+=(M-this.metrics.fireCenterX)*B,this.metrics.fireCenterZ+=(G-this.metrics.fireCenterZ)*B}if(this.metrics.phase==="burning"||this.metrics.phase==="smoldering"){const M=Math.min(1.52,l*.19+Math.max(0,n.length-6)*.045),G=this.metrics.freshFuelSurge*.55+this.metrics.keroseneFuel*.82+this.metrics.paperFlare*.48+this.metrics.blowBoost*(.58+this.metrics.emberHeat*.32)+t*.12*Math.min(1,M),B=this.metrics.phase==="smoldering"&&this.metrics.blowBoost<.25&&this.metrics.paperFlare<.1&&this.metrics.keroseneFuel<.1&&this.metrics.freshFuelSurge<.1?Math.min(.12,M*.25):Math.min(1.95,M+G),q=B>this.metrics.intensity?2.8:.85;this.metrics.intensity+=(B-this.metrics.intensity)*Math.min(1,i*q),this.metrics.phase==="smoldering"&&this.metrics.intensity>.24?this.transitionPhase("burning"):this.metrics.phase==="burning"&&this.metrics.intensity<.11&&l<.25&&this.transitionPhase("smoldering");const X=Math.min(1,Math.max(.14*Math.min(1,n.length),this.metrics.intensity*.85+this.metrics.blowBoost*.4)),z=X>this.metrics.emberHeat?.65:.12*this.burnSpeed;this.metrics.emberHeat+=(X-this.metrics.emberHeat)*Math.min(1,i*z),n.length===0&&this.metrics.emberHeat<.06&&this.metrics.keroseneFuel<.02&&(this.metrics.intensity=0,this.metrics.emberHeat=0,this.transitionPhase("extinguished"));const Q=this.metrics.phase==="smoldering"?.68:.2+this.metrics.keroseneFuel*.45+this.metrics.freshFuelSurge*.22+(1-Math.min(1,this.metrics.intensity))*.35;this.metrics.smokeLevel+=(Q-this.metrics.smokeLevel)*Math.min(1,i*1.4)}else this.metrics.phase==="extinguished"&&(this.metrics.intensity=0,this.metrics.emberHeat=Math.max(0,this.metrics.emberHeat-i*.08),this.metrics.smokeLevel=Math.max(0,this.metrics.smokeLevel-i*.08));this.metrics.activeWoodCount=this.getActiveWoods().length,this.metrics.fuelRemaining=Math.min(1,h/6),this.woods.length>Ci+6&&(this.woods=this.woods.filter(M=>!M.isDiscarded))}updateRelightSequence(e){for(this.relightElapsed+=e;this.relightStepIndex<pt.length&&this.relightElapsed>=pt[this.relightStepIndex].atSeconds;){const t=pt[this.relightStepIndex],i=(this.relightStepIndex+1)/pt.length;switch(this.bus.emit("relight:step",{label:t.label,progress:i}),t.action){case"add_sticks":this.addWood("sticks");break;case"add_birch":this.addWood("birch");break;case"add_oak":this.addWood("oak");break;case"strike_match":this.bus.emit("relight:match_strike",{});break;case"ignite":{this.bus.emit("relight:match_ignite",{});const s=this.metrics.keroseneFuel>.1?.85:0;this.metrics.intensity=.42+s,this.metrics.emberHeat=.48,this.metrics.smokeLevel=.35;break}case"complete":this.metrics.intensity=Math.max(this.metrics.intensity,.78),this.metrics.emberHeat=Math.max(this.metrics.emberHeat,.72),this.transitionPhase("burning"),this.bus.emit("relight:complete",{});break}this.relightStepIndex++}this.relightElapsed>6.1&&this.metrics.phase==="relighting"&&(this.metrics.intensity=Math.min(.85,this.metrics.intensity+e*.32),this.metrics.emberHeat=Math.min(.75,this.metrics.emberHeat+e*.24))}transitionPhase(e){if(this.metrics.phase===e)return;const t=this.metrics.phase;this.metrics.phase=e,this.bus.emit("phase:changed",{from:t,to:e})}recomputeWoodAggregates(){const e=this.getActiveWoods();this.metrics.activeWoodCount=e.length;let t=0;for(const i of e)t+=Math.max(0,1-i.burnProgress);this.metrics.fuelRemaining=Math.min(1,t/6)}}class bo{constructor(e=Math.random){this.rng=e}time=0;gustTarget=.25;gustCurrent=.25;gustTimer=0;angle=-.35;angleTarget=-.35;state={dirX:.35,dirZ:-.2,strength:.25,pan:.1};update(e){if(this.time+=e,this.gustTimer-=e,this.gustTimer<=0){this.gustTimer=2.8+this.rng()*5.7;const l=this.rng();this.gustTarget=l<.72?.14+this.rng()*.28:.45+this.rng()*.45,this.angleTarget=-.5+(this.rng()-.5)*1.1}const t=1-Math.exp(-e*.65);this.gustCurrent+=(this.gustTarget-this.gustCurrent)*t,this.angle+=(this.angleTarget-this.angle)*(1-Math.exp(-e*.35));const i=Math.sin(this.time*1.73)*.04+Math.sin(this.time*3.19+1.2)*.025+Math.cos(this.time*.61)*.03,s=Math.max(.05,Math.min(1,this.gustCurrent+i)),o=Math.cos(this.angle),a=Math.sin(this.angle),n=Math.max(-.85,Math.min(.85,Math.sin(this.time*.27)*.55+o*.25));return this.state={dirX:o,dirZ:a,strength:s,pan:n},this.state}}class wo{loader=new ws;cache=new Map;load(e,t){const i=ee(e),s=`${i}|${t?.srgb?"s":"l"}|${t?.repeat?.join(",")??"1,1"}|${t?.clamp?"c":"r"}`,o=this.cache.get(s);if(o)return o;const a=typeof document>"u"?new Ct(new Uint8Array([128,128,255,255]),1,1):this.loader.load(i);return a.colorSpace=t?.srgb?ys:xs,a.wrapS=t?.clamp?St:Me,a.wrapT=t?.clamp?St:Me,t?.repeat&&a.repeat.set(t.repeat[0],t.repeat[1]),a.anisotropy=4,this.cache.set(s,a),a}getEnvPBR(e,t=[1,1]){return{map:this.load(`/textures/env/${e}_diff.webp`,{srgb:!0,repeat:t}),normalMap:this.load(`/textures/env/${e}_nor.webp`,{srgb:!1,repeat:t}),roughnessMap:this.load(`/textures/env/${e}_rough.webp`,{srgb:!1,repeat:t})}}getWoodPBR(e){const t=e==="sticks"?[1.2,2.2]:[1.5,2.5];return{map:this.load(`/textures/wood/${e}_diff.webp`,{srgb:!0,repeat:t}),normalMap:this.load(`/textures/wood/${e}_nor.webp`,{srgb:!1,repeat:t}),roughnessMap:this.load(`/textures/wood/${e}_rough.webp`,{srgb:!1,repeat:t})}}getWoodEndGrainPBR(){return{map:this.load("/textures/wood/endgrain_diff.webp",{srgb:!0,clamp:!0}),normalMap:this.load("/textures/wood/endgrain_nor.webp",{srgb:!1,clamp:!0})}}getRaymarchFireTexture(){const e=this.load("/textures/fire/Fire.png",{srgb:!1,clamp:!0});return e.magFilter=de,e.minFilter=de,e.generateMipmaps=!1,e}getWaterNormals(){return this.load("/textures/env/waternormals.webp",{srgb:!1,repeat:[1,1]})}getFireNoise(){const e=this.load("/textures/fire/nzw.png",{srgb:!1});return e.magFilter=de,e.minFilter=de,e.generateMipmaps=!1,e}getFireProfile(){const e=this.load("/textures/fire/firetex.png",{srgb:!1,clamp:!0});return e.magFilter=de,e.minFilter=de,e.generateMipmaps=!1,e}getParticleTexture(e){return this.load(`/textures/particles/${e}.png`,{srgb:!0,clamp:!0})}dispose(){for(const e of this.cache.values())e.dispose();this.cache.clear()}}const Ri={type:"change"},ai={type:"start"},Xi={type:"end"},ft=new Ss,Ai=new si,yo=Math.cos(70*V.DEG2RAD),N=new v,J=2*Math.PI,L={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yt=1e-6;class xo extends Ms{constructor(e,t=null){super(e,t),this.state=L.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ve.ROTATE,MIDDLE:Ve.DOLLY,RIGHT:Ve.PAN},this.touches={ONE:Le.ROTATE,TWO:Le.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new ae,this._lastTargetPosition=new v,this._quat=new ae().setFromUnitVectors(e.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ui,this._sphericalDelta=new ui,this._scale=1,this._panOffset=new v,this._rotateStart=new R,this._rotateEnd=new R,this._rotateDelta=new R,this._panStart=new R,this._panEnd=new R,this._panDelta=new R,this._dollyStart=new R,this._dollyEnd=new R,this._dollyDelta=new R,this._dollyDirection=new v,this._mouse=new R,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=So.bind(this),this._onPointerDown=Mo.bind(this),this._onPointerUp=To.bind(this),this._onContextMenu=Do.bind(this),this._onMouseWheel=Co.bind(this),this._onKeyDown=ko.bind(this),this._onTouchStart=Ro.bind(this),this._onTouchMove=Ao.bind(this),this._onMouseDown=Po.bind(this),this._onMouseMove=_o.bind(this),this._interceptControlDown=Eo.bind(this),this._interceptControlUp=zo.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ri),this.update(),this.state=L.NONE}update(e=null){const t=this.object.position;N.copy(t).sub(this.target),N.applyQuaternion(this._quat),this._spherical.setFromVector3(N),this.autoRotate&&this.state===L.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=J:i>Math.PI&&(i-=J),s<-Math.PI?s+=J:s>Math.PI&&(s-=J),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(N.setFromSpherical(this._spherical),N.applyQuaternion(this._quatInverse),t.copy(this.target).add(N),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const n=N.length();a=this._clampDistance(n*this._scale);const l=n-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const n=new v(this._mouse.x,this._mouse.y,0);n.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const h=new v(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(n),this.object.updateMatrixWorld(),a=N.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ft.origin.copy(this.object.position),ft.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ft.direction))<yo?this.object.lookAt(this.target):(Ai.setFromNormalAndCoplanarPoint(this.object.up,this.target),ft.intersectPlane(Ai,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Yt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yt||this._lastTargetPosition.distanceToSquared(this.target)>Yt?(this.dispatchEvent(Ri),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?J/60*this.autoRotateSpeed*e:J/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){N.setFromMatrixColumn(t,0),N.multiplyScalar(-e),this._panOffset.add(N)}_panUp(e,t){this.screenSpacePanning===!0?N.setFromMatrixColumn(t,1):(N.setFromMatrixColumn(t,0),N.crossVectors(this.object.up,N)),N.multiplyScalar(e),this._panOffset.add(N)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;N.copy(s).sub(this.target);let o=N.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,o=t-i.top,a=i.width,n=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/n)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(J*this._rotateDelta.x/t.clientHeight),this._rotateUp(J*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(J*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-J*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(J*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-J*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(J*this._rotateDelta.x/t.clientHeight),this._rotateUp(J*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,n=(e.pageY+t.y)*.5;this._updateZoomParameters(a,n)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new R,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Mo(f){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(f.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(f)&&(this._addPointer(f),f.pointerType==="touch"?this._onTouchStart(f):this._onMouseDown(f)))}function So(f){this.enabled!==!1&&(f.pointerType==="touch"?this._onTouchMove(f):this._onMouseMove(f))}function To(f){switch(this._removePointer(f),this._pointers.length){case 0:this.domElement.releasePointerCapture(f.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xi),this.state=L.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Po(f){let e;switch(f.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(f),this.state=L.DOLLY;break;case Ve.ROTATE:if(f.ctrlKey||f.metaKey||f.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(f),this.state=L.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(f),this.state=L.ROTATE}break;case Ve.PAN:if(f.ctrlKey||f.metaKey||f.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(f),this.state=L.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(f),this.state=L.PAN}break;default:this.state=L.NONE}this.state!==L.NONE&&this.dispatchEvent(ai)}function _o(f){switch(this.state){case L.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(f);break;case L.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(f);break;case L.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(f);break}}function Co(f){this.enabled===!1||this.enableZoom===!1||this.state!==L.NONE||(f.preventDefault(),this.dispatchEvent(ai),this._handleMouseWheel(this._customWheelEvent(f)),this.dispatchEvent(Xi))}function ko(f){this.enabled!==!1&&this._handleKeyDown(f)}function Ro(f){switch(this._trackPointer(f),this._pointers.length){case 1:switch(this.touches.ONE){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(f),this.state=L.TOUCH_ROTATE;break;case Le.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(f),this.state=L.TOUCH_PAN;break;default:this.state=L.NONE}break;case 2:switch(this.touches.TWO){case Le.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(f),this.state=L.TOUCH_DOLLY_PAN;break;case Le.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(f),this.state=L.TOUCH_DOLLY_ROTATE;break;default:this.state=L.NONE}break;default:this.state=L.NONE}this.state!==L.NONE&&this.dispatchEvent(ai)}function Ao(f){switch(this._trackPointer(f),this.state){case L.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(f),this.update();break;case L.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(f),this.update();break;case L.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(f),this.update();break;case L.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(f),this.update();break;default:this.state=L.NONE}}function Do(f){this.enabled!==!1&&f.preventDefault()}function Eo(f){f.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zo(f){f.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Fo{camera;controls;orbitEnabled=!1;isPortrait=!1;resetting=!1;defaultPos=new v(0,.96,1.56);defaultTarget=new v(0,.27,-.45);pointerParallax=new R(0,0);currentParallax=new R(0,0);constructor(e,t,i){this.isPortrait=i>t,this.camera=new Ni(this.isPortrait?58:48,t/Math.max(1,i),.08,90),this.computeDefaultPose(),this.camera.position.copy(this.defaultPos),this.controls=new xo(this.camera,e),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=.85,this.controls.maxDistance=4.6,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=Math.PI*.47,this.controls.enabled=!1,this.controls.update(),window.addEventListener("pointermove",this.onPointerMove,{passive:!0})}computeDefaultPose(){this.isPortrait?(this.camera.fov=60,this.defaultPos.set(0,1.05,1.46),this.defaultTarget.set(0,.34,-.32)):(this.camera.fov=50,this.defaultPos.set(0,1.03,1.42),this.defaultTarget.set(0,.33,-.38)),this.camera.updateProjectionMatrix()}resize(e,t){this.isPortrait=t>e,this.camera.aspect=e/Math.max(1,t),this.computeDefaultPose(),this.orbitEnabled||(this.camera.position.copy(this.defaultPos),this.controls.target.copy(this.defaultTarget),this.camera.lookAt(this.defaultTarget))}setOrbitEnabled(e){this.orbitEnabled=e,this.controls.enabled=e,e?(this.controls.target.set(0,.26,-.05),this.controls.update()):this.resetView()}resetView(){this.resetting=!0}onPointerMove=e=>{if(e.pointerType!=="mouse")return;const t=e.clientX/Math.max(1,window.innerWidth)*2-1,i=e.clientY/Math.max(1,window.innerHeight)*2-1;this.pointerParallax.set(t,i)};update(e,t){if(this.resetting){const i=1-Math.exp(-e*5.5);this.camera.position.lerp(this.defaultPos,i),this.controls.target.lerp(this.defaultTarget,i),this.camera.lookAt(this.controls.target),this.camera.position.distanceTo(this.defaultPos)<.012&&this.controls.target.distanceTo(this.defaultTarget)<.012&&(this.camera.position.copy(this.defaultPos),this.controls.target.copy(this.defaultTarget),this.resetting=!1);return}if(this.orbitEnabled)this.controls.update();else{this.currentParallax.lerp(this.pointerParallax,1-Math.exp(-e*2.5));const i=Math.sin(t*1.25)*.008,s=Math.sin(t*.48)*.006;this.camera.position.set(this.defaultPos.x+s+this.currentParallax.x*.025,this.defaultPos.y+i-this.currentParallax.y*.014,this.defaultPos.z),this.camera.lookAt(this.defaultTarget.x+this.currentParallax.x*.03,this.defaultTarget.y-this.currentParallax.y*.02,this.defaultTarget.z)}}dispose(){window.removeEventListener("pointermove",this.onPointerMove),this.controls.dispose()}}const Bo=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Lo=`
  precision highp float;
  varying vec3 vWorldDir;
  uniform float uTime;
  uniform vec3 uMoonDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, 0.0, 1.0);
    vec3 moonDir = normalize(uMoonDir);

    // Enchanting Full-Moon Golden Night Sky:
    // Deep indigo-night zenith transitioning into a warm golden-amber moonlit horizon haze
    vec3 zenith = vec3(0.038, 0.052, 0.088);
    vec3 midSky = vec3(0.095, 0.105, 0.145);
    vec3 goldenHorizon = vec3(0.27, 0.215, 0.145); // warm yellowish-golden full-moon mist

    vec3 col = mix(goldenHorizon, midSky, smoothstep(0.0, 0.28, h));
    col = mix(col, zenith, smoothstep(0.22, 0.78, h));

    // Luminous Full Moon disc + warm golden-yellow atmospheric corona & valley glow
    float cosTheta = max(0.0, dot(dir, moonDir));
    float angle = acos(clamp(dot(dir, moonDir), -1.0, 1.0));

    // Soft broad golden sky scatter around the full moon
    float wideGlow = pow(cosTheta, 5.0) * 0.28 + pow(cosTheta, 22.0) * 0.38;
    float innerCorona = exp(-angle * 9.5) * 0.65;
    col += vec3(1.0, 0.84, 0.52) * (wideGlow + innerCorona);

    // Crisp golden-cream Full Moon disc with subtle lunar maria shading
    float moonRadius = 0.052;
    float moonDisc = 1.0 - smoothstep(moonRadius * 0.88, moonRadius * 1.06, angle);
    if (moonDisc > 0.001) {
      vec3 up = vec3(0.0, 1.0, 0.0);
      vec3 mRight = normalize(cross(up, moonDir));
      vec3 mUp = cross(moonDir, mRight);
      vec2 mUv = vec2(dot(dir, mRight), dot(dir, mUp)) / moonRadius;
      float maria = noise(mUv * 3.4 + vec2(1.7, 2.3)) * 0.5 + noise(mUv * 7.2) * 0.35;
      vec3 moonSurf = mix(vec3(0.86, 0.74, 0.48), vec3(1.18, 1.06, 0.78), smoothstep(0.28, 0.72, maria));
      col = mix(col, moonSurf, moonDisc);
    }

    // Subtle twinkling night stars (dimmed gracefully near the bright full moon halo)
    if (h > 0.12) {
      vec2 starUv = floor(dir.xz / (dir.y + 0.35) * 145.0);
      float s = hash(starUv);
      if (s > 0.9945) {
        float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + fract(s * 73.1) * 3.0) + s * 100.0);
        float moonFade = 1.0 - smoothstep(0.0, 0.45, cosTheta);
        col += vec3(0.95, 0.92, 0.82) * twinkle * smoothstep(0.12, 0.36, h) * moonFade * 0.75;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;class Io{group=new H;fireLight;emberLight;foregroundFill;currentFirePos=new v(0,.55,0);currentFireColor=new T("#ff8424");moonDirection=new v(-.72,.34,-.6).normalize();moonColor=new T("#ffdf96");currentEffectiveIntensity=1;hasHdriEnvironment=!1;skyDome;moonHemi;fullMoonLight;hdriEnvRT=null;constructor(e,t){e.fog=new Ts("#1d1d22",.034);const i=new Ie(52,28,18),s=new j({vertexShader:Bo,fragmentShader:Lo,side:oi,depthWrite:!1,uniforms:{uTime:{value:0},uMoonDir:{value:this.moonDirection.clone()}}});this.skyDome=new A(i,s),this.group.add(this.skyDome),this.moonHemi=new Ps("#a8956e","#1c1a16",.98),this.group.add(this.moonHemi),this.fullMoonLight=new _s("#ffe29e",1.08),this.fullMoonLight.position.copy(this.moonDirection).multiplyScalar(14),this.fullMoonLight.castShadow=!0;const o=Math.min(1024,t.shadowMapSize);this.fullMoonLight.shadow.mapSize.set(o,o),this.fullMoonLight.shadow.camera.near=1,this.fullMoonLight.shadow.camera.far=28,this.fullMoonLight.shadow.camera.left=-4.2,this.fullMoonLight.shadow.camera.right=4.2,this.fullMoonLight.shadow.camera.top=4.2,this.fullMoonLight.shadow.camera.bottom=-4.2,this.fullMoonLight.shadow.bias=-8e-4,this.fullMoonLight.shadow.normalBias=.02,this.fullMoonLight.shadow.radius=3.8,this.group.add(this.fullMoonLight),this.fireLight=new yt("#ff8426",6,14,1.55),this.fireLight.position.set(0,.56,0),this.fireLight.castShadow=!0,this.fireLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.fireLight.shadow.bias=-.0014,this.fireLight.shadow.normalBias=.018,this.fireLight.shadow.radius=4.5,this.fireLight.shadow.camera.near=.12,this.fireLight.shadow.camera.far=11,this.group.add(this.fireLight),this.emberLight=new yt("#ff460c",1.6,3.6,1.8),this.emberLight.position.set(0,.16,0),this.group.add(this.emberLight),this.foregroundFill=new yt("#ff8e38",.55,2.4,2),this.foregroundFill.position.set(-.08,.42,.42),this.group.add(this.foregroundFill)}update(e,t){this.skyDome.material.uniforms.uTime.value=e;const i=1+Math.sin(e*7.3)*.085+Math.sin(e*13.7+1.4)*.06+Math.cos(e*21.1+.7)*.038+Math.sin(e*3.1)*.065,s=Math.sin(e*5.2)*.032+Math.cos(e*11.4)*.016,o=Math.cos(e*4.7)*.028+Math.sin(e*9.8)*.014,a=Math.sin(e*8.1)*.03,n=.34+Math.min(.65,t.intensity*.36+t.keroseneFuel*.32);this.currentFirePos.set(t.fireCenterX+s*Math.min(1,t.intensity),n+a,t.fireCenterZ+o*Math.min(1,t.intensity)),this.fireLight.position.copy(this.currentFirePos),this.emberLight.position.set(t.fireCenterX,.15,t.fireCenterZ);const l=Math.min(1,t.blowBoost*.65+t.keroseneFuel*.45+t.paperFlare*.35);this.currentFireColor.set("#ff6b1a").lerp(new T("#ffbe66"),l*.72+Math.min(.28,t.intensity*.25)),this.fireLight.color.copy(this.currentFireColor);const h=t.intensity*i,r=t.phase==="extinguished"?0:h*6.8+t.keroseneFuel*5.2+t.blowBoost*3.2+t.paperFlare*2.4;this.fireLight.intensity=Math.max(0,r),this.emberLight.intensity=t.emberHeat*(2.1+t.blowBoost*2.6)*(.92+.08*Math.sin(e*4.2)),this.foregroundFill.intensity=t.phase==="extinguished"?0:h*.48+t.emberHeat*.22+t.keroseneFuel*.45,this.currentEffectiveIntensity=Math.max(0,r/5.5)}buildHdriEnvironment(e,t){try{const i=new Cs(e);i.compileCubemapShader();const s=new Hi,o=new Ie(20,24,16),a=this.skyDome.material.clone();a.uniforms={uTime:{value:0},uMoonDir:{value:this.moonDirection.clone()}},s.add(new A(o,a));const n=new Ie(1.1,12,10),l=new Oe({color:new T(4.2,3.4,2)}),h=new A(n,l);h.position.copy(this.moonDirection).multiplyScalar(14),s.add(h);const r=new Ie(.9,10,8),u=new Oe({color:new T(1.4,.55,.18)}),c=new A(r,u);c.position.set(0,-3.5,0),s.add(c),this.hdriEnvRT=i.fromScene(s,.03),t.environment=this.hdriEnvRT.texture,t.environmentIntensity=.72,this.hasHdriEnvironment=!0,o.dispose(),a.dispose(),n.dispose(),l.dispose(),r.dispose(),u.dispose(),i.dispose()}catch(i){console.warn("HDRI PMREM environment fallback:",i)}}dispose(){this.skyDome.geometry.dispose(),this.skyDome.material.dispose(),this.hdriEnvRT?.dispose()}}class Vo{group=new H;riverRocks=[];contactAoMeshCount=0;disposables=[];constructor(e,t){this.buildTerrain(e),this.buildFirePitRing(e,t),this.buildContactAmbientOcclusion(),this.buildRiverAndFarBankStones(e,t),this.buildFallenLeaves(t),this.buildDuskForestBackdrop()}deterministicRand(e){let t=e%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}buildTerrain(e){const t=e.getEnvPBR("forest_leaves",[6,5]),i=e.getEnvPBR("river_pebbles",[9,5]),s=new Be(48,24,64,48);s.rotateX(-Math.PI/2);const o=s.attributes.position;for(let x=0;x<o.count;x++){const S=o.getX(x),P=o.getZ(x)+10.6;o.setZ(x,P);let _=0;const D=Math.hypot(S,P);D<.72&&(_-=(1-D/.72)*.06);const C=-.68+Math.sin(S*1.15)*.18+Math.cos(S*2.7)*.09;if(P<C){const k=Math.min(1,(C-P)/.72);_-=k*k*.48}if(P>2.2){const k=(P-2.2)/18;_+=k*k*3.8+k*.45}if(Math.abs(S)>5&&P>-.4){const k=(Math.abs(S)-5)/18;_+=k*k*2.4}_+=Math.sin(S*.9)*Math.cos(P*1.1)*.045,o.setY(x,_)}s.computeVertexNormals();const a=new E({map:t.map,normalMap:t.normalMap,normalScale:new R(1.2,1.2),roughnessMap:t.roughnessMap,roughness:.94,metalness:.02,color:new T("#7a6b5c")}),n=new A(s,a);n.receiveShadow=!0,this.group.add(n),this.disposables.push(s,a);const l=new Be(24,5.2,32,16);l.rotateX(-Math.PI/2),l.translate(0,-.44,-3.1);const h=new E({map:i.map,normalMap:i.normalMap,roughness:.65,color:new T("#202b36")}),r=new A(l,h);this.group.add(r),this.disposables.push(l,h);const u=new Be(26,4.8,56,24);u.rotateX(-Math.PI/2);const c=u.attributes.position;for(let x=0;x<c.count;x++){const S=c.getX(x),P=c.getZ(x)-6.4;c.setZ(x,P);const _=Math.max(0,Math.min(1,(-4.2-P)/4.2));let D=-.34+Math.pow(_,.85)*.92;D+=Math.sin(S*.9+P*1.1)*.06,c.setY(x,D)}u.computeVertexNormals();const d=new E({map:i.map,normalMap:i.normalMap,normalScale:new R(1.4,1.4),roughnessMap:i.roughnessMap,roughness:.78,metalness:.04,color:new T("#5a6b7c")}),p=new A(u,d);p.receiveShadow=!0,this.group.add(p),this.disposables.push(u,d);const m=new Be(52,13,52,24);m.rotateX(-Math.PI/2);const g=m.attributes.position;for(let x=0;x<g.count;x++){const S=g.getX(x),P=g.getZ(x)-13;g.setZ(x,P);const _=Math.max(0,(-6.8-P)/12.2),D=.22+Math.pow(_,1.08)*5.2+Math.sin(S*.45+P*.4)*.22;g.setY(x,D)}m.computeVertexNormals();const w=e.getEnvPBR("forest_leaves",[14,7]),b=new E({map:w.map,normalMap:w.normalMap,roughness:.95,color:new T("#634f40")}),y=new A(m,b);this.group.add(y),this.disposables.push(m,b)}createSculptedRockGeometry(e,t){const i=new qi(1,t),s=i.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o),n=s.getY(o),l=s.getZ(o),h=1+Math.sin(a*2.7+e)*Math.cos(l*2.3+e)*.16+Math.sin(n*3.8-a*2.1+e*1.7)*.09,r=n<0?n*.68:n*.84;s.setXYZ(o,a*h,r*h,l*h)}return i.computeVertexNormals(),i}buildFirePitRing(e,t){const i=e.getEnvPBR("mossy_rock",[2,2]),s=e.getEnvPBR("moss_wood",[2,1]),o=new E({map:i.map,normalMap:i.normalMap,normalScale:new R(1.3,1.3),roughnessMap:i.roughnessMap,roughness:.86,metalness:.03,color:new T("#6b7778")}),a=new E({map:i.map,normalMap:i.normalMap,normalScale:new R(1.35,1.35),roughness:.9,color:new T("#4d6347")});this.disposables.push(o,a);const n=[{pos:[-.52,.06,.18],scale:[.34,.22,.28],rot:[.1,.4,.05],seed:1.2},{pos:[-.88,.1,-.08],scale:[.38,.25,.34],rot:[.05,1.1,-.08],mossy:!0,seed:2.5},{pos:[.58,.08,.14],scale:[.36,.24,.32],rot:[-.08,-.5,.06],seed:3.7},{pos:[.54,.14,-.34],scale:[.32,.26,.28],rot:[.12,.8,-.1],mossy:!0,seed:4.9},{pos:[.04,.02,-.56],scale:[.28,.15,.22],rot:[0,.3,0],seed:6.1},{pos:[-.46,.09,-.44],scale:[.3,.22,.26],rot:[.06,-.7,.04],mossy:!0,seed:7.3},{pos:[-1.45,-.02,-.78],scale:[.42,.2,.34],rot:[.08,.4,0],mossy:!0,seed:10.1},{pos:[1.38,-.01,-.72],scale:[.44,.22,.34],rot:[-.06,-.8,.04],mossy:!0,seed:11.4},{pos:[-2.15,-.04,-.88],scale:[.5,.22,.38],rot:[.05,1.2,0],seed:12.2},{pos:[2.12,-.03,-.86],scale:[.48,.22,.36],rot:[.04,-1.1,0],seed:13.7}];for(const p of n){const m=this.createSculptedRockGeometry(p.seed,t.rockDetail),g=new A(m,p.mossy?a:o);g.position.set(...p.pos),g.scale.set(...p.scale),g.rotation.set(...p.rot),g.castShadow=!0,g.receiveShadow=!0,this.group.add(g),this.disposables.push(m)}const l=new oe(.085,.11,.92,12,8),h=l.attributes.position;for(let p=0;p<h.count;p++){const m=h.getX(p),g=h.getY(p),w=h.getZ(p),b=1+Math.sin(Math.atan2(w,m)*4+g*5)*.09;h.setXYZ(p,m*b,g,w*b+Math.sin(g*2.6)*.03)}l.computeVertexNormals();const r=e.getWoodEndGrainPBR(),u=new E({map:s.map,normalMap:s.normalMap,normalScale:new R(1.5,1.5),roughnessMap:s.roughnessMap,roughness:.95,color:new T("#4d493f")}),c=new E({map:r.map,normalMap:r.normalMap,normalScale:new R(1.4,1.4),roughness:.96,color:new T("#6b5a46")}),d=new A(l,[u,c,c]);d.position.set(-.38,.22,-.4),d.rotation.set(.18,.45,1.28),d.castShadow=!0,d.receiveShadow=!0,this.group.add(d),this.disposables.push(l,u,c)}buildContactAmbientOcclusion(){let e;if(typeof document<"u"){const a=document.createElement("canvas");a.width=128,a.height=128;const n=a.getContext("2d");if(n){const l=n.createRadialGradient(64,64,10.24,64,64,64);l.addColorStop(0,"rgba(4, 5, 7, 0.78)"),l.addColorStop(.55,"rgba(6, 7, 9, 0.38)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),n.fillStyle=l,n.fillRect(0,0,128,128)}e=new ks(a)}else e=new Ct(new Uint8Array([0,0,0,160]),1,1),e.needsUpdate=!0;const t=new Be(1,1);t.rotateX(-Math.PI/2);const i=new Oe({map:e,transparent:!0,depthWrite:!1,opacity:.78,polygonOffset:!0,polygonOffsetFactor:-2});this.disposables.push(e,t,i);const s=[[-.52,.012,.18,.85,.72],[-.88,.012,-.08,.94,.82],[.58,.012,.14,.88,.78],[.54,.012,-.34,.78,.72],[.04,.01,-.56,.68,.58],[-.46,.012,-.44,.75,.68],[0,.018,1.54,1.55,.68],[-.31,.014,.58,.36,.44],[.34,.014,.52,.36,.44]];for(const[o,a,n,l,h]of s){const r=new A(t,i);r.position.set(o,a,n),r.scale.set(l,1,h),r.renderOrder=1,this.group.add(r),this.contactAoMeshCount++}}buildRiverAndFarBankStones(e,t){const i=this.deterministicRand(4242),s=e.getEnvPBR("mossy_rock",[1,1]),o=this.createSculptedRockGeometry(11.3,Math.max(1,t.rockDetail-1)),a=new E({map:s.map,normalMap:s.normalMap,roughness:.36,metalness:.06,color:new T("#4a5c6d")}),n=new E({map:s.map,normalMap:s.normalMap,roughness:.82,metalness:.02,color:new T("#647687")});this.disposables.push(o,a,n);const l=[[-1.55,-2,.34,.18],[-.75,-1.75,.26,.15],[-.2,-2.35,.3,.16],[.62,-1.95,.24,.13],[1.25,-2.4,.36,.19],[2.1,-1.85,.32,.17],[-2.3,-2.65,.4,.22],[.95,-3.15,.28,.15],[-.95,-3.3,.38,.2],[1.85,-3.05,.25,.14],[-1.95,-1.45,.28,.15],[2.75,-2.6,.42,.22]],h=new Se(o,a,l.length),r=new qt;l.forEach(([p,m,g,w],b)=>{r.position.set(p,-.22+w*.35,m),r.scale.set(g*1.18,w,g*.92),r.rotation.set(i()*.2,i()*Math.PI*2,i()*.2),r.updateMatrix(),h.setMatrixAt(b,r.matrix),this.riverRocks.push({x:p,z:m,radius:g})}),h.instanceMatrix.needsUpdate=!0,this.group.add(h);const u=t.tier==="mobile"?95:165,c=new Se(o,n,u),d=new T;for(let p=0;p<u;p++){const m=(i()-.5)*14.5,g=-4.25-i()*3.8,w=Math.max(0,Math.min(1,(-4.2-g)/4.2)),b=-.3+Math.pow(w,.85)*.9,y=.14+i()*.36,x=.08+i()*.18,S=.13+i()*.3;r.position.set(m,b+x*.22,g),r.scale.set(y,x,S),r.rotation.set((i()-.5)*.35,i()*Math.PI*2,(i()-.5)*.35),r.updateMatrix(),c.setMatrixAt(p,r.matrix);const P=.72+i()*.45;d.setRGB(P*.78,P*.87,P*.96),c.setColorAt(p,d)}c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),this.group.add(c)}buildFallenLeaves(e){const t=this.deterministicRand(9191),i=new ti,s=new Float32Array([0,.004,-.042,-.024,.009,-.006,.024,.009,-.006,-.016,.004,.022,.016,.004,.022,0,0,.042]);i.setAttribute("position",new xt(s,3)),i.setIndex([0,1,2,1,3,2,2,3,4,3,5,4]),i.computeVertexNormals();const o=new E({roughness:.92,metalness:0,side:ot,color:new T("#6b482e")});this.disposables.push(i,o);const a=new Se(i,o,e.leafCount),n=new qt,l=new T;for(let h=0;h<e.leafCount;h++){const r=t()*Math.PI*2,u=.72+t()*2.4,c=Math.cos(r)*u*1.4,d=Math.sin(r)*u*.85+.45;if(d<-.75)n.scale.set(0,0,0);else{n.position.set(c,.012+t()*.014,d),n.rotation.set((t()-.5)*.25,t()*Math.PI*2,(t()-.5)*.25);const m=.6+t()*.75;n.scale.set(m,m,m)}n.updateMatrix(),a.setMatrixAt(h,n.matrix);const p=t();l.setRGB(.32+p*.26,.19+p*.16,.1+p*.08),a.setColorAt(h,l)}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),this.group.add(a)}buildDuskForestBackdrop(){const e=this.deterministicRand(777),t=new oe(.075,.16,5.2,7),i=new Mt(1.32,2.3,8),s=new Mt(1.04,2.1,8),o=new Mt(.72,1.9,8),a=new E({color:new T("#191716"),roughness:.96}),n=new E({color:new T("#0f1b1d"),roughness:.94});this.disposables.push(t,i,s,o,a,n);const l=34,h=28,r=l+h,u=new Se(t,a,r),c=new Se(i,n,r),d=new Se(s,n,r),p=new Se(o,n,r),m=new qt,g=(w,b,y,x,S)=>{const P=.85+e()*.65,_=e()*Math.PI*2,D=(e()-.5)*.05,C=(e()-.5)*.05;m.position.set(b,y+2.1*S,x),m.rotation.set(D,_,C),m.scale.set(.8+e()*.5,S,.8+e()*.5),m.updateMatrix(),u.setMatrixAt(w,m.matrix),m.scale.set(P,S,P),m.position.set(b,y+2.8*S,x),m.updateMatrix(),c.setMatrixAt(w,m.matrix),m.rotation.set(D,_+.6,C),m.position.set(b,y+4*S,x),m.updateMatrix(),d.setMatrixAt(w,m.matrix),m.rotation.set(D,_+1.2,C),m.position.set(b,y+5.1*S,x),m.updateMatrix(),p.setMatrixAt(w,m.matrix)};for(let w=0;w<l;w++){const b=(w/(l-1)-.5)*30+(e()-.5)*1.1,y=-9-e()*7.5,x=Math.max(0,(-7.8-y)/10.5),S=.4+Math.pow(x,1.15)*4.2;g(w,b,S,y,.8+e()*.9)}for(let w=0;w<h;w++){const b=l+w,y=w/(h-1)*Math.PI*1.12-Math.PI*.06,x=5.4+e()*7.5,S=Math.cos(y)*x*1.35,P=1.6+Math.sin(y)*x,_=Math.max(0,(P-2.2)/18),D=_*_*3.8+_*.45;g(b,S,D,P,.85+e()*.85)}u.instanceMatrix.needsUpdate=!0,c.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,this.group.add(u,c,d,p)}dispose(){for(const e of this.disposables)e.dispose()}}const _t=12,Oo=`
  uniform float uTime;
  uniform mat4 uTextureMatrix;
  varying vec3 vWorldPos;
  varying vec4 vReflectUv;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Gentle rushing stream surface displacement
    float wave1 = sin(pos.x * 2.2 - uTime * 3.1 + pos.z * 1.4) * 0.016;
    float wave2 = cos(pos.x * 4.1 - uTime * 4.6 - pos.z * 2.9) * 0.009;
    pos.y += wave1 + wave2;

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    vReflectUv = uTextureMatrix * worldPosition;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,Wo=`
  precision highp float;

  uniform sampler2D uNormalMap;
  uniform sampler2D uPlanarReflection;
  uniform float uPlanarStrength;
  uniform float uTime;
  uniform vec3 uFirePos;
  uniform float uFireIntensity;
  uniform vec3 uFireColor;
  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform vec3 uSkyHorizonColor;
  uniform vec3 uSkyZenithColor;
  uniform vec3 uRockData[${_t}];
  uniform int uRockCount;

  varying vec3 vWorldPos;
  varying vec4 vReflectUv;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.1;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    // High-frequency dual-layer flowing mountain stream normals (rushing left-to-right!)
    vec2 flowUv1 = vWorldPos.xz * vec2(1.05, 1.35) + vec2(-uTime * 0.72, uTime * 0.07);
    vec2 flowUv2 = vWorldPos.xz * vec2(1.95, 2.35) + vec2(-uTime * 1.12, -uTime * 0.11);

    vec3 n1 = texture2D(uNormalMap, flowUv1).xyz * 2.0 - 1.0;
    vec3 n2 = texture2D(uNormalMap, flowUv2).xyz * 2.0 - 1.0;
    vec3 combinedN = normalize(vec3((n1.x + n2.x) * 0.65, 1.0, (n1.y + n2.y) * 0.65));

    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 R = reflect(-V, combinedN);

    // Physically based Schlick Fresnel
    float ndotv = max(0.0, dot(combinedN, V));
    float fresnel = 0.05 + 0.72 * pow(1.0 - ndotv, 4.0);

    // Clearer moonlit mountain stream water depth
    vec3 deepWater = vec3(0.016, 0.026, 0.038);
    vec3 shallowWater = vec3(0.038, 0.052, 0.062);
    float bankDist = min(abs(vWorldPos.z + 1.02), abs(vWorldPos.z + 4.45));
    float shallowMask = 1.0 - smoothstep(0.0, 0.78, bankDist);
    vec3 waterBase = mix(deepWater, shallowWater, shallowMask);

    // Real-Time Planar Reflection sampled with flowing-water normal distortion!
    vec2 projUv = vReflectUv.xy / max(0.0001, vReflectUv.w);
    vec2 distortedUv = clamp(projUv + combinedN.xz * 0.038, vec2(0.002), vec2(0.998));
    vec3 planarCol = texture2D(uPlanarReflection, distortedUv).rgb;

    float skyGrad = clamp(R.y * 0.8 + 0.2, 0.0, 1.0);
    vec3 skyReflect = mix(uSkyHorizonColor * 0.62, uSkyZenithColor * 0.55, skyGrad);
    vec3 envReflect = mix(skyReflect, planarCol, clamp(uPlanarStrength, 0.0, 1.0));

    // 1. REAL-TIME ANGLE-DEPENDENT BONFIRE REFLECTION glinting across dark rushing ripples!
    vec3 toFire = uFirePos - vWorldPos;
    float fireDist = length(toFire);
    vec3 L = toFire / max(0.001, fireDist);
    vec3 H = normalize(L + V);

    float attenuation = 1.0 / (1.0 + 0.2 * fireDist * fireDist);
    float specSharp = min(2.0, pow(max(0.0, dot(combinedN, H)), 64.0) * 2.7);
    float specBroad = pow(max(0.0, dot(combinedN, H)), 14.0) * 0.42;
    float fireDiffuse = max(0.0, dot(combinedN, L)) * 0.05;
    vec3 fireReflection = uFireColor * uFireIntensity * attenuation * (specSharp + specBroad + fireDiffuse);

    // 2. SUBTLE GOLDEN FULL-MOON REFLECTION PATH positioned off to the left (never overpowers orange fire reflections!)
    vec3 M = normalize(uMoonDir);
    vec3 Hm = normalize(M + V);
    float moonGlint = min(1.0, pow(max(0.0, dot(combinedN, Hm)), 125.0) * 1.1);
    float moonShimmer = pow(max(0.0, dot(combinedN, Hm)), 24.0) * 0.13;
    float moonRippleDiff = max(0.0, dot(combinedN, M)) * 0.08;
    vec3 moonReflection = uMoonColor * (moonGlint + moonShimmer + moonRippleDiff);

    // Crisp frothy whitewater rapids & foam streaks catching BOTH golden moonlight & warm firelight!
    vec2 foamFlow1 = vWorldPos.xz * vec2(2.1, 3.3) + vec2(-uTime * 1.95, sin(vWorldPos.x * 1.9 + vWorldPos.z * 2.2) * 0.28);
    vec2 foamFlow2 = vWorldPos.xz * vec2(4.6, 6.2) + vec2(-uTime * 2.9, -cos(vWorldPos.x * 2.8) * 0.18);
    float f1 = fbm(foamFlow1);
    float f2 = fbm(foamFlow2);
    float froth = pow(smoothstep(0.54, 0.86, f1 * 0.62 + f2 * 0.48), 1.95);

    float foam = 0.0;
    float rapidZone = smoothstep(0.4, -1.9, vWorldPos.x) * smoothstep(-3.65, -1.95, vWorldPos.z) * smoothstep(-1.2, -1.75, vWorldPos.z);
    foam += rapidZone * froth * 0.9;

    // Wake turbulence immediately downstream of each half-submerged river boulder
    for (int i = 0; i < ${_t}; i++) {
      if (i >= uRockCount) break;
      vec3 rk = uRockData[i];
      vec2 rel = vWorldPos.xz - rk.xy;
      float wakeX = rel.x > 0.0 ? rel.x * 0.52 : rel.x * 1.65;
      float wakeDist = length(vec2(wakeX, rel.y * 1.55));
      float ring = smoothstep(rk.z * 1.82, rk.z * 0.84, wakeDist);
      foam += ring * smoothstep(0.38, 0.82, f2 * 0.65 + ring * 0.38) * 0.65;
    }

    float farShallow = 1.0 - smoothstep(0.0, 0.72, abs(vWorldPos.z + 4.35));
    foam += farShallow * froth * 0.24;
    foam = clamp(foam, 0.0, 0.86);

    vec3 foamMoonlit = vec3(0.56, 0.58, 0.54) * (0.72 + moonRippleDiff * 1.4);
    vec3 foamLit = foamMoonlit + uFireColor * uFireIntensity * attenuation * 0.45;

    // Blend deep stream water with real-time distorted planar reflection via Fresnel + crisp fire/moonlight glints
    vec3 color = mix(waterBase, envReflect, clamp(0.18 + fresnel * 0.72, 0.0, 0.88)) + fireReflection + moonReflection;
    color = mix(color, foamLit, foam * 0.74);

    float bankJitter = (f1 - 0.5) * 0.28;
    float edgeFade = smoothstep(-0.88 + bankJitter, -1.24 + bankJitter, vWorldPos.z) *
                     smoothstep(-4.85 + bankJitter, -4.18 + bankJitter, vWorldPos.z);
    gl_FragColor = vec4(color, clamp(0.94 + foam * 0.06, 0.0, 1.0) * edgeFade);
  }
`,Go=new ye().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Di=new v,gt=new v,vt=new v,Ei=new si(new v(0,1,0),.22);class Uo{mesh;reflectionTarget;virtualCamera=new Ni;planarReflectionActive=!1;waterLevelY=-.22;textureMatrix=new ye;uniforms;constructor(e,t,i){const s=e.getWaterNormals();s.wrapS=Me,s.wrapT=Me;const[o,a]=t.planarReflectionSize;this.reflectionTarget=new Ce(o,a,{minFilter:de,magFilter:de,type:ke,depthBuffer:!0});const n=[];for(let r=0;r<_t;r++){const u=i[r];n.push(u?new v(u.x,u.z,u.radius):new v(99,99,.01))}this.uniforms={uNormalMap:{value:s},uPlanarReflection:{value:this.reflectionTarget.texture},uPlanarStrength:{value:0},uTextureMatrix:{value:this.textureMatrix},uTime:{value:0},uFirePos:{value:new v(0,.55,0)},uFireIntensity:{value:1},uFireColor:{value:new T("#ff8c2e")},uMoonDir:{value:new v(-.72,.34,-.6).normalize()},uMoonColor:{value:new T("#ffdf96")},uSkyHorizonColor:{value:new T("#4a3c29")},uSkyZenithColor:{value:new T("#131926")},uRockData:{value:n},uRockCount:{value:Math.min(_t,i.length)}};const l=new Be(24,4.1,t.waterSegments,Math.round(t.waterSegments*.35));l.rotateX(-Math.PI/2);const h=new j({vertexShader:Oo,fragmentShader:Wo,uniforms:this.uniforms,transparent:!0,depthWrite:!1});this.mesh=new A(l,h),this.mesh.position.set(0,this.waterLevelY,-2.85),this.mesh.renderOrder=2}renderPlanarReflection(e,t,i){if(i.position.y<=this.waterLevelY+.03)return;this.virtualCamera.fov=i.fov,this.virtualCamera.aspect=i.aspect,this.virtualCamera.near=i.near,this.virtualCamera.far=i.far,this.virtualCamera.updateProjectionMatrix();const s=h=>2*this.waterLevelY-h;this.virtualCamera.position.set(i.position.x,s(i.position.y),i.position.z),i.getWorldDirection(Di),gt.copy(i.position).add(Di),gt.y=s(gt.y),vt.set(0,1,0).applyQuaternion(i.quaternion),vt.y=-vt.y,this.virtualCamera.up.copy(vt),this.virtualCamera.lookAt(gt),this.virtualCamera.updateMatrixWorld(!0),this.textureMatrix.copy(Go),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse);const o=e.getRenderTarget(),a=e.shadowMap.autoUpdate,n=e.clippingPlanes,l=e.localClippingEnabled;this.mesh.visible=!1,e.shadowMap.autoUpdate=!1,Ei.constant=-this.waterLevelY+.01,e.clippingPlanes=[Ei],e.localClippingEnabled=!0,e.setRenderTarget(this.reflectionTarget),e.clear(),e.render(t,this.virtualCamera),e.setRenderTarget(o),e.shadowMap.autoUpdate=a,e.clippingPlanes=n,e.localClippingEnabled=l,this.mesh.visible=!0,this.uniforms.uPlanarStrength.value=.84,this.planarReflectionActive=!0}update(e,t,i,s,o,a){this.uniforms.uTime.value=e,this.uniforms.uFirePos.value.copy(t),this.uniforms.uFireIntensity.value=i,this.uniforms.uFireColor.value.copy(s),o&&this.uniforms.uMoonDir.value.copy(o),a&&this.uniforms.uMoonColor.value.copy(a)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.reflectionTarget.dispose()}}const No=`
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ho=`
  precision highp float;
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  uniform vec2 uWind;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    // Silky-smooth radial Gaussian falloff so volumetric firelight halo has ZERO hard geometric edges from any 360° angle!
    float ndv = abs(dot(normalize(vNormalW), V));
    float radialSoft = pow(clamp(ndv, 0.0, 1.0), 3.1);

    // Subtle rising illuminated mist / atmospheric dust motes swirling upward in firelight
    vec2 mistUv = vec2(vWorldPos.x * 1.4 - uWind.x * uTime * 0.25, vWorldPos.y * 1.5 - uTime * 0.35);
    float mist = 0.68 + 0.32 * noise(mistUv * 2.2 + vec2(vWorldPos.z * 1.3, 0.0));

    float heightFade = smoothstep(0.02, 0.32, vUv.y) * (1.0 - smoothstep(0.55, 0.98, vUv.y));
    float alpha = radialSoft * heightFade * mist * clamp(uIntensity, 0.0, 1.6) * 0.135;
    gl_FragColor = vec4(uColor * (0.92 + 0.28 * mist), alpha);
  }
`,qo=`
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,jo=`
  precision highp float;
  uniform float uTime;
  uniform vec3 uMoonColor;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorldPos);
    float edgeSoft = pow(clamp(abs(dot(normalize(vNormalW), V)), 0.0, 1.0), 2.8);

    // Soft longitudinal god-ray beam attenuation + drifting valley mist curtains
    float beamFade = smoothstep(0.04, 0.28, vUv.y) * (1.0 - smoothstep(0.58, 0.96, vUv.y));
    float rayStripes = 0.72 + 0.28 * sin(vUv.x * 18.84 + uTime * 0.15);
    float mist = 0.6 + 0.4 * noise(vec2(vUv.x * 5.0 - uTime * 0.08, vUv.y * 3.0 + uTime * 0.04));

    float alpha = edgeSoft * beamFade * rayStripes * mist * 0.048;
    gl_FragColor = vec4(uMoonColor, alpha);
  }
`;class Zo{group=new H;fireHaloMesh;moonRayMeshes=[];fireUniforms={uTime:{value:0},uIntensity:{value:1},uColor:{value:new T("#ff8e38")},uWind:{value:new R(.2,.1)}};moonUniforms={uTime:{value:0},uMoonColor:{value:new T("#ffe09a")}};constructor(e){const t=new Ie(1.45,28,20);t.scale(1,1.35,1),t.translate(0,.95,0);const i=new j({vertexShader:No,fragmentShader:Ho,uniforms:this.fireUniforms,transparent:!0,depthWrite:!1,blending:xe,side:Rs});this.fireHaloMesh=new A(t,i),this.fireHaloMesh.position.set(0,.08,0),this.fireHaloMesh.renderOrder=6,this.group.add(this.fireHaloMesh);const s=e.clone().normalize(),o=new ae().setFromUnitVectors(new v(0,1,0),s),a=[{pos:[-5.8,3.1,-5.8],topR:.9,botR:2.35,h:9.5},{pos:[-3.4,2.8,-7.2],topR:.75,botR:1.95,h:8.8}];for(const n of a){const l=new oe(n.topR,n.botR,n.h,20,1,!0),h=new j({vertexShader:qo,fragmentShader:jo,uniforms:this.moonUniforms,transparent:!0,depthWrite:!1,blending:xe,side:ot}),r=new A(l,h);r.position.set(...n.pos),r.quaternion.copy(o),r.renderOrder=5,this.moonRayMeshes.push(r),this.group.add(r)}}update(e,t,i,s,o){this.fireUniforms.uTime.value=e,this.moonUniforms.uTime.value=e;const a=s.phase==="extinguished"?0:s.intensity*.95+s.keroseneFuel*.7+s.blowBoost*.45;this.fireUniforms.uIntensity.value=a,this.fireUniforms.uColor.value.copy(i),this.fireUniforms.uWind.value.set(o.dirX*o.strength,o.dirZ*o.strength),this.fireHaloMesh.visible=a>.02,this.fireHaloMesh.position.set(t.x,Math.max(.05,t.y-.38),t.z);const n=.85+Math.min(.65,s.fireSpreadX*.65+a*.2),l=.8+Math.min(.75,a*.45);this.fireHaloMesh.scale.set(n,l,n)}dispose(){this.fireHaloMesh.geometry.dispose(),this.fireHaloMesh.material.dispose();for(const e of this.moonRayMeshes)e.geometry.dispose(),e.material.dispose()}}const Xo=`
  varying vec3 vWorldPos;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Yo=`
  precision highp float;

  uniform sampler2D fireTex;
  uniform float uFlowPhase;
  uniform float uJitterTime;
  uniform float seed;
  uniform mat4 invModelMatrix;
  uniform vec3 scale;
  uniform vec4 noiseScale;
  uniform float magnitude;
  uniform float lacunarity;
  uniform float gain;

  uniform float uIntensity;
  uniform float uKerosene;
  uniform float uBlowStrength;
  uniform vec2 uWind;
  uniform vec2 uBlowDir;

  varying vec3 vWorldPos;

  // Ashima 3D Simplex Noise (from typeWolffo/THREE.Fire)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // Smooth signed FBM (retains fine VDB filament curls without harsh ridge gaps)
  float fbm(vec3 p) {
    float sum = 0.0;
    float amp = 0.52;
    float freq = 1.0;
    for (int i = 0; i < OCTAVES; i++) {
      sum += snoise(p * freq) * amp;
      freq *= lacunarity;
      amp *= gain;
    }
    return sum;
  }

  vec2 intersectBox(vec3 ro, vec3 rd) {
    vec3 invR = 1.0 / rd;
    vec3 t0 = (-0.5 - ro) * invR;
    vec3 t1 = ( 0.5 - ro) * invR;
    vec3 tmin = min(t0, t1);
    vec3 tmax = max(t0, t1);
    float tNear = max(max(tmin.x, tmin.y), tmin.z);
    float tFar  = min(min(tmax.x, tmax.y), tmax.z);
    return vec2(max(tNear, 0.0), tFar);
  }

  /**
   * Evaluates continuous VDB fire & smoke field at local box point lp in [-0.5, 0.5]^3.
   * Returns vec3(fireDensity, temperature, smokeDensity).
   */
  vec3 sampleVdbField(vec3 lp) {
    float h = clamp(lp.y + 0.5, 0.0, 1.0);
    vec2 xz = lp.xz * 2.0; // [-1, 1]

    // Wind & oxygen blowpipe gently lean the continuous column smoothly with height
    vec2 bend = uWind * (0.42 * h * h) + uBlowDir * (uBlowStrength * 0.55 * pow(h, 1.15));
    xz -= bend;

    float power = clamp(uIntensity * 0.8 + uKerosene * 0.35 + uBlowStrength * 0.28, 0.0, 1.35);
    // uFlowPhase is monotonically integrated on CPU (∫ speed(t) dt):
    // GUARANTEED smooth upward bottom-to-top rise — NEVER freezes, spikes, or reverses!
    float tFlow = seed + uFlowPhase;

    // Step 1: Rolling 3D Turbulent Curl Domain Warping (isotropic vertical/horizontal scales so
    // flame tongues & rising smoke billow in organic VDB vortices — ZERO vertical streaking!)
    vec3 warpCoord = vec3(xz.x * 2.4, h * 2.9 - tFlow * 1.65, xz.y * 2.4);
    float wx = fbm(warpCoord);
    float wz = fbm(warpCoord + vec3(5.3, 1.9, 8.1));
    float wy = fbm(warpCoord * 1.2 + vec3(2.7, -tFlow * 0.6, 4.4));

    // Rolling S-curve vortex curl grows smoothly upward so flames & smoke billow laterally like real VDB!
    float warpAmt = (0.16 + 0.62 * pow(h, 0.85)) * magnitude * 0.72;
    vec2 warpedXZ = xz + vec2(wx, wz) * warpAmt;
    float warpedH = h + wy * 0.22 * smoothstep(0.0, 0.35, h);

    // Step 2: Continuous billowing teardrop flame volume (wide incandescent base -> curling tongues)
    float r = length(warpedXZ);
    // Isotropic high-frequency rolling eddy turbulence (vertical freq >= horizontal freq eliminates streaks!)
    vec3 fineCoord = vec3(warpedXZ.x * 3.6, warpedH * 4.8 - tFlow * 2.6, warpedXZ.y * 3.6);
    float fineFbm = fbm(fineCoord);
    float microCurl = snoise(fineCoord * 2.0 + vec3(wx * 1.4, -tFlow * 1.8, wz * 1.4)) * 0.5 + 0.5;

    // Continuous vertical flame envelope: stays lush at logs, curls organically into tapering flame tips
    float flameHeightLimit = mix(0.38, 0.68, clamp(power, 0.0, 1.0));
    float hRatio = clamp(warpedH / max(0.25, flameHeightLimit), 0.0, 1.35);

    // Wide organic coal-hugging base flare matching VDB reference
    float baseFlare = 0.28 * exp(-hRatio * 4.8);
    float columnRadius = (0.52 + baseFlare) * pow(max(0.0, 1.0 - hRatio * 0.88), 0.78);
    float radialField = (columnRadius - r) + fineFbm * (0.24 + 0.14 * hRatio);

    float verticalLife = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(flameHeightLimit * 0.44, flameHeightLimit * 1.05, warpedH));
    float fireDensity = smoothstep(-0.04, 0.36, radialField) * verticalLife;

    // Fine rolling VDB texture detail
    fireDensity *= mix(0.62, 1.38, microCurl * 0.6 + (fineFbm * 0.5 + 0.5) * 0.4);
    fireDensity = clamp(fireDensity, 0.0, 1.0);

    float coreProximity = exp(-r * r * 3.4) * exp(-hRatio * 1.5);
    float temperature = clamp(
      fireDensity * (0.48 + coreProximity * 0.92 + microCurl * 0.24) + uBlowStrength * 0.28 + uKerosene * 0.18,
      0.0,
      1.35
    );

    // Step 3: Rolling Billowing VDB Smoke Plume seamlessly curling above the cooling flame tips!
    vec2 smokeXZ = warpedXZ + vec2(wx, wz) * (0.32 * h);
    float smokeR = length(smokeXZ);
    float smokeRadius = mix(0.38, 0.78, h);
    float smokeRadial = smoothstep(smokeRadius, smokeRadius * 0.1, smokeR - fineFbm * 0.32);
    float smokeVertical = smoothstep(0.22, 0.54, h) * smoothstep(1.0, 0.68, h);
    float smokeWisp = smoothstep(-0.14, 0.48, fineFbm * 0.68 + (microCurl - 0.5) * 0.62);
    float smokeDensity = smokeRadial * smokeVertical * smokeWisp * (0.38 + uKerosene * 0.35);

    // Soft outer box margin fade so volume never clips sharply against bounding cube walls
    float boxFade = smoothstep(0.98, 0.72, length(lp.xz * 2.0)) * smoothstep(1.0, 0.86, h);
    return vec3(fireDensity * boxFade, temperature, smokeDensity * boxFade);
  }

  // Physically inspired blackbody campfire ramp (deep ember red -> vivid orange -> golden amber -> bright yellow-white core)
  vec3 blackbodyFire(float temp) {
    vec3 cDarkRed  = vec3(0.42, 0.03, 0.002);
    vec3 cCrimson  = vec3(0.98, 0.16, 0.008);
    vec3 cOrange   = vec3(1.38, 0.42, 0.025);
    vec3 cGold     = vec3(1.62, 0.86, 0.14);
    vec3 cCore     = mix(vec3(1.85, 1.52, 0.78), vec3(2.1, 1.92, 1.45), clamp(uBlowStrength * 0.75 + uKerosene * 0.3, 0.0, 1.0));

    vec3 col = mix(cDarkRed, cCrimson, smoothstep(0.05, 0.28, temp));
    col = mix(col, cOrange, smoothstep(0.28, 0.56, temp));
    col = mix(col, cGold, smoothstep(0.56, 0.86, temp));
    col = mix(col, cCore, smoothstep(0.86, 1.18, temp));
    return col;
  }

  void main() {
    if (uIntensity <= 0.008) {
      discard;
    }

    vec3 ro = (invModelMatrix * vec4(cameraPosition, 1.0)).xyz;
    vec3 targetLocal = (invModelMatrix * vec4(vWorldPos, 1.0)).xyz;
    vec3 rd = normalize(targetLocal - ro);

    vec2 hit = intersectBox(ro, rd);
    if (hit.x >= hit.y) {
      discard;
    }

    float tStart = hit.x;
    float tEnd = hit.y;
    float marchDist = tEnd - tStart;
    float stepSize = marchDist / float(ITERATIONS);

    // Blue-noise-like sub-step dither eliminates slice banding smoothly
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uJitterTime * 9.1) * 43758.5453);
    float t = tStart + jitter * stepSize * 0.5;

    vec3 accumLight = vec3(0.0);
    float transmittance = 1.0;
    float intensityVis = smoothstep(0.0, 0.24, uIntensity);

    for (int i = 0; i < ITERATIONS; i++) {
      if (transmittance < 0.02) break;

      vec3 lp = ro + rd * t;
      vec3 field = sampleVdbField(lp);
      float fireD = field.x * intensityVis;
      float temp = field.y;
      float smokeD = field.z * intensityVis;

      if (fireD > 0.003 || smokeD > 0.003) {
        float h = clamp(lp.y + 0.5, 0.0, 1.0);

        // Beer-Lambert volumetric extinction (fire core + upper smoke absorption)
        float sigmaT = fireD * 6.8 + smokeD * 2.4;
        float stepTrans = exp(-sigmaT * stepSize);

        // Emission: incandescent blackbody fire + smoke warmly under-lit by the bonfire glow!
        vec3 fireEmit = blackbodyFire(temp) * fireD * 7.4;
        // Smoke catches warm fiery amber illumination near the flames and cools to dusky slate higher up
        float fireUnderLight = exp(-max(0.0, h - 0.25) * 3.4);
        vec3 smokeCol = mix(vec3(0.16, 0.17, 0.21), vec3(0.72, 0.34, 0.12), fireUnderLight);
        vec3 smokeEmit = smokeCol * smokeD * 2.2;

        // Exact analytical integration over the step segment
        vec3 stepContrib = (fireEmit + smokeEmit) * ((1.0 - stepTrans) / max(0.0001, sigmaT));
        accumLight += transmittance * stepContrib;
        transmittance *= stepTrans;
      }

      t += stepSize;
    }

    float finalAlpha = clamp(1.0 - transmittance, 0.0, 0.99);
    if (finalAlpha < 0.01) {
      discard;
    }

    // Premultiplied-equivalent compositing cleanly compatible with Three.js NormalBlending
    gl_FragColor = vec4(accumLight / max(0.03, finalAlpha), finalAlpha);
  }
`;class Kt{mesh;uniforms;flowPhase=0;jitterTime=0;smoothedSpeedMul=1;baseSpeed;constructor(e){const t=new ei(1,1,1),i=e.noiseScale??[1.15,2.2,1.15,.45];this.baseSpeed=i[3]*1.18,e.fireTex.magFilter=de,e.fireTex.minFilter=de,e.fireTex.wrapS=St,e.fireTex.wrapT=St,this.uniforms={fireTex:{value:e.fireTex},uFlowPhase:{value:0},uJitterTime:{value:0},seed:{value:e.seed??Math.random()*19.19},invModelMatrix:{value:new ye},scale:{value:new v(1,1,1)},noiseScale:{value:new As(...i)},magnitude:{value:e.magnitude??1.25},lacunarity:{value:2.08},gain:{value:.48},uIntensity:{value:.85},uKerosene:{value:0},uBlowStrength:{value:0},uWind:{value:new R(.2,-.1)},uBlowDir:{value:new R(0,-1)}};const s=new j({defines:{ITERATIONS:String(e.iterations??32),OCTAVES:String(e.octaves??3)},uniforms:this.uniforms,vertexShader:Xo,fragmentShader:Yo,transparent:!0,depthWrite:!1,depthTest:!0,side:oi,blending:_e});this.mesh=new A(t,s),this.mesh.renderOrder=12}getFlowPhase(){return this.flowPhase}update(e){const t=Math.max(0,Math.min(e,.05)),i=Math.max(0,Math.min(1.2,this.uniforms.uKerosene.value)),s=Math.max(0,Math.min(1,this.uniforms.uBlowStrength.value)),o=1+i*.42+s*.58,a=1-Math.exp(-t*4.5);if(this.smoothedSpeedMul+=(o-this.smoothedSpeedMul)*a,this.flowPhase+=t*this.baseSpeed*this.smoothedSpeedMul,this.jitterTime=(this.jitterTime+t)%60,this.uniforms.uFlowPhase.value=this.flowPhase,this.uniforms.uJitterTime.value=this.jitterTime,this.uniforms.uIntensity.value<=.008){this.mesh.visible=!1;return}this.mesh.visible=!0,this.mesh.updateMatrixWorld(),this.uniforms.invModelMatrix.value.copy(this.mesh.matrixWorld).invert(),this.uniforms.scale.value.copy(this.mesh.scale)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const Ko=`
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Qo=`
  precision highp float;
  varying vec2 vUv;
  varying vec3 vPos;

  uniform float uTime;
  uniform float uEmberHeat;
  uniform float uBlowBoost;
  uniform float uAshLevel;
  uniform float uWetness;
  uniform vec2 uFireCenter;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.07;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float r = length(centered);
    if (r > 1.0) discard;

    float coreDist = length(vPos.xz - uFireCenter);
    float heatMask = smoothstep(0.46, 0.03, coreDist);

    float n1 = fbm(vUv * 18.0);
    float n2 = fbm(vUv * 34.0 + vec2(uTime * 0.07, -uTime * 0.05));
    float cracks = smoothstep(0.44, 0.74, n1 * 0.6 + n2 * 0.5);

    float pulse = 0.8 + 0.2 * sin(uTime * 2.6 + n1 * 10.0) + uBlowBoost * 0.65;
    float ember = cracks * heatMask * uEmberHeat * pulse * (1.0 - uWetness * 0.94);

    vec3 darkChar = vec3(0.03, 0.026, 0.024);
    vec3 greyAsh = vec3(0.24, 0.23, 0.22);
    vec3 wetSoot = vec3(0.015, 0.017, 0.02);
    float ashMask = smoothstep(0.36, 0.84, n1) * (0.3 + uAshLevel * 0.65);
    vec3 baseCol = mix(darkChar, greyAsh, ashMask);
    baseCol = mix(baseCol, wetSoot, uWetness * 0.82);

    vec3 glowDeep = vec3(1.1, 0.14, 0.01);
    vec3 glowMid = vec3(2.0, 0.62, 0.06);
    vec3 glowHot = vec3(2.9, 2.0, 1.0);
    vec3 emberCol = mix(glowDeep, glowMid, smoothstep(0.14, 0.62, ember));
    emberCol = mix(emberCol, glowHot, smoothstep(0.62, 1.32, ember));

    vec3 finalCol = baseCol + emberCol * ember;
    float alpha = smoothstep(1.0, 0.55, r);
    gl_FragColor = vec4(finalCol, alpha);
  }
`;class $o{group=new H;campfireScanLoaded=!1;fires=[];fireSpecs=[];sideFires=[];sideFireHeat=[0,0];sideFirePos=[new v(-.48,.35,.05),new v(.48,.35,.05)];coalMesh;coalMaterial;scanGroup=new H;scanUniforms={uEmberHeat:{value:.8},uBlowBoost:{value:0},uWetness:{value:0},uTime:{value:0},uFireCenter:{value:new v(0,.08,0)}};constructor(e,t,i){const s=t.getRaymarchFireTexture(),o=i.tier==="mobile"?24:i.tier==="medium"?32:40,a=new Kt({fireTex:s,iterations:o,octaves:i.tier==="mobile"?2:3,noiseScale:[1.1,2,1.1,.58],magnitude:1.22,seed:2.31});if(this.group.add(a.mesh),this.fires.push(a),this.fireSpecs.push({basePos:new v(0,.52,0),baseScale:new v(.86,1.12,.86),intensityMul:1}),i.secondaryFireVolumes>=1){const h=new Kt({fireTex:s,iterations:Math.max(18,o-12),octaves:2,noiseScale:[1.35,2.2,1.35,.72],magnitude:1.18,seed:9.47});this.group.add(h.mesh),this.fires.push(h),this.fireSpecs.push({basePos:new v(-.11,.34,.06),baseScale:new v(.44,.74,.44),intensityMul:.78})}for(let h=0;h<2;h++){const r=new Kt({fireTex:s,iterations:Math.max(16,o-16),octaves:2,noiseScale:[1.3,2.3,1.3,.68],magnitude:1.24,seed:17.5+h*8.3});r.uniforms.uIntensity.value=0,r.mesh.visible=!1,this.group.add(r.mesh),this.sideFires.push(r)}this.group.add(this.scanGroup),this.loadCampfireScan();const n=new ji(.48,36);n.rotateX(-Math.PI/2);const l=n.attributes.position;for(let h=0;h<l.count;h++){const r=l.getX(h),u=l.getZ(h),c=Math.hypot(r,u),d=Math.max(0,1-c/.48),p=Math.sin(r*20)*Math.cos(u*18)*.01;l.setY(h,d*d*.068+p*d)}n.computeVertexNormals(),this.coalMaterial=new j({vertexShader:Ko,fragmentShader:Qo,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uEmberHeat:{value:.8},uBlowBoost:{value:0},uAshLevel:{value:.22},uWetness:{value:0},uFireCenter:{value:new R(0,0)}}}),this.coalMesh=new A(n,this.coalMaterial),this.coalMesh.position.y=.032,this.coalMesh.receiveShadow=!0,this.group.add(this.coalMesh)}loadCampfireScan(){new Pt().load(ee("models/campfire_scan.glb"),t=>{const i=t.scene,s=new Tt().setFromObject(i),o=new v,a=new v;s.getSize(o),s.getCenter(a);const l=1.08/Math.max(o.x,o.z,.001);i.scale.setScalar(l),i.position.set(-a.x*l,-s.min.y*l-.015,-a.z*l),i.traverse(h=>{if(h.isMesh){const r=h;r.castShadow=!0,r.receiveShadow=!0;const u=Array.isArray(r.material)?r.material:[r.material];for(const c of u)c instanceof E&&(c.roughness=.94,c.metalness=.02,this.injectAshEmberGlow(c))}}),this.scanGroup.add(i),this.campfireScanLoaded=!0},void 0,()=>{})}injectAshEmberGlow(e){const t=this.scanUniforms;e.onBeforeCompile=i=>{i.uniforms.uEmberHeat=t.uEmberHeat,i.uniforms.uBlowBoost=t.uBlowBoost,i.uniforms.uWetness=t.uWetness,i.uniforms.uTime=t.uTime,i.uniforms.uFireCenter=t.uFireCenter,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vScanWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vScanWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vScanWorldPos;
          uniform float uEmberHeat;
          uniform float uBlowBoost;
          uniform float uWetness;
          uniform float uTime;
          uniform vec3 uFireCenter;`).replace("#include <color_fragment>",`#include <color_fragment>
          diffuseColor.rgb *= (1.0 - uWetness * 0.45);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float dCore = length(vScanWorldPos.xz - uFireCenter.xz);
          float mask = smoothstep(0.38, 0.04, dCore);
          float shimmer = 0.8 + 0.2 * sin(uTime * 3.1 + vScanWorldPos.x * 22.0 + vScanWorldPos.z * 19.0);
          float e = mask * uEmberHeat * (0.65 + uBlowBoost * 0.9) * shimmer * (1.0 - uWetness * 0.95);
          totalEmissiveRadiance += mix(vec3(0.9, 0.14, 0.01), vec3(1.8, 0.55, 0.06), clamp(e, 0.0, 1.0)) * e * 0.65;`)}}update(e,t,i,s,o){const a=i.phase==="extinguished"?Math.max(.55,i.steamLevel):i.steamLevel*.5;this.coalMesh.scale.y=.85+i.ashLevel*.7,this.coalMaterial.uniforms.uTime.value=t,this.coalMaterial.uniforms.uEmberHeat.value=i.emberHeat,this.coalMaterial.uniforms.uBlowBoost.value=i.blowBoost,this.coalMaterial.uniforms.uAshLevel.value=i.ashLevel,this.coalMaterial.uniforms.uWetness.value=a,this.coalMaterial.uniforms.uFireCenter.value.set(i.fireCenterX,i.fireCenterZ),this.scanUniforms.uTime.value=t,this.scanUniforms.uEmberHeat.value=i.emberHeat,this.scanUniforms.uBlowBoost.value=i.blowBoost,this.scanUniforms.uWetness.value=a,this.scanUniforms.uFireCenter.value.set(i.fireCenterX,.08,i.fireCenterZ);const n=Math.max(0,Math.max(i.fireSpreadX,i.fireSpreadZ)-.32)*.75,l=i.freshFuelSurge*.38,h=.74+Math.min(.85,i.intensity*.38)+n+l*.6+i.keroseneFuel*.34+i.paperFlare*.18+i.blowBoost*.16,r=.66+Math.min(1.05,i.intensity*.48)+l+Math.max(0,i.pilePeakY-.28)*.65+i.keroseneFuel*.58+i.paperFlare*.28+i.blowBoost*.24;for(let c=0;c<this.fires.length;c++){const d=this.fires[c],p=this.fireSpecs[c];d.uniforms.uIntensity.value=i.intensity*p.intensityMul,d.uniforms.uKerosene.value=i.keroseneFuel+i.paperFlare*.45+i.freshFuelSurge*.42,d.uniforms.uBlowStrength.value=i.blowBoost,d.uniforms.uWind.value.set(s.dirX*s.strength,s.dirZ*s.strength),d.uniforms.uBlowDir.value.copy(o);const m=p.baseScale.x*h,g=p.baseScale.y*r,w=p.baseScale.z*h;d.mesh.scale.set(m,g,w),d.mesh.position.set(i.fireCenterX+p.basePos.x*(.75+h*.2),g*.5+Math.max(.02,(i.pilePeakY-.26)*.35),i.fireCenterZ+p.basePos.z*(.75+h*.2)),d.update(e)}const u=1-Math.exp(-e*2.2);for(let c=0;c<this.sideFires.length;c++){const d=this.sideFires[c],p=i.sideHotspots[c],m=p&&i.phase==="burning"?p.heat:0;this.sideFireHeat[c]+=(m-this.sideFireHeat[c])*u,p&&this.sideFirePos[c].lerp(new v(p.x,p.y,p.z),u);const g=this.sideFireHeat[c];d.uniforms.uIntensity.value=g,d.uniforms.uKerosene.value=i.keroseneFuel*.6+i.freshFuelSurge*.45,d.uniforms.uBlowStrength.value=i.blowBoost*.7,d.uniforms.uWind.value.set(s.dirX*s.strength,s.dirZ*s.strength),d.uniforms.uBlowDir.value.copy(o);const w=.38+g*.32,b=.52+g*.58;d.mesh.scale.set(w,b,w),d.mesh.position.set(this.sideFirePos[c].x,this.sideFirePos[c].y+b*.42,this.sideFirePos[c].z),d.update(e)}}dispose(){for(const e of this.fires)e.dispose();for(const e of this.sideFires)e.dispose();this.coalMesh.geometry.dispose(),this.coalMaterial.dispose(),this.scanGroup.traverse(e=>{if(e.isMesh){const t=e;t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i)s.dispose()}})}}const $e=new ae,zi={sticks:ee("models/log_sticks.glb"),birch:ee("models/log_birch.glb"),oak:ee("models/log_oak.glb"),pine:ee("models/log_pine.glb"),driftwood:ee("models/log_driftwood.glb")};class Jo{constructor(e){this.textures=e,this.preloadWoodGLBs()}group=new H;loadedGlbSpecies=new Set;entries=new Map;glbTemplates=new Map;hoveredId=null;grabbedId=null;loader=new Pt;preloadWoodGLBs(){const e=Object.keys(zi);for(const t of e)this.loader.load(zi[t],i=>{const s=this.normalizeGlbTemplate(i.scene,t);this.glbTemplates.set(t,s),this.loadedGlbSpecies.add(t);for(const o of this.entries.values())o.speciesId===t&&!o.usesGlb&&this.upgradeEntryToGlb(o,s)},void 0,i=>{console.warn(`Wood GLB fallback for ${t}:`,i)})}normalizeGlbTemplate(e,t){const i=Y[t],s=new H,o=new Tt().setFromObject(e),a=new v,n=new v;o.getSize(a),o.getCenter(n),e.position.sub(n);const l=new H;l.add(e),a.x>=a.y&&a.x>=a.z?l.rotation.z=Math.PI/2:a.z>=a.y&&a.z>=a.x&&(l.rotation.x=Math.PI/2),l.updateMatrixWorld(!0);const h=new Tt().setFromObject(l),r=new v;h.getSize(r);const u=Math.max(.001,r.y),c=Math.max(.001,r.x,r.z),p=i.length/u,m=i.isCluster?i.radius*3.4:i.radius*2.55,g=Math.min(p,m/c);return l.scale.set(g,p,g),s.add(l),s}upgradeEntryToGlb(e,t){for(;e.group.children.length>0;){const i=e.group.children[0];e.group.remove(i),i.traverse(s=>{s.isMesh&&s.geometry.dispose()})}for(const i of e.materials)i.dispose();e.materials.length=0,this.populateGroupFromGlb(e.group,t,e.id,e.speciesId,e.uniforms,e.materials),e.usesGlb=!0}populateGroupFromGlb(e,t,i,s,o,a){const n=Y[s],l=n.isCluster?2:1;for(let h=0;h<l;h++){const r=t.clone(!0);l>1&&(r.position.set((h-.5)*.04,0,(h-.5)*.03),r.rotation.set((h-.5)*.22,h*1.1,(h-.5)*.18)),r.traverse(u=>{if(u.userData.woodId=i,u.isMesh){const c=u;c.castShadow=!0,c.receiveShadow=!0;const p=(Array.isArray(c.material)?c.material:[c.material]).map(m=>{const g=m instanceof E?m.clone():new E({color:new T(n.barkColor),roughness:.9});return g.roughness=Math.max(.84,g.roughness),g.metalness=.02,this.injectCharringShader(g,o),a.push(g),g});c.material=Array.isArray(c.material)?p:p[0]}}),e.add(r)}}setHovered(e){this.hoveredId=e}setGrabbed(e){this.grabbedId=e}getInteractableMeshes(){const e=[];for(const t of this.entries.values())t.animating!=="throw"&&e.push(t.group);return e}getWoodIdFromObject(e){let t=e;for(;t;){if(t.userData&&typeof t.userData.woodId=="string")return t.userData.woodId;t=t.parent}return null}getEntryPosition(e,t=new v){const i=this.entries.get(e);return i?t.copy(i.group.position):null}triggerThrowVisual(e,t){const i=this.entries.get(e);i&&(i.animating="throw",i.animTime=0,i.animDuration=1.45,i.throwVel.copy(t),i.throwVel.length()<2.2&&i.throwVel.set(i.group.position.x*2.5,2.1,i.group.position.z<0?-3.4:2.6),i.throwSpin.set((Math.random()-.5)*8,(Math.random()-.5)*6,(Math.random()-.5)*8))}syncAndUpdate(e,t,i,s,o){const a=new Set;for(const n of e){if(n.isDiscarded)continue;a.add(n.id);let l=this.entries.get(n.id);if(l||(l=this.createWoodVisual(n,o),this.entries.set(n.id,l),this.group.add(l.group)),l.animating==="none")if($e.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w),n.isSleeping&&!n.isGrabbed){const r=n.position.x-l.group.position.x,u=n.position.y-l.group.position.y,c=n.position.z-l.group.position.z;if(r*r+u*u+c*c<1e-6&&l.group.quaternion.angleTo($e)<.001)l.group.position.set(n.position.x,n.position.y,n.position.z),l.group.quaternion.copy($e);else{const d=Math.min(1,s*28);l.group.position.x+=r*d,l.group.position.y+=u*d,l.group.position.z+=c*d,l.group.quaternion.slerp($e,d)}}else{const r=n.isGrabbed?22:26,u=Math.min(1,s*r);l.group.position.x+=(n.position.x-l.group.position.x)*u,l.group.position.y+=(n.position.y-l.group.position.y)*u,l.group.position.z+=(n.position.z-l.group.position.z)*u,l.group.quaternion.slerp($e,u)}const h=1-Math.max(0,n.burnProgress-.3)*.5;l.group.scale.set(h,1-n.burnProgress*.18,h),l.uniforms.uBurnProgress.value=n.burnProgress,l.uniforms.uGlow.value=n.glowIntensity*(1+t.blowBoost*.6+t.freshFuelSurge*.35),l.uniforms.uWetness.value=n.wetness,l.uniforms.uTime.value=i,l.uniforms.uHighlight.value=this.grabbedId===n.id?1:this.hoveredId===n.id?.55:0,l.uniforms.uFireCenter.value.set(t.fireCenterX,.16,t.fireCenterZ),l.uniforms.uFireReach.value=Math.max(.48,.42+Math.max(t.fireSpreadX,t.fireSpreadZ)*.72);for(const r of l.materials)r.roughness=V.lerp(Y[n.speciesId].barkRoughness,.24,n.wetness*.85)}for(const[n,l]of this.entries)l.animating==="throw"?(l.animTime+=s,l.throwVel.y-=9.2*s,l.group.position.addScaledVector(l.throwVel,s),l.group.rotation.x+=l.throwSpin.x*s,l.group.rotation.y+=l.throwSpin.y*s,l.group.rotation.z+=l.throwSpin.z*s,l.uniforms.uGlow.value*=Math.max(0,1-s*2.5),(l.animTime>=l.animDuration||l.group.position.y<-1.5)&&this.removeEntry(n)):a.has(n)||this.removeEntry(n)}createWoodVisual(e,t){const i=Y[e.speciesId],s={uBurnProgress:{value:e.burnProgress},uGlow:{value:e.glowIntensity},uWetness:{value:e.wetness},uTime:{value:0},uSeed:{value:e.seed},uHighlight:{value:0},uFireCenter:{value:new v(0,.16,0)},uFireReach:{value:.55}},o=new H;o.userData.woodId=e.id;const a=[],n=this.glbTemplates.get(e.speciesId);let l=!1;if(n)this.populateGroupFromGlb(o,n,e.id,e.speciesId,s,a),l=!0;else{const r=this.textures.getWoodPBR(e.speciesId),u=this.textures.getWoodEndGrainPBR(),c=new E({map:r.map,normalMap:r.normalMap,roughnessMap:r.roughnessMap,color:new T(i.barkColor).lerp(new T("#ffffff"),.48),roughness:i.barkRoughness,metalness:.02});this.injectCharringShader(c,s);const d=new E({map:u.map,normalMap:u.normalMap,normalScale:new R(1.5,1.5),color:new T(i.innerColor).lerp(new T("#ffffff"),.35),roughness:.94,metalness:.01});if(this.injectCharringShader(d,s),a.push(c,d),i.isCluster)for(let p=0;p<3;p++){const m=i.length*(.82+e.seed*(p+3)%1*.34),g=i.radius*(.78+e.seed*(p+7)%1*.42),w=this.createOrganicLogGeometry(g,m,e.seed+p*17,8,6),b=new A(w,[c,d,d]);b.position.set((p-1)*.032,p%2*.018,(p-1)*.024),b.rotation.set((p-1)*.18,p*.65,(p-1)*.22),b.castShadow=!0,b.receiveShadow=!0,b.userData.woodId=e.id,o.add(b)}else{const p=this.createOrganicLogGeometry(i.radius,i.length,e.seed,12,8),m=new A(p,[c,d,d]);m.castShadow=!0,m.receiveShadow=!0,m.userData.woodId=e.id,o.add(m)}}const h=new v(e.position.x,e.position.y,e.position.z);return o.position.copy(h),o.quaternion.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w),{id:e.id,speciesId:e.speciesId,group:o,usesGlb:l,uniforms:s,materials:a,animating:"none",animTime:0,animDuration:.48,startPos:t?t.clone():h.clone(),endPos:h,throwVel:new v,throwSpin:new v}}createOrganicLogGeometry(e,t,i,s,o){const a=new oe(e*.88,e*1.06,t,s,o,!1),n=a.attributes.position;for(let l=0;l<n.count;l++){let h=n.getX(l);const r=n.getY(l);let u=n.getZ(l);const c=Math.atan2(u,h),d=r/(t*.5),p=Math.sin(d*2.1+i)*e*.35,m=Math.cos(d*1.7+i*1.3)*e*.28,g=1+Math.sin(c*3+d*4.5+i)*.08+Math.cos(c*5-d*6+i*2.1)*.05;h=h*g+p,u=u*g+m,n.setXYZ(l,h,r,u)}return a.computeVertexNormals(),a}injectCharringShader(e,t){e.customProgramCacheKey=()=>"bonfire-charring-wood-v1",e.onBeforeCompile=i=>{i.uniforms.uBurnProgress=t.uBurnProgress,i.uniforms.uGlow=t.uGlow,i.uniforms.uWetness=t.uWetness,i.uniforms.uTime=t.uTime,i.uniforms.uSeed=t.uSeed,i.uniforms.uHighlight=t.uHighlight,i.uniforms.uFireCenter=t.uFireCenter,i.uniforms.uFireReach=t.uFireReach,i.vertexShader=i.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vWoodWorldPos;
          varying vec3 vWoodLocalPos;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vWoodLocalPos = position;
          vWoodWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
          `),i.fragmentShader=i.fragmentShader.replace("#include <common>",`
          #include <common>
          varying vec3 vWoodWorldPos;
          varying vec3 vWoodLocalPos;
          uniform float uBurnProgress;
          uniform float uGlow;
          uniform float uWetness;
          uniform float uTime;
          uniform float uSeed;
          uniform float uHighlight;
          uniform vec3 uFireCenter;
          uniform float uFireReach;

          float wHash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }

          float wNoise(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(wHash(i + vec3(0,0,0)), wHash(i + vec3(1,0,0)), f.x),
                  mix(wHash(i + vec3(0,1,0)), wHash(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(wHash(i + vec3(0,0,1)), wHash(i + vec3(1,0,1)), f.x),
                  mix(wHash(i + vec3(0,1,1)), wHash(i + vec3(1,1,1)), f.x), f.y), f.z
            );
          }
          `).replace("#include <color_fragment>",`
          #include <color_fragment>
          float distFire = length(vWoodWorldPos - uFireCenter);
          float proximity = smoothstep(uFireReach, 0.04, distFire);
          float grain = wNoise(vWoodWorldPos * 18.0 + vec3(uSeed));

          float localBurn = clamp(uBurnProgress * (0.65 + proximity * 0.85) + (grain - 0.5) * 0.18, 0.0, 1.0);
          float charMask = smoothstep(0.12, 0.45, localBurn);
          float ashMask = smoothstep(0.68, 0.96, localBurn) * smoothstep(0.35, 0.72, grain);

          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.032, 0.028, 0.026), charMask * 0.92);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.42, 0.40, 0.38), ashMask * 0.78);
          diffuseColor.rgb *= (1.0 - uWetness * 0.45);
          `).replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          float dFire = length(vWoodWorldPos - uFireCenter);
          float prox = smoothstep(uFireReach * 0.92, 0.03, dFire);
          float c1 = wNoise(vWoodWorldPos * 22.0 + vec3(uSeed));
          float c2 = wNoise(vWoodWorldPos * 46.0 + vec3(uSeed * 1.7, uTime * 0.04, 0.0));
          float crackLines = smoothstep(0.48, 0.76, c1 * 0.55 + c2 * 0.55);

          float localB = clamp(uBurnProgress * (0.65 + prox * 0.85), 0.0, 1.0);
          float emberZone = smoothstep(0.14, 0.42, localB) * (1.0 - smoothstep(0.84, 1.0, localB));
          float pulse = 0.8 + 0.2 * sin(uTime * 3.2 + c1 * 12.0 + uSeed);

          float heightMask = smoothstep(0.75, 0.06, vWoodWorldPos.y);
          float emberAmt = crackLines * emberZone * prox * heightMask * uGlow * pulse * (1.0 - uWetness * 0.95);
          vec3 emberColor = mix(vec3(1.25, 0.2, 0.01), vec3(2.2, 0.72, 0.08), smoothstep(0.25, 0.85, emberAmt));
          totalEmissiveRadiance += emberColor * emberAmt * 0.95;

          totalEmissiveRadiance += vec3(0.28, 0.17, 0.06) * uHighlight;
          `)}}removeEntry(e){const t=this.entries.get(e);if(t){this.group.remove(t.group),t.usesGlb||t.group.traverse(i=>{i.isMesh&&i.geometry.dispose()});for(const i of t.materials)i.dispose();this.entries.delete(e)}}dispose(){for(const e of[...this.entries.keys()])this.removeEntry(e)}}const Ee="WORLD",Je="SPHERE",ea="BOX",ta="BEZIER";function ze(f){return{blending:f,discardBackgroundColor:!1,backgroundColorTolerance:1,backgroundColor:{r:1,g:1,b:1},transparent:!0,depthTest:!0,depthWrite:!1}}function et(f,e,t){return{isActive:!0,useRandomOffset:!0,strength:f,frequency:e,octaves:2,positionAmount:t,rotationAmount:0,sizeAmount:0}}function bt(f,e,t){return{isActive:!0,linear:{x:f,y:e,z:t},orbital:{x:0,y:0,z:0}}}const ia=`
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (240.0 / max(0.35, -mvPos.z));
    gl_Position = projectionMatrix * mvPos;
  }
`,sa=`
  precision highp float;
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    gl_FragColor = vec4(tex.rgb * uColor, tex.a * vAlpha);
  }
`;class oa{group=new H;embers;smoke;steam;ash;waterSplash;fireflies;sparkPool;ashPool;steamPool;burstSparkTimer=0;burstAshTimer=0;splashTimer=0;particleMul;sparkSpawnAccum=0;ashSpawnAccum=0;steamSpawnAccum=0;constructor(e,t){this.particleMul=t.particleMultiplier;const i=e.getParticleTexture("ember"),s=e.getParticleTexture("smoke"),o=e.getParticleTexture("ash"),a=e.getParticleTexture("droplet");this.embers=De({duration:5,looping:!0,maxParticles:Math.round(110*this.particleMul),startLifetime:{min:1.2,max:2.8},startSpeed:{min:.14,max:.34},startSize:{min:.18,max:.34},startOpacity:{min:.9,max:1},startColor:{min:{r:1,g:.45,b:.06},max:{r:1,g:.92,b:.4}},gravity:-.65,simulationSpace:Ee,emission:{rateOverTime:24*this.particleMul},shape:{shape:Je,sphere:{radius:.16}},map:i,renderer:ze(xe),velocityOverLifetime:bt(.18,.95,-.04),noise:et(.55,1.4,.45)}),this.embers.instance.position.set(0,.26,0),this.group.add(this.embers.instance),this.smoke=De({duration:6,looping:!0,maxParticles:Math.round(60*this.particleMul),startLifetime:{min:2.6,max:4.8},startSpeed:{min:.08,max:.2},startSize:{min:2,max:3.6},startRotation:{min:0,max:360},startOpacity:{min:.09,max:.16},startColor:{min:{r:.24,g:.27,b:.32},max:{r:.44,g:.41,b:.39}},gravity:-.25,simulationSpace:Ee,emission:{rateOverTime:8*this.particleMul},shape:{shape:Je,sphere:{radius:.16}},map:s,renderer:ze(_e),velocityOverLifetime:bt(.24,.72,-.06),opacityOverLifetime:{isActive:!0,lifetimeCurve:{type:ta,scale:1,bezierPoints:[{x:0,y:0,percentage:0},{x:.22,y:.85,percentage:.22},{x:1,y:0,percentage:1}]}},noise:et(.32,.7,.28)}),this.smoke.instance.position.set(0,.8,0),this.group.add(this.smoke.instance),this.steam=De({duration:5,looping:!0,maxParticles:Math.round(90*this.particleMul),startLifetime:{min:2.2,max:4.2},startSpeed:{min:.12,max:.34},startSize:{min:3.6,max:6.4},startRotation:{min:0,max:360},startOpacity:{min:.42,max:.68},startColor:{min:{r:.78,g:.84,b:.92},max:{r:.96,g:.98,b:1}},gravity:-.42,simulationSpace:Ee,emission:{rateOverTime:32*this.particleMul},shape:{shape:Je,sphere:{radius:.22}},map:s,renderer:ze(_e),velocityOverLifetime:bt(.18,1.15,-.08),noise:et(.42,.9,.35)}),this.steam.instance.position.set(0,.22,0),this.steam.pauseEmitter(),this.group.add(this.steam.instance),this.ash=De({duration:5,looping:!0,maxParticles:Math.round(60*this.particleMul),startLifetime:{min:1.8,max:3.6},startSpeed:{min:.08,max:.22},startSize:{min:.2,max:.38},startRotation:{min:0,max:360},startOpacity:{min:.55,max:.88},startColor:{min:{r:.45,g:.43,b:.42},max:{r:.82,g:.78,b:.74}},gravity:-.3,simulationSpace:Ee,emission:{rateOverTime:10*this.particleMul},shape:{shape:Je,sphere:{radius:.2}},map:o,renderer:ze(_e),velocityOverLifetime:bt(.22,.65,-.06),noise:et(.65,1.1,.5)}),this.ash.instance.position.set(0,.3,0),this.group.add(this.ash.instance),this.waterSplash=De({duration:2,looping:!0,maxParticles:Math.round(80*this.particleMul),startLifetime:{min:.45,max:.95},startSpeed:{min:1.4,max:3.1},startSize:{min:.18,max:.36},startOpacity:{min:.65,max:.95},startColor:{min:{r:.65,g:.78,b:.92},max:{r:.92,g:.97,b:1}},gravity:6.5,simulationSpace:Ee,emission:{rateOverTime:120*this.particleMul},shape:{shape:Je,sphere:{radius:.18}},map:a,renderer:ze(_e)}),this.waterSplash.instance.position.set(0,.24,0),this.waterSplash.pauseEmitter(),this.group.add(this.waterSplash.instance),this.fireflies=De({duration:10,looping:!0,maxParticles:Math.round(28*this.particleMul),startLifetime:{min:4.5,max:9},startSpeed:{min:.05,max:.16},startSize:{min:.34,max:.64},startOpacity:{min:.55,max:.95},startColor:{min:{r:.78,g:.95,b:.35},max:{r:1,g:.88,b:.42}},gravity:0,simulationSpace:Ee,emission:{rateOverTime:2.5*this.particleMul},shape:{shape:ea,box:{scale:{x:8.5,y:1.8,z:4.2}}},map:i,renderer:ze(xe),noise:et(.35,.45,.65)}),this.fireflies.instance.position.set(0,1.35,-3.4),this.group.add(this.fireflies.instance),this.sparkPool=this.createPool(Math.round(130*this.particleMul),i,new T("#ffaa38"),xe,14),this.ashPool=this.createPool(Math.round(110*this.particleMul),o,new T("#786e67"),_e,13),this.steamPool=this.createPool(Math.round(140*this.particleMul),s,new T("#c6d6e6"),_e,15)}createPool(e,t,i,s,o){const a=new Float32Array(e*3),n=new Float32Array(e*3),l=new Float32Array(e).fill(999),h=new Float32Array(e).fill(1),r=new Float32Array(e).fill(0),u=new Float32Array(e).fill(0),c=new Float32Array(e);for(let g=0;g<e;g++)c[g]=Math.random()*100;const d=new ti;d.setAttribute("position",new xt(a,3)),d.setAttribute("aSize",new xt(r,1)),d.setAttribute("aAlpha",new xt(u,1));const p=new j({vertexShader:ia,fragmentShader:sa,uniforms:{uMap:{value:t},uColor:{value:i}},transparent:!0,depthWrite:!1,depthTest:!0,blending:s}),m=new Ds(d,p);return m.frustumCulled=!1,m.renderOrder=o,this.group.add(m),{points:m,positions:a,velocities:n,ages:l,lifetimes:h,sizes:r,alphas:u,seeds:c,count:e,cursor:0}}spawnInPool(e,t,i,s,o,a,n,l,h){const r=e.cursor;e.cursor=(e.cursor+1)%e.count,e.positions[r*3]=t,e.positions[r*3+1]=i,e.positions[r*3+2]=s,e.velocities[r*3]=o,e.velocities[r*3+1]=a,e.velocities[r*3+2]=n,e.ages[r]=0,e.lifetimes[r]=h,e.sizes[r]=l,e.alphas[r]=1}stepPool(e,t,i,s,o){for(let a=0;a<e.count;a++){const n=e.ages[a],l=e.lifetimes[a];if(n>=l){e.alphas[a]=0;continue}const h=n+t;e.ages[a]=h;const r=h/l,u=e.seeds[a],c=a*3;e.velocities[c]+=(s.dirX*s.strength*o.windScale+Math.sin(i*3.1+u)*o.swirl)*t,e.velocities[c+1]+=o.buoyancy*t,e.velocities[c+2]+=(s.dirZ*s.strength*o.windScale+Math.cos(i*2.7+u*1.3)*o.swirl)*t;const d=Math.max(.85,1-t*.45);e.velocities[c]*=d,e.velocities[c+2]*=d,e.positions[c]+=e.velocities[c]*t,e.positions[c+1]+=e.velocities[c+1]*t,e.positions[c+2]+=e.velocities[c+2]*t,e.sizes[a]+=o.growRate*t;const p=Math.min(1,r/.14),m=Math.max(0,1-Math.pow(Math.max(0,(r-.35)/.65),1.4));e.alphas[a]=p*m*o.maxAlpha}e.points.geometry.attributes.position.needsUpdate=!0,e.points.geometry.attributes.aSize.needsUpdate=!0,e.points.geometry.attributes.aAlpha.needsUpdate=!0}triggerSparkBurst(e=.55){this.burstSparkTimer=Math.max(this.burstSparkTimer,e)}triggerAshBurst(e=1.8){this.burstAshTimer=Math.max(this.burstAshTimer,e)}triggerWaterSplash(){this.splashTimer=.48}getActiveAshParticleCount(){let e=0;for(let t=0;t<this.ashPool.count;t++)this.ashPool.ages[t]<this.ashPool.lifetimes[t]&&e++;return e}getActiveSparkParticleCount(){let e=0;for(let t=0;t<this.sparkPool.count;t++)this.sparkPool.ages[t]<this.sparkPool.lifetimes[t]&&e++;return e}update(e,t,i,s,o){this.burstSparkTimer=Math.max(0,this.burstSparkTimer-e),this.burstAshTimer=Math.max(0,this.burstAshTimer-e),this.splashTimer=Math.max(0,this.splashTimer-e);const a=i.fireCenterX,n=i.fireCenterZ;this.embers.instance.position.set(a,.24,n),this.smoke.instance.position.set(a,.75+i.intensity*.2,n),this.steam.instance.position.set(a,.2,n),this.ash.instance.position.set(a,.28,n),this.waterSplash.instance.position.set(a,.22,n);const l=i.phase!=="extinguished";if(l&&i.intensity>.08?(this.embers.resumeEmitter(),this.ash.resumeEmitter()):(this.embers.pauseEmitter(),this.ash.pauseEmitter()),i.smokeLevel>.08?this.smoke.resumeEmitter():this.smoke.pauseEmitter(),i.steamLevel>.03?this.steam.resumeEmitter():this.steam.pauseEmitter(),this.splashTimer>0?this.waterSplash.resumeEmitter():this.waterSplash.pauseEmitter(),l&&(i.intensity>.06||i.blowBoost>.1)){const h=(38*i.intensity*o+i.blowBoost*120+i.keroseneFuel*85+(this.burstSparkTimer>0?90:0))*this.particleMul;for(this.sparkSpawnAccum+=h*e;this.sparkSpawnAccum>=1;){this.sparkSpawnAccum-=1;const r=Math.random()*Math.PI*2,u=.04+Math.random()*.28;this.spawnInPool(this.sparkPool,a+Math.cos(r)*u,.12+Math.random()*.34,n+Math.sin(r)*u,(Math.random()-.5)*.45+s.dirX*s.strength*.45,.72+Math.random()*1.05+i.blowBoost*.95+i.keroseneFuel*.65,(Math.random()-.5)*.45-i.blowBoost*.45,.018+Math.random()*.034,.95+Math.random()*1.65)}}if(l&&(i.intensity>.06||i.emberHeat>.2)){const h=(16*Math.max(.35,i.intensity)+i.paperFlare*48+i.blowBoost*36+(this.burstAshTimer>0?45:0))*this.particleMul;for(this.ashSpawnAccum+=h*e;this.ashSpawnAccum>=1;){this.ashSpawnAccum-=1;const r=Math.random()*Math.PI*2,u=Math.random()*.3;this.spawnInPool(this.ashPool,a+Math.cos(r)*u,.22+Math.random()*.32,n+Math.sin(r)*u,(Math.random()-.5)*.32+s.dirX*s.strength*.48,.42+Math.random()*.55+i.paperFlare*.5,(Math.random()-.5)*.32,.024+Math.random()*.032,1.8+Math.random()*2.4)}}if(i.steamLevel>.025){const h=(26+i.steamLevel*52)*this.particleMul;for(this.steamSpawnAccum+=h*e;this.steamSpawnAccum>=1;){this.steamSpawnAccum-=1;const r=Math.random()*Math.PI*2,u=Math.random()*.36;this.spawnInPool(this.steamPool,a+Math.cos(r)*u,.12+Math.random()*.18,n+Math.sin(r)*u,(Math.random()-.5)*.38+s.dirX*s.strength*.45,.55+Math.random()*.52*i.steamLevel,(Math.random()-.5)*.32,.95+Math.random()*.72,2.6+Math.random()*2.4)}}this.stepPool(this.sparkPool,e,t,s,{buoyancy:.35,swirl:1.45,growRate:-.018,maxAlpha:.98,windScale:.85}),this.stepPool(this.ashPool,e,t,s,{buoyancy:.12,swirl:1.85,growRate:-.002,maxAlpha:.54,windScale:1.15}),this.stepPool(this.steamPool,e,t,s,{buoyancy:.24,swirl:.95,growRate:.62,maxAlpha:.24,windScale:.72}),Bs({now:performance.now(),delta:e,elapsed:t})}dispose(){this.embers.dispose(),this.smoke.dispose(),this.steam.dispose(),this.ash.dispose(),this.waterSplash.dispose(),this.fireflies.dispose();for(const e of[this.sparkPool,this.ashPool,this.steamPool])e.points.geometry.dispose(),e.points.material.dispose()}}const ue=new v,Qt=new v,Pe=new v,Fe=new v,tt=new v,Fi=new v,Bi=new ye,$t=new ae,Li=new ae;function aa(f,e,t,i,s){const o=(i+s)*.992,a=Math.max(.05,Math.abs(i-s)+.03);ue.subVectors(e,f);const n=ue.length(),l=n>o||n<a,h=V.clamp(n,a,o);n>1e-6?ue.multiplyScalar(1/n):ue.set(0,-1,0),Qt.subVectors(t,f);const r=Qt.dot(ue);Pe.copy(Qt).addScaledVector(ue,-r),Pe.lengthSq()<1e-6&&(Pe.set(0,-1,0).addScaledVector(ue,-ue.y),Pe.lengthSq()<1e-6&&Pe.set(1,0,0)),Pe.normalize();const u=V.clamp((i*i+h*h-s*s)/Math.max(1e-6,2*i*h),-1,1),c=Math.sqrt(Math.max(0,1-u*u)),d=new v().copy(f).addScaledVector(ue,i*u).addScaledVector(Pe,i*c),p=new v().copy(f).addScaledVector(ue,h),m=new v().subVectors(d,f).normalize(),g=new v().subVectors(p,d).normalize();return{elbowPos:d,wristPos:p,upperDir:m,lowerDir:g,reachRatio:n/Math.max(1e-5,i+s),clamped:l}}function na(f,e,t,i,s){const o=Math.sin(t*1.35);if(s)return{spinePitch:.24+o*.012,chestPitch:.16+o*.015,spineYaw:-.05,chestYaw:-.06,shoulderProtract:.14,shoulderDip:-.06,headYaw:.02,headPitch:.22,leftBraceWeight:.4,reachEngagement:.65};if(!f)return{spinePitch:Math.max(.02,.11-i*.38)+o*.012,chestPitch:.08+o*.016,spineYaw:Math.sin(t*.27)*.03,chestYaw:Math.sin(t*.34+.8)*.035,shoulderProtract:.04,shoulderDip:0,headYaw:Math.sin(t*.22)*.06,headPitch:.2+Math.sin(t*.35)*.025,leftBraceWeight:0,reachEngagement:0};const a=Math.max(0,e.z-f.z),n=f.x-e.x,l=e.y-f.y,h=V.clamp((a-.28)/.95,0,1),r=V.clamp(.1+h*.42+Math.max(0,l-.35)*.16,.04,.56),u=V.clamp(.06+h*.28,.02,.36),c=V.clamp(-n*.45,-.45,.45),d=c*(.35+h*.45),p=c*(.45+h*.55),m=V.clamp(h*.26+Math.max(0,-n)*.14,0,.32),g=V.clamp(-l*.12,-.14,.08),w=V.clamp(-f.x*.85,-.68,.68),b=V.clamp(w-(d+p)*.45,-.48,.48),y=V.clamp(.18+Math.max(0,.55-f.y)*.35-(r+u)*.35,-.12,.45);return{spinePitch:r,chestPitch:u,spineYaw:d,chestYaw:p,shoulderProtract:m,shoulderDip:g,headYaw:b,headPitch:y,leftBraceWeight:V.clamp(h*.95,0,1),reachEngagement:h}}function me(f,e,t){tt.copy(e).normalize(),Fe.crossVectors(tt,t),Fe.lengthSq()<1e-6&&Fe.crossVectors(tt,new v(0,0,1)),Fe.normalize(),Fi.crossVectors(Fe,tt).normalize(),Bi.makeBasis(Fe,tt,Fi),$t.setFromRotationMatrix(Bi),f.parent?(f.parent.updateWorldMatrix(!0,!1),f.parent.getWorldQuaternion(Li),f.quaternion.copy(Li).invert().multiply($t)):f.quaternion.copy($t)}const ra=new v,Jt=new v,Ii=new v,Vi=new v,Oi=new v,la=new v,ha=new v,wt=new v,Wi=new v,ca=new v(.2,.9,1.38);class ua{group=new H;handWorldAnchor=new v(.24,.5,.88);hdHandLoaded=!1;rightHandLoaded=!1;fullBodyLoaded=!1;bootsLoaded=!1;camperRoot=new H;bones=new Map;restQuats=new Map;headOnlyMeshes=[];bootMountL=new H;bootMountR=new H;upperArmLen=.283;forearmLen=.251;leftTarget=new v(-.24,.52,.88);leftCurrent=new v(-.24,.52,.88);rightTarget=new v(.24,.5,.88);rightCurrent=new v(.24,.5,.88);interactiveTarget=null;isGrabbingLog=!1;smoothPosture={spinePitch:.1,chestPitch:.08,spineYaw:0,chestYaw:0,shoulderProtract:.04,shoulderDip:0,headYaw:0,headPitch:.2,leftBraceWeight:0,reachEngagement:0};gestureType="none";gestureTimer=0;gestureDuration=.7;sssUniforms={uFirePos:{value:new v(0,.45,0)},uFireIntensity:{value:1},uFireColor:{value:new T("#ff6e24")}};disposables=[];headVisible=!0;constructor(e){this.camperRoot.position.set(0,-.48,1.54),this.camperRoot.rotation.y=Math.PI,this.group.add(this.camperRoot),this.buildSittingCampLog(e),this.loadFullBodyCamper(),this.loadCC0RiverBoots()}buildSittingCampLog(e){const t=e.getEnvPBR("moss_wood",[2.5,1.2]),i=e.getWoodEndGrainPBR(),s=new oe(.175,.195,1.25,16,8);s.rotateZ(Math.PI/2);const o=s.attributes.position;for(let h=0;h<o.count;h++){const r=o.getX(h),u=o.getY(h),c=o.getZ(h),d=1+Math.sin(r*5.2+Math.atan2(c,u)*3)*.045;o.setXYZ(h,r,u*d,c*d)}s.computeVertexNormals();const a=new E({map:t.map,normalMap:t.normalMap,normalScale:new R(1.4,1.4),roughnessMap:t.roughnessMap,roughness:.94,metalness:.02,color:new T("#473f35")}),n=new E({map:i.map,normalMap:i.normalMap,roughness:.96,color:new T("#6a5844")}),l=new A(s,[a,n,n]);l.position.set(0,.18,1.6),l.rotation.y=.08,l.castShadow=!0,l.receiveShadow=!0,this.group.add(l),this.disposables.push(s,a,n)}getBone(e){return this.bones.get(e)??this.bones.get(e.replace("_","."))??this.bones.get(e.replace("_",""))}loadFullBodyCamper(){new Pt().load(ee("models/camper_body.glb"),t=>{const i=t.scene;this.camperRoot.add(i),i.traverse(l=>{if(l.isBone){const h=l;this.bones.set(h.name,h),this.restQuats.set(h.name,h.quaternion.clone())}if(l.isMesh){const h=l;h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1;const r=h.name||"";(r.includes("HeadFace")||r.includes("HeadMuffler")||r.includes("MufflerNeckLoop")||r.includes("MufflerTail")||r.includes("Collar")||r.includes("Zipper")||r.includes("eye")||r.includes("Eyes"))&&this.headOnlyMeshes.push(h);const u=Array.isArray(h.material)?h.material:[h.material];for(const c of u)c instanceof E&&(c.side=ot,c.name.includes("CamperSkin")?(c.roughness=.56,c.metalness=0,this.injectSubsurfaceScattering(c,.72,"#ff6822")):(c.name.includes("HeadMuffler")||c.name.includes("WinterJacket"))&&this.injectSubsurfaceScattering(c,.24,"#ff8d3c"))}});const s=this.getBone("Forearm_L"),o=this.getBone("Hand_L");s&&s.position.length()>.05&&(this.upperArmLen=s.position.length()),o&&o.position.length()>.05&&(this.forearmLen=o.position.length());const a=this.getBone("Foot_L"),n=this.getBone("Foot_R");a&&(this.bootMountL.position.set(0,.02,0),this.bootMountL.rotation.set(Math.PI*.5,0,0),a.add(this.bootMountL)),n&&(this.bootMountR.position.set(0,.02,0),this.bootMountR.rotation.set(Math.PI*.5,0,0),n.add(this.bootMountR)),this.applySeatedLegPose(0),this.fullBodyLoaded=!0,this.hdHandLoaded=!0,this.rightHandLoaded=!0},void 0,t=>{console.warn("Could not load /models/camper_body.glb:",t)})}injectSubsurfaceScattering(e,t,i){const s=new T(i),o=`bonfire-sss-${t.toFixed(2)}-${i}`;e.customProgramCacheKey=()=>o,e.onBeforeCompile=a=>{a.uniforms.uFirePos=this.sssUniforms.uFirePos,a.uniforms.uFireIntensity=this.sssUniforms.uFireIntensity,a.uniforms.uSssTint={value:s},a.uniforms.uSssStrength={value:t},a.vertexShader=a.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vSssWorldPos;
          varying vec3 vSssWorldNormal;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vSssWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vSssWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
          `),a.fragmentShader=a.fragmentShader.replace("#include <common>",`
          #include <common>
          uniform vec3 uFirePos;
          uniform float uFireIntensity;
          uniform vec3 uSssTint;
          uniform float uSssStrength;
          varying vec3 vSssWorldPos;
          varying vec3 vSssWorldNormal;
          `).replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          vec3 Nsss = normalize(vSssWorldNormal);
          vec3 toFireW = uFirePos - vSssWorldPos;
          float fDist = length(toFireW);
          vec3 Lsss = toFireW / max(0.001, fDist);
          vec3 Vsss = normalize(cameraPosition - vSssWorldPos);
          float atten = 1.0 / (1.0 + 0.55 * fDist * fDist);

          // Wrap diffuse scatter (softens shadow terminator into warm crimson-amber skin glow!)
          float ndotl = dot(Nsss, Lsss);
          float wrap = clamp((ndotl + 0.45) / 1.45, 0.0, 1.0);
          float terminatorBand = wrap * (1.0 - max(0.0, ndotl)) * 1.4;

          // View-dependent forward/back translucency + grazing Fresnel fire-rim
          vec3 Hsss = normalize(Lsss + Nsss * 0.35);
          float backScatter = pow(clamp(dot(Vsss, -Hsss), 0.0, 1.0), 2.8);
          float fresnelRim = pow(1.0 - max(0.0, dot(Nsss, Vsss)), 2.6) * wrap;

          float sssAmt = (terminatorBand * 0.55 + backScatter * 0.65 + fresnelRim * 0.45) * atten * uFireIntensity * uSssStrength;
          totalEmissiveRadiance += uSssTint * sssAmt * 0.62;
          `)}}loadCC0RiverBoots(){new Pt().load(ee("models/river_boots.glb"),t=>{const i=t.scene,s=[];i.traverse(l=>{l.isMesh&&s.push(l)});let o=null,a=null;for(const l of s){const h=(l.name||"").toLowerCase();h.includes("_l")||h.endsWith(".l")?o=l:(h.includes("_r")||h.endsWith(".r"))&&(a=l)}!o&&s[0]&&(o=s[0]),!a&&s[1]&&(a=s[1]);const n=(l,h)=>{if(!l)return;const r=l.clone(!0);r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.setScalar(.8);const u=new Tt().setFromObject(r),c=new v;u.getCenter(c),r.position.set(-c.x,-u.min.y-.11,-c.z+.02),r.traverse(d=>{if(d.isMesh){const p=d;p.castShadow=!0,p.receiveShadow=!0;const m=Array.isArray(p.material)?p.material:[p.material];for(const g of m)g instanceof E&&(g.color.multiplyScalar(.75),g.roughness=Math.max(.55,g.roughness))}}),h.add(r)};n(o,this.bootMountL),n(a,this.bootMountR),this.bootsLoaded=!0},void 0,t=>console.warn("Could not load /models/river_boots.glb:",t))}applySeatedLegPose(e){const t=this.getBone("Thigh_L"),i=this.getBone("Shin_L"),s=this.getBone("Foot_L"),o=this.getBone("Thigh_R"),a=this.getBone("Shin_R"),n=this.getBone("Foot_R");this.camperRoot.updateMatrixWorld(!0);const l=Math.cos(e*.48)*.015,h=Math.sin(e*.55)*.015;t&&i&&s&&(me(t,new v(-.32,.14,-.94).normalize(),new v(0,1,0)),t.updateMatrixWorld(!0),me(i,new v(-.08,-.78,-.62).normalize(),new v(0,0,-1)),i.updateMatrixWorld(!0),me(s,new v(-.14,-.18+l,-.97).normalize(),new v(0,1,0))),o&&a&&n&&(me(o,new v(.34,.08,-.94).normalize(),new v(0,1,0)),o.updateMatrixWorld(!0),me(a,new v(.1,-.68,-.72).normalize(),new v(0,0,-1)),a.updateMatrixWorld(!0),me(n,new v(.15,-.12+h,-.98).normalize(),new v(0,1,0)))}triggerGesture(e){this.gestureType=e,this.gestureTimer=0,this.gestureDuration=e==="pour"?1.1:e==="match"?.85:.65}setInteractiveTarget(e,t){if(!e){this.interactiveTarget=null,this.isGrabbingLog=!1;return}this.interactiveTarget||(this.interactiveTarget=new v),this.interactiveTarget.copy(e),this.interactiveTarget.y=Math.max(.16,Math.min(.85,this.interactiveTarget.y+.06)),this.isGrabbingLog=t}applyBoneDeltaEuler(e,t,i,s){const o=this.getBone(e);if(!o)return;const a=this.restQuats.get(o.name);if(!a)return;const n=new ae().setFromEuler(new ii(t,i,s,"YXZ"));o.quaternion.copy(a).multiply(n)}update(e,t,i,s,o,a,n,l=!1){this.sssUniforms.uFirePos.value.set(i.fireCenterX,.44,i.fireCenterZ),this.sssUniforms.uFireIntensity.value=i.phase==="extinguished"?0:Math.min(1.65,i.intensity),this.gestureType!=="none"&&(this.gestureTimer+=e,this.gestureTimer>=this.gestureDuration&&(this.gestureType="none"));const h=Math.sin(t*1.35)*.006,r=i.phase==="burning"||i.phase==="smoldering",u=Math.min(.18,i.keroseneFuel*.16+Math.max(0,i.intensity-1.2)*.12);let c=null;if(a&&this.interactiveTarget)this.rightTarget.copy(this.interactiveTarget),c=this.rightTarget;else if(this.gestureType!=="none"){const w=Math.min(1,this.gestureTimer/this.gestureDuration),b=Math.sin(w*Math.PI);this.gestureType==="toss"?this.rightTarget.set(.24-b*.18+i.fireCenterX*.25*b,.52+b*.12,.98-b*.46):this.gestureType==="pour"?this.rightTarget.set(.18,.62,.72):this.rightTarget.set(.18-b*.14,.56+b*.12,.92-b*.44),c=this.rightTarget}else if(s==="blowpipe")this.rightTarget.set(.24,.54+h,.88);else{const w=Math.sin(t*.38+1.85)*.5+.5,b=r?.08+w*.12-u:0;this.rightTarget.set(.22-b*.14+Math.sin(t*.58+1.4)*.015,.61+b*.08+h*1.6,.92-b*.42)}const d=na(c,ca,t,u,s==="blowpipe"),p=1-Math.exp(-e*(a?9.5:5.2));if(this.smoothPosture.spinePitch+=(d.spinePitch-this.smoothPosture.spinePitch)*p,this.smoothPosture.chestPitch+=(d.chestPitch-this.smoothPosture.chestPitch)*p,this.smoothPosture.spineYaw+=(d.spineYaw-this.smoothPosture.spineYaw)*p,this.smoothPosture.chestYaw+=(d.chestYaw-this.smoothPosture.chestYaw)*p,this.smoothPosture.shoulderProtract+=(d.shoulderProtract-this.smoothPosture.shoulderProtract)*p,this.smoothPosture.shoulderDip+=(d.shoulderDip-this.smoothPosture.shoulderDip)*p,this.smoothPosture.headYaw+=(d.headYaw-this.smoothPosture.headYaw)*p,this.smoothPosture.headPitch+=(d.headPitch-this.smoothPosture.headPitch)*p,this.smoothPosture.leftBraceWeight+=(d.leftBraceWeight-this.smoothPosture.leftBraceWeight)*p,this.smoothPosture.reachEngagement+=(d.reachEngagement-this.smoothPosture.reachEngagement)*p,s==="blowpipe"){const w=o?Math.sin(t*22)*.003:0;this.leftTarget.set(-.18+w,.54+h*1.4,.82)}else if(this.smoothPosture.leftBraceWeight>.25)this.leftTarget.set(-.26,.44+h,1.02);else{const w=Math.sin(t*.42)*.5+.5,b=r?.09+w*.12-u:0;this.leftTarget.set(-.22+b*.14+Math.sin(t*.64)*.015,.62+b*.08+h*1.8,.92-b*.42)}const m=1-Math.exp(-e*5.2),g=1-Math.exp(-e*(a?15:5.6));if(this.leftCurrent.lerp(this.leftTarget,m),this.rightCurrent.lerp(this.rightTarget,g),this.fullBodyLoaded){this.applyBoneDeltaEuler("Spine",this.smoothPosture.spinePitch,this.smoothPosture.spineYaw,0),this.applyBoneDeltaEuler("Chest",this.smoothPosture.chestPitch,this.smoothPosture.chestYaw,0),this.applyBoneDeltaEuler("Neck",this.smoothPosture.headPitch*.45,this.smoothPosture.headYaw*.45,0),this.applyBoneDeltaEuler("Head",this.smoothPosture.headPitch*.55,this.smoothPosture.headYaw*.55,0),this.applyBoneDeltaEuler("Shoulder_R",this.smoothPosture.shoulderDip,-this.smoothPosture.shoulderProtract,0),this.applyBoneDeltaEuler("Shoulder_L",0,this.smoothPosture.leftBraceWeight*.06,0),this.applySeatedLegPose(t),this.camperRoot.updateMatrixWorld(!0),this.solveAndApplyArmIK("L",this.leftCurrent,-1),this.solveAndApplyArmIK("R",this.rightCurrent,1);const w=this.getBone("Head");let b=l;if(w&&n&&l&&(w.getWorldPosition(Oi),b=n.distanceTo(Oi)>=.42),b!==this.headVisible){this.headVisible=b;for(const x of this.headOnlyMeshes)x.visible=b}const y=this.getBone("Hand_R");y&&(y.updateMatrixWorld(!0),this.handWorldAnchor.set(0,.09,.02).applyMatrix4(y.matrixWorld))}else this.handWorldAnchor.copy(this.rightCurrent)}solveAndApplyArmIK(e,t,i){const s=this.getBone(`UpperArm_${e}`),o=this.getBone(`Forearm_${e}`),a=this.getBone(`Hand_${e}`);if(!s||!o)return;const n=e==="L"?ra:Jt;s.getWorldPosition(n);const l=e==="L"?la:ha;l.set(n.x+i*.42,n.y-.52,n.z+.25);const h=aa(n,t,l,this.upperArmLen,this.forearmLen);if(me(s,h.upperDir,new v(0,0,-1)),s.updateMatrixWorld(!0),me(o,h.lowerDir,new v(0,1,0)),o.updateMatrixWorld(!0),a){const r=e==="R"&&this.isGrabbingLog?-.35:.14;wt.copy(h.lowerDir),wt.y+=r,wt.normalize(),Wi.set(i*.25,.95,.15).normalize(),me(a,wt,Wi)}}getBodyMotionTelemetry(){const e=this.getBone("UpperArm_R"),t=this.getBone("Forearm_R"),i=this.getBone("Hand_R");return e&&e.getWorldPosition(Jt),t&&t.getWorldPosition(Ii),i&&i.getWorldPosition(Vi),{fullBodyLoaded:this.fullBodyLoaded,bootsLoaded:this.bootsLoaded,boneCount:this.bones.size,boneNames:[...this.bones.keys()],upperArmLength:this.upperArmLen,forearmLength:this.forearmLen,spinePitch:this.smoothPosture.spinePitch,chestPitch:this.smoothPosture.chestPitch,headVisible:this.headVisible,rightWristWorld:Vi.clone(),rightShoulderWorld:Jt.clone(),rightElbowWorld:Ii.clone()}}dispose(){this.camperRoot.traverse(e=>{if(e.isMesh){const t=e;t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i)s.dispose()}});for(const e of this.disposables)e.dispose()}}class da{group=new H;blowDirXZ=new R(.18,-.98).normalize();papers=[];blowpipeGroup=new H;blowpipeVisibility=0;airRings=[];keroGroup=new H;keroStream;keroTimer=-1;bucketGroup=new H;waterArc;bucketTimer=-1;matchGroup=new H;matchLight;matchFlameMesh;matchState="hidden";matchTimer=0;matchStart=new v;matchEnd=new v;disposables=[];constructor(){this.buildBlowpipe();const{stream:e}=this.buildKeroseneProp();this.keroStream=e;const{arc:t}=this.buildWaterBucketProp();this.waterArc=t;const{light:i,flame:s}=this.buildMatchstickProp();this.matchLight=i,this.matchFlameMesh=s}buildBlowpipe(){const e=new E({color:new T("#7a623c"),roughness:.72,metalness:.08}),t=new E({color:new T("#18130e"),roughness:.95,side:oi}),i=new E({color:new T("#b89248"),roughness:.35,metalness:.75}),s=new E({color:new T("#2c241d"),roughness:.88,metalness:.25}),o=.88,a=new oe(.017,.021,o,14,1,!0);a.rotateX(Math.PI/2);const n=new A(a,e);n.castShadow=!0;const l=new oe(.013,.016,o+.002,12,1,!0);l.rotateX(Math.PI/2);const h=new A(l,t),r=new oe(.0185,.0185,.075,14,1,!0);r.rotateX(Math.PI/2);const u=new A(r,s);u.position.z=-o*.5+.036;const c=new oe(.023,.023,.055,14,1,!0);c.rotateX(Math.PI/2);const d=new A(c,i);d.position.z=o*.5-.025;const p=new di(.02,.0035,8,16),m=new A(p,i);m.position.z=-.1;const g=new A(p,i);g.position.z=.16,this.blowpipeGroup.add(n,h,u,d,m,g);const w=new Es(.01,.024,16);for(let b=0;b<4;b++){const y=new Oe({color:new T("#ffd9a8"),transparent:!0,opacity:0,depthWrite:!1,side:ot,blending:xe}),x=new A(w,y);x.position.z=-o*.5-.04,this.blowpipeGroup.add(x),this.airRings.push(x),this.disposables.push(y)}this.blowpipeGroup.position.set(-.22,.54,.72),this.blowpipeGroup.rotation.set(-.48,-.24,0),this.blowpipeGroup.visible=!1,this.group.add(this.blowpipeGroup),this.disposables.push(e,t,i,s,a,l,r,c,p,w)}buildKeroseneProp(){const e=new E({color:new T("#7c2c1f"),roughness:.48,metalness:.58}),t=new E({color:new T("#b59f74"),roughness:.4,metalness:.75}),i=new ei(.14,.24,.09),s=new A(i,e);s.castShadow=!0;const o=new oe(.008,.016,.075,10),a=new A(o,t);a.position.set(.03,.15,0),a.rotation.z=-.35;const n=new mi(new v(.05,.17,0),new v(.24,.02,-.14),new v(.32,-.45,-.28)),l=new pi(n,14,.009,8,!1),h=new E({color:new T("#ffd480"),roughness:.12,metalness:.1,transparent:!0,opacity:.72}),r=new A(l,h);return this.keroGroup.add(s,a,r),this.keroGroup.visible=!1,this.group.add(this.keroGroup),this.disposables.push(e,t,i,o,l,h),{stream:r}}buildWaterBucketProp(){const e=new E({color:new T("#5a6772"),roughness:.45,metalness:.72,side:ot}),t=new E({color:new T("#34393e"),roughness:.6,metalness:.6}),i=new oe(.16,.115,.27,16,1,!0),s=new A(i,e);s.castShadow=!0;const o=new ji(.115,16);o.rotateX(Math.PI/2);const a=new A(o,e);a.position.y=-.135;const n=new di(.16,.008,6,18,Math.PI),l=new A(n,t);l.position.y=.12;const h=new mi(new v(-.12,.12,0),new v(-.36,.06,-.12),new v(-.52,-.58,-.22)),r=new pi(h,16,.045,10,!1),u=new E({color:new T("#a4d4f4"),roughness:.15,metalness:.08,transparent:!0,opacity:.78}),c=new A(r,u);return this.bucketGroup.add(s,a,l,c),this.bucketGroup.visible=!1,this.group.add(this.bucketGroup),this.disposables.push(e,t,i,o,n,r,u),{arc:c}}buildMatchstickProp(){const e=new ei(.006,.006,.085),t=new E({color:new T("#d2b082"),roughness:.85}),i=new A(e,t),s=new Ie(.008,8,8),o=new E({color:new T("#b8281c"),emissive:new T("#ff5511"),emissiveIntensity:1.2}),a=new A(s,o);a.position.z=-.045;const n=new Mt(.016,.052,8),l=new Oe({color:new T("#ffd866"),transparent:!0,opacity:.95,blending:xe,depthWrite:!1}),h=new A(n,l);h.position.set(0,.025,-.045);const r=new yt("#ffaa38",0,2.2,2);return r.position.set(0,.03,-.045),this.matchGroup.add(i,a,h,r),this.matchGroup.visible=!1,this.group.add(this.matchGroup),this.disposables.push(e,t,s,o,n,l),{light:r,flame:h}}spawnWastePapers(e,t,i){for(let s=0;s<3;s++){const o=new qi(.048+Math.random()*.018,1),a=o.attributes.position;for(let u=0;u<a.count;u++){const c=.72+Math.random()*.56;a.setXYZ(u,a.getX(u)*c,a.getY(u)*c,a.getZ(u)*c)}o.computeVertexNormals();const n=new E({color:new T(s===1?"#d8cfc0":"#cbc4b6"),roughness:.92,emissive:new T("#000000"),emissiveIntensity:0}),l=new A(o,n);l.castShadow=!0,l.position.copy(e),this.group.add(l);const h=Math.random()*Math.PI*2,r=.04+Math.random()*.15;this.papers.push({mesh:l,age:-s*.1,startPos:e.clone(),endPos:new v(t.x+Math.cos(h)*r,.14+Math.random()*.06,t.y+Math.sin(h)*r),spin:new v((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),willBurn:i})}}triggerKerosenePour(){this.keroTimer=0,this.keroGroup.visible=!0}triggerWaterBucket(){this.bucketTimer=0,this.bucketGroup.visible=!0}triggerMatchStrike(e){this.matchState="struck",this.matchTimer=0,this.matchGroup.visible=!0,this.matchGroup.position.copy(e),this.matchLight.intensity=1.8}triggerMatchThrow(e,t){this.matchState="thrown",this.matchTimer=0,this.matchStart.copy(e),this.matchEnd.set(t.x,.12,t.y)}update(e,t,i,s,o,a){const n=i?1:0;if(this.blowpipeVisibility+=(n-this.blowpipeVisibility)*Math.min(1,e*7),this.blowpipeVisibility>.02){this.blowpipeGroup.visible=!0;const l=this.blowpipeVisibility,h=s?Math.sin(t*28)*.003:0,r=V.lerp(-.65,-.18+h,l),u=V.lerp(.18,.47+Math.sin(t*1.8)*.008,l),c=V.lerp(1.15,.64,l);this.blowpipeGroup.position.set(r,u,c),this.blowpipeGroup.lookAt(o.x,.14,o.y),this.blowpipeGroup.rotateY(Math.PI),this.blowDirXZ.set(o.x-r,o.y-c).normalize();for(let d=0;d<this.airRings.length;d++){const p=this.airRings[d],m=p.material;if(s){const g=(t*4.2+d*.25)%1;p.position.z=-.46-g*.36;const w=.6+g*2.1;p.scale.set(w,w,1),m.opacity=Math.sin(g*Math.PI)*.24}else m.opacity=0}}else this.blowpipeGroup.visible=!1;if(this.keroTimer>=0){this.keroTimer+=e;const l=1.15,h=Math.min(1,this.keroTimer/l),r=Math.sin(h*Math.PI);this.keroGroup.position.set(V.lerp(-.62,-.24,r),V.lerp(.32,.66,r),V.lerp(.85,.36,r)),this.keroGroup.rotation.set(.2*r,.4,-1.08*r);const u=h>.22&&h<.78;this.keroStream.visible=u,this.keroStream.scale.set(1,.9+Math.sin(t*32)*.12,1),this.keroTimer>=l&&(this.keroTimer=-1,this.keroGroup.visible=!1)}if(this.bucketTimer>=0){this.bucketTimer+=e;const l=1.25,h=Math.min(1,this.bucketTimer/l),r=Math.sin(h*Math.PI);this.bucketGroup.position.set(V.lerp(.85,.46,r),V.lerp(.35,.72,r),V.lerp(.72,.28,r)),this.bucketGroup.rotation.set(.18*r,-.3,1.32*r);const u=h>.24&&h<.76;this.waterArc.visible=u,this.waterArc.scale.set(1,.85+Math.sin(t*26)*.16,1),this.bucketTimer>=l&&(this.bucketTimer=-1,this.bucketGroup.visible=!1)}if(this.matchState==="struck"){this.matchTimer+=e,this.matchGroup.position.copy(a).add(new v(.03,.04,-.06)),this.matchGroup.rotation.set(-.2,.25,.1);const l=.85+Math.sin(t*35)*.25;this.matchFlameMesh.scale.set(l,l*1.15,l),this.matchLight.intensity=2*l}else if(this.matchState==="thrown"){this.matchTimer+=e;const l=Math.min(1,this.matchTimer/.65);this.matchGroup.position.lerpVectors(this.matchStart,this.matchEnd,l),this.matchGroup.position.y+=Math.sin(l*Math.PI)*.26,this.matchGroup.rotation.x+=e*7,this.matchGroup.rotation.z+=e*4,this.matchLight.intensity=2.2*(1-l*.5),this.matchTimer>=1.2&&(this.matchState="hidden",this.matchGroup.visible=!1,this.matchLight.intensity=0)}for(let l=this.papers.length-1;l>=0;l--){const h=this.papers[l];if(h.age+=e,!(h.age<0))if(h.age<.48){const r=h.age/.48;h.mesh.position.lerpVectors(h.startPos,h.endPos,r),h.mesh.position.y+=Math.sin(r*Math.PI)*.28,h.mesh.rotation.x+=h.spin.x*e,h.mesh.rotation.y+=h.spin.y*e,h.mesh.rotation.z+=h.spin.z*e}else if(h.willBurn){const r=(h.age-.48)/3.8,u=h.mesh.material;u.color.set("#d2cabd").lerp(new T("#181514"),Math.min(1,r*2.2)),u.emissive.set("#ff6a12"),u.emissiveIntensity=Math.sin(Math.min(1,r)*Math.PI)*2.4;const c=Math.max(.05,1-r*.92);h.mesh.scale.setScalar(c),h.mesh.position.y+=e*.025*r,r>=1&&(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh.material.dispose(),this.papers.splice(l,1))}else h.age>24&&(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh.material.dispose(),this.papers.splice(l,1))}}dispose(){for(const e of this.papers)e.mesh.geometry.dispose(),e.mesh.material.dispose();this.papers.length=0;for(const e of this.disposables)e.dispose()}}class ma{constructor(e,t,i,s,o,a){this.domElement=e,this.camera=t,this.sim=i,this.woodSystem=s,this.hand=o,this.onSparkKick=a,this.bindEvents()}raycaster=new zs;ndc=new R;dragPlane=new si(new v(0,1,0),-.24);intersectPoint=new v;lastWorldPos=new v;pointerVel=new v;enabled=!0;grabbedWoodId=null;activePointerId=null;lastMoveTimestamp=0;setEnabled(e){this.enabled=e,e||(this.releaseActiveGrab(),this.woodSystem.setHovered(null),this.domElement.style.cursor="default")}isEnabled(){return this.enabled}isDraggingWood(){return this.enabled&&this.grabbedWoodId!==null}isPointerTracking(){return this.isDraggingWood()}bindEvents(){this.domElement.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}updateNdc(e){const t=this.domElement.getBoundingClientRect();this.ndc.x=(e.clientX-t.left)/Math.max(1,t.width)*2-1,this.ndc.y=-((e.clientY-t.top)/Math.max(1,t.height))*2+1}raycastWood(){this.raycaster.setFromCamera(this.ndc,this.camera);const e=this.raycaster.intersectObjects(this.woodSystem.getInteractableMeshes(),!0);return e.length===0?null:this.woodSystem.getWoodIdFromObject(e[0].object)}getDragPlanePoint(){return this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.intersectPoint)?(this.intersectPoint.x=V.clamp(this.intersectPoint.x,-1.5,1.5),this.intersectPoint.z=V.clamp(this.intersectPoint.z,-1.35,1.05),this.intersectPoint):null}onPointerDown=e=>{if(!this.enabled)return;this.updateNdc(e);const t=this.raycastWood();if(!t)return;const i=this.sim.grabWood(t);i&&(this.activePointerId=e.pointerId,this.grabbedWoodId=t,this.woodSystem.setGrabbed(t),this.domElement.style.cursor="grabbing",this.lastWorldPos.set(i.position.x,Math.max(.24,i.position.y+.12),i.position.z),this.pointerVel.set(0,0,0),this.lastMoveTimestamp=performance.now(),this.hand.setInteractiveTarget(this.lastWorldPos,!0),this.onSparkKick())};onPointerMove=e=>{if(this.enabled&&!(this.activePointerId!==null&&e.pointerId!==this.activePointerId&&this.grabbedWoodId)){if(this.updateNdc(e),this.grabbedWoodId){const t=this.getDragPlanePoint();if(!t)return;const i=performance.now(),s=Math.max(.008,(i-this.lastMoveTimestamp)/1e3);this.lastMoveTimestamp=i;const o=.28,a=(t.x-this.lastWorldPos.x)/s,n=(t.z-this.lastWorldPos.z)/s;this.pointerVel.set(V.lerp(this.pointerVel.x,a,.45),1.65,V.lerp(this.pointerVel.z,n,.45));const l=Math.hypot(a,n);this.sim.moveWoodPosition(this.grabbedWoodId,t.x,o,t.z,l),this.lastWorldPos.set(t.x,o,t.z),this.hand.setInteractiveTarget(this.lastWorldPos,!0),l>.65&&this.onSparkKick()}else if(e.pointerType==="mouse"){const t=this.raycastWood();this.woodSystem.setHovered(t),this.domElement.style.cursor=t?"grab":"default"}}};onPointerUp=e=>{this.activePointerId!==null&&e.pointerId!==this.activePointerId||(this.releaseActiveGrab(),this.activePointerId=null)};releaseActiveGrab(){if(!this.grabbedWoodId)return;const e=this.grabbedWoodId;this.grabbedWoodId=null,this.woodSystem.setGrabbed(null),this.hand.setInteractiveTarget(null,!1),this.domElement.style.cursor="default";const t=this.pointerVel.clone();this.sim.releaseWood(e,{x:t.x,y:t.y,z:t.z}).thrown&&(t.multiplyScalar(1.35),t.y=Math.max(1.8,Math.min(4.2,t.length()*.55)),this.woodSystem.triggerThrowVisual(e,t)),this.onSparkKick()}dispose(){this.domElement.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}}function pa(f,e=8){const t=Math.floor(f.sampleRate*e),i=f.createBuffer(2,t,f.sampleRate),s=f.createBuffer(2,t,f.sampleRate),o=f.createBuffer(2,t,f.sampleRate);for(let a=0;a<2;a++){const n=i.getChannelData(a),l=s.getChannelData(a),h=o.getChannelData(a);let r=0,u=0,c=0,d=0,p=0,m=0,g=0,w=0;for(let y=0;y<t;y++){const x=Math.random()*2-1;n[y]=x,r=.99886*r+x*.0555179,u=.99332*u+x*.0750759,c=.969*c+x*.153852,d=.8665*d+x*.3104856,p=.55*p+x*.5329522,m=-.7616*m-x*.016898,l[y]=(r+u+c+d+p+m+g+x*.5362)*.11,g=x*.115926,w=(w+.024*x)/1.024,h[y]=Math.max(-1,Math.min(1,w*3.2))}const b=Math.min(Math.floor(f.sampleRate*.15),Math.floor(t/4));for(let y=0;y<b;y++){const x=y/b,S=t-b+y;n[S]=n[S]*(1-x)+n[y]*x,l[S]=l[S]*(1-x)+l[y]*x,h[S]=h[S]*(1-x)+h[y]*x}}return{white:i,pink:s,brown:o}}class it{constructor(e,t=Math.random){this.config=e,this.rng=t,this.timer=this.nextInterval(1)}timer;recentVariants=[];tick(e,t=1){return t<=.001?{triggered:!1,variant:0,intensity:0,pan:0,pitchJitter:1}:(this.timer-=e*t,this.timer>0?{triggered:!1,variant:0,intensity:0,pan:0,pitchJitter:1}:(this.timer=this.nextInterval(1),{triggered:!0,variant:this.pickNonRepeatingVariant(),intensity:.35+this.rng()*.65,pan:(this.rng()*2-1)*.78,pitchJitter:.82+this.rng()*.38}))}nextInterval(e){const t=Math.max(.001,this.rng()),i=-Math.log(t)*.45,s=Math.min(1,i);return(this.config.minInterval+s*(this.config.maxInterval-this.config.minInterval))*e}pickNonRepeatingVariant(){const e=Math.max(1,this.config.variantCount);if(e===1)return 0;const t=Math.min(e-1,3);let i=Math.floor(this.rng()*e),s=0;for(;this.recentVariants.includes(i)&&s<8;)i=Math.floor(this.rng()*e),s++;return this.recentVariants.push(i),this.recentVariants.length>t&&this.recentVariants.shift(),i}}class fa{constructor(e,t,i){this.ctx=e,this.buffers=t,this.output=i}createPanner(e){const t=this.ctx.createStereoPanner();return t.pan.value=Math.max(-.95,Math.min(.95,e)),t.connect(this.output),t}playWoodImpact(e,t=.7,i=0){const s=this.ctx.currentTime,o=Y[e],a=this.createPanner(i),n=Math.max(135,390-o.mass*82)*(.9+Math.random()*.22),l=[{mult:1,gain:.48,decay:.075},{mult:1.72,gain:.34,decay:.052},{mult:2.94,gain:.2,decay:.032}];for(const c of l){const d=this.ctx.createOscillator(),p=this.ctx.createGain();d.type="triangle",d.frequency.setValueAtTime(n*c.mult*1.12,s),d.frequency.exponentialRampToValueAtTime(n*c.mult*.88,s+c.decay),p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(c.gain*t,s+.0025),p.gain.exponentialRampToValueAtTime(1e-4,s+c.decay),d.connect(p).connect(a),d.start(s),d.stop(s+c.decay+.01)}const h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=n*3.2,r.Q.value=2.6;const u=this.ctx.createGain();if(u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(.42*t,s+.002),u.gain.exponentialRampToValueAtTime(1e-4,s+.045),h.connect(r).connect(u).connect(a),h.start(s,Math.random()*4,.06),t>.3){const c=.085+Math.random()*.075,d=s+c,p=this.ctx.createOscillator(),m=this.ctx.createGain();p.type="triangle",p.frequency.setValueAtTime(n*1.24,d),p.frequency.exponentialRampToValueAtTime(n*.96,d+.045),m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(.24*t,d+.002),m.gain.exponentialRampToValueAtTime(1e-4,d+.05),p.connect(m).connect(a),p.start(d),p.stop(d+.06)}}playWoodMove(e,t=0){const i=this.ctx.currentTime,s=this.createPanner(t),o=Math.min(.32,.08+e*.14),a=this.ctx.createBufferSource();a.buffer=this.buffers.pink;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(420+Math.random()*500,i),n.Q.value=1.8;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(o,i+.025),l.gain.exponentialRampToValueAtTime(1e-4,i+.14),a.connect(n).connect(l).connect(s),a.start(i,Math.random()*5,.16)}playWoodThrow(e,t,i=0){const s=this.ctx.currentTime,o=this.createPanner(i),a=this.ctx.createBufferSource();a.buffer=this.buffers.pink;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(280,s),n.frequency.exponentialRampToValueAtTime(920,s+.12),n.frequency.exponentialRampToValueAtTime(210,s+.3),n.Q.value=1.4;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.35,s+.1),l.gain.exponentialRampToValueAtTime(1e-4,s+.34),a.connect(n).connect(l).connect(o),a.start(s,Math.random()*5,.36);const h=s+.52;if(t){const r=this.ctx.createOscillator(),u=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(175,h),r.frequency.exponentialRampToValueAtTime(480,h+.085),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.45,h+.01),u.gain.exponentialRampToValueAtTime(1e-4,h+.12),r.connect(u).connect(o),r.start(h),r.stop(h+.14);const c=this.ctx.createBufferSource();c.buffer=this.buffers.white;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(1400,h),d.frequency.exponentialRampToValueAtTime(420,h+.55),d.Q.value=.85;const p=this.ctx.createGain();p.gain.setValueAtTime(1e-4,h),p.gain.linearRampToValueAtTime(.42,h+.03),p.gain.exponentialRampToValueAtTime(1e-4,h+.62),c.connect(d).connect(p).connect(o),c.start(h,Math.random()*5,.65)}else setTimeout(()=>this.playWoodImpact(e,.5,i),520)}playPaperAdd(e){const t=this.ctx.currentTime,i=this.createPanner((Math.random()-.5)*.3);for(let s=0;s<4;s++){const o=t+s*.09+Math.random()*.04,a=this.ctx.createBufferSource();a.buffer=this.buffers.white;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=2600+Math.random()*2200,n.Q.value=1.6;const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(.28+Math.random()*.14,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+.085),a.connect(n).connect(l).connect(i),a.start(o,Math.random()*5,.1)}if(e){const s=t+.34,o=this.ctx.createBufferSource();o.buffer=this.buffers.pink;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(340,s),a.frequency.exponentialRampToValueAtTime(1150,s+.35),a.frequency.exponentialRampToValueAtTime(280,s+1.15);const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(.42,s+.2),n.gain.exponentialRampToValueAtTime(1e-4,s+1.25),o.connect(a).connect(n).connect(i),o.start(s,Math.random()*4,1.3)}}playKerosene(e){const t=this.ctx.currentTime,i=this.createPanner(-.12);for(let s=0;s<5;s++){const o=t+s*.11,a=this.ctx.createOscillator(),n=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(280+s*24,o),a.frequency.exponentialRampToValueAtTime(520+Math.random()*140,o+.075),n.gain.setValueAtTime(1e-4,o),n.gain.linearRampToValueAtTime(.16,o+.015),n.gain.exponentialRampToValueAtTime(1e-4,o+.095),a.connect(n).connect(i),a.start(o),a.stop(o+.1)}if(e){const s=t+.28,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(105,s),o.frequency.exponentialRampToValueAtTime(38,s+.55),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.55,s+.06),a.gain.exponentialRampToValueAtTime(1e-4,s+.72),o.connect(a).connect(i),o.start(s),o.stop(s+.75);const n=this.ctx.createBufferSource();n.buffer=this.buffers.brown;const l=this.ctx.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(240,s),l.frequency.exponentialRampToValueAtTime(1650,s+.22),l.frequency.exponentialRampToValueAtTime(360,s+2.2);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.88,s+.14),h.gain.exponentialRampToValueAtTime(1e-4,s+2.35),n.connect(l).connect(h).connect(i),n.start(s,Math.random()*3,2.4)}}playWaterExtinguish(e){const t=this.ctx.currentTime,i=this.createPanner(.06),s=this.ctx.createBufferSource();s.buffer=this.buffers.pink;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1250,t+.12),o.frequency.exponentialRampToValueAtTime(320,t+1),o.Q.value=.7;const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t+.1),a.gain.linearRampToValueAtTime(.75,t+.24),a.gain.exponentialRampToValueAtTime(1e-4,t+1.15),s.connect(o).connect(a).connect(i),s.start(t+.1,Math.random()*4,1.2);const n=Math.max(.35,Math.min(1,.35+e*.65)),l=t+.24,h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2200,l),r.frequency.exponentialRampToValueAtTime(1100,l+4.8);const u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(9800,l),u.frequency.exponentialRampToValueAtTime(3400,l+4.8);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(.68*n,l+.14),c.gain.setTargetAtTime(.18*n,l+.85,.9),c.gain.exponentialRampToValueAtTime(1e-4,l+5.2),h.connect(r).connect(u).connect(c).connect(i),h.start(l,Math.random()*2,5.4);for(let d=0;d<14;d++){const p=l+.18+Math.pow(d/14,1.35)*3.8+Math.random()*.18,m=this.ctx.createBufferSource();m.buffer=this.buffers.white;const g=this.ctx.createBiquadFilter();g.type="bandpass",g.frequency.value=3200+Math.random()*4200,g.Q.value=4.5;const w=this.ctx.createGain();w.gain.setValueAtTime(1e-4,p),w.gain.linearRampToValueAtTime((.22-d*.01)*n,p+.004),w.gain.exponentialRampToValueAtTime(1e-4,p+.055),m.connect(g).connect(w).connect(this.createPanner((Math.random()-.5)*.5)),m.start(p,Math.random()*5,.07)}}playMatchStrike(){const e=this.ctx.currentTime,t=this.createPanner(-.18),i=this.ctx.createBufferSource();i.buffer=this.buffers.white;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(3400,e),s.frequency.linearRampToValueAtTime(5200,e+.12),s.Q.value=2.2;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.32,e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+.14),i.connect(s).connect(o).connect(t),i.start(e,Math.random()*5,.16);const a=e+.11,n=this.ctx.createBufferSource();n.buffer=this.buffers.pink;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(1800,a),l.frequency.exponentialRampToValueAtTime(900,a+.65);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(.45,a+.035),h.gain.exponentialRampToValueAtTime(1e-4,a+.75),n.connect(l).connect(h).connect(t),n.start(a,Math.random()*4,.8)}playMatchIgnite(){const e=this.ctx.currentTime,t=this.createPanner(0),i=this.ctx.createBufferSource();i.buffer=this.buffers.brown;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(220,e),s.frequency.exponentialRampToValueAtTime(680,e+.35),s.frequency.exponentialRampToValueAtTime(260,e+1.1);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.5,e+.16),o.gain.exponentialRampToValueAtTime(1e-4,e+1.2),i.connect(s).connect(o).connect(t),i.start(e,Math.random()*4,1.3)}}class ga{constructor(e,t){this.bus=e,this.mixer=structuredClone(t),this.bindSimulationEvents()}ctx=null;buffers=null;foley=null;masterGain=null;fireBus=null;riverBus=null;windBus=null;natureBus=null;foleyBus=null;fireRumbleGain=null;fireRumbleFilter=null;fireFlutterGain=null;fireFlutterFilter=null;blowAirGain=null;blowAirFilter=null;blowRoarGain=null;riverWashFilter=null;riverRapidsGain=null;windGain=null;windFilter=null;windPanner=null;crackleSeq=new it({minInterval:.06,maxInterval:.34,variantCount:6});popSeq=new it({minInterval:.45,maxInterval:2.3,variantCount:5});gurgleSeq=new it({minInterval:.16,maxInterval:.72,variantCount:6});birdSeq=new it({minInterval:3.4,maxInterval:10.5,variantCount:7});cricketSeq=new it({minInterval:.9,maxInterval:2.6,variantCount:4});mixer;isInitialized=!1;isUnlocked=!1;unsubs=[];lastMoveSfxTime=0;get unlocked(){return this.isUnlocked}async unlock(){if(typeof window>"u")return!1;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;if(this.ctx||(this.ctx=new e,this.setupGraph(this.ctx),this.isInitialized=!0),this.ctx.state==="suspended")try{await this.ctx.resume()}catch{return!1}return this.isUnlocked=this.ctx.state==="running",this.applyMixerGains(),this.isUnlocked}updateMixer(e){this.mixer=structuredClone(e),this.applyMixerGains()}setupGraph(e){this.buffers=pa(e,8);const t=e.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=18,t.ratio.value=4,t.attack.value=.006,t.release.value=.18,this.masterGain=e.createGain(),this.masterGain.gain.value=0,this.masterGain.connect(t).connect(e.destination),this.fireBus=e.createGain(),this.riverBus=e.createGain(),this.windBus=e.createGain(),this.natureBus=e.createGain(),this.foleyBus=e.createGain(),this.fireBus.connect(this.masterGain),this.riverBus.connect(this.masterGain),this.windBus.connect(this.masterGain),this.natureBus.connect(this.masterGain),this.foleyBus.connect(this.masterGain),this.foley=new fa(e,this.buffers,this.foleyBus);const i=e.createBufferSource();i.buffer=this.buffers.brown,i.loop=!0,this.fireRumbleFilter=e.createBiquadFilter(),this.fireRumbleFilter.type="lowpass",this.fireRumbleFilter.frequency.value=195,this.fireRumbleFilter.Q.value=.7,this.fireRumbleGain=e.createGain(),this.fireRumbleGain.gain.value=.35,i.connect(this.fireRumbleFilter).connect(this.fireRumbleGain).connect(this.fireBus),i.start();const s=e.createBufferSource();s.buffer=this.buffers.pink,s.loop=!0,this.fireFlutterFilter=e.createBiquadFilter(),this.fireFlutterFilter.type="bandpass",this.fireFlutterFilter.frequency.value=480,this.fireFlutterFilter.Q.value=.9,this.fireFlutterGain=e.createGain(),this.fireFlutterGain.gain.value=.14,s.connect(this.fireFlutterFilter).connect(this.fireFlutterGain).connect(this.fireBus),s.start(0,2.3);const o=e.createBufferSource();o.buffer=this.buffers.white,o.loop=!0,this.blowAirFilter=e.createBiquadFilter(),this.blowAirFilter.type="bandpass",this.blowAirFilter.frequency.value=540,this.blowAirFilter.Q.value=3.4,this.blowAirGain=e.createGain(),this.blowAirGain.gain.value=1e-4;const a=e.createStereoPanner();a.pan.value=-.18,o.connect(this.blowAirFilter).connect(this.blowAirGain).connect(a).connect(this.foleyBus),o.start(0,1.1);const n=e.createBufferSource();n.buffer=this.buffers.brown,n.loop=!0;const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=320,l.Q.value=.8,this.blowRoarGain=e.createGain(),this.blowRoarGain.gain.value=1e-4,n.connect(l).connect(this.blowRoarGain).connect(this.fireBus),n.start(0,3.7);const h=e.createBufferSource();h.buffer=this.buffers.brown,h.loop=!0,this.riverWashFilter=e.createBiquadFilter(),this.riverWashFilter.type="bandpass",this.riverWashFilter.frequency.value=340,this.riverWashFilter.Q.value=.55;const r=e.createGain();r.gain.value=.34,h.connect(this.riverWashFilter).connect(r).connect(this.riverBus),h.start(0,.7);const u=e.createBufferSource();u.buffer=this.buffers.pink,u.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1480,c.Q.value=.65,this.riverRapidsGain=e.createGain(),this.riverRapidsGain.gain.value=.17,u.connect(c).connect(this.riverRapidsGain).connect(this.riverBus),u.start(0,4.2);const d=e.createBufferSource();d.buffer=this.buffers.pink,d.loop=!0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=310,this.windFilter.Q.value=2.1,this.windGain=e.createGain(),this.windGain.gain.value=.14,this.windPanner=e.createStereoPanner(),this.windPanner.pan.value=0,d.connect(this.windFilter).connect(this.windGain).connect(this.windPanner).connect(this.windBus),d.start(0,1.9),this.applyMixerGains()}applyMixerGains(){if(!this.ctx||!this.masterGain||!this.fireBus||!this.riverBus||!this.windBus||!this.natureBus||!this.foleyBus)return;const e=this.ctx.currentTime,t=.08,i=this.mixer.masterMuted?0:this.mixer.masterVolume;this.masterGain.gain.setTargetAtTime(i,e,t),this.fireBus.gain.setTargetAtTime(this.mixer.fire.enabled?this.mixer.fire.volume:0,e,t),this.riverBus.gain.setTargetAtTime(this.mixer.river.enabled?this.mixer.river.volume:0,e,t),this.windBus.gain.setTargetAtTime(this.mixer.wind.enabled?this.mixer.wind.volume:0,e,t),this.natureBus.gain.setTargetAtTime(this.mixer.nature.enabled?this.mixer.nature.volume:0,e,t),this.foleyBus.gain.setTargetAtTime(this.mixer.masterMuted?0:.95,e,t)}bindSimulationEvents(){this.unsubs.push(this.bus.on("wood:added",({speciesId:e,impactForce:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodImpact(e,t,i)}),this.bus.on("wood:dropped",({speciesId:e,impactForce:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodImpact(e,t,i)}),this.bus.on("wood:moved",({speed:e,pan:t})=>{const i=performance.now();this.isUnlocked&&i-this.lastMoveSfxTime>120&&(this.lastMoveSfxTime=i,this.foley?.playWoodMove(e,t))}),this.bus.on("wood:thrown",({speciesId:e,intoRiver:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodThrow(e,t,i)}),this.bus.on("paper:added",()=>{this.isUnlocked&&this.foley?.playPaperAdd(!0)}),this.bus.on("kerosene:poured",()=>{this.isUnlocked&&this.foley?.playKerosene(!0)}),this.bus.on("water:extinguish",({intensityBefore:e})=>{this.isUnlocked&&this.foley?.playWaterExtinguish(e)}),this.bus.on("relight:match_strike",()=>{this.isUnlocked&&this.foley?.playMatchStrike()}),this.bus.on("relight:match_ignite",()=>{this.isUnlocked&&this.foley?.playMatchIgnite()}))}update(e,t,i,s,o,a){if(!this.isInitialized||!this.isUnlocked||!this.ctx||!this.buffers)return;const n=this.ctx.currentTime,l=i.phase!=="extinguished",h=l?Math.min(1.6,i.intensity*.85+i.keroseneFuel*.6+i.paperFlare*.35):0,r=.88+.12*Math.sin(t*6.4)+.08*Math.cos(t*11.7);if(this.fireRumbleGain&&this.fireRumbleFilter&&this.fireFlutterGain&&this.fireFlutterFilter&&(this.fireRumbleGain.gain.setTargetAtTime(h*.42*r,n,.07),this.fireRumbleFilter.frequency.setTargetAtTime(145+h*190+i.keroseneFuel*240+s.strength*75,n,.09),this.fireFlutterGain.gain.setTargetAtTime(h*(.14+s.strength*.14+i.keroseneFuel*.22)*r,n,.07),this.fireFlutterFilter.frequency.setTargetAtTime(390+h*280+Math.sin(t*3.7)*95,n,.08)),this.blowAirGain&&this.blowAirFilter&&this.blowRoarGain){const u=a?.34:1e-4,c=a&&l?.44+i.emberHeat*.35:1e-4;this.blowAirGain.gain.setTargetAtTime(u,n,.06),this.blowAirFilter.frequency.setTargetAtTime(510+Math.sin(t*9.5)*45,n,.05),this.blowRoarGain.gain.setTargetAtTime(c,n,.08)}if(this.riverWashFilter&&this.riverRapidsGain){const u=.9+.1*Math.sin(t*.72)+.06*Math.cos(t*1.65);this.riverWashFilter.frequency.setTargetAtTime(320+u*65,n,.15),this.riverRapidsGain.gain.setTargetAtTime(.16*u,n,.15)}if(this.windGain&&this.windFilter&&this.windPanner&&(this.windGain.gain.setTargetAtTime(.05+s.strength*.34,n,.18),this.windFilter.frequency.setTargetAtTime(210+s.strength*540,n,.22),this.windPanner.pan.setTargetAtTime(s.pan,n,.22)),this.mixer.fire.enabled&&l&&(i.intensity>.08||i.emberHeat>.25)){const u=(.45+i.intensity*1.15+i.blowBoost*1.8+i.paperFlare*1.2)*o,c=this.crackleSeq.tick(e,u);c.triggered&&this.spawnFireCrackle(c.variant,c.intensity*Math.min(1.2,.4+i.intensity),c.pan*.55,c.pitchJitter);const d=(.35+i.intensity*.85+i.blowBoost*1.2)*o,p=this.popSeq.tick(e,d);p.triggered&&this.spawnWoodSnapPop(p.intensity,p.pan*.5,p.pitchJitter)}if(this.mixer.river.enabled){const u=this.gurgleSeq.tick(e,1);u.triggered&&this.spawnRiverGurgle(u.intensity,u.pan,u.pitchJitter)}if(this.mixer.nature.enabled){const u=this.birdSeq.tick(e,1);u.triggered&&this.spawnDuskBirdPhrase(u.variant,u.intensity,u.pan,u.pitchJitter);const c=this.cricketSeq.tick(e,1);c.triggered&&this.spawnTwilightCricket(c.intensity,c.pan,c.pitchJitter)}}spawnFireCrackle(e,t,i,s){if(!this.ctx||!this.buffers||!this.fireBus)return;const o=this.ctx.currentTime,a=this.ctx.createStereoPanner();a.pan.value=i,a.connect(this.fireBus);const n=e%3===0?2:1;for(let l=0;l<n;l++){const h=o+l*(.018+Math.random()*.028),r=this.ctx.createBufferSource();r.buffer=this.buffers.white;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=(2100+e*620)*s,u.Q.value=2.8+e%3*1.4;const c=this.ctx.createGain(),d=.01+e%2*.018;c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(.28*t,h+.0015),c.gain.exponentialRampToValueAtTime(1e-4,h+d),r.connect(u).connect(c).connect(a),r.start(h,Math.random()*6,d+.01)}}spawnWoodSnapPop(e,t,i){if(!this.ctx||!this.buffers||!this.fireBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.fireBus);const a=this.ctx.createOscillator(),n=this.ctx.createGain();a.type="triangle";const l=(820+Math.random()*680)*i;a.frequency.setValueAtTime(l,s),a.frequency.exponentialRampToValueAtTime(l*.34,s+.024),n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(.36*e,s+.0012),n.gain.exponentialRampToValueAtTime(1e-4,s+.028),a.connect(n).connect(o),a.start(s),a.stop(s+.032);const h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=3400;const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,s),u.gain.linearRampToValueAtTime(.16*e,s+.003),u.gain.exponentialRampToValueAtTime(1e-4,s+.055),h.connect(r).connect(u).connect(o),h.start(s,Math.random()*6,.065)}spawnRiverGurgle(e,t,i){if(!this.ctx||!this.riverBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.riverBus);const a=this.ctx.createOscillator(),n=this.ctx.createGain();a.type="sine";const l=(360+Math.random()*440)*i,h=.05+Math.random()*.075;a.frequency.setValueAtTime(l,s),a.frequency.exponentialRampToValueAtTime(l*(1.45+Math.random()*.55),s+h),n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(.038*e,s+h*.25),n.gain.exponentialRampToValueAtTime(1e-4,s+h),a.connect(n).connect(o),a.start(s),a.stop(s+h+.01)}spawnDuskBirdPhrase(e,t,i,s){if(!this.ctx||!this.natureBus)return;const o=this.ctx.currentTime,a=this.ctx.createStereoPanner();a.pan.value=i;const n=this.ctx.createBiquadFilter();if(n.type="lowpass",n.frequency.value=4600,n.connect(a).connect(this.natureBus),e===6){const r=[{offset:0,dur:.36,f0:410,f1:375},{offset:.58,dur:.16,f0:425,f1:395},{offset:.82,dur:.42,f0:400,f1:355}];for(const u of r){const c=this.ctx.createOscillator(),d=this.ctx.createGain();c.type="sine",c.frequency.setValueAtTime(u.f0*s,o+u.offset),c.frequency.exponentialRampToValueAtTime(u.f1*s,o+u.offset+u.dur),d.gain.setValueAtTime(1e-4,o+u.offset),d.gain.linearRampToValueAtTime(.048*t,o+u.offset+.06),d.gain.exponentialRampToValueAtTime(1e-4,o+u.offset+u.dur),c.connect(d).connect(n),c.start(o+u.offset),c.stop(o+u.offset+u.dur+.02)}return}const l=2+e%3,h=(2100+e*260%1200)*s;for(let r=0;r<l;r++){const u=o+r*(.13+Math.random()*.07),c=.09+Math.random()*.08,d=this.ctx.createOscillator(),p=this.ctx.createGain();d.type="sine";const m=r%2===0?1:1.18+e%3*.08,g=h*m,w=g*(e%2===0?1.24:.82);d.frequency.setValueAtTime(g,u),d.frequency.exponentialRampToValueAtTime(w,u+c),p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(.036*t,u+c*.25),p.gain.exponentialRampToValueAtTime(1e-4,u+c),d.connect(p).connect(n),d.start(u),d.stop(u+c+.02)}}spawnTwilightCricket(e,t,i){if(!this.ctx||!this.natureBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.natureBus);const a=4250*(.94+i*.08);for(let n=0;n<3;n++){const l=s+n*.055,h=this.ctx.createOscillator(),r=this.ctx.createGain();h.type="sine",h.frequency.value=a,r.gain.setValueAtTime(1e-4,l),r.gain.linearRampToValueAtTime(.015*e,l+.008),r.gain.exponentialRampToValueAtTime(1e-4,l+.038),h.connect(r).connect(o),h.start(l),h.stop(l+.042)}}dispose(){for(const e of this.unsubs)e();this.unsubs.length=0,this.ctx&&(this.ctx.close(),this.ctx=null)}}class va{constructor(e,t,i){this.state=t,this.cb=i,this.root=e,this.renderInitial(),this.sync(t)}root;woodDrawerOpen=!1;soundOpen=!1;speedOpen=!1;toastTimer=null;toastText="";flameDot;statusTitle;statusMeta;audioPrompt;modeBanner;toastBanner;blowHoldWrap;blowHoldBtn;woodDrawer;soundPanel;speedPanel;btnWood;btnBlow;btnPutOff;btnRelight;btnOrbit;btnResetCam;btnSpeedLabel;btnSound;renderInitial(){const t=typeof window<"u"&&window.location.pathname.startsWith("/campfire")?`<a class="icon-pill portfolio-back-pill" href="/" title="Back to BeyondComponents Portfolio">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          <span class="pill-label">Portfolio</span>
        </a>`:"";this.root.innerHTML=`
      <div class="hud-top">
        <div class="top-left-group hud-interactive">
          ${t}
          <div class="status-pill" data-testid="fire-status">
            <span class="flame-dot" id="hud-flame-dot"></span>
            <span class="status-title" id="hud-status-title">Crackling</span>
            <span class="status-meta" id="hud-status-meta">6 logs • 1x</span>
          </div>
        </div>

        <div class="top-right-tools hud-interactive">
          <button class="icon-pill" id="btn-speed" title="Burning speed (1x = 10 min/log)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span id="btn-speed-label">1x</span>
          </button>

          <button class="icon-pill" id="btn-orbit" title="Toggle 3D Camera Rotation & Zoom">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9"/></svg>
            <span class="pill-label">3D Orbit</span>
          </button>

          <button class="icon-pill" id="btn-reset-cam" style="display:none;" title="Return to Seated View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
            <span class="pill-label">Reset</span>
          </button>

          <button class="icon-pill" id="btn-sound" title="Soundscape Mixer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            <span class="pill-label">Sounds</span>
          </button>
        </div>
      </div>

      <!-- Sound Mixer Popover -->
      <div class="popover-panel hud-interactive" id="sound-panel">
        <div class="popover-header">
          <span>Dynamic Soundscape</span>
          <button class="toggle-chip on" id="toggle-master">Sound On</button>
        </div>
        ${this.buildMixerRow("fire","Fire & Crackle",this.state.sound.fire.volume,this.state.sound.fire.enabled)}
        ${this.buildMixerRow("river","Flowing River",this.state.sound.river.volume,this.state.sound.river.enabled)}
        ${this.buildMixerRow("wind","Stereo Wind",this.state.sound.wind.volume,this.state.sound.wind.enabled)}
        ${this.buildMixerRow("nature","Birds & Dusk",this.state.sound.nature.volume,this.state.sound.nature.enabled)}
      </div>

      <!-- Burn Speed Popover -->
      <div class="popover-panel hud-interactive" id="speed-panel">
        <div class="popover-header">
          <span>Log Burn Speed</span>
          <span>1x = 10 min</span>
        </div>
        <div class="speed-grid" id="speed-grid">
          ${to.map(i=>`<button class="speed-btn ${i===this.state.burnSpeed?"active":""}" data-speed="${i}">${i}x</button>`).join("")}
        </div>
        <div class="speed-note">
          Controls how quickly logs char, glow, and turn into ashes. Use 10x–30x for a timelapse burn.
        </div>
      </div>

      <!-- Center contextual banners & Blow Hold control -->
      <div class="center-banners">
        <div class="context-banner audio-prompt hud-interactive" id="audio-prompt">
          <span>Tap anywhere to enable 3D stereo bonfire & river audio</span>
        </div>
        <div class="context-banner hidden" id="mode-banner"></div>
        <div class="context-banner hidden" id="toast-banner"></div>
        <div class="blow-hold-wrap hud-interactive" id="blow-hold-wrap">
          <button class="blow-hold-btn" id="blow-hold-btn">Hold to Blow Through Pipe</button>
        </div>
      </div>

      <!-- Bottom Wood Drawer + Main Action Dock -->
      <div class="hud-bottom">
        <div class="wood-drawer hud-interactive" id="wood-drawer">
          ${eo.map(i=>`
              <button class="wood-card" data-wood="${i.id}">
                <img class="wood-thumb" src="${i.thumbnail}" alt="${i.name}" loading="eager" />
                <div class="wood-name">${i.name}</div>
                <div class="wood-sub">${i.subtitle}</div>
              </button>
            `).join("")}
        </div>

        <div class="action-dock hud-interactive" role="toolbar" aria-label="Bonfire actions">
          <button class="action-btn" id="act-wood" data-testid="btn-add-wood">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 18 19 6"/><path d="M5 6l14 12"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/></svg>
            <span>Add Wood</span>
          </button>

          <button class="action-btn" id="act-paper" data-testid="btn-add-paper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>
            <span>Paper</span>
          </button>

          <button class="action-btn" id="act-kerosene" data-testid="btn-add-kerosene">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
            <span>Kerosene</span>
          </button>

          <button class="action-btn" id="act-blow" data-testid="btn-blow-pipe">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>
            <span>Blow Pipe</span>
          </button>

          <button class="action-btn danger" id="act-putoff" data-testid="btn-put-off">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16l-1.5 9.5a2 2 0 0 1-2 1.5H7.5a2 2 0 0 1-2-1.5L4 10z"/><path d="M7 10a5 5 0 0 1 10 0"/></svg>
            <span>Put Off</span>
          </button>

          <button class="action-btn relight hidden" id="act-relight" data-testid="btn-relight">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>
            <span>Light Fire</span>
          </button>
        </div>
      </div>
    `,this.cacheRefs(),this.wireEvents()}buildMixerRow(e,t,i,s){return`
      <div class="mixer-row">
        <button class="toggle-chip ${s?"on":""}" data-channel-toggle="${e}">${t.split(" ")[0]}</button>
        <input class="mixer-slider" type="range" min="0" max="1" step="0.02" value="${i}" data-channel-vol="${e}" aria-label="${t} volume" />
        <span style="font-size:11px;color:var(--text-dim);min-width:28px;text-align:right;" id="vol-label-${e}">${Math.round(i*100)}%</span>
      </div>
    `}cacheRefs(){this.flameDot=this.root.querySelector("#hud-flame-dot"),this.statusTitle=this.root.querySelector("#hud-status-title"),this.statusMeta=this.root.querySelector("#hud-status-meta"),this.audioPrompt=this.root.querySelector("#audio-prompt"),this.modeBanner=this.root.querySelector("#mode-banner"),this.toastBanner=this.root.querySelector("#toast-banner"),this.blowHoldWrap=this.root.querySelector("#blow-hold-wrap"),this.blowHoldBtn=this.root.querySelector("#blow-hold-btn"),this.woodDrawer=this.root.querySelector("#wood-drawer"),this.soundPanel=this.root.querySelector("#sound-panel"),this.speedPanel=this.root.querySelector("#speed-panel"),this.btnWood=this.root.querySelector("#act-wood"),this.btnBlow=this.root.querySelector("#act-blow"),this.btnPutOff=this.root.querySelector("#act-putoff"),this.btnRelight=this.root.querySelector("#act-relight"),this.btnOrbit=this.root.querySelector("#btn-orbit"),this.btnResetCam=this.root.querySelector("#btn-reset-cam"),this.btnSpeedLabel=this.root.querySelector("#btn-speed-label"),this.btnSound=this.root.querySelector("#btn-sound")}wireEvents(){this.audioPrompt.addEventListener("click",()=>this.cb.onUnlockAudio()),this.btnWood.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.woodDrawerOpen=!this.woodDrawerOpen,this.soundOpen=!1,this.speedOpen=!1,this.updatePanels()}),this.woodDrawer.querySelectorAll("[data-wood]").forEach(o=>{o.addEventListener("click",()=>{this.cb.onUnlockAudio();const a=o.dataset.wood;this.cb.onAddWood(a)})}),this.root.querySelector("#act-paper").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onAddPaper()}),this.root.querySelector("#act-kerosene").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onAddKerosene()}),this.btnBlow.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers();const o=this.state.mode==="blowpipe"?"idle":"blowpipe";this.cb.onSetMode(o)}),this.btnPutOff.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onPutOffFire()}),this.btnRelight.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onRelightFire()});const e=o=>{o.preventDefault(),this.cb.onUnlockAudio(),this.blowHoldBtn.classList.add("blowing"),this.cb.onSetBlowing(!0)},t=()=>{this.blowHoldBtn.classList.remove("blowing"),this.cb.onSetBlowing(!1)};this.blowHoldBtn.addEventListener("pointerdown",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t),this.btnOrbit.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.cb.onToggleCameraOrbit()}),this.btnResetCam.addEventListener("click",()=>{this.cb.onResetCamera()}),this.btnSound.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.soundOpen=!this.soundOpen,this.speedOpen=!1,this.woodDrawerOpen=!1,this.updatePanels()}),this.root.querySelector("#btn-speed").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.speedOpen=!this.speedOpen,this.soundOpen=!1,this.woodDrawerOpen=!1,this.updatePanels()}),this.root.querySelectorAll("[data-speed]").forEach(o=>{o.addEventListener("click",()=>{const a=Number(o.dataset.speed);this.cb.onSetBurnSpeed(a),this.root.querySelectorAll("[data-speed]").forEach(n=>n.classList.toggle("active",Number(n.dataset.speed)===a))})});const i=this.root.querySelector("#toggle-master");i.addEventListener("click",()=>{const o=structuredClone(this.state.sound);o.masterMuted=!o.masterMuted,i.classList.toggle("on",!o.masterMuted),i.textContent=o.masterMuted?"Muted":"Sound On",this.cb.onUpdateSound(o)});const s=["fire","river","wind","nature"];for(const o of s){const a=this.root.querySelector(`[data-channel-toggle="${o}"]`),n=this.root.querySelector(`[data-channel-vol="${o}"]`),l=this.root.querySelector(`#vol-label-${o}`);a.addEventListener("click",()=>{const h=structuredClone(this.state.sound);h[o].enabled=!h[o].enabled,a.classList.toggle("on",h[o].enabled),this.cb.onUpdateSound(h)}),n.addEventListener("input",()=>{const h=parseFloat(n.value);l.textContent=`${Math.round(h*100)}%`;const r=structuredClone(this.state.sound);r[o].volume=h,h>0&&!r[o].enabled&&(r[o].enabled=!0,a.classList.add("on")),this.cb.onUpdateSound(r)})}}showToast(e,t=3e3){this.toastText=e,this.toastBanner.textContent=e,this.toastBanner.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastBanner.classList.add("hidden"),this.toastText=""},t)}closePopovers(){this.woodDrawerOpen=!1,this.soundOpen=!1,this.speedOpen=!1,this.updatePanels()}updatePanels(){this.woodDrawer.classList.toggle("open",this.woodDrawerOpen),this.soundPanel.classList.toggle("open",this.soundOpen),this.speedPanel.classList.toggle("open",this.speedOpen),this.btnWood.classList.toggle("active",this.woodDrawerOpen),this.btnSound.classList.toggle("active",this.soundOpen)}sync(e){this.state=e;const{metrics:t,mode:i,cameraOrbitEnabled:s,burnSpeed:o,audioUnlocked:a,activeRelightStep:n}=e;this.flameDot.className=`flame-dot ${t.phase}`,t.phase==="relighting"?this.statusTitle.textContent=n||"Relighting fire...":t.phase==="extinguished"?this.statusTitle.textContent=t.steamLevel>.12?"Steaming Out":"Extinguished":t.phase==="smoldering"?this.statusTitle.textContent="Glowing Embers":t.keroseneFuel>.2||t.intensity>1.35?this.statusTitle.textContent=t.sideRockWoodCount>=3?"Raging Bonfire":"Roaring Flame":t.freshFuelSurge>.25?this.statusTitle.textContent="Flaring Up":this.statusTitle.textContent="Crackling",this.statusMeta.textContent=`${t.activeWoodCount} logs • ${o}x`,this.btnSpeedLabel.textContent=`${o}x`,this.audioPrompt.classList.toggle("hidden",a),this.btnBlow.classList.toggle("active",i==="blowpipe"),this.blowHoldWrap.classList.toggle("visible",i==="blowpipe"),i==="blowpipe"?(this.modeBanner.textContent="Hollow Blowpipe aimed at coals • Hold button (or Spacebar) to blow oxygen",this.modeBanner.classList.remove("hidden")):t.phase==="relighting"&&n?(this.modeBanner.textContent=n,this.modeBanner.classList.remove("hidden")):this.modeBanner.classList.add("hidden");const l=t.phase==="extinguished",h=t.phase==="relighting";this.btnRelight.classList.toggle("hidden",!l),this.btnPutOff.classList.toggle("hidden",l),this.btnPutOff.disabled=h,this.btnOrbit.classList.toggle("active",s),this.btnResetCam.style.display=s?"inline-flex":"none"}}class ba{constructor(e,t){this.canvas=e,this.state=Js(),this.quality=$s(this.state.qualityTier),this.sim=new vo(this.bus);const i=window.innerWidth,s=window.innerHeight;this.renderer=new Fs({canvas:e,antialias:this.quality.tier!=="mobile",powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.maxPixelRatio)),this.renderer.setSize(i,s,!1),this.renderer.toneMapping=Ui,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=fi,this.cameraCtrl=new Fo(e,i,s),this.lighting=new Io(this.scene,this.quality),this.scene.add(this.lighting.group),this.lighting.buildHdriEnvironment(this.renderer,this.scene),this.environment=new Vo(this.textures,this.quality),this.scene.add(this.environment.group),this.river=new Uo(this.textures,this.quality,this.environment.riverRocks),this.scene.add(this.river.mesh),this.volumetricLight=new Zo(this.lighting.moonDirection),this.scene.add(this.volumetricLight.group),this.flameRig=new $o(this.cameraCtrl.camera,this.textures,this.quality),this.scene.add(this.flameRig.group),this.woodSystem=new Jo(this.textures),this.scene.add(this.woodSystem.group),this.particles=new oa(this.textures,this.quality),this.scene.add(this.particles.group),this.foreground=new ua(this.textures),this.scene.add(this.foreground.group),this.props3D=new da,this.scene.add(this.props3D.group),(this.quality.enableBloom||this.quality.enableGTAO)&&(this.composer=new Gs(this.renderer),this.composer.addPass(new Us(this.scene,this.cameraCtrl.camera)),this.quality.enableGTAO&&(this.gtaoPass=new se(this.scene,this.cameraCtrl.camera,i,s),this.gtaoPass.output=se.OUTPUT.Default,this.gtaoPass.blendIntensity=.38,this.gtaoPass.updateGtaoMaterial({radius:.28,distanceExponent:1.5,thickness:1,samples:12}),this.composer.addPass(this.gtaoPass)),this.quality.enableBloom&&(this.bloomPass=new We(new R(i,s),this.quality.bloomStrength*.48,.45,1.06),this.composer.addPass(this.bloomPass)),this.composer.addPass(new Xs)),this.moveCtrl=new ma(e,this.cameraCtrl.camera,this.sim,this.woodSystem,this.foreground,()=>this.particles.triggerSparkBurst(.35)),this.moveCtrl.setEnabled(!0),this.audio=new ga(this.bus,this.state.sound),this.hud=new va(t,this.state,{onUnlockAudio:()=>void this.unlockAudio(),onAddWood:o=>this.handleAddWood(o),onAddPaper:()=>this.handleAddPaper(),onAddKerosene:()=>this.handleAddKerosene(),onSetMode:o=>this.setMode(o),onSetBlowing:o=>this.setBlowing(o),onPutOffFire:()=>this.handlePutOffFire(),onRelightFire:()=>this.handleRelightFire(),onToggleCameraOrbit:()=>this.toggleCameraOrbit(),onResetCamera:()=>this.cameraCtrl.resetView(),onSetBurnSpeed:o=>this.setBurnSpeed(o),onUpdateSound:o=>this.updateSoundMixer(o)}),this.bindBusEvents(),this.bindWindowEvents(),this.woodSystem.syncAndUpdate(this.sim.woods,this.sim.metrics,0,.016),this.exposeDebugHandle(),this.startLoop()}bus=new Ys;state;sim;wind=new bo;renderer;scene=new Hi;composer=null;gtaoPass=null;bloomPass=null;quality;textures=new wo;cameraCtrl;lighting;environment;river;volumetricLight;flameRig;woodSystem;particles;foreground;props3D;moveCtrl;audio;hud;clock=new Gi;rafId=0;lastHudSync=0;pendingDropFromHand=!1;fireCenterVec2=new R;bindBusEvents(){this.bus.on("ui:toast",({message:e})=>this.hud.showToast(e)),this.bus.on("wood:added",()=>{this.pendingDropFromHand=!0,this.foreground.triggerGesture("toss"),this.sim.metrics.phase==="burning"&&this.particles.triggerSparkBurst(.5)}),this.bus.on("relight:step",({label:e})=>{this.state.activeRelightStep=e,this.hud.sync(this.state)}),this.bus.on("relight:match_strike",()=>{this.foreground.triggerGesture("match"),this.props3D.triggerMatchStrike(this.foreground.handWorldAnchor)}),this.bus.on("relight:match_ignite",()=>{this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ),this.props3D.triggerMatchThrow(this.foreground.handWorldAnchor,this.fireCenterVec2),this.particles.triggerSparkBurst(.8)}),this.bus.on("relight:complete",()=>{this.state.activeRelightStep=null,this.hud.showToast("The bonfire is roaring again!"),this.hud.sync(this.state)}),this.bus.on("phase:changed",()=>{this.hud.sync(this.state)})}bindWindowEvents(){window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp);const e=()=>{this.unlockAudio(),window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",e)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e,{passive:!0})}async unlockAudio(){await this.audio.unlock()&&!this.state.audioUnlocked&&(this.state.audioUnlocked=!0,this.hud.sync(this.state))}handleAddWood(e){this.pendingDropFromHand=!0,this.sim.addWood(e),this.hud.sync(this.state)}handleAddPaper(){this.foreground.triggerGesture("toss"),this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ);const e=this.sim.metrics.phase!=="extinguished";this.props3D.spawnWastePapers(this.foreground.handWorldAnchor,this.fireCenterVec2,e),this.sim.addWastePaper(),e&&(this.particles.triggerSparkBurst(.65),this.particles.triggerAshBurst(2.2))}handleAddKerosene(){this.foreground.triggerGesture("pour"),this.props3D.triggerKerosenePour(),this.sim.addKerosene(),this.sim.metrics.phase!=="extinguished"&&this.particles.triggerSparkBurst(1.4)}setMode(e){this.state.mode=e,e!=="blowpipe"&&this.setBlowing(!1),this.moveCtrl.setEnabled(!this.state.cameraOrbitEnabled&&e!=="blowpipe"),this.bus.emit("mode:changed",{mode:e}),this.hud.sync(this.state)}setBlowing(e){this.state.isBlowing=e,this.sim.setBlowing(e)}handlePutOffFire(){this.setMode("idle"),this.props3D.triggerWaterBucket(),window.setTimeout(()=>{this.particles.triggerWaterSplash(),this.sim.extinguishWithWater(),this.hud.sync(this.state)},280)}handleRelightFire(){this.sim.canRelight()&&(this.setMode("idle"),this.sim.startRelight(),this.hud.sync(this.state))}toggleCameraOrbit(){const e=!this.state.cameraOrbitEnabled;this.state.cameraOrbitEnabled=e,this.cameraCtrl.setOrbitEnabled(e),this.moveCtrl.setEnabled(!e&&this.state.mode!=="blowpipe"),this.bus.emit("camera:orbit_toggled",{enabled:e}),this.hud.sync(this.state)}setBurnSpeed(e){this.state.burnSpeed=e,this.sim.setBurnSpeed(e),this.hud.sync(this.state)}updateSoundMixer(e){this.state.sound=e,this.audio.updateMixer(e),this.bus.emit("sound:updated",{})}onKeyDown=e=>{e.code==="Space"&&this.state.mode==="blowpipe"&&!e.repeat&&(e.preventDefault(),this.setBlowing(!0))};onKeyUp=e=>{e.code==="Space"&&this.state.mode==="blowpipe"&&this.setBlowing(!1)};onResize=()=>{const e=window.innerWidth,t=window.innerHeight;this.state.isPortrait=t>e,this.renderer.setSize(e,t,!1),this.cameraCtrl.resize(e,t),this.composer&&this.composer.setSize(e,t),this.gtaoPass&&this.gtaoPass.setSize(e,t),this.bloomPass&&this.bloomPass.setSize(e,t)};startLoop(){this.clock.start();const e=()=>{this.rafId=requestAnimationFrame(e);const t=Math.min(this.clock.getDelta(),.05),i=this.clock.elapsedTime,s=this.wind.update(t);this.state.wind=s,this.sim.update(t,s.strength),this.state.metrics={...this.sim.metrics},this.cameraCtrl.update(t,i),this.lighting.update(i,this.sim.metrics),this.river.update(i,this.lighting.currentFirePos,this.lighting.currentEffectiveIntensity,this.lighting.currentFireColor,this.lighting.moonDirection,this.lighting.moonColor),this.volumetricLight.update(i,this.lighting.currentFirePos,this.lighting.currentFireColor,this.sim.metrics,s),this.foreground.update(t,i,this.sim.metrics,this.state.mode,this.state.isBlowing,this.moveCtrl.isDraggingWood(),this.cameraCtrl.camera.position,this.state.cameraOrbitEnabled),this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ),this.props3D.update(t,i,this.state.mode==="blowpipe",this.state.isBlowing,this.fireCenterVec2,this.foreground.handWorldAnchor),this.flameRig.update(t,i,this.sim.metrics,s,this.props3D.blowDirXZ),this.woodSystem.syncAndUpdate(this.sim.woods,this.sim.metrics,i,t,this.pendingDropFromHand?this.foreground.handWorldAnchor:void 0),this.pendingDropFromHand=!1,this.particles.update(t,i,this.sim.metrics,s,this.sim.getSpeciesSparkFactor()),this.audio.update(t,i,this.sim.metrics,s,this.sim.getSpeciesCrackleFactor(),this.state.isBlowing),this.river.renderPlanarReflection(this.renderer,this.scene,this.cameraCtrl.camera),this.composer?this.composer.render():this.renderer.render(this.scene,this.cameraCtrl.camera),i-this.lastHudSync>.12&&(this.lastHudSync=i,this.hud.sync(this.state))};e()}getDiagnostics(){const e=this.foreground.getBodyMotionTelemetry();return{fullBodyLoaded:e.fullBodyLoaded,bootsLoaded:e.bootsLoaded,boneCount:e.boneCount,headVisible:e.headVisible,hdHandLoaded:this.foreground.hdHandLoaded,rightHandLoaded:this.foreground.rightHandLoaded,campfireScanLoaded:this.flameRig.campfireScanLoaded,loadedWoodGlbs:[...this.woodSystem.loadedGlbSpecies],activeAshParticles:this.particles.getActiveAshParticleCount(),activeSparkParticles:this.particles.getActiveSparkParticleCount(),hasHdriEnvironment:this.lighting.hasHdriEnvironment,hasPlanarReflection:this.river.planarReflectionActive,hasVolumetricLight:this.volumetricLight.group.children.length>=3,hasAmbientOcclusion:this.environment.contactAoMeshCount>0||this.gtaoPass!==null,softShadowsEnabled:this.renderer.shadowMap.enabled&&this.renderer.shadowMap.type===fi,defaultWoodDragEnabled:this.moveCtrl.isEnabled(),phase:this.sim.metrics.phase,intensity:this.sim.metrics.intensity}}setOrbitPoseForInspection(e,t){this.state.cameraOrbitEnabled||this.toggleCameraOrbit(),this.cameraCtrl.camera.position.set(...e),this.cameraCtrl.controls.target.set(...t),this.cameraCtrl.controls.update()}exposeDebugHandle(){window.__BONFIRE_APP__=this}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.moveCtrl.dispose(),this.cameraCtrl.dispose(),this.audio.dispose(),this.flameRig.dispose(),this.woodSystem.dispose(),this.particles.dispose(),this.environment.dispose(),this.river.dispose(),this.volumetricLight.dispose(),this.lighting.dispose(),this.foreground.dispose(),this.props3D.dispose(),this.textures.dispose(),this.gtaoPass?.dispose(),this.renderer.dispose()}}const Yi=document.getElementById("bonfire-canvas"),Ki=document.getElementById("hud-root");if(!Yi||!Ki)throw new Error("BonfireApp mount points (#bonfire-canvas, #hud-root) not found.");new ba(Yi,Ki);
