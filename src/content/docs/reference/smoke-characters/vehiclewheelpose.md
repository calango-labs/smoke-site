---
title: "VehicleWheelPose"
description: "Interpolates presentation samples, taking the shortest path around the spin axis."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Characters`](/reference/smoke-characters/), assembly `Smoke.GameFramework`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.GameFramework/Characters/VehicleWheelPose.cs)

Interpolates presentation samples, taking the shortest path around the spin axis.

```csharp
public readonly struct VehicleWheelPose : IEquatable<VehicleWheelPose>
```

## Constructors

### VehicleWheelPose(float, float, float)

```csharp
public VehicleWheelPose(float SuspensionLength, float SteerAngleRadians, float SpinAngleRadians)
```

Interpolates presentation samples, taking the shortest path around the spin axis.

## Properties

```csharp
public float SuspensionLength { get; init; }
public float SteerAngleRadians { get; init; }
public float SpinAngleRadians { get; init; }
```

## Methods

```csharp
public static VehicleWheelPose Interpolate(in VehicleWheelPose previous, in VehicleWheelPose current, float alpha)
```

## Operators

```csharp
public static bool operator !=(VehicleWheelPose left, VehicleWheelPose right)
public static bool operator ==(VehicleWheelPose left, VehicleWheelPose right)
```
