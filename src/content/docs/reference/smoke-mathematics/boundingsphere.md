---
title: "BoundingSphere"
description: "A closed 3D sphere."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](/source/src/Smoke.Mathematics/Primitives3.cs)

A closed 3D sphere.

```csharp
public readonly struct BoundingSphere : IEquatable<BoundingSphere>
```

## Constructors

```csharp
public BoundingSphere(Vector3 center, float radius)
```

## Properties

```csharp
public Vector3 Center { get; }
public float Radius { get; }
```

## Methods

```csharp
public bool Contains(Vector3 point)
public bool Intersects(BoundingSphere other)
public bool Intersects(BoundingBox3 box)
```

## Operators

```csharp
public static bool operator !=(BoundingSphere left, BoundingSphere right)
public static bool operator ==(BoundingSphere left, BoundingSphere right)
```

## Related types

[`BoundingBox3`](/reference/smoke-mathematics/boundingbox3/)
