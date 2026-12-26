import{E as C,Y as Wt,z as nt,ai as qe,at as $,ay as Ue,V as k,az as Ve,aA as We,as as Ot,aB as At,C as S,f as v,aq as be,x as st,aC as Ht,a7 as qt,aD as Ut,aE as Nt,aF as Xt,aG as Zt,aH as Rt,aI as jt,aJ as Yt,aK as Kt,Q as ue,am as ye,i as Qt,S as $t,aL as Jt,r as Ne,R as Xe,o as ne,aM as ei,aN as we,aO as ve,aP as ct,aQ as ti,aR as Ft,X as U,W as ii,U as D,aS as si,aT as zt,aU as rt,aV as oi,D as ai,P as Oe,aW as ge,v as _,aX as Bt,aY as ie,I as Se,O as Qe,w as Ze,aZ as Dt,a_ as ot,ac as ni,g as ri,ar as ce,a$ as Et,aa as je,B as $e,K as li,b0 as hi,b1 as at,b2 as ci,b3 as ut,b4 as dt,b5 as ui,b6 as di,b7 as mi,b8 as pi}from"./three-KX5xOFXy.js";import{G as Ke,c as me,u as fi}from"./particles-DbI-Wsbn.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();const He={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Me{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const gi=new Wt(-1,1,1,-1,0,1);class vi extends nt{constructor(){super(),this.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qe([0,2,0,0,2,0],2))}}const bi=new vi;class lt{constructor(e){this._mesh=new C(bi,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gi)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class wi extends Me{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof $?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ue.clone(e.uniforms),this.material=new $({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new lt(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mt extends Me{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,l;this.inverse?(a=0,l=1):(a=1,l=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(l),o.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class yi extends Me{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xi{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new k);this._width=i.width,this._height=i.height,t=new Ve(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wi(He),this.copyPass.material.blending=Ot,this.clock=new At}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const l=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}mt!==void 0&&(a instanceof mt?i=!0:a instanceof yi&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new k);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Mi extends Me{constructor(e,t,i=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new S}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Si={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new S(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xe extends Me{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new k(e.x,e.y):new k(256,256),this.clearColor=new S(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ve(o,a,{type:We}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let n=0;n<this.nMips;n++){const c=new Ve(o,a,{type:We});c.texture.name="UnrealBloomPass.h"+n,c.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(c);const u=new Ve(o,a,{type:We});u.texture.name="UnrealBloomPass.v"+n,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),o=Math.round(o/2),a=Math.round(a/2)}const l=Si;this.highPassUniforms=Ue.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const r=[6,10,14,18,22];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let n=0;n<this.nMips;n++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(r[n])),this.separableBlurMaterials[n].uniforms.invSize.value=new k(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1),new v(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ue.clone(He.uniforms),this.blendMaterial=new $({uniforms:this.copyUniforms,vertexShader:He.vertexShader,fragmentShader:He.fragmentShader,premultipliedAlpha:!0,blending:be,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new S,this._oldClearAlpha=1,this._basic=new st,this._fsQuad=new lt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,s),this.renderTargetsVertical[o].setSize(i,s),this.separableBlurMaterials[o].uniforms.invSize.value=new k(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let r=0;r<this.nMips;r++)this._fsQuad.material=this.separableBlurMaterials[r],this.separableBlurMaterials[r].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[r].uniforms.direction.value=xe.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[r]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[r].uniforms.colorTexture.value=this.renderTargetsHorizontal[r].texture,this.separableBlurMaterials[r].uniforms.direction.value=xe.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[r]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[r];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(i*i))/i);return new $({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new k(.5,.5)},direction:{value:new k(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new $({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}xe.BlurDirectionX=new k(1,0);xe.BlurDirectionY=new k(0,1);const ze={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ti extends Me{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ue.clone(ze.uniforms),this.material=new Ht({name:ze.name,uniforms:this.uniforms,vertexShader:ze.vertexShader,fragmentShader:ze.fragmentShader}),this._fsQuad=new lt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jt?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yt?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Kt&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Pi{listeners=new Map;on(e,t){let i=this.listeners.get(e);return i||(i=new Set,this.listeners.set(e,i)),i.add(t),()=>{i?.delete(t)}}emit(e,t){const i=this.listeners.get(e);if(i)for(const s of i)s(t)}clear(){this.listeners.clear()}}const ki={high:{tier:"high",maxPixelRatio:2,shadowMapSize:1024,fireSliceSpacing:.045,secondaryFireVolumes:2,particleMultiplier:1,enableBloom:!0,bloomStrength:.42,waterSegments:96,rockDetail:3,leafCount:160},medium:{tier:"medium",maxPixelRatio:1.5,shadowMapSize:512,fireSliceSpacing:.06,secondaryFireVolumes:2,particleMultiplier:.75,enableBloom:!0,bloomStrength:.36,waterSegments:64,rockDetail:2,leafCount:110},mobile:{tier:"mobile",maxPixelRatio:1.35,shadowMapSize:512,fireSliceSpacing:.075,secondaryFireVolumes:1,particleMultiplier:.55,enableBloom:!0,bloomStrength:.32,waterSegments:48,rockDetail:2,leafCount:75}};function _i(){if(typeof window>"u")return{isMobile:!1,isPortrait:!1,tier:"high"};const f=navigator.userAgent||"",e=window.matchMedia?.("(pointer: coarse)")?.matches??!1,t=Math.min(window.innerWidth,window.innerHeight)<768,i=/Android|iPhone|iPad|iPod|Mobile/i.test(f)||e&&t,s=window.innerHeight>window.innerWidth,o=navigator.hardwareConcurrency||4,a=navigator.deviceMemory??8;let l="high";return(i||a<=4||o<=4)&&(l=i?"mobile":"medium"),{isMobile:i,isPortrait:s,tier:l}}function Ci(f){return ki[f]}function Ai(f){const e=_i(),t={masterMuted:!1,masterVolume:.85,fire:{enabled:!0,volume:.9},river:{enabled:!0,volume:.58},wind:{enabled:!0,volume:.45},nature:{enabled:!0,volume:.42}};return{metrics:{phase:"burning",intensity:.86,emberHeat:.78,keroseneFuel:0,paperFlare:0,blowBoost:0,steamLevel:0,smokeLevel:.25,ashLevel:.22,fireCenterX:0,fireCenterZ:0,fireSpreadX:.35,fireSpreadZ:.35,pilePeakY:.25,sideHotspots:[],freshFuelSurge:0,activeWoodCount:6,sideRockWoodCount:0,fuelRemaining:1},wind:{dirX:.35,dirZ:-.2,strength:.28,pan:.1},burnSpeed:1,mode:"idle",cameraOrbitEnabled:!1,qualityTier:e.tier,isPortrait:e.isPortrait,isMobile:e.isMobile,isBlowing:!1,sound:t,audioUnlocked:!1,activeRelightStep:null,...f}}function Z(f){const e=typeof import.meta<"u"&&"/campfire/"||"/";return`${e.endsWith("/")?e:`${e}/`}${f.replace(/^\/+/,"")}`}const q={sticks:{id:"sticks",name:"Dry Twigs",subtitle:"Fast ignition • High crackle",thumbnail:Z("thumbnails/sticks.webp"),baseBurnSeconds:240,heatOutput:.65,ignitionRate:.96,crackleFactor:1.5,sparkFactor:1.25,mass:.35,radius:.024,length:.44,barkColor:"#5c4430",barkAccent:"#7b5f43",innerColor:"#c9a679",barkRoughness:.92,isCluster:!0},birch:{id:"birch",name:"Split Birch",subtitle:"Bright flame • Papery bark",thumbnail:Z("thumbnails/birch.webp"),baseBurnSeconds:510,heatOutput:1.15,ignitionRate:.78,crackleFactor:1.2,sparkFactor:1.1,mass:1.45,radius:.056,length:.56,barkColor:"#c4bfb6",barkAccent:"#3d3733",innerColor:"#d9bc92",barkRoughness:.82},oak:{id:"oak",name:"Seasoned Oak",subtitle:"10 min burn • Deep embers",thumbnail:Z("thumbnails/oak.webp"),baseBurnSeconds:600,heatOutput:1.32,ignitionRate:.52,crackleFactor:.85,sparkFactor:.75,mass:2.6,radius:.072,length:.62,barkColor:"#4e3b2b",barkAccent:"#32251b",innerColor:"#b5885b",barkRoughness:.94},pine:{id:"pine",name:"Resinous Pine",subtitle:"Sap pops • High sparks",thumbnail:Z("thumbnails/pine.webp"),baseBurnSeconds:480,heatOutput:1.24,ignitionRate:.84,crackleFactor:1.8,sparkFactor:1.9,mass:1.7,radius:.062,length:.58,barkColor:"#69462f",barkAccent:"#42291a",innerColor:"#d6ae76",barkRoughness:.88},driftwood:{id:"driftwood",name:"River Driftwood",subtitle:"Slow burn • Rich coals",thumbnail:Z("thumbnails/driftwood.webp"),baseBurnSeconds:660,heatOutput:.98,ignitionRate:.45,crackleFactor:.95,sparkFactor:.9,mass:1.95,radius:.064,length:.64,barkColor:"#7b756c",barkAccent:"#524e47",innerColor:"#9e9282",barkRoughness:.96}},Ri=[q.sticks,q.birch,q.oak,q.pine,q.driftwood],Fi=[.5,1,2,5,10,30],zi=[{x:-.52,y:.06,z:.18,rx:.33,ry:.2,rz:.27},{x:-.88,y:.1,z:-.08,rx:.37,ry:.23,rz:.32},{x:.58,y:.08,z:.14,rx:.35,ry:.22,rz:.3},{x:.54,y:.14,z:-.34,rx:.31,ry:.24,rz:.27},{x:.04,y:.02,z:-.56,rx:.27,ry:.14,rz:.21},{x:-.46,y:.09,z:-.44,rx:.29,ry:.2,rz:.25},{x:-.38,y:.22,z:-.4,rx:.36,ry:.11,rz:.14}],Bi=-9.81,Je=3,Di=6,Ei=.965,Li=.88,Ii=.82,Gi=.72,Vi=.018,Wi=.08,Oi=.0045,pt=.16,Q=new v,he=new v,ft=new v,gt=new v,vt=new v,bt=new v,Be=new v,et=new v,F=new v,N=new v,ee=new v,wt=new v,yt=new v,De=new v,te=new v,xt=new v,H=new ue,Mt=new ue,Te=new ue,Ee=new ye;function Hi(f,e,t,i,s,o){const a=e.x-f.x,l=e.y-f.y,r=e.z-f.z,h=i.x-t.x,n=i.y-t.y,c=i.z-t.z,u=f.x-t.x,d=f.y-t.y,m=f.z-t.z,p=a*a+l*l+r*r,g=h*h+n*n+c*c,x=h*u+n*d+c*m;let M=0,y=0;if(p<=1e-8&&g<=1e-8)return s.copy(f),o.copy(t),s.distanceTo(o);if(p<=1e-8)y=Math.max(0,Math.min(1,x/g));else{const b=a*u+l*d+r*m;if(g<=1e-8)M=Math.max(0,Math.min(1,-b/p));else{const T=a*h+l*n+r*c,P=p*g-T*T;M=P!==0?Math.max(0,Math.min(1,(T*x-b*g)/P)):0,y=(T*M+x)/g,y<0?(y=0,M=Math.max(0,Math.min(1,-b/p))):y>1&&(y=1,M=Math.max(0,Math.min(1,(T-b)/p)))}}return s.set(f.x+a*M,f.y+l*M,f.z+r*M),o.set(t.x+h*y,t.y+n*y,t.z+c*y),s.distanceTo(o)}function St(f,e){const t=Math.hypot(f,e);let i=0;if(t<.48){const o=1-t/.48;i=.025+o*o*.055}else t<.72&&(i=-.02*(1-(t-.48)/.24));const s=-.68+Math.sin(f*1.15)*.18+Math.cos(f*2.7)*.09;if(e<s){const o=Math.min(1,(s-e)/.72);i-=o*o*.48}return e>.9&&(i+=(e-.9)*.06),i}function Re(f){const e=q[f.speciesId],t=1-Math.max(0,f.burnProgress-.3)*.5,i=1-f.burnProgress*.18,s=Math.max(.016,e.radius*(e.isCluster?1.45:1)*t),o=Math.max(.08,e.length*.5*i-s*.5),a=Math.max(.15,e.mass*(1-f.burnProgress*.75)),l=o*2,r=1/12*a*(3*s*s+l*l);return{radius:s,halfLen:o,invMass:1/a,invInertia:1/Math.max(.002,r)}}class qi{sleepCounters=new Map;awakeContactCounters=new Map;wakeAll(e){for(const t of e)t.isDiscarded||(t.isSleeping=!1,this.sleepCounters.set(t.id,0),this.awakeContactCounters.set(t.id,0))}wakeNear(e,t,i,s,o=.85){for(const a of e){if(a.isDiscarded)continue;Math.hypot(a.position.x-t,a.position.y-i,a.position.z-s)<=o&&(a.isSleeping=!1,this.sleepCounters.set(a.id,0),this.awakeContactCounters.set(a.id,0))}}forceSleepAll(e){for(const t of e)t.isDiscarded||t.isGrabbed||(t.isSleeping=!0,t.velocity.x=t.velocity.y=t.velocity.z=0,t.angularVelocity.x=t.angularVelocity.y=t.angularVelocity.z=0,this.sleepCounters.set(t.id,20),this.awakeContactCounters.set(t.id,0))}getStackHeightAt(e,t,i,s=.34){let o=St(t,i)+.04;for(const a of e){if(a.isDiscarded||a.isGrabbed)continue;if(Math.hypot(a.position.x-t,a.position.z-i)<=s){const r=Re(a),h=a.position.y+r.radius+r.halfLen*.45;h>o&&(o=h)}}return o}step(e,t,i,s){const o=e.filter(r=>!r.isDiscarded&&r.burnProgress<1);if(o.length===0)return;const a=Math.min(t,.05)/Je,l=new Set;for(let r=0;r<Je;r++){for(const n of o){if(n.isGrabbed||n.isSleeping)continue;n.velocity.y+=Bi*a,n.velocity.x=Math.max(-6,Math.min(6,n.velocity.x)),n.velocity.y=Math.max(-8,Math.min(6,n.velocity.y)),n.velocity.z=Math.max(-6,Math.min(6,n.velocity.z)),n.position.x+=n.velocity.x*a,n.position.y+=n.velocity.y*a,n.position.z+=n.velocity.z*a;const c=Math.max(-10,Math.min(10,n.angularVelocity.x)),u=Math.max(-10,Math.min(10,n.angularVelocity.y)),d=Math.max(-10,Math.min(10,n.angularVelocity.z));H.set(n.quaternion.x,n.quaternion.y,n.quaternion.z,n.quaternion.w),Te.set(c*a*.5,u*a*.5,d*a*.5,0).multiply(H),H.x+=Te.x,H.y+=Te.y,H.z+=Te.z,H.w+=Te.w,H.normalize(),n.quaternion.x=H.x,n.quaternion.y=H.y,n.quaternion.z=H.z,n.quaternion.w=H.w}const h=new Set;if(r===Je-1)for(const n of o)!n.isSleeping&&!n.isGrabbed&&(n.isOnSideRock=!1);for(let n=0;n<Di;n++){for(let c=0;c<o.length;c++){const u=o[c],d=Re(u);H.set(u.quaternion.x,u.quaternion.y,u.quaternion.z,u.quaternion.w),Q.set(0,1,0).applyQuaternion(H),ft.set(u.position.x-Q.x*d.halfLen,u.position.y-Q.y*d.halfLen,u.position.z-Q.z*d.halfLen),gt.set(u.position.x+Q.x*d.halfLen,u.position.y+Q.y*d.halfLen,u.position.z+Q.z*d.halfLen);for(let m=c+1;m<o.length;m++){const p=o[m];if(u.isSleeping&&p.isSleeping||u.isGrabbed&&p.isGrabbed)continue;const g=Re(p),x=d.halfLen+d.radius+g.halfLen+g.radius,M=u.position.x-p.position.x,y=u.position.y-p.position.y,b=u.position.z-p.position.z;if(M*M+y*y+b*b>x*x)continue;Mt.set(p.quaternion.x,p.quaternion.y,p.quaternion.z,p.quaternion.w),he.set(0,1,0).applyQuaternion(Mt),vt.set(p.position.x-he.x*g.halfLen,p.position.y-he.y*g.halfLen,p.position.z-he.z*g.halfLen),bt.set(p.position.x+he.x*g.halfLen,p.position.y+he.y*g.halfLen,p.position.z+he.z*g.halfLen);const T=Hi(ft,gt,vt,bt,Be,et),P=d.radius+g.radius;if(T<P){const z=P-T;T>1e-5?F.subVectors(Be,et).multiplyScalar(1/T):F.set((c-m)*.15,1,.08).normalize();const B=u.isGrabbed?0:d.invMass,E=p.isGrabbed?0:g.invMass;if(B+E<=0)continue;const se=u.velocity.x*u.velocity.x+u.velocity.y*u.velocity.y+u.velocity.z*u.velocity.z,J=p.velocity.x*p.velocity.x+p.velocity.y*p.velocity.y+p.velocity.z*p.velocity.z;u.isSleeping&&!p.isSleeping&&J>pt?(u.isSleeping=!1,this.sleepCounters.set(u.id,0)):p.isSleeping&&!u.isSleeping&&se>pt&&(p.isSleeping=!1,this.sleepCounters.set(p.id,0));const I=u.isGrabbed||u.isSleeping?0:B,w=p.isGrabbed||p.isSleeping?0:E,G=I+w;if(G<=0)continue;h.add(u.id),h.add(p.id);const R=Math.max(0,z-Oi)*.62/G;u.position.x+=F.x*R*I,u.position.y+=F.y*R*I,u.position.z+=F.z*R*I,p.position.x-=F.x*R*w,p.position.y-=F.y*R*w,p.position.z-=F.z*R*w,N.subVectors(Be,new v(u.position.x,u.position.y,u.position.z)),ee.subVectors(et,new v(p.position.x,p.position.y,p.position.z)),wt.set(u.velocity.x+(u.angularVelocity.y*N.z-u.angularVelocity.z*N.y),u.velocity.y+(u.angularVelocity.z*N.x-u.angularVelocity.x*N.z),u.velocity.z+(u.angularVelocity.x*N.y-u.angularVelocity.y*N.x)),yt.set(p.velocity.x+(p.angularVelocity.y*ee.z-p.angularVelocity.z*ee.y),p.velocity.y+(p.angularVelocity.z*ee.x-p.angularVelocity.x*ee.z),p.velocity.z+(p.angularVelocity.x*ee.y-p.angularVelocity.y*ee.x)),De.subVectors(wt,yt);const O=De.dot(F);if(O<0){n===0&&-O>.5&&i&&!l.has(u.id)&&(l.add(u.id),i({woodId:u.id,speciesId:u.speciesId,speed:-O,pan:Math.max(-.75,Math.min(.75,Be.x*1.1)),onRock:!1}));const K=I>0?d.invInertia:0,V=w>0?g.invInertia:0,ae=xt.copy(N).cross(F).lengthSq()*K,de=xt.copy(ee).cross(F).lengthSq()*V,j=-(1+(-O>1.35?.1:0))*O/(G+ae+de);this.applyImpulse(u,F.x*j,F.y*j,F.z*j,N,I,K),this.applyImpulse(p,-F.x*j,-F.y*j,-F.z*j,ee,w,V),te.copy(De).addScaledVector(F,-O);const oe=te.length();if(oe>1e-4){te.multiplyScalar(1/oe);const re=De.dot(te),le=oe>.22?.48:.92,Y=Math.max(-j*le,Math.min(j*le,-re/(G+(ae+de)*.5)));this.applyImpulse(u,te.x*Y,te.y*Y,te.z*Y,N,I,K),this.applyImpulse(p,-te.x*Y,-te.y*Y,-te.z*Y,ee,w,V)}}}}}for(const c of o){if(c.isGrabbed||c.isSleeping)continue;const u=Re(c);H.set(c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w),Q.set(0,1,0).applyQuaternion(H);const d=[-u.halfLen,0,u.halfLen];for(const m of d){const p=c.position.x+Q.x*m,g=c.position.y+Q.y*m,x=c.position.z+Q.z*m,M=St(p,x)+u.radius;if(g<M){h.add(c.id);const y=M-g;c.position.y+=y*.96,N.set(p-c.position.x,g-c.position.y,x-c.position.z),this.resolveStaticContact(c,0,1,0,N,u.invMass,u.invInertia,.94,n===0?i:void 0,l,!1)}for(const y of zi){const b=(p-y.x)/(y.rx+u.radius),T=(g-y.y)/(y.ry+u.radius),P=(x-y.z)/(y.rz+u.radius),z=b*b+T*T+P*P;if(z<1&&z>1e-6){h.add(c.id);const B=Math.sqrt(z);F.set(b/(y.rx+u.radius),T/(y.ry+u.radius),P/(y.rz+u.radius)).normalize();const E=(1-B)*Math.min(y.rx,y.ry,y.rz);c.position.x+=F.x*E*.72,c.position.y+=F.y*E*.72,c.position.z+=F.z*E*.72,F.y>.25&&Math.hypot(c.position.x,c.position.z)>.36&&(c.isOnSideRock=!0),N.set(p-c.position.x,g-c.position.y,x-c.position.z),this.resolveStaticContact(c,F.x,F.y,F.z,N,u.invMass,u.invInertia,.9,n===0?i:void 0,l,!0)}}}c.position.z>.72&&(c.position.z=.72,c.velocity.z>0&&(c.velocity.z*=-.2)),c.position.z<-1.15&&!c.isDiscarded&&(c.isDiscarded=!0,s?.(c))}}for(const n of o){if(n.isGrabbed||n.isSleeping||n.isDiscarded)continue;const c=n.velocity.x*n.velocity.x+n.velocity.y*n.velocity.y+n.velocity.z*n.velocity.z,u=n.angularVelocity.x*n.angularVelocity.x+n.angularVelocity.y*n.angularVelocity.y+n.angularVelocity.z*n.angularVelocity.z,d=h.has(n.id),m=c<.035&&u<.16;let p=m?Ii:Ei,g=m?Gi:Li;d&&m&&(p=.72,g=.6),n.velocity.x*=p,n.velocity.y*=p,n.velocity.z*=p,n.angularVelocity.x*=g,n.angularVelocity.y*=g,n.angularVelocity.z*=g;const x=n.velocity.x*n.velocity.x+n.velocity.y*n.velocity.y+n.velocity.z*n.velocity.z,M=n.angularVelocity.x*n.angularVelocity.x+n.angularVelocity.y*n.angularVelocity.y+n.angularVelocity.z*n.angularVelocity.z;if(d&&x<.1){const y=(this.awakeContactCounters.get(n.id)??0)+1;if(this.awakeContactCounters.set(n.id,y),y>90&&(n.velocity.x*=.65,n.velocity.y*=.65,n.velocity.z*=.65,n.angularVelocity.x*=.55,n.angularVelocity.y*=.55,n.angularVelocity.z*=.55),y>=180){n.isSleeping=!0,n.velocity.x=n.velocity.y=n.velocity.z=0,n.angularVelocity.x=n.angularVelocity.y=n.angularVelocity.z=0,this.sleepCounters.set(n.id,12),this.awakeContactCounters.set(n.id,0);continue}}else d||this.awakeContactCounters.set(n.id,0);if(x<Vi&&M<Wi&&d){const y=(this.sleepCounters.get(n.id)??0)+1;this.sleepCounters.set(n.id,y),y>=10&&(n.isSleeping=!0,n.velocity.x=n.velocity.y=n.velocity.z=0,n.angularVelocity.x=n.angularVelocity.y=n.angularVelocity.z=0,this.awakeContactCounters.set(n.id,0))}else this.sleepCounters.set(n.id,0)}}for(const r of o)H.set(r.quaternion.x,r.quaternion.y,r.quaternion.z,r.quaternion.w),Ee.setFromQuaternion(H),r.rotation.x=Ee.x,r.rotation.y=Ee.y,r.rotation.z=Ee.z}applyImpulse(e,t,i,s,o,a,l){a<=0||(e.velocity.x+=t*a,e.velocity.y+=i*a,e.velocity.z+=s*a,e.angularVelocity.x+=(o.y*s-o.z*i)*l*.7,e.angularVelocity.y+=(o.z*t-o.x*s)*l*.7,e.angularVelocity.z+=(o.x*i-o.y*t)*l*.7)}resolveStaticContact(e,t,i,s,o,a,l,r,h,n,c){const u=e.velocity.x+(e.angularVelocity.y*o.z-e.angularVelocity.z*o.y),d=e.velocity.y+(e.angularVelocity.z*o.x-e.angularVelocity.x*o.z),m=e.velocity.z+(e.angularVelocity.x*o.y-e.angularVelocity.y*o.x),p=u*t+d*i+m*s;if(p>=0)return;h&&-p>.5&&!n.has(e.id)&&(n.add(e.id),h({woodId:e.id,speciesId:e.speciesId,speed:-p,pan:Math.max(-.8,Math.min(.8,e.position.x*1.1)),onRock:c}));const g=o.y*s-o.z*i,x=o.z*t-o.x*s,M=o.x*i-o.y*t,y=g*g+x*x+M*M,T=-(1+(-p>1.35?.08:0))*p/(a+y*l);this.applyImpulse(e,t*T,i*T,s*T,o,a,l);const P=u-t*p,z=d-i*p,B=m-s*p,E=Math.hypot(P,z,B);if(E>1e-4){const W=1/E,se=P*W,J=z*W,I=B*W,w=u*se+d*J+m*I,G=E>.25?Math.min(r,.52):r,R=Math.max(-T*G,Math.min(T*G,-w/(a+y*l*.5)));this.applyImpulse(e,se*R,J*R,I*R,o,a,l)}}}const Tt=26,Ui=.85;let Ni=1;const Le=[{atSeconds:.35,action:"add_sticks",label:"Placing dry kindling..."},{atSeconds:1.45,action:"add_sticks",label:"Stacking dry twigs..."},{atSeconds:2.6,action:"add_birch",label:"Leaning split birch log..."},{atSeconds:3.85,action:"add_oak",label:"Adding seasoned oak..."},{atSeconds:5,action:"strike_match",label:"Striking a matchstick..."},{atSeconds:6.1,action:"ignite",label:"Tossing lit match into kindling..."},{atSeconds:7.4,action:"complete",label:"Fire rekindled"}],Pt=new ye,Pe=new ue;class Xi{constructor(e,t=Math.random){this.bus=e,this.rng=t,this.metrics={phase:"burning",intensity:.85,emberHeat:.8,keroseneFuel:0,paperFlare:0,blowBoost:0,steamLevel:0,smokeLevel:.24,ashLevel:.22,fireCenterX:0,fireCenterZ:0,fireSpreadX:.35,fireSpreadZ:.35,pilePeakY:.24,sideHotspots:[],freshFuelSurge:0,activeWoodCount:0,sideRockWoodCount:0,fuelRemaining:1},this.seedInitialCampfire()}woods=[];metrics;physics=new qi;burnSpeed=1;isBlowing=!1;relightElapsed=0;relightStepIndex=0;rng;lastImpactAudioAt=0;makeWoodState(e,t,i,s,o,a=0,l=0){return Pt.set(i.x,i.y,i.z),Pe.setFromEuler(Pt),{id:`wood_${Ni++}`,speciesId:e,burnProgress:a,wetness:0,glowIntensity:l,position:{...t},rotation:{...i},quaternion:{x:Pe.x,y:Pe.y,z:Pe.z,w:Pe.w},velocity:{...s},angularVelocity:{...o},isSleeping:!1,isOnSideRock:!1,isGrabbed:!1,isDiscarded:!1,distanceToCore:Math.hypot(t.x,t.z),seed:this.rng()*100}}seedInitialCampfire(){this.woods=[];const e=[{species:"oak",x:-.1,y:.14,z:.04,rx:1.48,ry:.35,rz:.42,burn:.16},{species:"driftwood",x:.1,y:.14,z:-.04,rx:1.46,ry:-.45,rz:-.38,burn:.24},{species:"birch",x:.04,y:.28,z:.06,rx:1.38,ry:1.25,rz:.18,burn:.12},{species:"pine",x:-.04,y:.3,z:-.08,rx:1.42,ry:-1.1,rz:-.22,burn:.18},{species:"sticks",x:-.06,y:.42,z:.04,rx:1.32,ry:.8,rz:-.3,burn:.2},{species:"sticks",x:.07,y:.45,z:-.02,rx:1.35,ry:-.7,rz:.28,burn:.18}];for(const t of e)this.woods.push(this.makeWoodState(t.species,{x:t.x,y:t.y,z:t.z},{x:t.rx,y:t.ry,z:t.rz},{x:0,y:0,z:0},{x:0,y:0,z:0},t.burn,.55));for(let t=0;t<120;t++)this.physics.step(this.woods,1/60);this.physics.forceSleepAll(this.woods),this.recomputeWoodAggregates()}canRelight(){return this.metrics.phase==="extinguished"}setBurnSpeed(e){this.burnSpeed=Math.max(.25,Math.min(60,e)),this.bus.emit("burn_speed:changed",{speed:this.burnSpeed})}addWood(e,t){const i=this.getActiveWoods();if(i.length>=Tt){i.sort((y,b)=>b.burnProgress-y.burnProgress);const M=i[0];M.burnProgress=1,M.isDiscarded=!0,this.metrics.ashLevel=Math.min(1,this.metrics.ashLevel+.05),this.physics.wakeNear(this.woods,M.position.x,M.position.y,M.position.z,.7),this.bus.emit("wood:collapsed",{id:M.id,speciesId:M.speciesId})}const s=q[e],o=Math.max(0,(i.length-5)/8),a=this.rng()*Math.PI*2,l=.04+this.rng()*(.16+Math.min(.42,o*.34)),r=t?t.x:this.metrics.fireCenterX*.4+Math.cos(a)*l,h=t?t.z:this.metrics.fireCenterZ*.4+Math.sin(a)*l*.78,n=this.physics.getStackHeightAt(this.woods,r,h,.36),c=t?t.y:Math.min(1.15,n+s.radius+.26),u=this.rng()*Math.PI*2,d=Math.PI*.5+(this.rng()-.5)*.45,m=(this.rng()-.5)*.4,p=t?{x:0,y:0,z:0}:{x:(r-.15)*.4+(this.rng()-.5)*.25,y:-.35,z:-.25+(this.rng()-.5)*.2},g=t?{x:0,y:0,z:0}:{x:(this.rng()-.5)*1.4,y:(this.rng()-.5)*1.8,z:(this.rng()-.5)*1.4},x=this.makeWoodState(e,{x:r,y:c,z:h},{x:d,y:u,z:m},p,g,0,0);if(this.woods.push(x),this.physics.wakeNear(this.woods,r,n,h,.52),this.metrics.phase==="burning"){const M=(.28+s.ignitionRate*.24)*(.75+Math.min(.65,i.length*.05));this.metrics.freshFuelSurge=Math.min(1.1,this.metrics.freshFuelSurge+M),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.06)}else this.metrics.phase==="smoldering"&&this.metrics.emberHeat>.22&&(this.metrics.intensity=Math.min(.55,this.metrics.intensity+.18*s.ignitionRate),this.metrics.freshFuelSurge=Math.min(.7,this.metrics.freshFuelSurge+.25*s.ignitionRate),this.metrics.intensity>.18&&this.transitionPhase("burning"));return this.recomputeWoodAggregates(),this.bus.emit("wood:added",{id:x.id,speciesId:e,impactForce:Math.min(1,.35+s.mass*.25),pan:Math.max(-.6,Math.min(.6,r*1.4))}),x}addWastePaper(){if(this.metrics.phase==="extinguished"){this.bus.emit("paper:added",{count:3}),this.bus.emit("ui:toast",{message:"Paper added to pit — light the fire to ignite it."});return}this.metrics.paperFlare=Math.min(1,this.metrics.paperFlare+.72),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.1),this.metrics.phase==="smoldering"&&(this.metrics.intensity=Math.max(this.metrics.intensity,.42),this.transitionPhase("burning")),this.bus.emit("paper:added",{count:3})}addKerosene(){if(this.metrics.phase==="extinguished"){this.metrics.keroseneFuel=Math.min(1,this.metrics.keroseneFuel+.65),this.bus.emit("kerosene:poured",{amount:.65}),this.bus.emit("ui:toast",{message:"Kerosene soaked into the pit — light the fire carefully!"});return}this.metrics.keroseneFuel=Math.min(1.2,this.metrics.keroseneFuel+.95),this.metrics.intensity=Math.min(1.85,Math.max(this.metrics.intensity+.65,1.35)),this.metrics.emberHeat=Math.min(1,this.metrics.emberHeat+.25),this.metrics.phase==="smoldering"&&this.transitionPhase("burning"),this.bus.emit("kerosene:poured",{amount:1})}setBlowing(e){this.isBlowing!==e&&(this.isBlowing=e,e?this.bus.emit("blow:start",{}):this.bus.emit("blow:stop",{}))}extinguishWithWater(){if(this.metrics.phase==="relighting")return;const e=this.metrics.intensity;this.isBlowing=!1,this.metrics.intensity=0,this.metrics.keroseneFuel=0,this.metrics.paperFlare=0,this.metrics.blowBoost=0,this.metrics.freshFuelSurge=0,this.metrics.sideHotspots=[],this.metrics.emberHeat=Math.min(.04,this.metrics.emberHeat*.05),this.metrics.steamLevel=Math.min(1,.55+e*.5),this.metrics.smokeLevel=.72;for(const t of this.woods)t.isDiscarded||(t.wetness=1,t.glowIntensity=0);this.transitionPhase("extinguished"),this.bus.emit("water:extinguish",{intensityBefore:e})}startRelight(){if(!this.canRelight())return!1;this.relightElapsed=0,this.relightStepIndex=0,this.metrics.steamLevel=Math.min(this.metrics.steamLevel,.15);for(const e of this.woods)e.isDiscarded||(e.wetness=Math.min(e.wetness,.35));return this.transitionPhase("relighting"),this.bus.emit("relight:start",{}),!0}grabWood(e){const t=this.woods.find(i=>i.id===e&&!i.isDiscarded);return t?(t.isGrabbed=!0,t.isSleeping=!1,t.velocity.x=t.velocity.y=t.velocity.z=0,t.angularVelocity.x=t.angularVelocity.y=t.angularVelocity.z=0,this.physics.wakeNear(this.woods,t.position.x,t.position.y,t.position.z,.8),t):null}moveWoodPosition(e,t,i,s,o){const a=this.woods.find(l=>l.id===e&&!l.isDiscarded);a&&(a.position.x=t,a.position.y=i,a.position.z=s,a.distanceToCore=Math.hypot(t-this.metrics.fireCenterX,s-this.metrics.fireCenterZ),this.metrics.phase==="burning"&&o>.15&&(this.metrics.blowBoost=Math.min(.45,this.metrics.blowBoost+o*.04)),o>.25&&this.bus.emit("wood:moved",{id:a.id,speciesId:a.speciesId,speed:o,pan:Math.max(-.85,Math.min(.85,t*1.1))}),this.recomputeWoodAggregates())}releaseWood(e,t){const i=this.woods.find(l=>l.id===e&&!l.isDiscarded);if(!i)return{thrown:!1,intoRiver:!1};i.isGrabbed=!1,i.isSleeping=!1;const s=Math.hypot(i.position.x,i.position.z),o=t?Math.hypot(t.x,t.y,t.z):0;if(s>Ui*1.28||o>2.2){i.isDiscarded=!0,i.glowIntensity=0;const l=t&&t.z<-.5||i.position.z<-.45;return this.physics.wakeAll(this.woods),this.recomputeWoodAggregates(),this.bus.emit("wood:thrown",{id:i.id,speciesId:i.speciesId,intoRiver:l,pan:Math.max(-.9,Math.min(.9,i.position.x*.85))}),{thrown:!0,intoRiver:l}}i.velocity.x=(t?.x??0)*.35,i.velocity.y=Math.min(.5,(t?.y??0)*.2),i.velocity.z=(t?.z??0)*.35,this.physics.wakeNear(this.woods,i.position.x,i.position.y,i.position.z,.8),i.distanceToCore=Math.hypot(i.position.x-this.metrics.fireCenterX,i.position.z-this.metrics.fireCenterZ),this.recomputeWoodAggregates();const a=q[i.speciesId];return this.bus.emit("wood:dropped",{id:i.id,speciesId:i.speciesId,impactForce:Math.min(1,.35+a.mass*.25),pan:Math.max(-.7,Math.min(.7,i.position.x*1.3))}),{thrown:!1,intoRiver:!1}}getActiveWoods(){return this.woods.filter(e=>!e.isDiscarded&&e.burnProgress<1)}getSpeciesCrackleFactor(){const e=this.getActiveWoods();if(e.length===0)return .3;let t=0;for(const i of e){const s=q[i.speciesId],o=Math.max(.15,1-i.burnProgress*.85);t+=s.crackleFactor*o}return t/e.length}getSpeciesSparkFactor(){const e=this.getActiveWoods();if(e.length===0)return .2;let t=0;for(const i of e)t+=q[i.speciesId].sparkFactor;return t/e.length}update(e,t){const i=Math.min(e,.1);this.metrics.phase==="relighting"&&this.updateRelightSequence(i);const s=typeof performance<"u"?performance.now():Date.now();this.physics.step(this.woods,i,w=>{s-this.lastImpactAudioAt>75&&(this.lastImpactAudioAt=s,this.bus.emit("wood:dropped",{id:w.woodId,speciesId:w.speciesId,impactForce:Math.min(1,.25+w.speed*.32),pan:w.pan}))},w=>{this.bus.emit("wood:thrown",{id:w.id,speciesId:w.speciesId,intoRiver:!0,pan:Math.max(-.85,Math.min(.85,w.position.x))})});const o=this.isBlowing&&this.metrics.phase!=="extinguished"?1:0,a=o>this.metrics.blowBoost?3.2:1.5;this.metrics.blowBoost+=(o-this.metrics.blowBoost)*Math.min(1,i*a),(this.metrics.phase==="burning"||this.metrics.phase==="relighting")&&(this.metrics.keroseneFuel=Math.max(0,this.metrics.keroseneFuel-i*.095),this.metrics.paperFlare=Math.max(0,this.metrics.paperFlare-i*.19),this.metrics.freshFuelSurge=Math.max(0,this.metrics.freshFuelSurge-i*.14)),this.metrics.steamLevel>0&&(this.metrics.steamLevel=Math.max(0,this.metrics.steamLevel-i*.065));const l=this.getActiveWoods();let r=0,h=0,n=0,c=0,u=0,d=.28,m=.28,p=.2,g=0,x=0,M=0,y=0,b=0,T=0,P=0,z=0,B=0,E=0,W=0;const se=.5+Math.max(this.metrics.fireSpreadX,this.metrics.fireSpreadZ)*.65;for(const w of l){const G=q[w.speciesId],R=Re(w),O=Math.hypot(w.position.x-this.metrics.fireCenterX,w.position.z-this.metrics.fireCenterZ);if(w.distanceToCore=O,!w.isGrabbed){const V=R.radius+R.halfLen*.32;d=Math.max(d,Math.abs(w.position.x-this.metrics.fireCenterX)+V),m=Math.max(m,Math.abs(w.position.z-this.metrics.fireCenterZ)+V),p=Math.max(p,w.position.y+R.radius+R.halfLen*.35)}(w.isOnSideRock||O>.36)&&g++;const K=Math.max(.28,1-Math.max(0,O-.16)/Math.max(.55,se));if(this.metrics.phase==="extinguished")w.glowIntensity=Math.max(0,w.glowIntensity-i*.9),w.wetness=Math.max(.25,w.wetness-i*.015);else{w.wetness>0&&(w.wetness=Math.max(0,w.wetness-i*(.15+this.metrics.emberHeat*.25)),this.metrics.steamLevel=Math.min(1,this.metrics.steamLevel+i*.15*w.wetness));const V=1-w.wetness*.85,ae=this.metrics.phase==="burning"?.78:.22,de=Math.max(ae,this.metrics.intensity*.82+this.metrics.emberHeat*.32),Fe=1+this.metrics.blowBoost*1.45+this.metrics.keroseneFuel*.9+this.metrics.freshFuelSurge*.35+t*.2;if(!w.isGrabbed&&(this.metrics.phase==="burning"||this.metrics.phase==="smoldering")){const Y=i*this.burnSpeed*K*V*de*Fe/G.baseBurnSeconds;w.burnProgress=Math.min(1,w.burnProgress+Y)}const j=Math.sin(Math.min(1,w.burnProgress*1.15)*Math.PI),oe=Math.max(.16,j)*V*K*Math.min(1.6,this.metrics.emberHeat+this.metrics.blowBoost*.85+this.metrics.intensity*.4+this.metrics.freshFuelSurge*.4);w.glowIntensity+=(oe-w.glowIntensity)*Math.min(1,i*2.5);const re=w.burnProgress<.85?1-w.burnProgress*.55:(1-w.burnProgress)*2.5,le=G.heatOutput*re*K*V*(w.isGrabbed?.35:1);if(r+=le,!w.isGrabbed&&(w.isOnSideRock||Math.abs(w.position.x)>.32)){const Y=le*Math.min(1.2,this.metrics.intensity*.75+this.metrics.freshFuelSurge*.5);w.position.x<-.24?(x+=w.position.x,M+=w.position.y+R.radius,y+=w.position.z,b+=Y,T++):w.position.x>.24&&(P+=w.position.x,z+=w.position.y+R.radius,B+=w.position.z,E+=Y,W++)}w.burnProgress>=1&&(w.isDiscarded=!0,this.metrics.ashLevel=Math.min(1,this.metrics.ashLevel+.08),this.physics.wakeNear(this.woods,w.position.x,w.position.y,w.position.z,.75),this.bus.emit("wood:collapsed",{id:w.id,speciesId:w.speciesId}))}if(!w.isDiscarded&&(h+=Math.max(0,1-w.burnProgress),!w.isGrabbed)){const V=Math.max(.1,(1-w.burnProgress*.7)*G.heatOutput);n+=w.position.x*V,c+=w.position.z*V,u+=V}}const J=1-Math.exp(-i*2.5);this.metrics.fireSpreadX+=(Math.min(1.05,d)-this.metrics.fireSpreadX)*J,this.metrics.fireSpreadZ+=(Math.min(.85,m)-this.metrics.fireSpreadZ)*J,this.metrics.pilePeakY+=(Math.min(.95,p)-this.metrics.pilePeakY)*J,this.metrics.sideRockWoodCount=g;const I=[];if(this.metrics.phase==="burning"&&(T>0&&b>.35&&I.push({x:x/T,y:M/T,z:y/T,heat:Math.min(1.2,b*.38)}),W>0&&E>.35&&I.push({x:P/W,y:z/W,z:B/W,heat:Math.min(1.2,E*.38)})),this.metrics.sideHotspots=I,u>.01){const w=Math.max(-.42,Math.min(.42,n/u)),G=Math.max(-.35,Math.min(.35,c/u)),R=1-Math.exp(-i*2.2);this.metrics.fireCenterX+=(w-this.metrics.fireCenterX)*R,this.metrics.fireCenterZ+=(G-this.metrics.fireCenterZ)*R}if(this.metrics.phase==="burning"||this.metrics.phase==="smoldering"){const w=Math.min(1.52,r*.19+Math.max(0,l.length-6)*.045),G=this.metrics.freshFuelSurge*.55+this.metrics.keroseneFuel*.82+this.metrics.paperFlare*.48+this.metrics.blowBoost*(.58+this.metrics.emberHeat*.32)+t*.12*Math.min(1,w),R=this.metrics.phase==="smoldering"&&this.metrics.blowBoost<.25&&this.metrics.paperFlare<.1&&this.metrics.keroseneFuel<.1&&this.metrics.freshFuelSurge<.1?Math.min(.12,w*.25):Math.min(1.95,w+G),O=R>this.metrics.intensity?2.8:.85;this.metrics.intensity+=(R-this.metrics.intensity)*Math.min(1,i*O),this.metrics.phase==="smoldering"&&this.metrics.intensity>.24?this.transitionPhase("burning"):this.metrics.phase==="burning"&&this.metrics.intensity<.11&&r<.25&&this.transitionPhase("smoldering");const K=Math.min(1,Math.max(.14*Math.min(1,l.length),this.metrics.intensity*.85+this.metrics.blowBoost*.4)),V=K>this.metrics.emberHeat?.65:.12*this.burnSpeed;this.metrics.emberHeat+=(K-this.metrics.emberHeat)*Math.min(1,i*V),l.length===0&&this.metrics.emberHeat<.06&&this.metrics.keroseneFuel<.02&&(this.metrics.intensity=0,this.metrics.emberHeat=0,this.transitionPhase("extinguished"));const ae=this.metrics.phase==="smoldering"?.68:.2+this.metrics.keroseneFuel*.45+this.metrics.freshFuelSurge*.22+(1-Math.min(1,this.metrics.intensity))*.35;this.metrics.smokeLevel+=(ae-this.metrics.smokeLevel)*Math.min(1,i*1.4)}else this.metrics.phase==="extinguished"&&(this.metrics.intensity=0,this.metrics.emberHeat=Math.max(0,this.metrics.emberHeat-i*.08),this.metrics.smokeLevel=Math.max(0,this.metrics.smokeLevel-i*.08));this.metrics.activeWoodCount=this.getActiveWoods().length,this.metrics.fuelRemaining=Math.min(1,h/6),this.woods.length>Tt+6&&(this.woods=this.woods.filter(w=>!w.isDiscarded))}updateRelightSequence(e){for(this.relightElapsed+=e;this.relightStepIndex<Le.length&&this.relightElapsed>=Le[this.relightStepIndex].atSeconds;){const t=Le[this.relightStepIndex],i=(this.relightStepIndex+1)/Le.length;switch(this.bus.emit("relight:step",{label:t.label,progress:i}),t.action){case"add_sticks":this.addWood("sticks");break;case"add_birch":this.addWood("birch");break;case"add_oak":this.addWood("oak");break;case"strike_match":this.bus.emit("relight:match_strike",{});break;case"ignite":{this.bus.emit("relight:match_ignite",{});const s=this.metrics.keroseneFuel>.1?.85:0;this.metrics.intensity=.42+s,this.metrics.emberHeat=.48,this.metrics.smokeLevel=.35;break}case"complete":this.metrics.intensity=Math.max(this.metrics.intensity,.78),this.metrics.emberHeat=Math.max(this.metrics.emberHeat,.72),this.transitionPhase("burning"),this.bus.emit("relight:complete",{});break}this.relightStepIndex++}this.relightElapsed>6.1&&this.metrics.phase==="relighting"&&(this.metrics.intensity=Math.min(.85,this.metrics.intensity+e*.32),this.metrics.emberHeat=Math.min(.75,this.metrics.emberHeat+e*.24))}transitionPhase(e){if(this.metrics.phase===e)return;const t=this.metrics.phase;this.metrics.phase=e,this.bus.emit("phase:changed",{from:t,to:e})}recomputeWoodAggregates(){const e=this.getActiveWoods();this.metrics.activeWoodCount=e.length;let t=0;for(const i of e)t+=Math.max(0,1-i.burnProgress);this.metrics.fuelRemaining=Math.min(1,t/6)}}class Zi{constructor(e=Math.random){this.rng=e}time=0;gustTarget=.25;gustCurrent=.25;gustTimer=0;angle=-.35;angleTarget=-.35;state={dirX:.35,dirZ:-.2,strength:.25,pan:.1};update(e){if(this.time+=e,this.gustTimer-=e,this.gustTimer<=0){this.gustTimer=2.8+this.rng()*5.7;const r=this.rng();this.gustTarget=r<.72?.14+this.rng()*.28:.45+this.rng()*.45,this.angleTarget=-.5+(this.rng()-.5)*1.1}const t=1-Math.exp(-e*.65);this.gustCurrent+=(this.gustTarget-this.gustCurrent)*t,this.angle+=(this.angleTarget-this.angle)*(1-Math.exp(-e*.35));const i=Math.sin(this.time*1.73)*.04+Math.sin(this.time*3.19+1.2)*.025+Math.cos(this.time*.61)*.03,s=Math.max(.05,Math.min(1,this.gustCurrent+i)),o=Math.cos(this.angle),a=Math.sin(this.angle),l=Math.max(-.85,Math.min(.85,Math.sin(this.time*.27)*.55+o*.25));return this.state={dirX:o,dirZ:a,strength:s,pan:l},this.state}}class ji{loader=new Qt;cache=new Map;load(e,t){const i=Z(e),s=`${i}|${t?.srgb?"s":"l"}|${t?.repeat?.join(",")??"1,1"}|${t?.clamp?"c":"r"}`,o=this.cache.get(s);if(o)return o;const a=this.loader.load(i);return a.colorSpace=t?.srgb?$t:Jt,a.wrapS=t?.clamp?Ne:Xe,a.wrapT=t?.clamp?Ne:Xe,t?.repeat&&a.repeat.set(t.repeat[0],t.repeat[1]),a.anisotropy=4,this.cache.set(s,a),a}getEnvPBR(e,t=[1,1]){return{map:this.load(`/textures/env/${e}_diff.webp`,{srgb:!0,repeat:t}),normalMap:this.load(`/textures/env/${e}_nor.webp`,{srgb:!1,repeat:t}),roughnessMap:this.load(`/textures/env/${e}_rough.webp`,{srgb:!1,repeat:t})}}getWoodPBR(e){const t=e==="sticks"?[1.2,2.2]:[1.5,2.5];return{map:this.load(`/textures/wood/${e}_diff.webp`,{srgb:!0,repeat:t}),normalMap:this.load(`/textures/wood/${e}_nor.webp`,{srgb:!1,repeat:t}),roughnessMap:this.load(`/textures/wood/${e}_rough.webp`,{srgb:!1,repeat:t})}}getWoodEndGrainPBR(){return{map:this.load("/textures/wood/endgrain_diff.webp",{srgb:!0,clamp:!0}),normalMap:this.load("/textures/wood/endgrain_nor.webp",{srgb:!1,clamp:!0})}}getRaymarchFireTexture(){const e=this.load("/textures/fire/Fire.png",{srgb:!1,clamp:!0});return e.magFilter=ne,e.minFilter=ne,e.generateMipmaps=!1,e}getWaterNormals(){return this.load("/textures/env/waternormals.webp",{srgb:!1,repeat:[1,1]})}getFireNoise(){const e=this.load("/textures/fire/nzw.png",{srgb:!1});return e.magFilter=ne,e.minFilter=ne,e.generateMipmaps=!1,e}getFireProfile(){const e=this.load("/textures/fire/firetex.png",{srgb:!1,clamp:!0});return e.magFilter=ne,e.minFilter=ne,e.generateMipmaps=!1,e}getParticleTexture(e){return this.load(`/textures/particles/${e}.png`,{srgb:!0,clamp:!0})}dispose(){for(const e of this.cache.values())e.dispose();this.cache.clear()}}const kt={type:"change"},ht={type:"start"},Lt={type:"end"},Ie=new ti,_t=new Ft,Yi=Math.cos(70*U.DEG2RAD),L=new v,X=2*Math.PI,A={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},tt=1e-6;class Ki extends ei{constructor(e,t=null){super(e,t),this.state=A.NONE,this.target=new v,this.cursor=new v,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:we.ROTATE,MIDDLE:we.DOLLY,RIGHT:we.PAN},this.touches={ONE:ve.ROTATE,TWO:ve.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new v,this._lastQuaternion=new ue,this._lastTargetPosition=new v,this._quat=new ue().setFromUnitVectors(e.up,new v(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ct,this._sphericalDelta=new ct,this._scale=1,this._panOffset=new v,this._rotateStart=new k,this._rotateEnd=new k,this._rotateDelta=new k,this._panStart=new k,this._panEnd=new k,this._panDelta=new k,this._dollyStart=new k,this._dollyEnd=new k,this._dollyDelta=new k,this._dollyDirection=new v,this._mouse=new k,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$i.bind(this),this._onPointerDown=Qi.bind(this),this._onPointerUp=Ji.bind(this),this._onContextMenu=ns.bind(this),this._onMouseWheel=is.bind(this),this._onKeyDown=ss.bind(this),this._onTouchStart=os.bind(this),this._onTouchMove=as.bind(this),this._onMouseDown=es.bind(this),this._onMouseMove=ts.bind(this),this._interceptControlDown=rs.bind(this),this._interceptControlUp=ls.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kt),this.update(),this.state=A.NONE}update(e=null){const t=this.object.position;L.copy(t).sub(this.target),L.applyQuaternion(this._quat),this._spherical.setFromVector3(L),this.autoRotate&&this.state===A.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=X:i>Math.PI&&(i-=X),s<-Math.PI?s+=X:s>Math.PI&&(s-=X),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=a!=this._spherical.radius}if(L.setFromSpherical(this._spherical),L.applyQuaternion(this._quatInverse),t.copy(this.target).add(L),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const l=L.length();a=this._clampDistance(l*this._scale);const r=l-a;this.object.position.addScaledVector(this._dollyDirection,r),this.object.updateMatrixWorld(),o=!!r}else if(this.object.isOrthographicCamera){const l=new v(this._mouse.x,this._mouse.y,0);l.unproject(this.object);const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=r!==this.object.zoom;const h=new v(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(l),this.object.updateMatrixWorld(),a=L.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ie.origin.copy(this.object.position),Ie.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ie.direction))<Yi?this.object.lookAt(this.target):(_t.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ie.intersectPlane(_t,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>tt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>tt||this._lastTargetPosition.distanceToSquared(this.target)>tt?(this.dispatchEvent(kt),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?X/60*this.autoRotateSpeed*e:X/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){L.setFromMatrixColumn(t,0),L.multiplyScalar(-e),this._panOffset.add(L)}_panUp(e,t){this.screenSpacePanning===!0?L.setFromMatrixColumn(t,1):(L.setFromMatrixColumn(t,0),L.crossVectors(this.object.up,L)),L.multiplyScalar(e),this._panOffset.add(L)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;L.copy(s).sub(this.target);let o=L.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,o=t-i.top,a=i.width,l=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(o/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(X*this._rotateDelta.x/t.clientHeight),this._rotateUp(X*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(X*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-X*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(X*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-X*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(X*this._rotateDelta.x/t.clientHeight),this._rotateUp(X*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,l=(e.pageY+t.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new k,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Qi(f){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(f.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(f)&&(this._addPointer(f),f.pointerType==="touch"?this._onTouchStart(f):this._onMouseDown(f)))}function $i(f){this.enabled!==!1&&(f.pointerType==="touch"?this._onTouchMove(f):this._onMouseMove(f))}function Ji(f){switch(this._removePointer(f),this._pointers.length){case 0:this.domElement.releasePointerCapture(f.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lt),this.state=A.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function es(f){let e;switch(f.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(f),this.state=A.DOLLY;break;case we.ROTATE:if(f.ctrlKey||f.metaKey||f.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(f),this.state=A.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(f),this.state=A.ROTATE}break;case we.PAN:if(f.ctrlKey||f.metaKey||f.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(f),this.state=A.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(f),this.state=A.PAN}break;default:this.state=A.NONE}this.state!==A.NONE&&this.dispatchEvent(ht)}function ts(f){switch(this.state){case A.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(f);break;case A.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(f);break;case A.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(f);break}}function is(f){this.enabled===!1||this.enableZoom===!1||this.state!==A.NONE||(f.preventDefault(),this.dispatchEvent(ht),this._handleMouseWheel(this._customWheelEvent(f)),this.dispatchEvent(Lt))}function ss(f){this.enabled!==!1&&this._handleKeyDown(f)}function os(f){switch(this._trackPointer(f),this._pointers.length){case 1:switch(this.touches.ONE){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(f),this.state=A.TOUCH_ROTATE;break;case ve.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(f),this.state=A.TOUCH_PAN;break;default:this.state=A.NONE}break;case 2:switch(this.touches.TWO){case ve.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(f),this.state=A.TOUCH_DOLLY_PAN;break;case ve.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(f),this.state=A.TOUCH_DOLLY_ROTATE;break;default:this.state=A.NONE}break;default:this.state=A.NONE}this.state!==A.NONE&&this.dispatchEvent(ht)}function as(f){switch(this._trackPointer(f),this.state){case A.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(f),this.update();break;case A.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(f),this.update();break;case A.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(f),this.update();break;case A.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(f),this.update();break;default:this.state=A.NONE}}function ns(f){this.enabled!==!1&&f.preventDefault()}function rs(f){f.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ls(f){f.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class hs{camera;controls;orbitEnabled=!1;isPortrait=!1;resetting=!1;defaultPos=new v(0,.96,1.56);defaultTarget=new v(0,.27,-.45);pointerParallax=new k(0,0);currentParallax=new k(0,0);constructor(e,t,i){this.isPortrait=i>t,this.camera=new ii(this.isPortrait?58:48,t/Math.max(1,i),.08,90),this.computeDefaultPose(),this.camera.position.copy(this.defaultPos),this.controls=new Ki(this.camera,e),this.controls.target.copy(this.defaultTarget),this.controls.enableDamping=!0,this.controls.dampingFactor=.065,this.controls.enablePan=!1,this.controls.minDistance=.85,this.controls.maxDistance=4.6,this.controls.minPolarAngle=.25,this.controls.maxPolarAngle=Math.PI*.47,this.controls.enabled=!1,this.controls.update(),window.addEventListener("pointermove",this.onPointerMove,{passive:!0})}computeDefaultPose(){this.isPortrait?(this.camera.fov=60,this.defaultPos.set(0,1.04,1.72),this.defaultTarget.set(0,.26,-.32)):(this.camera.fov=47,this.defaultPos.set(0,.95,1.54),this.defaultTarget.set(0,.28,-.48)),this.camera.updateProjectionMatrix()}resize(e,t){this.isPortrait=t>e,this.camera.aspect=e/Math.max(1,t),this.computeDefaultPose(),this.orbitEnabled||(this.camera.position.copy(this.defaultPos),this.controls.target.copy(this.defaultTarget),this.camera.lookAt(this.defaultTarget))}setOrbitEnabled(e){this.orbitEnabled=e,this.controls.enabled=e,e?(this.controls.target.set(0,.26,-.05),this.controls.update()):this.resetView()}resetView(){this.resetting=!0}onPointerMove=e=>{if(e.pointerType!=="mouse")return;const t=e.clientX/Math.max(1,window.innerWidth)*2-1,i=e.clientY/Math.max(1,window.innerHeight)*2-1;this.pointerParallax.set(t,i)};update(e,t){if(this.resetting){const i=1-Math.exp(-e*5.5);this.camera.position.lerp(this.defaultPos,i),this.controls.target.lerp(this.defaultTarget,i),this.camera.lookAt(this.controls.target),this.camera.position.distanceTo(this.defaultPos)<.012&&this.controls.target.distanceTo(this.defaultTarget)<.012&&(this.camera.position.copy(this.defaultPos),this.controls.target.copy(this.defaultTarget),this.resetting=!1);return}if(this.orbitEnabled)this.controls.update();else{this.currentParallax.lerp(this.pointerParallax,1-Math.exp(-e*2.5));const i=Math.sin(t*1.25)*.008,s=Math.sin(t*.48)*.006;this.camera.position.set(this.defaultPos.x+s+this.currentParallax.x*.025,this.defaultPos.y+i-this.currentParallax.y*.014,this.defaultPos.z),this.camera.lookAt(this.defaultTarget.x+this.currentParallax.x*.03,this.defaultTarget.y-this.currentParallax.y*.02,this.defaultTarget.z)}}dispose(){window.removeEventListener("pointermove",this.onPointerMove),this.controls.dispose()}}const cs=`
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,us=`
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
`;class ds{group=new D;fireLight;emberLight;foregroundFill;currentFirePos=new v(0,.55,0);currentFireColor=new S("#ff8424");moonDirection=new v(-.72,.34,-.6).normalize();moonColor=new S("#ffdf96");currentEffectiveIntensity=1;skyDome;moonHemi;fullMoonLight;constructor(e,t){e.fog=new si("#1d1d22",.034);const i=new zt(52,28,18),s=new $({vertexShader:cs,fragmentShader:us,side:rt,depthWrite:!1,uniforms:{uTime:{value:0},uMoonDir:{value:this.moonDirection.clone()}}});this.skyDome=new C(i,s),this.group.add(this.skyDome),this.moonHemi=new oi("#a8956e","#1c1a16",.98),this.group.add(this.moonHemi),this.fullMoonLight=new ai("#ffe29e",1.12),this.fullMoonLight.position.copy(this.moonDirection).multiplyScalar(18),this.group.add(this.fullMoonLight),this.fireLight=new Oe("#ff8426",6,14,1.55),this.fireLight.position.set(0,.56,0),this.fireLight.castShadow=!0,this.fireLight.shadow.mapSize.set(t.shadowMapSize,t.shadowMapSize),this.fireLight.shadow.bias=-.0018,this.fireLight.shadow.normalBias=.015,this.fireLight.shadow.camera.near=.12,this.fireLight.shadow.camera.far=11,this.group.add(this.fireLight),this.emberLight=new Oe("#ff460c",1.6,3.6,1.8),this.emberLight.position.set(0,.16,0),this.group.add(this.emberLight),this.foregroundFill=new Oe("#ff8e38",.55,2.4,2),this.foregroundFill.position.set(-.08,.42,.42),this.group.add(this.foregroundFill)}update(e,t){this.skyDome.material.uniforms.uTime.value=e;const i=1+Math.sin(e*7.3)*.085+Math.sin(e*13.7+1.4)*.06+Math.cos(e*21.1+.7)*.038+Math.sin(e*3.1)*.065,s=Math.sin(e*5.2)*.032+Math.cos(e*11.4)*.016,o=Math.cos(e*4.7)*.028+Math.sin(e*9.8)*.014,a=Math.sin(e*8.1)*.03,l=.34+Math.min(.65,t.intensity*.36+t.keroseneFuel*.32);this.currentFirePos.set(t.fireCenterX+s*Math.min(1,t.intensity),l+a,t.fireCenterZ+o*Math.min(1,t.intensity)),this.fireLight.position.copy(this.currentFirePos),this.emberLight.position.set(t.fireCenterX,.15,t.fireCenterZ);const r=Math.min(1,t.blowBoost*.65+t.keroseneFuel*.45+t.paperFlare*.35);this.currentFireColor.set("#ff6b1a").lerp(new S("#ffbe66"),r*.72+Math.min(.28,t.intensity*.25)),this.fireLight.color.copy(this.currentFireColor);const h=t.intensity*i,n=t.phase==="extinguished"?0:h*6.8+t.keroseneFuel*5.2+t.blowBoost*3.2+t.paperFlare*2.4;this.fireLight.intensity=Math.max(0,n),this.emberLight.intensity=t.emberHeat*(2.1+t.blowBoost*2.6)*(.92+.08*Math.sin(e*4.2)),this.foregroundFill.intensity=t.phase==="extinguished"?0:h*.48+t.emberHeat*.22+t.keroseneFuel*.45,this.currentEffectiveIntensity=Math.max(0,n/5.5)}dispose(){this.skyDome.geometry.dispose(),this.skyDome.material.dispose()}}class ms{group=new D;riverRocks=[];disposables=[];constructor(e,t){this.buildTerrain(e),this.buildFirePitRing(e,t),this.buildRiverAndFarBankStones(e,t),this.buildFallenLeaves(t),this.buildDuskForestBackdrop()}deterministicRand(e){let t=e%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}buildTerrain(e){const t=e.getEnvPBR("forest_leaves",[6,5]),i=e.getEnvPBR("river_pebbles",[9,5]),s=new ge(14,5,48,32);s.rotateX(-Math.PI/2);const o=s.attributes.position;for(let b=0;b<o.count;b++){const T=o.getX(b),P=o.getZ(b)+1;o.setZ(b,P);let z=0;const B=Math.hypot(T,P);B<.72&&(z-=(1-B/.72)*.06);const E=-.68+Math.sin(T*1.15)*.18+Math.cos(T*2.7)*.09;if(P<E){const W=Math.min(1,(E-P)/.72);z-=W*W*.48}P>.9&&(z+=(P-.9)*.06),z+=Math.sin(T*1.4)*Math.cos(P*1.8)*.035,o.setY(b,z)}s.computeVertexNormals();const a=new _({map:t.map,normalMap:t.normalMap,normalScale:new k(1.2,1.2),roughnessMap:t.roughnessMap,roughness:.94,metalness:.02,color:new S("#7a6b5c")}),l=new C(s,a);l.receiveShadow=!0,this.group.add(l),this.disposables.push(s,a);const r=new ge(24,5.2,32,16);r.rotateX(-Math.PI/2),r.translate(0,-.44,-3.1);const h=new _({map:i.map,normalMap:i.normalMap,roughness:.65,color:new S("#202b36")}),n=new C(r,h);this.group.add(n),this.disposables.push(r,h);const c=new ge(26,4.8,56,24);c.rotateX(-Math.PI/2);const u=c.attributes.position;for(let b=0;b<u.count;b++){const T=u.getX(b),P=u.getZ(b)-6.4;u.setZ(b,P);const z=Math.max(0,Math.min(1,(-4.2-P)/4.2));let B=-.34+Math.pow(z,.85)*.92;B+=Math.sin(T*.9+P*1.1)*.06,u.setY(b,B)}c.computeVertexNormals();const d=new _({map:i.map,normalMap:i.normalMap,normalScale:new k(1.4,1.4),roughnessMap:i.roughnessMap,roughness:.78,metalness:.04,color:new S("#5a6b7c")}),m=new C(c,d);m.receiveShadow=!0,this.group.add(m),this.disposables.push(c,d);const p=new ge(52,13,52,24);p.rotateX(-Math.PI/2);const g=p.attributes.position;for(let b=0;b<g.count;b++){const T=g.getX(b),P=g.getZ(b)-13;g.setZ(b,P);const z=Math.max(0,(-6.8-P)/12.2),B=.22+Math.pow(z,1.08)*5.2+Math.sin(T*.45+P*.4)*.22;g.setY(b,B)}p.computeVertexNormals();const x=e.getEnvPBR("forest_leaves",[14,7]),M=new _({map:x.map,normalMap:x.normalMap,roughness:.95,color:new S("#634f40")}),y=new C(p,M);this.group.add(y),this.disposables.push(p,M)}createSculptedRockGeometry(e,t){const i=new Bt(1,t),s=i.attributes.position;for(let o=0;o<s.count;o++){const a=s.getX(o),l=s.getY(o),r=s.getZ(o),h=1+Math.sin(a*2.7+e)*Math.cos(r*2.3+e)*.16+Math.sin(l*3.8-a*2.1+e*1.7)*.09,n=l<0?l*.68:l*.84;s.setXYZ(o,a*h,n*h,r*h)}return i.computeVertexNormals(),i}buildFirePitRing(e,t){const i=e.getEnvPBR("mossy_rock",[2,2]),s=e.getEnvPBR("moss_wood",[2,1]),o=new _({map:i.map,normalMap:i.normalMap,normalScale:new k(1.3,1.3),roughnessMap:i.roughnessMap,roughness:.86,metalness:.03,color:new S("#6b7778")}),a=new _({map:i.map,normalMap:i.normalMap,normalScale:new k(1.35,1.35),roughness:.9,color:new S("#4d6347")});this.disposables.push(o,a);const l=[{pos:[-.52,.06,.18],scale:[.34,.22,.28],rot:[.1,.4,.05],seed:1.2},{pos:[-.88,.1,-.08],scale:[.38,.25,.34],rot:[.05,1.1,-.08],mossy:!0,seed:2.5},{pos:[.58,.08,.14],scale:[.36,.24,.32],rot:[-.08,-.5,.06],seed:3.7},{pos:[.54,.14,-.34],scale:[.32,.26,.28],rot:[.12,.8,-.1],mossy:!0,seed:4.9},{pos:[.04,.02,-.56],scale:[.28,.15,.22],rot:[0,.3,0],seed:6.1},{pos:[-.46,.09,-.44],scale:[.3,.22,.26],rot:[.06,-.7,.04],mossy:!0,seed:7.3},{pos:[-1.45,-.02,-.78],scale:[.42,.2,.34],rot:[.08,.4,0],mossy:!0,seed:10.1},{pos:[1.38,-.01,-.72],scale:[.44,.22,.34],rot:[-.06,-.8,.04],mossy:!0,seed:11.4},{pos:[-2.15,-.04,-.88],scale:[.5,.22,.38],rot:[.05,1.2,0],seed:12.2},{pos:[2.12,-.03,-.86],scale:[.48,.22,.36],rot:[.04,-1.1,0],seed:13.7}];for(const m of l){const p=this.createSculptedRockGeometry(m.seed,t.rockDetail),g=new C(p,m.mossy?a:o);g.position.set(...m.pos),g.scale.set(...m.scale),g.rotation.set(...m.rot),g.castShadow=!0,g.receiveShadow=!0,this.group.add(g),this.disposables.push(p)}const r=new ie(.085,.11,.92,12,8),h=r.attributes.position;for(let m=0;m<h.count;m++){const p=h.getX(m),g=h.getY(m),x=h.getZ(m),M=1+Math.sin(Math.atan2(x,p)*4+g*5)*.09;h.setXYZ(m,p*M,g,x*M+Math.sin(g*2.6)*.03)}r.computeVertexNormals();const n=e.getWoodEndGrainPBR(),c=new _({map:s.map,normalMap:s.normalMap,normalScale:new k(1.5,1.5),roughnessMap:s.roughnessMap,roughness:.95,color:new S("#4d493f")}),u=new _({map:n.map,normalMap:n.normalMap,normalScale:new k(1.4,1.4),roughness:.96,color:new S("#6b5a46")}),d=new C(r,[c,u,u]);d.position.set(-.38,.22,-.4),d.rotation.set(.18,.45,1.28),d.castShadow=!0,d.receiveShadow=!0,this.group.add(d),this.disposables.push(r,c,u)}buildRiverAndFarBankStones(e,t){const i=this.deterministicRand(4242),s=e.getEnvPBR("mossy_rock",[1,1]),o=this.createSculptedRockGeometry(11.3,Math.max(1,t.rockDetail-1)),a=new _({map:s.map,normalMap:s.normalMap,roughness:.36,metalness:.06,color:new S("#4a5c6d")}),l=new _({map:s.map,normalMap:s.normalMap,roughness:.82,metalness:.02,color:new S("#647687")});this.disposables.push(o,a,l);const r=[[-1.55,-2,.34,.18],[-.75,-1.75,.26,.15],[-.2,-2.35,.3,.16],[.62,-1.95,.24,.13],[1.25,-2.4,.36,.19],[2.1,-1.85,.32,.17],[-2.3,-2.65,.4,.22],[.95,-3.15,.28,.15],[-.95,-3.3,.38,.2],[1.85,-3.05,.25,.14],[-1.95,-1.45,.28,.15],[2.75,-2.6,.42,.22]],h=new Se(o,a,r.length),n=new Qe;r.forEach(([m,p,g,x],M)=>{n.position.set(m,-.22+x*.35,p),n.scale.set(g*1.18,x,g*.92),n.rotation.set(i()*.2,i()*Math.PI*2,i()*.2),n.updateMatrix(),h.setMatrixAt(M,n.matrix),this.riverRocks.push({x:m,z:p,radius:g})}),h.instanceMatrix.needsUpdate=!0,this.group.add(h);const c=t.tier==="mobile"?95:165,u=new Se(o,l,c),d=new S;for(let m=0;m<c;m++){const p=(i()-.5)*14.5,g=-4.25-i()*3.8,x=Math.max(0,Math.min(1,(-4.2-g)/4.2)),M=-.3+Math.pow(x,.85)*.9,y=.14+i()*.36,b=.08+i()*.18,T=.13+i()*.3;n.position.set(p,M+b*.22,g),n.scale.set(y,b,T),n.rotation.set((i()-.5)*.35,i()*Math.PI*2,(i()-.5)*.35),n.updateMatrix(),u.setMatrixAt(m,n.matrix);const P=.72+i()*.45;d.setRGB(P*.78,P*.87,P*.96),u.setColorAt(m,d)}u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0),this.group.add(u)}buildFallenLeaves(e){const t=this.deterministicRand(9191),i=new ge(.055,.085);i.rotateX(-Math.PI/2);const s=new _({roughness:.88,metalness:0,side:Ze,color:new S("#a0734a")});this.disposables.push(i,s);const o=new Se(i,s,e.leafCount),a=new Qe,l=new S;for(let r=0;r<e.leafCount;r++){const h=t()*Math.PI*2,n=.65+t()*2.1,c=Math.cos(h)*n*1.4,u=Math.sin(h)*n*.85+.35;if(u<-.75)a.scale.set(0,0,0);else{a.position.set(c,.02+t()*.025,u),a.rotation.set((t()-.5)*.3,t()*Math.PI*2,(t()-.5)*.3);const m=.7+t()*.9;a.scale.set(m,m,m)}a.updateMatrix(),o.setMatrixAt(r,a.matrix);const d=t();l.setRGB(.45+d*.32,.28+d*.22,.15+d*.1),o.setColorAt(r,l)}o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),this.group.add(o)}buildDuskForestBackdrop(){const e=this.deterministicRand(777),t=new ie(.08,.16,5.2,7),i=new Dt(1.15,3.8,7),s=new _({color:new S("#191716"),roughness:.96}),o=new _({color:new S("#0f1a1c"),roughness:.94});this.disposables.push(t,i,s,o);const a=34,l=new Se(t,s,a),r=new Se(i,o,a),h=new Qe;for(let n=0;n<a;n++){const c=(n/(a-1)-.5)*28+(e()-.5)*1.1,u=-9.2-e()*7.5,d=Math.max(0,(-7.8-u)/10.5),m=.4+Math.pow(d,1.15)*4.2,p=.8+e()*.9;h.position.set(c,m+2.2*p,u),h.rotation.set((e()-.5)*.06,e()*Math.PI*2,(e()-.5)*.06),h.scale.set(.8+e()*.6,p,.8+e()*.6),h.updateMatrix(),l.setMatrixAt(n,h.matrix),h.position.set(c,m+4*p,u),h.scale.set(.9+e()*.7,p*1.1,.9+e()*.7),h.updateMatrix(),r.setMatrixAt(n,h.matrix)}l.instanceMatrix.needsUpdate=!0,r.instanceMatrix.needsUpdate=!0,this.group.add(l,r)}dispose(){for(const e of this.disposables)e.dispose()}}const Ye=12,ps=`
  uniform float uTime;
  varying vec3 vWorldPos;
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
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,fs=`
  precision highp float;

  uniform sampler2D uNormalMap;
  uniform float uTime;
  uniform vec3 uFirePos;
  uniform float uFireIntensity;
  uniform vec3 uFireColor;
  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform vec3 uSkyHorizonColor;
  uniform vec3 uSkyZenithColor;
  uniform vec3 uRockData[${Ye}];
  uniform int uRockCount;

  varying vec3 vWorldPos;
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

    // Subtle twilight Fresnel reflection (keeps mountain stream dark & dramatic like reference photo!)
    float ndotv = max(0.0, dot(combinedN, V));
    float fresnel = 0.03 + 0.55 * pow(1.0 - ndotv, 4.5);

    // Clearer moonlit mountain stream water (deep indigo-teal-amber depth so flow & ripples read vividly!)
    vec3 deepWater = vec3(0.016, 0.026, 0.038);
    vec3 shallowWater = vec3(0.038, 0.052, 0.062);
    float bankDist = min(abs(vWorldPos.z + 1.02), abs(vWorldPos.z + 4.45));
    float shallowMask = 1.0 - smoothstep(0.0, 0.78, bankDist);
    vec3 waterBase = mix(deepWater, shallowWater, shallowMask);

    // Golden-tinted moonlit sky Fresnel reflection across the flowing surface
    float skyGrad = clamp(R.y * 0.8 + 0.2, 0.0, 1.0);
    vec3 skyReflect = mix(uSkyHorizonColor * 0.62, uSkyZenithColor * 0.55, skyGrad);

    // 1. REAL-TIME ANGLE-DEPENDENT BONFIRE REFLECTION glinting across dark rushing ripples!
    vec3 toFire = uFirePos - vWorldPos;
    float fireDist = length(toFire);
    vec3 L = toFire / max(0.001, fireDist);
    vec3 H = normalize(L + V);

    float attenuation = 1.0 / (1.0 + 0.2 * fireDist * fireDist);
    float specSharp = min(2.0, pow(max(0.0, dot(combinedN, H)), 64.0) * 2.8);
    float specBroad = pow(max(0.0, dot(combinedN, H)), 14.0) * 0.42;
    float fireDiffuse = max(0.0, dot(combinedN, L)) * 0.05;
    vec3 fireReflection = uFireColor * uFireIntensity * attenuation * (specSharp + specBroad + fireDiffuse);

    // 2. SUBTLE GOLDEN FULL-MOON REFLECTION PATH positioned off to the left (never overpowers orange fire reflections!)
    vec3 M = normalize(uMoonDir);
    vec3 Hm = normalize(M + V);
    float moonGlint = min(1.05, pow(max(0.0, dot(combinedN, Hm)), 120.0) * 1.15);
    float moonShimmer = pow(max(0.0, dot(combinedN, Hm)), 24.0) * 0.14;
    float moonRippleDiff = max(0.0, dot(combinedN, M)) * 0.085;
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
    for (int i = 0; i < ${Ye}; i++) {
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

    // Warm golden-silver moonlit rapids foam catching fiery orange near the pit
    vec3 foamMoonlit = vec3(0.56, 0.58, 0.54) * (0.72 + moonRippleDiff * 1.4);
    vec3 foamLit = foamMoonlit + uFireColor * uFireIntensity * attenuation * 0.45;

    vec3 color = mix(waterBase, skyReflect, fresnel * 0.48) + fireReflection + moonReflection;
    color = mix(color, foamLit, foam * 0.76);

    // Irregular organic shoreline fade so zero straight horizontal edge seam
    float bankJitter = (f1 - 0.5) * 0.28;
    float edgeFade = smoothstep(-0.88 + bankJitter, -1.24 + bankJitter, vWorldPos.z) *
                     smoothstep(-4.85 + bankJitter, -4.18 + bankJitter, vWorldPos.z);
    gl_FragColor = vec4(color, clamp(0.92 + foam * 0.08, 0.0, 1.0) * edgeFade);
  }
