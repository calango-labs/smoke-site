---
title: "CourseDriveLimits"
description: "What a vehicle can do, used to build a CourseDriveProfile."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriveLimits.cs)

What a vehicle can do, used to build a [`CourseDriveProfile`](/reference/smoke-navigation/coursedriveprofile/). Keep some reserve below the tires' limits.

```csharp
public readonly struct CourseDriveLimits : IEquatable<CourseDriveLimits>
```

## Constructors

### CourseDriveLimits(float, float, float, float, float)

```csharp
public CourseDriveLimits(float MaxSpeed, float LateralAcceleration, float BrakingDeceleration, float Acceleration, float HalfWidth)
```

What a vehicle can do, used to build a [`CourseDriveProfile`](/reference/smoke-navigation/coursedriveprofile/). Keep some reserve below the tires' limits.

- `MaxSpeed`: Top speed in m/s.
- `LateralAcceleration`: Cornering acceleration in m/s² that the tires hold on flat ground.
- `BrakingDeceleration`: Straight-line braking in m/s².
- `Acceleration`: Straight-line acceleration in m/s².
- `HalfWidth`: Half the vehicle width in meters.

## Properties

### MaxSpeed

```csharp
public float MaxSpeed { get; init; }
```

Top speed in m/s.

### LateralAcceleration

```csharp
public float LateralAcceleration { get; init; }
```

Cornering acceleration in m/s² that the tires hold on flat ground.

### BrakingDeceleration

```csharp
public float BrakingDeceleration { get; init; }
```

Straight-line braking in m/s².

### Acceleration

```csharp
public float Acceleration { get; init; }
```

Straight-line acceleration in m/s².

### HalfWidth

```csharp
public float HalfWidth { get; init; }
```

Half the vehicle width in meters.

### EdgeMargin

```csharp
public float EdgeMargin { get; init; }
```

Distance in meters kept between the vehicle side and the course edge.

### Gravity

```csharp
public float Gravity { get; init; }
```

Gravity along -Y in m/s².

## Operators

```csharp
public static bool operator !=(CourseDriveLimits left, CourseDriveLimits right)
public static bool operator ==(CourseDriveLimits left, CourseDriveLimits right)
```
