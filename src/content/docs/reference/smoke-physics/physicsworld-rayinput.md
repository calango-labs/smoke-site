---
title: "PhysicsWorld.RayInput"
description: "Input specification for one ray inside PhysicsWorld.RaycastBatch."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/CharacterRecoverySpace.cs)

Input specification for one ray inside [`PhysicsWorld.RaycastBatch`](/reference/smoke-physics/physicsworld/).

```csharp
public readonly struct PhysicsWorld.RayInput : IEquatable<PhysicsWorld.RayInput>
```

## Constructors

### RayInput(Vector3, Vector3, float, CollisionLayer)

```csharp
public RayInput(Vector3 Origin, Vector3 Direction, float MaxDistance, CollisionLayer LayerMask)
```

Input specification for one ray inside [`PhysicsWorld.RaycastBatch`](/reference/smoke-physics/physicsworld/).

## Properties

```csharp
public Vector3 Origin { get; init; }
public Vector3 Direction { get; init; }
public float MaxDistance { get; init; }
public CollisionLayer LayerMask { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicsWorld.RayInput left, PhysicsWorld.RayInput right)
public static bool operator ==(PhysicsWorld.RayInput left, PhysicsWorld.RayInput right)
```

## Related types

[`CollisionLayer`](/reference/smoke-physics/collisionlayer/)
