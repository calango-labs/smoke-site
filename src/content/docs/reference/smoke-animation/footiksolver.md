---
title: "FootIkSolver"
description: "Allocation-free bipedal Foot IK solver built on TwoBoneIK that adjusts pelvis height and plants both feet on uneven slopes, steps, and stairs."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/FootIkSolver.cs)

Allocation-free bipedal Foot IK solver built on [`TwoBoneIK`](/reference/smoke-animation/twoboneik/) that adjusts pelvis height and plants both feet on uneven slopes, steps, and stairs.

```csharp
public static class FootIkSolver
```

## Methods

### LiftToe(Skeleton, Span&lt;JointTransform>, ReadOnlySpan&lt;Matrix4x4>, int, int, Vector3, float, float, int, float, float)

```csharp
public static bool LiftToe(Skeleton skeleton, Span<JointTransform> localPose, ReadOnlySpan<Matrix4x4> model, int foot, int toe, Vector3 up, float clearanceMeters, float maxPitchRadians, int tip = -1, float tipClearanceMeters = 0, float maxToePitchRadians = 0)
```

Lifts a penetrating forefoot about the solved ankle. If an optional tip still penetrates at the ankle limit, the toe base can flex independently up to its own limit. Supply world up expressed in model space and signed clearance in meters from a terrain probe. The foot and descendant model transforms are stale after a correction.

### SolveBiped(Skeleton, Span&lt;JointTransform>, Span&lt;Matrix4x4>, int, in FootIkChain, in FootIkGroundTarget, in FootIkChain, in FootIkGroundTarget, float)

```csharp
public static float SolveBiped(Skeleton skeleton, Span<JointTransform> localPose, Span<Matrix4x4> modelTransforms, int hipsJoint, in FootIkChain leftLeg, in FootIkGroundTarget leftTarget, in FootIkChain rightLeg, in FootIkGroundTarget rightTarget, float maxPelvisDropMeters = 0.35)
```

Applies pelvis vertical adjustment and two-bone leg IK in place on `localPose`. Returns the applied pelvis vertical offset in model units (negative when lowering the hips).

## Related types

[`FootIkChain`](/reference/smoke-animation/footikchain/), [`FootIkGroundTarget`](/reference/smoke-animation/footikgroundtarget/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
