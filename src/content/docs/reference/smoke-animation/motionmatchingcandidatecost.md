---
title: "MotionMatchingCandidateCost"
description: "One ranked candidate returned in optional diagnostic topK span."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/MotionMatchingSearcher.cs)

One ranked candidate returned in optional diagnostic `topK` span.

```csharp
public readonly struct MotionMatchingCandidateCost : IEquatable<MotionMatchingCandidateCost>
```

## Constructors

### MotionMatchingCandidateCost(int, int, float, float)

```csharp
public MotionMatchingCandidateCost(int CandidateIndex, int ClipIndex, float TimeSeconds, float Cost)
```

One ranked candidate returned in optional diagnostic `topK` span.

## Properties

```csharp
public int CandidateIndex { get; init; }
public int ClipIndex { get; init; }
public float TimeSeconds { get; init; }
public float Cost { get; init; }
```

## Operators

```csharp
public static bool operator !=(MotionMatchingCandidateCost left, MotionMatchingCandidateCost right)
public static bool operator ==(MotionMatchingCandidateCost left, MotionMatchingCandidateCost right)
```
