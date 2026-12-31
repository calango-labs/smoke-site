---
title: "GraphicsFeatureFallbackKind"
description: "Category of automatic degradation or clamp applied for hardware resilience."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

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
