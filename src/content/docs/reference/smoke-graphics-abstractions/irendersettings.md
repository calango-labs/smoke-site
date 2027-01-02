---
title: "IRenderSettings"
description: "Renderer quality, lighting, shadow, and post-processing settings."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Renderer quality, lighting, shadow, and post-processing settings.

```csharp
public interface IRenderSettings
```

## Properties

### UseCoarseDistantTerrainShadows

```csharp
bool UseCoarseDistantTerrainShadows { get; set; }
```

Uses reduced-resolution shadow geometry for resident streamed terrain in only the outermost directional cascade.

### ShadowPenumbraDegrees

```csharp
float ShadowPenumbraDegrees { get; set; }
```

Angular radius in degrees of the light that casts the directional shadows: the penumbra hardens where a shadow meets its caster and widens with the distance from it. 0 keeps a fixed filter width.

### SimplifyDistantTerrain

```csharp
bool SimplifyDistantTerrain { get; set; }
```

Reduces layer sampling for distant terrain splats, with a transition from 90 to 150 world metres.

### UniversalDitherFadeMeters

```csharp
float UniversalDitherFadeMeters { get; set; }
```

Width in metres of the dissolve at the limits of [`ViewportMeshInstance.DrawDistance`](/reference/smoke-graphics-abstractions/viewportmeshinstance/). Zero switches at once.

### RenderScale

```csharp
float RenderScale { get; set; }
```

Fraction of the output size the 3D scene renders at, clamped to \[0.5, 1\]; the result is upsampled to the output. Overlays and UI stay at the output size. Lower it where the display has far more pixels than the GPU can shade.

### UpscalerSharpness

```csharp
float UpscalerSharpness { get; set; }
```

Sharpening, 0 to 1, after upscaling and after temporal anti-aliasing. [`ViewportUpscalerMode.Bilinear`](/reference/smoke-graphics-abstractions/viewportupscalermode/) sharpens only what it upscales.

### HdrEnabled

```csharp
bool HdrEnabled { get; set; }
```

Enables 16-bit float HDR scene rendering. False selects linear RGBA8, clips highlights and disables temporal AA because motion codes require floating-point alpha.

### SpecularLightingEnabled

```csharp
bool SpecularLightingEnabled { get; set; }
```

Enables specular surface lighting. False uses diffuse lighting without environment reflections or clearcoat.

### ColorGrade

```csharp
ColorGrade ColorGrade { get; set; }
```

Colour grading after tone mapping ([`ColorGrade.None`](/reference/smoke-graphics-abstractions/colorgrade/) disables it).

### ToneMapper

```csharp
ToneMapper ToneMapper { get; set; }
```

Curve that brings the scene into display range; it also sets the space [`IRenderSettings.ColorGrade`](/reference/smoke-graphics-abstractions/irendersettings/) works in.

### SkyIrradianceEnabled

```csharp
bool SkyIrradianceEnabled { get; set; }
```

Diffuse sky irradiance (spherical harmonics) instead of the two-colour hemisphere ambient.

### WindDirection

```csharp
Vector2 WindDirection { get; set; }
```

Wind over the ground for foliage that carries a wind weight: any-length direction and 0-1 strength.

### Swell

```csharp
ViewportSwell Swell { get; set; }
```

Optional displacement of tagged surface vertices and lighting of the bed.

### CloudShadowStrength

```csharp
float CloudShadowStrength { get; set; }
```

Cloud shadows on the ground: strength 0-1 and the drift of the cloud field in metres.

### SurfaceWetness

```csharp
ViewportSurfaceWetness SurfaceWetness { get; set; }
```

How wet exposed surfaces are; see [`ViewportSurfaceWetness`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/).

### CoveredSkyLight

```csharp
float CoveredSkyLight { get; set; }
```

Share of the sky's diffuse and reflected light left on a surface under full cover in the rain occlusion map, 0 to 1. A covered surface near open cells, such as a doorway or a porch, gets more. 1 lights covered surfaces like open ones.

### ScreenSpaceReflectionsEnabled

```csharp
bool ScreenSpaceReflectionsEnabled { get; set; }
```

