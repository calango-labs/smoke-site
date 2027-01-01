---
title: "AvoidanceSettings"
description: "Tuning parameters for LocalAvoidanceSolver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/LocalAvoidanceSolver.cs)

Tuning parameters for [`LocalAvoidanceSolver`](/reference/smoke-navigation/localavoidancesolver/).

```csharp
public readonly struct AvoidanceSettings : IEquatable<AvoidanceSettings>
```

## Constructors

### AvoidanceSettings(float, float, float, float, float)

```csharp
public AvoidanceSettings(float NeighborDistance, float TimeHorizon, float SeparationWeight, float VelocityObstacleWeight, float MaxAcceleration)
```

Tuning parameters for [`LocalAvoidanceSolver`](/reference/smoke-navigation/localavoidancesolver/).

### AvoidanceSettings()

```csharp
public AvoidanceSettings()
```

Creates default crowd avoidance settings.

## Properties

### Default

```csharp
public static AvoidanceSettings Default { get; }
```

Default crowd avoidance tuning.

Signatures without a description:

```csharp
public float NeighborDistance { get; init; }
public float TimeHorizon { get; init; }
public float SeparationWeight { get; init; }
public float VelocityObstacleWeight { get; init; }
public float MaxAcceleration { get; init; }
public float VerticalSeparation { get; init; }
```

## Operators

```csharp
public static bool operator !=(AvoidanceSettings left, AvoidanceSettings right)
public static bool operator ==(AvoidanceSettings left, AvoidanceSettings right)
```
