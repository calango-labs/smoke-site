---
title: "FingerRelaxation"
description: "Prepared blend toward authored rest rotations for selected finger chains."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FingerRelaxation.cs)

Prepared blend toward authored rest rotations for selected finger chains.

```csharp
public sealed class FingerRelaxation
```

## Constructors

```csharp
public FingerRelaxation(Skeleton skeleton, HandLandmarks hand, float index, float middle, float ring, float little)
```

## Methods

```csharp
public void Apply(Span<JointTransform> pose, float contactWeight)
```

## Related types

[`HandLandmarks`](/reference/smoke-animation/handlandmarks/), [`JointTransform`](/reference/smoke-animation/jointtransform/), [`Skeleton`](/reference/smoke-animation/skeleton/)