Smooth surfaces such as puddles, water, glass and car paint reflect what stands on screen, traced against last frame's resolved colour and depth. Needs temporal anti-aliasing; elsewhere the environment map alone is reflected.

### MotionBlurSeconds

```csharp
float MotionBlurSeconds { get; set; }
```

How long the shutter stays open for motion blur, in seconds; 0 turns it off. The blur follows the camera and moving objects and is the same length at any frame rate. Needs temporal anti-aliasing and [`IRenderSettings.ActiveMsaaSampleCount`](/reference/smoke-graphics-abstractions/irendersettings/) 1, because the motion of each object does not survive a multisample resolve.

### MotionBlur

```csharp
MotionBlurSettings MotionBlur { get; set; }
```

Optional camera and per-object motion blur configuration (disabled by default). Provides shutter duration, intensity scaling, maximum velocity clamp, and sample count control.

### DepthOfField

```csharp
DepthOfFieldSettings DepthOfField { get; set; }
```

Optional depth-of-field post-processing settings (disabled by default). Computes a depth-based Circle of Confusion and gathers out-of-focus foreground and background regions before bloom and tone mapping.

### AerialHaze

```csharp
float AerialHaze { get; set; }
```

Thin haze between the camera and [`ViewportAtmosphere.FogStart`](/reference/smoke-graphics-abstractions/viewportatmosphere/), as optical depth at [`ViewportAtmosphere.FogEnd`](/reference/smoke-graphics-abstractions/viewportatmosphere/). It separates near, middle and far ground; 0, the default, leaves the air clear until the fog starts.

### TerrainReliefMeters

```csharp
float TerrainReliefMeters { get; set; }
```

Height in metres between the deepest and the highest point of the terrain splat layers, read from the alpha of their albedo array. Near the camera the ground gets parallax and shades itself; 0, the default, draws it flat.

Signatures without a description:

```csharp
bool FrustumCullingEnabled { get; set; }
bool OcclusionCullingEnabled { get; set; }
bool GpuInstancingEnabled { get; set; }
bool FrontToBackSortingEnabled { get; set; }
bool DepthPrePassEnabled { get; set; }
bool AsyncPipelineCompilationEnabled { get; set; }
bool HostImageCopyEnabled { get; set; }
TextureMipStreamingSettings MipStreaming { get; set; }
bool GpuDrivenCullingEnabled { get; set; }
bool ShadowsEnabled { get; set; }
int ShadowCascadeCount { get; set; }
ShadowCascadeUpdatePolicy ShadowCascadePolicy { get; set; }
float ShadowDistance { get; set; }
int ShadowMapSize { get; set; }
int MsaaSampleCount { get; set; }
int ActiveMsaaSampleCount { get; }
bool TemporalAntiAliasingEnabled { get; set; }
bool PostProcessingEnabled { get; set; }
bool AmbientOcclusionEnabled { get; set; }
bool CullUnexpandedGrassCards { get; set; }
ScreenSizeCullingPolicy ScreenSizeCulling { get; set; }
DynamicRenderScaleSettings DynamicRenderScale { get; set; }
ViewportUpscalerMode UpscalerMode { get; set; }
bool BloomEnabled { get; set; }
bool VSyncEnabled { get; set; }
float BackdropBlur { get; set; }
ViewportAtmosphere? Atmosphere { get; set; }
DirectionalLight Light { get; set; }
bool ColorGradingLut3DEnabled { get; set; }
AutoExposureSettings AutoExposure { get; set; }
float WindStrength { get; set; }
Vector2 CloudShadowDrift { get; set; }
ViewportRainCloud RainCloud { get; set; }
```

## Methods

### SetGrassField(GrassFieldDescription?)

```csharp
bool SetGrassField(GrassFieldDescription? field)
```

Covers the terrain with GPU-placed grass, or removes it with null. False when the renderer cannot draw it.

### SetGrassInteractors(ReadOnlySpan&lt;Vector4>)

```csharp
void SetGrassInteractors(ReadOnlySpan<Vector4> spheres)
```

