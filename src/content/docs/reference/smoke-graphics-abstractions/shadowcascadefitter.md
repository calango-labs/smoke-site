---
title: "ShadowCascadeFitter"
description: "Pure-math directional shadow cascade fitter with texel-snapped orthographic projections and conservative light-space frusta for caster culling."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/ShadowCascadeFitter.cs)

Pure-math directional shadow cascade fitter with texel-snapped orthographic projections and conservative light-space frusta for caster culling.

```csharp
public static class ShadowCascadeFitter
```

## Fields

```csharp
public const int MaxCascades = 4
```

## Methods

### QuantizeRadius(float)

```csharp
public static float QuantizeRadius(float radius)
```

Rounds a radius up to 1/16 of its power of two so small camera moves keep the same texel size.

### FitSpotLight(in LocalLight, Vector3, float, out Matrix4x4, out ViewFrustum)

```csharp
public static bool FitSpotLight(in LocalLight light, Vector3 modelCenter, float modelScale, out Matrix4x4 sceneToShadow, out ViewFrustum lightVolume)
```

Builds a perspective Vulkan clip-space (\[0, 1\] depth, -Y flip) shadow matrix and culling frustum for a spot light.

Signatures without a description:

```csharp
public static int FitCascades(in ShadowCascadeFitRequest request, Span<Matrix4x4> sceneToShadow, Span<ViewFrustum> lightVolumes, out Vector4 splitDepthsOut, out Vector4 texelSizesOut, out Vector4 parametersOut)
```

## Related types

[`LocalLight`](/reference/smoke-graphics-abstractions/locallight/), [`ShadowCascadeFitRequest`](/reference/smoke-graphics-abstractions/shadowcascadefitrequest/), [`ViewFrustum`](/reference/smoke-mathematics/viewfrustum/)
