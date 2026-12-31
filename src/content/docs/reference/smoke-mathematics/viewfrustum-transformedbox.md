---
title: "ViewFrustum.TransformedBox"
description: "A box center and three scaled axes in world space."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/ViewFrustum.cs)

A box center and three scaled axes in world space.

```csharp
public readonly struct ViewFrustum.TransformedBox
```

## Constructors

```csharp
public TransformedBox(in BoundingBox3 bounds, in Transform3 transform)
```

## Methods

### GetAxisAlignedBounds(out Vector3, out Vector3)

```csharp
public void GetAxisAlignedBounds(out Vector3 center, out Vector3 extent)
```

Computes the tight world-space axis-aligned bounding box (center and half-extents) enclosing this oriented box.

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/), [`Transform3`](/reference/smoke-mathematics/transform3/)
