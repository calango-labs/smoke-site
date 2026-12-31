---
title: "BoundingBox3"
description: "A closed axis-aligned box."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Mathematics`](/reference/smoke-mathematics/), assembly `Smoke.Mathematics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Mathematics/BoundingBox3.cs)

A closed axis-aligned box. Its default value is the single point at the origin.

```csharp
public readonly struct BoundingBox3 : IEquatable<BoundingBox3>
```

## Constructors

```csharp
public BoundingBox3(Vector3 min, Vector3 max)
```

## Properties

```csharp
public Vector3 Min { get; }
public Vector3 Max { get; }
public Vector3 Center { get; }
public Vector3 Size { get; }
public Vector3 Extents { get; }
```

## Methods

### CreateFromPoints(ReadOnlySpan&lt;Vector3>)

```csharp
public static BoundingBox3 CreateFromPoints(ReadOnlySpan<Vector3> points)
```

Creates the tightest axis-aligned box containing all supplied points.

### Contains(Vector3)

```csharp
public bool Contains(Vector3 point)
```

Checks whether the point lies inside the box or on its boundary.

### DistanceSquared(Vector3, Vector3)

```csharp
public float DistanceSquared(Vector3 start, Vector3 end)
```

Checks whether the two boxes share any points, including boundary contact.

### Translate(Vector3)

```csharp
public BoundingBox3 Translate(Vector3 displacement)
```

Moves both corners by the given displacement.

### Encapsulate(Vector3)

```csharp
public BoundingBox3 Encapsulate(Vector3 point)
```

Returns the box expanded to include `point`.

### Encapsulate(BoundingBox3)

```csharp
public BoundingBox3 Encapsulate(BoundingBox3 other)
```

Returns the box expanded to include `other`.

### Expand(Vector3)

```csharp
public BoundingBox3 Expand(Vector3 halfDelta)
```

Expands both sides of each axis by the non-negative half-delta.

### Transform(in Transform3)

```csharp
public BoundingBox3 Transform(in Transform3 transform)
```

Returns the axis-aligned box enclosing this box after applying `transform`.

### DistanceSquared(Vector3)

```csharp
public float DistanceSquared(Vector3 point)
```

Returns the squared Euclidean distance from `point` to the box (0 when inside).

Signatures without a description:

```csharp
public bool Intersects(BoundingBox3 other)
```

## Operators

```csharp
public static bool operator !=(BoundingBox3 left, BoundingBox3 right)
public static bool operator ==(BoundingBox3 left, BoundingBox3 right)
```

## Related types

[`Transform3`](/reference/smoke-mathematics/transform3/)
