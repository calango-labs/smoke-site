---
title: "ChunkPhysicsHibernationCoordinator"
description: "Unified dynamic-body hibernation tracker that freezes any registered body (vehicles, heavy cargo, props) into kinematic stasis when its world chunk loses physics residency, preventing void falls."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/ChunkPhysicsHibernationCoordinator.cs)

Unified dynamic-body hibernation tracker that freezes any registered body (vehicles, heavy cargo, props) into kinematic stasis when its world chunk loses physics residency, preventing void falls.

```csharp
public sealed class ChunkPhysicsHibernationCoordinator
```

## Constructors

### ChunkPhysicsHibernationCoordinator(int)

```csharp
public ChunkPhysicsHibernationCoordinator(int initialCapacity = 32)
```

Unified dynamic-body hibernation tracker that freezes any registered body (vehicles, heavy cargo, props) into kinematic stasis when its world chunk loses physics residency, preventing void falls.

## Properties

```csharp
public int TrackedCount { get; }
```

## Methods

```csharp
public void Register(PhysicsBodyId body)
public bool Unregister(PhysicsBodyId body)
public void Update<TContext>(PhysicsWorld world, TContext context, Func<TContext, Vector3, bool> isPositionActive)
public bool IsFrozen(PhysicsBodyId body)
public void Clear()
```

## Related types

[`PhysicsBodyId`](/reference/smoke-physics/physicsbodyid/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
