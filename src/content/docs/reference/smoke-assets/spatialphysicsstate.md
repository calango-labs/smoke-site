---
title: "SpatialPhysicsState"
description: "Runtime physics properties for an entity in the spatial scene dump."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Assets`](/reference/smoke-assets/), assembly `Smoke.Assets`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Assets/SceneDocument.cs)

Runtime physics properties for an entity in the spatial scene dump.

```csharp
public sealed record SpatialPhysicsState : IEquatable<SpatialPhysicsState>
```

## Constructors

### SpatialPhysicsState(string, SpatialVector, bool)

```csharp
public SpatialPhysicsState(string BodyType, SpatialVector Velocity, bool IsAwake)
```

Runtime physics properties for an entity in the spatial scene dump.

## Properties

```csharp
public string BodyType { get; init; }
public SpatialVector Velocity { get; init; }
public bool IsAwake { get; init; }
```

## Operators

```csharp
public static bool operator !=(SpatialPhysicsState? left, SpatialPhysicsState? right)
public static bool operator ==(SpatialPhysicsState? left, SpatialPhysicsState? right)
```

## Related types

[`SpatialVector`](/reference/smoke-assets/spatialvector/)
