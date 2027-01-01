---
title: "ViewFrustum"
description: "A conservative visibility test for a row-vector clip transform with depth in [0, w]."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](/source/src/Smoke.Mathematics/ViewFrustum.cs)

A conservative visibility test for a row-vector clip transform with depth in \[0, w\].

```csharp
public readonly struct ViewFrustum : IEquatable<ViewFrustum>
```

## Constructors

```csharp
public ViewFrustum(Matrix4x4 worldToClip)
```

## Methods

### Intersects(in BoundingBox3, in Transform3)

```csharp
public bool Intersects(in BoundingBox3 bounds, in Transform3 transform)
```

Returns false only when a clipping plane excludes the entire transformed box.

### Intersects(in TransformedBox)

```csharp
public bool Intersects(in ViewFrustum.TransformedBox box)
```

Tests a box prepared in world space for reuse across clipping volumes.

### Intersects(Vector3, float)

```csharp
public bool Intersects(Vector3 sphereCenter, float radius)
```

Returns false only when a clipping plane excludes the entire bounding sphere.

### IntersectsSpheres(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, Span&lt;byte>)

```csharp
public int IntersectsSpheres(ReadOnlySpan<float> centerX, ReadOnlySpan<float> centerY, ReadOnlySpan<float> centerZ, ReadOnlySpan<float> radius, Span<byte> visible)
```

Evaluates frustum intersection for a Structure-of-Arrays batch of bounding spheres using portable `Vector` SIMD lanes. Writes `1` (visible) or `0` (culled) to `visible` and returns the number of visible items. Zero heap allocations.

### IntersectsAxisAlignedBoxes(ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, ReadOnlySpan&lt;float>, Span&lt;byte>)

```csharp
public int IntersectsAxisAlignedBoxes(ReadOnlySpan<float> centerX, ReadOnlySpan<float> centerY, ReadOnlySpan<float> centerZ, ReadOnlySpan<float> extentX, ReadOnlySpan<float> extentY, ReadOnlySpan<float> extentZ, Span<byte> visible)
```

Evaluates frustum intersection for a Structure-of-Arrays batch of world-space axis-aligned bounding boxes (center + half-extents) using portable `Vector` SIMD lanes. Writes `1` (visible) or `0` (culled) to `visible` and returns the number of visible boxes. Zero heap allocations.

## Operators

```csharp
public static bool operator !=(ViewFrustum left, ViewFrustum right)
public static bool operator ==(ViewFrustum left, ViewFrustum right)
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/), [`Transform3`](/reference/smoke-mathematics/transform3/), [`ViewFrustum.TransformedBox`](/reference/smoke-mathematics/viewfrustum-transformedbox/)
