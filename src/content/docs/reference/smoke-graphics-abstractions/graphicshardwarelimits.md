---
title: "GraphicsHardwareLimits"
description: "Hardware-safe rendering limits derived from a GraphicsHardwareCapabilities snapshot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/GraphicsHardwareCapabilities.cs)

Hardware-safe rendering limits derived from a [`GraphicsHardwareCapabilities`](/reference/smoke-graphics-abstractions/graphicshardwarecapabilities/) snapshot.

```csharp
public readonly struct GraphicsHardwareLimits : IEquatable<GraphicsHardwareLimits>
```

## Constructors

### GraphicsHardwareLimits(GraphicsQualityLevel, int, int, int, int, bool, bool, bool, bool, VolumetricCloudQuality?, float)

```csharp
public GraphicsHardwareLimits(GraphicsQualityLevel RecommendedTier, int MaxShadowMapSize, int MaxShadowCascades, int MaxMsaaSamples, int MaxBindlessTextures, bool BindlessEnabled, bool HostImageCopyEnabled, bool GpuDrivenCullingEnabled, bool VolumetricFogAllowed, VolumetricCloudQuality? MaxVolumetricCloudQuality, float RecommendedRenderScale)
```

Hardware-safe rendering limits derived from a [`GraphicsHardwareCapabilities`](/reference/smoke-graphics-abstractions/graphicshardwarecapabilities/) snapshot.

## Properties

```csharp
public GraphicsQualityLevel RecommendedTier { get; init; }
public int MaxShadowMapSize { get; init; }
public int MaxShadowCascades { get; init; }
public int MaxMsaaSamples { get; init; }
public int MaxBindlessTextures { get; init; }
public bool BindlessEnabled { get; init; }
public bool HostImageCopyEnabled { get; init; }
public bool GpuDrivenCullingEnabled { get; init; }
public bool VolumetricFogAllowed { get; init; }
public VolumetricCloudQuality? MaxVolumetricCloudQuality { get; init; }
public float RecommendedRenderScale { get; init; }
```

## Operators

```csharp
public static bool operator !=(GraphicsHardwareLimits left, GraphicsHardwareLimits right)
public static bool operator ==(GraphicsHardwareLimits left, GraphicsHardwareLimits right)
```

## Related types

[`GraphicsQualityLevel`](/reference/smoke-graphics-abstractions/graphicsqualitylevel/), [`VolumetricCloudQuality`](/reference/smoke-graphics-abstractions/volumetriccloudquality/)
