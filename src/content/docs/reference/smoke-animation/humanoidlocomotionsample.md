---
title: "HumanoidLocomotionSample"
description: "Zero-allocation output of one HumanoidLocomotionStateMachine.Step call."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidLocomotionStateMachine.cs)

Zero-allocation output of one [`HumanoidLocomotionStateMachine.Step`](/reference/smoke-animation/humanoidlocomotionstatemachine/) call.

```csharp
public readonly struct HumanoidLocomotionSample : IEquatable<HumanoidLocomotionSample>
```

## Constructors

### HumanoidLocomotionSample(AnimationClip?, float, AnimationClip?, float, float, AnimationClip?, float, float, bool, bool, float, float, float, float, float, FootContactRegion, FootContactRegion)

```csharp
public HumanoidLocomotionSample(AnimationClip? Clip, float ClipTime, AnimationClip? PreviousClip, float PreviousClipTime, float CrossfadeWeight, AnimationClip? DescentGroundClip, float DescentGroundTime, float DescentWeight, bool IsAirborne, bool Jumped, float AirTime, float UngroundedFor, float GaitPhase, float LeftFootContactWeight = 0, float RightFootContactWeight = 0, FootContactRegion LeftFootContactRegion = FootContactRegion.None, FootContactRegion RightFootContactRegion = FootContactRegion.None)
```

Zero-allocation output of one [`HumanoidLocomotionStateMachine.Step`](/reference/smoke-animation/humanoidlocomotionstatemachine/) call.

## Properties

```csharp
public AnimationClip? Clip { get; init; }
public float ClipTime { get; init; }
public AnimationClip? PreviousClip { get; init; }
public float PreviousClipTime { get; init; }
public float CrossfadeWeight { get; init; }
public AnimationClip? DescentGroundClip { get; init; }
public float DescentGroundTime { get; init; }
public float DescentWeight { get; init; }
public bool IsAirborne { get; init; }
public bool Jumped { get; init; }
public float AirTime { get; init; }
public float UngroundedFor { get; init; }
public float GaitPhase { get; init; }
public float LeftFootContactWeight { get; init; }
public float RightFootContactWeight { get; init; }
public FootContactRegion LeftFootContactRegion { get; init; }
public FootContactRegion RightFootContactRegion { get; init; }
```

## Operators

```csharp
public static bool operator !=(HumanoidLocomotionSample left, HumanoidLocomotionSample right)
public static bool operator ==(HumanoidLocomotionSample left, HumanoidLocomotionSample right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`FootContactRegion`](/reference/smoke-animation/footcontactregion/)
