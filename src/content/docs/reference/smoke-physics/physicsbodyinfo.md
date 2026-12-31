---
title: "PhysicsBodyInfo"
description: "Read-only inspection snapshot of a single dynamic physics body without mutating simulation state."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsWorld.ColliderGeometry.cs)

Read-only inspection snapshot of a single dynamic physics body without mutating simulation state.

```csharp
public readonly struct PhysicsBodyInfo : IEquatable<PhysicsBodyInfo>
```

## Constructors

### PhysicsBodyInfo(string, Vector3, Quaternion, Vector3, Vector3, CollisionLayer, CollisionLayer, bool, bool)

```csharp
public PhysicsBodyInfo(string ShapeKind, Vector3 Position, Quaternion Orientation, Vector3 BoundsMin, Vector3 BoundsMax, CollisionLayer Layer, CollisionLayer Mask, bool IsTrigger, bool IsAwake)
```

Read-only inspection snapshot of a single dynamic physics body without mutating simulation state.

## Properties

```csharp
public string ShapeKind { get; init; }
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
public Vector3 BoundsMin { get; init; }
public Vector3 BoundsMax { get; init; }
public CollisionLayer Layer { get; init; }
public CollisionLayer Mask { get; init; }
public bool IsTrigger { get; init; }
public bool IsAwake { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicsBodyInfo left, PhysicsBodyInfo right)
public static bool operator ==(PhysicsBodyInfo left, PhysicsBodyInfo right)
```

## Related types

[`CollisionLayer`](/reference/smoke-physics/collisionlayer/)
