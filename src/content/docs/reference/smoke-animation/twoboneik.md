---
title: "TwoBoneIK"
description: "Allocation-free analytical two-bone inverse kinematics solver (e.g., upper arm → forearm → hand for weapon support-grip placement, or thigh → shin → foot for foot placement)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/TwoBoneIK.cs)

Allocation-free analytical two-bone inverse kinematics solver (e.g., upper arm → forearm → hand for weapon support-grip placement, or thigh → shin → foot for foot placement).

```csharp
public static class TwoBoneIK
```

Uses `System.Numerics` row-vector matrix order (`childModel = local * parentModel`) and Hamilton quaternion composition (`world = parentWorld * local`), matching [`SkeletonPose`](/reference/smoke-animation/skeletonpose/) and [`HumanoidRetargeter`](/reference/smoke-animation/humanoidretargeter/).

## Methods

### SolveJointPosition(Vector3, Vector3, Vector3, float, float, float)

```csharp
public static Vector3 SolveJointPosition(Vector3 root, Vector3 direction, Vector3 bend, float upperLength, float lowerLength, float reach)
```

Finds the middle joint from a solved reach and orthonormal bend axes.

### Solve(Skeleton, Span&lt;JointTransform>, Span&lt;Matrix4x4>, int, int, int, Vector3, Vector3, float, Quaternion?)

```csharp
public static void Solve(Skeleton skeleton, Span<JointTransform> localPose, Span<Matrix4x4> modelTransforms, int rootJoint, int midJoint, int endJoint, Vector3 targetPosition, Vector3 polePosition, float weight = 1, Quaternion? targetEndRotation = null)
```

Solves two-bone IK for the joint chain `rootJoint` → `midJoint` → `endJoint` so that `endJoint` reaches `targetPosition` in model space while bending toward `polePosition`.

- `skeleton`: Skeleton owning the pose.
- `localPose`: Local joint transforms; `rootJoint`, `midJoint` (and `endJoint` when `targetEndRotation` is set) are updated in place.
- `modelTransforms`: Scratch/output model-space joint matrices, updated to reflect the solved pose.
- `rootJoint`: Top joint of the limb (e.g. shoulder / upper arm).
- `midJoint`: Middle hinge joint (e.g. elbow / forearm). Must be a child of `rootJoint`.
- `endJoint`: End effector joint (e.g. wrist / hand). Must be a child of `midJoint`.
- `targetPosition`: Desired model-space position of `endJoint`.
- `polePosition`: Model-space pole/hint position indicating the preferred bend direction of `midJoint`.
- `weight`: Blend weight in `[0, 1]`; 0 leaves the pose unchanged and 1 applies the full IK solution.
- `targetEndRotation`: Optional desired model-space rotation for `endJoint` (e.g. weapon support-grip orientation).

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
