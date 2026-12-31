---
title: "SyncGroupClock"
description: "Allocation-free gait phase clock synchronized by foot-contact markers (UE5 Sync Group pattern)."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/SyncGroupClock.cs)

Allocation-free gait phase clock synchronized by foot-contact markers (UE5 Sync Group pattern). Maps canonical phase \[0, 1) to each clip's local time using validated [`ClipMotionMetadata`](/reference/smoke-animation/clipmotionmetadata/) leading-foot alignment and progression curves when present.

```csharp
public struct SyncGroupClock
```

## Properties

```csharp
public float Phase { get; }
```

## Methods

### AdvanceByDistance(float, float)

```csharp
public float AdvanceByDistance(float distanceMeters, float weightedStrideMeters)
```

Advances canonical gait phase using physical travel distance divided by weighted stride length.

### AdvanceByTime(float, float, float)

```csharp
public float AdvanceByTime(float deltaSeconds, float durationSeconds, float playbackRate = 1)
```

Advances canonical gait phase using playback rate and clip duration.

### MapToClipTime(AnimationClip, FootSide)

```csharp
public readonly float MapToClipTime(AnimationClip clip, FootSide leaderSide = FootSide.Left)
```

Maps the current canonical phase to a clip's local playback time.

Signatures without a description:

```csharp
public void Reset(float phase = 0)
public static float MapPhaseToClipTime(AnimationClip clip, float canonicalPhase, FootSide leaderSide = FootSide.Left)
```

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/), [`FootSide`](/reference/smoke-animation/footside/)
