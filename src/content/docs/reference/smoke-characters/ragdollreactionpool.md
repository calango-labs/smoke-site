---
title: "RagdollReactionPool"
description: "Fixed-capacity pool of RagdollRig instances for scalable active-ragdoll combat and trauma reactions without per-frame heap allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](/source/src/Smoke.GameFramework/Characters/RagdollReactionPool.cs)

Fixed-capacity pool of [`RagdollRig`](/reference/smoke-physics/ragdollrig/) instances for scalable active-ragdoll combat and trauma reactions without per-frame heap allocations.

```csharp
public sealed class RagdollReactionPool : IDisposable
```

## Constructors

```csharp
public RagdollReactionPool(PhysicsWorld world, int capacity = 6)
```

## Fields

```csharp
public const int DefaultCapacity = 6
public const int MinCapacity = 1
public const int MaxCapacity = 16
```

## Properties

```csharp
public int Capacity { get; }
public int ActiveCount { get; }
```

## Methods

### TryGetSlot(int, out ActiveRagdollSlotView)

```csharp
public bool TryGetSlot(int entityId, out ActiveRagdollSlotView view)
```

Attempts to retrieve the current slot view for `entityId`.

### ReleaseEntity(int)

```csharp
public bool ReleaseEntity(int entityId)
```

Releases any slot currently owned by `entityId` back to the pool.

### StepAll(float, ReadOnlySpan&lt;Quaternion>)

```csharp
public void StepAll(float deltaSeconds, ReadOnlySpan<Quaternion> defaultTargetPose)
```

Advances all active pooled ragdolls, reflexes, recovery blends, and state transitions.

Signatures without a description:

```csharp
public void Dispose()
public ActiveRagdollSlotView TriggerHitReaction(int entityId, Vector3 rootPosition, Quaternion rootOrientation, RagdollBone bone, Vector3 impulse, Vector3 worldHitPoint, bool isFatal, in RagdollMotorProfile profile, ReadOnlySpan<RagdollBonePose> initialPose = default, uint absentBones = 0, RagdollShape? shape = null)
public void SetAnimationTarget(int entityId, ReadOnlySpan<Quaternion> target)
```

## Related types

[`ActiveRagdollSlotView`](/reference/smoke-characters/activeragdollslotview/), [`PhysicsWorld`](/reference/smoke-physics/physicsworld/), [`RagdollBone`](/reference/smoke-physics/ragdollbone/), [`RagdollBonePose`](/reference/smoke-physics/ragdollbonepose/), [`RagdollMotorProfile`](/reference/smoke-physics/ragdollmotorprofile/), [`RagdollShape`](/reference/smoke-physics/ragdollshape/)
