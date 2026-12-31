---
title: "ArticulatedRigPool"
description: "Opt-in, fixed-capacity pool of anatomy-agnostic ArticulatedBodyRig instances."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/ArticulatedRigPool.cs)

Opt-in, fixed-capacity pool of anatomy-agnostic [`ArticulatedBodyRig`](/reference/smoke-physics/articulatedbodyrig/) instances. Parked slots own zero bodies and zero constraints in [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), so inactive slots do not participate in broad-phase, solver, or spatial queries. Zero heap allocations during steady-state acquire/release.

```csharp
public sealed class ArticulatedRigPool : IDisposable
```

## Constructors

```csharp
public ArticulatedRigPool(PhysicsWorld world, ArticulatedRigDefinition definition, int capacity, uint baseCollisionGroupId = 1000)
```

## Properties

```csharp
public ArticulatedRigDefinition Definition { get; }
public int Capacity { get; }
public int ActiveCount { get; }
```

## Methods

### TryAcquire(int, ReadOnlySpan&lt;PhysicsBodyState>, ulong, bool, bool, out ArticulatedBodyRig?)

```csharp
public bool TryAcquire(int ownerId, ReadOnlySpan<PhysicsBodyState> initialStates, ulong dynamicBodyMask, bool enableActiveDrive, bool allowEvictOldest, out ArticulatedBodyRig? rig)
```

Acquires and activates a rig for `ownerId` directly at `initialStates`. If the pool is full and `allowEvictOldest` is false, returns `false` without mutating any slot.

### TryGetRig(int, out ArticulatedBodyRig?)

```csharp
public bool TryGetRig(int ownerId, out ArticulatedBodyRig? rig)
```

Attempts to retrieve the active rig currently owned by `ownerId`.

### Release(int)

```csharp
public bool Release(int ownerId)
```

Deactivates and returns the rig owned by `ownerId` to the pool.

### ReleaseAll()

```csharp
public void ReleaseAll()
```

Deactivates all active rigs and returns every slot to the parked state.

Signatures without a description:

```csharp
public void Dispose()
```

## Related types

[`ArticulatedBodyRig`](/reference/smoke-physics/articulatedbodyrig/), [`ArticulatedRigDefinition`](/reference/smoke-physics/articulatedrigdefinition/), [`PhysicsBodyState`](/reference/smoke-physics/physicsbodystate/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/)
