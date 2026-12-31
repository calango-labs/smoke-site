---
title: "GraphicsHardwareTierEvaluator"
description: "Evaluates GraphicsHardwareCapabilities into a quality tier, safe feature limits, and graceful degradation rules without hard-coding GPU vendor names."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Evaluates [`GraphicsHardwareCapabilities`](/reference/smoke-graphics-abstractions/graphicshardwarecapabilities/) into a quality tier, safe feature limits, and graceful degradation rules without hard-coding GPU vendor names.

```csharp
public static class GraphicsHardwareTierEvaluator
```

## Fields

```csharp
public const int DefaultMaxBindlessTextures = 2048
public const int MinBindlessTextures = 64
public const int DefaultMaxShadowMapSize = 2048
public const int MinShadowMapSize = 512
public const int DefaultMaxShadowCascades = 4
```

## Methods

### Evaluate(in GraphicsHardwareCapabilities)

```csharp
public static GraphicsHardwareAssessment Evaluate(in GraphicsHardwareCapabilities capabilities)
```

Classifies an adapter and derives safe limits and degradation diagnostics.

### ClampSettings(GraphicsQualitySettings, GraphicsHardwareAssessment)

```csharp
public static GraphicsQualitySettings ClampSettings(GraphicsQualitySettings requested, GraphicsHardwareAssessment assessment)
```

Clamps requested quality settings to stay within the assessed hardware limits.

### ApplyFallbacks(IRenderSettings, GraphicsHardwareAssessment)

```csharp
public static void ApplyFallbacks(IRenderSettings renderer, GraphicsHardwareAssessment assessment)
```

Applies hardware degradation clamps to an active [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/) target.

### ClampVolumetricClouds(VolumetricCloudSettings?, GraphicsHardwareAssessment)

```csharp
public static VolumetricCloudSettings? ClampVolumetricClouds(VolumetricCloudSettings? requested, GraphicsHardwareAssessment assessment)
```

Clamps or disables volumetric cloud settings based on the hardware assessment.

### ClampVolumetricFog(VolumetricFogSettings?, GraphicsHardwareAssessment)

```csharp
public static VolumetricFogSettings? ClampVolumetricFog(VolumetricFogSettings? requested, GraphicsHardwareAssessment assessment)
```

Disables volumetric fog when the hardware assessment does not permit it.

## Related types

[`GraphicsHardwareAssessment`](/reference/smoke-graphics-abstractions/graphicshardwareassessment/), [`GraphicsHardwareCapabilities`](/reference/smoke-graphics-abstractions/graphicshardwarecapabilities/), [`GraphicsQualitySettings`](/reference/smoke-graphics-abstractions/graphicsqualitysettings/), [`IRenderSettings`](/reference/smoke-graphics-abstractions/irendersettings/), [`VolumetricCloudSettings`](/reference/smoke-graphics-abstractions/volumetriccloudsettings/), [`VolumetricFogSettings`](/reference/smoke-graphics-abstractions/volumetricfogsettings/)
