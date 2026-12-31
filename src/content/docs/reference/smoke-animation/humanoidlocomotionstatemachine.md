---
title: "HumanoidLocomotionStateMachine"
description: "Allocation-free humanoid locomotion, turn-in-place, jump/descent-blend, fall, and crossfade state machine."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidLocomotionStateMachine.cs)

Allocation-free humanoid locomotion, turn-in-place, jump/descent-blend, fall, and crossfade state machine.

```csharp
public sealed class HumanoidLocomotionStateMachine
```

## Constructors

```csharp
public HumanoidLocomotionStateMachine()
```

## Fields

```csharp
public const float ClipCrossfadeSeconds = 0.26
public const float LandCrossfadeSeconds = 0.18
public const float DescentBlendSeconds = 0.3
public const float LongDropSeconds = 1
public const float JumpHoldSeconds = 0.38
public const float Gravity = 9.81
public const float AirborneGraceSeconds = 0.14
public const float StopGraceSeconds = 0.12
public const float JumpTakeoffSkipSeconds = 0.3
public const float AirClipCrossfadeSeconds = 0.08
public const float TurnInPlaceRadiansPerSecond = 1.2
public const float FreeWalkToRunSpeed = 2.05
public const float FreeRunToWalkSpeed = 1.75
```

## Properties

```csharp
public AnimationClip? CurrentClip { get; }
public AnimationClip? PreviousClip { get; }
public float CrossfadeWeight { get; }
public float DescentWeight { get; }
public float GaitPhase { get; }
```

## Methods

### Reset()

```csharp
public void Reset()
```

Restarts locomotion, crossfade and airborne clocks without replacing the machine.

### StepSelectedClip(AnimationClip?, float, float)

```csharp
public HumanoidLocomotionSample StepSelectedClip(AnimationClip? clip, float clipTime, float deltaSeconds)
```

Crossfades preselected clips when the caller has a basic locomotion set and an external playback clock.

Signatures without a description:

```csharp
public HumanoidLocomotionSample Step(in HumanoidLocomotionClipSet clips, in HumanoidLocomotionInput input)
public static HumanoidMoveDirection ClassifyMoveDirection(Vector2 input)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`HumanoidLocomotionClipSet`](/reference/smoke-animation/humanoidlocomotionclipset/), [`HumanoidLocomotionInput`](/reference/smoke-animation/humanoidlocomotioninput/), [`HumanoidLocomotionSample`](/reference/smoke-animation/humanoidlocomotionsample/), [`HumanoidMoveDirection`](/reference/smoke-animation/humanoidmovedirection/)