Spheres (xyz centre, w radius) that push the grass aside, up to [`GrassFieldDescription.MaxInteractors`](/reference/smoke-graphics-abstractions/grassfielddescription/).

### SetGpuParticleSystem(GpuParticleSystemDescription?)

```csharp
bool SetGpuParticleSystem(GpuParticleSystemDescription? description)
```

Configures or clears the optional compute-backed GPU particle simulation pass.

### EmitGpuParticleBurst(in GpuParticleBurst)

```csharp
void EmitGpuParticleBurst(in GpuParticleBurst burst)
```

Queues an immediate burst of particles for the active GPU particle simulation pass.

### StepGpuParticles(float)

```csharp
void StepGpuParticles(float deltaSeconds)
```

Advances the active GPU particle simulation by `deltaSeconds` on the next rendered frame.

### SetRainOcclusion(ReadOnlySpan&lt;float>, Vector3)

```csharp
void SetRainOcclusion(ReadOnlySpan<float> heights, Vector3 center)
```

Sets a square height map around the given centre using [`RainOcclusionLayout`](/reference/smoke-graphics-abstractions/rainocclusionlayout/). Each side must satisfy [`RainOcclusionLayout.IsValidResolution`](/reference/smoke-graphics-abstractions/rainocclusionlayout/). An empty span clears the map.

### SetWaterRipples(ReadOnlySpan&lt;uint>, Vector2)

```csharp
void SetWaterRipples(ReadOnlySpan<uint> cells, Vector2 origin)
```

Sets the ripples and foam drawn on water surfaces, [`WaterRippleLayout.CellCount`](/reference/smoke-graphics-abstractions/waterripplelayout/) cells laid out as [`WaterRippleLayout`](/reference/smoke-graphics-abstractions/waterripplelayout/) describes, with the window's low corner at the given world XZ. An empty span clears them.

Signatures without a description:

```csharp
void SetLocalLights(ReadOnlySpan<LocalLight> lights)
void SetRainCells(ReadOnlySpan<Vector4> cells, float cloudBaseAltitudeMeters = 360, float hazeLuminance = 0.2)
```

## Related types

[`AutoExposureSettings`](/reference/smoke-graphics-abstractions/autoexposuresettings/), [`ColorGrade`](/reference/smoke-graphics-abstractions/colorgrade/), [`DepthOfFieldSettings`](/reference/smoke-graphics-abstractions/depthoffieldsettings/), [`DirectionalLight`](/reference/smoke-graphics-abstractions/directionallight/), [`DynamicRenderScaleSettings`](/reference/smoke-graphics-abstractions/dynamicrenderscalesettings/), [`GpuParticleBurst`](/reference/smoke-graphics-abstractions/gpuparticleburst/), [`GpuParticleSystemDescription`](/reference/smoke-graphics-abstractions/gpuparticlesystemdescription/), [`GrassFieldDescription`](/reference/smoke-graphics-abstractions/grassfielddescription/), [`LocalLight`](/reference/smoke-graphics-abstractions/locallight/), [`MotionBlurSettings`](/reference/smoke-graphics-abstractions/motionblursettings/), [`ScreenSizeCullingPolicy`](/reference/smoke-graphics-abstractions/screensizecullingpolicy/), [`ShadowCascadeUpdatePolicy`](/reference/smoke-graphics-abstractions/shadowcascadeupdatepolicy/), [`TextureMipStreamingSettings`](/reference/smoke-graphics-abstractions/texturemipstreamingsettings/), [`ToneMapper`](/reference/smoke-graphics-abstractions/tonemapper/), [`ViewportAtmosphere`](/reference/smoke-graphics-abstractions/viewportatmosphere/), [`ViewportRainCloud`](/reference/smoke-graphics-abstractions/viewportraincloud/), [`ViewportSurfaceWetness`](/reference/smoke-graphics-abstractions/viewportsurfacewetness/), [`ViewportSwell`](/reference/smoke-graphics-abstractions/viewportswell/), [`ViewportUpscalerMode`](/reference/smoke-graphics-abstractions/viewportupscalermode/)
