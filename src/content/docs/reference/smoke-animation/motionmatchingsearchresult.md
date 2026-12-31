---
title: "MotionMatchingSearchResult"
description: "Exact search outcome, including continuing cost and veto diagnostics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/MotionMatchingSearcher.cs)

Exact search outcome, including continuing cost and veto diagnostics.

```csharp
public readonly struct MotionMatchingSearchResult : IEquatable<MotionMatchingSearchResult>
```

## Constructors

### MotionMatchingSearchResult(bool, int, int, float, float, float, bool, int, int)

```csharp
public MotionMatchingSearchResult(bool Found, int CandidateIndex, int ClipIndex, float TimeSeconds, float BestCost, float ContinuingCost, bool Switched, int VetoedCount, int TopCount)
```

Exact search outcome, including continuing cost and veto diagnostics.

## Properties

```csharp
public bool Found { get; init; }
public int CandidateIndex { get; init; }
public int ClipIndex { get; init; }
public float TimeSeconds { get; init; }
public float BestCost { get; init; }
public float ContinuingCost { get; init; }
public bool Switched { get; init; }
public int VetoedCount { get; init; }
public int TopCount { get; init; }
```

## Operators

```csharp
public static bool operator !=(MotionMatchingSearchResult left, MotionMatchingSearchResult right)
public static bool operator ==(MotionMatchingSearchResult left, MotionMatchingSearchResult right)
```
