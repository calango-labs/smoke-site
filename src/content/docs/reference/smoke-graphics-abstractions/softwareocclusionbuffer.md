---
title: "SoftwareOcclusionBuffer"
description: "Low-resolution CPU hierarchical depth buffer (rasterized occluder boxes + conservative max-Z mip chain) for rejecting completely occluded scene instances with zero per-frame heap allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Graphics.Abstractions`](/reference/smoke-graphics-abstractions/), assembly `Smoke.Graphics.Abstractions`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Graphics.Abstractions/SoftwareOcclusionBuffer.cs)

Low-resolution CPU hierarchical depth buffer (rasterized occluder boxes + conservative max-Z mip chain) for rejecting completely occluded scene instances with zero per-frame heap allocations.

```csharp
public sealed class SoftwareOcclusionBuffer
```

## Constructors

```csharp
public SoftwareOcclusionBuffer(int width = 128, int height = 72)
```

## Fields

```csharp
public const int DefaultWidth = 128
public const int DefaultHeight = 72
```

## Properties

```csharp
public int Width { get; }
public int Height { get; }
public int MipCount { get; }
public ReadOnlySpan<float> BaseDepth { get; }
```

## Methods

### Clear()

```csharp
public void Clear()
```

Resets mip 0 to far plane depth (1.0).

### RasterizeBox(in OccluderBox, in Matrix4x4)

```csharp
public void RasterizeBox(in OccluderBox box, in Matrix4x4 worldToClip)
```

Rasterizes a solid oriented occluder box into mip 0 using conservative pixel-center coverage. Zero heap allocations.

### BuildHierarchy()

```csharp
public void BuildHierarchy()
```

Downsamples mip 0 into the conservative max-Z mip chain.

### IsBoxVisible(Vector3, Vector3, in Matrix4x4)

```csharp
public bool IsBoxVisible(Vector3 min, Vector3 max, in Matrix4x4 worldToClip)
```

Conservative visibility test for an axis-aligned world-space bounding box. Returns false only when the projected screen footprint is strictly covered by closer occluder depth.

### IsBoxVisible(in TransformedBox, in Matrix4x4)

```csharp
public bool IsBoxVisible(in ViewFrustum.TransformedBox box, in Matrix4x4 worldToClip)
```

Conservative visibility test for an oriented transformed box.

Signatures without a description:

```csharp
public ReadOnlySpan<float> GetMipDepth(int level)
```

## Related types

[`OccluderBox`](/reference/smoke-graphics-abstractions/occluderbox/), [`ViewFrustum.TransformedBox`](/reference/smoke-mathematics/viewfrustum-transformedbox/)
