---
title: "RigStabilityMetrics"
description: "Instantaneous physical motion and sleep metrics for an articulated rig."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RigQueries.cs)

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
