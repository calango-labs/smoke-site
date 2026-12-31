---
title: "PhysicalDriveSettings"
description: "Solver-native angular servo drive parameters for active physical animation."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/ArticulatedBodyRig.cs)

Solver-native angular servo drive parameters for active physical animation.

```csharp
public readonly struct PhysicalDriveSettings : IEquatable<PhysicalDriveSettings>
```

## Constructors

### PhysicalDriveSettings(float, float, float, float, float)

```csharp
public PhysicalDriveSettings(float SpringFrequency, float DampingRatio, float MaxTorque, float MaxAngularSpeed, float GlobalWeight = 1)
```

Solver-native angular servo drive parameters for active physical animation.

## Properties

```csharp
public float SpringFrequency { get; init; }
public float DampingRatio { get; init; }
public float MaxTorque { get; init; }
public float MaxAngularSpeed { get; init; }
public float GlobalWeight { get; init; }
public static PhysicalDriveSettings Passive { get; }
public static PhysicalDriveSettings DefaultActive { get; }
```

## Operators

```csharp
public static bool operator !=(PhysicalDriveSettings left, PhysicalDriveSettings right)
public static bool operator ==(PhysicalDriveSettings left, PhysicalDriveSettings right)
```
