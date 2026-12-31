---
title: "MotionWarper"
description: "Allocation-free root Motion Warping solver (UE5 pattern) that spreads remaining position and yaw error smoothly across an authored phase window so interactions (workbenches, doors, vaults, vehicles) align cleanly without teleporting or altering the authored clip's limb animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionWarper.cs)

Allocation-free root Motion Warping solver (UE5 pattern) that spreads remaining position and yaw error smoothly across an authored phase window so interactions (workbenches, doors, vaults, vehicles) align cleanly without teleporting or altering the authored clip's limb animation.

```csharp
public static class MotionWarper
```

## Fields

```csharp
public const float DefaultMaxStepTranslationMeters = 0.25
public const float DefaultMaxStepYawRadians = 0.35
```

## Methods

### ComputeStepDelta(Vector3, float, float, float, in MotionWarpWindow, in MotionWarpTarget, out Vector3, out float, float, float)

```csharp
public static bool ComputeStepDelta(Vector3 currentPosition, float currentYawRadians, float previousPhase, float currentPhase, in MotionWarpWindow window, in MotionWarpTarget target, out Vector3 translationDelta, out float yawDeltaRadians, float maxStepTranslationMeters = 0.25, float maxStepYawRadians = 0.35)
```

Computes the per-step root translation delta and yaw delta for the current warp window advance. Returns true when warping was applied on this step.

### ComputeStepDeltaBounded(Vector3, float, float, float, bool, in MotionWarpWindow, in MotionWarpTarget, bool, ref float, out Vector3, out float, float, float, float)

```csharp
public static bool ComputeStepDeltaBounded(Vector3 currentPosition, float currentYawRadians, float previousPhase, float currentPhase, bool wrapped, in MotionWarpWindow window, in MotionWarpTarget target, bool targetAvailable, ref float accumulatedTranslationMeters, out Vector3 translationDelta, out float yawDeltaRadians, float maxStepTranslationMeters = 0.25, float maxStepYawRadians = 0.35, float maxTotalCorrectionMeters = Infinity)
```

Computes a world-space root translation delta (meters) and planar yaw delta (radians around +Y) across a phase advance that may wrap across the clip end (`wrapped` = `true`), enforcing per-step and optional cumulative correction budgets and returning zero delta when the target is unavailable/lost so the caller never teleports. The caller owns the character transform and must apply the returned delta exactly once per step.

### ComputeRelativeAnchorTarget(Vector3, float, Vector3, float, bool, bool)

```csharp
public static MotionWarpTarget ComputeRelativeAnchorTarget(Vector3 anchorPosition, float anchorYawRadians, Vector3 localOffset, float localYawOffsetRadians = 0, bool warpPosition = true, bool warpRotation = true)
```

Computes a world-space [`MotionWarpTarget`](/reference/smoke-animation/motionwarptarget/) relative to an anchor pose (for example, positioning a secondary participant relative to a leader or moving object without coupling to physics).

### IsWithinAlignmentLimits(Vector3, float, in MotionWarpTarget, float, float)

```csharp
public static bool IsWithinAlignmentLimits(Vector3 currentPosition, float currentYawRadians, in MotionWarpTarget target, float maxDistanceMeters, float maxYawRadians)
```

Checks whether a participant's current pose lies within caller-authorized distance and yaw limits of `target` before beginning a synchronized warp.

## Related types

[`MotionWarpTarget`](/reference/smoke-animation/motionwarptarget/), [`MotionWarpWindow`](/reference/smoke-animation/motionwarpwindow/)
