---
title: "FootContactSample"
description: "Per-sample foot contact classification separating foot roll from horizontal sliding."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Animation`](/reference/smoke-animation/), assembly `Smoke.Animation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Animation/FootContactAnalysis.cs)

Per-sample foot contact classification separating foot roll from horizontal sliding.

```csharp
public readonly struct FootContactSample : IEquatable<FootContactSample>
```

## Constructors

### FootContactSample(FootContactRegion, bool, Vector3, float, float, float)

```csharp
public FootContactSample(FootContactRegion Region, bool Planted, Vector3 ContactPoint, float SoleHeightMm, float RollDegrees, float DriftMm)
```

Per-sample foot contact classification separating foot roll from horizontal sliding.

## Properties

```csharp
public FootContactRegion Region { get; init; }
public bool Planted { get; init; }
public Vector3 ContactPoint { get; init; }
public float SoleHeightMm { get; init; }
public float RollDegrees { get; init; }
public float DriftMm { get; init; }
```

## Operators

```csharp
public static bool operator !=(FootContactSample left, FootContactSample right)
public static bool operator ==(FootContactSample left, FootContactSample right)
```

## Related types

[`FootContactRegion`](/reference/smoke-animation/footcontactregion/)
