---
title: "IPhysicsReadView"
description: "Additional observations for traversal and contacts with moving supports."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ICollisionQueries.cs)

Additional observations for traversal and contacts with moving supports.

```csharp
public interface IPhysicsReadView : ICollisionQueries, IRaycastSource
```

## Properties

```csharp
Vector3 Gravity { get; }
```

## Methods

```csharp
PhysicsBodyState GetBodyState(PhysicsBodyId body)
```

## Inherited members

- From [`ICollisionQueries`](/reference/smoke-physics/icollisionqueries/): `SweepSphere`
- From [`IRaycastSource`](/reference/smoke-physics/iraycastsource/): `Raycast`

## Related types

[`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/)
