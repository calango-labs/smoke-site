---
title: "PhysicsRayHit"
description: "Public struct in Smoke.Physics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/PhysicsRayHit.cs)

```csharp
public readonly struct PhysicsRayHit : IEquatable<PhysicsRayHit>
```

## Constructors

```csharp
public PhysicsRayHit(float Distance, Vector3 Position, Vector3 Normal, PhysicsBodyId? Body)
```

## Properties

### Layer

```csharp
public CollisionLayer Layer { get; init; }
```

Collision layer of the hit collider.

### SurfaceTag

```csharp
public uint SurfaceTag { get; init; }
```

The hit static collider's value from [`PhysicsWorld.SetStaticSurfaceTag`](/reference/smoke-physics/physicsworld/), a mesh's `surfaceTag` or a trigger's `userTag`. Zero for untagged colliders and bodies.

### IsCharacter

```csharp
public bool IsCharacter { get; init; }
```

True when the hit collider belongs to a kinematic [`CharacterController`](/reference/smoke-physics/charactercontroller/) proxy.

### Character

```csharp
public CharacterController? Character { get; init; }
```

The controller that owns the hit proxy, when the ray includes characters.

Signatures without a description:

```csharp
public float Distance { get; init; }
public Vector3 Position { get; init; }
public Vector3 Normal { get; init; }
public PhysicsBodyId? Body { get; init; }
```

## Operators

```csharp
public static bool operator !=(PhysicsRayHit left, PhysicsRayHit right)
public static bool operator ==(PhysicsRayHit left, PhysicsRayHit right)
```

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/)
