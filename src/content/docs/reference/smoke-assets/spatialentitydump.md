---
title: "SpatialEntityDump"
description: "One entity record in the spatial scene dump."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

One entity record in the spatial scene dump.

```csharp
public sealed record SpatialEntityDump : IEquatable<SpatialEntityDump>
```

## Constructors

### SpatialEntityDump(string, int?, SpatialVector, SpatialVector, SpatialVector, SpatialBounds?, SpatialPhysicsState?)

```csharp
public SpatialEntityDump(string Name, int? Parent, SpatialVector Position, SpatialVector RotationDegrees, SpatialVector Scale, SpatialBounds? BoundingBox = null, SpatialPhysicsState? Physics = null)
```

One entity record in the spatial scene dump.

## Properties

```csharp
public string Name { get; init; }
public int? Parent { get; init; }
public SpatialVector Position { get; init; }
public SpatialVector RotationDegrees { get; init; }
public SpatialVector Scale { get; init; }
public SpatialBounds? BoundingBox { get; init; }
public SpatialPhysicsState? Physics { get; init; }
```

## Operators

```csharp
public static bool operator !=(SpatialEntityDump? left, SpatialEntityDump? right)
public static bool operator ==(SpatialEntityDump? left, SpatialEntityDump? right)
```

## Related types

[`SpatialBounds`](/reference/smoke-assets/spatialbounds/), [`SpatialPhysicsState`](/reference/smoke-assets/spatialphysicsstate/), [`SpatialVector`](/reference/smoke-assets/spatialvector/)
