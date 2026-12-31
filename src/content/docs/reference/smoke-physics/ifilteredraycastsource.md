---
title: "IFilteredRaycastSource"
description: "Optional raycast capability that excludes multiple character proxies during closest-hit selection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/ICollisionQueries.cs)

Optional raycast capability that excludes multiple character proxies during closest-hit selection.

```csharp
public interface IFilteredRaycastSource : IRaycastSource
```

## Methods

```csharp
bool Raycast(Vector3 origin, Vector3 direction, float maxDistance, CollisionLayer layerMask, CharacterController? ignoredCharacter, ReadOnlySpan<CharacterController?> ignoredCharacters, out PhysicsRayHit hit)
```

## Inherited members

- From [`IRaycastSource`](/reference/smoke-physics/iraycastsource/): `Raycast`

## Related types

[`CharacterController`](/reference/smoke-physics/charactercontroller/), [`CollisionLayer`](/reference/smoke-physics/collisionlayer/), [`PhysicsRayHit`](/reference/smoke-physics/physicsrayhit/)
