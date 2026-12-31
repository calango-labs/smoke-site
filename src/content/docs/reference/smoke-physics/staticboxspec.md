---
title: "StaticBoxSpec"
description: "Specification for batch-adding a stationary box collider to PhysicsWorld."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PhysicsWorld.cs)

Specification for batch-adding a stationary box collider to [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

```csharp
public readonly struct StaticBoxSpec : IEquatable<StaticBoxSpec>
```

## Constructors

### StaticBoxSpec(Vector3, Vector3, Quaternion, CollisionFilter?)

```csharp
public StaticBoxSpec(Vector3 Size, Vector3 Position, Quaternion Orientation, CollisionFilter? Filter = null)
```

Specification for batch-adding a stationary box collider to [`PhysicsWorld`](/reference/smoke-physics/physicsworld/).

## Properties

```csharp
public Vector3 Size { get; init; }
public Vector3 Position { get; init; }
public Quaternion Orientation { get; init; }
public CollisionFilter? Filter { get; init; }
```

## Operators

```csharp
public static bool operator !=(StaticBoxSpec left, StaticBoxSpec right)
public static bool operator ==(StaticBoxSpec left, StaticBoxSpec right)
```

## Related types

[`CollisionFilter`](/reference/smoke-physics/collisionfilter/)
