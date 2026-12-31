---
title: "DistanceMatcher"
description: "Allocation-free Distance Matching helpers (UE5 GASP pattern) that map physical start/stop distances to clip local times using offline progression curves in ClipMotionMetadata."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/SyncGroupClock.cs)

Allocation-free Distance Matching helpers (UE5 GASP pattern) that map physical start/stop distances to clip local times using offline progression curves in [`ClipMotionMetadata`](/reference/smoke-animation/clipmotionmetadata/).

```csharp
public static class DistanceMatcher
```

## Methods

### PredictStoppingDistance(float, float)

```csharp
public static float PredictStoppingDistance(float currentSpeedMetersPerSecond, float decelerationMetersPerSecondSquared)
```

Predicts horizontal stopping distance in meters under constant deceleration (`v^2 / (2a)`).

### SampleStartTime(AnimationClip, float, float)

```csharp
public static float SampleStartTime(AnimationClip clip, float distanceTraveledMeters, float fallbackStrideMeters = 1.2)
```

Maps horizontal distance traveled since starting a start/acceleration clip to its matching local time.

### SampleStopTime(AnimationClip, float, float)

```csharp
public static float SampleStopTime(AnimationClip clip, float remainingDistanceMeters, float fallbackStopDistanceMeters = 1.2)
```

Maps remaining physical distance to stop into the matching local time of a stop/deceleration clip, scrubbing so the clip finishes cleanly when remaining distance hits zero.

## Related types

[`AnimationClip`](/reference/smoke-animation/animationclip/)
