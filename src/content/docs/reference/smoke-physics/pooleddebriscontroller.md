---
title: "PooledDebrisController"
description: "Pre-creates rigid bodies and wakes them only while a visual fragment owns a slot."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/PooledDebrisController.cs)

Pre-creates rigid bodies and wakes them only while a visual fragment owns a slot.

```csharp
public sealed class PooledDebrisController : IDisposable
```

## Constructors

```csharp
public PooledDebrisController(PhysicsWorld world, ReadOnlySpan<Vector3> sizes, float mass)
```

## Methods

### GetFadeScale(int, float)

```csharp
public float GetFadeScale(int slot, float fadeDurationSeconds = 1.5)
```

Returns a smooth scale factor ramping from 1 to 0 over the final `fadeDurationSeconds`.

Signatures without a description:

```csharp
public bool TryLaunch(int slot, Vector3 position, Quaternion orientation, Vector3 velocity, Vector3 angularVelocity, float lifetimeSeconds)
public PhysicsBodyState? GetPose(int slot)
public void Step(float dt)
public void Reset()
public void Retire(int slot)
public void Dispose()
```

## Related types

[`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
