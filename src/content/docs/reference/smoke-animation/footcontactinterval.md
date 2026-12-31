---
title: "FootContactInterval"
description: "Normalized phase interval [0, 1] during which one foot is planted on a support surface."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/ClipMotionMetadata.cs)

Normalized phase interval \[0, 1\] during which one foot is planted on a support surface. If [`FootContactInterval.StartPhase`](/reference/smoke-animation/footcontactinterval/) is greater than [`FootContactInterval.EndPhase`](/reference/smoke-animation/footcontactinterval/), the interval wraps across the loop seam.

```csharp
public readonly struct FootContactInterval : IEquatable<FootContactInterval>
```

## Constructors

### FootContactInterval(FootSide, FootContactRegion, float, float, float)

```csharp
public FootContactInterval(FootSide Side, FootContactRegion Region, float StartPhase, float EndPhase, float Confidence)
```

Normalized phase interval \[0, 1\] during which one foot is planted on a support surface. If [`FootContactInterval.StartPhase`](/reference/smoke-animation/footcontactinterval/) is greater than [`FootContactInterval.EndPhase`](/reference/smoke-animation/footcontactinterval/), the interval wraps across the loop seam.

## Properties

```csharp
public FootSide Side { get; init; }
public FootContactRegion Region { get; init; }
public float StartPhase { get; init; }
public float EndPhase { get; init; }
public float Confidence { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootContactInterval left, FootContactInterval right)
public static bool operator ==(FootContactInterval left, FootContactInterval right)
```

## Related types

[`FootContactRegion`](/reference/smoke-animation/footcontactregion/), [`FootSide`](/reference/smoke-animation/footside/)
