---
title: "ISphereSweepSource"
description: "Optional continuous sphere sweep capability reporting full surface contact details."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ICollisionQueries.cs)

Optional continuous sphere sweep capability reporting full surface contact details.

```csharp
public interface ISphereSweepSource
```

## Methods

### SweepSphere(Vector3, float, Vector3, CollisionLayer, CharacterController?, out PhysicsRayHit)

```csharp
bool SweepSphere(Vector3 center, float radius, Vector3 displacement, CollisionLayer layerMask, CharacterController? ignoredCharacter, out PhysicsRayHit hit)
```

Sweeps a sphere of `radius` from `center` along `displacement`, reporting the closest blocking collider. [`PhysicsRayHit.Distance`](/reference/smoke-physics/physicsrayhit/) is the sphere center's travel distance in metres (0 on initial overlap), [`PhysicsRayHit.Position`](/reference/smoke-physics/physicsrayhit/) is the surface contact point, and [`PhysicsRayHit.Normal`](/reference/smoke-physics/physicsrayhit/) is the outward obstacle normal (or `-unitDirection` on initial overlap).

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
