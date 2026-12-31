---
title: "VehicleSettings"
description: "Configuration parameters for a raycast suspension VehicleController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Physics/VehicleSettings.cs)

Configuration parameters for a raycast suspension [`VehicleController`](/reference/smoke-physics/vehiclecontroller/).

```csharp
public readonly struct VehicleSettings : IEquatable<VehicleSettings>
```

## Properties

### WheelLayout

```csharp
public VehicleWheelLayout WheelLayout { get; init; }
```

Wheel arrangement; [`VehicleWheelLayout.FourWheel`](/reference/smoke-physics/vehiclewheellayout/) unless set.

### UprightStiffness

```csharp
public float UprightStiffness { get; init; }
```

Two-wheel layout only: restoring torque per unit of roll (sine of the tilt), in N·m.

### UprightDamping

```csharp
public float UprightDamping { get; init; }
```

Two-wheel layout only: torque per rad/s of roll rate opposing the roll, in N·m·s.

### ActiveWheelCount

```csharp
public int ActiveWheelCount { get; }
```

Wheels that carry the chassis: 4, or 2 for [`VehicleWheelLayout.TwoWheel`](/reference/smoke-physics/vehiclewheellayout/).

### UseWheelSweep

```csharp
public bool UseWheelSweep { get; init; }
```

When true, supplements suspension rays with wheel sphere-sweeps to smooth over narrow curbs and seams.

### DefaultUtility

```csharp
public static VehicleSettings DefaultUtility { get; }
```

The utility pickup. Wheelbase, track and length match the model's wheel hubs and body at metric scale (wheel radius 0.37 m), so the drawn wheels sit on the suspension contact points.

### DefaultMotorbike

```csharp
public static VehicleSettings DefaultMotorbike { get; }
```

The motorbike: wheelbase and wheel radius match the model's hubs; the hubs hang 0.336 m below the chassis centre at rest. The box covers the frame and engine, not the handlebars.

Signatures without a description:

```csharp
public Vector3 ChassisSize { get; init; }
public float ChassisMassKg { get; init; }
public float WheelRadius { get; init; }
public float SuspensionRestLength { get; init; }
public float SuspensionStiffness { get; init; }
public float SuspensionDamping { get; init; }
public float MaxCompressionForce { get; init; }
public float MaxSteerAngleRadians { get; init; }
public float MaxDriveForceNewtons { get; init; }
public float MaxBrakeForceNewtons { get; init; }
public float LateralGripCoefficient { get; init; }
public float RollingResistance { get; init; }
public float MaxForwardSpeedMetersPerSecond { get; init; }
public float MaxReverseSpeedMetersPerSecond { get; init; }
public float WheelbaseHalfLength { get; init; }
public float TrackHalfWidth { get; init; }
public float WheelAttachHeightOffset { get; init; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(VehicleSettings left, VehicleSettings right)
public static bool operator ==(VehicleSettings left, VehicleSettings right)
```

## Related types

[`VehicleWheelLayout`](/reference/smoke-physics/vehiclewheellayout/)
