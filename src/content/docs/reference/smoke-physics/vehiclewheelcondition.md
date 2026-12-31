---
title: "VehicleWheelCondition"
description: "Normalized driver control inputs for a single vehicle physics step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/VehicleSettings.cs)

Normalized driver control inputs for a single vehicle physics step.

```csharp
public readonly struct VehicleWheelCondition : IEquatable<VehicleWheelCondition>
```

## Constructors

### VehicleWheelCondition(float, float, float, float, float, float)

```csharp
public VehicleWheelCondition(float GripScale, float SpringScale, float TravelScale, float ToeRadians, float ExtraRollingResistance, float SpeedLimitScale)
```

Normalized driver control inputs for a single vehicle physics step.

## Properties

```csharp
public float GripScale { get; init; }
public float SpringScale { get; init; }
public float TravelScale { get; init; }
public float ToeRadians { get; init; }
public float ExtraRollingResistance { get; init; }
public float SpeedLimitScale { get; init; }
public static VehicleWheelCondition Healthy { get; }
```

## Operators

```csharp
public static bool operator !=(VehicleWheelCondition left, VehicleWheelCondition right)
public static bool operator ==(VehicleWheelCondition left, VehicleWheelCondition right)
```
