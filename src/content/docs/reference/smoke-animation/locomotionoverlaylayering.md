---
title: "LocomotionOverlayLayering"
description: "Layers a one-handed carry pose (a melee weapon, a tool) over walk and run cycles, per joint, the way overlay systems such as Unreal's Advanced Locomotion System do: the overlay's torso offset is added to locomotion, the free arm keeps the locomotion swing, and the carrying arm holds the overlay pose"
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/LocomotionOverlayLayering.cs)

Layers a one-handed carry pose (a melee weapon, a tool) over walk and run cycles, per joint, the way overlay systems such as Unreal's Advanced Locomotion System do: the overlay's torso offset is added to locomotion, the free arm keeps the locomotion swing, and the carrying arm holds the overlay pose while taking part of the locomotion arm's secondary motion. Secondary motion is the locomotion rotation relative to its running average, so only the stride's swing is added, whatever gait or clip plays. Overriding the upper body with a static pose instead leaves it frozen on top of moving legs.

```csharp
public sealed class LocomotionOverlayLayering
```

Rotations are layered in each joint's local space; translations come from locomotion. Allocation-free.

## Constructors

### LocomotionOverlayLayering(Skeleton, ReadOnlySpan&lt;OverlayJointRole>, float, float)

```csharp
public LocomotionOverlayLayering(Skeleton skeleton, ReadOnlySpan<OverlayJointRole> roles, float secondaryWeight = 0.5, float averageSeconds = 0.6)
```

- `skeleton`: The skeleton both poses use.
- `roles`: One role per joint.
- `secondaryWeight`: Share of the locomotion swing a [`OverlayJointRole.Secondary`](/reference/smoke-animation/overlayjointrole/) joint takes, in \[0, 1\].
- `averageSeconds`: Time constant of the running average the swing is measured against.

## Properties

```csharp
public float SecondaryWeight { get; }
public float AverageSeconds { get; }
public ReadOnlySpan<OverlayJointRole> Roles { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Forgets the running average, for example after a teleport or a change of character.

### Apply(ReadOnlySpan&lt;JointTransform>, Span&lt;JointTransform>, float)

```csharp
public void Apply(ReadOnlySpan<JointTransform> locomotion, Span<JointTransform> overlay, float deltaSeconds)
```

Combines `overlay` (the carry pose, sampled over the rest pose) with `locomotion` in place and advances the running average by `deltaSeconds`.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`OverlayJointRole`](/reference/smoke-animation/overlayjointrole/), [`Skeleton`](/reference/smoke-animation/skeleton/)
