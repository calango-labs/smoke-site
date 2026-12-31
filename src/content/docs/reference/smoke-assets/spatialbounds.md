---
title: "SpatialBounds"
description: "Axis-aligned world bounding box for spatial scene inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

Axis-aligned world bounding box for spatial scene inspection.

```csharp
public sealed record SpatialBounds : IEquatable<SpatialBounds>
```

## Constructors

### SpatialBounds(SpatialVector, SpatialVector)

```csharp
public SpatialBounds(SpatialVector Min, SpatialVector Max)
```

Axis-aligned world bounding box for spatial scene inspection.

## Properties

```csharp
public SpatialVector Min { get; init; }
public SpatialVector Max { get; init; }
```

## Operators

```csharp
public static bool operator !=(SpatialBounds? left, SpatialBounds? right)
public static bool operator ==(SpatialBounds? left, SpatialBounds? right)
```

## Related types

[`SpatialVector`](/reference/smoke-assets/spatialvector/)
