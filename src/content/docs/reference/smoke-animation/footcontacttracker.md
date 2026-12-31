---
title: "FootContactTracker"
description: "Allocation-free foot contact tracker using height hysteresis (15 mm enter, 30 mm exit, 50 ms hold) and region-aware re-anchoring so normal heel-to-toe roll is reported in FootContactSample.RollDegrees rather than horizontal FootContactSample.DriftMm."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](/source/src/Smoke.Animation/FootContactAnalysis.cs)

Allocation-free foot contact tracker using height hysteresis (15 mm enter, 30 mm exit, 50 ms hold) and region-aware re-anchoring so normal heel-to-toe roll is reported in [`FootContactSample.RollDegrees`](/reference/smoke-animation/footcontactsample/) rather than horizontal [`FootContactSample.DriftMm`](/reference/smoke-animation/footcontactsample/).

```csharp
public sealed class FootContactTracker
```

## Constructors

```csharp
public FootContactTracker(int footJoint, int toeJoint, ReadOnlySpan<Matrix4x4> restModelTransforms)
```

## Fields

```csharp
public const float DefaultEnterHeightMm = 15
public const float DefaultExitHeightMm = 30
public const float DefaultSoleHysteresisMm = 18
public const float DefaultHeelToeHysteresisMm = 4
public const float DefaultMinHoldSeconds = 0.05
```

## Methods

```csharp
public void Reset()
public FootContactSample Update(ReadOnlySpan<Matrix4x4> modelTransforms, Vector3 worldOffset, float timeSeconds)
```

## Related types

[`FootContactSample`](/reference/smoke-animation/footcontactsample/)
