---
title: "ICollisionQueries"
description: "Read-only collision probes."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ICollisionQueries.cs)

Read-only collision probes. No simulation step, body mutation or world ownership.

```csharp
public interface ICollisionQueries : IRaycastSource
```

## Methods

### SweepSphere(Vector3, float, Vector3, CollisionLayer, PhysicsBodyId?, out float)

```csharp
bool SweepSphere(Vector3 center, float radius, Vector3 displacement, CollisionLayer layerMask, PhysicsBodyId? ignoredBody, out float fraction)
```

Fraction of displacement before impact. Zero for initial overlap and one for a clear path.

Signatures without a description:

```csharp
bool SweepSphere(Vector3 center, float radius, Vector3 displacement, CollisionLayer layerMask, out float fraction)
```

## Inherited members

- From [`IRaycastSource`](/reference/smoke-physics/iraycastsource/): `Raycast`

## Related types

[`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/)
