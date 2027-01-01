---
title: "IViewportRenderer"
description: "Graphics-API-agnostic viewport renderer contract shared by runtime applications, demos, and tools."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ViewportContracts.cs)

Graphics-API-agnostic viewport renderer contract shared by runtime applications, demos, and tools.

```csharp
public interface IViewportRenderer : IRenderSettings, ISceneRenderQueue, IUIRenderer, IFrameCapture, IMaterialShaderRegistry, IDisposable
```

## Properties

### DeviceName

```csharp
string DeviceName { get; }
```

The name of the graphics device.

### Width

```csharp
uint Width { get; }
```

The width of the render output in pixels.

### Height

```csharp
uint Height { get; }
```

The height of the render output in pixels.

### PresentedFrameCount

```csharp
ulong PresentedFrameCount { get; }
```

The number of frames presented, not counting loading frames.

### MeshName

```csharp
string MeshName { get; }
```

The name of the current mesh or batch preview, for diagnostics.

### IsLoadingScene

```csharp
bool IsLoadingScene { get; }
```

True while the first scene is still uploading behind a loading screen; the host skips application updates.

### SceneLoadingProgress

```csharp
float SceneLoadingProgress { get; }
```

0 to 1 progress of the first-scene upload.

## Methods

### GetSelectedDevice()

```csharp
GraphicsDeviceInfo? GetSelectedDevice()
```

Resolve the rendering adapter on the renderer thread, even before the first frame.

### SetExternalSceneLoading(bool, float)

```csharp
void SetExternalSceneLoading(bool active, float progress = 0)
```

Keeps the loading screen active while the application prepares CPU-side scene data before registering GPU batches.

### RenderFrame(uint, uint)

```csharp
void RenderFrame(uint width, uint height)
```

Renders and presents one frame for a drawable size in pixels. The runtime calls this. Games submit their work in Game.Draw.

- Throws [`GraphicsDeviceLostException`](/reference/smoke-graphics-abstractions/graphicsdevicelostexception/): The device is gone. The renderer can only be disposed.

## Inherited members

- From [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/): `SetLocalLights`, `SetRainCells`, `SetGrassField`, `SetGrassInteractors`, `SetGpuParticleSystem`, `EmitGpuParticleBurst`, `StepGpuParticles`, `SetRainOcclusion`, `SetWaterRipples`, `FrustumCullingEnabled`, `OcclusionCullingEnabled`, `GpuInstancingEnabled`, `FrontToBackSortingEnabled`, `DepthPrePassEnabled`, `AsyncPipelineCompilationEnabled`, `HostImageCopyEnabled`, `MipStreaming`, `GpuDrivenCullingEnabled`, `ShadowsEnabled`, `ShadowCascadeCount`, `ShadowCascadePolicy`, `UseCoarseDistantTerrainShadows`, `ShadowDistance`, `ShadowPenumbraDegrees`, `ShadowMapSize`, `MsaaSampleCount`, `ActiveMsaaSampleCount`, `TemporalAntiAliasingEnabled`, `PostProcessingEnabled`, `AmbientOcclusionEnabled`, `SimplifyDistantTerrain`, `CullUnexpandedGrassCards`, `ScreenSizeCulling`, `UniversalDitherFadeMeters`, `RenderScale`, `DynamicRenderScale`, `UpscalerMode`, `UpscalerSharpness`, `BloomEnabled`, `HdrEnabled`, `SpecularLightingEnabled`, `VSyncEnabled`, `BackdropBlur`, `Atmosphere`, `Light`, `ColorGrade`, `ColorGradingLut3DEnabled`, `ToneMapper`, `AutoExposure`, `SkyIrradianceEnabled`, `WindDirection`, `Swell`, `WindStrength`, `CloudShadowStrength`, `CloudShadowDrift`, `RainCloud`, `SurfaceWetness`, `CoveredSkyLight`, `ScreenSpaceReflectionsEnabled`, `MotionBlurSeconds`, `MotionBlur`, `DepthOfField`, `AerialHaze`, `TerrainReliefMeters`
- From [`ISceneRenderQueue`](/reference/smoke-graphics-abstractions/iscenerenderqueue/): `MaxDeformationLatticeSlots`, `SetDeformationLattice`, `ClearDeformationLattice`, `SetBatchPreview`, `SetMesh`, `SetOccluders`, `SetReflectionProbes`, `SetLightProbeVolume`, `SetMeshInstances`, `SetMeshInstance`, `SetFollowCamera`, `SetCamera`, `ClearCustomCamera`, `AddMeshBatch`, `AddMeshBatchSharedMaterials`, `SetDistantShadowMesh`, `SetMeshBatchInstance`, `SetMeshBatchMorphWeights`, `SetGrassCardCullRange`, `ReplaceMeshBatchInstances`, `RemoveMeshBatch`, `AddSkinnedMeshBatch`, `AddSkinnedMeshBatchSharedMaterials`, `SetSkinnedMeshPalettes`, `SetSkinnedMeshMorphWeights`, `SetSkinnedMeshInstance`, `RemoveSkinnedMeshBatch`, `SetDebugDrawList`
- From [`IUIRenderer`](/reference/smoke-graphics-abstractions/iuirenderer/): `SetOverlayRectangles`, `SetUIFontAtlases`, `SetUIImage`, `SetUISpriteAtlas`, `SetUIDrawList`, `SetWorldSpaceUISurfaces`
- From [`IFrameCapture`](/reference/smoke-graphics-abstractions/iframecapture/): `GetFrameReadbackState`, `RequestFrameReadback`, `TryReadCapturedFrame`, `SaveScreenshot`, `FrameReadbackSupported`, `FrameReadbackEnabled`
- From [`IMaterialShaderRegistry`](/reference/smoke-graphics-abstractions/imaterialshaderregistry/): `RegisterMaterialShader`, `RegisterLakeWaterShader`, `UnregisterMaterialShader`

## Related types

[`GraphicsDeviceInfo`](/reference/smoke-graphics-abstractions/graphicsdeviceinfo/)
