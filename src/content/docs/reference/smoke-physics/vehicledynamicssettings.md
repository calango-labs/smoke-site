---
title: "VehicleDynamicsSettings"
description: "Tire, drivetrain and aerodynamic parameters for VehicleController.EnableWheelDynamics."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleDynamicsSettings.cs)

Tire, drivetrain and aerodynamic parameters for [`VehicleController.EnableWheelDynamics`](/reference/smoke-physics/vehiclecontroller/). Start from [`VehicleDynamicsSettings.Default`](/reference/smoke-physics/vehicledynamicssettings/) and change it with `with`; a bare `new()` does not validate. Brake strength comes from [`VehicleSettings.MaxBrakeForceNewtons`](/reference/smoke-physics/vehiclesettings/).

```csharp
public readonly struct VehicleDynamicsSettings : IEquatable<VehicleDynamicsSettings>
```

## Properties

### PeakFriction

```csharp
public float PeakFriction { get; init; }
```

Peak friction coefficient: the largest tire force is this times the wheel's normal load.

### SlipAngleAtPeakRadians

```csharp
public float SlipAngleAtPeakRadians { get; init; }
```

Slip angle, in radians, at which lateral force peaks.

### SlipRatioAtPeak

```csharp
public float SlipRatioAtPeak { get; init; }
```

Slip ratio at which longitudinal force peaks.

### SlidingFriction

```csharp
public float SlidingFriction { get; init; }
```

Friction of a fully sliding tire as a fraction of the peak, in (0, 1\].

### FrontGripScale

```csharp
public float FrontGripScale { get; init; }
```

Grip multiplier of the front axle; with [`VehicleDynamicsSettings.RearGripScale`](/reference/smoke-physics/vehicledynamicssettings/) it sets the handling balance.

### RearGripScale

```csharp
public float RearGripScale { get; init; }
```

Grip multiplier of the rear axle.

### WheelInertia

```csharp
public float WheelInertia { get; init; }
```

Rotational inertia of one wheel, in kg·m².

### RollingResistanceCoefficient

```csharp
public float RollingResistanceCoefficient { get; init; }
```

Rolling resistance torque as a fraction of normal load times wheel radius.

### TorqueCurve

```csharp
public VehicleTorquePoint[]? TorqueCurve { get; init; }
```

Full-throttle torque curve, by increasing rpm; interpolated linearly and held flat past its ends. Copied on enabling.

### RedlineRpm

```csharp
public float RedlineRpm { get; init; }
```

Rev limiter: the engine stops driving the wheels above this speed.

### LaunchRpm

```csharp
public float LaunchRpm { get; init; }
```

Speed the engine holds at full throttle while the clutch slips from a standstill.

### EngineBrakingTorqueNewtonMetres

```csharp
public float EngineBrakingTorqueNewtonMetres { get; init; }
```

Engine drag torque with the throttle closed at redline, fading to zero at idle.

### GearRatios

```csharp
public float[]? GearRatios { get; init; }
```

Forward gear ratios from first to top, strictly decreasing. Copied on enabling.

### UpshiftRpm

```csharp
public float UpshiftRpm { get; init; }
```

Automatic shifting goes up a gear above this road-speed engine rpm.

### DownshiftRpm

```csharp
public float DownshiftRpm { get; init; }
```

Automatic shifting goes down a gear below this road-speed engine rpm.

### ShiftTimeSeconds

```csharp
public float ShiftTimeSeconds { get; init; }
```

Time without drive torque during a gear change.

### ManualShifting

```csharp
public bool ManualShifting { get; init; }
```

When true, forward gears change only through [`VehicleWheelDynamics.ShiftUp`](/reference/smoke-physics/vehiclewheeldynamics/) and [`VehicleWheelDynamics.ShiftDown`](/reference/smoke-physics/vehiclewheeldynamics/).

### FrontDriveShare

```csharp
public float FrontDriveShare { get; init; }
```

Share of the drive torque sent to the front axle: 0 is rear-wheel, 1 front-wheel drive.

### DifferentialLock

```csharp
public float DifferentialLock { get; init; }
```

Driven axle differential: share of the left-right speed difference removed every 1/60 s. 0 is open, 1 locked.

### FrontBrakeShare

```csharp
public float FrontBrakeShare { get; init; }
```

Share of the brake force on the front axle.

### AbsSlipLimit

```csharp
public float AbsSlipLimit { get; init; }
```

Anti-lock braking holds slip ratio within this value; 0 turns it off. The handbrake bypasses it.

### TractionControlSlipLimit

```csharp
public float TractionControlSlipLimit { get; init; }
```

Traction control holds driven slip ratio within this value; 0 turns it off.

### DragNewtonsPerSpeedSquared

```csharp
public float DragNewtonsPerSpeedSquared { get; init; }
```

Aerodynamic drag in newtons per (m/s)², about half air density times drag area.

### DownforceNewtonsPerSpeedSquared

```csharp
public float DownforceNewtonsPerSpeedSquared { get; init; }
```

Downforce in newtons per (m/s)² of forward speed.

### FrontDownforceShare

```csharp
public float FrontDownforceShare { get; init; }
```

Share of the downforce on the front axle.

### Default

```csharp
public static VehicleDynamicsSettings Default { get; }
```

A road car starting point, sized for [`VehicleSettings.DefaultUtility`](/reference/smoke-physics/vehiclesettings/).

Signatures without a description:

```csharp
public float IdleRpm { get; init; }
public float ReverseGearRatio { get; init; }
public float FinalDriveRatio { get; init; }
```

## Methods

### Validate()

```csharp
public void Validate()
```

Throws `ArgumentOutOfRangeException` naming the first invalid parameter.

## Operators

```csharp
public static bool operator !=(VehicleDynamicsSettings left, VehicleDynamicsSettings right)
public static bool operator ==(VehicleDynamicsSettings left, VehicleDynamicsSettings right)
```

## Related types

[`VehicleTorquePoint`](/reference/smoke-physics/vehicletorquepoint/)
