---
title: "PoseInjectionHub"
description: "Composable, allocation-free action injection hub inspired by Unreal Engine 5 AnimNext Injection Sites."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/PoseInjectionHub.cs)

Composable, allocation-free action injection hub inspired by Unreal Engine 5 AnimNext Injection Sites. Manages priority, interruption, non-duplicated events, per-site Dead Blending, and optional root Motion Warping without requiring gameplay actions to edit the character rig monolith.

```csharp
public sealed class PoseInjectionHub
```

## Constructors

```csharp
public PoseInjectionHub(int jointCount)
```

## Fields

```csharp
public const int SiteCount = 5
```

## Properties

```csharp
public int JointCount { get; }
```

## Methods

### TryInject(in PoseActionSpec, MotionWarpTarget?, float)

```csharp
public bool TryInject(in PoseActionSpec spec, MotionWarpTarget? warpTarget = null, float initialElapsedSeconds = 0)
```

Attempts to inject an authored action into its target site, respecting priority and interruption policy.

### Cancel(PoseInjectionSite, float)

```csharp
public void Cancel(PoseInjectionSite site, float blendOutSeconds = -1)
```

Cancels an active action on `site` with smooth blend-out.

### StepAndApply(Skeleton, float, Vector3, float, Span&lt;JointTransform>, Span&lt;PoseActionEvent>, out Vector3, out float)

```csharp
public int StepAndApply(Skeleton skeleton, float deltaSeconds, Vector3 characterWorldPosition, float characterWorldYawRadians, Span<JointTransform> pose, Span<PoseActionEvent> triggeredEvents, out Vector3 rootWarpDelta, out float yawWarpDelta)
```

Advances active injection sites, collects non-duplicated events, computes optional root warp deltas, and composites each site into `pose` in deterministic site order. Zero allocations.

Signatures without a description:

```csharp
public bool IsSiteActive(PoseInjectionSite site)
public string? ActiveActionName(PoseInjectionSite site)
public float ActiveActionPhase(PoseInjectionSite site)
public void Reset()
```

## Related types

[`JointTransform`](/reference/smoke-animation/jointtransform/), [`MotionWarpTarget`](/reference/smoke-animation/motionwarptarget/), [`PoseActionEvent`](/reference/smoke-animation/poseactionevent/), [`PoseActionSpec`](/reference/smoke-animation/poseactionspec/), [`PoseInjectionSite`](/reference/smoke-animation/poseinjectionsite/), [`Skeleton`](/reference/smoke-animation/skeleton/)
