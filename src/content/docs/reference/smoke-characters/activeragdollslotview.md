---
title: "ActiveRagdollSlotView"
description: "Read-only snapshot describing the active ragdoll slot currently assigned to an entity."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/RagdollReactionPool.cs)

Read-only snapshot describing the active ragdoll slot currently assigned to an entity.

```csharp
public readonly struct ActiveRagdollSlotView : IEquatable<ActiveRagdollSlotView>
```

## Constructors

### ActiveRagdollSlotView(int, ActiveRagdollState, RagdollRig, float, bool, bool, RagdollLyingOrientation)

```csharp
public ActiveRagdollSlotView(int EntityId, ActiveRagdollState State, RagdollRig Rig, float BlendWeight, bool IsBracingForImpact, bool IsSettled, RagdollLyingOrientation LyingOrientation)
```

Read-only snapshot describing the active ragdoll slot currently assigned to an entity.

## Properties

```csharp
public int EntityId { get; init; }
public ActiveRagdollState State { get; init; }
public RagdollRig Rig { get; init; }
public float BlendWeight { get; init; }
public bool IsBracingForImpact { get; init; }
public bool IsSettled { get; init; }
public RagdollLyingOrientation LyingOrientation { get; init; }
```

## Operators

```csharp
public static bool operator !=(ActiveRagdollSlotView left, ActiveRagdollSlotView right)
public static bool operator ==(ActiveRagdollSlotView left, ActiveRagdollSlotView right)
```

## Related types

[`ActiveRagdollState`](/reference/smoke-characters/activeragdollstate/), [`RagdollLyingOrientation`](/reference/smoke-physics/ragdolllyingorientation/), [`RagdollRig`](/reference/smoke-physics/ragdollrig/)
