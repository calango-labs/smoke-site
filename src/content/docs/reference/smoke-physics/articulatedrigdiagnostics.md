---
title: "ArticulatedRigDiagnostics"
description: "On-demand diagnostic snapshot for an ArticulatedBodyRig."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/RigQueries.cs)

On-demand diagnostic snapshot for an [`ArticulatedBodyRig`](/reference/smoke-physics/articulatedbodyrig/).

```csharp
public readonly struct ArticulatedRigDiagnostics : IEquatable<ArticulatedRigDiagnostics>
```

## Constructors

### ArticulatedRigDiagnostics(int, int, int, int, int, int, int, float, float, float, float)

```csharp
public ArticulatedRigDiagnostics(int ActiveBodyCount, int DynamicBodyCount, int KinematicBodyCount, int AwakeDynamicBodyCount, int SleepingDynamicBodyCount, int ActiveConstraintCount, int ActiveServoCount, float MaxLinearSpeed, float MaxAngularSpeed, float MeanJointAngularErrorRadians, float MaxJointAngularErrorRadians)
```

On-demand diagnostic snapshot for an [`ArticulatedBodyRig`](/reference/smoke-physics/articulatedbodyrig/).

## Properties

```csharp
public int ActiveBodyCount { get; init; }
public int DynamicBodyCount { get; init; }
public int KinematicBodyCount { get; init; }
public int AwakeDynamicBodyCount { get; init; }
public int SleepingDynamicBodyCount { get; init; }
public int ActiveConstraintCount { get; init; }
public int ActiveServoCount { get; init; }
public float MaxLinearSpeed { get; init; }
public float MaxAngularSpeed { get; init; }
public float MeanJointAngularErrorRadians { get; init; }
public float MaxJointAngularErrorRadians { get; init; }
```

## Operators

```csharp
public static bool operator !=(ArticulatedRigDiagnostics left, ArticulatedRigDiagnostics right)
public static bool operator ==(ArticulatedRigDiagnostics left, ArticulatedRigDiagnostics right)
```
