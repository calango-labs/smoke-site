---
title: "IRaycastSource"
description: "Closest-hit queries in world metres."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ICollisionQueries.cs)

Closest-hit queries in world metres. Directions may be non-unit but must be nonzero.

```csharp
public interface IRaycastSource
```

## Methods

```csharp
bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, CharacterController? ignoredCharacter, out PhysicsRayHit hit)
bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, out PhysicsRayHit hit)
bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, out PhysicsRayHit hit)
```

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
