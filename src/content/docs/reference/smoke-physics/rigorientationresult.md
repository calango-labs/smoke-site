---
title: "RigOrientationResult"
description: "Continuous, anatomy-agnostic geometric orientation data for a reference body relative to a support/up axis."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/RigQueries.cs)

Continuous, anatomy-agnostic geometric orientation data for a reference body relative to a support/up axis.

```csharp
public readonly struct RigOrientationResult : IEquatable<RigOrientationResult>
```

## Constructors

### RigOrientationResult(Vector3, Vector3, float, float, Vector3, float, float, bool)

```csharp
public RigOrientationResult(Vector3 WorldForward, Vector3 WorldUpAxis, float ForwardDotWorldUp, float UpDotWorldUp, Vector3 ProjectedPlanarForward, float PlanarYawRadians, float TiltAngleRadians, bool UsedFallbackForward)
```

Continuous, anatomy-agnostic geometric orientation data for a reference body relative to a support/up axis.

## Properties

```csharp
public Vector3 WorldForward { get; init; }
public Vector3 WorldUpAxis { get; init; }
public float ForwardDotWorldUp { get; init; }
public float UpDotWorldUp { get; init; }
public Vector3 ProjectedPlanarForward { get; init; }
public float PlanarYawRadians { get; init; }
public float TiltAngleRadians { get; init; }
public bool UsedFallbackForward { get; init; }
```

## Operators

```csharp
public static bool operator !=(RigOrientationResult left, RigOrientationResult right)
public static bool operator ==(RigOrientationResult left, RigOrientationResult right)
```
