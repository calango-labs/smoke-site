---
title: "UpperBodyAttachmentLayer"
description: "Reusable upper-body attachment layering and left-hand support-grip IK rig for humanoid skeletons."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/UpperBodyAttachmentLayer.cs)

Reusable upper-body attachment layering and left-hand support-grip IK rig for humanoid skeletons.

```csharp
public sealed class UpperBodyAttachmentLayer
```

Uses the skeleton’s humanoid profile to build an upper-body mask and apply support-hand IK.

## Constructors

```csharp
public UpperBodyAttachmentLayer(Skeleton skeleton, BoneMask upperBodyMask, int spineJoint, int leftUpperArmJoint, int leftLowerArmJoint, int leftHandJoint, int rightHandJoint, int rightHandSocketJoint, int leftHandSocketJoint)
```

## Properties

### HasSupportHandIK

```csharp
public bool HasSupportHandIK { get; }
```

True when a valid 3-joint left-arm chain was resolved for Two-Bone IK.

Signatures without a description:

```csharp
public Skeleton Skeleton { get; }
public BoneMask UpperBodyMask { get; }
public int SpineJoint { get; }
public int LeftUpperArmJoint { get; }
public int LeftLowerArmJoint { get; }
public int LeftHandJoint { get; }
public int RightHandJoint { get; }
public int RightHandSocketJoint { get; }
public int LeftHandSocketJoint { get; }
```

## Methods

### CreateHumanoid(Skeleton)

```csharp
public static UpperBodyAttachmentLayer CreateHumanoid(Skeleton skeleton)
```

Creates an [`UpperBodyAttachmentLayer`](/reference/smoke-animation/upperbodyattachmentlayer/) by resolving the skeleton’s humanoid landmarks.

### Apply(Span&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, Span&lt;Matrix4x4>, Vector3?, Vector3?, float, Quaternion?)

```csharp
public void Apply(Span<JointTransform> localPose, ReadOnlySpan<JointTransform> upperBodyPose, float upperBodyWeight, Span<Matrix4x4> modelTransforms, Vector3? supportGripModelPosition = null, Vector3? elbowPoleModelPosition = null, float supportHandIKWeight = 1, Quaternion? supportGripModelRotation = null)
```

Blends `upperBodyPose` over `localPose` using [`UpperBodyAttachmentLayer.UpperBodyMask`](/reference/smoke-animation/upperbodyattachmentlayer/), computes model transforms, and optionally locks the left hand onto `supportGripModelPosition` with [`TwoBoneIK`](/reference/smoke-animation/twoboneik/).

### ApplyWithAdditiveRecoil(Span&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;JointTransform>, float, Span&lt;Matrix4x4>, Vector3?, Vector3?, float, Quaternion?)

```csharp
public void ApplyWithAdditiveRecoil(Span<JointTransform> localPose, ReadOnlySpan<JointTransform> upperBodyPose, float upperBodyWeight, ReadOnlySpan<JointTransform> recoilPose, ReadOnlySpan<JointTransform> recoilReferencePose, float recoilWeight, Span<Matrix4x4> modelTransforms, Vector3? supportGripModelPosition = null, Vector3? elbowPoleModelPosition = null, float supportHandIKWeight = 1, Quaternion? supportGripModelRotation = null)
```

Applies masked upper-body blending plus an additive recoil pose (difference between `recoilPose` and `recoilReferencePose`), then solves left-hand support-grip IK.

### ComputeSupportGripTarget(ReadOnlySpan&lt;Matrix4x4>, Vector3)

```csharp
public Vector3 ComputeSupportGripTarget(ReadOnlySpan<Matrix4x4> modelTransforms, Vector3 secondaryGripLocalOffset)
```

Computes the model-space position of an object's secondary grip given its local offset from its primary grip (attached to [`UpperBodyAttachmentLayer.RightHandSocketJoint`](/reference/smoke-animation/upperbodyattachmentlayer/)).

## Related types

[`BoneMask`](/reference/smoke-animation/bonemask/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
