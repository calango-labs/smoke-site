---
title: "AnimationInspectionProvider"
description: "Public class in Smoke.Inspection."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Inspection`](/reference/smoke-inspection/), assembly `Smoke.Inspection`, [source](/source/src/Smoke.Inspection/SubsystemInspection.cs)

```csharp
public static class AnimationInspectionProvider
```

## Methods

### CaptureFromEvaluatedPose(string, Skeleton?, ReadOnlySpan&lt;JointTransform>, ReadOnlySpan&lt;Matrix4x4>, Matrix4x4, string?, float, IReadOnlyList&lt;string>, bool, string?, float?)

```csharp
public static AnimationEntityInspection CaptureFromEvaluatedPose(string entityId, Skeleton? skeleton, ReadOnlySpan<JointTransform> localPose, ReadOnlySpan<Matrix4x4> modelTransforms, Matrix4x4 entityWorldMatrix, string? clipName, float clipTimeSeconds, IReadOnlyList<string> selectedJointNames, bool inTransition = false, string? transitionTargetClip = null, float? transitionWeight = null)
```

Captures already-evaluated local and model joint transforms without triggering extra animation evaluation.

Signatures without a description:

```csharp
public static AnimationSubsystemInspection Unavailable(string reason)
```

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/), [`AnimationEntityInspection`](/reference/smoke-inspection/animationentityinspection/), [`AnimationSubsystemInspection`](/reference/smoke-inspection/animationsubsysteminspection/)
