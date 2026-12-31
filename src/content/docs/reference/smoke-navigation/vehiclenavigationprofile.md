---
title: "VehicleNavigationProfile"
description: "Kinematic and geometric constraints of a vehicle for directed route planning and following."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](https://github.com/calango-labs/smoke-engine/blob/873d5f4045c0865ac665d82b7194b9f69c0bae4a/src/Smoke.Navigation/VehicleRouteGraph.cs)

Kinematic and geometric constraints of a vehicle for directed route planning and following.

```csharp
public readonly struct VehicleNavigationProfile : IEquatable<VehicleNavigationProfile>
```

## Properties

### WidthMeters

```csharp
public float WidthMeters { get; init; }
```

Overall vehicle width in meters (must fit within segment lane width).

### MinTurningRadiusMeters

```csharp
public float MinTurningRadiusMeters { get; init; }
```

Minimum feasible turning radius in meters.

### MaxSpeedMetersPerSecond

```csharp
public float MaxSpeedMetersPerSecond { get; init; }
```

Maximum cruise speed in meters per second.

### MaxLateralAccelerationMetersPerSecondSquared

```csharp
public float MaxLateralAccelerationMetersPerSecondSquared { get; init; }
```

Maximum comfortable lateral acceleration in m/s^2 for curvature speed limiting.

### MaxDecelerationMetersPerSecondSquared

```csharp
public float MaxDecelerationMetersPerSecondSquared { get; init; }
```

Maximum braking deceleration in m/s^2 used to compute safe stopping distance.

### MaxReplanAttempts

```csharp
public int MaxReplanAttempts { get; init; }
```

Maximum number of automatic replanning attempts before commanding a safe stop.

Signatures without a description:

```csharp
public static VehicleNavigationProfile DefaultUtility { get; }
```

## Methods

```csharp
public void Validate()
```

## Operators

```csharp
public static bool operator !=(VehicleNavigationProfile left, VehicleNavigationProfile right)
public static bool operator ==(VehicleNavigationProfile left, VehicleNavigationProfile right)
```
