import{E as A,Y as Ms,z as di,ai as gi,at as K,ay as Te,V as D,az as Be,aA as Oe,as as Pe,aB as ts,C as S,g as v,f as Ce,aC as Nt,R as _e,aD as Ss,aE as wt,aF as xt,aG as vi,aH as bi,aI as Ts,aJ as Ps,aK as Cs,aL as ks,p as yi,aM as _s,aN as Ds,aq as ke,x as vt,aO as Rs,a7 as As,aP as Es,aQ as Fs,aR as zs,aS as Ls,aT as is,aU as Bs,aV as Os,aW as Is,Q as se,am as Ht,X as L,i as ss,S as os,aX as Vs,r as Ke,o as ve,aY as Hs,aZ as Xe,a_ as je,a$ as li,b0 as Us,b1 as mi,W as as,U as $,b2 as wi,b3 as ft,b4 as pi,b5 as Ns,D as Gs,P as gt,b6 as Ws,b7 as ns,l as qs,b8 as We,v as E,b9 as rs,ba as be,ax as ls,I as Ee,O as Jt,B as Ot,w as bt,bb as It,a8 as hi,bc as ci,ac as js,ar as Le,bd as hs,aa as ui,K as Zs,be as Xs,bf as Ys,bg as xi,bh as Ks,bi as Mi,bj as Si,bk as cs,bl as $s,bm as Ti}from"./three-Bdto38lT.js";import{G as Gt,c as Ue,u as Qs}from"./particles-CzhWXYMe.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const n of o.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const Ie={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ve{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Js=new Ms(-1,1,1,-1,0,1);class eo extends di{constructor(){super(),this.setAttribute("position",new gi([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gi([0,2,0,0,2,0],2))}}const to=new eo;class Wt{constructor(e){this._mesh=new A(to,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Js)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class io extends Ve{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof K?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Te.clone(e.uniforms),this.material=new K({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wt(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Pi extends Ve{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let n,a;this.inverse?(n=0,a=1):(n=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,n,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class so extends Ve{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oo{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new D);this._width=i.width,this._height=i.height,t=new Be(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new io(Ie),this.copyPass.material.blending=Pe,this.clock=new ts}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const n=this.passes[s];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){const a=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pi!==void 0&&(n instanceof Pi?i=!0:n instanceof so&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new D);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ao extends Ve{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=s}}const Mt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new D},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ce},cameraProjectionMatrixInverse:{value:new Ce},cameraWorldMatrix:{value:new Ce},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new v(-1,-1,-1)},sceneBoxMax:{value:new v(1,1,1)}},vertexShader:`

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
		}`},St={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ei={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function no(d=5){const e=Math.floor(d)%2===0?Math.floor(d)+1:Math.floor(d),t=ro(e),i=t.length,s=new Uint8Array(i*4);for(let n=0;n<i;++n){const a=t[n],r=2*Math.PI*a/i,h=new v(Math.cos(r),Math.sin(r),0).normalize();s[n*4]=(h.x*.5+.5)*255,s[n*4+1]=(h.y*.5+.5)*255,s[n*4+2]=127,s[n*4+3]=255}const o=new Nt(s,e,e);return o.wrapS=_e,o.wrapT=_e,o.needsUpdate=!0,o}function ro(d){const e=Math.floor(d)%2===0?Math.floor(d)+1:Math.floor(d),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),o=e-1;for(let n=1;n<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),i[s*e+o]!==0){o-=2,s++;continue}else i[s*e+o]=n++;o++,s--}return i}const Tt={defines:{SAMPLES:16,SAMPLE_VECTORS:us(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new D},cameraProjectionMatrixInverse:{value:new Ce},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function us(d,e,t){const i=lo(d,e,t);let s="vec3[SAMPLES](";for(let o=0;o<d;o++){const n=i[o];s+=`vec3(${n.x}, ${n.y}, ${n.z})${o<d-1?",":")"}`}return s}function lo(d,e,t){const i=[];for(let s=0;s<d;s++){const o=2*Math.PI*e*s/d,n=Math.pow(s/(d-1),t);i.push(new v(Math.cos(o),Math.sin(o),n))}return i}class ho{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,o;const n=.5*(Math.sqrt(3)-1),a=(e+t)*n,r=Math.floor(e+a),h=Math.floor(t+a),l=(3-Math.sqrt(3))/6,c=(r+h)*l,u=r-c,m=h-c,f=e-u,p=t-m;let g,x;f>p?(g=1,x=0):(g=0,x=1);const M=f-g+l,y=p-x+l,b=f-1+2*l,T=p-1+2*l,P=r&255,k=h&255,R=this.perm[P+this.perm[k]]%12,C=this.perm[P+g+this.perm[k+x]]%12,_=this.perm[P+1+this.perm[k+1]]%12;let B=.5-f*f-p*p;B<0?i=0:(B*=B,i=B*B*this._dot(this.grad3[R],f,p));let z=.5-M*M-y*y;z<0?s=0:(z*=z,s=z*z*this._dot(this.grad3[C],M,y));let V=.5-b*b-T*T;return V<0?o=0:(V*=V,o=V*V*this._dot(this.grad3[_],b,T)),70*(i+s+o)}noise3d(e,t,i){let s,o,n,a;const h=(e+t+i)*.3333333333333333,l=Math.floor(e+h),c=Math.floor(t+h),u=Math.floor(i+h),m=1/6,f=(l+c+u)*m,p=l-f,g=c-f,x=u-f,M=e-p,y=t-g,b=i-x;let T,P,k,R,C,_;M>=y?y>=b?(T=1,P=0,k=0,R=1,C=1,_=0):M>=b?(T=1,P=0,k=0,R=1,C=0,_=1):(T=0,P=0,k=1,R=1,C=0,_=1):y<b?(T=0,P=0,k=1,R=0,C=1,_=1):M<b?(T=0,P=1,k=0,R=0,C=1,_=1):(T=0,P=1,k=0,R=1,C=1,_=0);const B=M-T+m,z=y-P+m,V=b-k+m,W=M-R+2*m,q=y-C+2*m,G=b-_+2*m,U=M-1+3*m,w=y-1+3*m,F=b-1+3*m,N=l&255,X=c&255,Y=u&255,O=this.perm[N+this.perm[X+this.perm[Y]]]%12,ee=this.perm[N+T+this.perm[X+P+this.perm[Y+k]]]%12,ce=this.perm[N+R+this.perm[X+C+this.perm[Y+_]]]%12,oe=this.perm[N+1+this.perm[X+1+this.perm[Y+1]]]%12;let j=.6-M*M-y*y-b*b;j<0?s=0:(j*=j,s=j*j*this._dot3(this.grad3[O],M,y,b));let ue=.6-B*B-z*z-V*V;ue<0?o=0:(ue*=ue,o=ue*ue*this._dot3(this.grad3[ee],B,z,V));let de=.6-W*W-q*q-G*G;de<0?n=0:(de*=de,n=de*de*this._dot3(this.grad3[ce],W,q,G));let me=.6-U*U-w*w-F*F;return me<0?a=0:(me*=me,a=me*me*this._dot3(this.grad3[oe],U,w,F)),32*(s+o+n+a)}noise4d(e,t,i,s){const o=this.grad4,n=this.simplex,a=this.perm,r=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let l,c,u,m,f;const p=(e+t+i+s)*r,g=Math.floor(e+p),x=Math.floor(t+p),M=Math.floor(i+p),y=Math.floor(s+p),b=(g+x+M+y)*h,T=g-b,P=x-b,k=M-b,R=y-b,C=e-T,_=t-P,B=i-k,z=s-R,V=C>_?32:0,W=C>B?16:0,q=_>B?8:0,G=C>z?4:0,U=_>z?2:0,w=B>z?1:0,F=V+W+q+G+U+w,N=n[F][0]>=3?1:0,X=n[F][1]>=3?1:0,Y=n[F][2]>=3?1:0,O=n[F][3]>=3?1:0,ee=n[F][0]>=2?1:0,ce=n[F][1]>=2?1:0,oe=n[F][2]>=2?1:0,j=n[F][3]>=2?1:0,ue=n[F][0]>=1?1:0,de=n[F][1]>=1?1:0,me=n[F][2]>=1?1:0,He=n[F][3]>=1?1:0,Ae=C-N+h,De=_-X+h,te=B-Y+h,ye=z-O+h,we=C-ee+2*h,Re=_-ce+2*h,Qe=B-oe+2*h,yt=z-j+2*h,qt=C-ue+3*h,jt=_-de+3*h,Zt=B-me+3*h,Xt=z-He+3*h,Yt=C-1+4*h,Kt=_-1+4*h,$t=B-1+4*h,Qt=z-1+4*h,Je=g&255,et=x&255,tt=M&255,it=y&255,vs=a[Je+a[et+a[tt+a[it]]]]%32,bs=a[Je+N+a[et+X+a[tt+Y+a[it+O]]]]%32,ys=a[Je+ee+a[et+ce+a[tt+oe+a[it+j]]]]%32,ws=a[Je+ue+a[et+de+a[tt+me+a[it+He]]]]%32,xs=a[Je+1+a[et+1+a[tt+1+a[it+1]]]]%32;let st=.6-C*C-_*_-B*B-z*z;st<0?l=0:(st*=st,l=st*st*this._dot4(o[vs],C,_,B,z));let ot=.6-Ae*Ae-De*De-te*te-ye*ye;ot<0?c=0:(ot*=ot,c=ot*ot*this._dot4(o[bs],Ae,De,te,ye));let at=.6-we*we-Re*Re-Qe*Qe-yt*yt;at<0?u=0:(at*=at,u=at*at*this._dot4(o[ys],we,Re,Qe,yt));let nt=.6-qt*qt-jt*jt-Zt*Zt-Xt*Xt;nt<0?m=0:(nt*=nt,m=nt*nt*this._dot4(o[ws],qt,jt,Zt,Xt));let rt=.6-Yt*Yt-Kt*Kt-$t*$t-Qt*Qt;return rt<0?f=0:(rt*=rt,f=rt*rt*this._dot4(o[xs],Yt,Kt,$t,Qt)),27*(l+c+u+m+f)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,o){return e[0]*t+e[1]*i+e[2]*s+e[3]*o}}class ge extends Ve{constructor(e,t,i=512,s=512,o,n,a){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=no(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Be(this.width,this.height,{type:Oe}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new K({defines:Object.assign({},Mt.defines),uniforms:Te.clone(Mt.uniforms),vertexShader:Mt.vertexShader,fragmentShader:Mt.fragmentShader,blending:Pe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ss,this.normalMaterial.blending=Pe,this.pdMaterial=new K({defines:Object.assign({},Tt.defines),uniforms:Te.clone(Tt.uniforms),vertexShader:Tt.vertexShader,fragmentShader:Tt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new K({defines:Object.assign({},St.defines),uniforms:Te.clone(St.uniforms),vertexShader:St.vertexShader,fragmentShader:St.fragmentShader,blending:Pe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new K({uniforms:Te.clone(Ie.uniforms),vertexShader:Ie.vertexShader,fragmentShader:Ie.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:bi,blendDst:xt,blendEquation:wt,blendSrcAlpha:vi,blendDstAlpha:xt,blendEquationAlpha:wt}),this.blendMaterial=new K({uniforms:Te.clone(ei.uniforms),vertexShader:ei.vertexShader,fragmentShader:ei.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ts,blendSrc:bi,blendDst:xt,blendEquation:wt,blendSrcAlpha:vi,blendDstAlpha:xt,blendEquationAlpha:wt}),this._fsQuad=new Wt(null),this._originalClearColor=new S,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),n!==void 0&&this.updateGtaoMaterial(n),a!==void 0&&this.updatePdMaterial(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Ps,this.depthTexture.format=Cs,this.depthTexture.type=ks,this.normalRenderTarget=new Be(this.width,this.height,{minFilter:yi,magFilter:yi,type:Oe,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=us(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ge.OUTPUT.Off:break;case ge.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ge.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ge.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ge.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ge.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ge.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Pe,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,o){e.getClearColor(this._originalClearColor);const n=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(n)}_renderOverride(e,t,i,s,o){e.getClearColor(this._originalClearColor);const n=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this._originalClearColor),e.setClearAlpha(n)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new ho,i=e*e*4,s=new Uint8Array(i);for(let n=0;n<e;n++)for(let a=0;a<e;a++){const r=n,h=a;s[(n*e+a)*4]=(t.noise(r,h)*.5+.5)*255,s[(n*e+a)*4+1]=(t.noise(r+e,h)*.5+.5)*255,s[(n*e+a)*4+2]=(t.noise(r,h+e)*.5+.5)*255,s[(n*e+a)*4+3]=(t.noise(r+e,h+e)*.5+.5)*255}const o=new Nt(s,e,e,_s,Ds);return o.wrapS=_e,o.wrapT=_e,o.needsUpdate=!0,o}}ge.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const co={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $e extends Ve{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new D(e.x,e.y):new D(256,256),this.clearColor=new S(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Be(o,n,{type:Oe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){const c=new Be(o,n,{type:Oe});c.texture.name="UnrealBloomPass.h"+l,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const u=new Be(o,n,{type:Oe});u.texture.name="UnrealBloomPass.v"+l,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),n=Math.round(n/2)}const a=co;this.highPassUniforms=Te.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new K({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];o=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new D(1/o,1/n),o=Math.round(o/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Te.clone(Ie.uniforms),this.blendMaterial=new K({uniforms:this.copyUniforms,vertexShader:Ie.vertexShader,fragmentShader:Ie.fragmentShader,premultipliedAlpha:!0,blending:ke,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new S,this._oldClearAlpha=1,this._basic=new vt,this._fsQuad=new Wt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new D(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[r].uniforms.direction.value=$e.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=$e.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);return new K({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new D(.5,.5)},direction:{value:new D(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new K({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}$e.BlurDirectionX=new D(1,0);$e.BlurDirectionY=new D(0,1);const Pt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class uo extends Ve{constructor(){super(),this.isOutputPass=!0,this.uniforms=Te.clone(Pt.uniforms),this.material=new Rs({name:Pt.name,uniforms:this.uniforms,vertexShader:Pt.vertexShader,fragmentShader:Pt.fragmentShader}),this._fsQuad=new Wt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},As.getTransfer(this._outputColorSpace)===Es&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===is?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Os?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Is&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mo{listeners=new Map;on(e,t){let i=this.listeners.get(e);return i||(i=new Set,this.listeners.set(e,i)),i.add(t),()=>{i?.delete(t)}}emit(e,t){const i=this.listeners.get(e);if(i)for(const s of i)s(t)}clear(){this.listeners.clear()}}const po={high:{tier:"high",maxPixelRatio:1.75,shadowMapSize:1024,shadowUpdateSkipFrames:1,moonCastShadow:!0,fireIterations:28,fireSliceSpacing:.045,secondaryFireVolumes:1,particleMultiplier:1,enableBloom:!0,bloomStrength:.42,enableGTAO:!0,planarReflectionSize:[384,192],planarReflectionSkipFrames:2,waterSegments:80,rockDetail:3,leafCount:140},medium:{tier:"medium",maxPixelRatio:1.35,shadowMapSize:512,shadowUpdateSkipFrames:2,moonCastShadow:!0,fireIterations:22,fireSliceSpacing:.06,secondaryFireVolumes:1,particleMultiplier:.72,enableBloom:!0,bloomStrength:.36,enableGTAO:!1,planarReflectionSize:[256,128],planarReflectionSkipFrames:2,waterSegments:56,rockDetail:2,leafCount:95},mobile:{tier:"mobile",maxPixelRatio:1,shadowMapSize:512,shadowUpdateSkipFrames:2,moonCastShadow:!1,fireIterations:16,fireSliceSpacing:.075,secondaryFireVolumes:0,particleMultiplier:.45,enableBloom:!1,bloomStrength:0,enableGTAO:!1,planarReflectionSize:[192,96],planarReflectionSkipFrames:3,waterSegments:36,rockDetail:2,leafCount:55}};function fo(){if(typeof window>"u")return{isMobile:!1,isPortrait:!1,tier:"high"};const d=navigator.userAgent||"",e=window.matchMedia?.("(pointer: coarse)")?.matches??!1,t=Math.min(window.innerWidth,window.innerHeight)<768,i=/Android|iPhone|iPad|iPod|Mobile/i.test(d)||e&&t,s=window.innerHeight>window.innerWidth,o=navigator.hardwareConcurrency||4,n=navigator.deviceMemory??8;let a="high";return(i||n<=4||o<=4)&&(a=i?"mobile":"medium"),{isMobile:i,isPortrait:s,tier:a}}function go(d){return po[d]}function vo(d){const e=fo(),t={masterMuted:!1,masterVolume:.85,radio:{enabled:!0,volume:.6},fire:{enabled:!0,volume:.4},river:{enabled:!0,volume:.3},wind:{enabled:!0,volume:.4},nature:{enabled:!0,volume:.5}};return{metrics:{phase:"burning",intensity:.86,emberHeat:.78,keroseneFuel:0,paperFlare:0,blowBoost:0,steamLevel:0,smokeLevel:.25,ashLevel:.22,fireCenterX:0,fireCenterZ:0,fireSpreadX:.35,fireSpreadZ:.35,pilePeakY:.25,sideHotspots:[],freshFuelSurge:0,activeWoodCount:6,sideRockWoodCount:0,fuelRemaining:1},wind:{dirX:.35,dirZ:-.2,strength:.28,pan:.1},burnSpeed:1,mode:"idle",cameraOrbitEnabled:!0,qualityTier:e.tier,isPortrait:e.isPortrait,isMobile:e.isMobile,isBlowing:!1,sound:t,radio:{isOn:!0,stationIndex:0,status:"off"},timeOfDay:{hours:20,sunriseHour:5,sunsetHour:19,moonriseHour:22,moonDurationHours:11,matchedSystemTime:!1},audioUnlocked:!0,activeRelightStep:null,...d}}function Ci(d){const e=d.match(/^https?:\/\/(?:www\.)?radioclub\.es\/embed\/([a-zA-Z0-9_-]+)/i);return e?`https://www.radioclub.es/api/stream.php?slug=${encodeURIComponent(e[1])}`:null}function ki(d){const e=[],t=s=>{s&&!e.includes(s)&&e.push(s)},i=Ci(d.url);return t(i||d.url),t(d.fallbackUrl),d.embedUrl&&t(Ci(d.embedUrl)),e}const re=[{id:"90s-hits",name:"90s Hits",url:"https://server.mixify.in/listen/listen/radio.mp3",frequencyMhz:88.5,genre:"90s Bollywood"},{id:"retro-bollywood",name:"Retro Bollywood",url:"https://stream.zeno.fm/g372rxef798uv",frequencyMhz:90.4,genre:"Classic Hindi"},{id:"desi-bollywood",name:"Desi Bollywood",url:"https://cast2.asurahosting.com/proxy/hindi/stream",frequencyMhz:92.1,genre:"Bollywood Mix"},{id:"bol-punjabi",name:"Bol Punjabi",url:"https://bolpunjabi-ekamsoftware.radioca.st/stream",frequencyMhz:93.8,genre:"Punjabi Hits"},{id:"english-hits",name:"English Hits",url:"https://server.mixify.in/listen/english/radio.mp3",frequencyMhz:95.6,genre:"Pop & Classics"},{id:"hindi-hits",name:"Hindi Hits",url:"https://server.mixify.in/listen/new_hits/radio.mp3",frequencyMhz:97.4,genre:"Latest Bollywood"},{id:"punjabi-live",name:"Punjabi Live",url:"https://stream.zeno.fm/4pd041xv1a0uv",embedUrl:"https://www.radioclub.es/embed/radio-risham-punjabi",fallbackUrl:"https://www.radioclub.es/api/stream.php?slug=radio-risham-punjabi",frequencyMhz:99.2,genre:"Punjabi Live"},{id:"rafi",name:"Rafi",url:"https://stream.zeno.fm/0zkr7x8ztm0uv",embedUrl:"https://www.radioclub.es/embed/hits-of-mohammed-rafi",fallbackUrl:"https://www.radioclub.es/api/stream.php?slug=hits-of-mohammed-rafi",frequencyMhz:101.1,genre:"Mohammed Rafi Hits"},{id:"arijit",name:"Arijit",url:"https://drive.uber.radio/uber/bollywoodaruitsingh/icecast.audio",embedUrl:"https://www.radioclub.es/embed/arijitsingh",fallbackUrl:"https://www.radioclub.es/api/stream.php?slug=arijitsingh",frequencyMhz:103,genre:"Arijit Singh"},{id:"lata-mangeshkar",name:"Lata Mangeshkar",url:"https://stream.zeno.fm/g95zm67prfhvv",embedUrl:"https://www.radioclub.es/embed/hits-of-lata-mangeshkar",fallbackUrl:"https://www.radioclub.es/api/stream.php?slug=hits-of-lata-mangeshkar",frequencyMhz:105.2,genre:"Evergreen Melodies"},{id:"kishore-kumar",name:"Kishore Kumar",url:"https://stream.zeno.fm/0ghtfp8ztm0uv",embedUrl:"https://www.radioclub.es/embed/kishorekumarradio",fallbackUrl:"https://www.radioclub.es/api/stream.php?slug=kishorekumarradio",frequencyMhz:107.1,genre:"Golden Era"}];function _i(d){return Math.max(.04,Math.min(.96,(d.frequencyMhz-88)/20))}const ds="bonfire_prefs_v2",bo=3600*24*30;function pe(d,e,t,i){return typeof d=="number"&&Number.isFinite(d)?Math.max(e,Math.min(t,d)):i}const yo=new Set(["sticks","birch","oak","pine","driftwood"]),wo=new Set(["burning","smoldering","extinguished","relighting"]);function xo(d){const e={...d,camera:d.camera?{pos:d.camera.pos.map(t=>Math.round(t*1e3)/1e3),target:d.camera.target.map(t=>Math.round(t*1e3)/1e3),orbitEnabled:!!d.camera.orbitEnabled}:void 0,fire:d.fire?{phase:d.fire.phase,intensity:Math.round(d.fire.intensity*100)/100,emberHeat:Math.round(d.fire.emberHeat*100)/100,ashLevel:Math.round(d.fire.ashLevel*100)/100,woods:d.fire.woods.slice(0,14).map(t=>({s:t.s,b:Math.round(t.b*100)/100,i:Math.round(t.i*100)/100}))}:void 0};return encodeURIComponent(JSON.stringify(e))}function Mo(d){try{const e=JSON.parse(decodeURIComponent(d));if(!e||e.v!==1||typeof e.sound!="object"||!e.sound)return null;const t=e.sound,i=(h,l)=>({enabled:typeof h?.enabled=="boolean"?h.enabled:!0,volume:pe(h?.volume??l,0,1,l)}),s={masterMuted:!!t.masterMuted,masterVolume:pe(t.masterVolume,0,1,.85),radio:i(t.radio,.6),fire:i(t.fire,.4),river:i(t.river,.3),wind:i(t.wind,.4),nature:i(t.nature,.5)},o=e.timeOfDay,n={hours:pe(o?.hours??20,0,23.999,20),sunriseHour:pe(o?.sunriseHour??5,2,10,5),sunsetHour:pe(o?.sunsetHour??19,14,23,19),matchedSystemTime:!!o?.matchedSystemTime,locationLabel:typeof o?.locationLabel=="string"?o.locationLabel.slice(0,48):void 0};let a;e.camera&&Array.isArray(e.camera.pos)&&e.camera.pos.length===3&&Array.isArray(e.camera.target)&&e.camera.target.length===3&&e.camera.pos.every(h=>typeof h=="number"&&Number.isFinite(h))&&e.camera.target.every(h=>typeof h=="number"&&Number.isFinite(h))&&(a={pos:[e.camera.pos[0],e.camera.pos[1],e.camera.pos[2]],target:[e.camera.target[0],e.camera.target[1],e.camera.target[2]],orbitEnabled:typeof e.camera.orbitEnabled=="boolean"?e.camera.orbitEnabled:!0});let r;if(e.fire&&wo.has(e.fire.phase)){const h=Array.isArray(e.fire.woods)?e.fire.woods.filter(l=>l&&yo.has(l.s)).slice(0,14).map(l=>({s:l.s,b:pe(l.b,0,.99,0),i:pe(l.i,0,1,.7)})):[];r={phase:e.fire.phase==="relighting"?"burning":e.fire.phase,intensity:pe(e.fire.intensity,0,1.8,.85),emberHeat:pe(e.fire.emberHeat,0,1,.75),ashLevel:pe(e.fire.ashLevel,0,1,.22),woods:h}}return{v:1,stationIndex:Math.floor(pe(e.stationIndex??0,0,re.length-1,0)),radioOn:typeof e.radioOn=="boolean"?e.radioOn:!0,burnSpeed:pe(e.burnSpeed??1,.5,30,1),sound:s,timeOfDay:n,camera:a,fire:r,lastTvFocusKey:typeof e.lastTvFocusKey=="string"&&e.lastTvFocusKey.length<=64?e.lastTvFocusKey:void 0}}catch{return null}}function So(d){if(!(typeof document>"u"))try{const e=xo(d);if(e.length>3800)return;const t=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";document.cookie=`${ds}=${e}; max-age=${bo}; Path=/; SameSite=Lax${t}`}catch{}}function To(d){const e=typeof document<"u"?document.cookie:"";if(!e)return null;const t=`${ds}=`,i=e.split(";");for(const s of i){const o=s.trim();if(o.startsWith(t))return Mo(o.slice(t.length))}return null}function ie(d){const e=typeof import.meta<"u"&&"/campfire/"||"/";return`${e.endsWith("/")?e:`${e}/`}${d.replace(/^\/+/,"")}`}const J={sticks:{id:"sticks",name:"Dry Twigs",subtitle:"Fast ignition • High crackle",thumbnail:ie("thumbnails/sticks.webp"),baseBurnSeconds:240,heatOutput:.65,ignitionRate:.96,crackleFactor:1.5,sparkFactor:1.25,mass:.35,radius:.024,length:.44,barkColor:"#5c4430",barkAccent:"#7b5f43",innerColor:"#c9a679",barkRoughness:.92,isCluster:!0},birch:{id:"birch",name:"Split Birch",subtitle:"Bright flame • Papery bark",thumbnail:ie("thumbnails/birch.webp"),baseBurnSeconds:510,heatOutput:1.15,ignitionRate:.78,crackleFactor:1.2,sparkFactor:1.1,mass:1.45,radius:.056,length:.56,barkColor:"#c4bfb6",barkAccent:"#3d3733",innerColor:"#d9bc92",barkRoughness:.82},oak:{id:"oak",name:"Seasoned Oak",subtitle:"10 min burn • Deep embers",thumbnail:ie("thumbnails/oak.webp"),baseBurnSeconds:600,heatOutput:1.32,ignitionRate:.52,crackleFactor:.85,sparkFactor:.75,mass:2.6,radius:.072,length:.62,barkColor:"#4e3b2b",barkAccent:"#32251b",innerColor:"#b5885b",barkRoughness:.94},pine:{id:"pine",name:"Resinous Pine",subtitle:"Sap pops • High sparks",thumbnail:ie("thumbnails/pine.webp"),baseBurnSeconds:480,heatOutput:1.24,ignitionRate:.84,crackleFactor:1.8,sparkFactor:1.9,mass:1.7,radius:.062,length:.58,barkColor:"#69462f",barkAccent:"#42291a",innerColor:"#d6ae76",barkRoughness:.88},driftwood:{id:"driftwood",name:"River Driftwood",subtitle:"Slow burn • Rich coals",thumbnail:ie("thumbnails/driftwood.webp"),baseBurnSeconds:660,heatOutput:.98,ignitionRate:.45,crackleFactor:.95,sparkFactor:.9,mass:1.95,radius:.064,length:.64,barkColor:"#7b756c",barkAccent:"#524e47",innerColor:"#9e9282",barkRoughness:.96}},Po=[J.sticks,J.birch,J.oak,J.pine,J.driftwood],Co=[.5,1,2,5,10,30],ms=[{x:-.52,y:.06,z:.18,rx:.33,ry:.2,rz:.27},{x:-.88,y:.1,z:-.08,rx:.37,ry:.23,rz:.32},{x:.58,y:.08,z:.14,rx:.35,ry:.22,rz:.3},{x:.54,y:.14,z:-.34,rx:.31,ry:.24,rz:.27},{x:.04,y:.02,z:-.56,rx:.27,ry:.14,rz:.21},{x:-.46,y:.09,z:-.44,rx:.29,ry:.2,rz:.25},{x:-.38,y:.22,z:-.4,rx:.36,ry:.11,rz:.14}],ko=-9.81,ti=3,_o=6,Do=.965,Ro=.88,Ao=.82,Eo=.72,Fo=.018,zo=.08,Lo=.0045,Di=.16,fe=new v,Fe=new v,Ri=new v,Ai=new v,Ei=new v,Fi=new v,Ct=new v,ii=new v,H=new v,ae=new v,xe=new v,zi=new v,Li=new v,kt=new v,Me=new v,Bi=new v,Q=new se,Oi=new se,lt=new se,_t=new Ht;function Bo(d,e,t,i,s,o){const n=e.x-d.x,a=e.y-d.y,r=e.z-d.z,h=i.x-t.x,l=i.y-t.y,c=i.z-t.z,u=d.x-t.x,m=d.y-t.y,f=d.z-t.z,p=n*n+a*a+r*r,g=h*h+l*l+c*c,x=h*u+l*m+c*f;let M=0,y=0;if(p<=1e-8&&g<=1e-8)return s.copy(d),o.copy(t),s.distanceTo(o);if(p<=1e-8)y=Math.max(0,Math.min(1,x/g));else{const b=n*u+a*m+r*f;if(g<=1e-8)M=Math.max(0,Math.min(1,-b/p));else{const T=n*h+a*l+r*c,P=p*g-T*T;M=P!==0?Math.max(0,Math.min(1,(T*x-b*g)/P)):0,y=(T*M+x)/g,y<0?(y=0,M=Math.max(0,Math.min(1,-b/p))):y>1&&(y=1,M=Math.max(0,Math.min(1,(T-b)/p)))}}return s.set(d.x+n*M,d.y+a*M,d.z+r*M),o.set(t.x+h*y,t.y+l*y,t.z+c*y),s.distanceTo(o)}function Ii(d,e){const t=Math.hypot(d,e);let i=0;if(t<.48){const o=1-t/.48;i=.025+o*o*.055}else t<.72&&(i=-.02*(1-(t-.48)/.24));const s=-.68+Math.sin(d*1.15)*.18+Math.cos(d*2.7)*.09;if(e<s){const o=Math.min(1,(s-e)/.72);i-=o*o*.48}return e>.9&&(i+=(e-.9)*.06),i}function pt(d){const e=J[d.speciesId],t=1-Math.max(0,d.burnProgress-.3)*.5,i=1-d.burnProgress*.18,s=Math.max(.016,e.radius*(e.isCluster?1.45:1)*t),o=Math.max(.08,e.length*.5*i-s*.5),n=Math.max(.15,e.mass*(1-d.burnProgress*.75)),a=o*2,r=1/12*n*(3*s*s+a*a);return{radius:s,halfLen:o,invMass:1/n,invInertia:1/Math.max(.002,r)}}class Oo{sleepCounters=new Map;awakeContactCounters=new Map;wakeAll(e){for(const t of e)t.isDiscarded||(t.isSleeping=!1,this.sleepCounters.set(t.id,0),this.awakeContactCounters.set(t.id,0))}wakeNear(e,t,i,s,o=.85){for(const n of e){if(n.isDiscarded)continue;Math.hypot(n.position.x-t,n.position.y-i,n.position.z-s)<=o&&(n.isSleeping=!1,this.sleepCounters.set(n.id,0),this.awakeContactCounters.set(n.id,0))}}forceSleepAll(e){for(const t of e)t.isDiscarded||t.isGrabbed||(t.isSleeping=!0,t.velocity.x=t.velocity.y=t.velocity.z=0,t.angularVelocity.x=t.angularVelocity.y=t.angularVelocity.z=0,this.sleepCounters.set(t.id,20),this.awakeContactCounters.set(t.id,0))}getStackHeightAt(e,t,i,s=.34){let o=Ii(t,i)+.04;for(const n of e){if(n.isDiscarded||n.isGrabbed)continue;if(Math.hypot(n.position.x-t,n.position.z-i)<=s){const r=pt(n),h=n.position.y+r.radius+r.halfLen*.45;h>o&&(o=h)}}return o}step(e,t,i,s){const o=e.filter(r=>!r.isDiscarded&&r.burnProgress<1);if(o.length===0)return;const n=Math.min(t,.05)/ti,a=new Set;for(let r=0;r<ti;r++){for(const l of o){if(l.isGrabbed||l.isSleeping)continue;l.velocity.y+=ko*n,l.velocity.x=Math.max(-6,Math.min(6,l.velocity.x)),l.velocity.y=Math.max(-8,Math.min(6,l.velocity.y)),l.velocity.z=Math.max(-6,Math.min(6,l.velocity.z)),l.position.x+=l.velocity.x*n,l.position.y+=l.velocity.y*n,l.position.z+=l.velocity.z*n;const c=Math.max(-10,Math.min(10,l.angularVelocity.x)),u=Math.max(-10,Math.min(10,l.angularVelocity.y)),m=Math.max(-10,Math.min(10,l.angularVelocity.z));Q.set(l.quaternion.x,l.quaternion.y,l.quaternion.z,l.quaternion.w),lt.set(c*n*.5,u*n*.5,m*n*.5,0).multiply(Q),Q.x+=lt.x,Q.y+=lt.y,Q.z+=lt.z,Q.w+=lt.w,Q.normalize(),l.quaternion.x=Q.x,l.quaternion.y=Q.y,l.quaternion.z=Q.z,l.quaternion.w=Q.w}const h=new Set;if(r===ti-1)for(const l of o)!l.isSleeping&&!l.isGrabbed&&(l.isOnSideRock=!1);for(let l=0;l<_o;l++){for(let c=0;c<o.length;c++){const u=o[c],m=pt(u);Q.set(u.quaternion.x,u.quaternion.y,u.quaternion.z,u.quaternion.w),fe.set(0,1,0).applyQuaternion(Q),Ri.set(u.position.x-fe.x*m.halfLen,u.position.y-fe.y*m.halfLen,u.position.z-fe.z*m.halfLen),Ai.set(u.position.x+fe.x*m.halfLen,u.position.y+fe.y*m.halfLen,u.position.z+fe.z*m.halfLen);for(let f=c+1;f<o.length;f++){const p=o[f];if(u.isSleeping&&p.isSleeping||u.isGrabbed&&p.isGrabbed)continue;const g=pt(p),x=m.halfLen+m.radius+g.halfLen+g.radius,M=u.position.x-p.position.x,y=u.position.y-p.position.y,b=u.position.z-p.position.z;if(M*M+y*y+b*b>x*x)continue;Oi.set(p.quaternion.x,p.quaternion.y,p.quaternion.z,p.quaternion.w),Fe.set(0,1,0).applyQuaternion(Oi),Ei.set(p.position.x-Fe.x*g.halfLen,p.position.y-Fe.y*g.halfLen,p.position.z-Fe.z*g.halfLen),Fi.set(p.position.x+Fe.x*g.halfLen,p.position.y+Fe.y*g.halfLen,p.position.z+Fe.z*g.halfLen);const T=Bo(Ri,Ai,Ei,Fi,Ct,ii),P=m.radius+g.radius;if(T<P){const k=P-T;T>1e-5?H.subVectors(Ct,ii).multiplyScalar(1/T):H.set((c-f)*.15,1,.08).normalize();const R=u.isGrabbed?0:m.invMass,C=p.isGrabbed?0:g.invMass;if(R+C<=0)continue;const B=u.velocity.x*u.velocity.x+u.velocity.y*u.velocity.y+u.velocity.z*u.velocity.z,z=p.velocity.x*p.velocity.x+p.velocity.y*p.velocity.y+p.velocity.z*p.velocity.z;u.isSleeping&&!p.isSleeping&&z>Di?(u.isSleeping=!1,this.sleepCounters.set(u.id,0)):p.isSleeping&&!u.isSleeping&&B>Di&&(p.isSleeping=!1,this.sleepCounters.set(p.id,0));const V=u.isGrabbed||u.isSleeping?0:R,W=p.isGrabbed||p.isSleeping?0:C,q=V+W;if(q<=0)continue;h.add(u.id),h.add(p.id);const G=Math.max(0,k-Lo)*.62/q;u.position.x+=H.x*G*V,u.position.y+=H.y*G*V,u.position.z+=H.z*G*V,p.position.x-=H.x*G*W,p.position.y-=H.y*G*W,p.position.z-=H.z*G*W,ae.subVectors(Ct,new v(u.position.x,u.position.y,u.position.z)),xe.subVectors(ii,new v(p.position.x,p.position.y,p.position.z)),zi.set(u.velocity.x+(u.angularVelocity.y*ae.z-u.angularVelocity.z*ae.y),u.velocity.y+(u.angularVelocity.z*ae.x-u.angularVelocity.x*ae.z),u.velocity.z+(u.angularVelocity.x*ae.y-u.angularVelocity.y*ae.x)),Li.set(p.velocity.x+(p.angularVelocity.y*xe.z-p.angularVelocity.z*xe.y),p.velocity.y+(p.angularVelocity.z*xe.x-p.angularVelocity.x*xe.z),p.velocity.z+(p.angularVelocity.x*xe.y-p.angularVelocity.y*xe.x)),kt.subVectors(zi,Li);const U=kt.dot(H);if(U<0){l===0&&-U>.5&&i&&!a.has(u.id)&&(a.add(u.id),i({woodId:u.id,speciesId:u.speciesId,speed:-U,pan:Math.max(-.75,Math.min(.75,Ct.x*1.1)),onRock:!1}));const w=V>0?m.invInertia:0,F=W>0?g.invInertia:0,N=Bi.copy(ae).cross(H).lengthSq()*w,X=Bi.copy(xe).cross(H).lengthSq()*F,O=-(1+(-U>1.35?.1:0))*U/(q+N+X);this.applyImpulse(u,H.x*O,H.y*O,H.z*O,ae,V,w),this.applyImpulse(p,-H.x*O,-H.y*O,-H.z*O,xe,W,F),Me.copy(kt).addScaledVector(H,-U);const ee=Me.length();if(ee>1e-4){Me.multiplyScalar(1/ee);const ce=kt.dot(Me),oe=ee>.22?.48:.92,j=Math.max(-O*oe,Math.min(O*oe,-ce/(q+(N+X)*.5)));this.applyImpulse(u,Me.x*j,Me.y*j,Me.z*j,ae,V,w),this.applyImpulse(p,-Me.x*j,-Me.y*j,-Me.z*j,xe,W,F)}}}}}for(const c of o){if(c.isGrabbed||c.isSleeping)continue;const u=pt(c);Q.set(c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w),fe.set(0,1,0).applyQuaternion(Q);const m=[-u.halfLen,0,u.halfLen];for(const f of m){const p=c.position.x+fe.x*f,g=c.position.y+fe.y*f,x=c.position.z+fe.z*f,M=Ii(p,x)+u.radius;if(g<M){h.add(c.id);const y=M-g;c.position.y+=y*.96,ae.set(p-c.position.x,g-c.position.y,x-c.position.z),this.resolveStaticContact(c,0,1,0,ae,u.invMass,u.invInertia,.94,l===0?i:void 0,a,!1)}for(const y of ms){const b=(p-y.x)/(y.rx+u.radius),T=(g-y.y)/(y.ry+u.radius),P=(x-y.z)/(y.rz+u.radius),k=b*b+T*T+P*P;if(k<1&&k>1e-6){h.add(c.id);const R=Math.sqrt(k);H.set(b/(y.rx+u.radius),T/(y.ry+u.radius),P/(y.rz+u.radius)).normalize();const C=(1-R)*Math.min(y.rx,y.ry,y.rz);c.position.x+=H.x*C*.72,c.position.y+=H.y*C*.72,c.position.z+=H.z*C*.72,H.y>.25&&Math.hypot(c.position.x,c.position.z)>.36&&(c.isOnSideRock=!0),ae.set(p-c.position.x,g-c.position.y,x-c.position.z),this.resolveStaticContact(c,H.x,H.y,H.z,ae,u.invMass,u.invInertia,.9,l===0?i:void 0,a,!0)}}}c.position.z>.72&&(c.position.z=.72,c.velocity.z>0&&(c.velocity.z*=-.2)),c.position.z<-1.15&&!c.isDiscarded&&(c.isDiscarded=!0,s?.(c))}}for(const l of o){if(l.isGrabbed||l.isSleeping||l.isDiscarded)continue;const c=l.velocity.x*l.velocity.x+l.velocity.y*l.velocity.y+l.velocity.z*l.velocity.z,u=l.angularVelocity.x*l.angularVelocity.x+l.angularVelocity.y*l.angularVelocity.y+l.angularVelocity.z*l.angularVelocity.z,m=h.has(l.id),f=c<.035&&u<.16;let p=f?Ao:Do,g=f?Eo:Ro;m&&f&&(p=.72,g=.6),l.velocity.x*=p,l.velocity.y*=p,l.velocity.z*=p,l.angularVelocity.x*=g,l.angularVelocity.y*=g,l.angularVelocity.z*=g;const x=l.velocity.x*l.velocity.x+l.velocity.y*l.velocity.y+l.velocity.z*l.velocity.z,M=l.angularVelocity.x*l.angularVelocity.x+l.angularVelocity.y*l.angularVelocity.y+l.angularVelocity.z*l.angularVelocity.z;if(m&&x<.1){const y=(this.awakeContactCounters.get(l.id)??0)+1;if(this.awakeContactCounters.set(l.id,y),y>90&&(l.velocity.x*=.65,l.velocity.y*=.65,l.velocity.z*=.65,l.angularVelocity.x*=.55,l.angularVelocity.y*=.55,l.angularVelocity.z*=.55),y>=180){l.isSleeping=!0,l.velocity.x=l.velocity.y=l.velocity.z=0,l.angularVelocity.x=l.angularVelocity.y=l.angularVelocity.z=0,this.sleepCounters.set(l.id,12),this.awakeContactCounters.set(l.id,0);continue}}else m||this.awakeContactCounters.set(l.id,0);if(x<Fo&&M<zo&&m){const y=(this.sleepCounters.get(l.id)??0)+1;this.sleepCounters.set(l.id,y),y>=10&&(l.isSleeping=!0,l.velocity.x=l.velocity.y=l.velocity.z=0,l.angularVelocity.x=l.angularVelocity.y=l.angularVelocity.z=0,this.awakeContactCounters.set(l.id,0))}else this.sleepCounters.set(l.id,0)}}for(const r of o)Q.set(r.quaternion.x,r.quaternion.y,r.quaternion.z,r.quaternion.w),_t.setFromQuaternion(Q),r.rotation.x=_t.x,r.rotation.y=_t.y,r.rotation.z=_t.z}applyImpulse(e,t,i,s,o,n,a){n<=0||(e.velocity.x+=t*n,e.velocity.y+=i*n,e.velocity.z+=s*n,e.angularVelocity.x+=(o.y*s-o.z*i)*a*.7,e.angularVelocity.y+=(o.z*t-o.x*s)*a*.7,e.angularVelocity.z+=(o.x*i-o.y*t)*a*.7)}resolveStaticContact(e,t,i,s,o,n,a,r,h,l,c){const u=e.velocity.x+(e.angularVelocity.y*o.z-e.angularVelocity.z*o.y),m=e.velocity.y+(e.angularVelocity.z*o.x-e.angularVelocity.x*o.z),f=e.velocity.z+(e.angularVelocity.x*o.y-e.angularVelocity.y*o.x),p=u*t+m*i+f*s;if(p>=0)return;h&&-p>.5&&!l.has(e.id)&&(l.add(e.id),h({woodId:e.id,speciesId:e.speciesId,speed:-p,pan:Math.max(-.8,Math.min(.8,e.position.x*1.1)),onRock:c}));const g=o.y*s-o.z*i,x=o.z*t-o.x*s,M=o.x*i-o.y*t,y=g*g+x*x+M*M,T=-(1+(-p>1.35?.08:0))*p/(n+y*a);this.applyImpulse(e,t*T,i*T,s*T,o,n,a);const P=u-t*p,k=m-i*p,R=f-s*p,C=Math.hypot(P,k,R);if(C>1e-4){const _=1/C,B=P*_,z=k*_,V=R*_,W=u*B+m*z+f*V,q=C>.25?Math.min(r,.52):r,G=Math.max(-T*q,Math.min(T*q,-W/(n+y*a*.5)));this.applyImpulse(e,B*G,z*G,V*G,o,n,a)}}}const Vi=26,Io=.85;let Vo=1;const Dt=[{atSeconds:.35,action:"add_sticks",label:"Placing dry kindling..."},{atSeconds:1.45,action:"add_sticks",label:"Stacking dry twigs..."},{atSeconds:2.6,action:"add_birch",label:"Leaning split birch log..."},{atSeconds:3.85,action:"add_oak",label:"Adding seasoned oak..."},{atSeconds:5,action:"strike_match",label:"Striking a matchstick..."},{atSeconds:6.1,action:"ignite",label:"Tossing lit match into kindling..."},{atSeconds:7.4,action:"complete",label:"Fire rekindled"}],Hi=new Ht,ht=new se;class Ho{constructor(e,t=Math.random){this.bus=e,this.rng=t,this.metrics={phase:"burning",intensity:.85,emberHeat:.8,keroseneFuel:0,paperFlare:0,blowBoost:0,steamLevel:0,smokeLevel:.24,ashLevel:.22,fireCenterX:0,fireCenterZ:0,fireSpreadX:.35,fireSpreadZ:.35,pilePeakY:.24,sideHotspots:[],freshFuelSurge:0,activeWoodCount:0,sideRockWoodCount:0,fuelRemaining:1},this.seedInitialCampfire()}woods=[];metrics;physics=new Oo;burnSpeed=1;isBlowing=!1;relightElapsed=0;relightStepIndex=0;rng;lastImpactAudioAt=0;makeWoodState(e,t,i,s,o,n=0,a=0,r=.05,h=0){return Hi.set(i.x,i.y,i.z),ht.setFromEuler(Hi),{id:`wood_${Vo++}`,speciesId:e,burnProgress:n,temperature:r,ignitionProgress:h,wetness:0,glowIntensity:a,position:{...t},rotation:{...i},quaternion:{x:ht.x,y:ht.y,z:ht.z,w:ht.w},velocity:{...s},angularVelocity:{...o},isSleeping:!1,isOnSideRock:!1,isGrabbed:!1,isDiscarded:!1,distanceToCore:Math.hypot(t.x,t.z),seed:this.rng()*100}}seedInitialCampfire(){this.woods=[];const e=[{species:"oak",x:-.1,y:.14,z:.04,rx:1.48,ry:.35,rz:.42,burn:.16},{species:"driftwood",x:.1,y:.14,z:-.04,rx:1.46,ry:-.45,rz:-.38,burn:.24},{species:"birch",x:.04,y:.28,z:.06,rx:1.38,ry:1.25,rz:.18,burn:.12},{species:"pine",x:-.04,y:.3,z:-.08,rx:1.42,ry:-1.1,rz:-.22,burn:.18},{species:"sticks",x:-.06,y:.42,z:.04,rx:1.32,ry:.8,rz:-.3,burn:.2},{species:"sticks",x:.07,y:.45,z:-.02,rx:1.35,ry:-.7,rz:.28,burn:.18}];for(const t of e)this.woods.push(this.makeWoodState(t.species,{x:t.x,y:t.y,z:t.z},{x:t.rx,y:t.ry,z:t.rz},{x:0,y:0,z:0},{x:0,y:0,z:0},t.burn,.55,.84,.92));for(let t=0;t<120;t++)this.physics.step(this.woods,1/60);this.physics.forceSleepAll(this.woods),this.recomputeWoodAggregates()}canRelight(){return this.metrics.phase==="extinguished"}setBurnSpeed(e){this.burnSpeed=Math.max(.25,Math.min(60,e)),this.bus.emit("burn_speed:changed",{speed:this.burnSpeed})}restoreSnapshot(e){if(e.woods.length>0){this.woods=[];const t=e.woods.length;for(let i=0;i<t;i++){const s=e.woods[i],o=i/Math.max(1,t)*Math.PI*2+.35,n=i<2?.1:.06+i%3*.05,a=.14+Math.floor(i/2)*.13,r=e.phase!=="extinguished",h=r?Math.max(.2,.35+s.i*.55):.06;this.woods.push(this.makeWoodState(s.s,{x:Math.cos(o)*n,y:a,z:Math.sin(o)*n},{x:1.42,y:o+.7,z:(i%2===0?1:-1)*.28},{x:0,y:0,z:0},{x:0,y:0,z:0},s.b,r?s.i*.6:0,h,r?s.i:0))}for(let i=0;i<90;i++)this.physics.step(this.woods,1/60);this.physics.forceSleepAll(this.woods)}this.metrics.phase=e.phase==="relighting"?"burning":e.phase,this.metrics.intensity=e.phase==="extinguished"?0:e.intensity,this.metrics.emberHeat=e.phase==="extinguished"?0:e.emberHeat,this.metrics.ashLevel=e.ashLevel,this.metrics.steamLevel=0,this.recomputeWoodAggregates()}addWood(e,t){const i=this.getActiveWoods();if(i.length>=Vi){i.sort((y,b)=>b.burnProgress-y.burnProgress);const M=i[0];M.burnProgress=1,M.isDiscarded=!0,this.metrics.ashLevel=Math.min(1,this.metrics.ashLevel+.05),this.physics.wakeNear(this.woods,M.position.x,M.position.y,M.position.z,.7),this.bus.emit("wood:collapsed",{id:M.id,speciesId:M.speciesId})}const s=J[e],o=Math.max(0,(i.length-5)/8),n=this.rng()*Math.PI*2,a=.04+this.rng()*(.16+Math.min(.42,o*.34)),r=t?t.x:this.metrics.fireCenterX*.4+Math.cos(n)*a,h=t?t.z:this.metrics.fireCenterZ*.4+Math.sin(n)*a*.78,l=this.physics.getStackHeightAt(this.woods,r,h,.36),c=t?t.y:Math.min(1.15,l+s.radius+.26),u=this.rng()*Math.PI*2,m=Math.PI*.5+(this.rng()-.5)*.45,f=(this.rng()-.5)*.4,p=t?{x:0,y:0,z:0}:{x:(r-.15)*.4+(this.rng()-.5)*.25,y:-.35,z:-.25+(this.rng()-.5)*.2},g=t?{x:0,y:0,z:0}:{x:(this.rng()-.5)*1.4,y:(this.rng()-.5)*1.8,z:(this.rng()-.5)*1.4},x=this.makeWoodState(e,{x:r,y:c,z:h},{x:m,y:u,z:f},p,g,0,0,.05,0);return this.woods.push(x),this.physics.wakeNear(this.woods,r,l,h,.52),(this.metrics.phase==="burning"||this.metrics.phase==="smoldering")&&(this.metrics.smokeLevel=Math.min(.85,this.metrics.smokeLevel+.06)),this.recomputeWoodAggregates(),this.bus.emit("wood:added",{id:x.id,speciesId:e,impactForce:Math.min(1,.35+s.mass*.25),pan:Math.max(-.6,Math.min(.6,r*1.4))}),x}addWastePaper(){if(this.metrics.phase==="extinguished"){this.bus.emit("paper:added",{count:3}),this.bus.emit("ui:toast",{message:"Paper added to pit — light the fire to ignite it."});return}this.metrics.paperFlare=Math.min(1,this.metrics.paperFlare+.72),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.1),this.metrics.phase==="smoldering"&&(this.metrics.intensity=Math.max(this.metrics.intensity,.42),this.transitionPhase("burning")),this.bus.emit("paper:added",{count:3})}addKerosene(){if(this.metrics.phase==="extinguished"){this.metrics.keroseneFuel=Math.min(1,this.metrics.keroseneFuel+.65),this.bus.emit("kerosene:poured",{amount:.65}),this.bus.emit("ui:toast",{message:"Kerosene soaked into the pit — light the fire carefully!"});return}this.metrics.keroseneFuel=Math.min(1.2,this.metrics.keroseneFuel+.95),this.metrics.intensity=Math.min(1.85,Math.max(this.metrics.intensity+.65,1.35)),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.25),this.metrics.phase==="smoldering"&&this.transitionPhase("burning"),this.bus.emit("kerosene:poured",{amount:1})}setBlowing(e){this.isBlowing!==e&&(this.isBlowing=e,e?this.bus.emit("blow:start",{}):this.bus.emit("blow:stop",{}))}extinguishWithWater(){if(this.metrics.phase==="relighting")return;const e=this.metrics.intensity;this.isBlowing=!1,this.metrics.intensity=0,this.metrics.keroseneFuel=0,this.metrics.paperFlare=0,this.metrics.blowBoost=0,this.metrics.freshFuelSurge=0,this.metrics.sideHotspots=[],this.metrics.emberHeat=Math.min(.04,this.metrics.emberHeat*.05),this.metrics.steamLevel=Math.min(1,.55+e*.5),this.metrics.smokeLevel=.72;for(const t of this.woods)t.isDiscarded||(t.wetness=1,t.glowIntensity=0,t.temperature=.05,t.ignitionProgress=0);this.transitionPhase("extinguished"),this.bus.emit("water:extinguish",{intensityBefore:e})}startRelight(){if(!this.canRelight())return!1;this.relightElapsed=0,this.relightStepIndex=0,this.metrics.steamLevel=Math.min(this.metrics.steamLevel,.15);for(const e of this.woods)e.isDiscarded||(e.wetness=Math.min(e.wetness,.35));return this.transitionPhase("relighting"),this.bus.emit("relight:start",{}),!0}grabWood(e){const t=this.woods.find(i=>i.id===e&&!i.isDiscarded);return t?(t.isGrabbed=!0,t.isSleeping=!1,t.velocity.x=t.velocity.y=t.velocity.z=0,t.angularVelocity.x=t.angularVelocity.y=t.angularVelocity.z=0,this.physics.wakeNear(this.woods,t.position.x,t.position.y,t.position.z,.8),t):null}moveWoodPosition(e,t,i,s,o){const n=this.woods.find(a=>a.id===e&&!a.isDiscarded);n&&(n.position.x=t,n.position.y=i,n.position.z=s,n.distanceToCore=Math.hypot(t-this.metrics.fireCenterX,s-this.metrics.fireCenterZ),this.metrics.phase==="burning"&&o>.15&&(this.metrics.blowBoost=Math.min(.45,this.metrics.blowBoost+o*.04)),o>.25&&this.bus.emit("wood:moved",{id:n.id,speciesId:n.speciesId,speed:o,pan:Math.max(-.85,Math.min(.85,t*1.1))}),this.recomputeWoodAggregates())}releaseWood(e,t){const i=this.woods.find(a=>a.id===e&&!a.isDiscarded);if(!i)return{thrown:!1,intoRiver:!1};i.isGrabbed=!1,i.isSleeping=!1;const s=Math.hypot(i.position.x,i.position.z),o=t?Math.hypot(t.x,t.y,t.z):0;if(s>Io*1.28||o>2.2){i.isDiscarded=!0,i.glowIntensity=0;const a=t&&t.z<-.5||i.position.z<-.45;return this.physics.wakeAll(this.woods),this.recomputeWoodAggregates(),this.bus.emit("wood:thrown",{id:i.id,speciesId:i.speciesId,intoRiver:a,pan:Math.max(-.9,Math.min(.9,i.position.x*.85))}),{thrown:!0,intoRiver:a}}i.velocity.x=(t?.x??0)*.35,i.velocity.y=Math.min(.5,(t?.y??0)*.2),i.velocity.z=(t?.z??0)*.35,this.physics.wakeNear(this.woods,i.position.x,i.position.y,i.position.z,.8),i.distanceToCore=Math.hypot(i.position.x-this.metrics.fireCenterX,i.position.z-this.metrics.fireCenterZ),this.recomputeWoodAggregates();const n=J[i.speciesId];return this.bus.emit("wood:dropped",{id:i.id,speciesId:i.speciesId,impactForce:Math.min(1,.35+n.mass*.25),pan:Math.max(-.7,Math.min(.7,i.position.x*1.3))}),{thrown:!1,intoRiver:!1}}getActiveWoods(){return this.woods.filter(e=>!e.isDiscarded&&e.burnProgress<1)}getSpeciesCrackleFactor(){const e=this.getActiveWoods();if(e.length===0)return .3;let t=0;for(const i of e){const s=J[i.speciesId],o=Math.max(.15,1-i.burnProgress*.85);t+=s.crackleFactor*o}return t/e.length}getSpeciesSparkFactor(){const e=this.getActiveWoods();if(e.length===0)return .2;let t=0;for(const i of e)t+=J[i.speciesId].sparkFactor;return t/e.length}update(e,t){const i=Math.min(e,.1);this.metrics.phase==="relighting"&&this.updateRelightSequence(i);const s=typeof performance<"u"?performance.now():Date.now();this.physics.step(this.woods,i,w=>{s-this.lastImpactAudioAt>75&&(this.lastImpactAudioAt=s,this.bus.emit("wood:dropped",{id:w.woodId,speciesId:w.speciesId,impactForce:Math.min(1,.25+w.speed*.32),pan:w.pan}))},w=>{this.bus.emit("wood:thrown",{id:w.id,speciesId:w.speciesId,intoRiver:!0,pan:Math.max(-.85,Math.min(.85,w.position.x))})});const o=this.isBlowing&&this.metrics.phase!=="extinguished"?1:0,n=o>this.metrics.blowBoost?3.2:1.5;this.metrics.blowBoost+=(o-this.metrics.blowBoost)*Math.min(1,i*n),(this.metrics.phase==="burning"||this.metrics.phase==="relighting")&&(this.metrics.keroseneFuel=Math.max(0,this.metrics.keroseneFuel-i*.095),this.metrics.paperFlare=Math.max(0,this.metrics.paperFlare-i*.19),this.metrics.freshFuelSurge=Math.max(0,this.metrics.freshFuelSurge-i*.14)),this.metrics.steamLevel>0&&(this.metrics.steamLevel=Math.max(0,this.metrics.steamLevel-i*.065));const a=this.getActiveWoods();let r=0,h=0,l=0,c=0,u=0,m=.28,f=.28,p=.2,g=0,x=0,M=0,y=0,b=0,T=0,P=0,k=0,R=0,C=0,_=0,B=0,z=0;const V=.5+Math.max(this.metrics.fireSpreadX,this.metrics.fireSpreadZ)*.65,W=Math.max(1,Math.pow(this.burnSpeed,.55));for(const w of a){const F=J[w.speciesId],N=pt(w),X=Math.hypot(w.position.x-this.metrics.fireCenterX,w.position.z-this.metrics.fireCenterZ);if(w.distanceToCore=X,!w.isGrabbed){const O=N.radius+N.halfLen*.32;m=Math.max(m,Math.abs(w.position.x-this.metrics.fireCenterX)+O),f=Math.max(f,Math.abs(w.position.z-this.metrics.fireCenterZ)+O),p=Math.max(p,w.position.y+N.radius+N.halfLen*.35)}(w.isOnSideRock||X>.36)&&g++;const Y=Math.max(.28,1-Math.max(0,X-.16)/Math.max(.55,V));if(this.metrics.phase==="extinguished")w.glowIntensity=Math.max(0,w.glowIntensity-i*.9),w.temperature=Math.max(.05,w.temperature-i*.25),w.ignitionProgress=Math.max(0,w.ignitionProgress-i*.5),w.wetness=Math.max(.25,w.wetness-i*.015);else{w.wetness>0&&(w.wetness=Math.max(0,w.wetness-i*(.15+this.metrics.emberHeat*.25)),this.metrics.steamLevel=Math.min(1,this.metrics.steamLevel+i*.15*w.wetness));const O=1-w.wetness*.85,ee=(this.metrics.intensity*.72+this.metrics.emberHeat*.96+this.metrics.keroseneFuel*1.65+this.metrics.paperFlare*1.05+this.metrics.blowBoost*.95)*Y*O;if(!w.isGrabbed&&ee>.14){const te=(.055+F.ignitionRate*.095)*ee*W;if(w.temperature=Math.min(1,w.temperature+i*te),w.temperature>.28){const ye=w.ignitionProgress,we=(.052+F.ignitionRate*.125)*(w.temperature-.22)*(1+this.metrics.blowBoost*1.6+this.metrics.keroseneFuel*2.4+this.metrics.paperFlare*.9)*W;w.ignitionProgress=Math.min(1,w.ignitionProgress+i*we);const Re=w.ignitionProgress-ye;w.ignitionProgress>.28&&w.ignitionProgress<.92&&Re>0&&(z+=Re*(.45+F.ignitionRate*.35))}w.temperature>.12&&w.ignitionProgress<.45&&(B+=.08*(1-w.ignitionProgress))}else w.isGrabbed||(w.temperature=Math.max(.05,w.temperature-i*.06),w.temperature<.22&&(w.ignitionProgress=Math.max(0,w.ignitionProgress-i*.05)));const ce=Math.max(0,Math.min(1,(w.ignitionProgress-.14)/.78)),oe=ce*ce*(3-2*ce),j=this.metrics.phase==="burning"?.78:.22,ue=Math.max(j,this.metrics.intensity*.82+this.metrics.emberHeat*.32),de=1+this.metrics.blowBoost*1.45+this.metrics.keroseneFuel*.9+this.metrics.freshFuelSurge*.35+t*.2;if(!w.isGrabbed&&(this.metrics.phase==="burning"||this.metrics.phase==="smoldering")){const te=i*this.burnSpeed*Y*O*ue*de*oe/F.baseBurnSeconds;w.burnProgress=Math.min(1,w.burnProgress+te)}const me=Math.sin(Math.min(1,w.burnProgress*1.15)*Math.PI),He=Math.max(.16,me)*oe*O*Y*Math.min(1.6,this.metrics.emberHeat+this.metrics.blowBoost*.85+this.metrics.intensity*.4+this.metrics.freshFuelSurge*.4);w.glowIntensity+=(He-w.glowIntensity)*Math.min(1,i*2.5);const Ae=w.burnProgress<.85?1-w.burnProgress*.55:(1-w.burnProgress)*2.5,De=F.heatOutput*Ae*Y*O*oe*(w.isGrabbed?.35:1);if(r+=De,!w.isGrabbed&&oe>.25&&(w.isOnSideRock||Math.abs(w.position.x)>.32)){const te=De*Math.min(1.2,this.metrics.intensity*.75+this.metrics.freshFuelSurge*.5);w.position.x<-.24?(x+=w.position.x,M+=w.position.y+N.radius,y+=w.position.z,b+=te,T++):w.position.x>.24&&(P+=w.position.x,k+=w.position.y+N.radius,R+=w.position.z,C+=te,_++)}w.burnProgress>=1&&(w.isDiscarded=!0,this.metrics.ashLevel=Math.min(1,this.metrics.ashLevel+.08),this.physics.wakeNear(this.woods,w.position.x,w.position.y,w.position.z,.75),this.bus.emit("wood:collapsed",{id:w.id,speciesId:w.speciesId}))}if(!w.isDiscarded&&(h+=Math.max(0,1-w.burnProgress),!w.isGrabbed)){const O=Math.max(.1,(1-w.burnProgress*.7)*F.heatOutput);l+=w.position.x*O,c+=w.position.z*O,u+=O}}const q=1-Math.exp(-i*2.5);this.metrics.fireSpreadX+=(Math.min(1.05,m)-this.metrics.fireSpreadX)*q,this.metrics.fireSpreadZ+=(Math.min(.85,f)-this.metrics.fireSpreadZ)*q,this.metrics.pilePeakY+=(Math.min(.95,p)-this.metrics.pilePeakY)*q,this.metrics.sideRockWoodCount=g;const G=[];if(this.metrics.phase==="burning"&&(T>0&&b>.35&&G.push({x:x/T,y:M/T,z:y/T,heat:Math.min(1.2,b*.38)}),_>0&&C>.35&&G.push({x:P/_,y:k/_,z:R/_,heat:Math.min(1.2,C*.38)})),this.metrics.sideHotspots=G,u>.01){const w=Math.max(-.42,Math.min(.42,l/u)),F=Math.max(-.35,Math.min(.35,c/u)),N=1-Math.exp(-i*2.2);this.metrics.fireCenterX+=(w-this.metrics.fireCenterX)*N,this.metrics.fireCenterZ+=(F-this.metrics.fireCenterZ)*N}z>0&&(this.metrics.phase==="burning"||this.metrics.phase==="smoldering")&&(this.metrics.freshFuelSurge=Math.min(.95,this.metrics.freshFuelSurge+z),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+z*.14));const U=a.filter(w=>w.ignitionProgress>=.45).length;if(this.metrics.phase==="burning"||this.metrics.phase==="smoldering"){const w=Math.min(1.52,r*.19+Math.max(0,U-6)*.048),F=this.metrics.freshFuelSurge*.48+this.metrics.keroseneFuel*.82+this.metrics.paperFlare*.48+this.metrics.blowBoost*(.58+this.metrics.emberHeat*.32)+t*.12*Math.min(1,w),N=this.metrics.phase==="smoldering"&&this.metrics.blowBoost<.25&&this.metrics.paperFlare<.1&&this.metrics.keroseneFuel<.1&&this.metrics.freshFuelSurge<.1?Math.min(.12,w*.25):Math.min(1.95,w+F),X=N>this.metrics.intensity?1.45:.85;this.metrics.intensity+=(N-this.metrics.intensity)*Math.min(1,i*X),this.metrics.phase==="smoldering"&&this.metrics.intensity>.24?this.transitionPhase("burning"):this.metrics.phase==="burning"&&this.metrics.intensity<.11&&r<.25&&this.transitionPhase("smoldering");const Y=Math.min(1,Math.max(.14*Math.min(1,a.length),this.metrics.intensity*.85+this.metrics.blowBoost*.4)),O=Y>this.metrics.emberHeat?.65:.12*this.burnSpeed;this.metrics.emberHeat+=(Y-this.metrics.emberHeat)*Math.min(1,i*O),a.length===0&&this.metrics.emberHeat<.06&&this.metrics.keroseneFuel<.02&&(this.metrics.intensity=0,this.metrics.emberHeat=0,this.transitionPhase("extinguished"));const ee=Math.min(.92,(this.metrics.phase==="smoldering"?.68:.2+this.metrics.keroseneFuel*.45+this.metrics.freshFuelSurge*.22+(1-Math.min(1,this.metrics.intensity))*.35)+Math.min(.32,B));this.metrics.smokeLevel+=(ee-this.metrics.smokeLevel)*Math.min(1,i*1.4)}else this.metrics.phase==="extinguished"&&(this.metrics.intensity=0,this.metrics.emberHeat=Math.max(0,this.metrics.emberHeat-i*.08),this.metrics.smokeLevel=Math.max(0,this.metrics.smokeLevel-i*.08));this.metrics.activeWoodCount=this.getActiveWoods().length,this.metrics.fuelRemaining=Math.min(1,h/6),this.woods.length>Vi+6&&(this.woods=this.woods.filter(w=>!w.isDiscarded))}updateRelightSequence(e){for(this.relightElapsed+=e;this.relightStepIndex<Dt.length&&this.relightElapsed>=Dt[this.relightStepIndex].atSeconds;){const t=Dt[this.relightStepIndex],i=(this.relightStepIndex+1)/Dt.length;switch(this.bus.emit("relight:step",{label:t.label,progress:i}),t.action){case"add_sticks":this.addWood("sticks");break;case"add_birch":this.addWood("birch");break;case"add_oak":this.addWood("oak");break;case"strike_match":this.bus.emit("relight:match_strike",{});break;case"ignite":{this.bus.emit("relight:match_ignite",{});const s=this.metrics.keroseneFuel>.1?.85:0;this.metrics.intensity=.48+s,this.metrics.emberHeat=.56,this.metrics.smokeLevel=.35;for(const o of this.getActiveWoods())o.temperature=Math.max(o.temperature,.72),o.ignitionProgress=Math.max(o.ignitionProgress,.75);break}case"complete":for(const s of this.getActiveWoods())s.temperature=Math.max(s.temperature,.85),s.ignitionProgress=Math.max(s.ignitionProgress,.92);this.metrics.intensity=Math.max(this.metrics.intensity,.78),this.metrics.emberHeat=Math.max(this.metrics.emberHeat,.72),this.transitionPhase("burning"),this.bus.emit("relight:complete",{});break}this.relightStepIndex++}this.relightElapsed>6.1&&this.metrics.phase==="relighting"&&(this.metrics.intensity=Math.min(.85,this.metrics.intensity+e*.32),this.metrics.emberHeat=Math.min(.75,this.metrics.emberHeat+e*.24))}transitionPhase(e){if(this.metrics.phase===e)return;const t=this.metrics.phase;this.metrics.phase=e,this.bus.emit("phase:changed",{from:t,to:e})}recomputeWoodAggregates(){const e=this.getActiveWoods();this.metrics.activeWoodCount=e.length;let t=0;for(const i of e)t+=Math.max(0,1-i.burnProgress);this.metrics.fuelRemaining=Math.min(1,t/6)}}class Uo{constructor(e=Math.random){this.rng=e}time=0;gustTarget=.25;gustCurrent=.25;gustTimer=0;angle=-.35;angleTarget=-.35;state={dirX:.35,dirZ:-.2,strength:.25,pan:.1};update(e){if(this.time+=e,this.gustTimer-=e,this.gustTimer<=0){this.gustTimer=2.8+this.rng()*5.7;const r=this.rng();this.gustTarget=r<.72?.14+this.rng()*.28:.45+this.rng()*.45,this.angleTarget=-.5+(this.rng()-.5)*1.1}const t=1-Math.exp(-e*.65);this.gustCurrent+=(this.gustTarget-this.gustCurrent)*t,this.angle+=(this.angleTarget-this.angle)*(1-Math.exp(-e*.35));const i=Math.sin(this.time*1.73)*.04+Math.sin(this.time*3.19+1.2)*.025+Math.cos(this.time*.61)*.03,s=Math.max(.05,Math.min(1,this.gustCurrent+i)),o=Math.cos(this.angle),n=Math.sin(this.angle),a=Math.max(-.85,Math.min(.85,Math.sin(this.time*.27)*.55+o*.25));return this.state={dirX:o,dirZ:n,strength:s,pan:a},this.state}}const Ze={sunriseHour:5,sunsetHour:19,moonriseHour:22,moonDurationHours:11};function qe(d){return Math.max(0,Math.min(1,d))}function le(d,e,t){const i=qe((t-d)/Math.max(1e-6,e-d));return i*i*(3-2*i)}function Ye(d){return(d%24+24)%24}function he(d){const e=Ye(d),t=Math.round(e*60)%1440,i=Math.floor(t/60),s=t%60,o=i>=12?"PM":"AM";return`${i%12===0?12:i%12}:${s.toString().padStart(2,"0")} ${o}`}function Ui(d,e=Ze){const t=Ye(d),i=e.sunriseHour,s=Math.max(i+2,e.sunsetHour),o=s-i;let n;if(t>=i&&t<=s)n=(t-i)/o;else{const Qe=24-o;n=1+(t>s?t-s:t+(24-s))/Math.max(1,Qe)}const a=n*Math.PI,r=Math.sin(a),h=-Math.cos(a)*.92,l=-.58-Math.sin(a)*.22,c=new v(h,Math.max(-.45,r*.86),l).normalize(),u=r>-.08,m=qe(1-Math.abs(r-.06)/.3)*le(-.14,0,r),f=le(.04,.44,r),p=le(-.18,.03,r)*(1-le(.07,.32,r)),g=1-le(-.1,.22,r),x=new S("#e83812"),M=new S("#f07d2c"),y=new S("#fff5e0");r<.2?x.lerp(M,le(-.04,.2,r)):x.copy(M).lerp(y,le(.2,.62,r));const b=le(-.02,.14,r)*(.48+2.05*le(.12,.68,r)),T=Ye(t-e.moonriseHour),P=T<=e.moonDurationHours,k=P?T/e.moonDurationHours:-1,R=P?k*Math.PI:-.35,C=P?Math.sin(R):-.35,_=P?-.84+k*.56:-.78,B=P?Math.max(-.12,.06+C*.6):-.32,z=-.64,V=new v(_,B,z).normalize(),W=P&&C>-.02,q=new S("#f2c468").lerp(new S("#ffdf96"),le(0,.5,C)),G=1-f*.78,U=W?le(0,.26,C)*(.46+.18*C)*G:0,w=new S("#040710"),F=new S("#0d121d"),N=new S("#17171c"),X=new S("#11162c"),Y=new S("#8f3618"),O=new S("#2c6cc4"),ee=new S("#a7cce8"),ce=F.clone().lerp(N,qe(U*.85)),oe=w.clone().lerp(X,p).lerp(O,f),j=ce.clone().lerp(Y,Math.max(p*.92,m*.72)).lerp(ee,le(.26,.8,f)),ue=new S("#0b0f18").lerp(new S("#15161a"),qe(U*.7)).lerp(new S("#3b1e16"),p*.72).lerp(new S("#9ab6cf"),le(.28,.82,f)),de=L.lerp(.032,.015,f)-p*.003,me=new S("#2b3b5c").lerp(new S("#82755b"),qe(U*.85)).lerp(new S("#b85d32"),p*.65).lerp(new S("#c9e3ff"),f),He=new S("#0d0f14").lerp(new S("#181612"),qe(U*.6)).lerp(new S("#3e3328"),f*.85+p*.22),Ae=.34+U*.42+p*.22+f*1.18,De=b<.14&&U>.04;let te,ye,we;b>=.14?(te=c.clone(),ye=x.clone(),we=b):U>.04?(te=V.clone(),ye=q.clone(),we=U*1.05):(te=new v(-.62,.46,-.63).normalize(),ye=new S("#6a82b2"),we=.2+p*.22);const Re=.72+f*.45+U*.22;return{timeOfDayHours:t,sunDir:c,sunElevation:r,sunVisible:u,sunColor:x,sunIntensity:b,redShiftAmount:m,moonDir:V,moonElevation:C,moonVisible:W,moonColor:q,moonIntensity:U,dayFactor:f,twilightFactor:p,nightSkyVisibility:g,skyZenithColor:oe,skyHorizonColor:j,fogColor:ue,fogDensity:Math.max(.012,de),hemiSkyColor:me,hemiGroundColor:He,hemiIntensity:Ae,dominantDir:te,dominantColor:ye,dominantIntensity:we,isMoonDominant:De,aoMultiplier:Re}}async function No(){const d=await Go(),e=`https://api.sunrise-sunset.org/json?lat=${d.lat.toFixed(4)}&lng=${d.lng.toFixed(4)}&formatted=0`,t=await fetch(e);if(!t.ok)throw new Error(`Solar API returned ${t.status}`);const i=await t.json();if(i.status!=="OK"||!i.results?.sunrise||!i.results?.sunset)throw new Error("Unexpected solar API payload");const s=new Date(i.results.sunrise),o=new Date(i.results.sunset),n=s.getHours()+s.getMinutes()/60,a=o.getHours()+o.getMinutes()/60;return{sunriseHour:Number.isFinite(n)?n:Ze.sunriseHour,sunsetHour:Number.isFinite(a)&&a>n+2?a:Ze.sunsetHour,moonriseHour:Ze.moonriseHour,moonDurationHours:Ze.moonDurationHours,locationLabel:d.label}}async function Go(){if(typeof navigator<"u"&&"geolocation"in navigator)try{const d=await new Promise((e,t)=>{navigator.geolocation.getCurrentPosition(e,t,{enableHighAccuracy:!1,timeout:5e3,maximumAge:6e5})});return{lat:d.coords.latitude,lng:d.coords.longitude,label:`${d.coords.latitude.toFixed(2)}°, ${d.coords.longitude.toFixed(2)}°`}}catch{}try{const d=await fetch("https://get.geojs.io/v1/ip/geo.json");if(d.ok){const e=await d.json(),t=parseFloat(e.latitude??""),i=parseFloat(e.longitude??"");if(Number.isFinite(t)&&Number.isFinite(i)){const s=[e.city,e.region].filter(Boolean).join(", ")||`${t.toFixed(1)}°, ${i.toFixed(1)}°`;return{lat:t,lng:i,label:s}}}}catch{}return{lat:30.32,lng:78.03,label:"Default Location"}}class Wo{loader=new ss;cache=new Map;load(e,t){const i=ie(e),s=`${i}|${t?.srgb?"s":"l"}|${t?.repeat?.join(",")??"1,1"}|${t?.clamp?"c":"r"}`,o=this.cache.get(s);if(o)return o;const n=typeof document>"u"?new Nt(new Uint8Array([128,128,255,255]),1,1):this.loader.load(i);return n.colorSpace=t?.srgb?os:Vs,n.wrapS=t?.clamp?Ke:_e,n.wrapT=t?.clamp?Ke:_e,t?.repeat&&n.repeat.set(t.repeat[0],t.repeat[1]),n.anisotropy=4,this.cache.set(s,n),n}getEnvPBR(e,t=[1,1]){return{map:this.load(`/textures/env/${e}_diff.webp`,{srgb:!0,repeat:t}),normalMap:this.load(`/textures/env/${e}_nor.webp`,{srgb:!1,repeat:t}),roughnessMap:this.load(`/textures/env/${e}_rough.webp`,{srgb:!1,repeat:t})}}getWoodPBR(e){const t=e==="sticks"?[1.2,2.2]:[1.5,2.5];return{map:this.load(`/textures/wood/${e}_diff.webp`,{srgb:!0,repeat:t}),normalMap:this.load(`/textures/wood/${e}_nor.webp`,{srgb:!1,repeat:t}),roughnessMap:this.load(`/textures/wood/${e}_rough.webp`,{srgb:!1,repeat:t})}}getWoodEndGrainPBR(){return{map:this.load("/textures/wood/endgrain_diff.webp",{srgb:!0,clamp:!0}),normalMap:this.load("/textures/wood/endgrain_nor.webp",{srgb:!1,clamp:!0})}}getRaymarchFireTexture(){const e=this.load("/textures/fire/Fire.png",{srgb:!1,clamp:!0});return e.magFilter=ve,e.minFilter=ve,e.generateMipmaps=!1,e}getWaterNormals(){return this.load("/textures/env/waternormals.webp",{srgb:!1,repeat:[1,1]})}getFireNoise(){const e=this.load("/textures/fire/nzw.png",{srgb:!1});return e.magFilter=ve,e.minFilter=ve,e.generateMipmaps=!1,e}getFireProfile(){const e=this.load("/textures/fire/firetex.png",{srgb:!1,clamp:!0});return e.magFilter=ve,e.minFilter=ve,e.generateMipmaps=!1,e}getParticleTexture(e){return this.load(`/textures/particles/${e}.png`,{srgb:!0,clamp:!0})}dispose(){for(const e of this.cache.values())e.dispose();this.cache.clear()}}const Ni={type:"change"},fi={type:"start"},ps={type:"end"},Rt=new Us,Gi=new mi,qo=Math.cos(70*L.DEG2RAD),Z=new v,ne=2*Math.PI,I={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},si=1e-6;class jo extends Hs{constructor(e,t=null){super(e,t),this.state=I.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xe.ROTATE,MIDDLE:Xe.DOLLY,RIGHT:Xe.PAN},this.touches={ONE:je.ROTATE,TWO:je.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new se,this._lastTargetPosition=new v,this._quat=new se().setFromUnitVectors(e.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new li,this._sphericalDelta=new li,this._scale=1,this._panOffset=new v,this._rotateStart=new D,this._rotateEnd=new D,this._rotateDelta=new D,this._panStart=new D,this._panEnd=new D,this._panDelta=new D,this._dollyStart=new D,this._dollyEnd=new D,this._dollyDelta=new D,this._dollyDirection=new v,this._mouse=new D,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xo.bind(this),this._onPointerDown=Zo.bind(this),this._onPointerUp=Yo.bind(this),this._onContextMenu=ia.bind(this),this._onMouseWheel=Qo.bind(this),this._onKeyDown=Jo.bind(this),this._onTouchStart=ea.bind(this),this._onTouchMove=ta.bind(this),this._onMouseDown=Ko.bind(this),this._onMouseMove=$o.bind(this),this._interceptControlDown=sa.bind(this),this._interceptControlUp=oa.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ni),this.update(),this.state=I.NONE}update(e=null){const t=this.object.position;Z.copy(t).sub(this.target),Z.applyQuaternion(this._quat),this._spherical.setFromVector3(Z),this.autoRotate&&this.state===I.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ne:i>Math.PI&&(i-=ne),s<-Math.PI?s+=ne:s>Math.PI&&(s-=ne),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const n=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=n!=this._spherical.radius}if(Z.setFromSpherical(this._spherical),Z.applyQuaternion(this._quatInverse),t.copy(this.target).add(Z),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let n=null;if(this.object.isPerspectiveCamera){const a=Z.length();n=this._clampDistance(a*this._scale);const r=a-n;this.object.position.addScaledVector(this._dollyDirection,r),this.object.updateMatrixWorld(),o=!!r}else if(this.object.isOrthographicCamera){const a=new v(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=r!==this.object.zoom;const h=new v(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),n=Z.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;n!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(n).add(this.object.position):(Rt.origin.copy(this.object.position),Rt.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rt.direction))<qo?this.object.lookAt(this.target):(Gi.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rt.intersectPlane(Gi,this.target))))}else if(this.object.isOrthographicCamera){const n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),n!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>si||8*(1-this._lastQuaternion.dot(this.object.quaternion))>si||this._lastTargetPosition.distanceToSquared(this.target)>si?(this.dispatchEvent(Ni),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ne/60*this.autoRotateSpeed*e:ne/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Z.setFromMatrixColumn(t,0),Z.multiplyScalar(-e),this._panOffset.add(Z)}_panUp(e,t){this.screenSpacePanning===!0?Z.setFromMatrixColumn(t,1):(Z.setFromMatrixColumn(t,0),Z.crossVectors(this.object.up,Z)),Z.multiplyScalar(e),this._panOffset.add(Z)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Z.copy(s).sub(this.target);let o=Z.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,o=t-i.top,n=i.width,a=i.height;this._mouse.x=s/n*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ne*this._rotateDelta.x/t.clientHeight),this._rotateUp(ne*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ne*this._rotateDelta.x/t.clientHeight),this._rotateUp(ne*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const n=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(n,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new D,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Zo(d){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(d.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(d)&&(this._addPointer(d),d.pointerType==="touch"?this._onTouchStart(d):this._onMouseDown(d)))}function Xo(d){this.enabled!==!1&&(d.pointerType==="touch"?this._onTouchMove(d):this._onMouseMove(d))}function Yo(d){switch(this._removePointer(d),this._pointers.length){case 0:this.domElement.releasePointerCapture(d.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ps),this.state=I.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ko(d){let e;switch(d.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(d),this.state=I.DOLLY;break;case Xe.ROTATE:if(d.ctrlKey||d.metaKey||d.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(d),this.state=I.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(d),this.state=I.ROTATE}break;case Xe.PAN:if(d.ctrlKey||d.metaKey||d.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(d),this.state=I.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(d),this.state=I.PAN}break;default:this.state=I.NONE}this.state!==I.NONE&&this.dispatchEvent(fi)}function $o(d){switch(this.state){case I.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(d);break;case I.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(d);break;case I.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(d);break}}function Qo(d){this.enabled===!1||this.enableZoom===!1||this.state!==I.NONE||(d.preventDefault(),this.dispatchEvent(fi),this._handleMouseWheel(this._customWheelEvent(d)),this.dispatchEvent(ps))}function Jo(d){this.enabled!==!1&&this._handleKeyDown(d)}function ea(d){switch(this._trackPointer(d),this._pointers.length){case 1:switch(this.touches.ONE){case je.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(d),this.state=I.TOUCH_ROTATE;break;case je.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(d),this.state=I.TOUCH_PAN;break;default:this.state=I.NONE}break;case 2:switch(this.touches.TWO){case je.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(d),this.state=I.TOUCH_DOLLY_PAN;break;case je.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(d),this.state=I.TOUCH_DOLLY_ROTATE;break;default:this.state=I.NONE}break;default:this.state=I.NONE}this.state!==I.NONE&&this.dispatchEvent(fi)}function ta(d){switch(this._trackPointer(d),this.state){case I.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(d),this.update();break;case I.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(d),this.update();break;case I.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(d),this.update();break;case I.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(d),this.update();break;default:this.state=I.NONE}}function ia(d){this.enabled!==!1&&d.preventDefault()}function sa(d){d.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function oa(d){d.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class aa{camera;controls;orbitUnlocked=!0;tempPausedForAction=!1;isPortrait=!1;resetting=!1;defaultPos=new v(-2.15,1.32,1.92);defaultTarget=new v(-.06,.38,.25);constructor(e,t,i){this.isPortrait=i>t,this.camera=new as(this.isPortrait?58:48,t/Math.max(1,i),.08,95),this.computeDefaultPose(),this.camera.position.copy(this.defaultPos),this.controls=new jo(this.camera,e),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=.95,this.controls.maxDistance=5.4,this.controls.minPolarAngle=.05,this.controls.maxPolarAngle=Math.PI*.47,this.controls.enabled=!0,this.controls.update()}computeDefaultPose(){this.isPortrait?(this.camera.fov=58,this.defaultPos.set(-2.45,1.54,2.38),this.defaultTarget.set(-.04,.36,.32)):(this.camera.fov=48,this.defaultPos.set(-2.15,1.32,1.92),this.defaultTarget.set(-.06,.38,.25)),this.camera.updateProjectionMatrix()}resize(e,t){this.isPortrait=t>e,this.camera.aspect=e/Math.max(1,t),this.computeDefaultPose(),this.controls.update()}setOrbitEnabled(e){this.orbitUnlocked=e,this.syncControlsEnabled()}isOrbitEnabled(){return this.orbitUnlocked}setTemporarilyPaused(e){this.tempPausedForAction=e,this.syncControlsEnabled()}syncControlsEnabled(){this.controls.enabled=this.orbitUnlocked&&!this.tempPausedForAction}resetView(){this.resetting=!0}orbitByDelta(e,t){if(!this.orbitUnlocked||this.tempPausedForAction)return;this.resetting=!1;const i=this.camera.position.clone().sub(this.controls.target),s=new li().setFromVector3(i);s.theta+=e,s.phi=L.clamp(s.phi+t,this.controls.minPolarAngle,this.controls.maxPolarAngle),i.setFromSpherical(s),this.camera.position.copy(this.controls.target).add(i),this.camera.lookAt(this.controls.target),this.controls.update()}update(e,t){if(this.resetting){const i=1-Math.exp(-e*5.8);this.camera.position.lerp(this.defaultPos,i),this.controls.target.lerp(this.defaultTarget,i),this.controls.update(),this.camera.position.distanceTo(this.defaultPos)<.012&&this.controls.target.distanceTo(this.defaultTarget)<.012&&(this.camera.position.copy(this.defaultPos),this.controls.target.copy(this.defaultTarget),this.controls.update(),this.resetting=!1);return}this.controls.enabled?this.controls.update():this.camera.lookAt(this.controls.target)}dispose(){this.controls.dispose()}}const na=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ra=`
  precision highp float;
  varying vec3 vWorldDir;

  uniform float uTime;
  uniform sampler2D uNightSkyMap;
  uniform sampler2D uDaySkyMap;
  uniform sampler2D uMoonMap;
  uniform float uHasNightTex;
  uniform float uHasDayTex;
  uniform float uHasMoonTex;

  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunVisible;
  uniform float uRedShift;

  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform float uMoonVisible;
  uniform float uMoonIntensity;

  uniform float uDayFactor;
  uniform float uTwilightFactor;
  uniform float uNightVisibility;
  uniform vec3 uZenithColor;
  uniform vec3 uHorizonColor;

  const float PI = 3.14159265359;

  vec2 dirToEquirectUv(vec3 dir, float yawOffset) {
    float phi = atan(dir.z, dir.x) + yawOffset;
    float u = fract(phi / (2.0 * PI) + 0.5);
    float v = asin(clamp(dir.y, -1.0, 1.0)) / PI + 0.5;
    return vec2(u, v);
  }

  // Maps world direction into a tilted Galactic coordinate frame so the horizontal Milky Way band
  // of night_sky.webp arches majestically from the LEFT horizon -> high across the sky above the river -> RIGHT horizon!
  vec2 dirToMilkyWayArcUv(vec3 dir, float driftAngle) {
    vec3 gPole = normalize(vec3(0.28, 0.66, 0.69));
    vec3 coreSeed = normalize(vec3(0.05, 0.72, -0.69));
    vec3 gCore = normalize(coreSeed - gPole * dot(coreSeed, gPole));
    vec3 gSide = normalize(cross(gPole, gCore));

    float x = dot(dir, gCore);
    float z = dot(dir, gSide);
    float y = dot(dir, gPole);

    float phi = atan(z, x) + driftAngle;
    float u = fract(phi / (2.0 * PI) + 0.5);
    float v = asin(clamp(y, -1.0, 1.0)) / PI + 0.5;
    return vec2(u, v);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = clamp(dir.y, 0.0, 1.0);
    vec3 sunDir = normalize(uSunDir);
    vec3 moonDir = normalize(uMoonDir);

    // 1. Base Atmospheric Gradient (Deep Starry Night -> Moody Dark-Amber Sunset -> Crisp Daylight)
    vec3 gradCol = mix(uHorizonColor, uZenithColor, pow(smoothstep(0.0, 0.78, h), 0.78));

    // 2. Spherical Night Sky Milky Way Arch (night_sky.webp) spanning horizon -> overhead -> horizon!
    vec2 nightUv = dirToMilkyWayArcUv(dir, uTime * 0.00022);
    vec3 milkyWayTex = uHasNightTex > 0.5 ? texture2D(uNightSkyMap, nightUv).rgb : vec3(0.02, 0.03, 0.06);
    float horizonMask = smoothstep(-0.02, 0.14, dir.y);
    // Keep Milky Way vivid even when moon is up (very tight moon glare wash!)
    float moonWash = uMoonVisible * pow(max(0.0, dot(dir, moonDir)), 14.0) * 0.28;
    vec3 nightCol = gradCol + milkyWayTex * (1.42 - moonWash) * horizonMask * uNightVisibility;

    // 3. Photorealistic Daytime HDRI Cloud Sky (day_sky.webp) with moody amber sunrise/sunset tinting!
    vec2 dayUv = dirToEquirectUv(dir, 0.35);
    vec3 dayTex = uHasDayTex > 0.5 ? texture2D(uDaySkyMap, dayUv).rgb : gradCol;
    vec3 redShiftTint = mix(vec3(1.0), vec3(0.88, 0.38, 0.18), uRedShift * 0.88);
    vec3 dayCol = mix(gradCol, dayTex * redShiftTint, 0.84);

    vec3 col = mix(nightCol, dayCol, smoothstep(0.06, 0.84, uDayFactor));

    // 4. Moody Dark-Amber Sunrise & Sunset Atmospheric Horizon Band (retains twilight darkness above!)
    float sunCos = max(0.0, dot(dir, sunDir));
    float sunAngle = acos(clamp(dot(dir, sunDir), -1.0, 1.0));
    if (uTwilightFactor > 0.005 || uRedShift > 0.005) {
      float horizonGlow = exp(-h * 7.2) * (0.26 + 0.74 * pow(sunCos, 3.0));
      vec3 sunsetGlowCol = mix(vec3(0.88, 0.34, 0.10), vec3(0.84, 0.18, 0.06), uRedShift);
      col += sunsetGlowCol * horizonGlow * (uTwilightFactor * 0.46 + uRedShift * 0.34);
    }

    // 5. Crisp Solar Disc + Atmospheric Mie Corona (restrained near horizon so sunset stays richly dark amber!)
    if (uSunVisible > 0.01) {
      float sunPower = mix(0.46, 1.0, uDayFactor);
      float sunWide = (pow(sunCos, 9.0) * 0.14 + pow(sunCos, 34.0) * 0.34) * sunPower;
      float sunCorona = exp(-sunAngle * 16.5) * 0.62 * sunPower;
      float sunDisc = 1.0 - smoothstep(0.030, 0.040, sunAngle);
      float aboveH = smoothstep(-0.03, 0.025, dir.y);
      col += uSunColor * (sunWide + sunCorona) * uSunVisible * aboveH;
      col = mix(col, uSunColor * (1.6 + 0.5 * uDayFactor) + vec3(0.22), sunDisc * uSunVisible * aboveH);
    }

    // 6. Subtle Moving Photorealistic Moon (moon.webp) with tight natural halo (NEVER washes out the night sky!)
    if (uMoonVisible > 0.01) {
      float moonCos = max(0.0, dot(dir, moonDir));
      float moonAngle = acos(clamp(dot(dir, moonDir), -1.0, 1.0));
      float aboveH = smoothstep(-0.02, 0.03, dir.y);

      float moonHalo = (pow(moonCos, 18.0) * 0.07 + pow(moonCos, 68.0) * 0.14 + exp(-moonAngle * 20.0) * 0.22) * (0.35 + 0.65 * uNightVisibility);
      col += uMoonColor * moonHalo * uMoonVisible * aboveH;

      float moonRadius = 0.050;
      float moonDisc = (1.0 - smoothstep(moonRadius * 0.90, moonRadius * 1.04, moonAngle)) * aboveH;
      if (moonDisc > 0.001) {
        vec3 upRef = abs(moonDir.y) > 0.95 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
        vec3 mRight = normalize(cross(upRef, moonDir));
        vec3 mUp = normalize(cross(moonDir, mRight));
        vec2 mUv = vec2(dot(dir, mRight), dot(dir, mUp)) / (moonRadius * 2.02) + 0.5;
        vec3 moonSample = uHasMoonTex > 0.5 ? texture2D(uMoonMap, clamp(mUv, 0.0, 1.0)).rgb : vec3(0.95, 0.9, 0.78);
        vec3 moonLit = moonSample * uMoonColor * (1.08 + 0.20 * uNightVisibility);
        float moonBlend = moonDisc * (0.45 + 0.55 * uNightVisibility);
        col = mix(col, max(col, moonLit), moonBlend);
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;class la{group=new $;fireLight;emberLight;foregroundFill;currentFirePos=new v(0,.55,0);currentFireColor=new S("#ff8424");moonDirection=new v(-.72,.34,-.6).normalize();moonColor=new S("#ffdf96");currentEffectiveIntensity=1;hasHdriEnvironment=!1;celestial;sceneRef;rendererRef=null;skyDome;moonHemi;fullMoonLight;hdriEnvRT=null;pmrem=null;lastBakedHour=-999;nightSkyTex=null;daySkyTex=null;moonTex=null;schedule={...Ze};constructor(e,t,i=20){this.sceneRef=e,this.celestial=Ui(i,this.schedule),this.moonDirection.copy(this.celestial.dominantDir),this.moonColor.copy(this.celestial.dominantColor),e.fog=new wi(this.celestial.fogColor.getHex(),this.celestial.fogDensity);const s=new ft(54,36,22),o=new K({vertexShader:na,fragmentShader:ra,side:pi,depthWrite:!1,uniforms:{uTime:{value:0},uNightSkyMap:{value:null},uDaySkyMap:{value:null},uMoonMap:{value:null},uHasNightTex:{value:0},uHasDayTex:{value:0},uHasMoonTex:{value:0},uSunDir:{value:this.celestial.sunDir.clone()},uSunColor:{value:this.celestial.sunColor.clone()},uSunVisible:{value:this.celestial.sunVisible?1:0},uRedShift:{value:this.celestial.redShiftAmount},uMoonDir:{value:this.celestial.moonDir.clone()},uMoonColor:{value:this.celestial.moonColor.clone()},uMoonVisible:{value:this.celestial.moonVisible?1:0},uMoonIntensity:{value:this.celestial.moonIntensity},uDayFactor:{value:this.celestial.dayFactor},uTwilightFactor:{value:this.celestial.twilightFactor},uNightVisibility:{value:this.celestial.nightSkyVisibility},uZenithColor:{value:this.celestial.skyZenithColor.clone()},uHorizonColor:{value:this.celestial.skyHorizonColor.clone()}}});this.skyDome=new A(s,o),this.group.add(this.skyDome),this.loadSkyTextures(),this.moonHemi=new Ns(this.celestial.hemiSkyColor.getHex(),this.celestial.hemiGroundColor.getHex(),this.celestial.hemiIntensity),this.group.add(this.moonHemi),this.fullMoonLight=new Gs(this.celestial.dominantColor.getHex(),this.celestial.dominantIntensity),this.fullMoonLight.position.copy(this.celestial.dominantDir).multiplyScalar(14),this.fullMoonLight.castShadow=t.moonCastShadow;const n=Math.min(1024,t.shadowMapSize);this.fullMoonLight.shadow.mapSize.set(n,n),this.fullMoonLight.shadow.camera.near=1,this.fullMoonLight.shadow.camera.far=28,this.fullMoonLight.shadow.camera.left=-4.5,this.fullMoonLight.shadow.camera.right=4.5,this.fullMoonLight.shadow.camera.top=4.5,this.fullMoonLight.shadow.camera.bottom=-4.5,this.fullMoonLight.shadow.bias=-8e-4,this.fullMoonLight.shadow.normalBias=.02,this.fullMoonLight.shadow.radius=3.8,this.group.add(this.fullMoonLight),this.fireLight=new gt("#ff8426",6,14,1.55),this.fireLight.position.set(0,.56,0),this.fireLight.castShadow=!0,this.fireLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.fireLight.shadow.bias=-.0014,this.fireLight.shadow.normalBias=.018,this.fireLight.shadow.radius=4.5,this.fireLight.shadow.camera.near=.12,this.fireLight.shadow.camera.far=11,this.group.add(this.fireLight),this.emberLight=new gt("#ff460c",1.6,3.6,1.8),this.emberLight.position.set(0,.16,0),this.group.add(this.emberLight),this.foregroundFill=new gt("#ff8e38",.55,2.4,2),this.foregroundFill.position.set(-.08,.42,.42),this.group.add(this.foregroundFill)}loadSkyTextures(){if(typeof window>"u")return;const e=new ss,t=(i,s,o=!0)=>{e.load(ie(i),n=>{n.colorSpace=os,n.wrapS=o?_e:Ke,n.wrapT=Ke,n.minFilter=qs,n.magFilter=ve,s(n),this.rendererRef&&(this.lastBakedHour=-999,this.refreshHdriIfNeeded(this.celestial.timeOfDayHours,!0))},void 0,()=>{})};t("textures/sky/night_sky.webp",i=>{this.nightSkyTex=i,this.skyDome.material.uniforms.uNightSkyMap.value=i,this.skyDome.material.uniforms.uHasNightTex.value=1}),t("textures/sky/day_sky.webp",i=>{this.daySkyTex=i,this.skyDome.material.uniforms.uDaySkyMap.value=i,this.skyDome.material.uniforms.uHasDayTex.value=1}),t("textures/sky/moon.webp",i=>{this.moonTex=i,this.skyDome.material.uniforms.uMoonMap.value=i,this.skyDome.material.uniforms.uHasMoonTex.value=1},!1)}setSolarSchedule(e){this.schedule={...e},this.applyTimeOfDay(this.celestial.timeOfDayHours,!0)}applyTimeOfDay(e,t=!1){const i=Ui(e,this.schedule);this.celestial=i;const s=this.skyDome.material.uniforms;return s.uSunDir.value.copy(i.sunDir),s.uSunColor.value.copy(i.sunColor),s.uSunVisible.value=i.sunVisible?1:0,s.uRedShift.value=i.redShiftAmount,s.uMoonDir.value.copy(i.moonDir),s.uMoonColor.value.copy(i.moonColor),s.uMoonVisible.value=i.moonVisible?1:0,s.uMoonIntensity.value=i.moonIntensity,s.uDayFactor.value=i.dayFactor,s.uTwilightFactor.value=i.twilightFactor,s.uNightVisibility.value=i.nightSkyVisibility,s.uZenithColor.value.copy(i.skyZenithColor),s.uHorizonColor.value.copy(i.skyHorizonColor),this.moonDirection.copy(i.dominantDir),this.moonColor.copy(i.dominantColor),this.fullMoonLight.position.copy(i.dominantDir).multiplyScalar(14),this.fullMoonLight.color.copy(i.dominantColor),this.fullMoonLight.intensity=i.dominantIntensity,this.fullMoonLight.shadow.radius=L.lerp(4,2.2,i.dayFactor),this.moonHemi.color.copy(i.hemiSkyColor),this.moonHemi.groundColor.copy(i.hemiGroundColor),this.moonHemi.intensity=i.hemiIntensity,this.sceneRef.fog instanceof wi&&(this.sceneRef.fog.color.copy(i.fogColor),this.sceneRef.fog.density=i.fogDensity),this.refreshHdriIfNeeded(i.timeOfDayHours,t),i}update(e,t,i){this.skyDome.material.uniforms.uTime.value=e,typeof i=="number"&&this.applyTimeOfDay(i,!1);const s=1+Math.sin(e*7.3)*.085+Math.sin(e*13.7+1.4)*.06+Math.cos(e*21.1+.7)*.038+Math.sin(e*3.1)*.065,o=Math.sin(e*5.2)*.032+Math.cos(e*11.4)*.016,n=Math.cos(e*4.7)*.028+Math.sin(e*9.8)*.014,a=Math.sin(e*8.1)*.03,r=.34+Math.min(.65,t.intensity*.36+t.keroseneFuel*.32);this.currentFirePos.set(t.fireCenterX+o*Math.min(1,t.intensity),r+a,t.fireCenterZ+n*Math.min(1,t.intensity)),this.fireLight.position.copy(this.currentFirePos),this.emberLight.position.set(t.fireCenterX,.15,t.fireCenterZ);const h=Math.min(1,t.blowBoost*.65+t.keroseneFuel*.45+t.paperFlare*.35);this.currentFireColor.set("#ff6b1a").lerp(new S("#ffbe66"),h*.72+Math.min(.28,t.intensity*.25)),this.fireLight.color.copy(this.currentFireColor);const l=t.intensity*s,c=t.phase==="extinguished"?0:l*6.8+t.keroseneFuel*5.2+t.blowBoost*3.2+t.paperFlare*2.4;this.fireLight.intensity=Math.max(0,c),this.emberLight.intensity=t.emberHeat*(2.1+t.blowBoost*2.6)*(.92+.08*Math.sin(e*4.2)),this.foregroundFill.intensity=t.phase==="extinguished"?0:l*.48+t.emberHeat*.22+t.keroseneFuel*.45,this.currentEffectiveIntensity=Math.max(0,c/5.5)}buildHdriEnvironment(e,t){this.rendererRef=e,this.sceneRef=t;try{this.pmrem||(this.pmrem=new Ws(e),this.pmrem.compileCubemapShader()),this.refreshHdriIfNeeded(this.celestial.timeOfDayHours,!0)}catch(i){console.warn("HDRI PMREM environment fallback:",i)}}refreshHdriIfNeeded(e,t){if(!this.pmrem||!this.rendererRef)return;const i=Math.abs(e-this.lastBakedHour),s=Math.min(i,24-i);if(!(!t&&s<.35)){this.lastBakedHour=e;try{const o=new ns,n=new ft(20,24,16),a=this.skyDome.material.clone();a.uniforms=Te.clone(this.skyDome.material.uniforms),a.uniforms.uNightSkyMap.value=this.nightSkyTex,a.uniforms.uDaySkyMap.value=this.daySkyTex,a.uniforms.uMoonMap.value=this.moonTex,o.add(new A(n,a));const r=new ft(1.15,10,8),h=this.celestial.dayFactor>.15?6.5:3.8,l=this.celestial.dominantColor.clone().multiplyScalar(h),c=new vt({color:l}),u=new A(r,c);u.position.copy(this.celestial.dominantDir).multiplyScalar(14),o.add(u);const m=this.pmrem.fromScene(o,.03);this.hdriEnvRT?.dispose(),this.hdriEnvRT=m,this.sceneRef.environment=m.texture,this.sceneRef.environmentIntensity=.55+this.celestial.dayFactor*.65+this.celestial.moonIntensity*.22,this.hasHdriEnvironment=!0,n.dispose(),a.dispose(),r.dispose(),c.dispose()}catch{}}}dispose(){this.skyDome.geometry.dispose(),this.skyDome.material.dispose(),this.nightSkyTex?.dispose(),this.daySkyTex?.dispose(),this.moonTex?.dispose(),this.hdriEnvRT?.dispose(),this.pmrem?.dispose()}}class ha{group=new $;riverRocks=[];contactAoMeshCount=0;disposables=[];constructor(e,t){this.buildTerrain(e),this.buildFirePitRing(e,t),this.buildContactAmbientOcclusion(),this.buildRiverAndFarBankStones(e,t),this.buildFallenLeaves(t),this.buildDuskForestBackdrop()}deterministicRand(e){let t=e%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}buildTerrain(e){const t=e.getEnvPBR("forest_leaves",[6,5]),i=e.getEnvPBR("river_pebbles",[9,5]),s=new We(48,24,64,48);s.rotateX(-Math.PI/2);const o=s.attributes.position;for(let b=0;b<o.count;b++){const T=o.getX(b),P=o.getZ(b)+10.6;o.setZ(b,P);let k=0;const R=Math.hypot(T,P);R<.72&&(k-=(1-R/.72)*.06);const C=-.68+Math.sin(T*1.15)*.18+Math.cos(T*2.7)*.09;if(P<C){const _=Math.min(1,(C-P)/.72);k-=_*_*.48}if(P>2.2){const _=(P-2.2)/18;k+=_*_*3.8+_*.45}if(Math.abs(T)>5&&P>-.4){const _=(Math.abs(T)-5)/18;k+=_*_*2.4}k+=Math.sin(T*.9)*Math.cos(P*1.1)*.045,o.setY(b,k)}s.computeVertexNormals();const n=new E({map:t.map,normalMap:t.normalMap,normalScale:new D(1.2,1.2),roughnessMap:t.roughnessMap,roughness:.94,metalness:.02,color:new S("#7a6b5c")}),a=new A(s,n);a.receiveShadow=!0,this.group.add(a),this.disposables.push(s,n);const r=new We(24,5.2,32,16);r.rotateX(-Math.PI/2),r.translate(0,-.44,-3.1);const h=new E({map:i.map,normalMap:i.normalMap,roughness:.65,color:new S("#202b36")}),l=new A(r,h);this.group.add(l),this.disposables.push(r,h);const c=new We(26,4.8,56,24);c.rotateX(-Math.PI/2);const u=c.attributes.position;for(let b=0;b<u.count;b++){const T=u.getX(b),P=u.getZ(b)-6.4;u.setZ(b,P);const k=Math.max(0,Math.min(1,(-4.2-P)/4.2));let R=-.34+Math.pow(k,.85)*.92;R+=Math.sin(T*.9+P*1.1)*.06,u.setY(b,R)}c.computeVertexNormals();const m=new E({map:i.map,normalMap:i.normalMap,normalScale:new D(1.4,1.4),roughnessMap:i.roughnessMap,roughness:.78,metalness:.04,color:new S("#5a6b7c")}),f=new A(c,m);f.receiveShadow=!0,this.group.add(f),this.disposables.push(c,m);const p=new We(52,13,52,24);p.rotateX(-Math.PI/2);const g=p.attributes.position;for(let b=0;b<g.count;b++){const T=g.getX(b),P=g.getZ(b)-13;g.setZ(b,P);const k=Math.max(0,(-6.8-P)/12.2),R=.22+Math.pow(k,1.08)*5.2+Math.sin(T*.45+P*.4)*.22;g.setY(b,R)}p.computeVertexNormals();const x=e.getEnvPBR("forest_leaves",[14,7]),M=new E({map:x.map,normalMap:x.normalMap,roughness:.95,color:new S("#634f40")}),y=new A(p,M);this.group.add(y),this.disposables.push(p,M)}createSculptedRockGeometry(e,t){const i=new rs(1,t),s=i.attributes.position;for(let o=0;o<s.count;o++){const n=s.getX(o),a=s.getY(o),r=s.getZ(o),h=1+Math.sin(n*2.7+e)*Math.cos(r*2.3+e)*.16+Math.sin(a*3.8-n*2.1+e*1.7)*.09,l=a<0?a*.68:a*.84;s.setXYZ(o,n*h,l*h,r*h)}return i.computeVertexNormals(),i}buildFirePitRing(e,t){const i=e.getEnvPBR("mossy_rock",[2,2]),s=e.getEnvPBR("moss_wood",[2,1]),o=new E({map:i.map,normalMap:i.normalMap,normalScale:new D(1.3,1.3),roughnessMap:i.roughnessMap,roughness:.86,metalness:.03,color:new S("#6b7778")}),n=new E({map:i.map,normalMap:i.normalMap,normalScale:new D(1.35,1.35),roughness:.9,color:new S("#4d6347")});this.disposables.push(o,n);const a=[{pos:[-.52,.06,.18],scale:[.34,.22,.28],rot:[.1,.4,.05],seed:1.2},{pos:[-.88,.1,-.08],scale:[.38,.25,.34],rot:[.05,1.1,-.08],mossy:!0,seed:2.5},{pos:[.58,.08,.14],scale:[.36,.24,.32],rot:[-.08,-.5,.06],seed:3.7},{pos:[.54,.14,-.34],scale:[.32,.26,.28],rot:[.12,.8,-.1],mossy:!0,seed:4.9},{pos:[.04,.02,-.56],scale:[.28,.15,.22],rot:[0,.3,0],seed:6.1},{pos:[-.46,.09,-.44],scale:[.3,.22,.26],rot:[.06,-.7,.04],mossy:!0,seed:7.3},{pos:[-1.45,-.02,-.78],scale:[.42,.2,.34],rot:[.08,.4,0],mossy:!0,seed:10.1},{pos:[1.38,-.01,-.72],scale:[.44,.22,.34],rot:[-.06,-.8,.04],mossy:!0,seed:11.4},{pos:[-2.15,-.04,-.88],scale:[.5,.22,.38],rot:[.05,1.2,0],seed:12.2},{pos:[2.12,-.03,-.86],scale:[.48,.22,.36],rot:[.04,-1.1,0],seed:13.7}];for(const f of a){const p=this.createSculptedRockGeometry(f.seed,t.rockDetail),g=new A(p,f.mossy?n:o);g.position.set(...f.pos),g.scale.set(...f.scale),g.rotation.set(...f.rot),g.castShadow=!0,g.receiveShadow=!0,this.group.add(g),this.disposables.push(p)}const r=new be(.085,.11,.92,12,8),h=r.attributes.position;for(let f=0;f<h.count;f++){const p=h.getX(f),g=h.getY(f),x=h.getZ(f),M=1+Math.sin(Math.atan2(x,p)*4+g*5)*.09;h.setXYZ(f,p*M,g,x*M+Math.sin(g*2.6)*.03)}r.computeVertexNormals();const l=e.getWoodEndGrainPBR(),c=new E({map:s.map,normalMap:s.normalMap,normalScale:new D(1.5,1.5),roughnessMap:s.roughnessMap,roughness:.95,color:new S("#4d493f")}),u=new E({map:l.map,normalMap:l.normalMap,normalScale:new D(1.4,1.4),roughness:.96,color:new S("#6b5a46")}),m=new A(r,[c,u,u]);m.position.set(-.38,.22,-.4),m.rotation.set(.18,.45,1.28),m.castShadow=!0,m.receiveShadow=!0,this.group.add(m),this.disposables.push(r,c,u)}buildContactAmbientOcclusion(){let e;if(typeof document<"u"){const n=document.createElement("canvas");n.width=128,n.height=128;const a=n.getContext("2d");if(a){const r=a.createRadialGradient(64,64,10.24,64,64,64);r.addColorStop(0,"rgba(4, 5, 7, 0.78)"),r.addColorStop(.55,"rgba(6, 7, 9, 0.38)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),a.fillStyle=r,a.fillRect(0,0,128,128)}e=new ls(n)}else e=new Nt(new Uint8Array([0,0,0,160]),1,1),e.needsUpdate=!0;const t=new We(1,1);t.rotateX(-Math.PI/2);const i=new vt({map:e,transparent:!0,depthWrite:!1,opacity:.78,polygonOffset:!0,polygonOffsetFactor:-2});this.disposables.push(e,t,i);const s=[[-.52,.012,.18,.85,.72],[-.88,.012,-.08,.94,.82],[.58,.012,.14,.88,.78],[.54,.012,-.34,.78,.72],[.04,.01,-.56,.68,.58],[-.46,.012,-.44,.75,.68],[0,.018,1.54,1.55,.68],[-.31,.014,.58,.36,.44],[.34,.014,.52,.36,.44]];for(const[o,n,a,r,h]of s){const l=new A(t,i);l.position.set(o,n,a),l.scale.set(r,1,h),l.renderOrder=1,this.group.add(l),this.contactAoMeshCount++}}buildRiverAndFarBankStones(e,t){const i=this.deterministicRand(4242),s=e.getEnvPBR("mossy_rock",[1,1]),o=this.createSculptedRockGeometry(11.3,Math.max(1,t.rockDetail-1)),n=new E({map:s.map,normalMap:s.normalMap,roughness:.36,metalness:.06,color:new S("#4a5c6d")}),a=new E({map:s.map,normalMap:s.normalMap,roughness:.82,metalness:.02,color:new S("#647687")});this.disposables.push(o,n,a);const r=[[-1.55,-2,.34,.18],[-.75,-1.75,.26,.15],[-.2,-2.35,.3,.16],[.62,-1.95,.24,.13],[1.25,-2.4,.36,.19],[2.1,-1.85,.32,.17],[-2.3,-2.65,.4,.22],[.95,-3.15,.28,.15],[-.95,-3.3,.38,.2],[1.85,-3.05,.25,.14],[-1.95,-1.45,.28,.15],[2.75,-2.6,.42,.22]],h=new Ee(o,n,r.length),l=new Jt;r.forEach(([f,p,g,x],M)=>{l.position.set(f,-.22+x*.35,p),l.scale.set(g*1.18,x,g*.92),l.rotation.set(i()*.2,i()*Math.PI*2,i()*.2),l.updateMatrix(),h.setMatrixAt(M,l.matrix),this.riverRocks.push({x:f,z:p,radius:g})}),h.instanceMatrix.needsUpdate=!0,this.group.add(h);const c=t.tier==="mobile"?95:165,u=new Ee(o,a,c),m=new S;for(let f=0;f<c;f++){const p=(i()-.5)*14.5,g=-4.25-i()*3.8,x=Math.max(0,Math.min(1,(-4.2-g)/4.2)),M=-.3+Math.pow(x,.85)*.9,y=.14+i()*.36,b=.08+i()*.18,T=.13+i()*.3;l.position.set(p,M+b*.22,g),l.scale.set(y,b,T),l.rotation.set((i()-.5)*.35,i()*Math.PI*2,(i()-.5)*.35),l.updateMatrix(),u.setMatrixAt(f,l.matrix);const P=.72+i()*.45;m.setRGB(P*.78,P*.87,P*.96),u.setColorAt(f,m)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),this.group.add(u)}buildFallenLeaves(e){const t=this.deterministicRand(9191),i=new di,s=new Float32Array([0,.004,-.042,-.024,.009,-.006,.024,.009,-.006,-.016,.004,.022,.016,.004,.022,0,0,.042]);i.setAttribute("position",new Ot(s,3)),i.setIndex([0,1,2,1,3,2,2,3,4,3,5,4]),i.computeVertexNormals();const o=new E({roughness:.92,metalness:0,side:bt,color:new S("#6b482e")});this.disposables.push(i,o);const n=new Ee(i,o,e.leafCount),a=new Jt,r=new S;for(let h=0;h<e.leafCount;h++){const l=t()*Math.PI*2,c=.72+t()*2.4,u=Math.cos(l)*c*1.4,m=Math.sin(l)*c*.85+.45;if(m<-.75)a.scale.set(0,0,0);else{a.position.set(u,.012+t()*.014,m),a.rotation.set((t()-.5)*.25,t()*Math.PI*2,(t()-.5)*.25);const p=.6+t()*.75;a.scale.set(p,p,p)}a.updateMatrix(),n.setMatrixAt(h,a.matrix);const f=t();r.setRGB(.32+f*.26,.19+f*.16,.1+f*.08),n.setColorAt(h,r)}n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),this.group.add(n)}buildDuskForestBackdrop(){const e=this.deterministicRand(777),t=new be(.075,.16,5.2,7),i=new It(1.32,2.3,8),s=new It(1.04,2.1,8),o=new It(.72,1.9,8),n=new E({color:new S("#191716"),roughness:.96}),a=new E({color:new S("#0f1b1d"),roughness:.94});this.disposables.push(t,i,s,o,n,a);const r=34,h=28,l=r+h,c=new Ee(t,n,l),u=new Ee(i,a,l),m=new Ee(s,a,l),f=new Ee(o,a,l),p=new Jt,g=(x,M,y,b,T)=>{const P=.85+e()*.65,k=e()*Math.PI*2,R=(e()-.5)*.05,C=(e()-.5)*.05;p.position.set(M,y+2.1*T,b),p.rotation.set(R,k,C),p.scale.set(.8+e()*.5,T,.8+e()*.5),p.updateMatrix(),c.setMatrixAt(x,p.matrix),p.scale.set(P,T,P),p.position.set(M,y+2.8*T,b),p.updateMatrix(),u.setMatrixAt(x,p.matrix),p.rotation.set(R,k+.6,C),p.position.set(M,y+4*T,b),p.updateMatrix(),m.setMatrixAt(x,p.matrix),p.rotation.set(R,k+1.2,C),p.position.set(M,y+5.1*T,b),p.updateMatrix(),f.setMatrixAt(x,p.matrix)};for(let x=0;x<r;x++){const M=(x/(r-1)-.5)*30+(e()-.5)*1.1,y=-9-e()*7.5,b=Math.max(0,(-7.8-y)/10.5),T=.4+Math.pow(b,1.15)*4.2;g(x,M,T,y,.8+e()*.9)}for(let x=0;x<h;x++){const M=r+x,y=x/(h-1)*Math.PI*1.12-Math.PI*.06,b=5.4+e()*7.5,T=Math.cos(y)*b*1.35,P=1.6+Math.sin(y)*b,k=Math.max(0,(P-2.2)/18),R=k*k*3.8+k*.45;g(M,T,R,P,.85+e()*.85)}c.instanceMatrix.needsUpdate=!0,u.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,this.group.add(c,u,m,f)}dispose(){for(const e of this.disposables)e.dispose()}}const Ut=12,ca=`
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
`,ua=`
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
  uniform vec3 uRockData[${Ut}];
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
    for (int i = 0; i < ${Ut}; i++) {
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
`,da=new Ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Wi=new v,At=new v,Et=new v,qi=new mi(new v(0,1,0),.22);class ma{mesh;reflectionTarget;virtualCamera=new as;planarReflectionActive=!1;waterLevelY=-.22;textureMatrix=new Ce;reflectionSkipFrames;reflectionFrameCounter=0;uniforms;constructor(e,t,i){const s=e.getWaterNormals();s.wrapS=_e,s.wrapT=_e;const[o,n]=t.planarReflectionSize;this.reflectionSkipFrames=Math.max(1,t.planarReflectionSkipFrames),this.reflectionTarget=new Be(o,n,{minFilter:ve,magFilter:ve,type:Oe,depthBuffer:!0});const a=[];for(let l=0;l<Ut;l++){const c=i[l];a.push(c?new v(c.x,c.z,c.radius):new v(99,99,.01))}this.uniforms={uNormalMap:{value:s},uPlanarReflection:{value:this.reflectionTarget.texture},uPlanarStrength:{value:0},uTextureMatrix:{value:this.textureMatrix},uTime:{value:0},uFirePos:{value:new v(0,.55,0)},uFireIntensity:{value:1},uFireColor:{value:new S("#ff8c2e")},uMoonDir:{value:new v(-.72,.34,-.6).normalize()},uMoonColor:{value:new S("#ffdf96")},uSkyHorizonColor:{value:new S("#4a3c29")},uSkyZenithColor:{value:new S("#131926")},uRockData:{value:a},uRockCount:{value:Math.min(Ut,i.length)}};const r=new We(24,4.1,t.waterSegments,Math.round(t.waterSegments*.35));r.rotateX(-Math.PI/2);const h=new K({vertexShader:ca,fragmentShader:ua,uniforms:this.uniforms,transparent:!0,depthWrite:!1});this.mesh=new A(r,h),this.mesh.position.set(0,this.waterLevelY,-2.85),this.mesh.renderOrder=2}renderPlanarReflection(e,t,i,s){if(i.position.y<=this.waterLevelY+.03)return;const o=this.reflectionFrameCounter%this.reflectionSkipFrames===0||!this.planarReflectionActive;if(this.reflectionFrameCounter++,!o)return;this.virtualCamera.fov=i.fov,this.virtualCamera.aspect=i.aspect,this.virtualCamera.near=i.near,this.virtualCamera.far=i.far,this.virtualCamera.updateProjectionMatrix();const n=u=>2*this.waterLevelY-u;this.virtualCamera.position.set(i.position.x,n(i.position.y),i.position.z),i.getWorldDirection(Wi),At.copy(i.position).add(Wi),At.y=n(At.y),Et.set(0,1,0).applyQuaternion(i.quaternion),Et.y=-Et.y,this.virtualCamera.up.copy(Et),this.virtualCamera.lookAt(At),this.virtualCamera.updateMatrixWorld(!0),this.textureMatrix.copy(da),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse);const a=e.getRenderTarget(),r=e.shadowMap.autoUpdate,h=e.clippingPlanes,l=e.localClippingEnabled,c=s?s.map(u=>u.visible):[];if(s)for(const u of s)u.visible=!1;if(this.mesh.visible=!1,e.shadowMap.autoUpdate=!1,qi.constant=-this.waterLevelY+.01,e.clippingPlanes=[qi],e.localClippingEnabled=!0,e.setRenderTarget(this.reflectionTarget),e.clear(),e.render(t,this.virtualCamera),e.setRenderTarget(a),e.shadowMap.autoUpdate=r,e.clippingPlanes=h,e.localClippingEnabled=l,this.mesh.visible=!0,s)for(let u=0;u<s.length;u++)s[u].visible=c[u];this.uniforms.uPlanarStrength.value=.84,this.planarReflectionActive=!0}update(e,t,i,s,o,n,a,r,h=1){this.uniforms.uTime.value=e,this.uniforms.uFirePos.value.copy(t),this.uniforms.uFireIntensity.value=i,this.uniforms.uFireColor.value.copy(s),o&&this.uniforms.uMoonDir.value.copy(o),n&&this.uniforms.uMoonColor.value.copy(n).multiplyScalar(Math.max(.05,Math.min(1.6,h))),a&&this.uniforms.uSkyHorizonColor.value.copy(a),r&&this.uniforms.uSkyZenithColor.value.copy(r)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.reflectionTarget.dispose()}}const pa=`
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
`,fa=`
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
`,ga=`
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
`,va=`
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
`;class ba{group=new $;fireHaloMesh;moonRayMeshes=[];fireUniforms={uTime:{value:0},uIntensity:{value:1},uColor:{value:new S("#ff8e38")},uWind:{value:new D(.2,.1)}};moonUniforms={uTime:{value:0},uMoonColor:{value:new S("#ffe09a")}};constructor(e){const t=new ft(1.45,28,20);t.scale(1,1.35,1),t.translate(0,.95,0);const i=new K({vertexShader:pa,fragmentShader:fa,uniforms:this.fireUniforms,transparent:!0,depthWrite:!1,blending:ke,side:hi});this.fireHaloMesh=new A(t,i),this.fireHaloMesh.position.set(0,.08,0),this.fireHaloMesh.renderOrder=6,this.group.add(this.fireHaloMesh);const s=e.clone().normalize(),o=new se().setFromUnitVectors(new v(0,1,0),s),n=[{pos:[-5.8,3.1,-5.8],topR:.9,botR:2.35,h:9.5},{pos:[-3.4,2.8,-7.2],topR:.75,botR:1.95,h:8.8}];for(const a of n){const r=new be(a.topR,a.botR,a.h,20,1,!0),h=new K({vertexShader:ga,fragmentShader:va,uniforms:this.moonUniforms,transparent:!0,depthWrite:!1,blending:ke,side:bt}),l=new A(r,h);l.position.set(...a.pos),l.quaternion.copy(o),l.renderOrder=5,this.moonRayMeshes.push(l),this.group.add(l)}}update(e,t,i,s,o,n,a,r=1){if(this.fireUniforms.uTime.value=e,this.moonUniforms.uTime.value=e,a&&this.moonUniforms.uMoonColor.value.copy(a),n&&n.y>.03){const u=new se().setFromUnitVectors(new v(0,1,0),n.clone().normalize());for(const m of this.moonRayMeshes)m.visible=r>.08,m.quaternion.copy(u)}else if(n)for(const u of this.moonRayMeshes)u.visible=!1;const h=s.phase==="extinguished"?0:s.intensity*.95+s.keroseneFuel*.7+s.blowBoost*.45;this.fireUniforms.uIntensity.value=h,this.fireUniforms.uColor.value.copy(i),this.fireUniforms.uWind.value.set(o.dirX*o.strength,o.dirZ*o.strength),this.fireHaloMesh.visible=h>.02,this.fireHaloMesh.position.set(t.x,Math.max(.05,t.y-.38),t.z);const l=.85+Math.min(.65,s.fireSpreadX*.65+h*.2),c=.8+Math.min(.75,h*.45);this.fireHaloMesh.scale.set(l,c,l)}dispose(){this.fireHaloMesh.geometry.dispose(),this.fireHaloMesh.material.dispose();for(const e of this.moonRayMeshes)e.geometry.dispose(),e.material.dispose()}}const Vt=6,ya=`
  varying vec3 vWorldPos;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,wa=`
  precision highp float;

  uniform sampler2D fireTex;
  uniform float uFlowPhase;
  uniform float uJitterTime;
  uniform float seed;
  uniform mat4 modelMatrixU;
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

  // Surrounding fire-pit boulder ellipsoids for exact ray termination & zero rock intersection!
  uniform vec3 uRockCenters[${Vt}];
  uniform vec3 uRockRadii[${Vt}];
  uniform int uEnableRockOcclusion;

  varying vec3 vWorldPos;

  // Ashima 3D Simplex Noise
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
    vec3 invR = 1.0 / (rd + vec3(1e-7));
    vec3 t0 = (-0.5 - ro) * invR;
    vec3 t1 = ( 0.5 - ro) * invR;
    vec3 tmin = min(t0, t1);
    vec3 tmax = max(t0, t1);
    float tNear = max(max(tmin.x, tmin.y), tmin.z);
    float tFar  = min(min(tmax.x, tmax.y), tmax.z);
    return vec2(max(tNear, 0.0), tFar);
  }

  /** Evaluates minimum normalized ellipsoid distance to surrounding pit boulders (< 1.0 = inside rock!) */
  float pitRockDistance(vec3 wp) {
    float minD = 9.0;
    for (int i = 0; i < ${Vt}; i++) {
      vec3 d = (wp - uRockCenters[i]) / uRockRadii[i];
      minD = min(minD, dot(d, d));
    }
    return minD;
  }

  vec3 sampleVdbField(vec3 lp, float topViewBoost) {
    float h = clamp(lp.y + 0.5, 0.0, 1.0);
    vec2 xz = lp.xz * 2.0;

    vec2 bend = uWind * (0.38 * h * h) + uBlowDir * (uBlowStrength * 0.52 * pow(h, 1.15));
    xz -= bend;

    float power = clamp(uIntensity * 0.8 + uKerosene * 0.35 + uBlowStrength * 0.28, 0.0, 1.35);
    float tFlow = seed + uFlowPhase;

    // Rolling 3D turbulent curl domain warp (isotropic in X/Y/Z so side AND top-down views look 100% volumetric!)
    vec3 warpCoord = vec3(xz.x * 2.4, h * 2.9 - tFlow * 1.65, xz.y * 2.4);
    float wx = fbm(warpCoord);
    float wz = fbm(warpCoord + vec3(5.3, 1.9, 8.1));
    float wy = fbm(warpCoord * 1.2 + vec3(2.7, -tFlow * 0.6, 4.4));

    float warpAmt = (0.16 + 0.58 * pow(h, 0.85)) * magnitude * 0.7;
    vec2 warpedXZ = xz + vec2(wx, wz) * warpAmt;
    float warpedH = h + wy * 0.22 * smoothstep(0.0, 0.35, h);

    float r = length(warpedXZ);
    vec3 fineCoord = vec3(warpedXZ.x * 3.6, warpedH * 4.8 - tFlow * 2.6, warpedXZ.y * 3.6);
    float fineFbm = fbm(fineCoord);
    float microCurl = snoise(fineCoord * 2.0 + vec3(wx * 1.4, -tFlow * 1.8, wz * 1.4)) * 0.5 + 0.5;

    float flameHeightLimit = mix(0.38, 0.68, clamp(power, 0.0, 1.0));
    float hRatio = clamp(warpedH / max(0.25, flameHeightLimit), 0.0, 1.35);

    float baseFlare = (0.26 + topViewBoost * 0.14) * exp(-hRatio * 4.4);
    float columnRadius = (0.50 + baseFlare) * pow(max(0.0, 1.0 - hRatio * 0.88), 0.78);
    float radialField = (columnRadius - r) + fineFbm * (0.24 + 0.14 * hRatio);

    float verticalLife = smoothstep(0.0, 0.06, h) * (1.0 - smoothstep(flameHeightLimit * 0.44, flameHeightLimit * 1.05, warpedH));
    float fireDensity = smoothstep(-0.04, 0.35, radialField) * verticalLife;

    fireDensity *= mix(0.64, 1.38, microCurl * 0.6 + (fineFbm * 0.5 + 0.5) * 0.4);
    fireDensity *= (1.0 + topViewBoost * 0.45);
    fireDensity = clamp(fireDensity, 0.0, 1.0);

    float coreProximity = exp(-r * r * 3.2) * exp(-hRatio * 1.45);
    float temperature = clamp(
      fireDensity * (0.5 + coreProximity * 0.92 + microCurl * 0.24) + uBlowStrength * 0.28 + uKerosene * 0.18,
      0.0,
      1.35
    );

    // Rising curling VDB smoke above flame tips
    vec2 smokeXZ = warpedXZ + vec2(wx, wz) * (0.30 * h);
    float smokeR = length(smokeXZ);
    float smokeRadius = mix(0.36, 0.74, h);
    float smokeRadial = smoothstep(smokeRadius, smokeRadius * 0.1, smokeR - fineFbm * 0.30);
    float smokeVertical = smoothstep(0.22, 0.54, h) * smoothstep(1.0, 0.68, h);
    float smokeWisp = smoothstep(-0.14, 0.48, fineFbm * 0.68 + (microCurl - 0.5) * 0.62);
    float smokeDensity = smokeRadial * smokeVertical * smokeWisp * (0.36 + uKerosene * 0.32);

    // Soft outer box margin fade (gentle on top face too so top-down view never shows a square seam!)
    float boxFade = smoothstep(0.96, 0.68, length(lp.xz * 2.0)) * smoothstep(1.0, 0.84, h);
    return vec3(fireDensity * boxFade, temperature, smokeDensity * boxFade);
  }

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

    // Boost core richness smoothly as viewing angle pitches toward top-down (abs(rd.y) -> 1.0)
    vec3 worldRd = normalize(vWorldPos - cameraPosition);
    float topViewBoost = smoothstep(0.52, 0.94, abs(worldRd.y));

    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uJitterTime * 9.1) * 43758.5453);
    float t = tStart + jitter * stepSize * 0.5;

    vec3 accumLight = vec3(0.0);
    float transmittance = 1.0;
    float intensityVis = smoothstep(0.0, 0.24, uIntensity);

    for (int i = 0; i < ITERATIONS; i++) {
      if (transmittance < 0.02) break;

      vec3 lp = ro + rd * t;
      vec3 wp = (modelMatrixU * vec4(lp, 1.0)).xyz;

      // Stop ray cleanly at ground/coal bed level so top-down view never bleeds underground!
      if (wp.y < 0.025) break;

      // Exact pit-boulder ray occlusion & flame confinement (skip 6-boulder loop once safely above boulder tops wp.y >= 0.38!)
      float rockMask = 1.0;
      if (uEnableRockOcclusion == 1 && wp.y < 0.38) {
        float rockDistSq = pitRockDistance(wp);
        if (rockDistSq < 0.98) {
          // Ray hit an opaque surrounding boulder — terminate ray immediately so flames never bleed through rocks!
          break;
        }
        rockMask = smoothstep(0.98, 1.32, rockDistSq);
      }

      vec3 field = sampleVdbField(lp, topViewBoost);
      float fireD = field.x * intensityVis * rockMask;
      float temp = field.y;
      float smokeD = field.z * intensityVis * rockMask;

      if (fireD > 0.003 || smokeD > 0.003) {
        float h = clamp(lp.y + 0.5, 0.0, 1.0);

        float sigmaT = fireD * 6.8 + smokeD * 2.4;
        float stepTrans = exp(-sigmaT * stepSize);

        vec3 fireEmit = blackbodyFire(temp) * fireD * 7.4;
        float fireUnderLight = exp(-max(0.0, h - 0.25) * 3.4);
        vec3 smokeCol = mix(vec3(0.16, 0.17, 0.21), vec3(0.72, 0.34, 0.12), fireUnderLight);
        vec3 smokeEmit = smokeCol * smokeD * 2.2;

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

    gl_FragColor = vec4(accumLight / max(0.03, finalAlpha), finalAlpha);
  }
`,Ft=new v;class oi{mesh;uniforms;flowPhase=0;jitterTime=0;smoothedSpeedMul=1;baseSpeed;constructor(e){const t=new ci(1,1,1),i=e.noiseScale??[1.15,2.2,1.15,.45];this.baseSpeed=i[3]*1.18,e.fireTex.magFilter=ve,e.fireTex.minFilter=ve,e.fireTex.wrapS=Ke,e.fireTex.wrapT=Ke;const s=[],o=[];for(let a=0;a<Vt;a++){const r=ms[a];r?(s.push(new v(r.x,r.y,r.z)),o.push(new v(r.rx*1.06,r.ry*1.08,r.rz*1.06))):(s.push(new v(99,-99,99)),o.push(new v(.01,.01,.01)))}this.uniforms={fireTex:{value:e.fireTex},uFlowPhase:{value:0},uJitterTime:{value:0},seed:{value:e.seed??Math.random()*19.19},modelMatrixU:{value:new Ce},invModelMatrix:{value:new Ce},scale:{value:new v(1,1,1)},noiseScale:{value:new js(...i)},magnitude:{value:e.magnitude??1.25},lacunarity:{value:2.08},gain:{value:.48},uIntensity:{value:.85},uKerosene:{value:0},uBlowStrength:{value:0},uWind:{value:new D(.2,-.1)},uBlowDir:{value:new D(0,-1)},uRockCenters:{value:s},uRockRadii:{value:o},uEnableRockOcclusion:{value:e.enableRockOcclusion===!1?0:1}};const n=new K({defines:{ITERATIONS:String(e.iterations??32),OCTAVES:String(e.octaves??3)},uniforms:this.uniforms,vertexShader:ya,fragmentShader:wa,transparent:!0,depthWrite:!1,depthTest:!0,side:hi,blending:Le});this.mesh=new A(t,n),this.mesh.renderOrder=12}getFlowPhase(){return this.flowPhase}update(e,t){const i=Math.max(0,Math.min(e,.05)),s=Math.max(0,Math.min(1.2,this.uniforms.uKerosene.value)),o=Math.max(0,Math.min(1,this.uniforms.uBlowStrength.value)),n=1+s*.42+o*.58,a=1-Math.exp(-i*4.5);if(this.smoothedSpeedMul+=(n-this.smoothedSpeedMul)*a,this.flowPhase+=i*this.baseSpeed*this.smoothedSpeedMul,this.jitterTime=(this.jitterTime+i)%60,this.uniforms.uFlowPhase.value=this.flowPhase,this.uniforms.uJitterTime.value=this.jitterTime,this.uniforms.uIntensity.value<=.008){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.mesh.updateMatrixWorld(),this.uniforms.modelMatrixU.value.copy(this.mesh.matrixWorld),this.uniforms.invModelMatrix.value.copy(this.mesh.matrixWorld).invert(),this.uniforms.scale.value.copy(this.mesh.scale),t){Ft.copy(t.position).applyMatrix4(this.uniforms.invModelMatrix.value);const h=Math.abs(Ft.x)<.53&&Math.abs(Ft.y)<.53&&Math.abs(Ft.z)<.53?pi:hi;this.mesh.material.side!==h&&(this.mesh.material.side=h)}}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const xa=`
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ma=`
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
`;class Sa{group=new $;campfireScanLoaded=!1;fires=[];fireSpecs=[];sideFires=[];sideFireHeat=[0,0];sideFirePos=[new v(-.48,.35,.05),new v(.48,.35,.05)];cameraRef;coalMesh;coalMaterial;scanGroup=new $;scanUniforms={uEmberHeat:{value:.8},uBlowBoost:{value:0},uWetness:{value:0},uTime:{value:0},uFireCenter:{value:new v(0,.08,0)}};constructor(e,t,i){this.cameraRef=e;const s=t.getRaymarchFireTexture(),o=i.fireIterations,n=new oi({fireTex:s,iterations:o,octaves:i.tier==="mobile"?2:3,noiseScale:[1.1,2,1.1,.58],magnitude:1.22,seed:2.31,enableRockOcclusion:!0});if(this.group.add(n.mesh),this.fires.push(n),this.fireSpecs.push({basePos:new v(0,.52,0),baseScale:new v(.74,1.12,.74),intensityMul:1}),i.secondaryFireVolumes>=1){const h=new oi({fireTex:s,iterations:Math.max(18,o-12),octaves:2,noiseScale:[1.35,2.2,1.35,.72],magnitude:1.18,seed:9.47,enableRockOcclusion:!0});this.group.add(h.mesh),this.fires.push(h),this.fireSpecs.push({basePos:new v(-.1,.34,.05),baseScale:new v(.4,.72,.4),intensityMul:.78})}for(let h=0;h<2;h++){const l=new oi({fireTex:s,iterations:Math.max(16,o-16),octaves:2,noiseScale:[1.3,2.3,1.3,.68],magnitude:1.24,seed:17.5+h*8.3,enableRockOcclusion:!1});l.uniforms.uIntensity.value=0,l.mesh.visible=!1,this.group.add(l.mesh),this.sideFires.push(l)}this.group.add(this.scanGroup),this.loadCampfireScan();const a=new hs(.48,36);a.rotateX(-Math.PI/2);const r=a.attributes.position;for(let h=0;h<r.count;h++){const l=r.getX(h),c=r.getZ(h),u=Math.hypot(l,c),m=Math.max(0,1-u/.48),f=Math.sin(l*20)*Math.cos(c*18)*.01;r.setY(h,m*m*.068+f*m)}a.computeVertexNormals(),this.coalMaterial=new K({vertexShader:xa,fragmentShader:Ma,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uEmberHeat:{value:.8},uBlowBoost:{value:0},uAshLevel:{value:.22},uWetness:{value:0},uFireCenter:{value:new D(0,0)}}}),this.coalMesh=new A(a,this.coalMaterial),this.coalMesh.position.y=.032,this.coalMesh.receiveShadow=!0,this.group.add(this.coalMesh)}loadCampfireScan(){new Gt().load(ie("models/campfire_scan.glb"),t=>{const i=t.scene,s=new ui().setFromObject(i),o=new v,n=new v;s.getSize(o),s.getCenter(n);const r=1.08/Math.max(o.x,o.z,.001);i.scale.setScalar(r),i.position.set(-n.x*r,-s.min.y*r-.015,-n.z*r),i.traverse(h=>{if(h.isMesh){const l=h;l.castShadow=!0,l.receiveShadow=!0;const c=Array.isArray(l.material)?l.material:[l.material];for(const u of c)u instanceof E&&(u.roughness=.94,u.metalness=.02,this.injectAshEmberGlow(u))}}),this.scanGroup.add(i),this.campfireScanLoaded=!0},void 0,()=>{})}injectAshEmberGlow(e){const t=this.scanUniforms;e.onBeforeCompile=i=>{i.uniforms.uEmberHeat=t.uEmberHeat,i.uniforms.uBlowBoost=t.uBlowBoost,i.uniforms.uWetness=t.uWetness,i.uniforms.uTime=t.uTime,i.uniforms.uFireCenter=t.uFireCenter,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
          totalEmissiveRadiance += mix(vec3(0.9, 0.14, 0.01), vec3(1.8, 0.55, 0.06), clamp(e, 0.0, 1.0)) * e * 0.65;`)}}update(e,t,i,s,o){const n=i.phase==="extinguished"?Math.max(.55,i.steamLevel):i.steamLevel*.5;this.coalMesh.scale.y=.85+i.ashLevel*.7,this.coalMaterial.uniforms.uTime.value=t,this.coalMaterial.uniforms.uEmberHeat.value=i.emberHeat,this.coalMaterial.uniforms.uBlowBoost.value=i.blowBoost,this.coalMaterial.uniforms.uAshLevel.value=i.ashLevel,this.coalMaterial.uniforms.uWetness.value=n,this.coalMaterial.uniforms.uFireCenter.value.set(i.fireCenterX,i.fireCenterZ),this.scanUniforms.uTime.value=t,this.scanUniforms.uEmberHeat.value=i.emberHeat,this.scanUniforms.uBlowBoost.value=i.blowBoost,this.scanUniforms.uWetness.value=n,this.scanUniforms.uFireCenter.value.set(i.fireCenterX,.08,i.fireCenterZ);const a=Math.max(0,Math.max(i.fireSpreadX,i.fireSpreadZ)-.32)*.75,r=i.freshFuelSurge*.38,h=.74+Math.min(.85,i.intensity*.38)+a+r*.6+i.keroseneFuel*.34+i.paperFlare*.18+i.blowBoost*.16,l=.66+Math.min(1.05,i.intensity*.48)+r+Math.max(0,i.pilePeakY-.28)*.65+i.keroseneFuel*.58+i.paperFlare*.28+i.blowBoost*.24;for(let u=0;u<this.fires.length;u++){const m=this.fires[u],f=this.fireSpecs[u];m.uniforms.uIntensity.value=i.intensity*f.intensityMul,m.uniforms.uKerosene.value=i.keroseneFuel+i.paperFlare*.45+i.freshFuelSurge*.42,m.uniforms.uBlowStrength.value=i.blowBoost,m.uniforms.uWind.value.set(s.dirX*s.strength,s.dirZ*s.strength),m.uniforms.uBlowDir.value.copy(o);const p=f.baseScale.x*h,g=f.baseScale.y*l,x=f.baseScale.z*h;m.mesh.scale.set(p,g,x),m.mesh.position.set(i.fireCenterX+f.basePos.x*(.75+h*.2),g*.5+Math.max(.04,(i.pilePeakY-.26)*.35),i.fireCenterZ+f.basePos.z*(.75+h*.2)),m.update(e,this.cameraRef)}const c=1-Math.exp(-e*2.2);for(let u=0;u<this.sideFires.length;u++){const m=this.sideFires[u],f=i.sideHotspots[u],p=f&&i.phase==="burning"?f.heat:0;this.sideFireHeat[u]+=(p-this.sideFireHeat[u])*c,f&&this.sideFirePos[u].lerp(new v(f.x,f.y,f.z),c);const g=this.sideFireHeat[u];m.uniforms.uIntensity.value=g,m.uniforms.uKerosene.value=i.keroseneFuel*.6+i.freshFuelSurge*.45,m.uniforms.uBlowStrength.value=i.blowBoost*.7,m.uniforms.uWind.value.set(s.dirX*s.strength,s.dirZ*s.strength),m.uniforms.uBlowDir.value.copy(o);const x=.38+g*.32,M=.52+g*.58;m.mesh.scale.set(x,M,x),m.mesh.position.set(this.sideFirePos[u].x,this.sideFirePos[u].y+M*.42,this.sideFirePos[u].z),m.update(e,this.cameraRef)}}dispose(){for(const e of this.fires)e.dispose();for(const e of this.sideFires)e.dispose();this.coalMesh.geometry.dispose(),this.coalMaterial.dispose(),this.scanGroup.traverse(e=>{if(e.isMesh){const t=e;t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i)s.dispose()}})}}const ct=new se,ji={sticks:ie("models/log_sticks.glb"),birch:ie("models/log_birch.glb"),oak:ie("models/log_oak.glb"),pine:ie("models/log_pine.glb"),driftwood:ie("models/log_driftwood.glb")};class Ta{constructor(e){this.textures=e,this.preloadWoodGLBs()}group=new $;loadedGlbSpecies=new Set;entries=new Map;glbTemplates=new Map;hoveredId=null;grabbedId=null;loader=new Gt;preloadWoodGLBs(){const e=Object.keys(ji);for(const t of e)this.loader.load(ji[t],i=>{const s=this.normalizeGlbTemplate(i.scene,t);this.glbTemplates.set(t,s),this.loadedGlbSpecies.add(t);for(const o of this.entries.values())o.speciesId===t&&!o.usesGlb&&this.upgradeEntryToGlb(o,s)},void 0,i=>{console.warn(`Wood GLB fallback for ${t}:`,i)})}normalizeGlbTemplate(e,t){const i=J[t],s=new $,o=new ui().setFromObject(e),n=new v,a=new v;o.getSize(n),o.getCenter(a),e.position.sub(a);const r=new $;r.add(e),n.x>=n.y&&n.x>=n.z?r.rotation.z=Math.PI/2:n.z>=n.y&&n.z>=n.x&&(r.rotation.x=Math.PI/2),r.updateMatrixWorld(!0);const h=new ui().setFromObject(r),l=new v;h.getSize(l);const c=Math.max(.001,l.y),u=Math.max(.001,l.x,l.z),f=i.length/c,p=i.isCluster?i.radius*3.4:i.radius*2.55,g=Math.min(f,p/u);return r.scale.set(g,f,g),s.add(r),s}upgradeEntryToGlb(e,t){for(;e.group.children.length>0;){const i=e.group.children[0];e.group.remove(i),i.traverse(s=>{s.isMesh&&s.geometry.dispose()})}for(const i of e.materials)i.dispose();e.materials.length=0,this.populateGroupFromGlb(e.group,t,e.id,e.speciesId,e.uniforms,e.materials),e.usesGlb=!0}populateGroupFromGlb(e,t,i,s,o,n){const a=J[s],r=a.isCluster?2:1;for(let h=0;h<r;h++){const l=t.clone(!0);r>1&&(l.position.set((h-.5)*.04,0,(h-.5)*.03),l.rotation.set((h-.5)*.22,h*1.1,(h-.5)*.18)),l.traverse(c=>{if(c.userData.woodId=i,c.isMesh){const u=c;u.castShadow=!0,u.receiveShadow=!0;const f=(Array.isArray(u.material)?u.material:[u.material]).map(p=>{const g=p instanceof E?p.clone():new E({color:new S(a.barkColor),roughness:.9});return g.roughness=Math.max(.84,g.roughness),g.metalness=.02,this.injectCharringShader(g,o),n.push(g),g});u.material=Array.isArray(u.material)?f:f[0]}}),e.add(l)}}setHovered(e){this.hoveredId=e}setGrabbed(e){this.grabbedId=e}getInteractableMeshes(){const e=[];for(const t of this.entries.values())t.animating!=="throw"&&e.push(t.group);return e}getWoodIdFromObject(e){let t=e;for(;t;){if(t.userData&&typeof t.userData.woodId=="string")return t.userData.woodId;t=t.parent}return null}getEntryPosition(e,t=new v){const i=this.entries.get(e);return i?t.copy(i.group.position):null}triggerThrowVisual(e,t){const i=this.entries.get(e);i&&(i.animating="throw",i.animTime=0,i.animDuration=1.45,i.throwVel.copy(t),i.throwVel.length()<2.2&&i.throwVel.set(i.group.position.x*2.5,2.1,i.group.position.z<0?-3.4:2.6),i.throwSpin.set((Math.random()-.5)*8,(Math.random()-.5)*6,(Math.random()-.5)*8))}syncAndUpdate(e,t,i,s,o){const n=new Set;for(const a of e){if(a.isDiscarded)continue;n.add(a.id);let r=this.entries.get(a.id);if(r||(r=this.createWoodVisual(a,o),this.entries.set(a.id,r),this.group.add(r.group)),r.animating==="none")if(ct.set(a.quaternion.x,a.quaternion.y,a.quaternion.z,a.quaternion.w),a.isSleeping&&!a.isGrabbed){const l=a.position.x-r.group.position.x,c=a.position.y-r.group.position.y,u=a.position.z-r.group.position.z;if(l*l+c*c+u*u<1e-6&&r.group.quaternion.angleTo(ct)<.001)r.group.position.set(a.position.x,a.position.y,a.position.z),r.group.quaternion.copy(ct);else{const m=Math.min(1,s*28);r.group.position.x+=l*m,r.group.position.y+=c*m,r.group.position.z+=u*m,r.group.quaternion.slerp(ct,m)}}else{const l=a.isGrabbed?22:26,c=Math.min(1,s*l);r.group.position.x+=(a.position.x-r.group.position.x)*c,r.group.position.y+=(a.position.y-r.group.position.y)*c,r.group.position.z+=(a.position.z-r.group.position.z)*c,r.group.quaternion.slerp(ct,c)}const h=1-Math.max(0,a.burnProgress-.3)*.5;r.group.scale.set(h,1-a.burnProgress*.18,h),r.uniforms.uBurnProgress.value=a.burnProgress,r.uniforms.uGlow.value=a.glowIntensity*(1+t.blowBoost*.6+t.freshFuelSurge*.35),r.uniforms.uWetness.value=a.wetness,r.uniforms.uTime.value=i,r.uniforms.uHighlight.value=this.grabbedId===a.id?1:this.hoveredId===a.id?.55:0,r.uniforms.uFireCenter.value.set(t.fireCenterX,.16,t.fireCenterZ),r.uniforms.uFireReach.value=Math.max(.48,.42+Math.max(t.fireSpreadX,t.fireSpreadZ)*.72);for(const l of r.materials)l.roughness=L.lerp(J[a.speciesId].barkRoughness,.24,a.wetness*.85)}for(const[a,r]of this.entries)r.animating==="throw"?(r.animTime+=s,r.throwVel.y-=9.2*s,r.group.position.addScaledVector(r.throwVel,s),r.group.rotation.x+=r.throwSpin.x*s,r.group.rotation.y+=r.throwSpin.y*s,r.group.rotation.z+=r.throwSpin.z*s,r.uniforms.uGlow.value*=Math.max(0,1-s*2.5),(r.animTime>=r.animDuration||r.group.position.y<-1.5)&&this.removeEntry(a)):n.has(a)||this.removeEntry(a)}createWoodVisual(e,t){const i=J[e.speciesId],s={uBurnProgress:{value:e.burnProgress},uGlow:{value:e.glowIntensity},uWetness:{value:e.wetness},uTime:{value:0},uSeed:{value:e.seed},uHighlight:{value:0},uFireCenter:{value:new v(0,.16,0)},uFireReach:{value:.55}},o=new $;o.userData.woodId=e.id;const n=[],a=this.glbTemplates.get(e.speciesId);let r=!1;if(a)this.populateGroupFromGlb(o,a,e.id,e.speciesId,s,n),r=!0;else{const l=this.textures.getWoodPBR(e.speciesId),c=this.textures.getWoodEndGrainPBR(),u=new E({map:l.map,normalMap:l.normalMap,roughnessMap:l.roughnessMap,color:new S(i.barkColor).lerp(new S("#ffffff"),.48),roughness:i.barkRoughness,metalness:.02});this.injectCharringShader(u,s);const m=new E({map:c.map,normalMap:c.normalMap,normalScale:new D(1.5,1.5),color:new S(i.innerColor).lerp(new S("#ffffff"),.35),roughness:.94,metalness:.01});if(this.injectCharringShader(m,s),n.push(u,m),i.isCluster)for(let f=0;f<3;f++){const p=i.length*(.82+e.seed*(f+3)%1*.34),g=i.radius*(.78+e.seed*(f+7)%1*.42),x=this.createOrganicLogGeometry(g,p,e.seed+f*17,8,6),M=new A(x,[u,m,m]);M.position.set((f-1)*.032,f%2*.018,(f-1)*.024),M.rotation.set((f-1)*.18,f*.65,(f-1)*.22),M.castShadow=!0,M.receiveShadow=!0,M.userData.woodId=e.id,o.add(M)}else{const f=this.createOrganicLogGeometry(i.radius,i.length,e.seed,12,8),p=new A(f,[u,m,m]);p.castShadow=!0,p.receiveShadow=!0,p.userData.woodId=e.id,o.add(p)}}const h=new v(e.position.x,e.position.y,e.position.z);return o.position.copy(h),o.quaternion.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w),{id:e.id,speciesId:e.speciesId,group:o,usesGlb:r,uniforms:s,materials:n,animating:"none",animTime:0,animDuration:.48,startPos:t?t.clone():h.clone(),endPos:h,throwVel:new v,throwSpin:new v}}createOrganicLogGeometry(e,t,i,s,o){const n=new be(e*.88,e*1.06,t,s,o,!1),a=n.attributes.position;for(let r=0;r<a.count;r++){let h=a.getX(r);const l=a.getY(r);let c=a.getZ(r);const u=Math.atan2(c,h),m=l/(t*.5),f=Math.sin(m*2.1+i)*e*.35,p=Math.cos(m*1.7+i*1.3)*e*.28,g=1+Math.sin(u*3+m*4.5+i)*.08+Math.cos(u*5-m*6+i*2.1)*.05;h=h*g+f,c=c*g+p,a.setXYZ(r,h,l,c)}return n.computeVertexNormals(),n}injectCharringShader(e,t){e.customProgramCacheKey=()=>"bonfire-charring-wood-v1",e.onBeforeCompile=i=>{i.uniforms.uBurnProgress=t.uBurnProgress,i.uniforms.uGlow=t.uGlow,i.uniforms.uWetness=t.uWetness,i.uniforms.uTime=t.uTime,i.uniforms.uSeed=t.uSeed,i.uniforms.uHighlight=t.uHighlight,i.uniforms.uFireCenter=t.uFireCenter,i.uniforms.uFireReach=t.uFireReach,i.vertexShader=i.vertexShader.replace("#include <common>",`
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
          `)}}removeEntry(e){const t=this.entries.get(e);if(t){this.group.remove(t.group),t.usesGlb||t.group.traverse(i=>{i.isMesh&&i.geometry.dispose()});for(const i of t.materials)i.dispose();this.entries.delete(e)}}dispose(){for(const e of[...this.entries.keys()])this.removeEntry(e)}}const Ne="WORLD",ut="SPHERE",Pa="BOX",Ca="BEZIER";function Ge(d){return{blending:d,discardBackgroundColor:!1,backgroundColorTolerance:1,backgroundColor:{r:1,g:1,b:1},transparent:!0,depthTest:!0,depthWrite:!1}}function dt(d,e,t){return{isActive:!0,useRandomOffset:!0,strength:d,frequency:e,octaves:2,positionAmount:t,rotationAmount:0,sizeAmount:0}}function zt(d,e,t){return{isActive:!0,linear:{x:d,y:e,z:t},orbital:{x:0,y:0,z:0}}}const ka=`
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (240.0 / max(0.35, -mvPos.z));
    gl_Position = projectionMatrix * mvPos;
  }
`,_a=`
  precision highp float;
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    gl_FragColor = vec4(tex.rgb * uColor, tex.a * vAlpha);
  }
`;class Da{group=new $;embers;smoke;steam;ash;waterSplash;fireflies;sparkPool;ashPool;steamPool;burstSparkTimer=0;burstAshTimer=0;splashTimer=0;particleMul;sparkSpawnAccum=0;ashSpawnAccum=0;steamSpawnAccum=0;constructor(e,t){this.particleMul=t.particleMultiplier;const i=e.getParticleTexture("ember"),s=e.getParticleTexture("smoke"),o=e.getParticleTexture("ash"),n=e.getParticleTexture("droplet");this.embers=Ue({duration:5,looping:!0,maxParticles:Math.round(110*this.particleMul),startLifetime:{min:1.2,max:2.8},startSpeed:{min:.14,max:.34},startSize:{min:.18,max:.34},startOpacity:{min:.9,max:1},startColor:{min:{r:1,g:.45,b:.06},max:{r:1,g:.92,b:.4}},gravity:-.65,simulationSpace:Ne,emission:{rateOverTime:24*this.particleMul},shape:{shape:ut,sphere:{radius:.16}},map:i,renderer:Ge(ke),velocityOverLifetime:zt(.18,.95,-.04),noise:dt(.55,1.4,.45)}),this.embers.instance.position.set(0,.26,0),this.group.add(this.embers.instance),this.smoke=Ue({duration:6,looping:!0,maxParticles:Math.round(60*this.particleMul),startLifetime:{min:2.6,max:4.8},startSpeed:{min:.08,max:.2},startSize:{min:2,max:3.6},startRotation:{min:0,max:360},startOpacity:{min:.09,max:.16},startColor:{min:{r:.24,g:.27,b:.32},max:{r:.44,g:.41,b:.39}},gravity:-.25,simulationSpace:Ne,emission:{rateOverTime:8*this.particleMul},shape:{shape:ut,sphere:{radius:.16}},map:s,renderer:Ge(Le),velocityOverLifetime:zt(.24,.72,-.06),opacityOverLifetime:{isActive:!0,lifetimeCurve:{type:Ca,scale:1,bezierPoints:[{x:0,y:0,percentage:0},{x:.22,y:.85,percentage:.22},{x:1,y:0,percentage:1}]}},noise:dt(.32,.7,.28)}),this.smoke.instance.position.set(0,.8,0),this.group.add(this.smoke.instance),this.steam=Ue({duration:5,looping:!0,maxParticles:Math.round(90*this.particleMul),startLifetime:{min:2.2,max:4.2},startSpeed:{min:.12,max:.34},startSize:{min:3.6,max:6.4},startRotation:{min:0,max:360},startOpacity:{min:.42,max:.68},startColor:{min:{r:.78,g:.84,b:.92},max:{r:.96,g:.98,b:1}},gravity:-.42,simulationSpace:Ne,emission:{rateOverTime:32*this.particleMul},shape:{shape:ut,sphere:{radius:.22}},map:s,renderer:Ge(Le),velocityOverLifetime:zt(.18,1.15,-.08),noise:dt(.42,.9,.35)}),this.steam.instance.position.set(0,.22,0),this.steam.pauseEmitter(),this.group.add(this.steam.instance),this.ash=Ue({duration:5,looping:!0,maxParticles:Math.round(60*this.particleMul),startLifetime:{min:1.8,max:3.6},startSpeed:{min:.08,max:.22},startSize:{min:.2,max:.38},startRotation:{min:0,max:360},startOpacity:{min:.55,max:.88},startColor:{min:{r:.45,g:.43,b:.42},max:{r:.82,g:.78,b:.74}},gravity:-.3,simulationSpace:Ne,emission:{rateOverTime:10*this.particleMul},shape:{shape:ut,sphere:{radius:.2}},map:o,renderer:Ge(Le),velocityOverLifetime:zt(.22,.65,-.06),noise:dt(.65,1.1,.5)}),this.ash.instance.position.set(0,.3,0),this.group.add(this.ash.instance),this.waterSplash=Ue({duration:2,looping:!0,maxParticles:Math.round(80*this.particleMul),startLifetime:{min:.45,max:.95},startSpeed:{min:1.4,max:3.1},startSize:{min:.18,max:.36},startOpacity:{min:.65,max:.95},startColor:{min:{r:.65,g:.78,b:.92},max:{r:.92,g:.97,b:1}},gravity:6.5,simulationSpace:Ne,emission:{rateOverTime:120*this.particleMul},shape:{shape:ut,sphere:{radius:.18}},map:n,renderer:Ge(Le)}),this.waterSplash.instance.position.set(0,.24,0),this.waterSplash.pauseEmitter(),this.group.add(this.waterSplash.instance),this.fireflies=Ue({duration:10,looping:!0,maxParticles:Math.round(28*this.particleMul),startLifetime:{min:4.5,max:9},startSpeed:{min:.05,max:.16},startSize:{min:.34,max:.64},startOpacity:{min:.55,max:.95},startColor:{min:{r:.78,g:.95,b:.35},max:{r:1,g:.88,b:.42}},gravity:0,simulationSpace:Ne,emission:{rateOverTime:2.5*this.particleMul},shape:{shape:Pa,box:{scale:{x:8.5,y:1.8,z:4.2}}},map:i,renderer:Ge(ke),noise:dt(.35,.45,.65)}),this.fireflies.instance.position.set(0,1.35,-3.4),this.group.add(this.fireflies.instance),this.sparkPool=this.createPool(Math.round(130*this.particleMul),i,new S("#ffaa38"),ke,14),this.ashPool=this.createPool(Math.round(110*this.particleMul),o,new S("#786e67"),Le,13),this.steamPool=this.createPool(Math.round(140*this.particleMul),s,new S("#c6d6e6"),Le,15)}createPool(e,t,i,s,o){const n=new Float32Array(e*3),a=new Float32Array(e*3),r=new Float32Array(e).fill(999),h=new Float32Array(e).fill(1),l=new Float32Array(e).fill(0),c=new Float32Array(e).fill(0),u=new Float32Array(e);for(let g=0;g<e;g++)u[g]=Math.random()*100;const m=new di;m.setAttribute("position",new Ot(n,3)),m.setAttribute("aSize",new Ot(l,1)),m.setAttribute("aAlpha",new Ot(c,1));const f=new K({vertexShader:ka,fragmentShader:_a,uniforms:{uMap:{value:t},uColor:{value:i}},transparent:!0,depthWrite:!1,depthTest:!0,blending:s}),p=new Zs(m,f);return p.frustumCulled=!1,p.renderOrder=o,this.group.add(p),{points:p,positions:n,velocities:a,ages:r,lifetimes:h,sizes:l,alphas:c,seeds:u,count:e,cursor:0}}spawnInPool(e,t,i,s,o,n,a,r,h){const l=e.cursor;e.cursor=(e.cursor+1)%e.count,e.positions[l*3]=t,e.positions[l*3+1]=i,e.positions[l*3+2]=s,e.velocities[l*3]=o,e.velocities[l*3+1]=n,e.velocities[l*3+2]=a,e.ages[l]=0,e.lifetimes[l]=h,e.sizes[l]=r,e.alphas[l]=1}stepPool(e,t,i,s,o){for(let n=0;n<e.count;n++){const a=e.ages[n],r=e.lifetimes[n];if(a>=r){e.alphas[n]=0;continue}const h=a+t;e.ages[n]=h;const l=h/r,c=e.seeds[n],u=n*3;e.velocities[u]+=(s.dirX*s.strength*o.windScale+Math.sin(i*3.1+c)*o.swirl)*t,e.velocities[u+1]+=o.buoyancy*t,e.velocities[u+2]+=(s.dirZ*s.strength*o.windScale+Math.cos(i*2.7+c*1.3)*o.swirl)*t;const m=Math.max(.85,1-t*.45);e.velocities[u]*=m,e.velocities[u+2]*=m,e.positions[u]+=e.velocities[u]*t,e.positions[u+1]+=e.velocities[u+1]*t,e.positions[u+2]+=e.velocities[u+2]*t,e.sizes[n]+=o.growRate*t;const f=Math.min(1,l/.14),p=Math.max(0,1-Math.pow(Math.max(0,(l-.35)/.65),1.4));e.alphas[n]=f*p*o.maxAlpha}e.points.geometry.attributes.position.needsUpdate=!0,e.points.geometry.attributes.aSize.needsUpdate=!0,e.points.geometry.attributes.aAlpha.needsUpdate=!0}triggerSparkBurst(e=.55){this.burstSparkTimer=Math.max(this.burstSparkTimer,e)}triggerAshBurst(e=1.8){this.burstAshTimer=Math.max(this.burstAshTimer,e)}triggerWaterSplash(){this.splashTimer=.48}getActiveAshParticleCount(){let e=0;for(let t=0;t<this.ashPool.count;t++)this.ashPool.ages[t]<this.ashPool.lifetimes[t]&&e++;return e}getActiveSparkParticleCount(){let e=0;for(let t=0;t<this.sparkPool.count;t++)this.sparkPool.ages[t]<this.sparkPool.lifetimes[t]&&e++;return e}update(e,t,i,s,o){this.burstSparkTimer=Math.max(0,this.burstSparkTimer-e),this.burstAshTimer=Math.max(0,this.burstAshTimer-e),this.splashTimer=Math.max(0,this.splashTimer-e);const n=i.fireCenterX,a=i.fireCenterZ;this.embers.instance.position.set(n,.24,a),this.smoke.instance.position.set(n,.75+i.intensity*.2,a),this.steam.instance.position.set(n,.2,a),this.ash.instance.position.set(n,.28,a),this.waterSplash.instance.position.set(n,.22,a);const r=i.phase!=="extinguished";if(r&&i.intensity>.08?(this.embers.resumeEmitter(),this.ash.resumeEmitter()):(this.embers.pauseEmitter(),this.ash.pauseEmitter()),i.smokeLevel>.08?this.smoke.resumeEmitter():this.smoke.pauseEmitter(),i.steamLevel>.03?this.steam.resumeEmitter():this.steam.pauseEmitter(),this.splashTimer>0?this.waterSplash.resumeEmitter():this.waterSplash.pauseEmitter(),r&&(i.intensity>.06||i.blowBoost>.1)){const h=(38*i.intensity*o+i.blowBoost*120+i.keroseneFuel*85+(this.burstSparkTimer>0?90:0))*this.particleMul;for(this.sparkSpawnAccum+=h*e;this.sparkSpawnAccum>=1;){this.sparkSpawnAccum-=1;const l=Math.random()*Math.PI*2,c=.04+Math.random()*.28;this.spawnInPool(this.sparkPool,n+Math.cos(l)*c,.12+Math.random()*.34,a+Math.sin(l)*c,(Math.random()-.5)*.45+s.dirX*s.strength*.45,.72+Math.random()*1.05+i.blowBoost*.95+i.keroseneFuel*.65,(Math.random()-.5)*.45-i.blowBoost*.45,.018+Math.random()*.034,.95+Math.random()*1.65)}}if(r&&(i.intensity>.06||i.emberHeat>.2)){const h=(16*Math.max(.35,i.intensity)+i.paperFlare*48+i.blowBoost*36+(this.burstAshTimer>0?45:0))*this.particleMul;for(this.ashSpawnAccum+=h*e;this.ashSpawnAccum>=1;){this.ashSpawnAccum-=1;const l=Math.random()*Math.PI*2,c=Math.random()*.3;this.spawnInPool(this.ashPool,n+Math.cos(l)*c,.22+Math.random()*.32,a+Math.sin(l)*c,(Math.random()-.5)*.32+s.dirX*s.strength*.48,.42+Math.random()*.55+i.paperFlare*.5,(Math.random()-.5)*.32,.024+Math.random()*.032,1.8+Math.random()*2.4)}}if(i.steamLevel>.025){const h=(26+i.steamLevel*52)*this.particleMul;for(this.steamSpawnAccum+=h*e;this.steamSpawnAccum>=1;){this.steamSpawnAccum-=1;const l=Math.random()*Math.PI*2,c=Math.random()*.36;this.spawnInPool(this.steamPool,n+Math.cos(l)*c,.12+Math.random()*.18,a+Math.sin(l)*c,(Math.random()-.5)*.38+s.dirX*s.strength*.45,.55+Math.random()*.52*i.steamLevel,(Math.random()-.5)*.32,.95+Math.random()*.72,2.6+Math.random()*2.4)}}this.stepPool(this.sparkPool,e,t,s,{buoyancy:.35,swirl:1.45,growRate:-.018,maxAlpha:.98,windScale:.85}),this.stepPool(this.ashPool,e,t,s,{buoyancy:.12,swirl:1.85,growRate:-.002,maxAlpha:.54,windScale:1.15}),this.stepPool(this.steamPool,e,t,s,{buoyancy:.24,swirl:.95,growRate:.62,maxAlpha:.24,windScale:.72}),Qs({now:performance.now(),delta:e,elapsed:t})}dispose(){this.embers.dispose(),this.smoke.dispose(),this.steam.dispose(),this.ash.dispose(),this.waterSplash.dispose(),this.fireflies.dispose();for(const e of[this.sparkPool,this.ashPool,this.steamPool])e.points.geometry.dispose(),e.points.material.dispose()}}const Se=new v,ai=new v,ze=new v;new v;new v;new v;new Ce;const Zi=new se,Lt=new se;function Ra(d,e,t,i,s){const o=(i+s)*.992,n=Math.max(.05,Math.abs(i-s)+.03);Se.subVectors(e,d);const a=Se.length(),r=a>o||a<n,h=L.clamp(a,n,o);a>1e-6?Se.multiplyScalar(1/a):Se.set(0,-1,0),ai.subVectors(t,d);const l=ai.dot(Se);ze.copy(ai).addScaledVector(Se,-l),ze.lengthSq()<1e-6&&(ze.set(0,-1,0).addScaledVector(Se,-Se.y),ze.lengthSq()<1e-6&&ze.set(1,0,0)),ze.normalize();const c=L.clamp((i*i+h*h-s*s)/Math.max(1e-6,2*i*h),-1,1),u=Math.sqrt(Math.max(0,1-c*c)),m=new v().copy(d).addScaledVector(Se,i*c).addScaledVector(ze,i*u),f=new v().copy(d).addScaledVector(Se,h),p=new v().subVectors(m,d).normalize(),g=new v().subVectors(f,m).normalize();return{elbowPos:m,wristPos:f,upperDir:p,lowerDir:g,reachRatio:a/Math.max(1e-5,i+s),clamped:r}}function Aa(d,e,t,i,s){const o=Math.sin(t*1.35);if(s)return{spinePitch:.24+o*.012,chestPitch:.16+o*.015,spineYaw:-.05,chestYaw:-.06,shoulderProtract:.14,shoulderDip:-.06,headYaw:.02,headPitch:.22,leftBraceWeight:.4,reachEngagement:.65};if(!d)return{spinePitch:Math.max(.02,.11-i*.38)+o*.012,chestPitch:.08+o*.016,spineYaw:Math.sin(t*.27)*.03,chestYaw:Math.sin(t*.34+.8)*.035,shoulderProtract:.04,shoulderDip:0,headYaw:Math.sin(t*.22)*.06,headPitch:.2+Math.sin(t*.35)*.025,leftBraceWeight:0,reachEngagement:0};const n=Math.max(0,e.z-d.z),a=d.x-e.x,r=e.y-d.y,h=L.clamp((n-.28)/.95,0,1),l=L.clamp(.1+h*.42+Math.max(0,r-.35)*.16,.04,.56),c=L.clamp(.06+h*.28,.02,.36),u=L.clamp(-a*.45,-.45,.45),m=u*(.35+h*.45),f=u*(.45+h*.55),p=L.clamp(h*.26+Math.max(0,-a)*.14,0,.32),g=L.clamp(-r*.12,-.14,.08),x=L.clamp(-d.x*.85,-.68,.68),M=L.clamp(x-(m+f)*.45,-.48,.48),y=L.clamp(.18+Math.max(0,.55-d.y)*.35-(l+c)*.35,-.12,.45);return{spinePitch:l,chestPitch:c,spineYaw:m,chestYaw:f,shoulderProtract:p,shoulderDip:g,headYaw:M,headPitch:y,leftBraceWeight:L.clamp(h*.95,0,1),reachEngagement:h}}const Bt=new se,Xi=new v,Yi=new se,Ki=new v;function $i(d,e,t){Ki.copy(t).normalize(),d.parent?(d.parent.updateWorldMatrix(!0,!1),d.parent.getWorldQuaternion(Lt),Bt.copy(Lt).multiply(e)):(Lt.identity(),Bt.copy(e)),Xi.set(0,1,0).applyQuaternion(Bt).normalize(),Yi.setFromUnitVectors(Xi,Ki),Zi.copy(Yi).multiply(Bt),d.quaternion.copy(Lt).invert().multiply(Zi)}const Ea=new v,ni=new v,Qi=new v,Ji=new v,es=new v,Fa=new v,za=new v,La=new v(.215,.995,1.59);class Ba{group=new $;handWorldAnchor=new v(.21,.66,1.1);hdHandLoaded=!1;rightHandLoaded=!1;fullBodyLoaded=!1;camperRoot=new $;bones=new Map;restQuats=new Map;camperMeshes=[];upperArmLen=.34;forearmLen=.275;leftTarget=new v(-.205,.67,1.18);leftCurrent=new v(-.205,.67,1.18);rightTarget=new v(.205,.67,1.18);rightCurrent=new v(.205,.67,1.18);interactiveTarget=null;isGrabbingLog=!1;smoothPosture={spinePitch:.04,chestPitch:.03,spineYaw:0,chestYaw:0,shoulderProtract:.02,shoulderDip:0,headYaw:0,headPitch:.14,leftBraceWeight:0,reachEngagement:0};gestureType="none";gestureTimer=0;gestureDuration=.7;leftRadioGestureTimer=0;leftRadioGestureDuration=.72;leftRadioTarget=new v(-.46,.61,1.5);leftRadioOnTap=null;leftRadioTapFired=!1;sssUniforms={uFirePos:{value:new v(0,.45,0)},uFireIntensity:{value:1},uFireColor:{value:new S("#ff6e24")}};disposables=[];headVisible=!0;constructor(e){this.camperRoot.position.set(0,0,1.38),this.camperRoot.rotation.y=Math.PI,this.group.add(this.camperRoot),this.buildSittingCampLog(e),this.loadFullBodyCamper()}buildSittingCampLog(e){const t=e.getEnvPBR("moss_wood",[2.5,1.2]),i=e.getWoodEndGrainPBR(),s=new be(.175,.195,1.25,16,8);s.rotateZ(Math.PI/2);const o=s.attributes.position;for(let h=0;h<o.count;h++){const l=o.getX(h),c=o.getY(h),u=o.getZ(h),m=1+Math.sin(l*5.2+Math.atan2(u,c)*3)*.045;o.setXYZ(h,l,c*m,u*m)}s.computeVertexNormals();const n=new E({map:t.map,normalMap:t.normalMap,normalScale:new D(1.4,1.4),roughnessMap:t.roughnessMap,roughness:.94,metalness:.02,color:new S("#473f35")}),a=new E({map:i.map,normalMap:i.normalMap,roughness:.96,color:new S("#6a5844")}),r=new A(s,[n,a,a]);r.position.set(0,.18,1.6),r.rotation.y=.06,r.castShadow=!0,r.receiveShadow=!0,this.group.add(r),this.disposables.push(s,n,a)}getBone(e){return this.bones.get(e)??this.bones.get(e.replace("_","."))??this.bones.get(e.replace("_",""))}loadFullBodyCamper(){new Gt().load(ie("models/camper_body.glb"),t=>{const i=t.scene;this.camperRoot.add(i),i.traverse(n=>{if(n.isBone){const a=n;this.bones.set(a.name,a),this.restQuats.set(a.name,a.quaternion.clone())}if(n.isMesh){const a=n;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,this.camperMeshes.push(a);const r=a.name||"",h=r.includes("Guy_Hand")||r.includes("Object_0"),l=Array.isArray(a.material)?a.material:[a.material];for(const c of l)c instanceof E&&(c.side=bt,h?(c.roughness=.62,c.metalness=0,this.injectSubsurfaceScattering(c,.68,"#ff6822")):(c.roughness=Math.max(.84,c.roughness),c.metalness=0,c.normalMap&&c.normalScale.set(.72,.72),this.injectSubsurfaceScattering(c,.16,"#ff8d3c")))}});const s=this.getBone("Forearm_L"),o=this.getBone("Hand_L");s&&s.position.length()>.05&&(this.upperArmLen=s.position.length()),o&&o.position.length()>.05&&(this.forearmLen=o.position.length()),this.fullBodyLoaded=!0,this.hdHandLoaded=!0,this.rightHandLoaded=!0},void 0,t=>{console.warn("Could not load /models/camper_body.glb:",t)})}injectSubsurfaceScattering(e,t,i){const s=new S(i),o=`bonfire-sss-${t.toFixed(2)}-${i}`;e.customProgramCacheKey=()=>o,e.onBeforeCompile=n=>{n.uniforms.uFirePos=this.sssUniforms.uFirePos,n.uniforms.uFireIntensity=this.sssUniforms.uFireIntensity,n.uniforms.uSssTint={value:s},n.uniforms.uSssStrength={value:t},n.vertexShader=n.vertexShader.replace("#include <common>",`
          #include <common>
          varying vec3 vSssWorldPos;
          varying vec3 vSssWorldNormal;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vSssWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vSssWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
          `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`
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

          float ndotl = dot(Nsss, Lsss);
          float wrap = clamp((ndotl + 0.45) / 1.45, 0.0, 1.0);
          float terminatorBand = wrap * (1.0 - max(0.0, ndotl)) * 1.4;

          vec3 Hsss = normalize(Lsss + Nsss * 0.35);
          float backScatter = pow(clamp(dot(Vsss, -Hsss), 0.0, 1.0), 2.8);
          float fresnelRim = pow(1.0 - max(0.0, dot(Nsss, Vsss)), 2.6) * wrap;

          float sssAmt = (terminatorBand * 0.55 + backScatter * 0.65 + fresnelRim * 0.45) * atten * uFireIntensity * uSssStrength;
          totalEmissiveRadiance += uSssTint * sssAmt * 0.56;
          `)}}triggerGesture(e){this.gestureType=e,this.gestureTimer=0,this.gestureDuration=e==="pour"?1.1:e==="match"?.85:.65}triggerLeftRadioGesture(e,t){this.leftRadioTarget.copy(e),this.leftRadioGestureTimer=.001,this.leftRadioGestureDuration=.72,this.leftRadioOnTap=t??null,this.leftRadioTapFired=!1}setInteractiveTarget(e,t){if(!e){this.interactiveTarget=null,this.isGrabbingLog=!1;return}this.interactiveTarget||(this.interactiveTarget=new v),this.interactiveTarget.copy(e),this.interactiveTarget.y=Math.max(.22,Math.min(.88,this.interactiveTarget.y+.06)),this.isGrabbingLog=t}applyBoneDeltaEuler(e,t,i,s){const o=this.getBone(e);if(!o)return;const n=this.restQuats.get(o.name);if(!n)return;const a=new se().setFromEuler(new Ht(t,i,s,"YXZ"));o.quaternion.copy(n).multiply(a)}update(e,t,i,s,o,n,a,r=!1){this.sssUniforms.uFirePos.value.set(i.fireCenterX,.44,i.fireCenterZ),this.sssUniforms.uFireIntensity.value=i.phase==="extinguished"?0:Math.min(1.65,i.intensity),this.gestureType!=="none"&&(this.gestureTimer+=e,this.gestureTimer>=this.gestureDuration&&(this.gestureType="none"));let h=0;if(this.leftRadioGestureTimer>0){this.leftRadioGestureTimer+=e;const y=Math.min(1,this.leftRadioGestureTimer/this.leftRadioGestureDuration);h=Math.sin(y*Math.PI),!this.leftRadioTapFired&&y>=.45&&(this.leftRadioTapFired=!0,this.leftRadioOnTap?.(),this.leftRadioOnTap=null),this.leftRadioGestureTimer>=this.leftRadioGestureDuration&&(this.leftRadioGestureTimer=0,h=0)}const l=Math.sin(t*1.35)*.006,c=i.phase==="burning"||i.phase==="smoldering",u=Math.min(.14,i.keroseneFuel*.14+Math.max(0,i.intensity-1.25)*.1);let m=null;if(n&&this.interactiveTarget)this.rightTarget.copy(this.interactiveTarget),m=this.rightTarget;else if(this.gestureType!=="none"){const y=Math.min(1,this.gestureTimer/this.gestureDuration),b=Math.sin(y*Math.PI);this.gestureType==="toss"?this.rightTarget.set(.205-b*.11+i.fireCenterX*.14*b,.66+b*.07,1.18-b*.22):this.gestureType==="pour"?this.rightTarget.set(.18,.7,.98):this.rightTarget.set(.19-b*.1,.65+b*.07,1.15-b*.2),m=this.rightTarget}else if(s==="blowpipe")this.rightTarget.set(.22,.64+l,1.08);else{const y=Math.sin(t*.42+1.65)*.5+.5,b=c?.06+y*.1-u:0;this.rightTarget.set(.205-b*.1+Math.sin(t*.62+1.4)*.014,.67+b*.06+l*1.5,1.19-b*.36)}const f=Aa(m,La,t,u,s==="blowpipe"),p=m?.82:.45,g=1-Math.exp(-e*(n?9:5));if(this.smoothPosture.spinePitch+=(f.spinePitch*p-this.smoothPosture.spinePitch)*g,this.smoothPosture.chestPitch+=(f.chestPitch*p-this.smoothPosture.chestPitch)*g,this.smoothPosture.spineYaw+=(f.spineYaw*p-this.smoothPosture.spineYaw)*g,this.smoothPosture.chestYaw+=(f.chestYaw*p-this.smoothPosture.chestYaw)*g,this.smoothPosture.shoulderProtract+=(f.shoulderProtract*.8-this.smoothPosture.shoulderProtract)*g,this.smoothPosture.shoulderDip+=(f.shoulderDip*.7-this.smoothPosture.shoulderDip)*g,this.smoothPosture.headYaw+=(f.headYaw-this.smoothPosture.headYaw)*g,this.smoothPosture.headPitch+=(f.headPitch*.65-this.smoothPosture.headPitch)*g,this.smoothPosture.leftBraceWeight+=(f.leftBraceWeight-this.smoothPosture.leftBraceWeight)*g,this.smoothPosture.reachEngagement+=(f.reachEngagement-this.smoothPosture.reachEngagement)*g,h>.01){const y=new v(-.21,.67+l,1.19);this.leftTarget.lerpVectors(y,this.leftRadioTarget,Math.min(1,h*1.28)),this.leftTarget.y+=Math.sin(h*Math.PI)*.04,this.smoothPosture.headYaw+=(.28*h-this.smoothPosture.headYaw)*Math.min(1,e*8)}else if(s==="blowpipe"){const y=o?Math.sin(t*22)*.003:0;this.leftTarget.set(-.18+y,.64+l*1.4,1.04)}else if(this.smoothPosture.leftBraceWeight>.25)this.leftTarget.set(-.23,.56+l,1.18);else{const y=Math.sin(t*.46)*.5+.5,b=c?.07+y*.1-u:0;this.leftTarget.set(-.205+b*.1+Math.sin(t*.68)*.014,.675+b*.06+l*1.7,1.19-b*.36)}const x=1-Math.exp(-e*(h>.01?14:5.2)),M=1-Math.exp(-e*(n?15:5.6));if(this.leftCurrent.lerp(this.leftTarget,x),this.rightCurrent.lerp(this.rightTarget,M),this.fullBodyLoaded){this.applyBoneDeltaEuler("Spine",this.smoothPosture.spinePitch,this.smoothPosture.spineYaw,0),this.applyBoneDeltaEuler("Chest",this.smoothPosture.chestPitch,this.smoothPosture.chestYaw,0),this.applyBoneDeltaEuler("Neck",this.smoothPosture.headPitch*.45,this.smoothPosture.headYaw*.45,0),this.applyBoneDeltaEuler("Head",this.smoothPosture.headPitch*.55,this.smoothPosture.headYaw*.55,0),this.applyBoneDeltaEuler("Shoulder_R",0,this.smoothPosture.shoulderDip*.4,-this.smoothPosture.shoulderProtract*.35),this.applyBoneDeltaEuler("Shoulder_L",0,0,this.smoothPosture.leftBraceWeight*.04),this.camperRoot.updateMatrixWorld(!0),this.solveAndApplyArmIK("L",this.leftCurrent,-1,t),this.solveAndApplyArmIK("R",this.rightCurrent,1,t);const y=this.getBone("Head");let b=!0;if(y&&a&&(y.getWorldPosition(es),b=a.distanceTo(es)>=.34),b!==this.headVisible){this.headVisible=b;for(const P of this.camperMeshes)P.visible=b}const T=this.getBone("Hand_R");T&&(T.updateMatrixWorld(!0),this.handWorldAnchor.set(0,.09,0).applyMatrix4(T.matrixWorld))}else this.handWorldAnchor.copy(this.rightCurrent)}solveAndApplyArmIK(e,t,i,s){const o=this.getBone(`UpperArm_${e}`),n=this.getBone(`Forearm_${e}`),a=this.getBone(`Hand_${e}`);if(!o||!n)return;const r=e==="L"?Ea:ni;o.getWorldPosition(r);const h=e==="L"?Fa:za;h.set(r.x+i*.26,r.y-.56,r.z+.14);const l=Ra(r,t,h,this.upperArmLen,this.forearmLen),c=this.restQuats.get(o.name),u=this.restQuats.get(n.name);if(c&&($i(o,c,l.upperDir),o.updateMatrixWorld(!0)),u&&($i(n,u,l.lowerDir),n.updateMatrixWorld(!0)),a){const m=this.restQuats.get(a.name);if(m){const f=Math.sin(s*.72+(e==="L"?0:1.7))*.055,p=e==="R"&&this.isGrabbingLog?-.28:.03,g=e==="R"&&this.isGrabbingLog?-.45:0,x=new se().setFromEuler(new Ht(f+p,g,0,"YXZ"));a.quaternion.copy(m).multiply(x)}}}getBodyMotionTelemetry(){const e=this.getBone("UpperArm_R"),t=this.getBone("Forearm_R"),i=this.getBone("Hand_R");return e&&e.getWorldPosition(ni),t&&t.getWorldPosition(Qi),i&&i.getWorldPosition(Ji),{fullBodyLoaded:this.fullBodyLoaded,boneCount:this.bones.size,boneNames:[...this.bones.keys()],upperArmLength:this.upperArmLen,forearmLength:this.forearmLen,spinePitch:this.smoothPosture.spinePitch,chestPitch:this.smoothPosture.chestPitch,headVisible:this.headVisible,rightWristWorld:Ji.clone(),rightShoulderWorld:ni.clone(),rightElbowWorld:Qi.clone()}}dispose(){this.camperRoot.traverse(e=>{if(e.isMesh){const t=e;t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i)s.dispose()}});for(const e of this.disposables)e.dispose()}}class Oa{group=new $;loaded=!1;radioModel=null;powerLedMat=null;dialGlowMat=null;tunerNeedle=null;topKnobs=null;indicatorLight;ledHaloSprite;hitMeshes=[];isOn=!0;targetDialNorm=.08;currentDialNorm=.08;needleBaseX=-.036;knobAngle=0;targetKnobAngle=.45;disposables=[];constructor(){this.group.position.set(-.5,.352,1.5),this.group.rotation.y=Math.PI+.52,this.group.scale.setScalar(1.04),this.indicatorLight=new gt("#48ff8a",.032,.26,2),this.indicatorLight.position.set(-.044,.252,.022),this.group.add(this.indicatorLight);const e=this.createLedHaloTexture(),t=new Xs({map:e,color:new S("#48ff8a"),transparent:!0,opacity:.55,blending:ke,depthWrite:!1});this.ledHaloSprite=new Ys(t),this.ledHaloSprite.position.set(-.044,.244,.015),this.ledHaloSprite.scale.set(.022,.022,1),this.group.add(this.ledHaloSprite),this.disposables.push(e,t),this.loadRadioGlb()}createLedHaloTexture(){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");if(t){const s=t.createRadialGradient(32,32,2,32,32,30);s.addColorStop(0,"rgba(220, 255, 232, 1.0)"),s.addColorStop(.28,"rgba(64, 255, 128, 0.85)"),s.addColorStop(.65,"rgba(32, 210, 96, 0.22)"),s.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=s,t.fillRect(0,0,64,64)}const i=new ls(e);return i.needsUpdate=!0,i}loadRadioGlb(){new Gt().load(ie("models/camp_radio.glb"),t=>{const i=t.scene;this.radioModel=i,this.group.add(i),i.traverse(s=>{const o=s.name||"";if(o.includes("Radio_TunerNeedle")?(this.tunerNeedle=s,this.needleBaseX=s.position.x):o.includes("Radio_TopKnobs")&&(this.topKnobs=s),s.isMesh){const n=s;n.castShadow=!0,n.receiveShadow=!0,this.hitMeshes.push(n);const a=Array.isArray(n.material)?n.material:[n.material];for(const r of a)r instanceof E&&(o.includes("Radio_PowerLED")||r.name.includes("RadioPowerLED")?(this.powerLedMat=r,r.emissive=new S("#2cff78"),r.emissiveIntensity=this.isOn?3.8:0,r.color=new S(this.isOn?"#6dff9e":"#1b2b22")):o.includes("Radio_DialGlow")||r.name.includes("RadioDialGlow")?(this.dialGlowMat=r,r.transparent=!0,r.opacity=this.isOn?.26:0,r.emissive=new S("#ffae42"),r.emissiveIntensity=this.isOn?1.65:0,r.depthWrite=!1):r.roughness=Math.max(.32,r.roughness))}}),this.loaded=!0,this.applyPowerVisuals()},void 0,t=>{console.warn("Could not load /models/camp_radio.glb:",t)})}getInteractableMeshes(){return this.hitMeshes}getPowerKnobWorldPos(e=new v){return this.group.updateMatrixWorld(!0),e.set(-.028,.265,0).applyMatrix4(this.group.matrixWorld)}setPower(e){this.isOn=e,this.targetKnobAngle=e?.45:-.35,this.applyPowerVisuals()}getPower(){return this.isOn}setDialNormalized(e){this.targetDialNorm=L.clamp(e,.04,.96)}applyPowerVisuals(){this.powerLedMat&&(this.powerLedMat.emissiveIntensity=this.isOn?2.6:0,this.powerLedMat.color.set(this.isOn?"#6dff9e":"#18241d")),this.dialGlowMat&&(this.dialGlowMat.opacity=this.isOn?.24:0,this.dialGlowMat.emissiveIntensity=this.isOn?1.45:0),this.ledHaloSprite.visible=this.isOn,this.indicatorLight.intensity=this.isOn?.032:0}update(e,t,i){if(this.currentDialNorm+=(this.targetDialNorm-this.currentDialNorm)*Math.min(1,e*8.5),this.tunerNeedle){const s=(this.currentDialNorm-.5)*.144-this.needleBaseX;this.tunerNeedle.position.x=this.needleBaseX+s}if(this.knobAngle+=(this.targetKnobAngle-this.knobAngle)*Math.min(1,e*10),this.topKnobs&&(this.topKnobs.rotation.y=this.knobAngle),this.isOn){const s=i?.92+Math.sin(t*7.5)*.06+Math.cos(t*13.2)*.04:.78+Math.sin(t*3)*.15;this.powerLedMat&&(this.powerLedMat.emissiveIntensity=2.5*s),this.indicatorLight.intensity=.03*s,this.ledHaloSprite.material.opacity=.52*s}}dispose(){this.radioModel&&this.radioModel.traverse(e=>{if(e.isMesh){const t=e;t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i)s.dispose()}});for(const e of this.disposables)e.dispose()}}class Ia{group=new $;blowDirXZ=new D(.18,-.98).normalize();papers=[];blowpipeGroup=new $;blowpipeVisibility=0;airRings=[];keroGroup=new $;keroStream;keroTimer=-1;bucketGroup=new $;waterArc;bucketTimer=-1;matchGroup=new $;matchLight;matchFlameMesh;matchState="hidden";matchTimer=0;matchStart=new v;matchEnd=new v;disposables=[];constructor(){this.buildBlowpipe();const{stream:e}=this.buildKeroseneProp();this.keroStream=e;const{arc:t}=this.buildWaterBucketProp();this.waterArc=t;const{light:i,flame:s}=this.buildMatchstickProp();this.matchLight=i,this.matchFlameMesh=s}buildBlowpipe(){const e=new E({color:new S("#7a623c"),roughness:.72,metalness:.08}),t=new E({color:new S("#18130e"),roughness:.95,side:pi}),i=new E({color:new S("#b89248"),roughness:.35,metalness:.75}),s=new E({color:new S("#2c241d"),roughness:.88,metalness:.25}),o=.88,n=new be(.017,.021,o,14,1,!0);n.rotateX(Math.PI/2);const a=new A(n,e);a.castShadow=!0;const r=new be(.013,.016,o+.002,12,1,!0);r.rotateX(Math.PI/2);const h=new A(r,t),l=new be(.0185,.0185,.075,14,1,!0);l.rotateX(Math.PI/2);const c=new A(l,s);c.position.z=-o*.5+.036;const u=new be(.023,.023,.055,14,1,!0);u.rotateX(Math.PI/2);const m=new A(u,i);m.position.z=o*.5-.025;const f=new xi(.02,.0035,8,16),p=new A(f,i);p.position.z=-.1;const g=new A(f,i);g.position.z=.16,this.blowpipeGroup.add(a,h,c,m,p,g);const x=new Ks(.01,.024,16);for(let M=0;M<4;M++){const y=new vt({color:new S("#ffd9a8"),transparent:!0,opacity:0,depthWrite:!1,side:bt,blending:ke}),b=new A(x,y);b.position.z=-o*.5-.04,this.blowpipeGroup.add(b),this.airRings.push(b),this.disposables.push(y)}this.blowpipeGroup.position.set(-.22,.54,.72),this.blowpipeGroup.rotation.set(-.48,-.24,0),this.blowpipeGroup.visible=!1,this.group.add(this.blowpipeGroup),this.disposables.push(e,t,i,s,n,r,l,u,f,x)}buildKeroseneProp(){const e=new E({color:new S("#7c2c1f"),roughness:.48,metalness:.58}),t=new E({color:new S("#b59f74"),roughness:.4,metalness:.75}),i=new ci(.14,.24,.09),s=new A(i,e);s.castShadow=!0;const o=new be(.008,.016,.075,10),n=new A(o,t);n.position.set(.03,.15,0),n.rotation.z=-.35;const a=new Mi(new v(.05,.17,0),new v(.24,.02,-.14),new v(.32,-.45,-.28)),r=new Si(a,14,.009,8,!1),h=new E({color:new S("#ffd480"),roughness:.12,metalness:.1,transparent:!0,opacity:.72}),l=new A(r,h);return this.keroGroup.add(s,n,l),this.keroGroup.visible=!1,this.group.add(this.keroGroup),this.disposables.push(e,t,i,o,r,h),{stream:l}}buildWaterBucketProp(){const e=new E({color:new S("#5a6772"),roughness:.45,metalness:.72,side:bt}),t=new E({color:new S("#34393e"),roughness:.6,metalness:.6}),i=new be(.16,.115,.27,16,1,!0),s=new A(i,e);s.castShadow=!0;const o=new hs(.115,16);o.rotateX(Math.PI/2);const n=new A(o,e);n.position.y=-.135;const a=new xi(.16,.008,6,18,Math.PI),r=new A(a,t);r.position.y=.12;const h=new Mi(new v(-.12,.12,0),new v(-.36,.06,-.12),new v(-.52,-.58,-.22)),l=new Si(h,16,.045,10,!1),c=new E({color:new S("#a4d4f4"),roughness:.15,metalness:.08,transparent:!0,opacity:.78}),u=new A(l,c);return this.bucketGroup.add(s,n,r,u),this.bucketGroup.visible=!1,this.group.add(this.bucketGroup),this.disposables.push(e,t,i,o,a,l,c),{arc:u}}buildMatchstickProp(){const e=new ci(.006,.006,.085),t=new E({color:new S("#d2b082"),roughness:.85}),i=new A(e,t),s=new ft(.008,8,8),o=new E({color:new S("#b8281c"),emissive:new S("#ff5511"),emissiveIntensity:1.2}),n=new A(s,o);n.position.z=-.045;const a=new It(.016,.052,8),r=new vt({color:new S("#ffd866"),transparent:!0,opacity:.95,blending:ke,depthWrite:!1}),h=new A(a,r);h.position.set(0,.025,-.045);const l=new gt("#ffaa38",0,2.2,2);return l.position.set(0,.03,-.045),this.matchGroup.add(i,n,h,l),this.matchGroup.visible=!1,this.group.add(this.matchGroup),this.disposables.push(e,t,s,o,a,r),{light:l,flame:h}}spawnWastePapers(e,t,i){for(let s=0;s<3;s++){const o=new rs(.048+Math.random()*.018,1),n=o.attributes.position;for(let c=0;c<n.count;c++){const u=.72+Math.random()*.56;n.setXYZ(c,n.getX(c)*u,n.getY(c)*u,n.getZ(c)*u)}o.computeVertexNormals();const a=new E({color:new S(s===1?"#d8cfc0":"#cbc4b6"),roughness:.92,emissive:new S("#000000"),emissiveIntensity:0}),r=new A(o,a);r.castShadow=!0,r.position.copy(e),this.group.add(r);const h=Math.random()*Math.PI*2,l=.04+Math.random()*.15;this.papers.push({mesh:r,age:-s*.1,startPos:e.clone(),endPos:new v(t.x+Math.cos(h)*l,.14+Math.random()*.06,t.y+Math.sin(h)*l),spin:new v((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),willBurn:i})}}triggerKerosenePour(){this.keroTimer=0,this.keroGroup.visible=!0}triggerWaterBucket(){this.bucketTimer=0,this.bucketGroup.visible=!0}triggerMatchStrike(e){this.matchState="struck",this.matchTimer=0,this.matchGroup.visible=!0,this.matchGroup.position.copy(e),this.matchLight.intensity=1.8}triggerMatchThrow(e,t){this.matchState="thrown",this.matchTimer=0,this.matchStart.copy(e),this.matchEnd.set(t.x,.12,t.y)}update(e,t,i,s,o,n){const a=i?1:0;if(this.blowpipeVisibility+=(a-this.blowpipeVisibility)*Math.min(1,e*7),this.blowpipeVisibility>.02){this.blowpipeGroup.visible=!0;const r=this.blowpipeVisibility,h=s?Math.sin(t*28)*.003:0,l=L.lerp(-.65,-.18+h,r),c=L.lerp(.18,.47+Math.sin(t*1.8)*.008,r),u=L.lerp(1.15,.64,r);this.blowpipeGroup.position.set(l,c,u),this.blowpipeGroup.lookAt(o.x,.14,o.y),this.blowpipeGroup.rotateY(Math.PI),this.blowDirXZ.set(o.x-l,o.y-u).normalize();for(let m=0;m<this.airRings.length;m++){const f=this.airRings[m],p=f.material;if(s){const g=(t*4.2+m*.25)%1;f.position.z=-.46-g*.36;const x=.6+g*2.1;f.scale.set(x,x,1),p.opacity=Math.sin(g*Math.PI)*.24}else p.opacity=0}}else this.blowpipeGroup.visible=!1;if(this.keroTimer>=0){this.keroTimer+=e;const r=1.15,h=Math.min(1,this.keroTimer/r),l=Math.sin(h*Math.PI);this.keroGroup.position.set(L.lerp(-.62,-.24,l),L.lerp(.32,.66,l),L.lerp(.85,.36,l)),this.keroGroup.rotation.set(.2*l,.4,-1.08*l);const c=h>.22&&h<.78;this.keroStream.visible=c,this.keroStream.scale.set(1,.9+Math.sin(t*32)*.12,1),this.keroTimer>=r&&(this.keroTimer=-1,this.keroGroup.visible=!1)}if(this.bucketTimer>=0){this.bucketTimer+=e;const r=1.25,h=Math.min(1,this.bucketTimer/r),l=Math.sin(h*Math.PI);this.bucketGroup.position.set(L.lerp(.85,.46,l),L.lerp(.35,.72,l),L.lerp(.72,.28,l)),this.bucketGroup.rotation.set(.18*l,-.3,1.32*l);const c=h>.24&&h<.76;this.waterArc.visible=c,this.waterArc.scale.set(1,.85+Math.sin(t*26)*.16,1),this.bucketTimer>=r&&(this.bucketTimer=-1,this.bucketGroup.visible=!1)}if(this.matchState==="struck"){this.matchTimer+=e,this.matchGroup.position.copy(n).add(new v(.03,.04,-.06)),this.matchGroup.rotation.set(-.2,.25,.1);const r=.85+Math.sin(t*35)*.25;this.matchFlameMesh.scale.set(r,r*1.15,r),this.matchLight.intensity=2*r}else if(this.matchState==="thrown"){this.matchTimer+=e;const r=Math.min(1,this.matchTimer/.65);this.matchGroup.position.lerpVectors(this.matchStart,this.matchEnd,r),this.matchGroup.position.y+=Math.sin(r*Math.PI)*.26,this.matchGroup.rotation.x+=e*7,this.matchGroup.rotation.z+=e*4,this.matchLight.intensity=2.2*(1-r*.5),this.matchTimer>=1.2&&(this.matchState="hidden",this.matchGroup.visible=!1,this.matchLight.intensity=0)}for(let r=this.papers.length-1;r>=0;r--){const h=this.papers[r];if(h.age+=e,!(h.age<0))if(h.age<.48){const l=h.age/.48;h.mesh.position.lerpVectors(h.startPos,h.endPos,l),h.mesh.position.y+=Math.sin(l*Math.PI)*.28,h.mesh.rotation.x+=h.spin.x*e,h.mesh.rotation.y+=h.spin.y*e,h.mesh.rotation.z+=h.spin.z*e}else if(h.willBurn){const l=(h.age-.48)/3.8,c=h.mesh.material;c.color.set("#d2cabd").lerp(new S("#181514"),Math.min(1,l*2.2)),c.emissive.set("#ff6a12"),c.emissiveIntensity=Math.sin(Math.min(1,l)*Math.PI)*2.4;const u=Math.max(.05,1-l*.92);h.mesh.scale.setScalar(u),h.mesh.position.y+=e*.025*l,l>=1&&(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh.material.dispose(),this.papers.splice(r,1))}else h.age>24&&(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh.material.dispose(),this.papers.splice(r,1))}}dispose(){for(const e of this.papers)e.mesh.geometry.dispose(),e.mesh.material.dispose();this.papers.length=0;for(const e of this.disposables)e.dispose()}}class Va{constructor(e,t,i,s,o,n){this.domElement=e,this.camera=t,this.sim=i,this.woodSystem=s,this.hand=o,this.onSparkKick=n,this.bindEvents()}raycaster=new cs;ndc=new D;dragPlane=new mi(new v(0,1,0),-.24);intersectPoint=new v;lastWorldPos=new v;pointerVel=new v;enabled=!1;grabbedWoodId=null;activePointerId=null;lastMoveTimestamp=0;setEnabled(e){this.enabled=e,e||(this.releaseActiveGrab(),this.woodSystem.setHovered(null),this.domElement.style.cursor="default")}isEnabled(){return this.enabled}isDraggingWood(){return this.enabled&&this.grabbedWoodId!==null}isPointerTracking(){return this.isDraggingWood()}bindEvents(){this.domElement.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}updateNdc(e){const t=this.domElement.getBoundingClientRect();this.ndc.x=(e.clientX-t.left)/Math.max(1,t.width)*2-1,this.ndc.y=-((e.clientY-t.top)/Math.max(1,t.height))*2+1}raycastWood(){this.raycaster.setFromCamera(this.ndc,this.camera);const e=this.raycaster.intersectObjects(this.woodSystem.getInteractableMeshes(),!0);return e.length===0?null:this.woodSystem.getWoodIdFromObject(e[0].object)}getDragPlanePoint(){return this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.intersectPoint)?(this.intersectPoint.x=L.clamp(this.intersectPoint.x,-1.5,1.5),this.intersectPoint.z=L.clamp(this.intersectPoint.z,-1.35,1.05),this.intersectPoint):null}onPointerDown=e=>{if(!this.enabled)return;this.updateNdc(e);const t=this.raycastWood();if(!t)return;const i=this.sim.grabWood(t);i&&(this.activePointerId=e.pointerId,this.grabbedWoodId=t,this.woodSystem.setGrabbed(t),this.domElement.style.cursor="grabbing",this.lastWorldPos.set(i.position.x,Math.max(.24,i.position.y+.12),i.position.z),this.pointerVel.set(0,0,0),this.lastMoveTimestamp=performance.now(),this.hand.setInteractiveTarget(this.lastWorldPos,!0),this.onSparkKick())};onPointerMove=e=>{if(this.enabled&&!(this.activePointerId!==null&&e.pointerId!==this.activePointerId&&this.grabbedWoodId)){if(this.updateNdc(e),this.grabbedWoodId){const t=this.getDragPlanePoint();if(!t)return;const i=performance.now(),s=Math.max(.008,(i-this.lastMoveTimestamp)/1e3);this.lastMoveTimestamp=i;const o=.28,n=(t.x-this.lastWorldPos.x)/s,a=(t.z-this.lastWorldPos.z)/s;this.pointerVel.set(L.lerp(this.pointerVel.x,n,.45),1.65,L.lerp(this.pointerVel.z,a,.45));const r=Math.hypot(n,a);this.sim.moveWoodPosition(this.grabbedWoodId,t.x,o,t.z,r),this.lastWorldPos.set(t.x,o,t.z),this.hand.setInteractiveTarget(this.lastWorldPos,!0),r>.65&&this.onSparkKick()}else if(e.pointerType==="mouse"){const t=this.raycastWood();this.woodSystem.setHovered(t),this.domElement.style.cursor=t?"grab":"default"}}};onPointerUp=e=>{this.activePointerId!==null&&e.pointerId!==this.activePointerId||(this.releaseActiveGrab(),this.activePointerId=null)};releaseActiveGrab(){if(!this.grabbedWoodId)return;const e=this.grabbedWoodId;this.grabbedWoodId=null,this.woodSystem.setGrabbed(null),this.hand.setInteractiveTarget(null,!1),this.domElement.style.cursor="default";const t=this.pointerVel.clone();this.sim.releaseWood(e,{x:t.x,y:t.y,z:t.z}).thrown&&(t.multiplyScalar(1.35),t.y=Math.max(1.8,Math.min(4.2,t.length()*.55)),this.woodSystem.triggerThrowVisual(e,t)),this.onSparkKick()}dispose(){this.domElement.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}}const Ha=[".hud-top button:not(.hidden):not(:disabled)",".hud-top a:not(.hidden)",".popover-panel.open button:not(.hidden):not(:disabled)",'.popover-panel.open input[type="range"]:not(:disabled)',".stations-drawer.open button:not(.hidden):not(:disabled)",".wood-drawer.open button:not(.hidden):not(:disabled)",".blow-hold-wrap.visible button:not(.hidden):not(:disabled)",".action-dock button:not(.hidden):not(:disabled)"].join(", ");function Ua(){if(typeof window>"u")return!1;try{if(new URLSearchParams(window.location.search).get("platform")==="tv")return!0}catch{}const d=typeof navigator<"u"&&navigator.userAgent||"";return/\b(Android TV|AFT[A-Z0-9]+|BRAVIA|GoogleTV|MIBOX|SHIELD Android TV|SmartTV|Leanback)\b/i.test(d)}function ri(d){return d.id?`#${d.id}`:d.dataset.wood?`[data-wood="${d.dataset.wood}"]`:d.dataset.stationIdx!==void 0?`[data-station-idx="${d.dataset.stationIdx}"]`:d.dataset.speed?`[data-speed="${d.dataset.speed}"]`:d.dataset.todHour?`[data-tod-hour="${d.dataset.todHour}"]`:d.dataset.channelToggle?`[data-channel-toggle="${d.dataset.channelToggle}"]`:d.dataset.channelVol?`[data-channel-vol="${d.dataset.channelVol}"]`:""}function Na(d,e,t){const i=d.rect.left+d.rect.width*.5,s=d.rect.top+d.rect.height*.5;let o=null,n=1/0;for(const a of e){if(a===d)continue;const r=a.rect.left+a.rect.width*.5,h=a.rect.top+a.rect.height*.5,l=r-i,c=h-s;let u=0,m=0;if(t==="right"){if(l<=4)continue;u=l,m=Math.abs(c)}else if(t==="left"){if(l>=-4)continue;u=-l,m=Math.abs(c)}else if(t==="down"){if(c<=4)continue;u=c,m=Math.abs(l)}else{if(c>=-4)continue;u=-c,m=Math.abs(l)}const f=u+m*2.35;f<n&&(n=f,o=a)}return o}class Ga{constructor(e,t,i,s){if(this.hudRoot=e,this.cb=t,this.isTvMode=s??Ua(),this.lastFocusKey=i??null,typeof document<"u"&&this.isTvMode&&document.documentElement.classList.add("tv-mode"),typeof window<"u"){const o=window;o.__bonfireTvController&&o.__bonfireTvController!==this&&o.__bonfireTvController.dispose(),o.__bonfireTvController=this,window.addEventListener("keydown",this.onWindowKeyDown,!0),window.addEventListener("keyup",this.onWindowKeyUp,!0),o.__bonfireTvKey=(n,a)=>this.handleAction(n,a)}}isTvMode;mode="camera";focusedEl=null;lastFocusKey=null;heldDirs=new Set;lastBackInCameraMs=0;lastModeSwitchMs=0;lastKeyDownMs={};disposed=!1;getMode(){return this.mode}getLastFocusKey(){return this.lastFocusKey}getFocusedElement(){return this.focusedEl}update(e){if(this.mode!=="camera"||this.heldDirs.size===0)return;const t=1.15,i=.78;let s=0,o=0;this.heldDirs.has("left")&&(s+=t*e),this.heldDirs.has("right")&&(s-=t*e),this.heldDirs.has("up")&&(o-=i*e),this.heldDirs.has("down")&&(o+=i*e),(s!==0||o!==0)&&this.cb.onOrbitDelta(s,o)}handleAction(e,t){if(this.disposed)return"exit_ready";if(e==="up"||e==="down"||e==="left"||e==="right"){if(this.mode==="camera"){if(t){this.heldDirs.add(e);const i=e==="left"?.08:e==="right"?-.08:0,s=e==="up"?-.055:e==="down"?.055:0;this.cb.onOrbitDelta(i,s)}else this.heldDirs.delete(e);return"handled"}return t&&this.navigateMenu(e),"handled"}if(e==="ok"){if(!t)return"handled";if(this.mode==="camera")this.enterMenuMode();else{if(Date.now()-this.lastModeSwitchMs<160)return"handled";this.activateFocusedElement()}return"handled"}if(e==="back"){if(!t)return"handled";if(this.mode==="menu")return this.enterCameraMode(),"handled";const i=Date.now();return i-this.lastBackInCameraMs<2500?"exit_ready":(this.lastBackInCameraMs=i,this.cb.onShowToast?.("Press Back again to exit • OK for menu"),"handled")}return"handled"}enterMenuMode(){this.heldDirs.clear(),this.mode="menu",this.lastModeSwitchMs=Date.now(),this.cb.onModeChanged?.("menu");const e=this.getVisibleFocusables();let t=null;if(this.lastFocusKey){const i=this.hudRoot.querySelector(this.lastFocusKey);i&&e.includes(i)&&(t=i)}t||(t=this.getFirstOptionFromTop(e)),t&&this.setFocused(t,!0)}enterCameraMode(){if(this.heldDirs.clear(),this.focusedEl&&this.isTopLevelControl(this.focusedEl)){const e=ri(this.focusedEl);e&&(this.lastFocusKey=e,this.cb.onFocusSaved?.(e))}this.clearFocusVisual(),this.cb.onCloseOverlays(),this.mode="camera",this.cb.onModeChanged?.("camera"),this.cb.onShowToast?.("Camera Mode • Arrows to orbit • OK for menu")}isTopLevelControl(e){return typeof e.closest!="function"?!0:!!(e.closest(".hud-top")||e.closest(".action-dock"))}getVisibleFocusables(){return Array.from(this.hudRoot.querySelectorAll(Ha)).filter(t=>{if(t.classList.contains("hidden"))return!1;const i=t.getBoundingClientRect();return i.width>0&&i.height>0})}getFirstOptionFromTop(e){return e.length===0?null:[...e].sort((i,s)=>{const o=i.getBoundingClientRect(),n=s.getBoundingClientRect();return Math.abs(o.top-n.top)>16?o.top-n.top:o.left-n.left})[0]}navigateMenu(e){if(this.lastModeSwitchMs=0,typeof HTMLInputElement<"u"&&this.focusedEl instanceof HTMLInputElement&&this.focusedEl.type==="range"&&(e==="left"||e==="right")){const n=parseFloat(this.focusedEl.min||"0"),a=parseFloat(this.focusedEl.max||"100"),r=this.focusedEl.id==="tod-slider"?15:Math.max(.05,parseFloat(this.focusedEl.step||"0.05")),h=parseFloat(this.focusedEl.value||"0"),l=Math.max(n,Math.min(a,h+(e==="right"?r:-r)));this.focusedEl.value=String(l),this.focusedEl.dispatchEvent(new Event("input",{bubbles:!0}));return}const t=this.getVisibleFocusables();if(t.length===0)return;if(!this.focusedEl||!t.includes(this.focusedEl)){const n=this.getFirstOptionFromTop(t);n&&this.setFocused(n,!0);return}const i=t.map(n=>({el:n,rect:n.getBoundingClientRect()})),s=i.find(n=>n.el===this.focusedEl);if(!s)return;const o=Na(s,i,e);o&&this.setFocused(o.el,!0)}activateFocusedElement(){if(!this.focusedEl){const s=this.getFirstOptionFromTop(this.getVisibleFocusables());s&&this.setFocused(s,!0);return}const e=this.focusedEl;if(this.isTopLevelControl(e)){const s=ri(e);s&&(this.lastFocusKey=s,this.cb.onFocusSaved?.(s))}e.click();const t={"btn-time":["#tod-panel.open #tod-slider","#tod-panel.open button"],"btn-stations":["#stations-drawer.open .station-item.active","#stations-drawer.open .station-item"],"btn-sound":['#sound-panel.open [data-channel-vol="radio"]',"#sound-panel.open button"],"btn-speed":["#speed-panel.open button.active","#speed-panel.open button"],"act-wood":["#wood-drawer.open button"]},i=e.id?t[e.id]:void 0;if(i){const s=()=>{if(this.mode==="menu")for(const o of i){const n=this.hudRoot.querySelector(o);if(n){const a=n.getBoundingClientRect();if(a.width>0&&a.height>0){this.setFocused(n,!1);return}}}};typeof requestAnimationFrame=="function"?requestAnimationFrame(s):s()}}setFocused(e,t){if(this.focusedEl&&this.focusedEl!==e&&this.focusedEl.classList.remove("tv-focused"),this.focusedEl=e,e.classList.add("tv-focused"),typeof document<"u"&&document.activeElement instanceof HTMLElement&&document.activeElement!==document.body&&document.activeElement.blur(),typeof e.scrollIntoView=="function"&&e.scrollIntoView({block:"nearest",inline:"nearest"}),t&&this.isTopLevelControl(e)){const i=ri(e);i&&(this.lastFocusKey=i,this.cb.onFocusSaved?.(i))}}clearFocusVisual(){this.focusedEl&&(this.focusedEl.classList.remove("tv-focused"),this.focusedEl.blur(),this.focusedEl=null)}mapKeyboardToAction(e){switch(e.key){case"ArrowUp":return"up";case"ArrowDown":return"down";case"ArrowLeft":return"left";case"ArrowRight":return"right";case"Enter":case"Accept":case"Select":return"ok";case"Escape":case"Backspace":case"GoBack":case"BrowserBack":return"back";default:return null}}onWindowKeyDown=e=>{const t=this.mapKeyboardToAction(e);if(!t||!this.isTvMode&&t==="back"&&this.mode==="camera")return;if(e.repeat&&(t==="ok"||t==="back")){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();return}const i=typeof performance<"u"?performance.now():Date.now(),s=t==="ok"||t==="back"?95:this.mode==="menu"?60:0,o=this.lastKeyDownMs[t]??-1/0;if(s>0&&i-o<s){e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation();return}this.lastKeyDownMs[t]=i,e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),this.handleAction(t,!0)};onWindowKeyUp=e=>{const t=this.mapKeyboardToAction(e);t&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),this.handleAction(t,!1))};dispose(){if(this.disposed=!0,this.clearFocusVisual(),this.heldDirs.clear(),typeof window<"u"){window.removeEventListener("keydown",this.onWindowKeyDown,!0),window.removeEventListener("keyup",this.onWindowKeyUp,!0);const e=window;e.__bonfireTvController===this&&(delete e.__bonfireTvController,delete e.__bonfireTvKey)}}}function Wa(d,e=8){const t=Math.floor(d.sampleRate*e),i=d.createBuffer(2,t,d.sampleRate),s=d.createBuffer(2,t,d.sampleRate),o=d.createBuffer(2,t,d.sampleRate);for(let n=0;n<2;n++){const a=i.getChannelData(n),r=s.getChannelData(n),h=o.getChannelData(n);let l=0,c=0,u=0,m=0,f=0,p=0,g=0,x=0;for(let y=0;y<t;y++){const b=Math.random()*2-1;a[y]=b,l=.99886*l+b*.0555179,c=.99332*c+b*.0750759,u=.969*u+b*.153852,m=.8665*m+b*.3104856,f=.55*f+b*.5329522,p=-.7616*p-b*.016898,r[y]=(l+c+u+m+f+p+g+b*.5362)*.11,g=b*.115926,x=(x+.024*b)/1.024,h[y]=Math.max(-1,Math.min(1,x*3.2))}const M=Math.min(Math.floor(d.sampleRate*.15),Math.floor(t/4));for(let y=0;y<M;y++){const b=y/M,T=t-M+y;a[T]=a[T]*(1-b)+a[y]*b,r[T]=r[T]*(1-b)+r[y]*b,h[T]=h[T]*(1-b)+h[y]*b}}return{white:i,pink:s,brown:o}}class mt{constructor(e,t=Math.random){this.config=e,this.rng=t,this.timer=this.nextInterval(1)}timer;recentVariants=[];tick(e,t=1){return t<=.001?{triggered:!1,variant:0,intensity:0,pan:0,pitchJitter:1}:(this.timer-=e*t,this.timer>0?{triggered:!1,variant:0,intensity:0,pan:0,pitchJitter:1}:(this.timer=this.nextInterval(1),{triggered:!0,variant:this.pickNonRepeatingVariant(),intensity:.35+this.rng()*.65,pan:(this.rng()*2-1)*.78,pitchJitter:.82+this.rng()*.38}))}nextInterval(e){const t=Math.max(.001,this.rng()),i=-Math.log(t)*.45,s=Math.min(1,i);return(this.config.minInterval+s*(this.config.maxInterval-this.config.minInterval))*e}pickNonRepeatingVariant(){const e=Math.max(1,this.config.variantCount);if(e===1)return 0;const t=Math.min(e-1,3);let i=Math.floor(this.rng()*e),s=0;for(;this.recentVariants.includes(i)&&s<8;)i=Math.floor(this.rng()*e),s++;return this.recentVariants.push(i),this.recentVariants.length>t&&this.recentVariants.shift(),i}}class qa{constructor(e,t,i){this.ctx=e,this.buffers=t,this.output=i}createPanner(e){const t=this.ctx.createStereoPanner();return t.pan.value=Math.max(-.95,Math.min(.95,e)),t.connect(this.output),t}playWoodImpact(e,t=.7,i=0){const s=this.ctx.currentTime,o=J[e],n=this.createPanner(i),a=Math.max(135,390-o.mass*82)*(.9+Math.random()*.22),r=[{mult:1,gain:.48,decay:.075},{mult:1.72,gain:.34,decay:.052},{mult:2.94,gain:.2,decay:.032}];for(const u of r){const m=this.ctx.createOscillator(),f=this.ctx.createGain();m.type="triangle",m.frequency.setValueAtTime(a*u.mult*1.12,s),m.frequency.exponentialRampToValueAtTime(a*u.mult*.88,s+u.decay),f.gain.setValueAtTime(1e-4,s),f.gain.linearRampToValueAtTime(u.gain*t,s+.0025),f.gain.exponentialRampToValueAtTime(1e-4,s+u.decay),m.connect(f).connect(n),m.start(s),m.stop(s+u.decay+.01)}const h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=a*3.2,l.Q.value=2.6;const c=this.ctx.createGain();if(c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(.42*t,s+.002),c.gain.exponentialRampToValueAtTime(1e-4,s+.045),h.connect(l).connect(c).connect(n),h.start(s,Math.random()*4,.06),t>.3){const u=.085+Math.random()*.075,m=s+u,f=this.ctx.createOscillator(),p=this.ctx.createGain();f.type="triangle",f.frequency.setValueAtTime(a*1.24,m),f.frequency.exponentialRampToValueAtTime(a*.96,m+.045),p.gain.setValueAtTime(1e-4,m),p.gain.linearRampToValueAtTime(.24*t,m+.002),p.gain.exponentialRampToValueAtTime(1e-4,m+.05),f.connect(p).connect(n),f.start(m),f.stop(m+.06)}}playWoodMove(e,t=0){const i=this.ctx.currentTime,s=this.createPanner(t),o=Math.min(.32,.08+e*.14),n=this.ctx.createBufferSource();n.buffer=this.buffers.pink;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(420+Math.random()*500,i),a.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(o,i+.025),r.gain.exponentialRampToValueAtTime(1e-4,i+.14),n.connect(a).connect(r).connect(s),n.start(i,Math.random()*5,.16)}playWoodThrow(e,t,i=0){const s=this.ctx.currentTime,o=this.createPanner(i),n=this.ctx.createBufferSource();n.buffer=this.buffers.pink;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(280,s),a.frequency.exponentialRampToValueAtTime(920,s+.12),a.frequency.exponentialRampToValueAtTime(210,s+.3),a.Q.value=1.4;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(.35,s+.1),r.gain.exponentialRampToValueAtTime(1e-4,s+.34),n.connect(a).connect(r).connect(o),n.start(s,Math.random()*5,.36);const h=s+.52;if(t){const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(175,h),l.frequency.exponentialRampToValueAtTime(480,h+.085),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(.45,h+.01),c.gain.exponentialRampToValueAtTime(1e-4,h+.12),l.connect(c).connect(o),l.start(h),l.stop(h+.14);const u=this.ctx.createBufferSource();u.buffer=this.buffers.white;const m=this.ctx.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(1400,h),m.frequency.exponentialRampToValueAtTime(420,h+.55),m.Q.value=.85;const f=this.ctx.createGain();f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(.42,h+.03),f.gain.exponentialRampToValueAtTime(1e-4,h+.62),u.connect(m).connect(f).connect(o),u.start(h,Math.random()*5,.65)}else setTimeout(()=>this.playWoodImpact(e,.5,i),520)}playPaperAdd(e){const t=this.ctx.currentTime,i=this.createPanner((Math.random()-.5)*.3);for(let s=0;s<4;s++){const o=t+s*.09+Math.random()*.04,n=this.ctx.createBufferSource();n.buffer=this.buffers.white;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.value=2600+Math.random()*2200,a.Q.value=1.6;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,o),r.gain.linearRampToValueAtTime(.28+Math.random()*.14,o+.008),r.gain.exponentialRampToValueAtTime(1e-4,o+.085),n.connect(a).connect(r).connect(i),n.start(o,Math.random()*5,.1)}if(e){const s=t+.34,o=this.ctx.createBufferSource();o.buffer=this.buffers.pink;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(340,s),n.frequency.exponentialRampToValueAtTime(1150,s+.35),n.frequency.exponentialRampToValueAtTime(280,s+1.15);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.42,s+.2),a.gain.exponentialRampToValueAtTime(1e-4,s+1.25),o.connect(n).connect(a).connect(i),o.start(s,Math.random()*4,1.3)}}playKerosene(e){const t=this.ctx.currentTime,i=this.createPanner(-.12);for(let s=0;s<5;s++){const o=t+s*.11,n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(280+s*24,o),n.frequency.exponentialRampToValueAtTime(520+Math.random()*140,o+.075),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.16,o+.015),a.gain.exponentialRampToValueAtTime(1e-4,o+.095),n.connect(a).connect(i),n.start(o),n.stop(o+.1)}if(e){const s=t+.28,o=this.ctx.createOscillator(),n=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(105,s),o.frequency.exponentialRampToValueAtTime(38,s+.55),n.gain.setValueAtTime(1e-4,s),n.gain.linearRampToValueAtTime(.55,s+.06),n.gain.exponentialRampToValueAtTime(1e-4,s+.72),o.connect(n).connect(i),o.start(s),o.stop(s+.75);const a=this.ctx.createBufferSource();a.buffer=this.buffers.brown;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(240,s),r.frequency.exponentialRampToValueAtTime(1650,s+.22),r.frequency.exponentialRampToValueAtTime(360,s+2.2);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.88,s+.14),h.gain.exponentialRampToValueAtTime(1e-4,s+2.35),a.connect(r).connect(h).connect(i),a.start(s,Math.random()*3,2.4)}}playWaterExtinguish(e){const t=this.ctx.currentTime,i=this.createPanner(.06),s=this.ctx.createBufferSource();s.buffer=this.buffers.pink;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1250,t+.12),o.frequency.exponentialRampToValueAtTime(320,t+1),o.Q.value=.7;const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t+.1),n.gain.linearRampToValueAtTime(.75,t+.24),n.gain.exponentialRampToValueAtTime(1e-4,t+1.15),s.connect(o).connect(n).connect(i),s.start(t+.1,Math.random()*4,1.2);const a=Math.max(.35,Math.min(1,.35+e*.65)),r=t+.24,h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(2200,r),l.frequency.exponentialRampToValueAtTime(1100,r+4.8);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(9800,r),c.frequency.exponentialRampToValueAtTime(3400,r+4.8);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.68*a,r+.14),u.gain.setTargetAtTime(.18*a,r+.85,.9),u.gain.exponentialRampToValueAtTime(1e-4,r+5.2),h.connect(l).connect(c).connect(u).connect(i),h.start(r,Math.random()*2,5.4);for(let m=0;m<14;m++){const f=r+.18+Math.pow(m/14,1.35)*3.8+Math.random()*.18,p=this.ctx.createBufferSource();p.buffer=this.buffers.white;const g=this.ctx.createBiquadFilter();g.type="bandpass",g.frequency.value=3200+Math.random()*4200,g.Q.value=4.5;const x=this.ctx.createGain();x.gain.setValueAtTime(1e-4,f),x.gain.linearRampToValueAtTime((.22-m*.01)*a,f+.004),x.gain.exponentialRampToValueAtTime(1e-4,f+.055),p.connect(g).connect(x).connect(this.createPanner((Math.random()-.5)*.5)),p.start(f,Math.random()*5,.07)}}playMatchStrike(){const e=this.ctx.currentTime,t=this.createPanner(-.18),i=this.ctx.createBufferSource();i.buffer=this.buffers.white;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(3400,e),s.frequency.linearRampToValueAtTime(5200,e+.12),s.Q.value=2.2;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.32,e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+.14),i.connect(s).connect(o).connect(t),i.start(e,Math.random()*5,.16);const n=e+.11,a=this.ctx.createBufferSource();a.buffer=this.buffers.pink;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1800,n),r.frequency.exponentialRampToValueAtTime(900,n+.65);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(.45,n+.035),h.gain.exponentialRampToValueAtTime(1e-4,n+.75),a.connect(r).connect(h).connect(t),a.start(n,Math.random()*4,.8)}playMatchIgnite(){const e=this.ctx.currentTime,t=this.createPanner(0),i=this.ctx.createBufferSource();i.buffer=this.buffers.brown;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(220,e),s.frequency.exponentialRampToValueAtTime(680,e+.35),s.frequency.exponentialRampToValueAtTime(260,e+1.1);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.5,e+.16),o.gain.exponentialRampToValueAtTime(1e-4,e+1.2),i.connect(s).connect(o).connect(t),i.start(e,Math.random()*4,1.3)}}class ja{constructor(e,t){this.bus=e,this.mixer=structuredClone(t),this.bindSimulationEvents()}ctx=null;buffers=null;foley=null;masterGain=null;fireBus=null;riverBus=null;windBus=null;natureBus=null;foleyBus=null;fireRumbleGain=null;fireRumbleFilter=null;fireFlutterGain=null;fireFlutterFilter=null;blowAirGain=null;blowAirFilter=null;blowRoarGain=null;riverWashFilter=null;riverRapidsGain=null;windGain=null;windFilter=null;windPanner=null;crackleSeq=new mt({minInterval:.06,maxInterval:.34,variantCount:6});popSeq=new mt({minInterval:.45,maxInterval:2.3,variantCount:5});gurgleSeq=new mt({minInterval:.16,maxInterval:.72,variantCount:6});birdSeq=new mt({minInterval:3.4,maxInterval:10.5,variantCount:7});cricketSeq=new mt({minInterval:.9,maxInterval:2.6,variantCount:4});mixer;isInitialized=!1;isUnlocked=!1;unsubs=[];lastMoveSfxTime=0;get unlocked(){return this.isUnlocked}async unlock(){if(typeof window>"u")return!1;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;if(this.ctx||(this.ctx=new e,this.setupGraph(this.ctx),this.isInitialized=!0),this.ctx.state==="suspended")try{await this.ctx.resume()}catch{return!1}return this.isUnlocked=this.ctx.state==="running",this.applyMixerGains(),this.isUnlocked}updateMixer(e){this.mixer=structuredClone(e),this.applyMixerGains()}setupGraph(e){this.buffers=Wa(e,8);const t=e.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=18,t.ratio.value=4,t.attack.value=.006,t.release.value=.18,this.masterGain=e.createGain(),this.masterGain.gain.value=0,this.masterGain.connect(t).connect(e.destination),this.fireBus=e.createGain(),this.riverBus=e.createGain(),this.windBus=e.createGain(),this.natureBus=e.createGain(),this.foleyBus=e.createGain(),this.fireBus.connect(this.masterGain),this.riverBus.connect(this.masterGain),this.windBus.connect(this.masterGain),this.natureBus.connect(this.masterGain),this.foleyBus.connect(this.masterGain),this.foley=new qa(e,this.buffers,this.foleyBus);const i=e.createBufferSource();i.buffer=this.buffers.brown,i.loop=!0,this.fireRumbleFilter=e.createBiquadFilter(),this.fireRumbleFilter.type="lowpass",this.fireRumbleFilter.frequency.value=195,this.fireRumbleFilter.Q.value=.7,this.fireRumbleGain=e.createGain(),this.fireRumbleGain.gain.value=.35,i.connect(this.fireRumbleFilter).connect(this.fireRumbleGain).connect(this.fireBus),i.start();const s=e.createBufferSource();s.buffer=this.buffers.pink,s.loop=!0,this.fireFlutterFilter=e.createBiquadFilter(),this.fireFlutterFilter.type="bandpass",this.fireFlutterFilter.frequency.value=480,this.fireFlutterFilter.Q.value=.9,this.fireFlutterGain=e.createGain(),this.fireFlutterGain.gain.value=.14,s.connect(this.fireFlutterFilter).connect(this.fireFlutterGain).connect(this.fireBus),s.start(0,2.3);const o=e.createBufferSource();o.buffer=this.buffers.white,o.loop=!0,this.blowAirFilter=e.createBiquadFilter(),this.blowAirFilter.type="bandpass",this.blowAirFilter.frequency.value=540,this.blowAirFilter.Q.value=3.4,this.blowAirGain=e.createGain(),this.blowAirGain.gain.value=1e-4;const n=e.createStereoPanner();n.pan.value=-.18,o.connect(this.blowAirFilter).connect(this.blowAirGain).connect(n).connect(this.foleyBus),o.start(0,1.1);const a=e.createBufferSource();a.buffer=this.buffers.brown,a.loop=!0;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=320,r.Q.value=.8,this.blowRoarGain=e.createGain(),this.blowRoarGain.gain.value=1e-4,a.connect(r).connect(this.blowRoarGain).connect(this.fireBus),a.start(0,3.7);const h=e.createBufferSource();h.buffer=this.buffers.brown,h.loop=!0,this.riverWashFilter=e.createBiquadFilter(),this.riverWashFilter.type="bandpass",this.riverWashFilter.frequency.value=340,this.riverWashFilter.Q.value=.55;const l=e.createGain();l.gain.value=.34,h.connect(this.riverWashFilter).connect(l).connect(this.riverBus),h.start(0,.7);const c=e.createBufferSource();c.buffer=this.buffers.pink,c.loop=!0;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=1480,u.Q.value=.65,this.riverRapidsGain=e.createGain(),this.riverRapidsGain.gain.value=.17,c.connect(u).connect(this.riverRapidsGain).connect(this.riverBus),c.start(0,4.2);const m=e.createBufferSource();m.buffer=this.buffers.pink,m.loop=!0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=310,this.windFilter.Q.value=2.1,this.windGain=e.createGain(),this.windGain.gain.value=.14,this.windPanner=e.createStereoPanner(),this.windPanner.pan.value=0,m.connect(this.windFilter).connect(this.windGain).connect(this.windPanner).connect(this.windBus),m.start(0,1.9),this.applyMixerGains()}applyMixerGains(){if(!this.ctx||!this.masterGain||!this.fireBus||!this.riverBus||!this.windBus||!this.natureBus||!this.foleyBus)return;const e=this.ctx.currentTime,t=.08,i=this.mixer.masterMuted?0:this.mixer.masterVolume;this.masterGain.gain.setTargetAtTime(i,e,t),this.fireBus.gain.setTargetAtTime(this.mixer.fire.enabled?this.mixer.fire.volume:0,e,t),this.riverBus.gain.setTargetAtTime(this.mixer.river.enabled?this.mixer.river.volume:0,e,t),this.windBus.gain.setTargetAtTime(this.mixer.wind.enabled?this.mixer.wind.volume:0,e,t),this.natureBus.gain.setTargetAtTime(this.mixer.nature.enabled?this.mixer.nature.volume:0,e,t),this.foleyBus.gain.setTargetAtTime(this.mixer.masterMuted?0:.95,e,t)}bindSimulationEvents(){this.unsubs.push(this.bus.on("wood:added",({speciesId:e,impactForce:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodImpact(e,t,i)}),this.bus.on("wood:dropped",({speciesId:e,impactForce:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodImpact(e,t,i)}),this.bus.on("wood:moved",({speed:e,pan:t})=>{const i=performance.now();this.isUnlocked&&i-this.lastMoveSfxTime>120&&(this.lastMoveSfxTime=i,this.foley?.playWoodMove(e,t))}),this.bus.on("wood:thrown",({speciesId:e,intoRiver:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodThrow(e,t,i)}),this.bus.on("paper:added",()=>{this.isUnlocked&&this.foley?.playPaperAdd(!0)}),this.bus.on("kerosene:poured",()=>{this.isUnlocked&&this.foley?.playKerosene(!0)}),this.bus.on("water:extinguish",({intensityBefore:e})=>{this.isUnlocked&&this.foley?.playWaterExtinguish(e)}),this.bus.on("relight:match_strike",()=>{this.isUnlocked&&this.foley?.playMatchStrike()}),this.bus.on("relight:match_ignite",()=>{this.isUnlocked&&this.foley?.playMatchIgnite()}))}update(e,t,i,s,o,n){if(!this.isInitialized||!this.isUnlocked||!this.ctx||!this.buffers)return;const a=this.ctx.currentTime,r=i.phase!=="extinguished",h=r?Math.min(1.6,i.intensity*.85+i.keroseneFuel*.6+i.paperFlare*.35):0,l=.88+.12*Math.sin(t*6.4)+.08*Math.cos(t*11.7);if(this.fireRumbleGain&&this.fireRumbleFilter&&this.fireFlutterGain&&this.fireFlutterFilter&&(this.fireRumbleGain.gain.setTargetAtTime(h*.42*l,a,.07),this.fireRumbleFilter.frequency.setTargetAtTime(145+h*190+i.keroseneFuel*240+s.strength*75,a,.09),this.fireFlutterGain.gain.setTargetAtTime(h*(.14+s.strength*.14+i.keroseneFuel*.22)*l,a,.07),this.fireFlutterFilter.frequency.setTargetAtTime(390+h*280+Math.sin(t*3.7)*95,a,.08)),this.blowAirGain&&this.blowAirFilter&&this.blowRoarGain){const c=n?.34:1e-4,u=n&&r?.44+i.emberHeat*.35:1e-4;this.blowAirGain.gain.setTargetAtTime(c,a,.06),this.blowAirFilter.frequency.setTargetAtTime(510+Math.sin(t*9.5)*45,a,.05),this.blowRoarGain.gain.setTargetAtTime(u,a,.08)}if(this.riverWashFilter&&this.riverRapidsGain){const c=.9+.1*Math.sin(t*.72)+.06*Math.cos(t*1.65);this.riverWashFilter.frequency.setTargetAtTime(320+c*65,a,.15),this.riverRapidsGain.gain.setTargetAtTime(.16*c,a,.15)}if(this.windGain&&this.windFilter&&this.windPanner&&(this.windGain.gain.setTargetAtTime(.05+s.strength*.34,a,.18),this.windFilter.frequency.setTargetAtTime(210+s.strength*540,a,.22),this.windPanner.pan.setTargetAtTime(s.pan,a,.22)),this.mixer.fire.enabled&&r&&(i.intensity>.08||i.emberHeat>.25)){const c=(.45+i.intensity*1.15+i.blowBoost*1.8+i.paperFlare*1.2)*o,u=this.crackleSeq.tick(e,c);u.triggered&&this.spawnFireCrackle(u.variant,u.intensity*Math.min(1.2,.4+i.intensity),u.pan*.55,u.pitchJitter);const m=(.35+i.intensity*.85+i.blowBoost*1.2)*o,f=this.popSeq.tick(e,m);f.triggered&&this.spawnWoodSnapPop(f.intensity,f.pan*.5,f.pitchJitter)}if(this.mixer.river.enabled){const c=this.gurgleSeq.tick(e,1);c.triggered&&this.spawnRiverGurgle(c.intensity,c.pan,c.pitchJitter)}if(this.mixer.nature.enabled){const c=this.birdSeq.tick(e,1);c.triggered&&this.spawnDuskBirdPhrase(c.variant,c.intensity,c.pan,c.pitchJitter);const u=this.cricketSeq.tick(e,1);u.triggered&&this.spawnTwilightCricket(u.intensity,u.pan,u.pitchJitter)}}spawnFireCrackle(e,t,i,s){if(!this.ctx||!this.buffers||!this.fireBus)return;const o=this.ctx.currentTime,n=this.ctx.createStereoPanner();n.pan.value=i,n.connect(this.fireBus);const a=e%3===0?2:1;for(let r=0;r<a;r++){const h=o+r*(.018+Math.random()*.028),l=this.ctx.createBufferSource();l.buffer=this.buffers.white;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=(2100+e*620)*s,c.Q.value=2.8+e%3*1.4;const u=this.ctx.createGain(),m=.01+e%2*.018;u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.28*t,h+.0015),u.gain.exponentialRampToValueAtTime(1e-4,h+m),l.connect(c).connect(u).connect(n),l.start(h,Math.random()*6,m+.01)}}spawnWoodSnapPop(e,t,i){if(!this.ctx||!this.buffers||!this.fireBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.fireBus);const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type="triangle";const r=(820+Math.random()*680)*i;n.frequency.setValueAtTime(r,s),n.frequency.exponentialRampToValueAtTime(r*.34,s+.024),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.36*e,s+.0012),a.gain.exponentialRampToValueAtTime(1e-4,s+.028),n.connect(a).connect(o),n.start(s),n.stop(s+.032);const h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.value=3400;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(.16*e,s+.003),c.gain.exponentialRampToValueAtTime(1e-4,s+.055),h.connect(l).connect(c).connect(o),h.start(s,Math.random()*6,.065)}spawnRiverGurgle(e,t,i){if(!this.ctx||!this.riverBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.riverBus);const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.type="sine";const r=(360+Math.random()*440)*i,h=.05+Math.random()*.075;n.frequency.setValueAtTime(r,s),n.frequency.exponentialRampToValueAtTime(r*(1.45+Math.random()*.55),s+h),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.038*e,s+h*.25),a.gain.exponentialRampToValueAtTime(1e-4,s+h),n.connect(a).connect(o),n.start(s),n.stop(s+h+.01)}spawnDuskBirdPhrase(e,t,i,s){if(!this.ctx||!this.natureBus)return;const o=this.ctx.currentTime,n=this.ctx.createStereoPanner();n.pan.value=i;const a=this.ctx.createBiquadFilter();if(a.type="lowpass",a.frequency.value=4600,a.connect(n).connect(this.natureBus),e===6){const l=[{offset:0,dur:.36,f0:410,f1:375},{offset:.58,dur:.16,f0:425,f1:395},{offset:.82,dur:.42,f0:400,f1:355}];for(const c of l){const u=this.ctx.createOscillator(),m=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(c.f0*s,o+c.offset),u.frequency.exponentialRampToValueAtTime(c.f1*s,o+c.offset+c.dur),m.gain.setValueAtTime(1e-4,o+c.offset),m.gain.linearRampToValueAtTime(.048*t,o+c.offset+.06),m.gain.exponentialRampToValueAtTime(1e-4,o+c.offset+c.dur),u.connect(m).connect(a),u.start(o+c.offset),u.stop(o+c.offset+c.dur+.02)}return}const r=2+e%3,h=(2100+e*260%1200)*s;for(let l=0;l<r;l++){const c=o+l*(.13+Math.random()*.07),u=.09+Math.random()*.08,m=this.ctx.createOscillator(),f=this.ctx.createGain();m.type="sine";const p=l%2===0?1:1.18+e%3*.08,g=h*p,x=g*(e%2===0?1.24:.82);m.frequency.setValueAtTime(g,c),m.frequency.exponentialRampToValueAtTime(x,c+u),f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(.036*t,c+u*.25),f.gain.exponentialRampToValueAtTime(1e-4,c+u),m.connect(f).connect(a),m.start(c),m.stop(c+u+.02)}}spawnTwilightCricket(e,t,i){if(!this.ctx||!this.natureBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.natureBus);const n=4250*(.94+i*.08);for(let a=0;a<3;a++){const r=s+a*.055,h=this.ctx.createOscillator(),l=this.ctx.createGain();h.type="sine",h.frequency.value=n,l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.015*e,r+.008),l.gain.exponentialRampToValueAtTime(1e-4,r+.038),h.connect(l).connect(o),h.start(r),h.stop(r+.042)}}dispose(){for(const e of this.unsubs)e();this.unsubs.length=0,this.ctx&&(this.ctx.close(),this.ctx=null)}}class Za{constructor(e,t,i,s){if(this.onStatusChange=s,this.stationIndex=Math.max(0,Math.min(re.length-1,e)),this.isOn=t,this.volume=i,typeof window<"u"&&typeof Audio<"u"){const o=new Audio;o.preload="none",o.setAttribute("playsinline","true"),this.audio=o,this.applyVolume(),o.addEventListener("playing",()=>{this.pendingAutoplayResume=!1,this.setStatus("playing")}),o.addEventListener("waiting",()=>{this.isOn&&this.setStatus("connecting","Buffering stream…")}),o.addEventListener("error",()=>{if(!this.isOn)return;const n=ki(this.getCurrentStation());if(this.candidateIdx+1<n.length){this.candidateIdx++,this.playCurrentCandidate();return}this.setStatus("error","Stream temporarily unavailable — try another station")})}}audio=null;isOn=!0;stationIndex=0;candidateIdx=0;status="off";volume=.6;masterVolume=.85;masterMuted=!1;pendingAutoplayResume=!1;sfxCtx=null;getCurrentStation(){return re[this.stationIndex]??re[0]}getStationIndex(){return this.stationIndex}getStatus(){return this.status}isPoweredOn(){return this.isOn}startIfEnabled(){this.isOn?(this.candidateIdx=0,this.tuneCurrentStation(!1)):this.setStatus("off")}unlockOnUserGesture(){!this.isOn||!this.audio||(this.pendingAutoplayResume||this.status==="blocked"||this.status==="off"&&this.isOn)&&this.tuneCurrentStation(!1)}setPower(e,t=!0){this.isOn=e,t&&this.playAnalogSwitchClick(e),e?(this.candidateIdx=0,this.tuneCurrentStation(t)):(this.pendingAutoplayResume=!1,this.audio&&(this.audio.pause(),this.audio.removeAttribute("src"),this.audio.load()),this.setStatus("off"))}selectStation(e,t=!0){const i=Math.max(0,Math.min(re.length-1,e));this.stationIndex=i,this.candidateIdx=0,t&&!this.isOn&&(this.isOn=!0),this.playAnalogTuningStatic(),this.isOn&&this.tuneCurrentStation(!1)}setVolumes(e,t,i,s){this.volume=t?Math.max(0,Math.min(1,e)):0,this.masterVolume=Math.max(0,Math.min(1,i)),this.masterMuted=s,this.applyVolume()}applyVolume(){if(!this.audio)return;const e=this.masterMuted?0:Math.max(0,Math.min(1,this.volume*this.masterVolume));this.audio.volume=e}async tuneCurrentStation(e){if(!this.audio)return;e&&this.playAnalogTuningStatic();const t=this.getCurrentStation();this.setStatus("connecting",`Tuning ${t.frequencyMhz.toFixed(1)} FM…`),this.applyVolume(),await this.playCurrentCandidate()}async playCurrentCandidate(){if(!this.audio||!this.isOn)return;const e=ki(this.getCurrentStation()),t=e[this.candidateIdx]??e[0];if(t)try{this.audio.src!==t&&(this.audio.src=t),await this.audio.play(),this.pendingAutoplayResume=!1,this.setStatus("playing")}catch(i){const s=i instanceof Error?i.name:"";if(s==="NotAllowedError")this.pendingAutoplayResume=!0,this.setStatus("blocked","Tap anywhere to start radio");else if(s!=="AbortError"){if(this.candidateIdx+1<e.length){this.candidateIdx++,await this.playCurrentCandidate();return}this.setStatus("error","Stream unavailable — try another station")}}}ensureSfxCtx(){if(typeof window>"u")return null;const e=window.AudioContext||window.webkitAudioContext;return e?(this.sfxCtx||(this.sfxCtx=new e),this.sfxCtx.state==="suspended"&&this.sfxCtx.resume().catch(()=>{}),this.sfxCtx):null}playAnalogSwitchClick(e){if(this.masterMuted)return;const t=this.ensureSfxCtx();if(!t||t.state!=="running")return;const i=t.currentTime,s=t.createOscillator(),o=t.createGain();s.type="triangle",s.frequency.setValueAtTime(e?1150:820,i),s.frequency.exponentialRampToValueAtTime(e?420:280,i+.024),o.gain.setValueAtTime(1e-4,i),o.gain.linearRampToValueAtTime(.18*this.masterVolume,i+.002),o.gain.exponentialRampToValueAtTime(1e-4,i+.032);const n=t.createStereoPanner();n.pan.value=-.42,s.connect(o).connect(n).connect(t.destination),s.start(i),s.stop(i+.038)}playAnalogTuningStatic(){if(this.masterMuted)return;const e=this.ensureSfxCtx();if(!e||e.state!=="running")return;const t=e.currentTime,i=.24,s=Math.floor(e.sampleRate*i),o=e.createBuffer(1,s,e.sampleRate),n=o.getChannelData(0);for(let c=0;c<s;c++)n[c]=(Math.random()*2-1)*.6;const a=e.createBufferSource();a.buffer=o;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1600,t),r.frequency.exponentialRampToValueAtTime(3400,t+i*.65),r.frequency.exponentialRampToValueAtTime(1200,t+i),r.Q.value=1.6;const h=e.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.linearRampToValueAtTime(.095*this.masterVolume*Math.max(.25,this.volume),t+.04),h.gain.exponentialRampToValueAtTime(1e-4,t+i);const l=e.createStereoPanner();l.pan.value=-.42,a.connect(r).connect(h).connect(l).connect(e.destination),a.start(t)}setStatus(e,t){this.status=e,this.onStatusChange?.({status:e,stationIndex:this.stationIndex,message:t})}dispose(){this.audio&&(this.audio.pause(),this.audio.removeAttribute("src"),this.audio.load(),this.audio=null),this.sfxCtx&&(this.sfxCtx.close(),this.sfxCtx=null)}}class Xa{constructor(e,t,i){this.state=t,this.cb=i,this.root=e,this.renderInitial(),this.sync(t)}root;woodDrawerOpen=!1;soundOpen=!1;speedOpen=!1;timeOpen=!1;stationsOpen=!1;toastTimer=null;isDraggingTimeSlider=!1;flameDot;statusTitle;statusMeta;modeBanner;toastBanner;blowHoldWrap;blowHoldBtn;woodDrawer;soundPanel;speedPanel;todPanel;stationsDrawer;stationsBackdrop;btnWood;btnBlow;btnMove;btnPutOff;btnRelight;btnOrbit;btnOrbitLabel;btnResetCam;btnSpeedLabel;btnSound;btnTime;btnTimeIcon;btnTimeLabel;btnStations;lastIsDayIcon=null;todSlider;todClockLabel;todSunriseLabel;todSunsetLabel;todLocationLabel;todSyncBtn;radioPowerBtn;radioLedDot;radioNowName;radioNowStatus;stationButtons=[];renderInitial(){const t=typeof window<"u"&&window.location.pathname.startsWith("/campfire")?`<a class="icon-pill portfolio-back-pill" href="/" title="Back to BeyondComponents Portfolio">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          <span class="pill-label">Portfolio</span>
        </a>`:"",i=Math.round(this.state.timeOfDay.hours*60);this.root.innerHTML=`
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
          <button class="icon-pill" id="btn-time" data-testid="btn-time-of-day" title="Time of Day & Sky Cycle">
            <svg id="btn-time-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
            <span id="btn-time-label">${he(this.state.timeOfDay.hours)}</span>
          </button>

          <button class="icon-pill" id="btn-stations" data-testid="btn-stations" aria-controls="stations-drawer" aria-expanded="false" title="Camp Radio Stations">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>
            <span class="pill-label">Stations</span>
          </button>

          <button class="icon-pill" id="btn-speed" title="Burning speed (1x = 10 min/log)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span id="btn-speed-label">1x</span>
          </button>

          <button class="icon-pill" id="btn-orbit" title="Lock or unlock 3D camera angle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9"/></svg>
            <span class="pill-label" id="btn-orbit-label">3D Orbit</span>
          </button>

          <button class="icon-pill" id="btn-reset-cam" title="Reset Camera to Default Angle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
            <span class="pill-label">Reset</span>
          </button>

          <button class="icon-pill" id="btn-sound" title="Soundscape Mixer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
            <span class="pill-label">Sounds</span>
          </button>
        </div>
      </div>

      <!-- Time of Day Popover -->
      <div class="popover-panel tod-panel hud-interactive" id="tod-panel" data-testid="tod-panel">
        <div class="popover-header">
          <span>Time of Day</span>
          <span id="tod-clock-label">${he(this.state.timeOfDay.hours)}</span>
        </div>

        <div class="tod-slider-wrap">
          <input
            class="mixer-slider tod-sky-track"
            id="tod-slider"
            data-testid="tod-slider"
            type="range"
            min="0"
            max="1439"
            step="1"
            value="${i}"
            aria-label="Time of day"
            aria-valuetext="${he(this.state.timeOfDay.hours)}"
          />
        </div>

        <div class="tod-presets">
          <button class="tod-preset-btn" data-tod-hour="5.25">Dawn</button>
          <button class="tod-preset-btn" data-tod-hour="12.5">Noon</button>
          <button class="tod-preset-btn" data-tod-hour="18.85">Sunset</button>
          <button class="tod-preset-btn" data-tod-hour="20.0">8 PM</button>
          <button class="tod-preset-btn" data-tod-hour="23.5">Moon</button>
        </div>

        <div class="tod-meta-grid">
          <div>Sunrise<strong id="tod-sunrise-label">${he(this.state.timeOfDay.sunriseHour)}</strong></div>
          <div>Sunset<strong id="tod-sunset-label">${he(this.state.timeOfDay.sunsetHour)}</strong></div>
          <div>Moon<strong>10 PM–9 AM</strong></div>
        </div>

        <button class="tod-sync-btn" id="btn-match-system-time" data-testid="btn-match-system-time">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>Match System Time &amp; Local Sun</span>
        </button>
        <div class="speed-note" id="tod-location-label">
          Default sky schedule (5 AM sunrise, 7 PM sunset). Time grows naturally.
        </div>
      </div>

      <!-- Sound Mixer Popover -->
      <div class="popover-panel hud-interactive" id="sound-panel" data-testid="sound-panel">
        <div class="popover-header">
          <span>Dynamic Soundscape</span>
          <button class="toggle-chip on" id="toggle-master">Sound On</button>
        </div>
        ${this.buildMixerRow("radio","Radio",this.state.sound.radio.volume,this.state.sound.radio.enabled)}
        ${this.buildMixerRow("fire","Fire",this.state.sound.fire.volume,this.state.sound.fire.enabled)}
        ${this.buildMixerRow("river","Flowing",this.state.sound.river.volume,this.state.sound.river.enabled)}
        ${this.buildMixerRow("wind","Stereo",this.state.sound.wind.volume,this.state.sound.wind.enabled)}
        ${this.buildMixerRow("nature","Birds",this.state.sound.nature.volume,this.state.sound.nature.enabled)}
      </div>

      <!-- Burn Speed Popover -->
      <div class="popover-panel hud-interactive" id="speed-panel">
        <div class="popover-header">
          <span>Log Burn Speed</span>
          <span>1x = 10 min</span>
        </div>
        <div class="speed-grid" id="speed-grid">
          ${Co.map(s=>`<button class="speed-btn ${s===this.state.burnSpeed?"active":""}" data-speed="${s}">${s}x</button>`).join("")}
        </div>
        <div class="speed-note">
          Controls how quickly logs char, glow, and turn into ashes. Use 10x–30x for a timelapse burn.
        </div>
      </div>

      <!-- Radio Stations Sidebar Drawer -->
      <div class="stations-backdrop hud-interactive" id="stations-backdrop"></div>
      <aside
        class="stations-drawer hud-interactive"
        id="stations-drawer"
        data-testid="stations-drawer"
        role="dialog"
        aria-label="Camp Radio Stations"
        aria-hidden="true"
      >
        <div class="stations-header">
          <div class="stations-title-wrap">
            <span class="radio-led-dot on" id="radio-led-dot"></span>
            <span class="stations-title">Camp Radio</span>
          </div>
          <div class="stations-header-actions">
            <button class="toggle-chip on" id="btn-radio-power" data-testid="btn-radio-power">Radio ON</button>
            <button class="icon-pill" id="btn-stations-close" aria-label="Close stations drawer" style="padding:5px 9px;">✕</button>
          </div>
        </div>

        <div class="stations-now-playing">
          <div class="stations-now-name" id="radio-now-name">90s Hits • 88.5 FM</div>
          <div class="stations-now-status" id="radio-now-status">Ready • Tap radio on log to toggle</div>
        </div>

        <div class="stations-list" id="stations-list">
          ${re.map((s,o)=>`
              <button class="station-item ${o===this.state.radio.stationIndex?"active":""}" data-station-idx="${o}">
                <div>
                  <div class="station-name">${s.name}</div>
                  <div class="station-genre">${s.genre}</div>
                </div>
                <span class="station-freq">${s.frequencyMhz.toFixed(1)} FM</span>
              </button>
            `).join("")}
        </div>
      </aside>

      <!-- Center contextual banners & Blow Hold control -->
      <div class="center-banners">
        <div class="context-banner hidden" id="mode-banner"></div>
        <div class="context-banner hidden" id="toast-banner"></div>
        <div class="blow-hold-wrap hud-interactive" id="blow-hold-wrap">
          <button class="blow-hold-btn" id="blow-hold-btn">Hold to Blow Through Pipe</button>
        </div>
      </div>

      <!-- Bottom Wood Drawer + Main Action Dock -->
      <div class="hud-bottom">
        <div class="wood-drawer hud-interactive" id="wood-drawer">
          ${Po.map(s=>`
              <button class="wood-card" data-wood="${s.id}">
                <img class="wood-thumb" src="${s.thumbnail}" alt="${s.name}" loading="eager" />
                <div class="wood-name">${s.name}</div>
                <div class="wood-sub">${s.subtitle}</div>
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

          <button class="action-btn" id="act-move" data-testid="btn-move-wood">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>
            <span>Move Wood</span>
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
    `,this.cacheRefs(),this.wireEvents()}buildMixerRow(e,t,i,s){const o=Math.round(i*100);return`
      <div class="mixer-row">
        <button class="toggle-chip ${s?"on":""}" data-channel-toggle="${e}">${t}</button>
        <input class="mixer-slider" type="range" min="0" max="1" step="0.02" value="${i}" style="--attr-min:0;--attr-max:1;--control-value:${i};" data-channel-vol="${e}" aria-label="${t} volume" />
        <span style="font-size:11px;color:var(--text-dim);min-width:30px;text-align:right;" id="vol-label-${e}">${o}%</span>
      </div>
    `}cacheRefs(){this.flameDot=this.root.querySelector("#hud-flame-dot"),this.statusTitle=this.root.querySelector("#hud-status-title"),this.statusMeta=this.root.querySelector("#hud-status-meta"),this.modeBanner=this.root.querySelector("#mode-banner"),this.toastBanner=this.root.querySelector("#toast-banner"),this.blowHoldWrap=this.root.querySelector("#blow-hold-wrap"),this.blowHoldBtn=this.root.querySelector("#blow-hold-btn"),this.woodDrawer=this.root.querySelector("#wood-drawer"),this.soundPanel=this.root.querySelector("#sound-panel"),this.speedPanel=this.root.querySelector("#speed-panel"),this.todPanel=this.root.querySelector("#tod-panel"),this.stationsDrawer=this.root.querySelector("#stations-drawer"),this.stationsBackdrop=this.root.querySelector("#stations-backdrop"),this.btnWood=this.root.querySelector("#act-wood"),this.btnBlow=this.root.querySelector("#act-blow"),this.btnMove=this.root.querySelector("#act-move"),this.btnPutOff=this.root.querySelector("#act-putoff"),this.btnRelight=this.root.querySelector("#act-relight"),this.btnOrbit=this.root.querySelector("#btn-orbit"),this.btnOrbitLabel=this.root.querySelector("#btn-orbit-label"),this.btnResetCam=this.root.querySelector("#btn-reset-cam"),this.btnSpeedLabel=this.root.querySelector("#btn-speed-label"),this.btnSound=this.root.querySelector("#btn-sound"),this.btnTime=this.root.querySelector("#btn-time"),this.btnTimeIcon=this.root.querySelector("#btn-time-icon"),this.btnTimeLabel=this.root.querySelector("#btn-time-label"),this.btnStations=this.root.querySelector("#btn-stations"),this.todSlider=this.root.querySelector("#tod-slider"),this.todClockLabel=this.root.querySelector("#tod-clock-label"),this.todSunriseLabel=this.root.querySelector("#tod-sunrise-label"),this.todSunsetLabel=this.root.querySelector("#tod-sunset-label"),this.todLocationLabel=this.root.querySelector("#tod-location-label"),this.todSyncBtn=this.root.querySelector("#btn-match-system-time"),this.radioPowerBtn=this.root.querySelector("#btn-radio-power"),this.radioLedDot=this.root.querySelector("#radio-led-dot"),this.radioNowName=this.root.querySelector("#radio-now-name"),this.radioNowStatus=this.root.querySelector("#radio-now-status"),this.stationButtons=Array.from(this.root.querySelectorAll("[data-station-idx]"))}wireEvents(){this.btnWood.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.woodDrawerOpen=!this.woodDrawerOpen,this.soundOpen=!1,this.speedOpen=!1,this.timeOpen=!1,this.stationsOpen=!1,this.updatePanels()}),this.woodDrawer.querySelectorAll("[data-wood]").forEach(a=>{a.addEventListener("click",()=>{this.cb.onUnlockAudio();const r=a.dataset.wood;this.cb.onAddWood(r)})}),this.root.querySelector("#act-paper").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onAddPaper()}),this.root.querySelector("#act-kerosene").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onAddKerosene()}),this.btnBlow.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers();const a=this.state.mode==="blowpipe"?"idle":"blowpipe";this.cb.onSetMode(a)}),this.btnMove.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers();const a=this.state.mode==="move_wood"?"idle":"move_wood";this.cb.onSetMode(a)}),this.btnPutOff.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onPutOffFire()}),this.btnRelight.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onRelightFire()});const e=a=>{a.preventDefault(),this.cb.onUnlockAudio(),this.blowHoldBtn.classList.add("blowing"),this.cb.onSetBlowing(!0)},t=()=>{this.blowHoldBtn.classList.remove("blowing"),this.cb.onSetBlowing(!1)};this.blowHoldBtn.addEventListener("pointerdown",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t),this.btnTime.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.timeOpen=!this.timeOpen,this.soundOpen=!1,this.speedOpen=!1,this.woodDrawerOpen=!1,this.stationsOpen=!1,this.updatePanels()}),this.btnStations.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.stationsOpen=!this.stationsOpen,this.timeOpen=!1,this.soundOpen=!1,this.speedOpen=!1,this.woodDrawerOpen=!1,this.updatePanels()});const i=()=>{this.stationsOpen&&(this.stationsOpen=!1,this.updatePanels())};this.root.querySelector("#btn-stations-close").addEventListener("click",i),this.stationsBackdrop.addEventListener("click",i),window.addEventListener("keydown",a=>{a.key==="Escape"&&this.closePopovers()}),this.radioPowerBtn.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.cb.onToggleRadioPower()}),this.stationButtons.forEach(a=>{a.addEventListener("click",()=>{this.cb.onUnlockAudio();const r=Number(a.dataset.stationIdx);this.cb.onSelectStation(r)})}),this.todSlider.addEventListener("pointerdown",()=>{this.isDraggingTimeSlider=!0});const s=()=>{this.isDraggingTimeSlider=!1};this.todSlider.addEventListener("pointerup",s),this.todSlider.addEventListener("change",s),this.todSlider.addEventListener("input",()=>{const r=Number(this.todSlider.value)/60,h=he(r);this.todSlider.setAttribute("aria-valuetext",h),this.todClockLabel.textContent=h,this.btnTimeLabel.textContent=h,this.cb.onSetTimeOfDay(r)}),this.todPanel.querySelectorAll("[data-tod-hour]").forEach(a=>{a.addEventListener("click",()=>{const r=Number(a.dataset.todHour);this.cb.onSetTimeOfDay(r)})}),this.todSyncBtn.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.cb.onMatchSystemTime()}),this.btnOrbit.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.cb.onToggleCameraOrbit()}),this.btnResetCam.addEventListener("click",()=>{this.cb.onResetCamera()}),this.btnSound.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.soundOpen=!this.soundOpen,this.speedOpen=!1,this.timeOpen=!1,this.woodDrawerOpen=!1,this.stationsOpen=!1,this.updatePanels()}),this.root.querySelector("#btn-speed").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.speedOpen=!this.speedOpen,this.soundOpen=!1,this.timeOpen=!1,this.woodDrawerOpen=!1,this.stationsOpen=!1,this.updatePanels()}),this.root.querySelectorAll("[data-speed]").forEach(a=>{a.addEventListener("click",()=>{const r=Number(a.dataset.speed);this.cb.onSetBurnSpeed(r),this.root.querySelectorAll("[data-speed]").forEach(h=>h.classList.toggle("active",Number(h.dataset.speed)===r))})});const o=this.root.querySelector("#toggle-master");o.addEventListener("click",()=>{const a=structuredClone(this.state.sound);a.masterMuted=!a.masterMuted,o.classList.toggle("on",!a.masterMuted),o.textContent=a.masterMuted?"Muted":"Sound On",this.cb.onUpdateSound(a)});const n=["radio","fire","river","wind","nature"];for(const a of n){const r=this.root.querySelector(`[data-channel-toggle="${a}"]`),h=this.root.querySelector(`[data-channel-vol="${a}"]`),l=this.root.querySelector(`#vol-label-${a}`);r.addEventListener("click",()=>{const c=structuredClone(this.state.sound);c[a].enabled=!c[a].enabled,r.classList.toggle("on",c[a].enabled),this.cb.onUpdateSound(c)}),h.addEventListener("input",()=>{const c=parseFloat(h.value);h.style.setProperty("--control-value",String(c)),l.textContent=`${Math.round(c*100)}%`;const u=structuredClone(this.state.sound);u[a].volume=c,c>0&&!u[a].enabled&&(u[a].enabled=!0,r.classList.add("on")),this.cb.onUpdateSound(u)})}}showToast(e,t=3e3){this.toastBanner.textContent=e,this.toastBanner.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastBanner.classList.add("hidden")},t)}closePopovers(){this.woodDrawerOpen=!1,this.soundOpen=!1,this.speedOpen=!1,this.timeOpen=!1,this.stationsOpen=!1,this.updatePanels()}updatePanels(){this.woodDrawer.classList.toggle("open",this.woodDrawerOpen),this.soundPanel.classList.toggle("open",this.soundOpen),this.speedPanel.classList.toggle("open",this.speedOpen),this.todPanel.classList.toggle("open",this.timeOpen),this.stationsDrawer.classList.toggle("open",this.stationsOpen),this.stationsBackdrop.classList.toggle("open",this.stationsOpen),this.stationsDrawer.setAttribute("aria-hidden",String(!this.stationsOpen)),this.btnWood.classList.toggle("active",this.woodDrawerOpen),this.btnSound.classList.toggle("active",this.soundOpen),this.btnTime.classList.toggle("active",this.timeOpen),this.btnStations.classList.toggle("active",this.stationsOpen),this.btnStations.setAttribute("aria-expanded",String(this.stationsOpen))}sync(e){this.state=e;const{metrics:t,mode:i,cameraOrbitEnabled:s,burnSpeed:o,activeRelightStep:n,radio:a,timeOfDay:r,sound:h}=e;this.flameDot.className=`flame-dot ${t.phase}`,t.phase==="relighting"?this.statusTitle.textContent=n||"Relighting fire...":t.phase==="extinguished"?this.statusTitle.textContent=t.steamLevel>.12?"Steaming Out":"Extinguished":t.phase==="smoldering"?this.statusTitle.textContent="Glowing Embers":t.keroseneFuel>.2||t.intensity>1.35?this.statusTitle.textContent=t.sideRockWoodCount>=3?"Raging Bonfire":"Roaring Flame":t.freshFuelSurge>.25?this.statusTitle.textContent="Flaring Up":this.statusTitle.textContent="Crackling",this.statusMeta.textContent=`${t.activeWoodCount} logs • ${o}x`,this.btnSpeedLabel.textContent=`${o}x`;const l=r.hours>=r.sunriseHour&&r.hours<=r.sunsetHour;this.lastIsDayIcon!==l&&(this.lastIsDayIcon=l,this.btnTimeIcon.innerHTML=l?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>');const c=he(r.hours);if(this.btnTimeLabel.textContent=c,this.todClockLabel.textContent=c,!this.isDraggingTimeSlider){const g=Math.round(r.hours*60)%1440;this.todSlider.value=String(g),this.todSlider.setAttribute("aria-valuetext",c)}this.todSunriseLabel.textContent=he(r.sunriseHour),this.todSunsetLabel.textContent=he(r.sunsetHour),this.todSyncBtn.disabled=!!r.isFetchingSolar,this.todLocationLabel.textContent=r.isFetchingSolar?"Fetching local sunrise & sunset...":r.locationLabel?`Synced to ${r.locationLabel} • Growing in real time`:"Default schedule (5 AM sunrise, 7 PM sunset) • Growing in real time";const u=re[a.stationIndex]??re[0];this.radioLedDot.classList.toggle("on",a.isOn),this.radioPowerBtn.classList.toggle("on",a.isOn),this.radioPowerBtn.textContent=a.isOn?"Radio ON":"Radio OFF",this.radioNowName.textContent=`${u.name} • ${u.frequencyMhz.toFixed(1)} FM`,a.isOn?a.status==="playing"?this.radioNowStatus.textContent="Live broadcast • On Air":a.status==="connecting"?this.radioNowStatus.textContent=a.statusMessage||"Tuning FM stream…":a.status==="blocked"?this.radioNowStatus.textContent=a.statusMessage||"Tap anywhere to start audio":a.status==="error"?this.radioNowStatus.textContent=a.statusMessage||"Stream unavailable — try another station":this.radioNowStatus.textContent="Ready • Click camp radio to toggle":this.radioNowStatus.textContent="Powered off • Click radio or toggle ON",this.stationButtons.forEach((g,x)=>{g.classList.toggle("active",x===a.stationIndex)});const m=this.root.querySelector("#toggle-master");m&&(m.classList.toggle("on",!h.masterMuted),m.textContent=h.masterMuted?"Muted":"Sound On");for(const g of["radio","fire","river","wind","nature"]){const x=this.root.querySelector(`[data-channel-toggle="${g}"]`),M=this.root.querySelector(`[data-channel-vol="${g}"]`),y=this.root.querySelector(`#vol-label-${g}`);x&&x.classList.toggle("on",h[g].enabled),M&&(M.value=String(h[g].volume),M.style.setProperty("--control-value",String(h[g].volume))),y&&(y.textContent=`${Math.round(h[g].volume*100)}%`)}this.btnBlow.classList.toggle("active",i==="blowpipe"),this.btnMove.classList.toggle("active",i==="move_wood"),this.blowHoldWrap.classList.toggle("visible",i==="blowpipe"),i==="move_wood"?(this.modeBanner.textContent="Move Wood: Drag any log to rearrange • Fling outward to throw away",this.modeBanner.classList.remove("hidden")):i==="blowpipe"?(this.modeBanner.textContent="Hollow Blowpipe aimed at coals • Hold button (or Spacebar) to blow oxygen",this.modeBanner.classList.remove("hidden")):t.phase==="relighting"&&n?(this.modeBanner.textContent=n,this.modeBanner.classList.remove("hidden")):this.modeBanner.classList.add("hidden");const f=t.phase==="extinguished",p=t.phase==="relighting";this.btnRelight.classList.toggle("hidden",!f),this.btnPutOff.classList.toggle("hidden",f),this.btnPutOff.disabled=p,this.btnOrbit.classList.toggle("active",!s),this.btnOrbitLabel.textContent=s?"3D Orbit":"Locked",this.btnOrbit.title=s?"Click to lock camera at current angle":"Camera locked — click to unlock 3D Orbit",this.btnResetCam.style.display="inline-flex"}}class Ya{constructor(e,t){this.canvas=e,this.state=vo();const i=To();i&&(this.state.sound=i.sound,this.state.burnSpeed=i.burnSpeed,this.state.radio.isOn=i.radioOn,this.state.radio.stationIndex=i.stationIndex,this.state.timeOfDay.hours=i.timeOfDay.hours,this.state.timeOfDay.sunriseHour=i.timeOfDay.sunriseHour,this.state.timeOfDay.sunsetHour=i.timeOfDay.sunsetHour,this.state.timeOfDay.matchedSystemTime=i.timeOfDay.matchedSystemTime,this.state.timeOfDay.locationLabel=i.timeOfDay.locationLabel,i.camera&&(this.state.cameraOrbitEnabled=i.camera.orbitEnabled)),this.quality=go(this.state.qualityTier),this.sim=new Ho(this.bus),this.sim.setBurnSpeed(this.state.burnSpeed),i?.fire&&(this.sim.restoreSnapshot(i.fire),this.state.metrics={...this.sim.metrics});const s=window.innerWidth,o=window.innerHeight;this.renderer=new $s({canvas:e,antialias:this.quality.tier!=="mobile",powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.maxPixelRatio)),this.renderer.setSize(s,o,!1),this.renderer.toneMapping=is,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ti,this.quality.shadowUpdateSkipFrames>1&&(this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0),this.cameraCtrl=new aa(e,s,o),i?.camera&&(this.cameraCtrl.camera.position.set(...i.camera.pos),this.cameraCtrl.controls.target.set(...i.camera.target),this.cameraCtrl.setOrbitEnabled(i.camera.orbitEnabled),this.cameraCtrl.controls.update()),this.lighting=new la(this.scene,this.quality,this.state.timeOfDay.hours),this.lighting.setSolarSchedule({sunriseHour:this.state.timeOfDay.sunriseHour,sunsetHour:this.state.timeOfDay.sunsetHour,moonriseHour:this.state.timeOfDay.moonriseHour,moonDurationHours:this.state.timeOfDay.moonDurationHours,locationLabel:this.state.timeOfDay.locationLabel}),this.scene.add(this.lighting.group),this.lighting.buildHdriEnvironment(this.renderer,this.scene),this.environment=new ha(this.textures,this.quality),this.scene.add(this.environment.group),this.river=new ma(this.textures,this.quality,this.environment.riverRocks),this.scene.add(this.river.mesh),this.volumetricLight=new ba(this.lighting.moonDirection),this.scene.add(this.volumetricLight.group),this.flameRig=new Sa(this.cameraCtrl.camera,this.textures,this.quality),this.scene.add(this.flameRig.group),this.woodSystem=new Ta(this.textures),this.scene.add(this.woodSystem.group),this.particles=new Da(this.textures,this.quality),this.scene.add(this.particles.group),this.foreground=new Ba(this.textures),this.scene.add(this.foreground.group),this.radioProp=new Oa,this.radioProp.setPower(this.state.radio.isOn);const n=re[this.state.radio.stationIndex]??re[0];this.radioProp.setDialNormalized(_i(n)),this.scene.add(this.radioProp.group),this.props3D=new Ia,this.scene.add(this.props3D.group),(this.quality.enableBloom||this.quality.enableGTAO)&&(this.composer=new oo(this.renderer),this.composer.addPass(new ao(this.scene,this.cameraCtrl.camera)),this.quality.enableGTAO&&(this.gtaoPass=new ge(this.scene,this.cameraCtrl.camera,s,o),this.gtaoPass.output=ge.OUTPUT.Default,this.gtaoPass.blendIntensity=.38,this.gtaoPass.updateGtaoMaterial({radius:.28,distanceExponent:1.5,thickness:1,samples:12}),this.composer.addPass(this.gtaoPass)),this.quality.enableBloom&&(this.bloomPass=new $e(new D(s,o),this.quality.bloomStrength*.48,.45,1.06),this.composer.addPass(this.bloomPass)),this.composer.addPass(new uo)),this.moveCtrl=new Va(e,this.cameraCtrl.camera,this.sim,this.woodSystem,this.foreground,()=>this.particles.triggerSparkBurst(.35)),this.moveCtrl.setEnabled(!1),this.audio=new ja(this.bus,this.state.sound),this.radioPlayer=new Za(this.state.radio.stationIndex,this.state.radio.isOn,this.state.sound.radio.enabled?this.state.sound.radio.volume:0,a=>{this.state.radio.status=a.status,this.state.radio.statusMessage=a.message,this.hud?.sync(this.state)}),this.radioPlayer.setVolumes(this.state.sound.radio.volume,this.state.sound.radio.enabled,this.state.sound.masterVolume,this.state.sound.masterMuted),this.unlockAudio(),this.radioPlayer.startIfEnabled(),this.hud=new Xa(t,this.state,{onUnlockAudio:()=>void this.unlockAudio(),onAddWood:a=>this.handleAddWood(a),onAddPaper:()=>this.handleAddPaper(),onAddKerosene:()=>this.handleAddKerosene(),onSetMode:a=>this.setMode(a),onSetBlowing:a=>this.setBlowing(a),onPutOffFire:()=>this.handlePutOffFire(),onRelightFire:()=>this.handleRelightFire(),onToggleCameraOrbit:()=>this.toggleCameraOrbit(),onResetCamera:()=>{this.cameraCtrl.resetView(),this.markCookieDirty()},onSetBurnSpeed:a=>this.setBurnSpeed(a),onUpdateSound:a=>this.updateSoundMixer(a),onToggleRadioPower:()=>this.handleToggleRadioPower(),onSelectStation:a=>this.handleSelectStation(a),onSetTimeOfDay:a=>this.handleSetTimeOfDay(a),onMatchSystemTime:()=>void this.handleMatchSystemTime()}),this.bindBusEvents(),this.bindWindowEvents(),this.tvRemote=new Ga(t,{onOrbitDelta:(a,r)=>{this.cameraCtrl.orbitByDelta(a,r),this.markCookieDirty()},onCloseOverlays:()=>this.hud.closePopovers(),onFocusSaved:()=>this.markCookieDirty(),onShowToast:a=>this.hud.showToast(a,2200)},i?.lastTvFocusKey),this.woodSystem.syncAndUpdate(this.sim.woods,this.sim.metrics,0,.016),this.exposeDebugHandle(),this.startLoop()}bus=new mo;state;sim;wind=new Uo;renderer;scene=new ns;composer=null;gtaoPass=null;bloomPass=null;quality;textures=new Wo;cameraCtrl;lighting;environment;river;volumetricLight;flameRig;woodSystem;particles;foreground;radioProp;props3D;moveCtrl;tvRemote;audio;radioPlayer;hud;clock=new ts;rafId=0;frameCounter=0;lastHudSync=0;lastCookieSave=0;cookieDirty=!1;pendingDropFromHand=!1;fireCenterVec2=new D;radioRaycaster=new cs;pointerDownClient={x:0,y:0};knobPosScratch=new v;bindBusEvents(){this.bus.on("ui:toast",({message:e})=>this.hud.showToast(e)),this.bus.on("wood:added",()=>{this.pendingDropFromHand=!0,this.foreground.triggerGesture("toss"),this.sim.metrics.phase==="burning"&&this.particles.triggerSparkBurst(.5)}),this.bus.on("relight:step",({label:e})=>{this.state.activeRelightStep=e,this.hud.sync(this.state)}),this.bus.on("relight:match_strike",()=>{this.foreground.triggerGesture("match"),this.props3D.triggerMatchStrike(this.foreground.handWorldAnchor)}),this.bus.on("relight:match_ignite",()=>{this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ),this.props3D.triggerMatchThrow(this.foreground.handWorldAnchor,this.fireCenterVec2),this.particles.triggerSparkBurst(.8)}),this.bus.on("relight:complete",()=>{this.state.activeRelightStep=null,this.hud.showToast("The bonfire is roaring again!"),this.hud.sync(this.state)}),this.bus.on("phase:changed",()=>{this.hud.sync(this.state)})}bindWindowEvents(){window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("beforeunload",this.persistCookieNow),document.addEventListener("visibilitychange",this.onVisibilityChange),this.canvas.addEventListener("pointerdown",this.onCanvasPointerDown),this.canvas.addEventListener("pointerup",this.onCanvasPointerUp),this.cameraCtrl.controls.addEventListener("end",this.onOrbitEnd);const e=()=>{this.audio.unlocked||this.unlockAudio(),this.radioPlayer.unlockOnUserGesture()};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("touchstart",e,{passive:!0}),window.addEventListener("wheel",e,{passive:!0}),window.addEventListener("keydown",e,{passive:!0})}onVisibilityChange=()=>{document.hidden&&this.persistCookieNow()};onOrbitEnd=()=>{this.markCookieDirty()};onCanvasPointerDown=e=>{this.pointerDownClient.x=e.clientX,this.pointerDownClient.y=e.clientY};onCanvasPointerUp=e=>{if(this.state.mode==="move_wood"||Math.hypot(e.clientX-this.pointerDownClient.x,e.clientY-this.pointerDownClient.y)>7)return;const i=this.radioProp.getInteractableMeshes();if(i.length===0)return;const s=this.canvas.getBoundingClientRect(),o=(e.clientX-s.left)/Math.max(1,s.width)*2-1,n=-((e.clientY-s.top)/Math.max(1,s.height))*2+1;this.radioRaycaster.setFromCamera(new D(o,n),this.cameraCtrl.camera),this.radioRaycaster.intersectObjects(i,!1).length>0&&(this.unlockAudio(),this.handleToggleRadioPower())};markCookieDirty(){this.cookieDirty=!0}persistCookieNow=()=>{const e={v:1,stationIndex:this.state.radio.stationIndex,radioOn:this.state.radio.isOn,burnSpeed:this.state.burnSpeed,sound:this.state.sound,timeOfDay:{hours:this.state.timeOfDay.hours,sunriseHour:this.state.timeOfDay.sunriseHour,sunsetHour:this.state.timeOfDay.sunsetHour,matchedSystemTime:this.state.timeOfDay.matchedSystemTime,locationLabel:this.state.timeOfDay.locationLabel},camera:{pos:[this.cameraCtrl.camera.position.x,this.cameraCtrl.camera.position.y,this.cameraCtrl.camera.position.z],target:[this.cameraCtrl.controls.target.x,this.cameraCtrl.controls.target.y,this.cameraCtrl.controls.target.z],orbitEnabled:this.state.cameraOrbitEnabled},fire:{phase:this.sim.metrics.phase,intensity:this.sim.metrics.intensity,emberHeat:this.sim.metrics.emberHeat,ashLevel:this.sim.metrics.ashLevel,woods:this.sim.woods.filter(t=>!t.isDiscarded&&t.burnProgress<.98).slice(0,14).map(t=>({s:t.speciesId,b:t.burnProgress,i:t.ignitionProgress}))},lastTvFocusKey:this.tvRemote?.getLastFocusKey()??void 0};So(e),this.cookieDirty=!1};handleToggleRadioPower(){const e=!this.state.radio.isOn;this.state.radio.isOn=e,this.state.sound.radio.enabled=e,this.radioProp.getPowerKnobWorldPos(this.knobPosScratch),this.foreground.triggerLeftRadioGesture(this.knobPosScratch,()=>{this.radioProp.setPower(e),this.radioPlayer.setVolumes(this.state.sound.radio.volume,this.state.sound.radio.enabled,this.state.sound.masterVolume,this.state.sound.masterMuted),this.radioPlayer.setPower(e,!0)});const t=re[this.state.radio.stationIndex]??re[0];this.hud.showToast(e?`Radio ON • ${t.name} (${t.frequencyMhz.toFixed(1)} FM)`:"Camp Radio OFF"),this.hud.sync(this.state),this.persistCookieNow()}handleSelectStation(e){const t=Math.max(0,Math.min(re.length-1,e)),i=re[t];this.state.radio.stationIndex=t,this.state.radio.isOn=!0,this.state.sound.radio.enabled=!0,this.radioProp.getPowerKnobWorldPos(this.knobPosScratch),this.foreground.triggerLeftRadioGesture(this.knobPosScratch,()=>{this.radioProp.setPower(!0),this.radioProp.setDialNormalized(_i(i))}),this.radioPlayer.setVolumes(this.state.sound.radio.volume,this.state.sound.radio.enabled,this.state.sound.masterVolume,this.state.sound.masterMuted),this.radioPlayer.selectStation(t,!0),this.hud.showToast(`Tuned to ${i.name} • ${i.frequencyMhz.toFixed(1)} FM`),this.hud.sync(this.state),this.persistCookieNow()}handleSetTimeOfDay(e){this.state.timeOfDay.hours=Ye(e),this.state.timeOfDay.matchedSystemTime=!1,this.lighting.applyTimeOfDay(this.state.timeOfDay.hours,!1),this.hud.sync(this.state),this.markCookieDirty()}async handleMatchSystemTime(){const e=new Date,t=e.getHours()+e.getMinutes()/60+e.getSeconds()/3600;this.state.timeOfDay.hours=Ye(t),this.state.timeOfDay.matchedSystemTime=!0,this.state.timeOfDay.isFetchingSolar=!0,this.lighting.applyTimeOfDay(this.state.timeOfDay.hours,!0),this.hud.sync(this.state);try{const i=await No();this.state.timeOfDay.sunriseHour=i.sunriseHour,this.state.timeOfDay.sunsetHour=i.sunsetHour,this.state.timeOfDay.locationLabel=i.locationLabel,this.lighting.setSolarSchedule(i),this.hud.showToast(`Matched ${he(this.state.timeOfDay.hours)} • Sunrise ${he(i.sunriseHour)}, Sunset ${he(i.sunsetHour)}`)}catch{this.hud.showToast(`Matched system time (${he(this.state.timeOfDay.hours)})`)}finally{this.state.timeOfDay.isFetchingSolar=!1,this.hud.sync(this.state),this.persistCookieNow()}}async unlockAudio(){await this.audio.unlock()&&!this.state.audioUnlocked&&(this.state.audioUnlocked=!0,this.hud.sync(this.state))}handleAddWood(e){this.pendingDropFromHand=!0,this.sim.addWood(e),this.hud.sync(this.state),this.markCookieDirty()}handleAddPaper(){this.foreground.triggerGesture("toss"),this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ);const e=this.sim.metrics.phase!=="extinguished";this.props3D.spawnWastePapers(this.foreground.handWorldAnchor,this.fireCenterVec2,e),this.sim.addWastePaper(),e&&(this.particles.triggerSparkBurst(.65),this.particles.triggerAshBurst(2.2))}handleAddKerosene(){this.foreground.triggerGesture("pour"),this.props3D.triggerKerosenePour(),this.sim.addKerosene(),this.sim.metrics.phase!=="extinguished"&&this.particles.triggerSparkBurst(1.4)}setMode(e){this.state.mode=e,e!=="blowpipe"&&this.setBlowing(!1);const t=e==="move_wood";this.cameraCtrl.setTemporarilyPaused(t),this.moveCtrl.setEnabled(t),this.bus.emit("mode:changed",{mode:e}),this.hud.sync(this.state)}setBlowing(e){this.state.isBlowing=e,this.sim.setBlowing(e)}handlePutOffFire(){this.setMode("idle"),this.props3D.triggerWaterBucket(),window.setTimeout(()=>{this.particles.triggerWaterSplash(),this.sim.extinguishWithWater(),this.hud.sync(this.state),this.persistCookieNow()},280)}handleRelightFire(){this.sim.canRelight()&&(this.setMode("idle"),this.sim.startRelight(),this.hud.sync(this.state),this.markCookieDirty())}toggleCameraOrbit(){const e=!this.state.cameraOrbitEnabled;this.state.cameraOrbitEnabled=e,this.cameraCtrl.setOrbitEnabled(e),this.bus.emit("camera:orbit_toggled",{enabled:e}),this.hud.sync(this.state),this.hud.showToast(e?"3D Orbit unlocked — swipe to rotate & zoom":"Camera angle locked",1800),this.persistCookieNow()}setBurnSpeed(e){this.state.burnSpeed=e,this.sim.setBurnSpeed(e),this.hud.sync(this.state),this.persistCookieNow()}updateSoundMixer(e){const t=e.radio.enabled!==this.state.sound.radio.enabled;this.state.sound=e,this.audio.updateMixer(e),this.radioPlayer.setVolumes(e.radio.volume,e.radio.enabled,e.masterVolume,e.masterMuted),t&&(this.state.radio.isOn=e.radio.enabled,this.radioProp.getPowerKnobWorldPos(this.knobPosScratch),this.foreground.triggerLeftRadioGesture(this.knobPosScratch,()=>{this.radioProp.setPower(e.radio.enabled),this.radioPlayer.setPower(e.radio.enabled,!0)})),this.bus.emit("sound:updated",{}),this.hud.sync(this.state),this.markCookieDirty()}onKeyDown=e=>{e.code==="Space"&&this.state.mode==="blowpipe"&&!e.repeat&&(e.preventDefault(),this.setBlowing(!0))};onKeyUp=e=>{e.code==="Space"&&this.state.mode==="blowpipe"&&this.setBlowing(!1)};onResize=()=>{const e=window.innerWidth,t=window.innerHeight;this.state.isPortrait=t>e,this.renderer.setSize(e,t,!1),this.cameraCtrl.resize(e,t),this.composer&&this.composer.setSize(e,t),this.gtaoPass&&this.gtaoPass.setSize(e,t),this.bloomPass&&this.bloomPass.setSize(e,t)};startLoop(){this.clock.start();const e=[this.particles.group,this.volumetricLight.group],t=()=>{if(this.rafId=requestAnimationFrame(t),typeof document<"u"&&document.hidden){this.clock.getDelta();return}const i=Math.min(this.clock.getDelta(),.05),s=this.clock.elapsedTime;this.frameCounter++,this.state.timeOfDay.hours=Ye(this.state.timeOfDay.hours+i/3600);const o=this.wind.update(i);this.state.wind=o,this.sim.update(i,o.strength),this.state.metrics={...this.sim.metrics},this.tvRemote.update(i),this.cameraCtrl.update(i,s),this.lighting.update(s,this.sim.metrics,this.state.timeOfDay.hours);const n=this.lighting.celestial;this.renderer.toneMappingExposure=L.lerp(1.18,1,n.dayFactor),this.gtaoPass&&(this.gtaoPass.blendIntensity=Math.min(.62,.34*n.aoMultiplier)),this.river.update(s,this.lighting.currentFirePos,this.lighting.currentEffectiveIntensity,this.lighting.currentFireColor,n.dominantDir,n.dominantColor,n.skyHorizonColor,n.skyZenithColor,n.dominantIntensity),this.volumetricLight.update(s,this.lighting.currentFirePos,this.lighting.currentFireColor,this.sim.metrics,o,n.dominantDir,n.dominantColor,n.dominantIntensity),this.foreground.update(i,s,this.sim.metrics,this.state.mode,this.state.isBlowing,this.moveCtrl.isDraggingWood(),this.cameraCtrl.camera.position),this.radioProp.update(i,s,this.state.radio.status==="playing"),this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ),this.props3D.update(i,s,this.state.mode==="blowpipe",this.state.isBlowing,this.fireCenterVec2,this.foreground.handWorldAnchor),this.flameRig.update(i,s,this.sim.metrics,o,this.props3D.blowDirXZ),this.woodSystem.syncAndUpdate(this.sim.woods,this.sim.metrics,s,i,this.pendingDropFromHand?this.foreground.handWorldAnchor:void 0),this.pendingDropFromHand=!1,this.particles.update(i,s,this.sim.metrics,o,this.sim.getSpeciesSparkFactor()),this.audio.update(i,s,this.sim.metrics,o,this.sim.getSpeciesCrackleFactor(),this.state.isBlowing),this.river.renderPlanarReflection(this.renderer,this.scene,this.cameraCtrl.camera,e),this.quality.shadowUpdateSkipFrames>1&&(this.renderer.shadowMap.needsUpdate=this.frameCounter%this.quality.shadowUpdateSkipFrames===0),this.composer?this.composer.render():this.renderer.render(this.scene,this.cameraCtrl.camera),s-this.lastHudSync>.12&&(this.lastHudSync=s,this.hud.sync(this.state)),s-this.lastCookieSave>(this.cookieDirty?2:12)&&(this.lastCookieSave=s,this.persistCookieNow())};t()}getDiagnostics(){const e=this.foreground.getBodyMotionTelemetry();return{fullBodyLoaded:e.fullBodyLoaded,boneCount:e.boneCount,headVisible:e.headVisible,hdHandLoaded:this.foreground.hdHandLoaded,rightHandLoaded:this.foreground.rightHandLoaded,radioLoaded:this.radioProp.loaded,radioOn:this.state.radio.isOn,stationIndex:this.state.radio.stationIndex,timeOfDayHours:this.state.timeOfDay.hours,dayFactor:this.lighting.celestial.dayFactor,nightSkyVisibility:this.lighting.celestial.nightSkyVisibility,moonVisible:this.lighting.celestial.moonVisible,campfireScanLoaded:this.flameRig.campfireScanLoaded,loadedWoodGlbs:[...this.woodSystem.loadedGlbSpecies],activeAshParticles:this.particles.getActiveAshParticleCount(),activeSparkParticles:this.particles.getActiveSparkParticleCount(),hasHdriEnvironment:this.lighting.hasHdriEnvironment,hasPlanarReflection:this.river.planarReflectionActive,hasVolumetricLight:this.volumetricLight.group.children.length>=3,hasAmbientOcclusion:this.environment.contactAoMeshCount>0||this.gtaoPass!==null,softShadowsEnabled:this.renderer.shadowMap.enabled&&this.renderer.shadowMap.type===Ti,cameraOrbitUnlocked:this.state.cameraOrbitEnabled,moveWoodActive:this.moveCtrl.isEnabled(),tvMode:this.tvRemote.isTvMode,tvNavMode:this.tvRemote.getMode(),tvLastFocusKey:this.tvRemote.getLastFocusKey(),phase:this.sim.metrics.phase,intensity:this.sim.metrics.intensity}}setOrbitPoseForInspection(e,t){this.state.cameraOrbitEnabled||this.toggleCameraOrbit(),this.cameraCtrl.camera.position.set(...e),this.cameraCtrl.controls.target.set(...t),this.cameraCtrl.controls.update()}exposeDebugHandle(){window.__BONFIRE_APP__=this}dispose(){cancelAnimationFrame(this.rafId),this.persistCookieNow(),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("beforeunload",this.persistCookieNow),document.removeEventListener("visibilitychange",this.onVisibilityChange),this.canvas.removeEventListener("pointerdown",this.onCanvasPointerDown),this.canvas.removeEventListener("pointerup",this.onCanvasPointerUp),this.cameraCtrl.controls.removeEventListener("end",this.onOrbitEnd),this.moveCtrl.dispose(),this.tvRemote.dispose(),this.cameraCtrl.dispose(),this.audio.dispose(),this.radioPlayer.dispose(),this.flameRig.dispose(),this.woodSystem.dispose(),this.particles.dispose(),this.environment.dispose(),this.river.dispose(),this.volumetricLight.dispose(),this.lighting.dispose(),this.foreground.dispose(),this.radioProp.dispose(),this.props3D.dispose(),this.textures.dispose(),this.gtaoPass?.dispose(),this.renderer.dispose()}}const fs=document.getElementById("bonfire-canvas"),gs=document.getElementById("hud-root");if(!fs||!gs)throw new Error("BonfireApp mount points (#bonfire-canvas, #hud-root) not found.");new Ya(fs,gs);
