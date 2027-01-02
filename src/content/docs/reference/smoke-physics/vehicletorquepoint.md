---
title: "VehicleTorquePoint"
description: "One point of an engine torque curve."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Physics`](/reference/smoke-physics/), assembly `Smoke.Physics`, [source](/source/src/Smoke.Physics/VehicleDynamicsSettings.cs)

One point of an engine torque curve.

```csharp
public readonly struct VehicleTorquePoint : IEquatable<VehicleTorquePoint>
```

## Constructors

### VehicleTorquePoint(float, float)

```csharp
public VehicleTorquePoint(float Rpm, float TorqueNewtonMetres)
```

One point of an engine torque curve.

## Properties

```csharp
public float Rpm { get; init; }
public float TorqueNewtonMetres { get; init; }
```

## Operators

```csharp
public static bool operator !=(VehicleTorquePoint left, VehicleTorquePoint right)
public static bool operator ==(VehicleTorquePoint left, VehicleTorquePoint right)
```
