---
title: "RigStabilityMetrics"
description: "Instantaneous physical motion and sleep metrics for an articulated rig."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/RigQueries.cs)

Instantaneous physical motion and sleep metrics for an articulated rig.

```csharp
public readonly struct RigStabilityMetrics : IEquatable<RigStabilityMetrics>
```

## Constructors

### RigStabilityMetrics(float, float, float, float, int, int, int, int)

```csharp
public RigStabilityMetrics(float MaxLinearSpeed, float MaxAngularSpeed, float MeanLinearSpeed, float LinearKineticEnergy, int AwakeDynamicBodyCount, int SleepingDynamicBodyCount, int DynamicBodyCount, int KinematicBodyCount)
```

Instantaneous physical motion and sleep metrics for an articulated rig.

## Properties

```csharp
public float MaxLinearSpeed { get; init; }
public float MaxAngularSpeed { get; init; }
public float MeanLinearSpeed { get; init; }
public float LinearKineticEnergy { get; init; }
public int AwakeDynamicBodyCount { get; init; }
public int SleepingDynamicBodyCount { get; init; }
public int DynamicBodyCount { get; init; }
public int KinematicBodyCount { get; init; }
```

## Methods

### IsBelowThresholds(float, float)

```csharp
public bool IsBelowThresholds(float maxLinearSpeedMetersPerSec, float maxAngularSpeedRadPerSec)
```

Returns true when all dynamic bodies are below the supplied linear and angular speed thresholds.

## Operators

```csharp
public static bool operator !=(RigStabilityMetrics left, RigStabilityMetrics right)
public static bool operator ==(RigStabilityMetrics left, RigStabilityMetrics right)
```
