---
title: "RagdollCapturePointState"
description: "Result of evaluating the LIPM extrapolated Capture Point (XCoM) for fall/roll decisions."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/RagdollRig.cs)

Result of evaluating the LIPM extrapolated Capture Point (XCoM) for fall/roll decisions.

```csharp
public readonly struct RagdollCapturePointState : IEquatable<RagdollCapturePointState>
```

## Constructors

### RagdollCapturePointState(Vector3, float, bool, bool)

```csharp
public RagdollCapturePointState(Vector3 ExtrapolatedCom, float StabilityMarginMeters, bool InstantFallTriggered, bool ShouldRollRecovery)
```

Result of evaluating the LIPM extrapolated Capture Point (XCoM) for fall/roll decisions.

## Properties

```csharp
public Vector3 ExtrapolatedCom { get; init; }
public float StabilityMarginMeters { get; init; }
public bool InstantFallTriggered { get; init; }
public bool ShouldRollRecovery { get; init; }
```

## Operators

```csharp
public static bool operator !=(RagdollCapturePointState left, RagdollCapturePointState right)
public static bool operator ==(RagdollCapturePointState left, RagdollCapturePointState right)
```
