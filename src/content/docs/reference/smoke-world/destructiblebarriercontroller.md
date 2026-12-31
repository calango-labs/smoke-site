---
title: "DestructibleBarrierController"
description: "Fixed-capacity, zero-allocation coordinator for modular breakable barriers backed by static Bepu colliders and pre-allocated dynamic debris fragments via PooledDebrisController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.World`](/reference/smoke-world/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/World/DestructibleBarrierController.cs)

Fixed-capacity, zero-allocation coordinator for modular breakable barriers backed by static Bepu colliders and pre-allocated dynamic debris fragments via [`PooledDebrisController`](/reference/smoke-physics/pooleddebriscontroller/).

```csharp
public sealed class DestructibleBarrierController : IDisposable
```

## Constructors

```csharp
public DestructibleBarrierController(PhysicsWorld physics, int maxBarriers, Vector3 fragmentSize, float fragmentMass = 4)
```

## Properties

```csharp
public int Capacity { get; }
public int RegisteredCount { get; }
```

## Methods

### RegisterBarrier(Vector3, Vector3, Quaternion, float, float, CollisionFilter?)

```csharp
public int RegisterBarrier(Vector3 size, Vector3 position, Quaternion orientation, float fragmentLifetime, float maxHealth, CollisionFilter? filter = null)
```

Registers a static breakable barrier collider and returns its slot index.

### ApplyDamage(int, float, Vector3, Vector3, out bool)

```csharp
public bool ApplyDamage(int barrierIndex, float damage, Vector3 impactPoint, Vector3 impactImpulse, out bool shattered)
```

Applies damage to `barrierIndex`, shattering its static collider and launching pooled fragments when health reaches zero. Allocates zero heap memory.

Signatures without a description:

```csharp
public bool IsShattered(int barrierIndex)
public PhysicsBodyState? GetFragmentPose(int fragmentSlot)
public float GetFragmentFadeScale(int fragmentSlot, float fadeDurationSeconds = 1.5)
public void Step(float deltaSeconds)
public void Dispose()
```

## Related types

[`CollisionFilter`](/reference/smoke-physics/collisionfilter/), [`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
