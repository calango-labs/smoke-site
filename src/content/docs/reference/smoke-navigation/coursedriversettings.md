---
title: "CourseDriverSettings"
description: "Per-car geometry and tuning of a CourseDriver."
editUrl: false
prev: false
next: false
---

Namespace [`Smoke.Navigation`](/reference/smoke-navigation/), assembly `Smoke.Navigation`, [source](/source/src/Smoke.Navigation/CourseDriverSettings.cs)

Per-car geometry and tuning of a [`CourseDriver`](/reference/smoke-navigation/coursedriver/).

```csharp
public readonly struct CourseDriverSettings : IEquatable<CourseDriverSettings>
```

## Constructors

### CourseDriverSettings(float, float)

```csharp
public CourseDriverSettings(float Wheelbase, float MaxSteerAngle)
```

Per-car geometry and tuning of a [`CourseDriver`](/reference/smoke-navigation/coursedriver/).

- `Wheelbase`: Distance between the axles in meters.
- `MaxSteerAngle`: Front wheel angle in radians at full steering input and low speed.

## Properties

### Wheelbase

```csharp
public float Wheelbase { get; init; }
```

Distance between the axles in meters.

### MaxSteerAngle

```csharp
public float MaxSteerAngle { get; init; }
```

Front wheel angle in radians at full steering input and low speed.

### SteerFadeSpeed

```csharp
public float SteerFadeSpeed { get; init; }
```

For vehicles that reduce the steering angle with speed: the angle scales by `1 - speed / SteerFadeSpeed`, not below [`CourseDriverSettings.MinSteerFactor`](/reference/smoke-navigation/coursedriversettings/).

### MinSteerFactor

```csharp
public float MinSteerFactor { get; init; }
```

Smallest share of [`CourseDriverSettings.MaxSteerAngle`](/reference/smoke-navigation/coursedriversettings/) left at speed.

### GripScale

```csharp
public float GripScale { get; init; }
```

Share of the profile's cornering grip this car uses; speeds scale by its square root.

### TopSpeed

```csharp
public float TopSpeed { get; init; }
```

Speed cap in m/s.

### LateralBias

```csharp
public float LateralBias { get; init; }
```

Offset in meters added to the profile's line; positive is right.

### LookaheadDistance

```csharp
public float LookaheadDistance { get; init; }
```

Steering lookahead in meters at standstill.

### LookaheadSeconds

```csharp
public float LookaheadSeconds { get; init; }
```

Lookahead added per m/s, in seconds.

### Length

```csharp
public float Length { get; init; }
```

Vehicle length in meters, used against opponents.

### FollowGap

```csharp
public float FollowGap { get; init; }
```

Bumper-to-bumper gap in meters kept when stuck behind a car.

### SideClearance

```csharp
public float SideClearance { get; init; }
```

Side-to-side gap in meters kept when passing.

### LateralRate

```csharp
public float LateralRate { get; init; }
```

How fast the car leaves or rejoins the line for traffic, in m/s sideways.

## Operators

```csharp
public static bool operator !=(CourseDriverSettings left, CourseDriverSettings right)
public static bool operator ==(CourseDriverSettings left, CourseDriverSettings right)
```
