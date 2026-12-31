---
title: "SpineFacingCompensation"
description: "Keeps the chest facing the character's heading while the hips follow a locomotion clip that turns the body toward the movement, the spine half of Unreal's Orientation Warping."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/SpineFacingCompensation.cs)

Keeps the chest facing the character's heading while the hips follow a locomotion clip that turns the body toward the movement, the spine half of Unreal's Orientation Warping. Directional "strafe" clips that turn the pelvis toward the step (90° for a side step in common packs) also turn the chest, and a weapon held at the chest then points away from the aim. The compensation measures the chest's yaw away from its rest facing and twists the spine bones back, tapered so the bones nearest the chest take most of the turn.

```csharp
public sealed class SpineFacingCompensation
```

Rotations are applied about the model's vertical axis. Allocation-free after construction.

## Constructors

### SpineFacingCompensation(Skeleton, ReadOnlySpan&lt;int>, int, ReadOnlySpan&lt;float>)

```csharp
public SpineFacingCompensation(Skeleton skeleton, ReadOnlySpan<int> spineJoints, int chestJoint, ReadOnlySpan<float> shares = default)
```

- `skeleton`: The skeleton the poses use.
- `spineJoints`: Spine joints from the pelvis upward; the last should be the chest or below it.
- `chestJoint`: The joint whose facing is kept, normally the last spine joint.
- `shares`: Share of the counter-rotation per spine joint, summing to 1; null spreads it evenly.

## Methods

### MeasureChestYaw(ReadOnlySpan&lt;Matrix4x4>)

```csharp
public float MeasureChestYaw(ReadOnlySpan<Matrix4x4> model)
```

Yaw of the chest away from its rest facing in `model`, in radians (positive turns left about +Y).

### Apply(Span&lt;JointTransform>, Span&lt;Matrix4x4>, float)

```csharp
public float Apply(Span<JointTransform> pose, Span<Matrix4x4> model, float weight)
```

Twists the spine of `pose` so the chest turns back toward its rest facing by `weight` of its current yaw. Returns the yaw removed, in radians.

- `model`: Scratch for model transforms, one per joint.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
