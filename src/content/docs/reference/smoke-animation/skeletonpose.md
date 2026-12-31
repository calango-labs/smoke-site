---
title: "SkeletonPose"
description: "Allocation-free pose evaluation for a Skeleton."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/SkeletonPose.cs)

Allocation-free pose evaluation for a [`Skeleton`](/reference/smoke-animation/skeleton/).

```csharp
public static class SkeletonPose
```

Matrices use `System.Numerics` row-vector order: a child's model transform is `local * parentModel`, and a palette entry is `inverseBind * model`, so a bind-space vertex `v` skins to `v * palette[joint]`.

## Methods

### CopyRestPose(Skeleton, Span&lt;JointTransform>)

```csharp
public static void CopyRestPose(Skeleton skeleton, Span<JointTransform> pose)
```

Copies the skeleton's rest pose into `pose`.

### ComputeModelTransforms(Skeleton, ReadOnlySpan&lt;JointTransform>, Span&lt;Matrix4x4>)

```csharp
public static void ComputeModelTransforms(Skeleton skeleton, ReadOnlySpan<JointTransform> localPose, Span<Matrix4x4> model)
```

Composes local joint transforms into model-space joint matrices.

### ComputeJointPalette(Skeleton, ReadOnlySpan&lt;Matrix4x4>, Span&lt;Matrix4x4>)

```csharp
public static void ComputeJointPalette(Skeleton skeleton, ReadOnlySpan<Matrix4x4> model, Span<Matrix4x4> palette)
```

Computes skinning matrices: `palette[j] = inverseBind[j] * model[j]`.

### EvaluatePalette(Skeleton, ReadOnlySpan&lt;JointTransform>, Span&lt;Matrix4x4>, Span&lt;Matrix4x4>)

```csharp
public static void EvaluatePalette(Skeleton skeleton, ReadOnlySpan<JointTransform> localPose, Span<Matrix4x4> model, Span<Matrix4x4> palette)
```

Evaluates a local pose into model-space joint transforms and skinning matrices using caller-owned buffers.

### EvaluateLoopingPalette(Skeleton, AnimationClip, float, Span&lt;JointTransform>, Span&lt;Matrix4x4>, Span&lt;Matrix4x4>)

```csharp
public static void EvaluateLoopingPalette(Skeleton skeleton, AnimationClip clip, float time, Span<JointTransform> localScratch, Span<Matrix4x4> modelScratch, Span<Matrix4x4> palette)
```

Samples a looping clip and writes its joint palette. `localScratch` and `modelScratch` must hold one entry per joint; they are overwritten.

### ComputePoseBounds(ReadOnlySpan&lt;Matrix4x4>, float, out Vector3, out Vector3)

```csharp
public static void ComputePoseBounds(ReadOnlySpan<Matrix4x4> modelTransforms, float paddingMeters, out Vector3 min, out Vector3 max)
```

Computes a tight model-space bounding box over evaluated joint translations with zero allocations.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
