---
title: "BoneMask"
description: "Per-joint blend weights in [0, 1] for layered animation (e.g., upper-body aiming/melee over locomotion)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/BoneMask.cs)

Per-joint blend weights in \[0, 1\] for layered animation (e.g., upper-body aiming/melee over locomotion).

```csharp
public sealed class BoneMask
```

## Constructors

```csharp
public BoneMask(ReadOnlySpan<float> weights)
```

## Properties

### SkeletonLayout

```csharp
public ulong? SkeletonLayout { get; init; }
```

The [`Skeleton.Layout`](/reference/smoke-animation/skeleton/) that the mask was made for, or null when it was made from plain weights.

Signatures without a description:

```csharp
public int JointCount { get; }
public ReadOnlySpan<float> Weights { get; }
```

## Methods

### FromSubtree(Skeleton, int, float, float)

```csharp
public static BoneMask FromSubtree(Skeleton skeleton, int rootJoint, float subtreeWeight = 1, float outsideWeight = 0)
```

Builds a mask assigning `subtreeWeight` to `rootJoint` and all its descendants.

### FromHandFingers(Skeleton, int, float)

```csharp
public static BoneMask FromHandFingers(Skeleton skeleton, int handJoint, float fingerWeight = 1)
```

Builds a mask assigning `fingerWeight` to all descendant joints strictly below `handJoint` (i.e., finger phalanges, excluding the wrist joint itself).

### Union(BoneMask, BoneMask)

```csharp
public static BoneMask Union(BoneMask a, BoneMask b)
```

Combines two masks of the same skeleton by taking the per-joint maximum weight.

## Related types

[`Skeleton`](/reference/smoke-animation/skeleton/)
