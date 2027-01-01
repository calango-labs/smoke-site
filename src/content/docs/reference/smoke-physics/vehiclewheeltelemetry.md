---
title: "VehicleWheelTelemetry"
description: "Per-wheel telemetry of VehicleWheelDynamics after the last step."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleWheelDynamics.cs)

Per-wheel telemetry of [`VehicleWheelDynamics`](/reference/smoke-physics/vehiclewheeldynamics/) after the last step.

```csharp
public readonly struct VehicleWheelTelemetry : IEquatable<VehicleWheelTelemetry>
```

## Constructors

### VehicleWheelTelemetry(float, float, float, float)

```csharp
public VehicleWheelTelemetry(float AngularVelocity, float SlipRatio, float SlipAngleRadians, float NormalLoadNewtons)
```

Per-wheel telemetry of [`VehicleWheelDynamics`](/reference/smoke-physics/vehiclewheeldynamics/) after the last step.

- `AngularVelocity`: Wheel spin in rad/s; positive rolls forward.
- `SlipRatio`: Tread speed minus road speed, over road speed (floored near standstill); positive is wheelspin, -1 a locked wheel.
- `SlipAngleRadians`: Angle between the wheel heading and its motion; positive when sliding towards the wheel's right.
- `NormalLoadNewtons`: Load that limits the tire force; zero when airborne.

## Properties

### AngularVelocity

```csharp
public float AngularVelocity { get; init; }
```

Wheel spin in rad/s; positive rolls forward.

### SlipRatio

```csharp
public float SlipRatio { get; init; }
```

Tread speed minus road speed, over road speed (floored near standstill); positive is wheelspin, -1 a locked wheel.

### SlipAngleRadians

```csharp
public float SlipAngleRadians { get; init; }
```

Angle between the wheel heading and its motion; positive when sliding towards the wheel's right.

### NormalLoadNewtons

```csharp
public float NormalLoadNewtons { get; init; }
```

Load that limits the tire force; zero when airborne.

## Operators

```csharp
public static bool operator !=(VehicleWheelTelemetry left, VehicleWheelTelemetry right)
public static bool operator ==(VehicleWheelTelemetry left, VehicleWheelTelemetry right)
```
