---
title: "ScreenSizeVisibility"
description: "Zero-allocation screen-space projected size and dither opacity helpers."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](/source/src/Smoke.Graphics.Abstractions/ScreenSizeCulling.cs)

Zero-allocation screen-space projected size and dither opacity helpers.

```csharp
public static class ScreenSizeVisibility
```

## Methods

### ComputeProjectedPixelDiameter(Vector3, float, Vector3, float, float)

```csharp
public static float ComputeProjectedPixelDiameter(Vector3 worldCenter, float boundingRadius, Vector3 worldEye, float focalLength, float viewportHeightPixels)
```

Approximates the projected screen-space vertical pixel diameter of a bounding sphere.

Signatures without a description:

```csharp
public static float EvaluateOpacityFactor(float projectedPixelDiameter, in ScreenSizeCullingPolicy policy)
```

## Related types

[`ScreenSizeCullingPolicy`](/reference/smoke-graphics-abstractions/screensizecullingpolicy/)
