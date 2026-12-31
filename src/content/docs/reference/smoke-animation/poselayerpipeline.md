---
title: "PoseLayerPipeline"
description: "Load-time compiled pose layer schedule that rejects ambiguous joint writers at the same stage and priority, precomputes the final owner per joint, and applies masked or full-body layers with zero allocations."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseLayerPipeline.cs)

Load-time compiled pose layer schedule that rejects ambiguous joint writers at the same stage and priority, precomputes the final owner per joint, and applies masked or full-body layers with zero allocations.

```csharp
public sealed class PoseLayerPipeline
```

## Properties

```csharp
public int JointCount { get; }
public ReadOnlySpan<PoseLayerSlot> OrderedSlots { get; }
```

## Methods

```csharp
public static PoseLayerPipeline Compile(Skeleton skeleton, ReadOnlySpan<PoseLayerSlot> slots)
public string? FinalOwnerForJoint(int jointIndex)
public bool TryFindSlotIndex(string name, out int slotIndex)
public void ApplyLayer(int slotIndex, ReadOnlySpan<JointTransform> layerPose, float weight, Span<JointTransform> targetPose)
```

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`PoseLayerSlot`](/reference/smoke-animation/poselayerslot/), [`Skeleton`](/reference/smoke-animation/skeleton/)
