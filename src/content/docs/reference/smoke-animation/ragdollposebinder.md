---
title: "RagdollPoseBinder"
description: "Allocation-free mapper that converts physics ragdoll world bone rotations back into a Skeleton's local joint space and blends them into a pose."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/RagdollPoseBinder.cs)

Allocation-free mapper that converts physics ragdoll world bone rotations back into a [`Skeleton`](/reference/smoke-animation/skeleton/)'s local joint space and blends them into a pose.

```csharp
public sealed class RagdollPoseBinder
```

## Constructors

### RagdollPoseBinder(Skeleton, ReadOnlySpan&lt;int>)

```csharp
public RagdollPoseBinder(Skeleton skeleton, ReadOnlySpan<int> jointIndices)
```

Creates a binder from explicit skeleton joint indices (use -1 for unmapped ragdoll bones).

## Properties

```csharp
public int RagdollBoneCount { get; }
public ReadOnlySpan<int> MappedJointIndices { get; }
```

## Methods

### GetJointForBodySlot(int)

```csharp
public int GetJointForBodySlot(int bodySlot)
```

Gets the skeleton joint index mapped to `bodySlot`, or -1 if unmapped.

### TryGetBodySlotForJoint(int, out int)

```csharp
public bool TryGetBodySlotForJoint(int jointIndex, out int bodySlot)
```

Attempts to look up the exact body slot directly mapped to `jointIndex`. Zero allocations.

### TryResolveNearestBodySlot(Skeleton, int, out int, out int)

```csharp
public bool TryResolveNearestBodySlot(Skeleton skeleton, int jointIndex, out int bodySlot, out int ancestorHopDistance)
```

Resolves `jointIndex` to its directly mapped body slot or, if unmapped, walks up [`Skeleton.Parents`](/reference/smoke-animation/skeleton/) to find the nearest mapped physical ancestor. Never picks an unrelated body.

### CalibrateBodyFrames(Skeleton, ReadOnlySpan&lt;Matrix4x4>, Span&lt;Matrix4x4>)

```csharp
public void CalibrateBodyFrames(Skeleton skeleton, ReadOnlySpan<Matrix4x4> restBodyFrames, Span<Matrix4x4> bodyToJoint)
```

Calibrates body frames in each mapped joint's bind space.

### CalibrateBodyFrames(Skeleton, ReadOnlySpan&lt;Matrix4x4>, Span&lt;Matrix4x4>, Span&lt;Matrix4x4>)

```csharp
public void CalibrateBodyFrames(Skeleton skeleton, ReadOnlySpan<Matrix4x4> restBodyFrames, Span<Matrix4x4> restModelScratch, Span<Matrix4x4> bodyToJoint)
```

Calibrates body frames in each mapped joint's bind space using caller-owned scratch memory (zero allocations).

### CalibrateBodyFramesFromLocalOffsets(ReadOnlySpan&lt;Vector3>, ReadOnlySpan&lt;Quaternion>, Span&lt;Matrix4x4>)

```csharp
public void CalibrateBodyFramesFromLocalOffsets(ReadOnlySpan<Vector3> localCenterOffsets, ReadOnlySpan<Quaternion> localReferenceRotations, Span<Matrix4x4> bodyToJoint)
```

Builds `bodyToJoint` frames directly from local center-of-mass offsets and reference rotations.

### ReadWorldBodyPoses(ReadOnlySpan&lt;Matrix4x4>, Matrix4x4, ReadOnlySpan&lt;Matrix4x4>, Span&lt;RagdollWorldPose>)

```csharp
public void ReadWorldBodyPoses(ReadOnlySpan<Matrix4x4> model, Matrix4x4 actorToWorld, ReadOnlySpan<Matrix4x4> bodyToJoint, Span<RagdollWorldPose> destination)
```

Projects evaluated joint transforms into calibrated world-space body frames.

### BlendWorldBodyPoses(Skeleton, ReadOnlySpan&lt;JointTransform>, Span&lt;Matrix4x4>, Matrix4x4, ReadOnlySpan&lt;Matrix4x4>, ReadOnlySpan&lt;RagdollWorldPose>, float)

```csharp
public void BlendWorldBodyPoses(Skeleton skeleton, ReadOnlySpan<JointTransform> localPose, Span<Matrix4x4> model, Matrix4x4 actorToWorld, ReadOnlySpan<Matrix4x4> bodyToJoint, ReadOnlySpan<RagdollWorldPose> bodies, float weight)
```

Blends complete calibrated body poses into already evaluated model transforms. Unmapped joints inherit their adjusted parent while each mapped joint reaches its independent body target.

### BlendWorldBodyPoses(Skeleton, ReadOnlySpan&lt;JointTransform>, Span&lt;Matrix4x4>, Matrix4x4, ReadOnlySpan&lt;Matrix4x4>, ReadOnlySpan&lt;RagdollWorldPose>, float, ReadOnlySpan&lt;float>, bool)

```csharp
public void BlendWorldBodyPoses(Skeleton skeleton, ReadOnlySpan<JointTransform> localPose, Span<Matrix4x4> model, Matrix4x4 actorToWorld, ReadOnlySpan<Matrix4x4> bodyToJoint, ReadOnlySpan<RagdollWorldPose> bodies, float globalWeight, ReadOnlySpan<float> perBodyWeights, bool affectRootJoints = true)
```

Blends complete calibrated body poses into already evaluated model transforms with optional per-body weights and explicit root-joint control. Unmapped joints and zero-weight joints inherit their adjusted parent cleanly without drift. Zero heap allocations.

### ExtractLocalPoseFromModelTransforms(Skeleton, ReadOnlySpan&lt;Matrix4x4>, Span&lt;JointTransform>)

```csharp
public static void ExtractLocalPoseFromModelTransforms(Skeleton skeleton, ReadOnlySpan<Matrix4x4> model, Span<JointTransform> destinationLocalPose)
```

Extracts local [`JointTransform`](/reference/smoke-animation/jointtransform/)s from evaluated model-space joint transforms so a reconstructed physical pose can be fed into local-space pose blenders, inertializers, or dead blenders. Zero allocations.

### CreateByJointNames(Skeleton, ReadOnlySpan&lt;string>)

```csharp
public static RagdollPoseBinder CreateByJointNames(Skeleton skeleton, ReadOnlySpan<string> boneJointNames)
```

Creates a binder by matching each ragdoll bone's joint name against `skeleton`.

### BlendWorldRotationsIntoLocalPose(Skeleton, ReadOnlySpan&lt;Quaternion>, Quaternion, Span&lt;JointTransform>, Span&lt;Matrix4x4>, float, ReadOnlySpan&lt;float>)

```csharp
public void BlendWorldRotationsIntoLocalPose(Skeleton skeleton, ReadOnlySpan<Quaternion> physicalBoneWorldRotations, Quaternion actorRootWorldRotation, Span<JointTransform> localPose, Span<Matrix4x4> modelScratch, float blendWeight, ReadOnlySpan<float> perBoneWeights = default)
```

Evaluates `skeleton` in parent-first order, converting mapped world-space rotations from `physicalBoneWorldRotations` into local joint space and blending them into `localPose` without allocating.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`RagdollWorldPose`](/reference/smoke-animation/ragdollworldpose/), [`Skeleton`](/reference/smoke-animation/skeleton/)
