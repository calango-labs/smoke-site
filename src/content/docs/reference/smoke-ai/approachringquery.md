---
title: "ApproachRingQuery"
description: "Parameters for deterministic 3D ring/sector approach position selection around a target."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.AI`](/reference/smoke-ai/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/AI/ApproachReservation.cs)

Parameters for deterministic 3D ring/sector approach position selection around a target.

```csharp
public readonly struct ApproachRingQuery : IEquatable<ApproachRingQuery>
```

## Constructors

### ApproachRingQuery(Vector3, float, float, float, Vector3, float, int, int, Vector3?, float)

```csharp
public ApproachRingQuery(Vector3 TargetPosition, float MinDistanceMeters, float MaxDistanceMeters, float AgentClearanceMeters, Vector3 PreferredDirection = default, float HalfSectorRadians = 3.1415927, int RadialBands = 2, int AngularSamples = 12, Vector3? PreviousPosition = null, float ContinuityBonus = 0.25)
```

Parameters for deterministic 3D ring/sector approach position selection around a target.

## Properties

```csharp
public Vector3 TargetPosition { get; init; }
public float MinDistanceMeters { get; init; }
public float MaxDistanceMeters { get; init; }
public float AgentClearanceMeters { get; init; }
public Vector3 PreferredDirection { get; init; }
public float HalfSectorRadians { get; init; }
public int RadialBands { get; init; }
public int AngularSamples { get; init; }
public Vector3? PreviousPosition { get; init; }
public float ContinuityBonus { get; init; }
```

## Operators

```csharp
public static bool operator !=(ApproachRingQuery left, ApproachRingQuery right)
public static bool operator ==(ApproachRingQuery left, ApproachRingQuery right)
```
