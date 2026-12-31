---
title: "MotionMatchingSearcher"
description: "Allocation-free deterministic exact nearest-neighbor oracle for MotionMatchingDatabase."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/MotionMatchingSearcher.cs)

Allocation-free deterministic exact nearest-neighbor oracle for [`MotionMatchingDatabase`](/reference/smoke-animation/motionmatchingdatabase/).

```csharp
public sealed class MotionMatchingSearcher
```

## Constructors

```csharp
public MotionMatchingSearcher()
```

## Properties

```csharp
public float MinGainToSwitch { get; init; }
public float MinDwellSeconds { get; init; }
public MotionMatchingWeights Weights { get; init; }
```

## Methods

```csharp
public MotionMatchingSearchResult Search(MotionMatchingDatabase database, ReadOnlySpan<float> queryFeatures32, in MotionMatchingQuery query, Span<MotionMatchingCandidateCost> topK = default)
```

## Related types

[`MotionMatchingCandidateCost`](/reference/smoke-animation/motionmatchingcandidatecost/), [`MotionMatchingDatabase`](/reference/smoke-animation/motionmatchingdatabase/), [`MotionMatchingQuery`](/reference/smoke-animation/motionmatchingquery/), [`MotionMatchingSearchResult`](/reference/smoke-animation/motionmatchingsearchresult/), [`MotionMatchingWeights`](/reference/smoke-animation/motionmatchingweights/)
