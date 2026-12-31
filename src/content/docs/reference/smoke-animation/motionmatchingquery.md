---
title: "MotionMatchingQuery"
description: "Runtime query filters and continuity context for MotionMatchingSearcher."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionMatchingSearcher.cs)

Runtime query filters and continuity context for [`MotionMatchingSearcher`](/reference/smoke-animation/motionmatchingsearcher/).

```csharp
public readonly struct MotionMatchingQuery : IEquatable<MotionMatchingQuery>
```

## Constructors

### MotionMatchingQuery(MotionPostureTag, bool, bool, bool, int, float, bool, float)

```csharp
public MotionMatchingQuery(MotionPostureTag Posture, bool RequireContactMatch, bool LeftFootPlanted, bool RightFootPlanted, int ContinuingCandidateIndex, float DwellSeconds, bool AbruptIntent, float MaxAcceptableCost = 6)
```

Runtime query filters and continuity context for [`MotionMatchingSearcher`](/reference/smoke-animation/motionmatchingsearcher/).

## Properties

```csharp
public MotionPostureTag Posture { get; init; }
public bool RequireContactMatch { get; init; }
public bool LeftFootPlanted { get; init; }
public bool RightFootPlanted { get; init; }
public int ContinuingCandidateIndex { get; init; }
public float DwellSeconds { get; init; }
public bool AbruptIntent { get; init; }
public float MaxAcceptableCost { get; init; }
```

## Operators

```csharp
public static bool operator !=(MotionMatchingQuery left, MotionMatchingQuery right)
public static bool operator ==(MotionMatchingQuery left, MotionMatchingQuery right)
```

## Related types

[`MotionPostureTag`](/reference/smoke-animation/motionposturetag/)