`;class gs{mesh;uniforms;constructor(e,t,i){const s=e.getWaterNormals();s.wrapS=Xe,s.wrapT=Xe;const o=[];for(let r=0;r<Ye;r++){const h=i[r];o.push(h?new v(h.x,h.z,h.radius):new v(99,99,.01))}this.uniforms={uNormalMap:{value:s},uTime:{value:0},uFirePos:{value:new v(0,.55,0)},uFireIntensity:{value:1},uFireColor:{value:new S("#ff8c2e")},uMoonDir:{value:new v(-.72,.34,-.6).normalize()},uMoonColor:{value:new S("#ffdf96")},uSkyHorizonColor:{value:new S("#4a3c29")},uSkyZenithColor:{value:new S("#131926")},uRockData:{value:o},uRockCount:{value:Math.min(Ye,i.length)}};const a=new ge(24,4.1,t.waterSegments,Math.round(t.waterSegments*.35));a.rotateX(-Math.PI/2);const l=new $({vertexShader:ps,fragmentShader:fs,uniforms:this.uniforms,transparent:!0,depthWrite:!1});this.mesh=new C(a,l),this.mesh.position.set(0,-.22,-2.85),this.mesh.renderOrder=2}update(e,t,i,s,o,a){this.uniforms.uTime.value=e,this.uniforms.uFirePos.value.copy(t),this.uniforms.uFireIntensity.value=i,this.uniforms.uFireColor.value.copy(s),o&&this.uniforms.uMoonDir.value.copy(o),a&&this.uniforms.uMoonColor.value.copy(a)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const vs=`
  varying vec3 vWorldPos;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,bs=`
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
`;class it{mesh;uniforms;flowPhase=0;jitterTime=0;smoothedSpeedMul=1;baseSpeed;constructor(e){const t=new ot(1,1,1),i=e.noiseScale??[1.15,2.2,1.15,.45];this.baseSpeed=i[3]*1.18,e.fireTex.magFilter=ne,e.fireTex.minFilter=ne,e.fireTex.wrapS=Ne,e.fireTex.wrapT=Ne,this.uniforms={fireTex:{value:e.fireTex},uFlowPhase:{value:0},uJitterTime:{value:0},seed:{value:e.seed??Math.random()*19.19},invModelMatrix:{value:new ri},scale:{value:new v(1,1,1)},noiseScale:{value:new ni(...i)},magnitude:{value:e.magnitude??1.25},lacunarity:{value:2.08},gain:{value:.48},uIntensity:{value:.85},uKerosene:{value:0},uBlowStrength:{value:0},uWind:{value:new k(.2,-.1)},uBlowDir:{value:new k(0,-1)}};const s=new $({defines:{ITERATIONS:String(e.iterations??32),OCTAVES:String(e.octaves??3)},uniforms:this.uniforms,vertexShader:vs,fragmentShader:bs,transparent:!0,depthWrite:!1,depthTest:!0,side:rt,blending:ce});this.mesh=new C(t,s),this.mesh.renderOrder=12}getFlowPhase(){return this.flowPhase}update(e){const t=Math.max(0,Math.min(e,.05)),i=Math.max(0,Math.min(1.2,this.uniforms.uKerosene.value)),s=Math.max(0,Math.min(1,this.uniforms.uBlowStrength.value)),o=1+i*.42+s*.58,a=1-Math.exp(-t*4.5);if(this.smoothedSpeedMul+=(o-this.smoothedSpeedMul)*a,this.flowPhase+=t*this.baseSpeed*this.smoothedSpeedMul,this.jitterTime=(this.jitterTime+t)%60,this.uniforms.uFlowPhase.value=this.flowPhase,this.uniforms.uJitterTime.value=this.jitterTime,this.uniforms.uIntensity.value<=.008){this.mesh.visible=!1;return}this.mesh.visible=!0,this.mesh.updateMatrixWorld(),this.uniforms.invModelMatrix.value.copy(this.mesh.matrixWorld).invert(),this.uniforms.scale.value.copy(this.mesh.scale)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}}const ws=`
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ys=`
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
`;class xs{group=new D;campfireScanLoaded=!1;fires=[];fireSpecs=[];sideFires=[];sideFireHeat=[0,0];sideFirePos=[new v(-.48,.35,.05),new v(.48,.35,.05)];coalMesh;coalMaterial;scanGroup=new D;scanUniforms={uEmberHeat:{value:.8},uBlowBoost:{value:0},uWetness:{value:0},uTime:{value:0},uFireCenter:{value:new v(0,.08,0)}};constructor(e,t,i){const s=t.getRaymarchFireTexture(),o=i.tier==="mobile"?24:i.tier==="medium"?32:40,a=new it({fireTex:s,iterations:o,octaves:i.tier==="mobile"?2:3,noiseScale:[1.1,2,1.1,.58],magnitude:1.22,seed:2.31});if(this.group.add(a.mesh),this.fires.push(a),this.fireSpecs.push({basePos:new v(0,.52,0),baseScale:new v(.86,1.12,.86),intensityMul:1}),i.secondaryFireVolumes>=1){const h=new it({fireTex:s,iterations:Math.max(18,o-12),octaves:2,noiseScale:[1.35,2.2,1.35,.72],magnitude:1.18,seed:9.47});this.group.add(h.mesh),this.fires.push(h),this.fireSpecs.push({basePos:new v(-.11,.34,.06),baseScale:new v(.44,.74,.44),intensityMul:.78})}for(let h=0;h<2;h++){const n=new it({fireTex:s,iterations:Math.max(16,o-16),octaves:2,noiseScale:[1.3,2.3,1.3,.68],magnitude:1.24,seed:17.5+h*8.3});n.uniforms.uIntensity.value=0,n.mesh.visible=!1,this.group.add(n.mesh),this.sideFires.push(n)}this.group.add(this.scanGroup),this.loadCampfireScan();const l=new Et(.48,36);l.rotateX(-Math.PI/2);const r=l.attributes.position;for(let h=0;h<r.count;h++){const n=r.getX(h),c=r.getZ(h),u=Math.hypot(n,c),d=Math.max(0,1-u/.48),m=Math.sin(n*20)*Math.cos(c*18)*.01;r.setY(h,d*d*.068+m*d)}l.computeVertexNormals(),this.coalMaterial=new $({vertexShader:ws,fragmentShader:ys,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uEmberHeat:{value:.8},uBlowBoost:{value:0},uAshLevel:{value:.22},uWetness:{value:0},uFireCenter:{value:new k(0,0)}}}),this.coalMesh=new C(l,this.coalMaterial),this.coalMesh.position.y=.032,this.coalMesh.receiveShadow=!0,this.group.add(this.coalMesh)}loadCampfireScan(){new Ke().load(Z("models/campfire_scan.glb"),t=>{const i=t.scene,s=new je().setFromObject(i),o=new v,a=new v;s.getSize(o),s.getCenter(a);const r=1.08/Math.max(o.x,o.z,.001);i.scale.setScalar(r),i.position.set(-a.x*r,-s.min.y*r-.015,-a.z*r),i.traverse(h=>{if(h.isMesh){const n=h;n.castShadow=!0,n.receiveShadow=!0;const c=Array.isArray(n.material)?n.material:[n.material];for(const u of c)u instanceof _&&(u.roughness=.94,u.metalness=.02,this.injectAshEmberGlow(u))}}),this.scanGroup.add(i),this.campfireScanLoaded=!0},void 0,()=>{})}injectAshEmberGlow(e){const t=this.scanUniforms;e.onBeforeCompile=i=>{i.uniforms.uEmberHeat=t.uEmberHeat,i.uniforms.uBlowBoost=t.uBlowBoost,i.uniforms.uWetness=t.uWetness,i.uniforms.uTime=t.uTime,i.uniforms.uFireCenter=t.uFireCenter,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
          totalEmissiveRadiance += mix(vec3(0.9, 0.14, 0.01), vec3(1.8, 0.55, 0.06), clamp(e, 0.0, 1.0)) * e * 0.65;`)}}update(e,t,i,s,o){const a=i.phase==="extinguished"?Math.max(.55,i.steamLevel):i.steamLevel*.5;this.coalMesh.scale.y=.85+i.ashLevel*.7,this.coalMaterial.uniforms.uTime.value=t,this.coalMaterial.uniforms.uEmberHeat.value=i.emberHeat,this.coalMaterial.uniforms.uBlowBoost.value=i.blowBoost,this.coalMaterial.uniforms.uAshLevel.value=i.ashLevel,this.coalMaterial.uniforms.uWetness.value=a,this.coalMaterial.uniforms.uFireCenter.value.set(i.fireCenterX,i.fireCenterZ),this.scanUniforms.uTime.value=t,this.scanUniforms.uEmberHeat.value=i.emberHeat,this.scanUniforms.uBlowBoost.value=i.blowBoost,this.scanUniforms.uWetness.value=a,this.scanUniforms.uFireCenter.value.set(i.fireCenterX,.08,i.fireCenterZ);const l=Math.max(0,Math.max(i.fireSpreadX,i.fireSpreadZ)-.32)*.75,r=i.freshFuelSurge*.38,h=.74+Math.min(.85,i.intensity*.38)+l+r*.6+i.keroseneFuel*.34+i.paperFlare*.18+i.blowBoost*.16,n=.66+Math.min(1.05,i.intensity*.48)+r+Math.max(0,i.pilePeakY-.28)*.65+i.keroseneFuel*.58+i.paperFlare*.28+i.blowBoost*.24;for(let u=0;u<this.fires.length;u++){const d=this.fires[u],m=this.fireSpecs[u];d.uniforms.uIntensity.value=i.intensity*m.intensityMul,d.uniforms.uKerosene.value=i.keroseneFuel+i.paperFlare*.45+i.freshFuelSurge*.42,d.uniforms.uBlowStrength.value=i.blowBoost,d.uniforms.uWind.value.set(s.dirX*s.strength,s.dirZ*s.strength),d.uniforms.uBlowDir.value.copy(o);const p=m.baseScale.x*h,g=m.baseScale.y*n,x=m.baseScale.z*h;d.mesh.scale.set(p,g,x),d.mesh.position.set(i.fireCenterX+m.basePos.x*(.75+h*.2),g*.5+Math.max(.02,(i.pilePeakY-.26)*.35),i.fireCenterZ+m.basePos.z*(.75+h*.2)),d.update(e)}const c=1-Math.exp(-e*2.2);for(let u=0;u<this.sideFires.length;u++){const d=this.sideFires[u],m=i.sideHotspots[u],p=m&&i.phase==="burning"?m.heat:0;this.sideFireHeat[u]+=(p-this.sideFireHeat[u])*c,m&&this.sideFirePos[u].lerp(new v(m.x,m.y,m.z),c);const g=this.sideFireHeat[u];d.uniforms.uIntensity.value=g,d.uniforms.uKerosene.value=i.keroseneFuel*.6+i.freshFuelSurge*.45,d.uniforms.uBlowStrength.value=i.blowBoost*.7,d.uniforms.uWind.value.set(s.dirX*s.strength,s.dirZ*s.strength),d.uniforms.uBlowDir.value.copy(o);const x=.38+g*.32,M=.52+g*.58;d.mesh.scale.set(x,M,x),d.mesh.position.set(this.sideFirePos[u].x,this.sideFirePos[u].y+M*.42,this.sideFirePos[u].z),d.update(e)}}dispose(){for(const e of this.fires)e.dispose();for(const e of this.sideFires)e.dispose();this.coalMesh.geometry.dispose(),this.coalMaterial.dispose(),this.scanGroup.traverse(e=>{if(e.isMesh){const t=e;t.geometry.dispose();const i=Array.isArray(t.material)?t.material:[t.material];for(const s of i)s.dispose()}})}}const ke=new ue,Ct={sticks:Z("models/log_sticks.glb"),birch:Z("models/log_birch.glb"),oak:Z("models/log_oak.glb"),pine:Z("models/log_pine.glb"),driftwood:Z("models/log_driftwood.glb")};class Ms{constructor(e){this.textures=e,this.preloadWoodGLBs()}group=new D;loadedGlbSpecies=new Set;entries=new Map;glbTemplates=new Map;hoveredId=null;grabbedId=null;loader=new Ke;preloadWoodGLBs(){const e=Object.keys(Ct);for(const t of e)this.loader.load(Ct[t],i=>{const s=this.normalizeGlbTemplate(i.scene,t);this.glbTemplates.set(t,s),this.loadedGlbSpecies.add(t);for(const o of this.entries.values())o.speciesId===t&&!o.usesGlb&&this.upgradeEntryToGlb(o,s)},void 0,i=>{console.warn(`Wood GLB fallback for ${t}:`,i)})}normalizeGlbTemplate(e,t){const i=q[t],s=new D,o=new je().setFromObject(e),a=new v,l=new v;o.getSize(a),o.getCenter(l),e.position.sub(l);const r=new D;r.add(e),a.x>=a.y&&a.x>=a.z?r.rotation.z=Math.PI/2:a.z>=a.y&&a.z>=a.x&&(r.rotation.x=Math.PI/2),r.updateMatrixWorld(!0);const h=new je().setFromObject(r),n=new v;h.getSize(n);const c=Math.max(.001,n.y),u=Math.max(.001,n.x,n.z),m=i.length/c,p=i.isCluster?i.radius*3.4:i.radius*2.55,g=Math.min(m,p/u);return r.scale.set(g,m,g),s.add(r),s}upgradeEntryToGlb(e,t){for(;e.group.children.length>0;){const i=e.group.children[0];e.group.remove(i),i.traverse(s=>{s.isMesh&&s.geometry.dispose()})}for(const i of e.materials)i.dispose();e.materials.length=0,this.populateGroupFromGlb(e.group,t,e.id,e.speciesId,e.uniforms,e.materials),e.usesGlb=!0}populateGroupFromGlb(e,t,i,s,o,a){const l=q[s],r=l.isCluster?2:1;for(let h=0;h<r;h++){const n=t.clone(!0);r>1&&(n.position.set((h-.5)*.04,0,(h-.5)*.03),n.rotation.set((h-.5)*.22,h*1.1,(h-.5)*.18)),n.traverse(c=>{if(c.userData.woodId=i,c.isMesh){const u=c;u.castShadow=!0,u.receiveShadow=!0;const m=(Array.isArray(u.material)?u.material:[u.material]).map(p=>{const g=p instanceof _?p.clone():new _({color:new S(l.barkColor),roughness:.9});return g.roughness=Math.max(.84,g.roughness),g.metalness=.02,this.injectCharringShader(g,o),a.push(g),g});u.material=Array.isArray(u.material)?m:m[0]}}),e.add(n)}}setHovered(e){this.hoveredId=e}setGrabbed(e){this.grabbedId=e}getInteractableMeshes(){const e=[];for(const t of this.entries.values())t.animating!=="throw"&&e.push(t.group);return e}getWoodIdFromObject(e){let t=e;for(;t;){if(t.userData&&typeof t.userData.woodId=="string")return t.userData.woodId;t=t.parent}return null}getEntryPosition(e,t=new v){const i=this.entries.get(e);return i?t.copy(i.group.position):null}triggerThrowVisual(e,t){const i=this.entries.get(e);i&&(i.animating="throw",i.animTime=0,i.animDuration=1.45,i.throwVel.copy(t),i.throwVel.length()<2.2&&i.throwVel.set(i.group.position.x*2.5,2.1,i.group.position.z<0?-3.4:2.6),i.throwSpin.set((Math.random()-.5)*8,(Math.random()-.5)*6,(Math.random()-.5)*8))}syncAndUpdate(e,t,i,s,o){const a=new Set;for(const l of e){if(l.isDiscarded)continue;a.add(l.id);let r=this.entries.get(l.id);if(r||(r=this.createWoodVisual(l,o),this.entries.set(l.id,r),this.group.add(r.group)),r.animating==="none")if(ke.set(l.quaternion.x,l.quaternion.y,l.quaternion.z,l.quaternion.w),l.isSleeping&&!l.isGrabbed){const n=l.position.x-r.group.position.x,c=l.position.y-r.group.position.y,u=l.position.z-r.group.position.z;if(n*n+c*c+u*u<1e-6&&r.group.quaternion.angleTo(ke)<.001)r.group.position.set(l.position.x,l.position.y,l.position.z),r.group.quaternion.copy(ke);else{const d=Math.min(1,s*28);r.group.position.x+=n*d,r.group.position.y+=c*d,r.group.position.z+=u*d,r.group.quaternion.slerp(ke,d)}}else{const n=l.isGrabbed?22:26,c=Math.min(1,s*n);r.group.position.x+=(l.position.x-r.group.position.x)*c,r.group.position.y+=(l.position.y-r.group.position.y)*c,r.group.position.z+=(l.position.z-r.group.position.z)*c,r.group.quaternion.slerp(ke,c)}const h=1-Math.max(0,l.burnProgress-.3)*.5;r.group.scale.set(h,1-l.burnProgress*.18,h),r.uniforms.uBurnProgress.value=l.burnProgress,r.uniforms.uGlow.value=l.glowIntensity*(1+t.blowBoost*.6+t.freshFuelSurge*.35),r.uniforms.uWetness.value=l.wetness,r.uniforms.uTime.value=i,r.uniforms.uHighlight.value=this.grabbedId===l.id?1:this.hoveredId===l.id?.55:0,r.uniforms.uFireCenter.value.set(t.fireCenterX,.16,t.fireCenterZ),r.uniforms.uFireReach.value=Math.max(.48,.42+Math.max(t.fireSpreadX,t.fireSpreadZ)*.72);for(const n of r.materials)n.roughness=U.lerp(q[l.speciesId].barkRoughness,.24,l.wetness*.85)}for(const[l,r]of this.entries)r.animating==="throw"?(r.animTime+=s,r.throwVel.y-=9.2*s,r.group.position.addScaledVector(r.throwVel,s),r.group.rotation.x+=r.throwSpin.x*s,r.group.rotation.y+=r.throwSpin.y*s,r.group.rotation.z+=r.throwSpin.z*s,r.uniforms.uGlow.value*=Math.max(0,1-s*2.5),(r.animTime>=r.animDuration||r.group.position.y<-1.5)&&this.removeEntry(l)):a.has(l)||this.removeEntry(l)}createWoodVisual(e,t){const i=q[e.speciesId],s={uBurnProgress:{value:e.burnProgress},uGlow:{value:e.glowIntensity},uWetness:{value:e.wetness},uTime:{value:0},uSeed:{value:e.seed},uHighlight:{value:0},uFireCenter:{value:new v(0,.16,0)},uFireReach:{value:.55}},o=new D;o.userData.woodId=e.id;const a=[],l=this.glbTemplates.get(e.speciesId);let r=!1;if(l)this.populateGroupFromGlb(o,l,e.id,e.speciesId,s,a),r=!0;else{const n=this.textures.getWoodPBR(e.speciesId),c=this.textures.getWoodEndGrainPBR(),u=new _({map:n.map,normalMap:n.normalMap,roughnessMap:n.roughnessMap,color:new S(i.barkColor).lerp(new S("#ffffff"),.48),roughness:i.barkRoughness,metalness:.02});this.injectCharringShader(u,s);const d=new _({map:c.map,normalMap:c.normalMap,normalScale:new k(1.5,1.5),color:new S(i.innerColor).lerp(new S("#ffffff"),.35),roughness:.94,metalness:.01});if(this.injectCharringShader(d,s),a.push(u,d),i.isCluster)for(let m=0;m<3;m++){const p=i.length*(.82+e.seed*(m+3)%1*.34),g=i.radius*(.78+e.seed*(m+7)%1*.42),x=this.createOrganicLogGeometry(g,p,e.seed+m*17,8,6),M=new C(x,[u,d,d]);M.position.set((m-1)*.032,m%2*.018,(m-1)*.024),M.rotation.set((m-1)*.18,m*.65,(m-1)*.22),M.castShadow=!0,M.receiveShadow=!0,M.userData.woodId=e.id,o.add(M)}else{const m=this.createOrganicLogGeometry(i.radius,i.length,e.seed,12,8),p=new C(m,[u,d,d]);p.castShadow=!0,p.receiveShadow=!0,p.userData.woodId=e.id,o.add(p)}}const h=new v(e.position.x,e.position.y,e.position.z);return o.position.copy(h),o.quaternion.set(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w),{id:e.id,speciesId:e.speciesId,group:o,usesGlb:r,uniforms:s,materials:a,animating:"none",animTime:0,animDuration:.48,startPos:t?t.clone():h.clone(),endPos:h,throwVel:new v,throwSpin:new v}}createOrganicLogGeometry(e,t,i,s,o){const a=new ie(e*.88,e*1.06,t,s,o,!1),l=a.attributes.position;for(let r=0;r<l.count;r++){let h=l.getX(r);const n=l.getY(r);let c=l.getZ(r);const u=Math.atan2(c,h),d=n/(t*.5),m=Math.sin(d*2.1+i)*e*.35,p=Math.cos(d*1.7+i*1.3)*e*.28,g=1+Math.sin(u*3+d*4.5+i)*.08+Math.cos(u*5-d*6+i*2.1)*.05;h=h*g+m,c=c*g+p,l.setXYZ(r,h,n,c)}return a.computeVertexNormals(),a}injectCharringShader(e,t){e.customProgramCacheKey=()=>"bonfire-charring-wood-v1",e.onBeforeCompile=i=>{i.uniforms.uBurnProgress=t.uBurnProgress,i.uniforms.uGlow=t.uGlow,i.uniforms.uWetness=t.uWetness,i.uniforms.uTime=t.uTime,i.uniforms.uSeed=t.uSeed,i.uniforms.uHighlight=t.uHighlight,i.uniforms.uFireCenter=t.uFireCenter,i.uniforms.uFireReach=t.uFireReach,i.vertexShader=i.vertexShader.replace("#include <common>",`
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
          `)}}removeEntry(e){const t=this.entries.get(e);if(t){this.group.remove(t.group),t.usesGlb||t.group.traverse(i=>{i.isMesh&&i.geometry.dispose()});for(const i of t.materials)i.dispose();this.entries.delete(e)}}dispose(){for(const e of[...this.entries.keys()])this.removeEntry(e)}}const pe="WORLD",_e="SPHERE",Ss="BOX",Ts="BEZIER";function fe(f){return{blending:f,discardBackgroundColor:!1,backgroundColorTolerance:1,backgroundColor:{r:1,g:1,b:1},transparent:!0,depthTest:!0,depthWrite:!1}}function Ce(f,e,t){return{isActive:!0,useRandomOffset:!0,strength:f,frequency:e,octaves:2,positionAmount:t,rotationAmount:0,sizeAmount:0}}function Ge(f,e,t){return{isActive:!0,linear:{x:f,y:e,z:t},orbital:{x:0,y:0,z:0}}}const Ps=`
  attribute float aSize;
  attribute float aAlpha;
  varying float vAlpha;

  void main() {
    vAlpha = aAlpha;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (240.0 / max(0.35, -mvPos.z));
    gl_Position = projectionMatrix * mvPos;
  }
`,ks=`
  precision highp float;
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.005) discard;
    vec4 tex = texture2D(uMap, gl_PointCoord);
    gl_FragColor = vec4(tex.rgb * uColor, tex.a * vAlpha);
  }
`;class _s{group=new D;embers;smoke;steam;ash;waterSplash;fireflies;sparkPool;ashPool;steamPool;burstSparkTimer=0;burstAshTimer=0;splashTimer=0;particleMul;sparkSpawnAccum=0;ashSpawnAccum=0;steamSpawnAccum=0;constructor(e,t){this.particleMul=t.particleMultiplier;const i=e.getParticleTexture("ember"),s=e.getParticleTexture("smoke"),o=e.getParticleTexture("ash"),a=e.getParticleTexture("droplet");this.embers=me({duration:5,looping:!0,maxParticles:Math.round(110*this.particleMul),startLifetime:{min:1.2,max:2.8},startSpeed:{min:.14,max:.34},startSize:{min:.18,max:.34},startOpacity:{min:.9,max:1},startColor:{min:{r:1,g:.45,b:.06},max:{r:1,g:.92,b:.4}},gravity:-.65,simulationSpace:pe,emission:{rateOverTime:24*this.particleMul},shape:{shape:_e,sphere:{radius:.16}},map:i,renderer:fe(be),velocityOverLifetime:Ge(.18,.95,-.04),noise:Ce(.55,1.4,.45)}),this.embers.instance.position.set(0,.26,0),this.group.add(this.embers.instance),this.smoke=me({duration:6,looping:!0,maxParticles:Math.round(60*this.particleMul),startLifetime:{min:2.6,max:4.8},startSpeed:{min:.08,max:.2},startSize:{min:2,max:3.6},startRotation:{min:0,max:360},startOpacity:{min:.09,max:.16},startColor:{min:{r:.24,g:.27,b:.32},max:{r:.44,g:.41,b:.39}},gravity:-.25,simulationSpace:pe,emission:{rateOverTime:8*this.particleMul},shape:{shape:_e,sphere:{radius:.16}},map:s,renderer:fe(ce),velocityOverLifetime:Ge(.24,.72,-.06),opacityOverLifetime:{isActive:!0,lifetimeCurve:{type:Ts,scale:1,bezierPoints:[{x:0,y:0,percentage:0},{x:.22,y:.85,percentage:.22},{x:1,y:0,percentage:1}]}},noise:Ce(.32,.7,.28)}),this.smoke.instance.position.set(0,.8,0),this.group.add(this.smoke.instance),this.steam=me({duration:5,looping:!0,maxParticles:Math.round(90*this.particleMul),startLifetime:{min:2.2,max:4.2},startSpeed:{min:.12,max:.34},startSize:{min:3.6,max:6.4},startRotation:{min:0,max:360},startOpacity:{min:.42,max:.68},startColor:{min:{r:.78,g:.84,b:.92},max:{r:.96,g:.98,b:1}},gravity:-.42,simulationSpace:pe,emission:{rateOverTime:32*this.particleMul},shape:{shape:_e,sphere:{radius:.22}},map:s,renderer:fe(ce),velocityOverLifetime:Ge(.18,1.15,-.08),noise:Ce(.42,.9,.35)}),this.steam.instance.position.set(0,.22,0),this.steam.pauseEmitter(),this.group.add(this.steam.instance),this.ash=me({duration:5,looping:!0,maxParticles:Math.round(60*this.particleMul),startLifetime:{min:1.8,max:3.6},startSpeed:{min:.08,max:.22},startSize:{min:.2,max:.38},startRotation:{min:0,max:360},startOpacity:{min:.55,max:.88},startColor:{min:{r:.45,g:.43,b:.42},max:{r:.82,g:.78,b:.74}},gravity:-.3,simulationSpace:pe,emission:{rateOverTime:10*this.particleMul},shape:{shape:_e,sphere:{radius:.2}},map:o,renderer:fe(ce),velocityOverLifetime:Ge(.22,.65,-.06),noise:Ce(.65,1.1,.5)}),this.ash.instance.position.set(0,.3,0),this.group.add(this.ash.instance),this.waterSplash=me({duration:2,looping:!0,maxParticles:Math.round(80*this.particleMul),startLifetime:{min:.45,max:.95},startSpeed:{min:1.4,max:3.1},startSize:{min:.18,max:.36},startOpacity:{min:.65,max:.95},startColor:{min:{r:.65,g:.78,b:.92},max:{r:.92,g:.97,b:1}},gravity:6.5,simulationSpace:pe,emission:{rateOverTime:120*this.particleMul},shape:{shape:_e,sphere:{radius:.18}},map:a,renderer:fe(ce)}),this.waterSplash.instance.position.set(0,.24,0),this.waterSplash.pauseEmitter(),this.group.add(this.waterSplash.instance),this.fireflies=me({duration:10,looping:!0,maxParticles:Math.round(28*this.particleMul),startLifetime:{min:4.5,max:9},startSpeed:{min:.05,max:.16},startSize:{min:.34,max:.64},startOpacity:{min:.55,max:.95},startColor:{min:{r:.78,g:.95,b:.35},max:{r:1,g:.88,b:.42}},gravity:0,simulationSpace:pe,emission:{rateOverTime:2.5*this.particleMul},shape:{shape:Ss,box:{scale:{x:8.5,y:1.8,z:4.2}}},map:i,renderer:fe(be),noise:Ce(.35,.45,.65)}),this.fireflies.instance.position.set(0,1.35,-3.4),this.group.add(this.fireflies.instance),this.sparkPool=this.createPool(Math.round(130*this.particleMul),i,new S("#ffaa38"),be,14),this.ashPool=this.createPool(Math.round(110*this.particleMul),o,new S("#786e67"),ce,13),this.steamPool=this.createPool(Math.round(140*this.particleMul),s,new S("#c6d6e6"),ce,15)}createPool(e,t,i,s,o){const a=new Float32Array(e*3),l=new Float32Array(e*3),r=new Float32Array(e).fill(999),h=new Float32Array(e).fill(1),n=new Float32Array(e).fill(0),c=new Float32Array(e).fill(0),u=new Float32Array(e);for(let g=0;g<e;g++)u[g]=Math.random()*100;const d=new nt;d.setAttribute("position",new $e(a,3)),d.setAttribute("aSize",new $e(n,1)),d.setAttribute("aAlpha",new $e(c,1));const m=new $({vertexShader:Ps,fragmentShader:ks,uniforms:{uMap:{value:t},uColor:{value:i}},transparent:!0,depthWrite:!1,depthTest:!0,blending:s}),p=new li(d,m);return p.frustumCulled=!1,p.renderOrder=o,this.group.add(p),{points:p,positions:a,velocities:l,ages:r,lifetimes:h,sizes:n,alphas:c,seeds:u,count:e,cursor:0}}spawnInPool(e,t,i,s,o,a,l,r,h){const n=e.cursor;e.cursor=(e.cursor+1)%e.count,e.positions[n*3]=t,e.positions[n*3+1]=i,e.positions[n*3+2]=s,e.velocities[n*3]=o,e.velocities[n*3+1]=a,e.velocities[n*3+2]=l,e.ages[n]=0,e.lifetimes[n]=h,e.sizes[n]=r,e.alphas[n]=1}stepPool(e,t,i,s,o){for(let a=0;a<e.count;a++){const l=e.ages[a],r=e.lifetimes[a];if(l>=r){e.alphas[a]=0;continue}const h=l+t;e.ages[a]=h;const n=h/r,c=e.seeds[a],u=a*3;e.velocities[u]+=(s.dirX*s.strength*o.windScale+Math.sin(i*3.1+c)*o.swirl)*t,e.velocities[u+1]+=o.buoyancy*t,e.velocities[u+2]+=(s.dirZ*s.strength*o.windScale+Math.cos(i*2.7+c*1.3)*o.swirl)*t;const d=Math.max(.85,1-t*.45);e.velocities[u]*=d,e.velocities[u+2]*=d,e.positions[u]+=e.velocities[u]*t,e.positions[u+1]+=e.velocities[u+1]*t,e.positions[u+2]+=e.velocities[u+2]*t,e.sizes[a]+=o.growRate*t;const m=Math.min(1,n/.14),p=Math.max(0,1-Math.pow(Math.max(0,(n-.35)/.65),1.4));e.alphas[a]=m*p*o.maxAlpha}e.points.geometry.attributes.position.needsUpdate=!0,e.points.geometry.attributes.aSize.needsUpdate=!0,e.points.geometry.attributes.aAlpha.needsUpdate=!0}triggerSparkBurst(e=.55){this.burstSparkTimer=Math.max(this.burstSparkTimer,e)}triggerAshBurst(e=1.8){this.burstAshTimer=Math.max(this.burstAshTimer,e)}triggerWaterSplash(){this.splashTimer=.48}getActiveAshParticleCount(){let e=0;for(let t=0;t<this.ashPool.count;t++)this.ashPool.ages[t]<this.ashPool.lifetimes[t]&&e++;return e}getActiveSparkParticleCount(){let e=0;for(let t=0;t<this.sparkPool.count;t++)this.sparkPool.ages[t]<this.sparkPool.lifetimes[t]&&e++;return e}update(e,t,i,s,o){this.burstSparkTimer=Math.max(0,this.burstSparkTimer-e),this.burstAshTimer=Math.max(0,this.burstAshTimer-e),this.splashTimer=Math.max(0,this.splashTimer-e);const a=i.fireCenterX,l=i.fireCenterZ;this.embers.instance.position.set(a,.24,l),this.smoke.instance.position.set(a,.75+i.intensity*.2,l),this.steam.instance.position.set(a,.2,l),this.ash.instance.position.set(a,.28,l),this.waterSplash.instance.position.set(a,.22,l);const r=i.phase!=="extinguished";if(r&&i.intensity>.08?(this.embers.resumeEmitter(),this.ash.resumeEmitter()):(this.embers.pauseEmitter(),this.ash.pauseEmitter()),i.smokeLevel>.08?this.smoke.resumeEmitter():this.smoke.pauseEmitter(),i.steamLevel>.03?this.steam.resumeEmitter():this.steam.pauseEmitter(),this.splashTimer>0?this.waterSplash.resumeEmitter():this.waterSplash.pauseEmitter(),r&&(i.intensity>.06||i.blowBoost>.1)){const h=(38*i.intensity*o+i.blowBoost*120+i.keroseneFuel*85+(this.burstSparkTimer>0?90:0))*this.particleMul;for(this.sparkSpawnAccum+=h*e;this.sparkSpawnAccum>=1;){this.sparkSpawnAccum-=1;const n=Math.random()*Math.PI*2,c=.04+Math.random()*.28;this.spawnInPool(this.sparkPool,a+Math.cos(n)*c,.12+Math.random()*.34,l+Math.sin(n)*c,(Math.random()-.5)*.45+s.dirX*s.strength*.45,.72+Math.random()*1.05+i.blowBoost*.95+i.keroseneFuel*.65,(Math.random()-.5)*.45-i.blowBoost*.45,.018+Math.random()*.034,.95+Math.random()*1.65)}}if(r&&(i.intensity>.06||i.emberHeat>.2)){const h=(16*Math.max(.35,i.intensity)+i.paperFlare*48+i.blowBoost*36+(this.burstAshTimer>0?45:0))*this.particleMul;for(this.ashSpawnAccum+=h*e;this.ashSpawnAccum>=1;){this.ashSpawnAccum-=1;const n=Math.random()*Math.PI*2,c=Math.random()*.3;this.spawnInPool(this.ashPool,a+Math.cos(n)*c,.22+Math.random()*.32,l+Math.sin(n)*c,(Math.random()-.5)*.32+s.dirX*s.strength*.48,.42+Math.random()*.55+i.paperFlare*.5,(Math.random()-.5)*.32,.024+Math.random()*.032,1.8+Math.random()*2.4)}}if(i.steamLevel>.025){const h=(26+i.steamLevel*52)*this.particleMul;for(this.steamSpawnAccum+=h*e;this.steamSpawnAccum>=1;){this.steamSpawnAccum-=1;const n=Math.random()*Math.PI*2,c=Math.random()*.36;this.spawnInPool(this.steamPool,a+Math.cos(n)*c,.12+Math.random()*.18,l+Math.sin(n)*c,(Math.random()-.5)*.38+s.dirX*s.strength*.45,.55+Math.random()*.52*i.steamLevel,(Math.random()-.5)*.32,.95+Math.random()*.72,2.6+Math.random()*2.4)}}this.stepPool(this.sparkPool,e,t,s,{buoyancy:.35,swirl:1.45,growRate:-.018,maxAlpha:.98,windScale:.85}),this.stepPool(this.ashPool,e,t,s,{buoyancy:.12,swirl:1.85,growRate:-.002,maxAlpha:.54,windScale:1.15}),this.stepPool(this.steamPool,e,t,s,{buoyancy:.24,swirl:.95,growRate:.62,maxAlpha:.24,windScale:.72}),fi({now:performance.now(),delta:e,elapsed:t})}dispose(){this.embers.dispose(),this.smoke.dispose(),this.steam.dispose(),this.ash.dispose(),this.waterSplash.dispose(),this.fireflies.dispose();for(const e of[this.sparkPool,this.ashPool,this.steamPool])e.points.geometry.dispose(),e.points.material.dispose()}}class Cs{group=new D;bootsLoaded=!1;leftLegGroup=new D;rightLegGroup=new D;leftBootPivot=new D;rightBootPivot=new D;disposables=[];constructor(e){const t=e.getEnvPBR("fabric_pants",[3.5,7.5]),i=new _({map:t.map,normalMap:t.normalMap,normalScale:new k(2.2,2.2),roughnessMap:t.roughnessMap,roughness:.95,metalness:0,color:new S("#21271f")});this.disposables.push(i);const s={side:"left",points:[new v(-.48,.24,1.56),new v(-.44,.35,1.24),new v(-.39,.41,.96),new v(-.35,.29,.72),new v(-.32,.2,.52)],bootAnchor:new v(-.31,.14,.54),bootRotation:new ye(.62,Math.PI+.24,-.06),bootScale:.92},o={side:"right",points:[new v(.48,.21,1.54),new v(.43,.3,1.22),new v(.39,.34,.96),new v(.37,.25,.72),new v(.35,.22,.49)],bootAnchor:new v(.34,.16,.46),bootRotation:new ye(.76,Math.PI-.18,.08),bootScale:.94},a=this.buildSculptedTrouserMesh(s,i),l=this.buildSculptedTrouserMesh(o,i);this.leftBootPivot.position.copy(s.bootAnchor),this.leftBootPivot.rotation.copy(s.bootRotation),this.rightBootPivot.position.copy(o.bootAnchor),this.rightBootPivot.rotation.copy(o.bootRotation),this.leftLegGroup.add(a,this.leftBootPivot),this.rightLegGroup.add(l,this.rightBootPivot),this.group.add(this.leftLegGroup,this.rightLegGroup),this.loadCC0RiverBoots(s.bootScale,o.bootScale)}buildSculptedTrouserMesh(e,t){const i=new hi(e.points),s=40,o=24,a=i.computeFrenetFrames(s,!1),l=[],r=[],h=[],n=e.side==="left"?-1:1,c=e.side==="left"?1.3:4.7,u=new v(0,1,0),d=new v,m=new v,p=new v;for(let y=0;y<=s;y++){const b=y/s;i.getPointAt(b,d);const T=a.tangents[y];m.crossVectors(T,u).normalize(),m.lengthSq()<.01&&m.set(1,0,0),p.crossVectors(m,T).normalize();const P=.122*(1-b*.42),z=Math.exp(-Math.pow((b-.5)/.14,2))*.014,B=Math.exp(-Math.pow((b-.72)/.12,2))*.008,E=Math.exp(-Math.pow((b-.96)/.07,2))*.011,W=P+z+B+E,se=Math.exp(-Math.pow((b-.52)/.15,2)),J=Math.exp(-Math.pow((b-.92)/.1,2));for(let I=0;I<=o;I++){const w=I/o,G=w*Math.PI*2,R=Math.cos(G),O=Math.sin(G),K=W*(1.06-b*.06),V=W*(.94+Math.exp(-Math.pow((b-.5)/.12,2))*.06),ae=Math.sin(b*26+R*2.2*n+c)*.0065*se+Math.cos(b*42-O*1.8+c*1.5)*.004*(se+J),de=Math.pow(Math.abs(R),18)*.0035,Fe=O<0?Math.abs(O)*.006*(1-b*.5):0,j=1+(ae+de)/Math.max(.05,W),oe=R*K*j,re=O*V*j-Fe,le=d.x+m.x*oe+p.x*re,Y=d.y+m.y*oe+p.y*re,Vt=d.z+m.z*oe+p.z*re;l.push(le,Y,Vt),r.push(w,b)}}const g=o+1;for(let y=0;y<s;y++)for(let b=0;b<o;b++){const T=y*g+b,P=(y+1)*g+b,z=(y+1)*g+(b+1),B=y*g+(b+1);h.push(T,P,B),h.push(P,z,B)}const x=new nt;x.setAttribute("position",new qe(l,3)),x.setAttribute("uv",new qe(r,2)),x.setIndex(h),x.computeVertexNormals(),this.disposables.push(x);const M=new C(x,t);return M.castShadow=!0,M.receiveShadow=!0,M}loadCC0RiverBoots(e,t){new Ke().load(Z("models/river_boots.glb"),s=>{const o=s.scene,a=[];o.traverse(n=>{n.isMesh&&a.push(n)});let l=null,r=null;for(const n of a){const c=(n.name||"").toLowerCase();c.includes("_l")||c.endsWith(".l")?l=n:(c.includes("_r")||c.endsWith(".r"))&&(r=n)}!l&&a[0]&&(l=a[0]),!r&&a[1]&&(r=a[1]);const h=(n,c,u)=>{if(!n)return;const d=n.clone(!0);d.position.set(0,0,0),d.rotation.set(0,0,0),d.scale.setScalar(u);const m=new je().setFromObject(d),p=new v;m.getCenter(p),d.position.set(-p.x,-m.min.y-.04,-p.z+.04),d.traverse(g=>{if(g.isMesh){const x=g;x.castShadow=!0,x.receiveShadow=!0;const M=Array.isArray(x.material)?x.material:[x.material];for(const y of M)y instanceof _&&(y.color.multiplyScalar(.75),y.roughness=Math.max(.55,y.roughness))}}),c.add(d)};h(l,this.leftBootPivot,e),h(r,this.rightBootPivot,t),this.bootsLoaded=!0},void 0,s=>{console.warn("Could not load /models/river_boots.glb:",s)})}update(e){const t=Math.sin(e*1.35)*.0045;this.leftLegGroup.position.y=t,this.rightLegGroup.position.y=t*.7,this.rightBootPivot.rotation.x=.76+Math.sin(e*.55)*.015,this.leftBootPivot.rotation.x=.62+Math.cos(e*.48+.9)*.012}dispose(){for(const e of[this.leftBootPivot,this.rightBootPivot])e.traverse(t=>{if(t.isMesh){const i=t;i.geometry.dispose();const s=Array.isArray(i.material)?i.material:[i.material];for(const o of s)o.dispose()}});for(const e of this.disposables)e.dispose()}}class As{group=new D;handWorldAnchor=new v(.24,.5,.9);hdHandLoaded=!1;rightHandLoaded=!1;get bootsLoaded(){return this.legsRig.bootsLoaded}leftHand;rightHand;legsRig;gestureType="none";gestureTimer=0;gestureDuration=.65;disposables=[];constructor(e){this.legsRig=new Cs(e),this.group.add(this.legsRig.group),this.buildBothArmsAndLoadHDHands(e)}createHandLimb(e,t,i,s,o){const a=new D,l=new D;a.add(l),a.position.copy(i),a.rotation.copy(s);const r=new at(.036,.011,10,18),h=new C(r,t);h.position.set(0,.002,.016),a.add(h);const n=new ie(.039,.055,1,16);n.rotateX(Math.PI/2);const c=new C(n,t);return c.castShadow=!0,c.receiveShadow=!0,this.group.add(a,c),this.disposables.push(r,n),{pivot:a,modelRoot:l,forearm:c,elbowAnchor:o.clone(),pos:i.clone(),target:i.clone(),rot:s.clone(),rotTarget:s.clone(),grip:.2,gripTarget:.2,uniforms:{uTime:{value:e==="left"?0:2.3},uCurl:{value:.2},uSplay:{value:.15},uFirePos:{value:new v(0,.45,0)},uFireIntensity:{value:1}}}}buildBothArmsAndLoadHDHands(e){const t=e.getEnvPBR("fabric_pants",[2,3]),i=new _({map:t.map,normalMap:t.normalMap,roughness:.94,metalness:0,color:new S("#1a1f1d")});this.disposables.push(i),this.leftHand=this.createHandLimb("left",i,new v(-.31,.51,.96),new ye(.06,-.2,-.18),new v(-.62,.4,1.52)),this.rightHand=this.createHandLimb("right",i,new v(.3,.49,.94),new ye(.04,.24,.2),new v(.62,.38,1.52)),new Ke().load(Z("models/female_hand.glb"),o=>{const a=o.scene,l=.0112,r=a.clone(!0);r.scale.set(-l,l,l),r.rotation.set(-Math.PI/2,Math.PI,0),r.position.set(.008,.004,.025),this.applyWarmSkinMaterial(r,this.leftHand.uniforms),this.leftHand.modelRoot.add(r),this.hdHandLoaded=!0;const h=a;h.scale.set(l,l,l),h.rotation.set(-Math.PI/2,Math.PI,0),h.position.set(-.008,.004,.025),this.applyWarmSkinMaterial(h,this.rightHand.uniforms),this.rightHand.modelRoot.add(h),this.rightHandLoaded=!0},void 0,o=>{console.warn("Could not load /models/female_hand.glb:",o)})}applyWarmSkinMaterial(e,t){e.traverse(i=>{if(i.isMesh){const s=i;s.castShadow=!0,s.receiveShadow=!0;const a=(Array.isArray(s.material)?s.material:[s.material]).map(l=>{const r=l,h=new _({map:r.map??null,normalMap:r.normalMap??null,normalScale:new k(1.75,1.75),roughnessMap:r.roughnessMap??null,aoMap:r.aoMap??null,aoMapIntensity:.72,color:new S("#c68c6b"),roughness:.64,metalness:0,side:Ze});return this.injectOrganicHandShader(h,t),h});s.material=Array.isArray(s.material)?a:a[0]}})}injectOrganicHandShader(e,t){e.onBeforeCompile=i=>{i.uniforms.uTime=t.uTime,i.uniforms.uCurl=t.uCurl,i.uniforms.uSplay=t.uSplay,i.uniforms.uFirePos=t.uFirePos,i.uniforms.uFireIntensity=t.uFireIntensity,i.vertexShader=i.vertexShader.replace("#include <common>",`
          #include <common>
          uniform float uTime;
          uniform float uCurl;
          uniform float uSplay;
          varying vec3 vHandWorldPos;
          varying float vFingerMask;
          `).replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float fingerT = smoothstep(14.0, 24.5, position.z);
          float tipT = smoothstep(18.5, 24.7, position.z);
          vFingerMask = fingerT;

          float fingerWave = sin(uTime * 1.35 + position.x * 0.55) * 0.24 +
                             cos(uTime * 0.82 - position.x * 0.38) * 0.14;

          float curlAngle = (uCurl * 1.15 + fingerWave * 0.18) * fingerT;
          float pivotZ = 15.2;
          float dz = max(0.0, position.z - pivotZ);
          float sC = sin(curlAngle * 0.58);
          float cC = cos(curlAngle * 0.58);
          transformed.y -= dz * sC * 0.72 + tipT * tipT * uCurl * 1.35;
          transformed.z = pivotZ + dz * cC - (1.0 - step(pivotZ, position.z)) * (pivotZ - position.z);

          transformed.x += (position.x - 0.5) * uSplay * fingerT * 0.12;
          `).replace("#include <worldpos_vertex>",`
          #include <worldpos_vertex>
          vHandWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          `),i.fragmentShader=i.fragmentShader.replace("#include <common>",`
          #include <common>
          uniform vec3 uFirePos;
          uniform float uFireIntensity;
          varying vec3 vHandWorldPos;
          varying float vFingerMask;
          `).replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          vec3 toFire = normalize(uFirePos - vHandWorldPos);
          vec3 viewDirW = normalize(cameraPosition - vHandWorldPos);
          float fireDist = length(uFirePos - vHandWorldPos);
          float atten = 1.0 / (1.0 + 0.85 * fireDist * fireDist);
          float rim = pow(clamp(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 0.0, 1.0), 2.0);
          float backScatter = pow(max(0.0, dot(viewDirW, -toFire)), 2.5);
          float sss = (rim * 0.42 + backScatter * 0.58) * (0.35 + vFingerMask * 0.65) * atten * uFireIntensity;
          totalEmissiveRadiance += vec3(0.95, 0.34, 0.1) * sss * 0.55;
          `)}}triggerGesture(e){this.gestureType=e,this.gestureTimer=0,this.gestureDuration=e==="pour"?1.05:e==="match"?.8:.55}setInteractiveTarget(e,t){e&&(this.rightHand.target.copy(e),this.rightHand.target.y=Math.max(.18,Math.min(.8,this.rightHand.target.y+.08)),this.rightHand.gripTarget=t?.92:.16,this.rightHand.rotTarget.set(t?-.3:-.12,-e.x*.38,.16-e.x*.18))}updateLimbTransform(e,t,i,s,o,a){const l=1-Math.exp(-t*a);e.pos.lerp(e.target,l),e.rot.x+=(e.rotTarget.x-e.rot.x)*l,e.rot.y+=(e.rotTarget.y-e.rot.y)*l,e.rot.z+=(e.rotTarget.z-e.rot.z)*l,e.grip+=(e.gripTarget-e.grip)*l,e.pivot.position.copy(e.pos),e.pivot.rotation.copy(e.rot),e.uniforms.uTime.value=i+s,e.uniforms.uCurl.value=e.grip,e.uniforms.uSplay.value=(1-e.grip)*.34,e.uniforms.uFirePos.value.set(o.fireCenterX,.42,o.fireCenterZ),e.uniforms.uFireIntensity.value=o.phase==="extinguished"?0:Math.min(1.6,o.intensity),e.pivot.updateMatrixWorld(!0);const r=new v(0,0,.016).applyMatrix4(e.pivot.matrixWorld),h=e.elbowAnchor.distanceTo(r);e.forearm.position.lerpVectors(e.elbowAnchor,r,.5),e.forearm.scale.set(1,1,Math.max(.15,h)),e.forearm.lookAt(r)}update(e,t,i,s,o,a){const l=Math.sin(t*1.35)*.005;this.legsRig.update(t),this.gestureType!=="none"&&(this.gestureTimer+=e,this.gestureTimer>=this.gestureDuration&&(this.gestureType="none"));const r=i.phase==="burning"||i.phase==="smoldering",h=Math.min(.18,i.keroseneFuel*.16+Math.max(0,i.intensity-1.15)*.12);if(s==="blowpipe"){const n=o?Math.sin(t*22)*.003:0;this.leftHand.target.set(-.2+n,.52+l*1.4,.78),this.leftHand.rotTarget.set(.1,-.24,-.28),this.leftHand.gripTarget=.84}else{const n=Math.sin(t*.42)*.5+.5,c=r?.06+n*.12-h:-.01,u=Math.sin(t*.64)*.016+Math.cos(t*.28)*.01,d=Math.sin(t*.88+.7)*.012+l*2;this.leftHand.target.set(-.31+c*.26+u,.5+c*.08+d,.96-c*.72);const m=r?.26+n*.3:.06;this.leftHand.rotTarget.set(.06-m*.14,-.22-c*.14+Math.sin(t*.52)*.04,-.16-m*.22),this.leftHand.gripTarget=r?.12+(1-n)*.2:.34}if(!(s==="move_wood"&&a))if(this.gestureType!=="none"){const n=Math.min(1,this.gestureTimer/this.gestureDuration),c=Math.sin(n*Math.PI);this.gestureType==="toss"?(this.rightHand.target.set(.24-c*.2,.52+c*.14,.9-c*.46),this.rightHand.rotTarget.set(-.24*c,.18+c*.22,.14),this.rightHand.gripTarget=n<.45?.78:.06):this.gestureType==="pour"?(this.rightHand.target.set(.18,.62,.6),this.rightHand.rotTarget.set(.36*c,.2,.55*c),this.rightHand.gripTarget=.82):this.gestureType==="match"&&(this.rightHand.target.set(.18-c*.16,.56+c*.15,.84-c*.44),this.rightHand.rotTarget.set(-.34*c,.14,.12),this.rightHand.gripTarget=n<.5?.68:.04)}else{const n=Math.sin(t*.37+1.85)*.5+.5,c=r?.05+n*.13-h:-.01,u=Math.sin(t*.58+1.4)*.016+Math.cos(t*.31)*.01,d=Math.sin(t*.82+2.1)*.012+l*1.8;this.rightHand.target.set(.3-c*.26+u,.47+c*.08+d,.95-c*.74);const m=r?.28+n*.3:.06;this.rightHand.rotTarget.set(.04-m*.12,.24+c*.14+Math.sin(t*.49+1.1)*.04,.18+m*.22),this.rightHand.gripTarget=r?.1+(1-n)*.22:.34}this.updateLimbTransform(this.leftHand,e,t,0,i,4.8),this.updateLimbTransform(this.rightHand,e,t,2.3,i,s==="move_wood"&&a?15:4.8),this.handWorldAnchor.set(0,0,-.16).applyMatrix4(this.rightHand.pivot.matrixWorld)}dispose(){for(const e of[this.leftHand,this.rightHand])e.modelRoot.traverse(t=>{if(t.isMesh){const i=t;i.geometry.dispose();const s=Array.isArray(i.material)?i.material:[i.material];for(const o of s)o.dispose()}});this.legsRig.dispose();for(const e of this.disposables)e.dispose()}}class Rs{group=new D;blowDirXZ=new k(.18,-.98).normalize();papers=[];blowpipeGroup=new D;blowpipeVisibility=0;airRings=[];keroGroup=new D;keroStream;keroTimer=-1;bucketGroup=new D;waterArc;bucketTimer=-1;matchGroup=new D;matchLight;matchFlameMesh;matchState="hidden";matchTimer=0;matchStart=new v;matchEnd=new v;disposables=[];constructor(){this.buildBlowpipe();const{stream:e}=this.buildKeroseneProp();this.keroStream=e;const{arc:t}=this.buildWaterBucketProp();this.waterArc=t;const{light:i,flame:s}=this.buildMatchstickProp();this.matchLight=i,this.matchFlameMesh=s}buildBlowpipe(){const e=new _({color:new S("#7a623c"),roughness:.72,metalness:.08}),t=new _({color:new S("#18130e"),roughness:.95,side:rt}),i=new _({color:new S("#b89248"),roughness:.35,metalness:.75}),s=new _({color:new S("#2c241d"),roughness:.88,metalness:.25}),o=.88,a=new ie(.017,.021,o,14,1,!0);a.rotateX(Math.PI/2);const l=new C(a,e);l.castShadow=!0;const r=new ie(.013,.016,o+.002,12,1,!0);r.rotateX(Math.PI/2);const h=new C(r,t),n=new ie(.0185,.0185,.075,14,1,!0);n.rotateX(Math.PI/2);const c=new C(n,s);c.position.z=-o*.5+.036;const u=new ie(.023,.023,.055,14,1,!0);u.rotateX(Math.PI/2);const d=new C(u,i);d.position.z=o*.5-.025;const m=new at(.02,.0035,8,16),p=new C(m,i);p.position.z=-.1;const g=new C(m,i);g.position.z=.16,this.blowpipeGroup.add(l,h,c,d,p,g);const x=new ci(.01,.024,16);for(let M=0;M<4;M++){const y=new st({color:new S("#ffd9a8"),transparent:!0,opacity:0,depthWrite:!1,side:Ze,blending:be}),b=new C(x,y);b.position.z=-o*.5-.04,this.blowpipeGroup.add(b),this.airRings.push(b),this.disposables.push(y)}this.blowpipeGroup.position.set(-.22,.54,.72),this.blowpipeGroup.rotation.set(-.48,-.24,0),this.blowpipeGroup.visible=!1,this.group.add(this.blowpipeGroup),this.disposables.push(e,t,i,s,a,r,n,u,m,x)}buildKeroseneProp(){const e=new _({color:new S("#7c2c1f"),roughness:.48,metalness:.58}),t=new _({color:new S("#b59f74"),roughness:.4,metalness:.75}),i=new ot(.14,.24,.09),s=new C(i,e);s.castShadow=!0;const o=new ie(.008,.016,.075,10),a=new C(o,t);a.position.set(.03,.15,0),a.rotation.z=-.35;const l=new ut(new v(.05,.17,0),new v(.24,.02,-.14),new v(.32,-.45,-.28)),r=new dt(l,14,.009,8,!1),h=new _({color:new S("#ffd480"),roughness:.12,metalness:.1,transparent:!0,opacity:.72}),n=new C(r,h);return this.keroGroup.add(s,a,n),this.keroGroup.visible=!1,this.group.add(this.keroGroup),this.disposables.push(e,t,i,o,r,h),{stream:n}}buildWaterBucketProp(){const e=new _({color:new S("#5a6772"),roughness:.45,metalness:.72,side:Ze}),t=new _({color:new S("#34393e"),roughness:.6,metalness:.6}),i=new ie(.16,.115,.27,16,1,!0),s=new C(i,e);s.castShadow=!0;const o=new Et(.115,16);o.rotateX(Math.PI/2);const a=new C(o,e);a.position.y=-.135;const l=new at(.16,.008,6,18,Math.PI),r=new C(l,t);r.position.y=.12;const h=new ut(new v(-.12,.12,0),new v(-.36,.06,-.12),new v(-.52,-.58,-.22)),n=new dt(h,16,.045,10,!1),c=new _({color:new S("#a4d4f4"),roughness:.15,metalness:.08,transparent:!0,opacity:.78}),u=new C(n,c);return this.bucketGroup.add(s,a,r,u),this.bucketGroup.visible=!1,this.group.add(this.bucketGroup),this.disposables.push(e,t,i,o,l,n,c),{arc:u}}buildMatchstickProp(){const e=new ot(.006,.006,.085),t=new _({color:new S("#d2b082"),roughness:.85}),i=new C(e,t),s=new zt(.008,8,8),o=new _({color:new S("#b8281c"),emissive:new S("#ff5511"),emissiveIntensity:1.2}),a=new C(s,o);a.position.z=-.045;const l=new Dt(.016,.052,8),r=new st({color:new S("#ffd866"),transparent:!0,opacity:.95,blending:be,depthWrite:!1}),h=new C(l,r);h.position.set(0,.025,-.045);const n=new Oe("#ffaa38",0,2.2,2);return n.position.set(0,.03,-.045),this.matchGroup.add(i,a,h,n),this.matchGroup.visible=!1,this.group.add(this.matchGroup),this.disposables.push(e,t,s,o,l,r),{light:n,flame:h}}spawnWastePapers(e,t,i){for(let s=0;s<3;s++){const o=new Bt(.048+Math.random()*.018,1),a=o.attributes.position;for(let c=0;c<a.count;c++){const u=.72+Math.random()*.56;a.setXYZ(c,a.getX(c)*u,a.getY(c)*u,a.getZ(c)*u)}o.computeVertexNormals();const l=new _({color:new S(s===1?"#d8cfc0":"#cbc4b6"),roughness:.92,emissive:new S("#000000"),emissiveIntensity:0}),r=new C(o,l);r.castShadow=!0,r.position.copy(e),this.group.add(r);const h=Math.random()*Math.PI*2,n=.04+Math.random()*.15;this.papers.push({mesh:r,age:-s*.1,startPos:e.clone(),endPos:new v(t.x+Math.cos(h)*n,.14+Math.random()*.06,t.y+Math.sin(h)*n),spin:new v((Math.random()-.5)*9,(Math.random()-.5)*9,(Math.random()-.5)*9),willBurn:i})}}triggerKerosenePour(){this.keroTimer=0,this.keroGroup.visible=!0}triggerWaterBucket(){this.bucketTimer=0,this.bucketGroup.visible=!0}triggerMatchStrike(e){this.matchState="struck",this.matchTimer=0,this.matchGroup.visible=!0,this.matchGroup.position.copy(e),this.matchLight.intensity=1.8}triggerMatchThrow(e,t){this.matchState="thrown",this.matchTimer=0,this.matchStart.copy(e),this.matchEnd.set(t.x,.12,t.y)}update(e,t,i,s,o,a){const l=i?1:0;if(this.blowpipeVisibility+=(l-this.blowpipeVisibility)*Math.min(1,e*7),this.blowpipeVisibility>.02){this.blowpipeGroup.visible=!0;const r=this.blowpipeVisibility,h=s?Math.sin(t*28)*.003:0,n=U.lerp(-.65,-.18+h,r),c=U.lerp(.18,.47+Math.sin(t*1.8)*.008,r),u=U.lerp(1.15,.64,r);this.blowpipeGroup.position.set(n,c,u),this.blowpipeGroup.lookAt(o.x,.14,o.y),this.blowpipeGroup.rotateY(Math.PI),this.blowDirXZ.set(o.x-n,o.y-u).normalize();for(let d=0;d<this.airRings.length;d++){const m=this.airRings[d],p=m.material;if(s){const g=(t*4.2+d*.25)%1;m.position.z=-.46-g*.36;const x=.6+g*2.1;m.scale.set(x,x,1),p.opacity=Math.sin(g*Math.PI)*.24}else p.opacity=0}}else this.blowpipeGroup.visible=!1;if(this.keroTimer>=0){this.keroTimer+=e;const r=1.15,h=Math.min(1,this.keroTimer/r),n=Math.sin(h*Math.PI);this.keroGroup.position.set(U.lerp(-.62,-.24,n),U.lerp(.32,.66,n),U.lerp(.85,.36,n)),this.keroGroup.rotation.set(.2*n,.4,-1.08*n);const c=h>.22&&h<.78;this.keroStream.visible=c,this.keroStream.scale.set(1,.9+Math.sin(t*32)*.12,1),this.keroTimer>=r&&(this.keroTimer=-1,this.keroGroup.visible=!1)}if(this.bucketTimer>=0){this.bucketTimer+=e;const r=1.25,h=Math.min(1,this.bucketTimer/r),n=Math.sin(h*Math.PI);this.bucketGroup.position.set(U.lerp(.85,.46,n),U.lerp(.35,.72,n),U.lerp(.72,.28,n)),this.bucketGroup.rotation.set(.18*n,-.3,1.32*n);const c=h>.24&&h<.76;this.waterArc.visible=c,this.waterArc.scale.set(1,.85+Math.sin(t*26)*.16,1),this.bucketTimer>=r&&(this.bucketTimer=-1,this.bucketGroup.visible=!1)}if(this.matchState==="struck"){this.matchTimer+=e,this.matchGroup.position.copy(a).add(new v(.03,.04,-.06)),this.matchGroup.rotation.set(-.2,.25,.1);const r=.85+Math.sin(t*35)*.25;this.matchFlameMesh.scale.set(r,r*1.15,r),this.matchLight.intensity=2*r}else if(this.matchState==="thrown"){this.matchTimer+=e;const r=Math.min(1,this.matchTimer/.65);this.matchGroup.position.lerpVectors(this.matchStart,this.matchEnd,r),this.matchGroup.position.y+=Math.sin(r*Math.PI)*.26,this.matchGroup.rotation.x+=e*7,this.matchGroup.rotation.z+=e*4,this.matchLight.intensity=2.2*(1-r*.5),this.matchTimer>=1.2&&(this.matchState="hidden",this.matchGroup.visible=!1,this.matchLight.intensity=0)}for(let r=this.papers.length-1;r>=0;r--){const h=this.papers[r];if(h.age+=e,!(h.age<0))if(h.age<.48){const n=h.age/.48;h.mesh.position.lerpVectors(h.startPos,h.endPos,n),h.mesh.position.y+=Math.sin(n*Math.PI)*.28,h.mesh.rotation.x+=h.spin.x*e,h.mesh.rotation.y+=h.spin.y*e,h.mesh.rotation.z+=h.spin.z*e}else if(h.willBurn){const n=(h.age-.48)/3.8,c=h.mesh.material;c.color.set("#d2cabd").lerp(new S("#181514"),Math.min(1,n*2.2)),c.emissive.set("#ff6a12"),c.emissiveIntensity=Math.sin(Math.min(1,n)*Math.PI)*2.4;const u=Math.max(.05,1-n*.92);h.mesh.scale.setScalar(u),h.mesh.position.y+=e*.025*n,n>=1&&(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh.material.dispose(),this.papers.splice(r,1))}else h.age>24&&(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh.material.dispose(),this.papers.splice(r,1))}}dispose(){for(const e of this.papers)e.mesh.geometry.dispose(),e.mesh.material.dispose();this.papers.length=0;for(const e of this.disposables)e.dispose()}}class Fs{constructor(e,t,i,s,o,a){this.domElement=e,this.camera=t,this.sim=i,this.woodSystem=s,this.hand=o,this.onSparkKick=a,this.bindEvents()}raycaster=new ui;ndc=new k;dragPlane=new Ft(new v(0,1,0),-.22);intersectPoint=new v;lastWorldPos=new v;pointerVel=new v;enabled=!1;grabbedWoodId=null;pointerActive=!1;activePointerId=null;lastMoveTimestamp=0;setEnabled(e){this.enabled=e,e?this.domElement.style.cursor="grab":(this.releaseActiveGrab(),this.woodSystem.setHovered(null),this.pointerActive=!1,this.domElement.style.cursor="default")}isPointerTracking(){return this.enabled&&(this.pointerActive||this.grabbedWoodId!==null)}bindEvents(){this.domElement.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp)}updateNdc(e){const t=this.domElement.getBoundingClientRect();this.ndc.x=(e.clientX-t.left)/t.width*2-1,this.ndc.y=-((e.clientY-t.top)/t.height)*2+1}raycastWood(){this.raycaster.setFromCamera(this.ndc,this.camera);const e=this.raycaster.intersectObjects(this.woodSystem.getInteractableMeshes(),!0);return e.length===0?null:this.woodSystem.getWoodIdFromObject(e[0].object)}getDragPlanePoint(){return this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.ray.intersectPlane(this.dragPlane,this.intersectPoint)?(this.intersectPoint.x=U.clamp(this.intersectPoint.x,-1.6,1.6),this.intersectPoint.z=U.clamp(this.intersectPoint.z,-1.5,1.1),this.intersectPoint):null}onPointerDown=e=>{if(!this.enabled)return;this.updateNdc(e),this.pointerActive=!0,this.activePointerId=e.pointerId;const t=this.raycastWood();if(t){const i=this.sim.grabWood(t);i&&(this.grabbedWoodId=t,this.woodSystem.setGrabbed(t),this.domElement.style.cursor="grabbing",this.lastWorldPos.set(i.position.x,i.position.y+.14,i.position.z),this.pointerVel.set(0,0,0),this.lastMoveTimestamp=performance.now(),this.hand.setInteractiveTarget(this.lastWorldPos,!0),this.onSparkKick())}else{const i=this.getDragPlanePoint();i&&this.hand.setInteractiveTarget(i,!1)}};onPointerMove=e=>{if(!this.enabled||this.activePointerId!==null&&e.pointerId!==this.activePointerId&&this.grabbedWoodId)return;this.updateNdc(e),this.pointerActive=!0;const t=this.getDragPlanePoint();if(t)if(this.grabbedWoodId){const i=performance.now(),s=Math.max(.008,(i-this.lastMoveTimestamp)/1e3);this.lastMoveTimestamp=i;const o=.28,a=(t.x-this.lastWorldPos.x)/s,l=(t.z-this.lastWorldPos.z)/s;this.pointerVel.set(U.lerp(this.pointerVel.x,a,.45),1.65,U.lerp(this.pointerVel.z,l,.45));const r=Math.hypot(a,l);this.sim.moveWoodPosition(this.grabbedWoodId,t.x,o,t.z,r),this.lastWorldPos.set(t.x,o,t.z),this.hand.setInteractiveTarget(this.lastWorldPos,!0),r>.65&&this.onSparkKick()}else{const i=this.raycastWood();this.woodSystem.setHovered(i),this.domElement.style.cursor=i?"grab":"crosshair",this.hand.setInteractiveTarget(t,!1)}};onPointerUp=e=>{this.activePointerId!==null&&e.pointerId!==this.activePointerId||(this.releaseActiveGrab(),this.activePointerId=null,e.pointerType==="touch"&&(this.pointerActive=!1))};releaseActiveGrab(){if(!this.grabbedWoodId)return;const e=this.grabbedWoodId;this.grabbedWoodId=null,this.woodSystem.setGrabbed(null),this.domElement.style.cursor=this.enabled?"grab":"default";const t=this.pointerVel.clone();this.sim.releaseWood(e,{x:t.x,y:t.y,z:t.z}).thrown&&(t.multiplyScalar(1.35),t.y=Math.max(1.8,Math.min(4.2,t.length()*.55)),this.woodSystem.triggerThrowVisual(e,t)),this.onSparkKick()}dispose(){this.domElement.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointermove",this.onPointerMove),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp)}}function zs(f,e=8){const t=Math.floor(f.sampleRate*e),i=f.createBuffer(2,t,f.sampleRate),s=f.createBuffer(2,t,f.sampleRate),o=f.createBuffer(2,t,f.sampleRate);for(let a=0;a<2;a++){const l=i.getChannelData(a),r=s.getChannelData(a),h=o.getChannelData(a);let n=0,c=0,u=0,d=0,m=0,p=0,g=0,x=0;for(let y=0;y<t;y++){const b=Math.random()*2-1;l[y]=b,n=.99886*n+b*.0555179,c=.99332*c+b*.0750759,u=.969*u+b*.153852,d=.8665*d+b*.3104856,m=.55*m+b*.5329522,p=-.7616*p-b*.016898,r[y]=(n+c+u+d+m+p+g+b*.5362)*.11,g=b*.115926,x=(x+.024*b)/1.024,h[y]=Math.max(-1,Math.min(1,x*3.2))}const M=Math.min(Math.floor(f.sampleRate*.15),Math.floor(t/4));for(let y=0;y<M;y++){const b=y/M,T=t-M+y;l[T]=l[T]*(1-b)+l[y]*b,r[T]=r[T]*(1-b)+r[y]*b,h[T]=h[T]*(1-b)+h[y]*b}}return{white:i,pink:s,brown:o}}class Ae{constructor(e,t=Math.random){this.config=e,this.rng=t,this.timer=this.nextInterval(1)}timer;recentVariants=[];tick(e,t=1){return t<=.001?{triggered:!1,variant:0,intensity:0,pan:0,pitchJitter:1}:(this.timer-=e*t,this.timer>0?{triggered:!1,variant:0,intensity:0,pan:0,pitchJitter:1}:(this.timer=this.nextInterval(1),{triggered:!0,variant:this.pickNonRepeatingVariant(),intensity:.35+this.rng()*.65,pan:(this.rng()*2-1)*.78,pitchJitter:.82+this.rng()*.38}))}nextInterval(e){const t=Math.max(.001,this.rng()),i=-Math.log(t)*.45,s=Math.min(1,i);return(this.config.minInterval+s*(this.config.maxInterval-this.config.minInterval))*e}pickNonRepeatingVariant(){const e=Math.max(1,this.config.variantCount);if(e===1)return 0;const t=Math.min(e-1,3);let i=Math.floor(this.rng()*e),s=0;for(;this.recentVariants.includes(i)&&s<8;)i=Math.floor(this.rng()*e),s++;return this.recentVariants.push(i),this.recentVariants.length>t&&this.recentVariants.shift(),i}}class Bs{constructor(e,t,i){this.ctx=e,this.buffers=t,this.output=i}createPanner(e){const t=this.ctx.createStereoPanner();return t.pan.value=Math.max(-.95,Math.min(.95,e)),t.connect(this.output),t}playWoodImpact(e,t=.7,i=0){const s=this.ctx.currentTime,o=q[e],a=this.createPanner(i),l=Math.max(135,390-o.mass*82)*(.9+Math.random()*.22),r=[{mult:1,gain:.48,decay:.075},{mult:1.72,gain:.34,decay:.052},{mult:2.94,gain:.2,decay:.032}];for(const u of r){const d=this.ctx.createOscillator(),m=this.ctx.createGain();d.type="triangle",d.frequency.setValueAtTime(l*u.mult*1.12,s),d.frequency.exponentialRampToValueAtTime(l*u.mult*.88,s+u.decay),m.gain.setValueAtTime(1e-4,s),m.gain.linearRampToValueAtTime(u.gain*t,s+.0025),m.gain.exponentialRampToValueAtTime(1e-4,s+u.decay),d.connect(m).connect(a),d.start(s),d.stop(s+u.decay+.01)}const h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.value=l*3.2,n.Q.value=2.6;const c=this.ctx.createGain();if(c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(.42*t,s+.002),c.gain.exponentialRampToValueAtTime(1e-4,s+.045),h.connect(n).connect(c).connect(a),h.start(s,Math.random()*4,.06),t>.3){const u=.085+Math.random()*.075,d=s+u,m=this.ctx.createOscillator(),p=this.ctx.createGain();m.type="triangle",m.frequency.setValueAtTime(l*1.24,d),m.frequency.exponentialRampToValueAtTime(l*.96,d+.045),p.gain.setValueAtTime(1e-4,d),p.gain.linearRampToValueAtTime(.24*t,d+.002),p.gain.exponentialRampToValueAtTime(1e-4,d+.05),m.connect(p).connect(a),m.start(d),m.stop(d+.06)}}playWoodMove(e,t=0){const i=this.ctx.currentTime,s=this.createPanner(t),o=Math.min(.32,.08+e*.14),a=this.ctx.createBufferSource();a.buffer=this.buffers.pink;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(420+Math.random()*500,i),l.Q.value=1.8;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(o,i+.025),r.gain.exponentialRampToValueAtTime(1e-4,i+.14),a.connect(l).connect(r).connect(s),a.start(i,Math.random()*5,.16)}playWoodThrow(e,t,i=0){const s=this.ctx.currentTime,o=this.createPanner(i),a=this.ctx.createBufferSource();a.buffer=this.buffers.pink;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(280,s),l.frequency.exponentialRampToValueAtTime(920,s+.12),l.frequency.exponentialRampToValueAtTime(210,s+.3),l.Q.value=1.4;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(.35,s+.1),r.gain.exponentialRampToValueAtTime(1e-4,s+.34),a.connect(l).connect(r).connect(o),a.start(s,Math.random()*5,.36);const h=s+.52;if(t){const n=this.ctx.createOscillator(),c=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(175,h),n.frequency.exponentialRampToValueAtTime(480,h+.085),c.gain.setValueAtTime(1e-4,h),c.gain.linearRampToValueAtTime(.45,h+.01),c.gain.exponentialRampToValueAtTime(1e-4,h+.12),n.connect(c).connect(o),n.start(h),n.stop(h+.14);const u=this.ctx.createBufferSource();u.buffer=this.buffers.white;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(1400,h),d.frequency.exponentialRampToValueAtTime(420,h+.55),d.Q.value=.85;const m=this.ctx.createGain();m.gain.setValueAtTime(1e-4,h),m.gain.linearRampToValueAtTime(.42,h+.03),m.gain.exponentialRampToValueAtTime(1e-4,h+.62),u.connect(d).connect(m).connect(o),u.start(h,Math.random()*5,.65)}else setTimeout(()=>this.playWoodImpact(e,.5,i),520)}playPaperAdd(e){const t=this.ctx.currentTime,i=this.createPanner((Math.random()-.5)*.3);for(let s=0;s<4;s++){const o=t+s*.09+Math.random()*.04,a=this.ctx.createBufferSource();a.buffer=this.buffers.white;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=2600+Math.random()*2200,l.Q.value=1.6;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,o),r.gain.linearRampToValueAtTime(.28+Math.random()*.14,o+.008),r.gain.exponentialRampToValueAtTime(1e-4,o+.085),a.connect(l).connect(r).connect(i),a.start(o,Math.random()*5,.1)}if(e){const s=t+.34,o=this.ctx.createBufferSource();o.buffer=this.buffers.pink;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(340,s),a.frequency.exponentialRampToValueAtTime(1150,s+.35),a.frequency.exponentialRampToValueAtTime(280,s+1.15);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.42,s+.2),l.gain.exponentialRampToValueAtTime(1e-4,s+1.25),o.connect(a).connect(l).connect(i),o.start(s,Math.random()*4,1.3)}}playKerosene(e){const t=this.ctx.currentTime,i=this.createPanner(-.12);for(let s=0;s<5;s++){const o=t+s*.11,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(280+s*24,o),a.frequency.exponentialRampToValueAtTime(520+Math.random()*140,o+.075),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(.16,o+.015),l.gain.exponentialRampToValueAtTime(1e-4,o+.095),a.connect(l).connect(i),a.start(o),a.stop(o+.1)}if(e){const s=t+.28,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(105,s),o.frequency.exponentialRampToValueAtTime(38,s+.55),a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.55,s+.06),a.gain.exponentialRampToValueAtTime(1e-4,s+.72),o.connect(a).connect(i),o.start(s),o.stop(s+.75);const l=this.ctx.createBufferSource();l.buffer=this.buffers.brown;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(240,s),r.frequency.exponentialRampToValueAtTime(1650,s+.22),r.frequency.exponentialRampToValueAtTime(360,s+2.2);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.88,s+.14),h.gain.exponentialRampToValueAtTime(1e-4,s+2.35),l.connect(r).connect(h).connect(i),l.start(s,Math.random()*3,2.4)}}playWaterExtinguish(e){const t=this.ctx.currentTime,i=this.createPanner(.06),s=this.ctx.createBufferSource();s.buffer=this.buffers.pink;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1250,t+.12),o.frequency.exponentialRampToValueAtTime(320,t+1),o.Q.value=.7;const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t+.1),a.gain.linearRampToValueAtTime(.75,t+.24),a.gain.exponentialRampToValueAtTime(1e-4,t+1.15),s.connect(o).connect(a).connect(i),s.start(t+.1,Math.random()*4,1.2);const l=Math.max(.35,Math.min(1,.35+e*.65)),r=t+.24,h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(2200,r),n.frequency.exponentialRampToValueAtTime(1100,r+4.8);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(9800,r),c.frequency.exponentialRampToValueAtTime(3400,r+4.8);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.68*l,r+.14),u.gain.setTargetAtTime(.18*l,r+.85,.9),u.gain.exponentialRampToValueAtTime(1e-4,r+5.2),h.connect(n).connect(c).connect(u).connect(i),h.start(r,Math.random()*2,5.4);for(let d=0;d<14;d++){const m=r+.18+Math.pow(d/14,1.35)*3.8+Math.random()*.18,p=this.ctx.createBufferSource();p.buffer=this.buffers.white;const g=this.ctx.createBiquadFilter();g.type="bandpass",g.frequency.value=3200+Math.random()*4200,g.Q.value=4.5;const x=this.ctx.createGain();x.gain.setValueAtTime(1e-4,m),x.gain.linearRampToValueAtTime((.22-d*.01)*l,m+.004),x.gain.exponentialRampToValueAtTime(1e-4,m+.055),p.connect(g).connect(x).connect(this.createPanner((Math.random()-.5)*.5)),p.start(m,Math.random()*5,.07)}}playMatchStrike(){const e=this.ctx.currentTime,t=this.createPanner(-.18),i=this.ctx.createBufferSource();i.buffer=this.buffers.white;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(3400,e),s.frequency.linearRampToValueAtTime(5200,e+.12),s.Q.value=2.2;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.32,e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+.14),i.connect(s).connect(o).connect(t),i.start(e,Math.random()*5,.16);const a=e+.11,l=this.ctx.createBufferSource();l.buffer=this.buffers.pink;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(1800,a),r.frequency.exponentialRampToValueAtTime(900,a+.65);const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(.45,a+.035),h.gain.exponentialRampToValueAtTime(1e-4,a+.75),l.connect(r).connect(h).connect(t),l.start(a,Math.random()*4,.8)}playMatchIgnite(){const e=this.ctx.currentTime,t=this.createPanner(0),i=this.ctx.createBufferSource();i.buffer=this.buffers.brown;const s=this.ctx.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(220,e),s.frequency.exponentialRampToValueAtTime(680,e+.35),s.frequency.exponentialRampToValueAtTime(260,e+1.1);const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.5,e+.16),o.gain.exponentialRampToValueAtTime(1e-4,e+1.2),i.connect(s).connect(o).connect(t),i.start(e,Math.random()*4,1.3)}}class Ds{constructor(e,t){this.bus=e,this.mixer=structuredClone(t),this.bindSimulationEvents()}ctx=null;buffers=null;foley=null;masterGain=null;fireBus=null;riverBus=null;windBus=null;natureBus=null;foleyBus=null;fireRumbleGain=null;fireRumbleFilter=null;fireFlutterGain=null;fireFlutterFilter=null;blowAirGain=null;blowAirFilter=null;blowRoarGain=null;riverWashFilter=null;riverRapidsGain=null;windGain=null;windFilter=null;windPanner=null;crackleSeq=new Ae({minInterval:.06,maxInterval:.34,variantCount:6});popSeq=new Ae({minInterval:.45,maxInterval:2.3,variantCount:5});gurgleSeq=new Ae({minInterval:.16,maxInterval:.72,variantCount:6});birdSeq=new Ae({minInterval:3.4,maxInterval:10.5,variantCount:7});cricketSeq=new Ae({minInterval:.9,maxInterval:2.6,variantCount:4});mixer;isInitialized=!1;isUnlocked=!1;unsubs=[];lastMoveSfxTime=0;get unlocked(){return this.isUnlocked}async unlock(){if(typeof window>"u")return!1;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;if(this.ctx||(this.ctx=new e,this.setupGraph(this.ctx),this.isInitialized=!0),this.ctx.state==="suspended")try{await this.ctx.resume()}catch{return!1}return this.isUnlocked=this.ctx.state==="running",this.applyMixerGains(),this.isUnlocked}updateMixer(e){this.mixer=structuredClone(e),this.applyMixerGains()}setupGraph(e){this.buffers=zs(e,8);const t=e.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=18,t.ratio.value=4,t.attack.value=.006,t.release.value=.18,this.masterGain=e.createGain(),this.masterGain.gain.value=0,this.masterGain.connect(t).connect(e.destination),this.fireBus=e.createGain(),this.riverBus=e.createGain(),this.windBus=e.createGain(),this.natureBus=e.createGain(),this.foleyBus=e.createGain(),this.fireBus.connect(this.masterGain),this.riverBus.connect(this.masterGain),this.windBus.connect(this.masterGain),this.natureBus.connect(this.masterGain),this.foleyBus.connect(this.masterGain),this.foley=new Bs(e,this.buffers,this.foleyBus);const i=e.createBufferSource();i.buffer=this.buffers.brown,i.loop=!0,this.fireRumbleFilter=e.createBiquadFilter(),this.fireRumbleFilter.type="lowpass",this.fireRumbleFilter.frequency.value=195,this.fireRumbleFilter.Q.value=.7,this.fireRumbleGain=e.createGain(),this.fireRumbleGain.gain.value=.35,i.connect(this.fireRumbleFilter).connect(this.fireRumbleGain).connect(this.fireBus),i.start();const s=e.createBufferSource();s.buffer=this.buffers.pink,s.loop=!0,this.fireFlutterFilter=e.createBiquadFilter(),this.fireFlutterFilter.type="bandpass",this.fireFlutterFilter.frequency.value=480,this.fireFlutterFilter.Q.value=.9,this.fireFlutterGain=e.createGain(),this.fireFlutterGain.gain.value=.14,s.connect(this.fireFlutterFilter).connect(this.fireFlutterGain).connect(this.fireBus),s.start(0,2.3);const o=e.createBufferSource();o.buffer=this.buffers.white,o.loop=!0,this.blowAirFilter=e.createBiquadFilter(),this.blowAirFilter.type="bandpass",this.blowAirFilter.frequency.value=540,this.blowAirFilter.Q.value=3.4,this.blowAirGain=e.createGain(),this.blowAirGain.gain.value=1e-4;const a=e.createStereoPanner();a.pan.value=-.18,o.connect(this.blowAirFilter).connect(this.blowAirGain).connect(a).connect(this.foleyBus),o.start(0,1.1);const l=e.createBufferSource();l.buffer=this.buffers.brown,l.loop=!0;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=320,r.Q.value=.8,this.blowRoarGain=e.createGain(),this.blowRoarGain.gain.value=1e-4,l.connect(r).connect(this.blowRoarGain).connect(this.fireBus),l.start(0,3.7);const h=e.createBufferSource();h.buffer=this.buffers.brown,h.loop=!0,this.riverWashFilter=e.createBiquadFilter(),this.riverWashFilter.type="bandpass",this.riverWashFilter.frequency.value=340,this.riverWashFilter.Q.value=.55;const n=e.createGain();n.gain.value=.34,h.connect(this.riverWashFilter).connect(n).connect(this.riverBus),h.start(0,.7);const c=e.createBufferSource();c.buffer=this.buffers.pink,c.loop=!0;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=1480,u.Q.value=.65,this.riverRapidsGain=e.createGain(),this.riverRapidsGain.gain.value=.17,c.connect(u).connect(this.riverRapidsGain).connect(this.riverBus),c.start(0,4.2);const d=e.createBufferSource();d.buffer=this.buffers.pink,d.loop=!0,this.windFilter=e.createBiquadFilter(),this.windFilter.type="bandpass",this.windFilter.frequency.value=310,this.windFilter.Q.value=2.1,this.windGain=e.createGain(),this.windGain.gain.value=.14,this.windPanner=e.createStereoPanner(),this.windPanner.pan.value=0,d.connect(this.windFilter).connect(this.windGain).connect(this.windPanner).connect(this.windBus),d.start(0,1.9),this.applyMixerGains()}applyMixerGains(){if(!this.ctx||!this.masterGain||!this.fireBus||!this.riverBus||!this.windBus||!this.natureBus||!this.foleyBus)return;const e=this.ctx.currentTime,t=.08,i=this.mixer.masterMuted?0:this.mixer.masterVolume;this.masterGain.gain.setTargetAtTime(i,e,t),this.fireBus.gain.setTargetAtTime(this.mixer.fire.enabled?this.mixer.fire.volume:0,e,t),this.riverBus.gain.setTargetAtTime(this.mixer.river.enabled?this.mixer.river.volume:0,e,t),this.windBus.gain.setTargetAtTime(this.mixer.wind.enabled?this.mixer.wind.volume:0,e,t),this.natureBus.gain.setTargetAtTime(this.mixer.nature.enabled?this.mixer.nature.volume:0,e,t),this.foleyBus.gain.setTargetAtTime(this.mixer.masterMuted?0:.95,e,t)}bindSimulationEvents(){this.unsubs.push(this.bus.on("wood:added",({speciesId:e,impactForce:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodImpact(e,t,i)}),this.bus.on("wood:dropped",({speciesId:e,impactForce:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodImpact(e,t,i)}),this.bus.on("wood:moved",({speed:e,pan:t})=>{const i=performance.now();this.isUnlocked&&i-this.lastMoveSfxTime>120&&(this.lastMoveSfxTime=i,this.foley?.playWoodMove(e,t))}),this.bus.on("wood:thrown",({speciesId:e,intoRiver:t,pan:i})=>{this.isUnlocked&&this.foley?.playWoodThrow(e,t,i)}),this.bus.on("paper:added",()=>{this.isUnlocked&&this.foley?.playPaperAdd(!0)}),this.bus.on("kerosene:poured",()=>{this.isUnlocked&&this.foley?.playKerosene(!0)}),this.bus.on("water:extinguish",({intensityBefore:e})=>{this.isUnlocked&&this.foley?.playWaterExtinguish(e)}),this.bus.on("relight:match_strike",()=>{this.isUnlocked&&this.foley?.playMatchStrike()}),this.bus.on("relight:match_ignite",()=>{this.isUnlocked&&this.foley?.playMatchIgnite()}))}update(e,t,i,s,o,a){if(!this.isInitialized||!this.isUnlocked||!this.ctx||!this.buffers)return;const l=this.ctx.currentTime,r=i.phase!=="extinguished",h=r?Math.min(1.6,i.intensity*.85+i.keroseneFuel*.6+i.paperFlare*.35):0,n=.88+.12*Math.sin(t*6.4)+.08*Math.cos(t*11.7);if(this.fireRumbleGain&&this.fireRumbleFilter&&this.fireFlutterGain&&this.fireFlutterFilter&&(this.fireRumbleGain.gain.setTargetAtTime(h*.42*n,l,.07),this.fireRumbleFilter.frequency.setTargetAtTime(145+h*190+i.keroseneFuel*240+s.strength*75,l,.09),this.fireFlutterGain.gain.setTargetAtTime(h*(.14+s.strength*.14+i.keroseneFuel*.22)*n,l,.07),this.fireFlutterFilter.frequency.setTargetAtTime(390+h*280+Math.sin(t*3.7)*95,l,.08)),this.blowAirGain&&this.blowAirFilter&&this.blowRoarGain){const c=a?.34:1e-4,u=a&&r?.44+i.emberHeat*.35:1e-4;this.blowAirGain.gain.setTargetAtTime(c,l,.06),this.blowAirFilter.frequency.setTargetAtTime(510+Math.sin(t*9.5)*45,l,.05),this.blowRoarGain.gain.setTargetAtTime(u,l,.08)}if(this.riverWashFilter&&this.riverRapidsGain){const c=.9+.1*Math.sin(t*.72)+.06*Math.cos(t*1.65);this.riverWashFilter.frequency.setTargetAtTime(320+c*65,l,.15),this.riverRapidsGain.gain.setTargetAtTime(.16*c,l,.15)}if(this.windGain&&this.windFilter&&this.windPanner&&(this.windGain.gain.setTargetAtTime(.05+s.strength*.34,l,.18),this.windFilter.frequency.setTargetAtTime(210+s.strength*540,l,.22),this.windPanner.pan.setTargetAtTime(s.pan,l,.22)),this.mixer.fire.enabled&&r&&(i.intensity>.08||i.emberHeat>.25)){const c=(.45+i.intensity*1.15+i.blowBoost*1.8+i.paperFlare*1.2)*o,u=this.crackleSeq.tick(e,c);u.triggered&&this.spawnFireCrackle(u.variant,u.intensity*Math.min(1.2,.4+i.intensity),u.pan*.55,u.pitchJitter);const d=(.35+i.intensity*.85+i.blowBoost*1.2)*o,m=this.popSeq.tick(e,d);m.triggered&&this.spawnWoodSnapPop(m.intensity,m.pan*.5,m.pitchJitter)}if(this.mixer.river.enabled){const c=this.gurgleSeq.tick(e,1);c.triggered&&this.spawnRiverGurgle(c.intensity,c.pan,c.pitchJitter)}if(this.mixer.nature.enabled){const c=this.birdSeq.tick(e,1);c.triggered&&this.spawnDuskBirdPhrase(c.variant,c.intensity,c.pan,c.pitchJitter);const u=this.cricketSeq.tick(e,1);u.triggered&&this.spawnTwilightCricket(u.intensity,u.pan,u.pitchJitter)}}spawnFireCrackle(e,t,i,s){if(!this.ctx||!this.buffers||!this.fireBus)return;const o=this.ctx.currentTime,a=this.ctx.createStereoPanner();a.pan.value=i,a.connect(this.fireBus);const l=e%3===0?2:1;for(let r=0;r<l;r++){const h=o+r*(.018+Math.random()*.028),n=this.ctx.createBufferSource();n.buffer=this.buffers.white;const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=(2100+e*620)*s,c.Q.value=2.8+e%3*1.4;const u=this.ctx.createGain(),d=.01+e%2*.018;u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.28*t,h+.0015),u.gain.exponentialRampToValueAtTime(1e-4,h+d),n.connect(c).connect(u).connect(a),n.start(h,Math.random()*6,d+.01)}}spawnWoodSnapPop(e,t,i){if(!this.ctx||!this.buffers||!this.fireBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.fireBus);const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="triangle";const r=(820+Math.random()*680)*i;a.frequency.setValueAtTime(r,s),a.frequency.exponentialRampToValueAtTime(r*.34,s+.024),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.36*e,s+.0012),l.gain.exponentialRampToValueAtTime(1e-4,s+.028),a.connect(l).connect(o),a.start(s),a.stop(s+.032);const h=this.ctx.createBufferSource();h.buffer=this.buffers.white;const n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.value=3400;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,s),c.gain.linearRampToValueAtTime(.16*e,s+.003),c.gain.exponentialRampToValueAtTime(1e-4,s+.055),h.connect(n).connect(c).connect(o),h.start(s,Math.random()*6,.065)}spawnRiverGurgle(e,t,i){if(!this.ctx||!this.riverBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.riverBus);const a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type="sine";const r=(360+Math.random()*440)*i,h=.05+Math.random()*.075;a.frequency.setValueAtTime(r,s),a.frequency.exponentialRampToValueAtTime(r*(1.45+Math.random()*.55),s+h),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.038*e,s+h*.25),l.gain.exponentialRampToValueAtTime(1e-4,s+h),a.connect(l).connect(o),a.start(s),a.stop(s+h+.01)}spawnDuskBirdPhrase(e,t,i,s){if(!this.ctx||!this.natureBus)return;const o=this.ctx.currentTime,a=this.ctx.createStereoPanner();a.pan.value=i;const l=this.ctx.createBiquadFilter();if(l.type="lowpass",l.frequency.value=4600,l.connect(a).connect(this.natureBus),e===6){const n=[{offset:0,dur:.36,f0:410,f1:375},{offset:.58,dur:.16,f0:425,f1:395},{offset:.82,dur:.42,f0:400,f1:355}];for(const c of n){const u=this.ctx.createOscillator(),d=this.ctx.createGain();u.type="sine",u.frequency.setValueAtTime(c.f0*s,o+c.offset),u.frequency.exponentialRampToValueAtTime(c.f1*s,o+c.offset+c.dur),d.gain.setValueAtTime(1e-4,o+c.offset),d.gain.linearRampToValueAtTime(.048*t,o+c.offset+.06),d.gain.exponentialRampToValueAtTime(1e-4,o+c.offset+c.dur),u.connect(d).connect(l),u.start(o+c.offset),u.stop(o+c.offset+c.dur+.02)}return}const r=2+e%3,h=(2100+e*260%1200)*s;for(let n=0;n<r;n++){const c=o+n*(.13+Math.random()*.07),u=.09+Math.random()*.08,d=this.ctx.createOscillator(),m=this.ctx.createGain();d.type="sine";const p=n%2===0?1:1.18+e%3*.08,g=h*p,x=g*(e%2===0?1.24:.82);d.frequency.setValueAtTime(g,c),d.frequency.exponentialRampToValueAtTime(x,c+u),m.gain.setValueAtTime(1e-4,c),m.gain.linearRampToValueAtTime(.036*t,c+u*.25),m.gain.exponentialRampToValueAtTime(1e-4,c+u),d.connect(m).connect(l),d.start(c),d.stop(c+u+.02)}}spawnTwilightCricket(e,t,i){if(!this.ctx||!this.natureBus)return;const s=this.ctx.currentTime,o=this.ctx.createStereoPanner();o.pan.value=t,o.connect(this.natureBus);const a=4250*(.94+i*.08);for(let l=0;l<3;l++){const r=s+l*.055,h=this.ctx.createOscillator(),n=this.ctx.createGain();h.type="sine",h.frequency.value=a,n.gain.setValueAtTime(1e-4,r),n.gain.linearRampToValueAtTime(.015*e,r+.008),n.gain.exponentialRampToValueAtTime(1e-4,r+.038),h.connect(n).connect(o),h.start(r),h.stop(r+.042)}}dispose(){for(const e of this.unsubs)e();this.unsubs.length=0,this.ctx&&(this.ctx.close(),this.ctx=null)}}class Es{constructor(e,t,i){this.state=t,this.cb=i,this.root=e,this.renderInitial(),this.sync(t)}root;woodDrawerOpen=!1;soundOpen=!1;speedOpen=!1;toastTimer=null;toastText="";flameDot;statusTitle;statusMeta;audioPrompt;modeBanner;toastBanner;blowHoldWrap;blowHoldBtn;woodDrawer;soundPanel;speedPanel;btnWood;btnBlow;btnMove;btnPutOff;btnRelight;btnOrbit;btnResetCam;btnSpeedLabel;btnSound;renderInitial(){const t=typeof window<"u"&&window.location.pathname.startsWith("/campfire")?`<a class="icon-pill portfolio-back-pill" href="/" title="Back to BeyondComponents Portfolio">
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
          ${Fi.map(i=>`<button class="speed-btn ${i===this.state.burnSpeed?"active":""}" data-speed="${i}">${i}x</button>`).join("")}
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
          ${Ri.map(i=>`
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
    `,this.cacheRefs(),this.wireEvents()}buildMixerRow(e,t,i,s){return`
      <div class="mixer-row">
        <button class="toggle-chip ${s?"on":""}" data-channel-toggle="${e}">${t.split(" ")[0]}</button>
        <input class="mixer-slider" type="range" min="0" max="1" step="0.02" value="${i}" data-channel-vol="${e}" aria-label="${t} volume" />
        <span style="font-size:11px;color:var(--text-dim);min-width:28px;text-align:right;" id="vol-label-${e}">${Math.round(i*100)}%</span>
      </div>
    `}cacheRefs(){this.flameDot=this.root.querySelector("#hud-flame-dot"),this.statusTitle=this.root.querySelector("#hud-status-title"),this.statusMeta=this.root.querySelector("#hud-status-meta"),this.audioPrompt=this.root.querySelector("#audio-prompt"),this.modeBanner=this.root.querySelector("#mode-banner"),this.toastBanner=this.root.querySelector("#toast-banner"),this.blowHoldWrap=this.root.querySelector("#blow-hold-wrap"),this.blowHoldBtn=this.root.querySelector("#blow-hold-btn"),this.woodDrawer=this.root.querySelector("#wood-drawer"),this.soundPanel=this.root.querySelector("#sound-panel"),this.speedPanel=this.root.querySelector("#speed-panel"),this.btnWood=this.root.querySelector("#act-wood"),this.btnBlow=this.root.querySelector("#act-blow"),this.btnMove=this.root.querySelector("#act-move"),this.btnPutOff=this.root.querySelector("#act-putoff"),this.btnRelight=this.root.querySelector("#act-relight"),this.btnOrbit=this.root.querySelector("#btn-orbit"),this.btnResetCam=this.root.querySelector("#btn-reset-cam"),this.btnSpeedLabel=this.root.querySelector("#btn-speed-label"),this.btnSound=this.root.querySelector("#btn-sound")}wireEvents(){this.audioPrompt.addEventListener("click",()=>this.cb.onUnlockAudio()),this.btnWood.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.woodDrawerOpen=!this.woodDrawerOpen,this.soundOpen=!1,this.speedOpen=!1,this.updatePanels()}),this.woodDrawer.querySelectorAll("[data-wood]").forEach(o=>{o.addEventListener("click",()=>{this.cb.onUnlockAudio();const a=o.dataset.wood;this.cb.onAddWood(a)})}),this.root.querySelector("#act-paper").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onAddPaper()}),this.root.querySelector("#act-kerosene").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onAddKerosene()}),this.btnBlow.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers();const o=this.state.mode==="blowpipe"?"idle":"blowpipe";this.cb.onSetMode(o)}),this.btnMove.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers();const o=this.state.mode==="move_wood"?"idle":"move_wood";this.cb.onSetMode(o)}),this.btnPutOff.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onPutOffFire()}),this.btnRelight.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.closePopovers(),this.cb.onRelightFire()});const e=o=>{o.preventDefault(),this.cb.onUnlockAudio(),this.blowHoldBtn.classList.add("blowing"),this.cb.onSetBlowing(!0)},t=()=>{this.blowHoldBtn.classList.remove("blowing"),this.cb.onSetBlowing(!1)};this.blowHoldBtn.addEventListener("pointerdown",e),window.addEventListener("pointerup",t),window.addEventListener("pointercancel",t),this.btnOrbit.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.cb.onToggleCameraOrbit()}),this.btnResetCam.addEventListener("click",()=>{this.cb.onResetCamera()}),this.btnSound.addEventListener("click",()=>{this.cb.onUnlockAudio(),this.soundOpen=!this.soundOpen,this.speedOpen=!1,this.woodDrawerOpen=!1,this.updatePanels()}),this.root.querySelector("#btn-speed").addEventListener("click",()=>{this.cb.onUnlockAudio(),this.speedOpen=!this.speedOpen,this.soundOpen=!1,this.woodDrawerOpen=!1,this.updatePanels()}),this.root.querySelectorAll("[data-speed]").forEach(o=>{o.addEventListener("click",()=>{const a=Number(o.dataset.speed);this.cb.onSetBurnSpeed(a),this.root.querySelectorAll("[data-speed]").forEach(l=>l.classList.toggle("active",Number(l.dataset.speed)===a))})});const i=this.root.querySelector("#toggle-master");i.addEventListener("click",()=>{const o=structuredClone(this.state.sound);o.masterMuted=!o.masterMuted,i.classList.toggle("on",!o.masterMuted),i.textContent=o.masterMuted?"Muted":"Sound On",this.cb.onUpdateSound(o)});const s=["fire","river","wind","nature"];for(const o of s){const a=this.root.querySelector(`[data-channel-toggle="${o}"]`),l=this.root.querySelector(`[data-channel-vol="${o}"]`),r=this.root.querySelector(`#vol-label-${o}`);a.addEventListener("click",()=>{const h=structuredClone(this.state.sound);h[o].enabled=!h[o].enabled,a.classList.toggle("on",h[o].enabled),this.cb.onUpdateSound(h)}),l.addEventListener("input",()=>{const h=parseFloat(l.value);r.textContent=`${Math.round(h*100)}%`;const n=structuredClone(this.state.sound);n[o].volume=h,h>0&&!n[o].enabled&&(n[o].enabled=!0,a.classList.add("on")),this.cb.onUpdateSound(n)})}}showToast(e,t=3e3){this.toastText=e,this.toastBanner.textContent=e,this.toastBanner.classList.remove("hidden"),this.toastTimer&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastBanner.classList.add("hidden"),this.toastText=""},t)}closePopovers(){this.woodDrawerOpen=!1,this.soundOpen=!1,this.speedOpen=!1,this.updatePanels()}updatePanels(){this.woodDrawer.classList.toggle("open",this.woodDrawerOpen),this.soundPanel.classList.toggle("open",this.soundOpen),this.speedPanel.classList.toggle("open",this.speedOpen),this.btnWood.classList.toggle("active",this.woodDrawerOpen),this.btnSound.classList.toggle("active",this.soundOpen)}sync(e){this.state=e;const{metrics:t,mode:i,cameraOrbitEnabled:s,burnSpeed:o,audioUnlocked:a,activeRelightStep:l}=e;this.flameDot.className=`flame-dot ${t.phase}`,t.phase==="relighting"?this.statusTitle.textContent=l||"Relighting fire...":t.phase==="extinguished"?this.statusTitle.textContent=t.steamLevel>.12?"Steaming Out":"Extinguished":t.phase==="smoldering"?this.statusTitle.textContent="Glowing Embers":t.keroseneFuel>.2||t.intensity>1.35?this.statusTitle.textContent=t.sideRockWoodCount>=3?"Raging Bonfire":"Roaring Flame":t.freshFuelSurge>.25?this.statusTitle.textContent="Flaring Up":this.statusTitle.textContent="Crackling",this.statusMeta.textContent=`${t.activeWoodCount} logs • ${o}x`,this.btnSpeedLabel.textContent=`${o}x`,this.audioPrompt.classList.toggle("hidden",a),this.btnBlow.classList.toggle("active",i==="blowpipe"),this.btnMove.classList.toggle("active",i==="move_wood"),this.blowHoldWrap.classList.toggle("visible",i==="blowpipe"),i==="move_wood"?(this.modeBanner.textContent="Move Wood: Drag any log to rearrange • Fling outward to throw away",this.modeBanner.classList.remove("hidden")):i==="blowpipe"?(this.modeBanner.textContent="Hollow Blowpipe aimed at coals • Hold button (or Spacebar) to blow oxygen",this.modeBanner.classList.remove("hidden")):t.phase==="relighting"&&l?(this.modeBanner.textContent=l,this.modeBanner.classList.remove("hidden")):this.modeBanner.classList.add("hidden");const r=t.phase==="extinguished",h=t.phase==="relighting";this.btnRelight.classList.toggle("hidden",!r),this.btnPutOff.classList.toggle("hidden",r),this.btnPutOff.disabled=h,this.btnOrbit.classList.toggle("active",s),this.btnResetCam.style.display=s?"inline-flex":"none"}}class Ls{constructor(e,t){this.canvas=e,this.state=Ai(),this.quality=Ci(this.state.qualityTier),this.sim=new Xi(this.bus);const i=window.innerWidth,s=window.innerHeight;this.renderer=new di({canvas:e,antialias:this.quality.tier!=="mobile",powerPreference:"high-performance",alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.maxPixelRatio)),this.renderer.setSize(i,s,!1),this.renderer.toneMapping=Rt,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mi,this.cameraCtrl=new hs(e,i,s),this.lighting=new ds(this.scene,this.quality),this.scene.add(this.lighting.group),this.environment=new ms(this.textures,this.quality),this.scene.add(this.environment.group),this.river=new gs(this.textures,this.quality,this.environment.riverRocks),this.scene.add(this.river.mesh),this.flameRig=new xs(this.cameraCtrl.camera,this.textures,this.quality),this.scene.add(this.flameRig.group),this.woodSystem=new Ms(this.textures),this.scene.add(this.woodSystem.group),this.particles=new _s(this.textures,this.quality),this.scene.add(this.particles.group),this.foreground=new As(this.textures),this.scene.add(this.foreground.group),this.props3D=new Rs,this.scene.add(this.props3D.group),this.quality.enableBloom&&(this.composer=new xi(this.renderer),this.composer.addPass(new Mi(this.scene,this.cameraCtrl.camera)),this.bloomPass=new xe(new k(i,s),this.quality.bloomStrength*.48,.45,1.06),this.composer.addPass(this.bloomPass),this.composer.addPass(new Ti)),this.moveCtrl=new Fs(e,this.cameraCtrl.camera,this.sim,this.woodSystem,this.foreground,()=>this.particles.triggerSparkBurst(.35)),this.audio=new Ds(this.bus,this.state.sound),this.hud=new Es(t,this.state,{onUnlockAudio:()=>void this.unlockAudio(),onAddWood:o=>this.handleAddWood(o),onAddPaper:()=>this.handleAddPaper(),onAddKerosene:()=>this.handleAddKerosene(),onSetMode:o=>this.setMode(o),onSetBlowing:o=>this.setBlowing(o),onPutOffFire:()=>this.handlePutOffFire(),onRelightFire:()=>this.handleRelightFire(),onToggleCameraOrbit:()=>this.toggleCameraOrbit(),onResetCamera:()=>this.cameraCtrl.resetView(),onSetBurnSpeed:o=>this.setBurnSpeed(o),onUpdateSound:o=>this.updateSoundMixer(o)}),this.bindBusEvents(),this.bindWindowEvents(),this.woodSystem.syncAndUpdate(this.sim.woods,this.sim.metrics,0,.016),this.exposeDebugHandle(),this.startLoop()}bus=new Pi;state;sim;wind=new Zi;renderer;scene=new pi;composer=null;bloomPass=null;quality;textures=new ji;cameraCtrl;lighting;environment;river;flameRig;woodSystem;particles;foreground;props3D;moveCtrl;audio;hud;clock=new At;rafId=0;lastHudSync=0;pendingDropFromHand=!1;fireCenterVec2=new k;bindBusEvents(){this.bus.on("ui:toast",({message:e})=>this.hud.showToast(e)),this.bus.on("wood:added",()=>{this.pendingDropFromHand=!0,this.foreground.triggerGesture("toss"),this.sim.metrics.phase==="burning"&&this.particles.triggerSparkBurst(.5)}),this.bus.on("relight:step",({label:e})=>{this.state.activeRelightStep=e,this.hud.sync(this.state)}),this.bus.on("relight:match_strike",()=>{this.foreground.triggerGesture("match"),this.props3D.triggerMatchStrike(this.foreground.handWorldAnchor)}),this.bus.on("relight:match_ignite",()=>{this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ),this.props3D.triggerMatchThrow(this.foreground.handWorldAnchor,this.fireCenterVec2),this.particles.triggerSparkBurst(.8)}),this.bus.on("relight:complete",()=>{this.state.activeRelightStep=null,this.hud.showToast("The bonfire is roaring again!"),this.hud.sync(this.state)}),this.bus.on("phase:changed",()=>{this.hud.sync(this.state)})}bindWindowEvents(){window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp);const e=()=>{this.unlockAudio(),window.removeEventListener("pointerdown",e),window.removeEventListener("keydown",e)};window.addEventListener("pointerdown",e,{passive:!0}),window.addEventListener("keydown",e,{passive:!0})}async unlockAudio(){await this.audio.unlock()&&!this.state.audioUnlocked&&(this.state.audioUnlocked=!0,this.hud.sync(this.state))}handleAddWood(e){this.pendingDropFromHand=!0,this.sim.addWood(e),this.hud.sync(this.state)}handleAddPaper(){this.foreground.triggerGesture("toss"),this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ);const e=this.sim.metrics.phase!=="extinguished";this.props3D.spawnWastePapers(this.foreground.handWorldAnchor,this.fireCenterVec2,e),this.sim.addWastePaper(),e&&(this.particles.triggerSparkBurst(.65),this.particles.triggerAshBurst(2.2))}handleAddKerosene(){this.foreground.triggerGesture("pour"),this.props3D.triggerKerosenePour(),this.sim.addKerosene(),this.sim.metrics.phase!=="extinguished"&&this.particles.triggerSparkBurst(1.4)}setMode(e){this.state.mode=e,e!=="blowpipe"&&this.setBlowing(!1),e==="move_wood"&&this.state.cameraOrbitEnabled&&(this.state.cameraOrbitEnabled=!1,this.cameraCtrl.setOrbitEnabled(!1)),this.moveCtrl.setEnabled(e==="move_wood"),this.bus.emit("mode:changed",{mode:e}),this.hud.sync(this.state)}setBlowing(e){this.state.isBlowing=e,this.sim.setBlowing(e)}handlePutOffFire(){this.setMode("idle"),this.props3D.triggerWaterBucket(),window.setTimeout(()=>{this.particles.triggerWaterSplash(),this.sim.extinguishWithWater(),this.hud.sync(this.state)},280)}handleRelightFire(){this.sim.canRelight()&&(this.setMode("idle"),this.sim.startRelight(),this.hud.sync(this.state))}toggleCameraOrbit(){const e=!this.state.cameraOrbitEnabled;e&&this.state.mode==="move_wood"&&this.setMode("idle"),this.state.cameraOrbitEnabled=e,this.cameraCtrl.setOrbitEnabled(e),this.bus.emit("camera:orbit_toggled",{enabled:e}),this.hud.sync(this.state)}setBurnSpeed(e){this.state.burnSpeed=e,this.sim.setBurnSpeed(e),this.hud.sync(this.state)}updateSoundMixer(e){this.state.sound=e,this.audio.updateMixer(e),this.bus.emit("sound:updated",{})}onKeyDown=e=>{e.code==="Space"&&this.state.mode==="blowpipe"&&!e.repeat&&(e.preventDefault(),this.setBlowing(!0))};onKeyUp=e=>{e.code==="Space"&&this.state.mode==="blowpipe"&&this.setBlowing(!1)};onResize=()=>{const e=window.innerWidth,t=window.innerHeight;this.state.isPortrait=t>e,this.renderer.setSize(e,t,!1),this.cameraCtrl.resize(e,t),this.composer&&this.bloomPass&&(this.composer.setSize(e,t),this.bloomPass.setSize(e,t))};startLoop(){this.clock.start();const e=()=>{this.rafId=requestAnimationFrame(e);const t=Math.min(this.clock.getDelta(),.05),i=this.clock.elapsedTime,s=this.wind.update(t);this.state.wind=s,this.sim.update(t,s.strength),this.state.metrics={...this.sim.metrics},this.cameraCtrl.update(t,i),this.lighting.update(i,this.sim.metrics),this.river.update(i,this.lighting.currentFirePos,this.lighting.currentEffectiveIntensity,this.lighting.currentFireColor,this.lighting.moonDirection,this.lighting.moonColor),this.foreground.update(t,i,this.sim.metrics,this.state.mode,this.state.isBlowing,this.moveCtrl.isPointerTracking()),this.fireCenterVec2.set(this.sim.metrics.fireCenterX,this.sim.metrics.fireCenterZ),this.props3D.update(t,i,this.state.mode==="blowpipe",this.state.isBlowing,this.fireCenterVec2,this.foreground.handWorldAnchor),this.flameRig.update(t,i,this.sim.metrics,s,this.props3D.blowDirXZ),this.woodSystem.syncAndUpdate(this.sim.woods,this.sim.metrics,i,t,this.pendingDropFromHand?this.foreground.handWorldAnchor:void 0),this.pendingDropFromHand=!1,this.particles.update(t,i,this.sim.metrics,s,this.sim.getSpeciesSparkFactor()),this.audio.update(t,i,this.sim.metrics,s,this.sim.getSpeciesCrackleFactor(),this.state.isBlowing),this.composer?this.composer.render():this.renderer.render(this.scene,this.cameraCtrl.camera),i-this.lastHudSync>.12&&(this.lastHudSync=i,this.hud.sync(this.state))};e()}getDiagnostics(){return{hdHandLoaded:this.foreground.hdHandLoaded,rightHandLoaded:this.foreground.rightHandLoaded,campfireScanLoaded:this.flameRig.campfireScanLoaded,loadedWoodGlbs:[...this.woodSystem.loadedGlbSpecies],activeAshParticles:this.particles.getActiveAshParticleCount(),activeSparkParticles:this.particles.getActiveSparkParticleCount(),phase:this.sim.metrics.phase,intensity:this.sim.metrics.intensity}}exposeDebugHandle(){window.__BONFIRE_APP__=this}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),this.moveCtrl.dispose(),this.cameraCtrl.dispose(),this.audio.dispose(),this.flameRig.dispose(),this.woodSystem.dispose(),this.particles.dispose(),this.environment.dispose(),this.river.dispose(),this.lighting.dispose(),this.foreground.dispose(),this.props3D.dispose(),this.textures.dispose(),this.renderer.dispose()}}const It=document.getElementById("bonfire-canvas"),Gt=document.getElementById("hud-root");if(!It||!Gt)throw new Error("BonfireApp mount points (#bonfire-canvas, #hud-root) not found.");new Ls(It,Gt);
