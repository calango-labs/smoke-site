---
title: "HumanoidLocomotionEvaluator"
description: "Allocation-free pre-IK humanoid locomotion evaluator shared between the game runtime and AnimationLab."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidLocomotionEvaluator.cs)

Allocation-free pre-IK humanoid locomotion evaluator shared between the game runtime and AnimationLab. Combines periodic angle x speed blending, descent blending, and pre-IK inertialization on discrete switches.

```csharp
public sealed class HumanoidLocomotionEvaluator
```

## Constructors

```csharp
public HumanoidLocomotionEvaluator(int jointCount, float inertializationSeconds = 0.26, bool useInertialization = true)
```

## Properties

```csharp
public ReadOnlySpan<LocomotionGridCorner> ActiveCorners { get; }
public int JointCount { get; }
public bool IsInertializing { get; }
```

## Methods

### ComputeActiveWeightedStride(IReadOnlyDictionary&lt;AnimationClip, float>?)

```csharp
public float ComputeActiveWeightedStride(IReadOnlyDictionary<AnimationClip, float>? fallbackStrides = null)
```

Computes the weighted stride length in meters across the currently active periodic grid corners, or -1 if inactive.

### EvaluateFreeLocomotion(Skeleton, in HumanoidLocomotionSample, AnimationClip?, AnimationClip?, AnimationClip?, float, float, float, float, float, Span&lt;JointTransform>, object?)

```csharp
public void EvaluateFreeLocomotion(Skeleton skeleton, in HumanoidLocomotionSample sample, AnimationClip? walkClip, AnimationClip? runClip, AnimationClip? sprintClip, float walkSpeed, float runSpeed, float sprintSpeed, float groundSpeed, float deltaSeconds, Span<JointTransform> pose, object? sourceKey = null)
```

Evaluates speed-blended free forward locomotion (`walkClip`, `runClip`, `sprintClip`) synchronized by `sample` gait phase with pre-IK inertialization.

Signatures without a description:

```csharp
public void Reset()
public void Evaluate(Skeleton skeleton, in HumanoidLocomotionSample sample, int hipsJoint, AnimationClip? turnBridge, float bridgeDegrees, float deltaSeconds, PeriodicLocomotionGrid? periodicGrid, bool usePeriodicGrid, float moveAngleDegrees, float groundSpeed, Span<JointTransform> pose)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HumanoidLocomotionSample`](/reference/smoke-animation/humanoidlocomotionsample/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`LocomotionGridCorner`](/reference/smoke-animation/locomotiongridcorner/), [`PeriodicLocomotionGrid`](/reference/smoke-animation/periodiclocomotiongrid/), [`Skeleton`](/reference/smoke-animation/skeleton/)
