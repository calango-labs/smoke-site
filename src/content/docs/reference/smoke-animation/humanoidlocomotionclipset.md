---
title: "HumanoidLocomotionClipSet"
description: "Clip bindings consumed by HumanoidLocomotionStateMachine."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/HumanoidLocomotionStateMachine.cs)

Clip bindings consumed by [`HumanoidLocomotionStateMachine`](/reference/smoke-animation/humanoidlocomotionstatemachine/).

```csharp
public readonly struct HumanoidLocomotionClipSet : IEquatable<HumanoidLocomotionClipSet>
```

## Constructors

### HumanoidLocomotionClipSet(AnimationClip?, AnimationClip?\[\], AnimationClip?\[\], AnimationClip?\[\], AnimationClip?, AnimationClip?, AnimationClip?, AnimationClip?, IReadOnlyDictionary&lt;AnimationClip, float>?, AnimationClip?, float)

```csharp
public HumanoidLocomotionClipSet(AnimationClip? Idle, AnimationClip?[] Walk, AnimationClip?[] Run, AnimationClip?[] Sprint, AnimationClip? TurnLeft, AnimationClip? TurnRight, AnimationClip? JumpBegin, AnimationClip? Fall, IReadOnlyDictionary<AnimationClip, float>? GroundStrides = null, AnimationClip? Land = null, float LandDurationSeconds = 0.32)
```

Clip bindings consumed by [`HumanoidLocomotionStateMachine`](/reference/smoke-animation/humanoidlocomotionstatemachine/).

## Properties

```csharp
public AnimationClip? Idle { get; init; }
public AnimationClip?[] Walk { get; init; }
public AnimationClip?[] Run { get; init; }
public AnimationClip?[] Sprint { get; init; }
public AnimationClip? TurnLeft { get; init; }
public AnimationClip? TurnRight { get; init; }
public AnimationClip? JumpBegin { get; init; }
public AnimationClip? Fall { get; init; }
public IReadOnlyDictionary<AnimationClip, float>? GroundStrides { get; init; }
public AnimationClip? Land { get; init; }
public float LandDurationSeconds { get; init; }
public bool HasLocomotion { get; }
```

## Operators

```csharp
public static bool operator !=(HumanoidLocomotionClipSet left, HumanoidLocomotionClipSet right)
public static bool operator ==(HumanoidLocomotionClipSet left, HumanoidLocomotionClipSet right)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/)
