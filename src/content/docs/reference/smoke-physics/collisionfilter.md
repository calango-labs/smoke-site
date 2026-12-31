---
title: "CollisionFilter"
description: "Layer membership, collision mask, and optional self-collision exclusion group for a physics collider."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/CollisionFilter.cs)

Layer membership, collision mask, and optional self-collision exclusion group for a physics collider.

```csharp
public readonly struct CollisionFilter : IEquatable<CollisionFilter>
```

## Constructors

### CollisionFilter(CollisionLayer, CollisionLayer, uint)

```csharp
public CollisionFilter(CollisionLayer Layer, CollisionLayer Mask, uint NonCollidingGroup = 0)
```

Layer membership, collision mask, and optional self-collision exclusion group for a physics collider.

## Properties

```csharp
public CollisionLayer Layer { get; init; }
public CollisionLayer Mask { get; init; }
public uint NonCollidingGroup { get; init; }
public VehicleContactResistance VehicleResistance { get; init; }
public PhysicsSurfaceMaterial SurfaceMaterial { get; init; }
public static CollisionFilter DefaultStatic { get; }
public static CollisionFilter DefaultDynamic { get; }
public static CollisionFilter DefaultCharacter { get; }
public static CollisionFilter DefaultTrigger { get; }
```

## Methods

### ForRagdoll(uint)

```csharp
public static CollisionFilter ForRagdoll(uint nonCollidingGroup)
```

Creates a filter for articulated ragdoll bones that skips self-collision within `nonCollidingGroup`.

Signatures without a description:

```csharp
public static float ResolveFriction(PhysicsSurfaceMaterial a, PhysicsSurfaceMaterial b)
public bool CollidesWith(in CollisionFilter other)
```

## Operators

```csharp
public static bool operator !=(CollisionFilter left, CollisionFilter right)
public static bool operator ==(CollisionFilter left, CollisionFilter right)
```

## Related types

[`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsSurfaceMaterial`](/reference/smoke-physics/physicssurfacematerial/), [`VehicleContactResistance`](/reference/smoke-physics/vehiclecontactresistance/)
