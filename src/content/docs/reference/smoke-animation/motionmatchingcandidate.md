---
title: "MotionMatchingCandidate"
description: "Metadata for one indexed frame in MotionMatchingDatabase."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionMatchingDatabase.cs)

Metadata for one indexed frame in [`MotionMatchingDatabase`](/reference/smoke-animation/motionmatchingdatabase/).

```csharp
public readonly struct MotionMatchingCandidate : IEquatable<MotionMatchingCandidate>
```

## Constructors

### MotionMatchingCandidate(int, float, MotionPostureTag, bool, bool, bool)

```csharp
public MotionMatchingCandidate(int ClipIndex, float TimeSeconds, MotionPostureTag Posture, bool LeftFootPlanted, bool RightFootPlanted, bool IsValid)
```

Metadata for one indexed frame in [`MotionMatchingDatabase`](/reference/smoke-animation/motionmatchingdatabase/).

## Properties

```csharp
public int ClipIndex { get; init; }
public float TimeSeconds { get; init; }
public MotionPostureTag Posture { get; init; }
public bool LeftFootPlanted { get; init; }
public bool RightFootPlanted { get; init; }
public bool IsValid { get; init; }
```

## Operators

```csharp
public static bool operator !=(MotionMatchingCandidate left, MotionMatchingCandidate right)
public static bool operator ==(MotionMatchingCandidate left, MotionMatchingCandidate right)
```

## Related types

[`MotionPostureTag`](/reference/smoke-animation/motionposturetag/)
