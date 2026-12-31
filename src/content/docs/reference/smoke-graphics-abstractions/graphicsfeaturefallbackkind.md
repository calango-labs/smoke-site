---
title: "GraphicsFeatureFallbackKind"
description: "Category of automatic degradation or clamp applied for hardware resilience."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Category of automatic degradation or clamp applied for hardware resilience.

```csharp
public enum GraphicsFeatureFallbackKind : byte
```

## Values

- `ShadowResolutionClamped = 0`
- `ShadowCascadesClamped = 1`
- `MsaaSamplesClamped = 2`
- `BindlessDisabled = 3`
- `BindlessCapacityClamped = 4`
- `HostImageCopyUnavailable = 5`
- `GpuDrivenCullingDisabled = 6`
- `VolumetricCloudsDegraded = 7`
- `VolumetricCloudsDisabled = 8`
- `VolumetricFogDisabled = 9`
- `AnisotropyDisabled = 10`
- `BcCompressionUnavailable = 11`
- `RenderScaleReduced = 12`
