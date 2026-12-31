---
title: "PhaseLocomotionSampler"
description: "Samples authored gaits using speed and stride phase supplied by the simulation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/PhaseLocomotionSampler.cs)

Samples authored gaits using speed and stride phase supplied by the simulation.

```csharp
public sealed class PhaseLocomotionSampler
```

## Constructors

### PhaseLocomotionSampler(float, float, float, float)

```csharp
public PhaseLocomotionSampler(float idleSpeed, float walkSpeed, float runSpeed, float emphasizedRunWeight)
```

Samples authored gaits using speed and stride phase supplied by the simulation.

## Methods

```csharp
public void Sample(Skeleton skeleton, AnimationClip? idle, AnimationClip? walk, AnimationClip? run, float speed, float gaitPhase, float idleTime, bool emphasizeRun, Span<JointTransform> pose, Span<JointTransform> scratch)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
