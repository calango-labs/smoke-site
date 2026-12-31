---
title: "PoseEdit"
description: "Edits of a local pose expressed in model space, so a turn about the model's vertical axis stays about that axis whatever frame the joint's own axes use (imported rigs often orient bones along their length, not along the body)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseEdit.cs)

Edits of a local pose expressed in model space, so a turn about the model's vertical axis stays about that axis whatever frame the joint's own axes use (imported rigs often orient bones along their length, not along the body).

```csharp
public static class PoseEdit
```

## Methods

### ModelRotation(in Matrix4x4)

```csharp
public static Quaternion ModelRotation(in Matrix4x4 model)
```

The rotation of a model-space joint matrix, without its scale.

### RotateInModelSpace(Skeleton, Span&lt;JointTransform>, ReadOnlySpan&lt;Matrix4x4>, int, Quaternion)

```csharp
public static void RotateInModelSpace(Skeleton skeleton, Span<JointTransform> localPose, ReadOnlySpan<Matrix4x4> model, int joint, Quaternion modelDelta)
```

Turns `joint` about its own pivot by `modelDelta`, a rotation about model-space axes (the joint's children follow). `model` must be current for the joint's parent; the joint's own matrix and its descendants are stale afterwards.

### SetModelRotation(Skeleton, Span&lt;JointTransform>, ReadOnlySpan&lt;Matrix4x4>, int, Quaternion)

```csharp
public static void SetModelRotation(Skeleton skeleton, Span<JointTransform> localPose, ReadOnlySpan<Matrix4x4> model, int joint, Quaternion modelRotation)
```

Sets the model-space rotation of `joint` to `modelRotation` by choosing its local rotation. `model` must be current for the joint's parent.

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
