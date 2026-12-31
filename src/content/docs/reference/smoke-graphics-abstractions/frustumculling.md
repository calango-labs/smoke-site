---
title: "FrustumCulling"
description: "Allocation-free SIMD batch frustum culling entry points over contiguous Structure-of-Arrays (SoA) bounds."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/FrustumCulling.cs)

Allocation-free SIMD batch frustum culling entry points over contiguous Structure-of-Arrays (SoA) bounds.

```csharp
public static class FrustumCulling
```

## Methods

```csharp
public static int CullBoundingSpheresSimd(in ViewFrustum frustum, ReadOnlySpan<float> centerX, ReadOnlySpan<float> centerY, ReadOnlySpan<float> centerZ, ReadOnlySpan<float> radius, Span<byte> visible)
public static int CullAxisAlignedBoxesSimd(in ViewFrustum frustum, ReadOnlySpan<float> centerX, ReadOnlySpan<float> centerY, ReadOnlySpan<float> centerZ, ReadOnlySpan<float> extentX, ReadOnlySpan<float> extentY, ReadOnlySpan<float> extentZ, Span<byte> visible)
```

## Related types

[`ViewFrustum`](/reference/smoke-mathematics/viewfrustum/)
