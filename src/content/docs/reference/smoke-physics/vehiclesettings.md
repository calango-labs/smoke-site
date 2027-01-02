---
title: "VehicleSettings"
description: "Configuration parameters for a raycast suspension VehicleController."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleSettings.cs)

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

### SteeringSmoothTimeSeconds

```csharp
public float? SteeringSmoothTimeSeconds { get; init; }
```

Critically damped steering response time; null is 0.12 s, 0 is instant.

### MinSpeedSteerFactor

```csharp
public float? MinSpeedSteerFactor { get; init; }
```

Smallest share of the steering angle left at speed, in (0, 1\]; null is 0.38, 1 disables the reduction.

### SpeedSteerFadeRange

```csharp
public float? SpeedSteerFadeRange { get; init; }
```

The steering angle falls linearly with speed, reaching zero (before [`VehicleSettings.MinSpeedSteerFactor`](/reference/smoke-physics/vehiclesettings/)) at this multiple of [`VehicleSettings.MaxForwardSpeedMetersPerSecond`](/reference/smoke-physics/vehiclesettings/); null is 1.6.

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

### RollingResistance

```csharp
public float RollingResistance { get; init; }
```

Share of the speed lost per second while coasting, and of the speed above the top speed lost per second under throttle. At 0 a vehicle pushed past its top speed stays there until it brakes.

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
